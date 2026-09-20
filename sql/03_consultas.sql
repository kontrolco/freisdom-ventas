-- ============================================
-- FREISDOM · Herramienta de seguimiento comercial
-- 03 · Vistas y funciones de consulta
--
-- POR QUÉ LOS NÚMEROS SE CALCULAN AQUÍ Y NO EN EL NAVEGADOR:
--   Un tablero que se arma con "traer todos los negocios y contarlos en
--   JavaScript" funciona con 15 filas y se cae con 50.000. Estas funciones
--   devuelven el resultado ya contado: la red mueve diez filas, no diez mil.
--
--   Van con SECURITY INVOKER (el modo normal, no DEFINER). Eso significa que la
--   suma se hace sobre las filas que el que pregunta tiene permitido ver: el
--   vendedor ve su embudo, el jefe el de su equipo y el super el de todos, con
--   la misma función y sin un solo "if" en el código.
-- ============================================

set search_path = ventas, extensions;

-- ------------------------------------------------------------------
-- Vista de negocios: agrega lo calculado (días en etapa, en riesgo) para que
-- ninguna pantalla tenga que volver a deducirlo por su cuenta.
-- security_invoker = on hace que la vista respete el RLS de las tablas de
-- abajo. Sin esa opción, la vista leería con los permisos de quien la creó, o
-- sea que cualquiera vería todo.
-- ------------------------------------------------------------------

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
  -- En riesgo solo aplica a etapas activas: un negocio Ganado no "lleva
  -- demasiados días" en Ganado, ahí se queda para siempre.
  (e.tipo = 'activa'
   and now() > c.fecha_entrada_etapa + make_interval(days => e.sla_dias)) as en_riesgo
from contactos c
join etapas    e  on e.id  = c.etapa_id
join perfiles  p  on p.id  = c.vendedor_id
left join motivos_perdida mp on mp.id = c.motivo_perdida_id;

-- ------------------------------------------------------------------
-- Embudo: conversión real contra esperada, etapa por etapa.
--
-- "Real" se saca de historial_etapas y no de la etapa actual, porque la
-- pregunta es "de los que ALGUNA VEZ entraron a esta etapa, cuántos ALGUNA VEZ
-- pasaron de largo". La columna etapa_id de contactos solo sabe dónde está hoy;
-- con ella, un negocio ganado desaparecería de todas las etapas por las que
-- pasó y el embudo daría siempre cero.
-- ------------------------------------------------------------------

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
          -- Perdido tiene un orden más alto, pero caerse no es avanzar.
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

-- ------------------------------------------------------------------
-- Resumen del tablero. Una sola llamada en vez de seis consultas.
-- ------------------------------------------------------------------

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
    -- Regla de higiene: si esto baja de 70%, los informes ya no sirven para
    -- decidir, porque la mitad de los datos están viejos.
    (select case when count(*) = 0 then null
                 else round(
                   count(*) filter (where fecha_ultimo_contacto >= now() - interval '2 days')::numeric
                   * 100 / count(*), 1)
            end
       from abiertos);
$$;

-- ------------------------------------------------------------------
-- Actividad por vendedor contra la meta diaria (informe 3).
-- Se apoya en perfiles, así que crece solo a medida que entren vendedores.
-- ------------------------------------------------------------------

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
