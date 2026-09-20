set search_path = ventas, extensions;
create or replace view ventas.v_negocios with (security_invoker = on) as
select
  c.id,
  c.nombre,
  c.persona,
  c.cargo,
  c.email,
  c.telefono,
  c.valor,
  c.modulos,
  c.cantidad_activos,
  c.control_actual,
  c.notas,
  c.proxima_revision,
  c.fecha_entrada_etapa,
  c.fecha_ultimo_contacto,
  c.creado_en,
  c.etapa_id,
  e.nombre                      as etapa_nombre,
  e.orden                       as etapa_orden,
  e.sla_dias,
  e.tipo                        as etapa_tipo,
  c.vendedor_id,
  p.nombre                      as vendedor_nombre,
  p.equipo_id                   as vendedor_equipo_id,
  c.motivo_perdida_id,
  mp.texto                      as motivo_perdida,
  floor(extract(epoch from (now() - c.fecha_entrada_etapa)) / 86400)::int as dias_en_etapa,
  (e.tipo = 'activa'
   and now() > c.fecha_entrada_etapa + make_interval(days => e.sla_dias)) as en_riesgo
from contactos c
join etapas    e  on e.id  = c.etapa_id
join perfiles  p  on p.id  = c.vendedor_id
left join motivos_perdida mp on mp.id = c.motivo_perdida_id;
create or replace function embudo(p_desde date default null, p_hasta date default null)
returns table (
  etapa_id            uuid,
  orden               int,
  nombre              text,
  sla_dias            int,
  conversion_esperada numeric,
  aqui_ahora          bigint,   -- cuántos están hoy parados en esta etapa
  entraron            bigint,   -- cuántos pasaron por aquí en el periodo
  avanzaron           bigint,   -- de esos, cuántos siguieron adelante
  conversion_real     numeric
)
language sql stable set search_path = ventas, public as $$
  with activas as (
    select id, orden, nombre, sla_dias, conversion_esperada
      from etapas
     where tipo = 'activa' and activa
  ),
  paso as (
    select distinct h.contacto_id, e.orden, e.tipo
      from historial_etapas h
      join etapas e on e.id = h.etapa_id
     where (p_desde is null or h.entro_en >= p_desde::timestamptz)
       and (p_hasta is null or h.entro_en < (p_hasta + 1)::timestamptz)
  ),
  entradas as (
    select orden, count(*) as n from paso group by orden
  ),
  avanzados as (
    select a.orden, count(*) as n
      from activas a
      join paso p1 on p1.orden = a.orden
     where exists (
       select 1 from paso p2
        where p2.contacto_id = p1.contacto_id
          and p2.orden > a.orden
          and p2.tipo in ('activa', 'ganado')
     )
     group by a.orden
  )
  select
    a.id,
    a.orden,
    a.nombre,
    a.sla_dias,
    a.conversion_esperada,
    (select count(*) from contactos c where c.etapa_id = a.id),
    coalesce(en.n, 0),
    coalesce(av.n, 0),
    case when coalesce(en.n, 0) = 0 then null
         else round(coalesce(av.n, 0)::numeric * 100 / en.n, 1) end
  from activas a
  left join entradas  en on en.orden = a.orden
  left join avanzados av on av.orden = a.orden
  order by a.orden;
$$;
create or replace function tablero()
returns table (
  cierres_mes           bigint,
  valor_ganado_mes      numeric,
  contactos_nuevos_hoy  bigint,
  contactos_nuevos_mes  bigint,
  actividades_hoy       bigint,
  negocios_abiertos     bigint,
  negocios_en_riesgo    bigint,
  adopcion              numeric   -- % de abiertos con actividad en los últimos 2 días
)
language sql stable set search_path = ventas, public as $$
  with mes as (select date_trunc('month', now()) as inicio),
  abiertos as (
    select v.id, v.fecha_ultimo_contacto
      from v_negocios v where v.etapa_tipo = 'activa'
  )
  select
    (select count(*) from v_negocios v, mes
      where v.etapa_tipo = 'ganado' and v.fecha_entrada_etapa >= mes.inicio),
    (select coalesce(sum(v.valor), 0) from v_negocios v, mes
      where v.etapa_tipo = 'ganado' and v.fecha_entrada_etapa >= mes.inicio),
    (select count(*) from contactos c where c.creado_en >= date_trunc('day', now())),
    (select count(*) from contactos c, mes where c.creado_en >= mes.inicio),
    (select count(*) from actividades a where a.fecha >= date_trunc('day', now())),
    (select count(*) from abiertos),
    (select count(*) from v_negocios v where v.en_riesgo),
    (select case when count(*) = 0 then null
                 else round(
                   count(*) filter (where fecha_ultimo_contacto >= now() - interval '2 days')::numeric
                   * 100 / count(*), 1)
            end
       from abiertos);
$$;
create or replace function actividad_por_vendedor(p_dias int default 1)
returns table (
  vendedor_id       uuid,
  vendedor_nombre   text,
  equipo            text,
  contactos_nuevos  bigint,
  actividades       bigint,
  meta_contactos    int
)
language sql stable set search_path = ventas, public as $$
  select
    p.id,
    p.nombre,
    eq.nombre,
    (select count(*) from contactos c
      where c.vendedor_id = p.id
        and c.creado_en >= date_trunc('day', now()) - make_interval(days => p_dias - 1)),
    (select count(*) from actividades a
      where a.vendedor_id = p.id
        and a.fecha >= date_trunc('day', now()) - make_interval(days => p_dias - 1)),
    coalesce(
      (select m.contactos_dia from metas m where m.ambito = 'vendedor' and m.vendedor_id = p.id),
      (select m.contactos_dia from metas m where m.ambito = 'equipo'   and m.equipo_id = p.equipo_id),
      (select m.contactos_dia from metas m where m.ambito = 'global'),
      6)
  from perfiles p
  left join equipos eq on eq.id = p.equipo_id
  where p.activo and p.rol in ('vendedor', 'jefe', 'super')
  order by p.nombre;
$$;
set search_path = ventas, extensions;
insert into perfiles (id, nombre, email, rol, activo)
select u.id, 'Felipe Pinilla', u.email, 'super', true
  from auth.users u
 where lower(u.email) = lower('felipepinillat@gmail.com')
on conflict (id) do update
  set rol = 'super', activo = true;
do $$
begin
  if not exists (select 1 from perfiles where rol = 'super') then
    raise exception
      'No se creó ningún super. Crea primero el usuario en Authentication > Users y vuelve a correr este archivo.';
  end if;
end $$;
insert into motivos_perdida (texto, orden) values
  ('Se enfrió: dejó de responder',                        1),
  ('Sin responsable que lo asuma adentro',                 2),
  ('El piloto no los convenció',                           3),
  ('El precio no le sirve',                                4),
  ('No hubo presupuesto este año',                         5),
  ('Se quedó con lo que ya tiene (Excel o su software actual)', 6)
on conflict (texto) do update set orden = excluded.orden, activo = true;
insert into etapas (orden, nombre, descripcion, accion_obligatoria, sla_dias, pregunta, conversion_esperada, tipo) values
  (1, 'Contactado',
      'Ya habló con nosotros al menos una vez y sabe qué es FREISDOM.',
      'Identificar quién decide', 2,
      '¿Te dijo qué necesita controlar y de qué tamaño?', 60, 'activa'),
  (2, 'Necesidad conocida',
      'Ya nos dijo qué necesita controlar, de qué tamaño y con qué módulos.',
      'Preparar la demo con sus datos', 3,
      '¿Quedó fecha para ver el sistema?', 60, 'activa'),
  (3, 'Solución vista',
      'Ya vio FREISDOM funcionando, no solo se lo contaron.',
      'Definir el alcance del piloto', 5,
      '¿Quién firma el sí para arrancar el piloto?', 60, 'activa'),
  (4, 'Piloto activo',
      'Tiene sus propios datos cargados en el sistema y lo está usando.',
      'Revisar el uso con el usuario', 15,
      '¿Cargaron sus datos y hay alguien entrando cada semana?', 60, 'activa'),
  (5, 'Cotizado',
      'Tiene el precio y las condiciones por escrito en la mano.',
      'Enviar precio y condiciones por escrito', 7,
      '¿Qué falta exactamente para cerrar?', 60, 'activa'),
  (90, 'Ganado',
      'Aceptó las condiciones y hay acuerdo de pago.',
      null, 365, null, 0, 'ganado'),
  (99, 'Perdido',
      'No compra en este ciclo, con motivo registrado.',
      null, 365, null, 0, 'perdido')
on conflict (orden) do update set
  nombre              = excluded.nombre,
  descripcion         = excluded.descripcion,
  accion_obligatoria  = excluded.accion_obligatoria,
  sla_dias            = excluded.sla_dias,
  pregunta            = excluded.pregunta,
  conversion_esperada = excluded.conversion_esperada,
  tipo                = excluded.tipo;
delete from respuestas_etapa
 where etapa_id in (select id from etapas where orden between 1 and 5);
with e as (select id, orden from etapas),
     m as (select id, texto from motivos_perdida)
insert into respuestas_etapa (etapa_id, texto, efecto, accion_sugerida, revisar_en_dias, motivo_perdida_id, orden)
select e.id, d.texto, d.efecto, d.accion, d.dias,
       (select m.id from m where m.texto = d.motivo),
       d.orden
from e
join (values
  (1, 'Sí, me dio el qué y el cuánto',      'avanza',   null,                                                       null, null, 1),
  (1, 'Habló en general, sin números',      'se_queda', 'Pedir el número de activos y qué módulos necesita',           2, null, 2),
  (1, 'Solo pidió precio',                  'se_queda', 'Ofrecer ver el sistema antes de dar precio',                  2, null, 3),
  (1, 'No contestó',                        'se_queda', 'Segundo intento por otro canal',                              2, null, 4),
  (2, 'Sí, con fecha',                      'avanza',   null,                                                       null, null, 1),
  (2, 'Sí, pero sin fecha',                 'se_queda', 'Proponer dos fechas concretas',                               3, null, 2),
  (2, 'Quiere solo precio sin ver',         'se_queda', 'Enviar rango condicionado a ver el sistema',                  3, null, 3),
  (2, 'No responde',                        'perdido',  null,                                            null, 'Se enfrió: dejó de responder', 4),
  (3, 'El que vio la demo, él decide',      'avanza',   null,                                                       null, null, 1),
  (3, 'Él más alguien de arriba',           'se_queda', 'Pedir reunión con esa persona',                               5, null, 2),
  (3, 'Nadie se hace cargo',                'perdido',  null,                                    null, 'Sin responsable que lo asuma adentro', 3),
  (4, 'Cargaron y lo usan',                 'avanza',   null,                                                       null, null, 1),
  (4, 'Cargaron pero nadie entra',          'se_queda', 'Agendar sesión de uso con el usuario real',                   7, null, 2),
  (4, 'Ni cargaron',                        'se_queda', 'Cargar con ellos un primer lote de datos',                    7, null, 3),
  (4, 'Dijeron que no siguen',              'perdido',  null,                                             null, 'El piloto no los convenció', 4),
  (5, 'Nada, va a pagar',                   'avanza',   null,                                                       null, null, 1),
  (5, 'Falta que decida otro',              'se_queda', 'Conseguir reunión con quien decide',                          7, null, 2),
  (5, 'Espera presupuesto',                 'se_queda', 'Preguntar la fecha del presupuesto y agendar seguimiento',    7, null, 3),
  (5, 'El precio no le sirve',              'perdido',  null,                                                  null, 'El precio no le sirve', 4)
) as d(etapa, texto, efecto, accion, dias, motivo, orden)
  on d.etapa = e.orden;
insert into metas (ambito, cierres_mes, contactos_dia, dias_habiles)
select 'global', 10, 6, 22
where not exists (select 1 from metas where ambito = 'global');
set search_path = ventas, extensions;
create or replace function avanzar_negocio(p_contacto uuid, p_respuesta uuid)
returns uuid
language plpgsql security invoker set search_path = ventas, public as $$
declare
  v_resp     respuestas_etapa;
  v_origen   etapas;
  v_destino  etapas;
  v_negocio  contactos;
begin
  select * into v_resp from respuestas_etapa where id = p_respuesta;
  if not found then
    raise exception 'La respuesta seleccionada ya no existe';
  end if;
  select * into v_origen from etapas where id = v_resp.etapa_id;
  select * into v_negocio from contactos where id = p_contacto;
  if not found then
    raise exception 'No encuentro ese negocio o no tienes permiso sobre él';
  end if;
  if v_negocio.etapa_id <> v_origen.id then
    raise exception 'El negocio ya no está en la etapa % ', v_origen.nombre;
  end if;
  if v_resp.efecto = 'avanza' then
    select * into v_destino
      from etapas
     where tipo = 'activa' and activa and orden > v_origen.orden
     order by orden limit 1;
    if not found then
      select * into v_destino from etapas where tipo = 'ganado' limit 1;
    end if;
    if v_destino.orden >= 2 and (
         v_negocio.modulos is null or cardinality(v_negocio.modulos) = 0
      or v_negocio.cantidad_activos is null
      or v_negocio.control_actual is null
    ) then
      raise exception 'Faltan los datos de Necesidad conocida: módulos, cuántos activos tiene y cómo controlan hoy';
    end if;
    if v_destino.orden >= 5 and v_negocio.valor is null then
      raise exception 'Falta el valor del negocio, obligatorio desde Cotizado';
    end if;
  elsif v_resp.efecto = 'perdido' then
    select * into v_destino from etapas where tipo = 'perdido' limit 1;
    if v_resp.motivo_perdida_id is null then
      raise exception 'Esa respuesta lleva a Perdido pero no tiene motivo configurado';
    end if;
  else
    v_destino := v_origen;
  end if;
  update contactos set
    etapa_id          = v_destino.id,
    motivo_perdida_id = case when v_resp.efecto = 'perdido'
                             then v_resp.motivo_perdida_id else motivo_perdida_id end,
    proxima_revision  = case when v_resp.efecto = 'se_queda' and v_resp.revisar_en_dias is not null
                             then current_date + v_resp.revisar_en_dias else proxima_revision end
  where id = p_contacto;
  insert into avances (
    contacto_id, etapa_id, respuesta_id, respuesta_texto, efecto, etapa_destino_id, vendedor_id
  ) values (
    p_contacto, v_origen.id, v_resp.id, v_resp.texto, v_resp.efecto, v_destino.id, auth.uid()
  );
  return v_destino.id;
end $$;
create or replace function alta_vendedor(
  p_email  text,
  p_nombre text,
  p_rol    text default 'vendedor',
  p_equipo uuid default null
)
returns uuid
language plpgsql security definer set search_path = ventas, public as $$
declare
  v_id uuid;
begin
  if not es_super() then
    raise exception 'Solo el administrador puede dar de alta vendedores';
  end if;
  if p_rol not in ('super', 'jefe', 'vendedor') then
    raise exception 'Rol no válido: %', p_rol;
  end if;
  select id into v_id from auth.users where lower(email) = lower(trim(p_email));
  if v_id is null then
    raise exception 'No hay ninguna cuenta con el correo %. Créala primero en Supabase > Authentication > Users.', p_email;
  end if;
  insert into perfiles (id, nombre, email, rol, equipo_id, activo)
  values (v_id, p_nombre, lower(trim(p_email)), p_rol, p_equipo, true)
  on conflict (id) do update set
    nombre    = excluded.nombre,
    rol       = excluded.rol,
    equipo_id = excluded.equipo_id,
    activo    = true;
  return v_id;
end $$;
create or replace function marcar_perdido(p_contacto uuid, p_motivo uuid)
returns void
language plpgsql security invoker set search_path = ventas, public as $$
declare
  v_origen  uuid;
  v_perdido etapas;
begin
  if p_motivo is null then
    raise exception 'El motivo de pérdida es obligatorio';
  end if;
  select etapa_id into v_origen from contactos where id = p_contacto;
  if not found then
    raise exception 'No encuentro ese negocio o no tienes permiso sobre él';
  end if;
  select * into v_perdido from etapas where tipo = 'perdido' limit 1;
  update contactos
     set etapa_id = v_perdido.id, motivo_perdida_id = p_motivo
   where id = p_contacto;
  insert into avances (
    contacto_id, etapa_id, respuesta_texto, efecto, etapa_destino_id, vendedor_id
  )
  select p_contacto, v_origen,
         'Marcado como perdido a mano: ' || m.texto,
         'perdido', v_perdido.id, auth.uid()
    from motivos_perdida m where m.id = p_motivo;
end $$;
