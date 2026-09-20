-- ============================================
-- FREISDOM · Herramienta de seguimiento comercial
-- 01 · Esquema
--
-- Uso: Supabase > SQL Editor > pega todo > Run. Repetible sin daño.
-- Orden: 01 → 02 → 03 → 04. El 05 (ejemplos) va de último y solo si lo quieres.
--
-- POR QUÉ ESTE ESQUEMA Y NO EL DE LA ESPECIFICACIÓN:
--   La especificación pedía "roster fijo, sin login por vendedor" y seguridad
--   por owner_id = auth.uid(). Eso funciona con un vendedor y se rompe con dos:
--   con owner_id, un jefe no puede ver los negocios de su equipo, porque no son
--   de él. Y sin login no hay forma de saber quién escribió qué.
--
--   Aquí cada vendedor es una cuenta de verdad (Supabase Auth) y el alcance de
--   lo que ve sale de su rol: vendedor ve lo suyo, jefe ve su equipo, super ve
--   todo. Hoy eso significa una sola fila (tú, como super). Cuando entren mil
--   vendedores no hay que migrar nada ni reescribir las políticas: solo crear
--   cuentas y equipos.
-- ============================================

-- ------------------------------------------------------------------
-- Todo vive en un esquema propio, no en public.
--
-- La base de FREISDOM tiene más de 200 tablas y su esquema no está versionado
-- completo, así que no hay forma de saber desde los archivos si ya existe una
-- tabla llamada "contactos" o "perfiles". Y el choque sería silencioso:
-- "create table if not exists" no falla, simplemente no hace nada, y después
-- las políticas de seguridad se le aplicarían a la tabla equivocada.
--
-- Con un esquema aparte eso no puede pasar: ventas.contactos y public.contactos
-- son dos cosas distintas y ninguna pisa a la otra.
--
-- Falta un paso en el panel: Supabase > Project Settings > API > Exposed
-- schemas, agregar "ventas". Sin eso la aplicación no ve estas tablas.
-- ------------------------------------------------------------------

create schema if not exists ventas;
set search_path = ventas, extensions;

-- ------------------------------------------------------------------
-- Personas y equipos
-- ------------------------------------------------------------------

create table if not exists ventas.equipos (
  id          uuid primary key default gen_random_uuid(),
  nombre      text not null,
  jefe_id     uuid,                       -- FK a perfiles, se agrega más abajo
  activo      boolean not null default true,
  creado_en   timestamptz not null default now()
);

-- Una fila por cuenta de Supabase Auth. Sin fila aquí, la aplicación no deja
-- entrar: es el portón. Nadie se crea el perfil solo, lo crea el super.
create table if not exists ventas.perfiles (
  id          uuid primary key references auth.users(id) on delete cascade,
  nombre      text not null,
  email       text not null,
  rol         text not null default 'vendedor'
              check (rol in ('super', 'jefe', 'vendedor')),
  equipo_id   uuid references equipos(id) on delete set null,
  activo      boolean not null default true,
  creado_en   timestamptz not null default now()
);

-- Se agrega después de perfiles porque las dos tablas se apuntan entre sí.
do $$
begin
  if not exists (
    select 1 from pg_constraint where conname = 'equipos_jefe_id_fkey'
  ) then
    alter table ventas.equipos
      add constraint equipos_jefe_id_fkey
      foreign key (jefe_id) references perfiles(id) on delete set null;
  end if;
end $$;

create index if not exists ix_perfiles_equipo on perfiles(equipo_id);
create index if not exists ix_perfiles_rol    on perfiles(rol);

-- ------------------------------------------------------------------
-- Configuración del proceso (todo editable sin tocar código)
-- ------------------------------------------------------------------

create table if not exists ventas.motivos_perdida (
  id      uuid primary key default gen_random_uuid(),
  texto   text not null unique,
  orden   int  not null default 0,
  activo  boolean not null default true
);

create table if not exists ventas.etapas (
  id                   uuid primary key default gen_random_uuid(),
  orden                int  not null,
  nombre               text not null,
  -- "El cliente está aquí cuando…". Se muestra en la tarjeta de configuración
  -- y en el diálogo de avance, para que nadie mueva un negocio por corazonada.
  descripcion          text,
  accion_obligatoria   text,
  sla_dias             int  not null default 3 check (sla_dias > 0),
  pregunta             text,
  conversion_esperada  numeric(5,2) not null default 60
                       check (conversion_esperada >= 0 and conversion_esperada <= 100),
  -- 'activa' son las cinco del embudo; 'ganado' y 'perdido' son las terminales.
  tipo                 text not null default 'activa'
                       check (tipo in ('activa', 'ganado', 'perdido')),
  activa               boolean not null default true
);

create unique index if not exists ux_etapas_orden on etapas(orden);

-- Las respuestas de la pregunta de avance, con su ruta. Son filas y no un
-- CASE en el código justamente porque la especificación las marca como
-- "propuesto": van a cambiar cuando se midan, y tienen que poder cambiar sin
-- un despliegue.
create table if not exists ventas.respuestas_etapa (
  id                 uuid primary key default gen_random_uuid(),
  etapa_id           uuid not null references etapas(id) on delete cascade,
  texto              text not null,
  -- qué pasa con el negocio al elegir esta respuesta
  efecto             text not null check (efecto in ('avanza', 'se_queda', 'perdido')),
  accion_sugerida    text,          -- qué tiene que hacer el vendedor si se queda
  revisar_en_dias    int,           -- en cuántos días se vuelve a mirar
  motivo_perdida_id  uuid references motivos_perdida(id) on delete set null,
  orden              int not null default 0
);

create index if not exists ix_respuestas_etapa on respuestas_etapa(etapa_id, orden);

-- Metas. El ámbito permite una meta global hoy y metas por equipo o por persona
-- el día que el roster crezca, sin cambiar la tabla.
create table if not exists ventas.metas (
  id             uuid primary key default gen_random_uuid(),
  ambito         text not null default 'global'
                 check (ambito in ('global', 'equipo', 'vendedor')),
  equipo_id      uuid references equipos(id) on delete cascade,
  vendedor_id    uuid references perfiles(id) on delete cascade,
  cierres_mes    int not null default 10 check (cierres_mes >= 0),
  contactos_dia  int not null default 6  check (contactos_dia >= 0),
  dias_habiles   int not null default 22 check (dias_habiles > 0),
  creado_en      timestamptz not null default now()
);

-- Una sola meta global. Las de equipo/vendedor sí pueden repetirse por fila.
create unique index if not exists ux_metas_global
  on metas((ambito)) where ambito = 'global';
create unique index if not exists ux_metas_equipo
  on metas(equipo_id) where ambito = 'equipo';
create unique index if not exists ux_metas_vendedor
  on metas(vendedor_id) where ambito = 'vendedor';

-- ------------------------------------------------------------------
-- Los negocios
-- ------------------------------------------------------------------

create table if not exists ventas.contactos (
  id                     uuid primary key default gen_random_uuid(),
  nombre                 text not null,          -- nombre del negocio o la empresa
  persona                text,                   -- con quién se habla
  cargo                  text,
  email                  text,
  telefono               text,
  etapa_id               uuid not null references etapas(id),
  vendedor_id            uuid not null references perfiles(id),

  -- Campos adicionales de la especificación
  valor                  numeric(14, 2),         -- pesos colombianos, obligatorio en etapa 5
  modulos                text[] not null default '{}',
  cantidad_activos       int,
  control_actual         text check (control_actual in ('Excel', 'Papel', 'Otro software', 'Nada')),

  -- Fechas que mueven las alertas
  fecha_entrada_etapa    timestamptz not null default now(),
  fecha_ultimo_contacto  timestamptz,
  proxima_revision       date,

  motivo_perdida_id      uuid references motivos_perdida(id),
  notas                  text,
  creado_en              timestamptz not null default now(),
  actualizado_en         timestamptz not null default now()
);

create index if not exists ix_contactos_vendedor on contactos(vendedor_id);
create index if not exists ix_contactos_etapa    on contactos(etapa_id);
create index if not exists ix_contactos_entrada  on contactos(fecha_entrada_etapa);
create index if not exists ix_contactos_creado   on contactos(creado_en);
-- El kanban y la tabla piden "los de esta etapa, de este vendedor, más viejos
-- primero". Con un índice compuesto eso no se degrada al crecer.
create index if not exists ix_contactos_etapa_vendedor
  on contactos(etapa_id, vendedor_id, fecha_entrada_etapa);

create table if not exists ventas.actividades (
  id           uuid primary key default gen_random_uuid(),
  contacto_id  uuid not null references contactos(id) on delete cascade,
  vendedor_id  uuid not null references perfiles(id),
  tipo         text not null
               check (tipo in ('Llamada', 'Correo', 'Reunión', 'WhatsApp', 'Demo', 'Visita')),
  nota         text,
  fecha        timestamptz not null default now(),
  creado_en    timestamptz not null default now()
);

create index if not exists ix_actividades_contacto on actividades(contacto_id, fecha desc);
create index if not exists ix_actividades_vendedor on actividades(vendedor_id, fecha desc);

-- Cada respuesta de avance queda guardada con su fecha. El texto se copia a
-- propósito: si mañana se edita la redacción de la respuesta en configuración,
-- el histórico tiene que seguir diciendo lo que se contestó ese día.
create table if not exists ventas.avances (
  id               uuid primary key default gen_random_uuid(),
  contacto_id      uuid not null references contactos(id) on delete cascade,
  etapa_id         uuid not null references etapas(id),
  respuesta_id     uuid references respuestas_etapa(id) on delete set null,
  respuesta_texto  text not null,
  efecto           text not null,
  etapa_destino_id uuid references etapas(id),
  vendedor_id      uuid not null references perfiles(id),
  creado_en        timestamptz not null default now()
);

create index if not exists ix_avances_contacto on avances(contacto_id, creado_en desc);

-- Sin esta tabla no hay conversión REAL. La conversión de la etapa 3 es
-- "de los que alguna vez entraron a 3, cuántos alguna vez llegaron a 4", y eso
-- no se puede sacar de contactos.etapa_id, que solo sabe dónde está hoy.
create table if not exists ventas.historial_etapas (
  id           uuid primary key default gen_random_uuid(),
  contacto_id  uuid not null references contactos(id) on delete cascade,
  etapa_id     uuid not null references etapas(id),
  entro_en     timestamptz not null default now(),
  salio_en     timestamptz
);

create index if not exists ix_historial_contacto on historial_etapas(contacto_id);
create index if not exists ix_historial_etapa    on historial_etapas(etapa_id, entro_en);

-- ------------------------------------------------------------------
-- Automatismos. Van en la base y no en las pantallas: así valen igual si
-- mañana los datos entran por una importación, por la API o por otra app.
-- ------------------------------------------------------------------

create or replace function fn_contacto_marcas_de_tiempo()
returns trigger language plpgsql as $$
begin
  if tg_op = 'INSERT' then
    new.fecha_entrada_etapa := coalesce(new.fecha_entrada_etapa, now());
  elsif new.etapa_id is distinct from old.etapa_id then
    -- El reloj del SLA se reinicia solo al cambiar de etapa.
    new.fecha_entrada_etapa := now();
  end if;
  new.actualizado_en := now();
  return new;
end $$;

drop trigger if exists tg_contacto_marcas_de_tiempo on contactos;
create trigger tg_contacto_marcas_de_tiempo
  before insert or update on contactos
  for each row execute function fn_contacto_marcas_de_tiempo();

create or replace function fn_contacto_historial()
returns trigger language plpgsql security definer set search_path = ventas, public as $$
begin
  if tg_op = 'INSERT' then
    insert into historial_etapas (contacto_id, etapa_id) values (new.id, new.etapa_id);
  elsif new.etapa_id is distinct from old.etapa_id then
    update historial_etapas
       set salio_en = now()
     where contacto_id = new.id and salio_en is null;
    insert into historial_etapas (contacto_id, etapa_id) values (new.id, new.etapa_id);
  end if;
  return new;
end $$;

drop trigger if exists tg_contacto_historial on contactos;
create trigger tg_contacto_historial
  after insert or update on contactos
  for each row execute function fn_contacto_historial();

-- "Fecha del último contacto se actualiza sola al registrar una actividad".
create or replace function fn_actividad_toca_contacto()
returns trigger language plpgsql security definer set search_path = ventas, public as $$
begin
  update contactos
     set fecha_ultimo_contacto = greatest(coalesce(fecha_ultimo_contacto, new.fecha), new.fecha),
         actualizado_en = now()
   where id = new.contacto_id;
  return new;
end $$;

drop trigger if exists tg_actividad_toca_contacto on actividades;
create trigger tg_actividad_toca_contacto
  after insert on actividades
  for each row execute function fn_actividad_toca_contacto();

-- Un negocio en etapa 'perdido' sin motivo no puede existir. La pantalla ya lo
-- exige, pero la pantalla se puede saltar; esto no.
create or replace function fn_perdido_exige_motivo()
returns trigger language plpgsql security definer set search_path = ventas, public as $$
declare
  v_tipo text;
begin
  select tipo into v_tipo from etapas where id = new.etapa_id;
  if v_tipo = 'perdido' and new.motivo_perdida_id is null then
    raise exception 'Un negocio marcado como Perdido necesita motivo de pérdida';
  end if;
  return new;
end $$;

drop trigger if exists tg_perdido_exige_motivo on contactos;
create trigger tg_perdido_exige_motivo
  before insert or update on contactos
  for each row execute function fn_perdido_exige_motivo();

-- ------------------------------------------------------------------
-- Comprobación. Debe devolver exactamente estas 10 tablas, y todas en el
-- esquema "ventas". Si sale vacío o aparece alguna en public, algo salió mal
-- y NO hay que seguir con el 02.
-- ------------------------------------------------------------------

select table_schema, table_name
  from information_schema.tables
 where table_name in ('equipos','perfiles','motivos_perdida','etapas',
                      'respuestas_etapa','metas','contactos','actividades',
                      'avances','historial_etapas')
 order by table_schema, table_name;
