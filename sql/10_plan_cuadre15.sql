-- ============================================
-- FREISDOM · Herramienta de seguimiento comercial
-- 10 · El CRM sigue el plan aprobado de «Cuadre en 15»
--
-- De dónde sale cada cosa:
--   - Etapas: auditoría interna H10 / acción A12 (precio antes de la demo,
--     piloto pagado), launch.md §1 y §2, marketing.md §3.
--   - Motivos de pérdida: las objeciones de offer.md §1 y pricing.md §6–7.
--   - Meta: 3 pilotos pagados al 31 de marzo de 2027 (launch.md §2,
--     hoja-maestra.md). Meta del canal: 30 contadores contactados y 5
--     reuniones al 18 de diciembre de 2026 (junta-3.md).
--   - Fuente, referidor y autorización del referido: auditoría A4 (H2) y A6 (H4).
--   - Precio: 600.000 al mes y 1.500.000 de arranque, piso 1.000.000
--     (hoja-maestra.md).
--
-- Uso: Supabase > SQL Editor > pega TODO el archivo > Run. Va después del 09.
-- Haz una copia de seguridad antes (Database > Backups, o exporta contactos).
--
-- Va entero en una transacción (begin … commit): si algo falla, o si la
-- comprobación del final no encuentra las 7 etapas nuevas, no queda NADA a
-- medias. El SQL Editor de Supabase respeta el begin/commit del archivo.
--
-- Se puede correr dos veces sin daño:
--   - Solo AGREGA tablas, columnas nullable, índices y funciones.
--   - No borra tablas ni datos. Las etapas y motivos viejos se APAGAN
--     (activa = false / activo = false), no se borran: el historial y los
--     negocios que apuntan a ellos siguen intactos.
--   - Lo que ya existe no se pisa: etapas, respuestas y productos nuevos se
--     insertan solo si no están. Si después ajustas plazos o respuestas desde
--     Configuración, correr esto otra vez no los devuelve.
--
-- OJO: después de este archivo NO vuelvas a correr 04 ni 06. El 04 le
-- devuelve el nombre «Ganado» a la etapa final y reactiva los motivos viejos;
-- el 06 reinstala las reglas viejas (exigir «módulos» y el valor desde la
-- etapa 5) y bloquearía los avances. Si lo haces por error, corre este 10
-- otra vez y queda como estaba. Tampoco vuelvas a correr 05: mete ejemplos en
-- las etapas viejas, ya apagadas, y las reglas de abajo no lo dejan cargar el
-- de «Ganado» sin fuente ni precio.
--
-- Fechas: «hoy» es hoy en Bogotá, no en UTC (Supabase corre en UTC: a las
-- 7 p. m. de Bogotá ya es mañana).
-- ============================================

begin;

set search_path = ventas, public;


-- ------------------------------------------------------------------
-- 1. Etapas con una clave estable
--
-- Las reglas de abajo (qué datos exige cada etapa, cuántos pilotos van) tienen
-- que encontrar «la etapa de la propuesta» o «la del piloto pagado» aunque
-- mañana se renombren o se cambie su orden desde Configuración. Para eso es la
-- clave: un nombre fijo que no se muestra.
-- ------------------------------------------------------------------

alter table ventas.etapas add column if not exists clave text;
create unique index if not exists ux_etapas_clave on ventas.etapas(clave) where clave is not null;

-- Las etapas nuevas van en 10, 20, …, 70: no chocan con las viejas (1 a 5),
-- quedan antes de Ganado (90) y Perdido (99), y dejan espacio para meter una
-- intermedia sin renumerar.
insert into ventas.etapas
  (orden, clave, nombre, descripcion, accion_obligatoria, sla_dias, pregunta, conversion_esperada, tipo)
select d.orden, d.clave, d.nombre, d.descripcion, d.accion, d.sla, d.pregunta, d.conversion, 'activa'
from (values
  (10, 'contacto', 'Contacto recibido',
       'Un contador o revisor fiscal nos presentó la empresa con permiso del cliente, o la contactamos directo. La fuente y la autorización están anotadas.',
       'Llamar en máximo 2 días hábiles y agendar la reunión de 20 minutos', 2,
       '¿Hubo la reunión de 20 minutos con quien decide?', 60),
  (20, 'reunion', 'Reunión de 20 min',
       'Ya hablamos con quien decide (y su contador): cuántos activos, cuántas bodegas u obras y qué señal tiene (faltante, hallazgo del revisor, cierre que no cuadra).',
       'Decir el precio en esa misma reunión: 600.000 al mes + 1.500.000 de arranque', 3,
       '¿Ya sabe el precio, dicho por nosotros?', 95),
  (30, 'precio', 'Precio mostrado',
       'Tiene el precio antes de ver nada: 600.000 al mes, mes a mes, más 1.500.000 de arranque, con la garantía del día 15.',
       'Agendar la demo con el informe de ejemplo (datos inventados, marcado EJEMPLO)', 5,
       '¿Vio la demo con el informe de ejemplo?', 80),
  (40, 'demo', 'Demo con informe de ejemplo',
       'Vio el sistema y el informe de diferencias de ejemplo con los 6 puntos.',
       'Enviar propuesta y contrato por escrito: alcance, fecha del día 15, garantía, encargo de datos y comisión del contador a la vista', 5,
       '¿Tiene la propuesta y el contrato por escrito?', 85),
  (50, 'propuesta', 'Propuesta y contrato',
       'Tiene la propuesta y el contrato SaaS con el encargo de datos y la garantía del día 15. Falta firmar y pagar.',
       'Cobrar el arranque solo con contrato y encargo firmados; escribir la fecha del día 15', 7,
       '¿Firmó y pagó la tarifa de arranque?', 75),
  (60, 'piloto_pagado', 'Piloto pagado (día 0)',
       'Contrato y encargo firmados y arranque pagado. El reloj del día 15 corre desde que llegan los archivos completos y el acceso.',
       'Entregar los 6 puntos del informe el día 15; control del día 7', 15,
       '¿Se entregaron los 6 puntos del informe el día 15?', 80),
  (70, 'dia15', 'Día 15 entregado',
       'Recibió el informe de los 6 puntos. La primera mensualidad se cobra el día 30.',
       'Cobrar la primera mensualidad el día 30 y pedir permiso para el caso y la referencia', 15,
       '¿Pagó la primera mensualidad?', 67)
) as d(orden, clave, nombre, descripcion, accion, sla, pregunta, conversion)
where not exists (select 1 from ventas.etapas e where e.clave = d.clave)
on conflict (orden) do nothing;

-- Las terminales se quedan (mismo id, mismos negocios); solo se les pone clave
-- y Ganado pasa a llamarse por lo que es en este plan.
update ventas.etapas
   set clave = 'mensualidad',
       nombre = 'Mensualidad activa',
       descripcion = 'Pagó la primera mensualidad. Mes a mes, sin permanencia.'
 where tipo = 'ganado'
   and (clave is distinct from 'mensualidad' or nombre <> 'Mensualidad activa');

update ventas.etapas set clave = 'perdido'
 where tipo = 'perdido' and clave is null
   and not exists (select 1 from ventas.etapas where clave = 'perdido');


-- ------------------------------------------------------------------
-- 2. Motivos de pérdida: las objeciones de la oferta
--
-- Separados por arranque y mensualidad a propósito: pricing.md §6 decide bajar
-- el arranque a 1.000.000 solo si 2 o más dicen sí a 600.000 y no al arranque.
-- Con un solo «el precio no le sirve» esa regla no se puede aplicar.
-- ------------------------------------------------------------------

insert into ventas.motivos_perdida (texto, orden) values
  ('Confianza: nadie conocido lo usa',                         1),
  ('No tiene faltante ni hallazgo reciente',                   2),
  ('Ya tiene software o ERP para eso',                         3),
  ('Se queda con Excel y su contador',                         4),
  ('Ya contrató una toma física con una consultora',           5),
  ('La mensualidad de 600.000 no le sirve',                    6),
  ('El arranque no le sirve, ni con el piso de 1.000.000',     7),
  ('No lo aprueba la junta o los socios',                      8),
  ('Su gente no tiene tiempo para contar',                     9),
  ('El revisor fiscal no acepta el informe',                  10),
  ('No acepta el contrato o el encargo de datos',             11),
  ('Fuera del alcance de «Una obra»',                         12),
  ('Garantía activada: no se entregó el día 15',              13),
  ('No renovó la mensualidad al día 30',                      14),
  ('Se enfrió: dejó de responder',                            15),
  ('Sin responsable que lo asuma adentro',                    16)
on conflict (texto) do nothing;

-- Estos dos ya existían (04) con orden 1 y 2: se llevan al final sin pisar un
-- orden que ya se haya ajustado a mano.
update ventas.motivos_perdida set orden = 15
 where texto = 'Se enfrió: dejó de responder' and orden < 15;
update ventas.motivos_perdida set orden = 16
 where texto = 'Sin responsable que lo asuma adentro' and orden < 15;

-- Los que eran del proceso viejo o quedaron partidos en dos se apagan. Los
-- negocios que ya los tienen los conservan; solo dejan de salir en la lista.
update ventas.motivos_perdida set activo = false
 where activo
   and texto in ('El piloto no los convenció',
                 'El precio no le sirve',
                 'No hubo presupuesto este año',
                 'Se quedó con lo que ya tiene (Excel o su software actual)');


-- ------------------------------------------------------------------
-- 3. Respuestas de avance de las etapas nuevas
--
-- Solo se insertan en las etapas que todavía no tienen ninguna: si ya las
-- ajustaste desde Configuración, se respetan.
-- ------------------------------------------------------------------

with e as (select id, clave from ventas.etapas where clave is not null),
     m as (select id, texto from ventas.motivos_perdida)
insert into ventas.respuestas_etapa
  (etapa_id, texto, efecto, accion_sugerida, revisar_en_dias, motivo_perdida_id, orden)
select e.id, d.texto, d.efecto, d.accion, d.dias,
       (select m.id from m where m.texto = d.motivo), d.orden
from e
join (values
  ('contacto', 'Sí, la reunión se hizo',                 'avanza',   null, null, null, 1),
  ('contacto', 'Agendada, todavía no se hace',           'se_queda', 'Confirmar la reunión un día antes',                          3, null, 2),
  ('contacto', 'No contesta',                            'se_queda', 'Segundo intento por otro canal; avisar al contador que lo presentó', 2, null, 3),
  ('contacto', 'No tiene faltante ni hallazgo reciente', 'perdido',  null, null, 'No tiene faltante ni hallazgo reciente', 4),
  ('contacto', 'No quiere hablar: no conoce a nadie que lo use', 'perdido', null, null, 'Confianza: nadie conocido lo usa', 5),

  ('reunion',  'Sí, se lo dije y lo anotó',              'avanza',   null, null, null, 1),
  ('reunion',  'No alcancé a decirlo',                   'se_queda', 'Enviar hoy la tabla de precio por escrito, antes de cualquier demo', 1, null, 2),
  ('reunion',  'Pasa de 500 activos o de una bodega u obra', 'se_queda', 'Cotizar aparte lo que pasa del alcance, por escrito, antes de la demo', 3, null, 3),
  ('reunion',  'No tiene faltante ni hallazgo reciente', 'perdido',  null, null, 'No tiene faltante ni hallazgo reciente', 4),

  ('precio',   'Sí, vio el informe de ejemplo',          'avanza',   null, null, null, 1),
  ('precio',   'Quiere verla, sin fecha',                'se_queda', 'Proponer dos fechas concretas',                              3, null, 2),
  ('precio',   'Pide bajar el arranque',                 'se_queda', 'Anotar la razón en sus palabras; el piso es 1.000.000, nunca menos', 3, null, 3),
  ('precio',   'La mensualidad de 600.000 no le sirve',  'perdido',  null, null, 'La mensualidad de 600.000 no le sirve', 4),
  ('precio',   'Ni con el arranque en 1.000.000',        'perdido',  null, null, 'El arranque no le sirve, ni con el piso de 1.000.000', 5),
  ('precio',   'Se queda con Excel y su contador',       'perdido',  null, null, 'Se queda con Excel y su contador', 6),

  ('demo',     'Sí, por escrito',                        'avanza',   null, null, null, 1),
  ('demo',     'Quiere que su revisor fiscal lo vea primero', 'se_queda', 'Invitar al revisor a ver el informe de ejemplo',         5, null, 2),
  ('demo',     'No confía: nadie conocido lo usa',       'perdido',  null, null, 'Confianza: nadie conocido lo usa', 3),
  ('demo',     'Ya tiene software o ERP para eso',       'perdido',  null, null, 'Ya tiene software o ERP para eso', 4),
  ('demo',     'Ya contrató una consultora',             'perdido',  null, null, 'Ya contrató una toma física con una consultora', 5),
  ('demo',     'Su revisor no acepta el informe',        'perdido',  null, null, 'El revisor fiscal no acepta el informe', 6),

  ('propuesta','Firmó y pagó',                           'avanza',   null, null, null, 1),
  ('propuesta','Firmó, falta el pago',                   'se_queda', 'Enviar la factura y confirmar la fecha del día 0',           3, null, 2),
  ('propuesta','Falta que lo apruebe la junta o los socios', 'se_queda', 'Conseguir la reunión con quien aprueba',                 7, null, 3),
  ('propuesta','La junta no lo aprobó',                  'perdido',  null, null, 'No lo aprueba la junta o los socios', 4),
  ('propuesta','No acepta el contrato o el encargo',     'perdido',  null, null, 'No acepta el contrato o el encargo de datos', 5),
  ('propuesta','Su gente no tiene tiempo para contar',   'perdido',  null, null, 'Su gente no tiene tiempo para contar', 6),

  ('piloto_pagado','Sí, entregado a tiempo',             'avanza',   null, null, null, 1),
  ('piloto_pagado','El día 15 se corrió por demoras del cliente', 'se_queda', 'Dejar por escrito la nueva fecha del día 15', 3, null, 2),
  ('piloto_pagado','No se entregó: garantía activada',   'perdido',  null, null, 'Garantía activada: no se entregó el día 15', 3),

  ('dia15',    'Sí, pagó',                               'avanza',   null, null, null, 1),
  ('dia15',    'Pagará, con fecha',                      'se_queda', 'Confirmar el pago en esa fecha',                             5, null, 2),
  ('dia15',    'No renueva: solo quería la foto',        'perdido',  null, null, 'No renovó la mensualidad al día 30', 3)
) as d(clave, texto, efecto, accion, dias, motivo, orden)
  on d.clave = e.clave
where not exists (select 1 from ventas.respuestas_etapa r where r.etapa_id = e.id);


-- ------------------------------------------------------------------
-- 4. El producto y su precio
--
-- No había dónde guardarlo. Es configuración como las etapas: todos la leen,
-- solo el super la cambia. Las reglas de avance leen el piso de aquí.
-- ------------------------------------------------------------------

create table if not exists ventas.productos (
  id               uuid primary key default gen_random_uuid(),
  nombre           text not null,
  peldano          text not null,
  mensualidad      numeric(14, 2) not null check (mensualidad >= 0),
  arranque_lista   numeric(14, 2) not null check (arranque_lista >= 0),
  arranque_piso    numeric(14, 2) not null check (arranque_piso >= 0),
  tope_activos     int,
  tope_bodegas     int,
  tope_referencias int,
  cupos            int,
  cupos_hasta      date,
  notas            text,
  activo           boolean not null default true,
  creado_en        timestamptz not null default now()
);

create unique index if not exists ux_productos_nombre_peldano on ventas.productos(nombre, peldano);

insert into ventas.productos
  (nombre, peldano, mensualidad, arranque_lista, arranque_piso,
   tope_activos, tope_bodegas, tope_referencias, cupos, cupos_hasta, notas)
values
  ('Cuadre en 15', 'Una obra', 600000, 1500000, 1000000, 500, 1, 3000, 5, '2027-03-31',
   'Precios antes de IVA. Mensualidad mes a mes, se cobra después de la entrega del día 15. Hasta 500 activos fijos y el inventario de 1 bodega u obra en Bogotá; más de 3.000 referencias se cotiza aparte.')
on conflict (nombre, peldano) do nothing;


-- ------------------------------------------------------------------
-- 5. Los contadores y revisores fiscales (el canal)
--
-- No son negocios: no compran. Por eso van en su tabla y no en contactos; si
-- entraran al embudo, la conversión de la primera etapa mezclaría contadores
-- con empresas y no serviría para nada. Aquí se lleva el contacto a los 30
-- (junta-3.md) y de aquí sale el referidor de cada negocio.
-- ------------------------------------------------------------------

create table if not exists ventas.referidores (
  id                     uuid primary key default gen_random_uuid(),
  nombre                 text not null,
  tipo                   text not null default 'Contador'
                         check (tipo in ('Contador', 'Revisor fiscal', 'Contador de FREISDOM', 'Otro')),
  firma                  text,                 -- firma o empresa donde trabaja
  telefono               text,
  email                  text,
  como_lo_conoce         text,
  atiende_construccion   boolean,
  estado                 text not null default 'Por contactar'
                         check (estado in ('Por contactar', 'Contactado', 'Reunión agendada',
                                           'Reunión hecha', 'Refirió', 'No interesado')),
  fecha_primer_contacto  date,
  ultimo_contacto        date,
  fecha_reunion          date,
  -- A6: el programa con comisión está pospuesto (junta-3.md). Por defecto nadie
  -- cobra. El contador de FREISDOM nunca (parte relacionada).
  cobra_comision         boolean not null default false,
  notas                  text,
  vendedor_id            uuid not null default auth.uid() references ventas.perfiles(id),
  activo                 boolean not null default true,
  creado_en              timestamptz not null default now(),
  actualizado_en         timestamptz not null default now(),
  constraint referidores_freisdom_sin_comision
    check (tipo <> 'Contador de FREISDOM' or not cobra_comision)
);

create index if not exists ix_referidores_vendedor on ventas.referidores(vendedor_id);
create index if not exists ix_referidores_estado   on ventas.referidores(estado);

-- La fecha del primer contacto se pone sola al salir de «Por contactar»: es la
-- que cuenta para la meta de los 30.
create or replace function ventas.fn_referidor_fechas()
returns trigger language plpgsql set search_path = ventas, public as $$
begin
  if new.estado <> 'Por contactar' and new.fecha_primer_contacto is null then
    new.fecha_primer_contacto := (now() at time zone 'America/Bogota')::date;
    new.ultimo_contacto := coalesce(new.ultimo_contacto, (now() at time zone 'America/Bogota')::date);
  end if;
  new.actualizado_en := now();
  return new;
end $$;

drop trigger if exists tg_referidor_fechas on ventas.referidores;
create trigger tg_referidor_fechas
  before insert or update on ventas.referidores
  for each row execute function ventas.fn_referidor_fechas();


-- ------------------------------------------------------------------
-- 6. Columnas nuevas en contactos (todas nullable: los negocios que ya
-- existen no se tocan)
-- ------------------------------------------------------------------

alter table ventas.contactos
  add column if not exists fuente text
    check (fuente in ('Referido', 'Red propia', 'Llegó por su cuenta', 'Otro')),
  add column if not exists referidor_id uuid references ventas.referidores(id),
  -- A4: cuándo y cómo dio el cliente permiso para que el referidor nos pasara
  -- sus datos (Ley 1581 de 2012). Sin permiso, el referido no se carga.
  add column if not exists autorizacion_fecha date,
  add column if not exists autorizacion_medio text,
  -- A6: declaración del referidor y revelación de la comisión al cliente.
  add column if not exists referidor_no_es_revisor boolean,
  add column if not exists comision_revelada_fecha date,
  -- Lo que paga ESTE cliente. pricing.md pide anotar si pagó lista o menos.
  add column if not exists tarifa_arranque numeric(14, 2),
  add column if not exists mensualidad numeric(14, 2);

create index if not exists ix_contactos_referidor on ventas.contactos(referidor_id);

-- Un referido sin referidor ni autorización no puede existir. Los negocios que
-- ya están tienen fuente vacía, así que esta regla no los afecta.
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'contactos_referido_autorizado') then
    alter table ventas.contactos
      add constraint contactos_referido_autorizado check (
        fuente is distinct from 'Referido'
        or (referidor_id is not null
            and autorizacion_fecha is not null
            and nullif(trim(autorizacion_medio), '') is not null)
      );
  end if;
end $$;

-- El arranque nunca baja del piso de 1.000.000 (hoja-maestra.md, pricing.md),
-- lo guarde quien lo guarde. Se agrega NOT VALID para que un dato viejo raro no
-- tumbe el archivo; si no hay ninguno por debajo, se valida de una vez.
do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'contactos_tarifa_arranque_piso') then
    alter table ventas.contactos
      add constraint contactos_tarifa_arranque_piso
      check (tarifa_arranque is null or tarifa_arranque >= 1000000) not valid;
  end if;
  if exists (select 1 from pg_constraint
              where conname = 'contactos_tarifa_arranque_piso' and not convalidated)
     and not exists (select 1 from ventas.contactos where tarifa_arranque < 1000000) then
    alter table ventas.contactos validate constraint contactos_tarifa_arranque_piso;
  end if;
end $$;


-- ------------------------------------------------------------------
-- 7. La meta: 3 pilotos pagados al 31 de marzo de 2027
-- ------------------------------------------------------------------

alter table ventas.metas
  add column if not exists pilotos_meta          int check (pilotos_meta >= 0),
  add column if not exists pilotos_fecha_limite  date,
  add column if not exists canal_meta_contactados int check (canal_meta_contactados >= 0),
  add column if not exists canal_meta_reuniones   int check (canal_meta_reuniones >= 0),
  add column if not exists canal_fecha_limite     date;

insert into ventas.metas (ambito, cierres_mes, contactos_dia, dias_habiles)
select 'global', 2, 1, 22
where not exists (select 1 from ventas.metas where ambito = 'global');

update ventas.metas
   set pilotos_meta = 3, pilotos_fecha_limite = '2027-03-31'
 where ambito = 'global' and pilotos_meta is null;

update ventas.metas
   set canal_meta_contactados = 30, canal_meta_reuniones = 5, canal_fecha_limite = '2026-12-18'
 where ambito = 'global' and canal_meta_contactados is null;

-- Cierres al mes: la capacidad es 2 arranques al mes (offer.md). Solo se cambia
-- si la meta sigue en los valores de fábrica del 04 (10 cierres, 6 contactos al
-- día); si ya la ajustaste, se respeta.
update ventas.metas
   set cierres_mes = 2, contactos_dia = 1
 where ambito = 'global' and cierres_mes = 10 and contactos_dia = 6;


-- ------------------------------------------------------------------
-- 8. Los negocios que estaban en las etapas viejas
--
-- Mapa (conservador: nadie queda más adelante de lo que se puede probar):
--   1 Contactado          → Contacto recibido
--   2 Necesidad conocida  → Reunión de 20 min
--   3 Solución vista      → Reunión de 20 min  (vio el sistema, pero no consta
--   4 Piloto activo       → Reunión de 20 min   que se le dijo el precio: la
--                                               siguiente pregunta lo exige)
--   5 Cotizado            → Precio mostrado    (tiene el precio; falta la demo
--                                               con el informe de ejemplo)
-- Los contactos cuyo nombre empieza por «CANAL ·» (así los pide anotar
-- plan-contadores.md §7 mientras no exista la tabla de referidores) NO se
-- mueven: son contadores, no empresas, y meterlos al embudo nuevo lo
-- ensuciaría. Se quedan en su etapa vieja (apagada), visibles en Contactos, y
-- se pasan a mano a Referidores. Ojo: es «CANAL ·» con el punto, no «CANAL» a
-- secas: una empresa como «Canalizaciones del Norte» SÍ se mueve.
-- Cada movimiento queda en avances como 'ajuste', con el vendedor del negocio
-- y una nota que dice que lo hizo esta migración. No se inventa historial de
-- etapas intermedias. Ganado y Perdido no se tocan.
-- La fecha de entrada a la etapa se CONSERVA: el trigger de 01/09 la pone en
-- «ahora» al cambiar de etapa, y eso dejaría a todos los negocios viejos como
-- recién llegados (sin alertas de plazo). Por eso se guarda antes y se
-- devuelve en un segundo update, que no cambia la etapa.
-- Después, las etapas 1 a 5 se apagan (activa = false). No se borran.
-- Al volver a correr, ya no queda ningún negocio en ellas y no pasa nada.
-- ------------------------------------------------------------------

-- Las reglas del plan (sección 10) se vuelven a crear más abajo, dentro de
-- esta misma transacción; aquí se quitan para que no frenen la migración (los
-- negocios viejos no tienen fuente).
drop trigger if exists tg_contacto_reglas_plan on ventas.contactos;

drop table if exists tmp_mov_10;
create temp table tmp_mov_10 on commit drop as
select c.id as contacto_id, c.vendedor_id, c.fecha_entrada_etapa,
       ev.id as etapa_vieja, ev.nombre as nombre_viejo,
       en.id as etapa_nueva, en.nombre as nombre_nuevo
  from ventas.contactos c
  join ventas.etapas ev on ev.id = c.etapa_id
  join (values (1, 'contacto'), (2, 'reunion'), (3, 'reunion'), (4, 'reunion'), (5, 'precio'))
       as m(orden_viejo, clave_nueva) on m.orden_viejo = ev.orden
  join ventas.etapas en on en.clave = m.clave_nueva
 where ev.tipo = 'activa' and ev.clave is null
   and c.nombre not like 'CANAL ·%';

update ventas.contactos c
   set etapa_id = t.etapa_nueva
  from tmp_mov_10 t
 where c.id = t.contacto_id;

update ventas.contactos c
   set fecha_entrada_etapa = t.fecha_entrada_etapa
  from tmp_mov_10 t
 where c.id = t.contacto_id
   and c.fecha_entrada_etapa is distinct from t.fecha_entrada_etapa;

insert into ventas.avances
  (contacto_id, etapa_id, respuesta_texto, efecto, etapa_destino_id, vendedor_id)
select t.contacto_id, t.etapa_vieja,
       'Plan Cuadre en 15 (sql/10): movido de ' || t.nombre_viejo || ' a ' || t.nombre_nuevo
         || '. Lo hizo la migración, no es un avance del cliente.',
       'ajuste', t.etapa_nueva, t.vendedor_id
  from tmp_mov_10 t;

update ventas.etapas set activa = false
 where orden between 1 and 5 and tipo = 'activa' and clave is null and activa;


-- ------------------------------------------------------------------
-- 9. Vista de negocios con los campos nuevos
--
-- Mismas columnas y en el mismo orden que en 03 (Postgres solo deja agregar al
-- final), más las nuevas.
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
  -- Solo etapas encendidas: los «CANAL ·» que se quedan en una etapa vieja
  -- apagada no salen en riesgo.
  (e.tipo = 'activa' and e.activa
   and now() > c.fecha_entrada_etapa + make_interval(days => e.sla_dias)) as en_riesgo,
  -- nuevas (10)
  e.clave                       as etapa_clave,
  c.fuente,
  c.referidor_id,
  r.nombre                      as referidor_nombre,
  r.tipo                        as referidor_tipo,
  c.autorizacion_fecha,
  c.autorizacion_medio,
  c.referidor_no_es_revisor,
  c.comision_revelada_fecha,
  c.tarifa_arranque,
  c.mensualidad,
  e.activa                      as etapa_activa
from ventas.contactos c
join ventas.etapas    e  on e.id  = c.etapa_id
join ventas.perfiles  p  on p.id  = c.vendedor_id
left join ventas.motivos_perdida mp on mp.id = c.motivo_perdida_id
left join ventas.referidores     r  on r.id  = c.referidor_id;

-- El tablero (03) contaba como abierto todo lo que está en una etapa de tipo
-- 'activa', aunque esté apagada. Igual que 03, salvo «abiertos»: solo etapas
-- encendidas. (en_riesgo ya lo filtra la vista.)
create or replace function ventas.tablero()
returns table (
  cierres_mes           bigint,
  valor_ganado_mes      numeric,
  contactos_nuevos_hoy  bigint,
  contactos_nuevos_mes  bigint,
  actividades_hoy       bigint,
  negocios_abiertos     bigint,
  negocios_en_riesgo    bigint,
  adopcion              numeric
)
language sql stable set search_path = ventas, public as $$
  with mes as (select date_trunc('month', now()) as inicio),
  abiertos as (
    select v.id, v.fecha_ultimo_contacto
      from v_negocios v where v.etapa_tipo = 'activa' and v.etapa_activa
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


-- ------------------------------------------------------------------
-- 10. Las reglas del plan, en la base
--
-- Se exige, según a dónde va el negocio:
--   - a la Reunión o más adelante: la fuente del negocio.
--   - a la Propuesta o más adelante: cuántos activos tiene, tarifa de
--     arranque y mensualidad; el arranque no puede quedar por debajo del piso.
--   - al Piloto pagado o más adelante, si el referidor cobra comisión (A6): la
--     declaración de que no es revisor fiscal de la empresa y la fecha en que
--     se le reveló la comisión al cliente.
-- Ya no se piden «módulos» (se vende un solo módulo).
--
-- La autoridad es un TRIGGER sobre contactos, no las funciones: vale igual
-- para avanzar_negocio (la pregunta), mover_negocio («Solo muévelo»), el alta
-- y un PATCH directo por la API. Solo mira los movimientos HACIA ADELANTE
-- (orden de destino mayor que el actual) y nunca frena pasar a Perdido ni
-- devolver un negocio. Al crear un negocio se aplica según la etapa donde nace.
-- Las etapas se buscan por clave, no por número.
-- ------------------------------------------------------------------

-- ¿El referidor de este negocio cobra comisión? Va con SECURITY DEFINER porque
-- quien mueve el negocio puede no ver al referidor (lo cargó otro vendedor) y
-- con RLS la regla A6 se saltaría sin decir nada. Solo devuelve un sí/no, y
-- solo a quien tiene perfil activo (o a la base misma, sin sesión).
create or replace function ventas.referidor_cobra_comision(p_referidor uuid)
returns boolean
language sql stable security definer set search_path = ventas, public as $$
  select coalesce(
    (select r.cobra_comision
       from ventas.referidores r
      where r.id = p_referidor
        and (auth.uid() is null or ventas.tiene_acceso())),
    false)
$$;

create or replace function ventas.fn_contacto_reglas_plan()
returns trigger
language plpgsql security invoker set search_path = ventas, public as $$
declare
  v_destino     etapas;
  v_o_origen    int;
  v_o_reunion   int;
  v_o_propuesta int;
  v_o_piloto    int;
  v_piso        numeric;
begin
  select * into v_destino from etapas where id = new.etapa_id;
  if not found then
    raise exception 'La etapa de destino no existe o no tienes acceso a ella';
  end if;

  -- Perder un negocio nunca se frena por datos (lo exige el motivo, en 01).
  if v_destino.tipo = 'perdido' then
    return new;
  end if;

  if tg_op = 'UPDATE' then
    if new.etapa_id is not distinct from old.etapa_id then
      return new;
    end if;
    select orden into v_o_origen from etapas where id = old.etapa_id;
    if not found then
      raise exception 'No encuentro la etapa actual del negocio o no tienes acceso a ella';
    end if;
    -- Hacia atrás o de lado: corregir nunca se frena.
    if v_destino.orden <= v_o_origen then
      return new;
    end if;
  end if;

  select orden into v_o_reunion   from etapas where clave = 'reunion';
  select orden into v_o_propuesta from etapas where clave = 'propuesta';
  select orden into v_o_piloto    from etapas where clave = 'piloto_pagado';

  if v_o_reunion is not null and v_destino.orden >= v_o_reunion
     and new.fuente is null then
    raise exception 'Falta la fuente del negocio: referido, red propia, llegó por su cuenta u otro';
  end if;

  if v_o_propuesta is not null and v_destino.orden >= v_o_propuesta then
    if new.cantidad_activos is null
       or new.tarifa_arranque is null
       or new.mensualidad is null then
      raise exception 'Faltan los datos de la propuesta: cuántos activos tiene, tarifa de arranque y mensualidad';
    end if;
    select coalesce(min(arranque_piso), 1000000) into v_piso from productos where activo;
    if new.tarifa_arranque < greatest(v_piso, 1000000) then
      raise exception 'La tarifa de arranque (%) está por debajo del piso aprobado (%)',
        new.tarifa_arranque, greatest(v_piso, 1000000);
    end if;
  end if;

  if v_o_piloto is not null and v_destino.orden >= v_o_piloto
     and new.referidor_id is not null
     and ventas.referidor_cobra_comision(new.referidor_id)
     and (not coalesce(new.referidor_no_es_revisor, false)
          or new.comision_revelada_fecha is null) then
    raise exception 'Antes del pago: falta la declaración del referidor (no es revisor fiscal de esta empresa) y la fecha en que se le reveló la comisión al cliente';
  end if;

  return new;
end $$;

-- Se crea al final de la sección 8 de cada corrida (allí se quita para la
-- migración). Corre después del de marcas de tiempo (orden alfabético).
create trigger tg_contacto_reglas_plan
  before insert or update of etapa_id on ventas.contactos
  for each row execute function ventas.fn_contacto_reglas_plan();


-- Las respuestas del cliente ('avanza' y 'se_queda') solo entran por
-- avanzar_negocio. De ahí sale la meta de pilotos (sección 11), así que no se
-- pueden fabricar con un INSERT directo por la API. La política de inserción
-- de avances (09) se deja: mover_negocio y marcar_perdido son SECURITY
-- INVOKER e insertan ahí 'ajuste' y 'perdido' (la app no inserta en avances
-- directo; todo pasa por esas funciones). La marca es una variable local de la
-- transacción que solo pone avanzar_negocio; por la API (PostgREST) no hay
-- forma de ponerla.
create or replace function ventas.fn_avance_solo_por_funcion()
returns trigger
language plpgsql security invoker set search_path = ventas, public as $$
begin
  if new.efecto in ('avanza', 'se_queda')
     and coalesce(current_setting('ventas.avance_por_funcion', true), '') <> 'si' then
    raise exception 'Las respuestas del cliente solo se registran contestando la pregunta de avance (avanzar_negocio)';
  end if;
  return new;
end $$;

drop trigger if exists tg_avance_solo_por_funcion on ventas.avances;
create trigger tg_avance_solo_por_funcion
  before insert on ventas.avances
  for each row execute function ventas.fn_avance_solo_por_funcion();


-- Avanzar contestando la pregunta. Las reglas de datos las pone el trigger
-- de arriba (con los mismos mensajes); aquí solo se decide el destino.
create or replace function ventas.avanzar_negocio(p_contacto uuid, p_respuesta uuid)
returns uuid
language plpgsql security invoker set search_path = ventas, public as $$
declare
  v_resp        respuestas_etapa;
  v_origen      etapas;
  v_destino     etapas;
  v_negocio     contactos;
  v_o_propuesta int;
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

  select orden into v_o_propuesta from etapas where clave = 'propuesta';

  if v_resp.efecto = 'avanza' then
    select * into v_destino
      from etapas
     where tipo = 'activa' and activa and orden > v_origen.orden
     order by orden limit 1;
    if not found then
      select * into v_destino from etapas where tipo = 'ganado' limit 1;
    end if;
  elsif v_resp.efecto = 'perdido' then
    select * into v_destino from etapas where tipo = 'perdido' limit 1;
    if v_resp.motivo_perdida_id is null then
      raise exception 'Esa respuesta lleva a Perdido pero no tiene motivo configurado';
    end if;
  else
    v_destino := v_origen;
  end if;

  -- Aquí salta el trigger de reglas si faltan datos.
  update contactos set
    etapa_id          = v_destino.id,
    motivo_perdida_id = case when v_resp.efecto = 'perdido'
                             then v_resp.motivo_perdida_id else motivo_perdida_id end,
    proxima_revision  = case when v_resp.efecto = 'se_queda' and v_resp.revisar_en_dias is not null
                             then (now() at time zone 'America/Bogota')::date + v_resp.revisar_en_dias
                             else proxima_revision end,
    valor             = case when v_resp.efecto = 'avanza'
                              and v_o_propuesta is not null and v_destino.orden >= v_o_propuesta
                              and valor is null
                             then tarifa_arranque + 12 * mensualidad else valor end
  where id = p_contacto;

  perform set_config('ventas.avance_por_funcion', 'si', true);
  insert into avances (
    contacto_id, etapa_id, respuesta_id, respuesta_texto, efecto, etapa_destino_id, vendedor_id
  ) values (
    p_contacto, v_origen.id, v_resp.id, v_resp.texto, v_resp.efecto, v_destino.id, auth.uid()
  );
  perform set_config('ventas.avance_por_funcion', '', true);

  return v_destino.id;
end $$;


-- ------------------------------------------------------------------
-- 11. Números del plan, calculados en la base (como el tablero)
-- ------------------------------------------------------------------

-- Pilotos pagados y entregados contra la meta. Sale de avances: un negocio
-- cuenta si ALGUNA VEZ se contestó que avanzó a Piloto pagado (o a Día 15),
-- aunque hoy ya esté en Mensualidad activa o se haya perdido por la garantía.
-- Solo cuentan las respuestas del cliente (efecto 'avanza'), que entran
-- únicamente por avanzar_negocio (ver tg_avance_solo_por_funcion): un «Solo
-- muévelo» ('ajuste') o una fila de historial_etapas metida por la API no
-- suman a la meta. Los de 05_ejemplos no cuentan. El corte es el 31 de marzo
-- de 2027 a medianoche de Bogotá.
create or replace function ventas.avance_pilotos()
returns table (
  meta            int,
  fecha_limite    date,
  pagados         bigint,
  entregados      bigint,
  dias_restantes  int
)
language sql stable security invoker set search_path = ventas, public as $$
  with m as (
    select pilotos_meta, pilotos_fecha_limite,
           ((pilotos_fecha_limite + 1)::timestamp at time zone 'America/Bogota') as corte
      from metas where ambito = 'global' limit 1
  ),
  paso as (
    select distinct a.contacto_id, e.clave
      from avances a
      join etapas e    on e.id = a.etapa_destino_id
      join contactos c on c.id = a.contacto_id
     where a.efecto = 'avanza'
       and e.clave in ('piloto_pagado', 'dia15')
       and coalesce(c.notas, '') not like 'EJEMPLO%'
       and ((select corte from m) is null or a.creado_en < (select corte from m))
  )
  select
    (select pilotos_meta from m),
    (select pilotos_fecha_limite from m),
    (select count(*) from paso where clave = 'piloto_pagado'),
    (select count(*) from paso where clave = 'dia15'),
    (select pilotos_fecha_limite - (now() at time zone 'America/Bogota')::date from m);
$$;

-- El canal: cuántos contadores y revisores van contactados y con reunión,
-- contra la meta de la junta.
create or replace function ventas.canal_resumen()
returns table (
  referidores          bigint,
  contactados          bigint,
  reuniones_agendadas  bigint,
  reuniones_hechas     bigint,
  refirieron           bigint,
  empresas_referidas   bigint,
  meta_contactados     int,
  meta_reuniones       int,
  fecha_limite         date
)
language sql stable security invoker set search_path = ventas, public as $$
  select
    (select count(*) from referidores where activo),
    (select count(*) from referidores where activo and fecha_primer_contacto is not null),
    (select count(*) from referidores where activo and fecha_reunion is not null),
    (select count(*) from referidores where activo and estado in ('Reunión hecha', 'Refirió')),
    (select count(distinct referidor_id) from contactos where referidor_id is not null),
    (select count(*) from contactos where fuente = 'Referido'),
    (select canal_meta_contactados from metas where ambito = 'global' limit 1),
    (select canal_meta_reuniones   from metas where ambito = 'global' limit 1),
    (select canal_fecha_limite     from metas where ambito = 'global' limit 1);
$$;


-- ------------------------------------------------------------------
-- 12. Seguridad de las tablas nuevas, con el mismo patrón que las demás
--   productos   → como etapas: todos los que tienen perfil leen, solo el super
--                 escribe (02).
--   referidores → como contactos: cada quien en su alcance; borrar, solo el
--                 super (09).
-- ------------------------------------------------------------------

alter table ventas.productos   enable row level security;
alter table ventas.referidores enable row level security;

drop policy if exists productos_lectura on ventas.productos;
create policy productos_lectura on ventas.productos
  for select to authenticated using (ventas.tiene_acceso());
drop policy if exists productos_escritura on ventas.productos;
create policy productos_escritura on ventas.productos
  for all to authenticated using (ventas.es_super()) with check (ventas.es_super());

drop policy if exists referidores_lectura   on ventas.referidores;
drop policy if exists referidores_insercion on ventas.referidores;
drop policy if exists referidores_edicion   on ventas.referidores;
drop policy if exists referidores_borrado   on ventas.referidores;
create policy referidores_lectura on ventas.referidores
  for select to authenticated using (ventas.alcanza_vendedor(vendedor_id));
create policy referidores_insercion on ventas.referidores
  for insert to authenticated with check (ventas.alcanza_vendedor(vendedor_id));
create policy referidores_edicion on ventas.referidores
  for update to authenticated
  using (ventas.alcanza_vendedor(vendedor_id))
  with check (ventas.alcanza_vendedor(vendedor_id));
create policy referidores_borrado on ventas.referidores
  for delete to authenticated using (ventas.es_super());

-- Permisos: solo lo que la API usa (sin TRUNCATE, ver auditoría H2). anon nada.
revoke all on ventas.productos, ventas.referidores from anon, authenticated;
grant select, insert, update, delete on ventas.productos, ventas.referidores to authenticated;
grant all on ventas.productos, ventas.referidores to service_role;

-- ------------------------------------------------------------------
-- 13. Un vendedor desactivado ya no ve sus negocios
--
-- alcanza_vendedor (02) devolvía true para «mis propios negocios» aunque el
-- perfil estuviera desactivado: quien salía de la empresa seguía leyendo y
-- editando sus contactos y referidores con su sesión. Ahora lo propio también
-- exige perfil activo. Misma firma, seguridad y search_path que en 02.
-- ------------------------------------------------------------------

create or replace function ventas.alcanza_vendedor(v uuid)
returns boolean language sql stable security definer set search_path = ventas, public as $$
  select case
    when auth.uid() is null then false
    when v = auth.uid()     then ventas.tiene_acceso()
    when ventas.mi_rol() = 'super' then true
    when ventas.mi_rol() = 'jefe'  then exists (
      select 1 from ventas.perfiles p
       where p.id = v
         and p.equipo_id is not null
         and p.equipo_id = ventas.mi_equipo()
    )
    else false
  end
$$;


-- Funciones: nadie sin sesión las invoca (como en 09). Las de trigger no
-- necesitan EXECUTE para dispararse, así que no se le dan a nadie.
revoke execute on function ventas.avanzar_negocio(uuid, uuid)       from public, anon;
revoke execute on function ventas.avance_pilotos()                  from public, anon;
revoke execute on function ventas.canal_resumen()                   from public, anon;
revoke execute on function ventas.tablero()                         from public, anon;
revoke execute on function ventas.alcanza_vendedor(uuid)            from public, anon;
revoke execute on function ventas.referidor_cobra_comision(uuid)    from public, anon;
revoke execute on function ventas.fn_referidor_fechas()             from public, anon, authenticated;
revoke execute on function ventas.fn_contacto_reglas_plan()         from public, anon, authenticated;
revoke execute on function ventas.fn_avance_solo_por_funcion()      from public, anon, authenticated;
grant execute on function ventas.avanzar_negocio(uuid, uuid)       to authenticated, service_role;
grant execute on function ventas.avance_pilotos()                  to authenticated, service_role;
grant execute on function ventas.canal_resumen()                   to authenticated, service_role;
grant execute on function ventas.tablero()                         to authenticated, service_role;
grant execute on function ventas.alcanza_vendedor(uuid)            to authenticated, service_role;
grant execute on function ventas.referidor_cobra_comision(uuid)    to authenticated, service_role;


-- ------------------------------------------------------------------
-- Comprobación dura: si falta alguna de las 7 etapas nuevas (por ejemplo,
-- porque ya había otra etapa con orden 10, 20, …) o si quedó un negocio que
-- no es «CANAL ·» en una etapa apagada, se cancela TODO el archivo.
-- ------------------------------------------------------------------

do $$
declare
  v_faltan text;
  v_n      int;
begin
  select string_agg(k, ', ') into v_faltan
    from unnest(array['contacto', 'reunion', 'precio', 'demo',
                      'propuesta', 'piloto_pagado', 'dia15']) as k
   where not exists (select 1 from ventas.etapas e
                      where e.clave = k and e.tipo = 'activa' and e.activa);
  if v_faltan is not null then
    raise exception 'sql/10 cancelado, no se guardó nada: faltan las etapas % (¿ya había otra etapa con ese orden?)', v_faltan;
  end if;

  select count(*) into v_n
    from ventas.contactos c
    join ventas.etapas e on e.id = c.etapa_id
   where not e.activa
     and c.nombre not like 'CANAL ·%';
  if v_n > 0 then
    raise exception 'sql/10 cancelado, no se guardó nada: % negocio(s) que no son «CANAL ·» quedarían en una etapa apagada', v_n;
  end if;
end $$;

commit;


-- ------------------------------------------------------------------
-- Comprobación. Debe salir: las 7 etapas nuevas activas, Mensualidad activa
-- y Perdido; las viejas 1 a 5 con activa = false y 0 negocios (salvo los
-- contadores anotados como «CANAL ·», que se pasan a mano a Referidores).
-- ------------------------------------------------------------------

select e.orden, e.clave, e.nombre, e.tipo, e.activa,
       (select count(*) from ventas.contactos c where c.etapa_id = e.id) as negocios
  from ventas.etapas e
 order by e.orden;
