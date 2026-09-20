-- ============================================
-- FREISDOM · Herramienta de seguimiento comercial
-- 02 · Seguridad a nivel de fila
--
-- Regla de entrada: si no tienes fila activa en perfiles, no ves NADA. Ni las
-- etapas, ni la configuración, ni un solo negocio. Esto es lo que hace que la
-- herramienta sea privada aunque la llave anónima viaje en el navegador: la
-- llave anónima sola no alcanza para leer nada.
--
-- Alcance por rol:
--   vendedor → sus propios negocios
--   jefe     → los suyos y los de su equipo
--   super    → todo, y es el único que edita la configuración
-- ============================================

set search_path = ventas, extensions;

-- ------------------------------------------------------------------
-- Funciones de apoyo
--
-- Van con SECURITY DEFINER a propósito: una política sobre perfiles que
-- consulte perfiles se llama a sí misma y Postgres aborta por recursión.
-- Con DEFINER la consulta interna no vuelve a pasar por RLS y se corta el ciclo.
--
-- Van con STABLE también a propósito: así Postgres las evalúa una vez por
-- consulta y no una vez por fila. Con mil vendedores y cien mil negocios, esa
-- diferencia es la que separa un tablero que abre de uno que no.
-- ------------------------------------------------------------------

create or replace function mi_rol()
returns text language sql stable security definer set search_path = ventas, public as $$
  select rol from perfiles where id = auth.uid() and activo
$$;

create or replace function mi_equipo()
returns uuid language sql stable security definer set search_path = ventas, public as $$
  select equipo_id from perfiles where id = auth.uid() and activo
$$;

create or replace function tiene_acceso()
returns boolean language sql stable security definer set search_path = ventas, public as $$
  select exists (select 1 from perfiles where id = auth.uid() and activo)
$$;

create or replace function es_super()
returns boolean language sql stable security definer set search_path = ventas, public as $$
  select coalesce(mi_rol() = 'super', false)
$$;

-- El corazón del asunto: ¿alcanzo a ver los negocios de este vendedor?
create or replace function alcanza_vendedor(v uuid)
returns boolean language sql stable security definer set search_path = ventas, public as $$
  select case
    when auth.uid() is null then false
    when v = auth.uid()     then true
    when mi_rol() = 'super' then true
    when mi_rol() = 'jefe'  then exists (
      select 1 from perfiles p
       where p.id = v
         and p.equipo_id is not null
         and p.equipo_id = mi_equipo()
    )
    else false
  end
$$;

-- ------------------------------------------------------------------
-- Encender RLS en todo. Sin excepciones: en esta base no hay ninguna tabla
-- que un desconocido tenga por qué leer.
-- ------------------------------------------------------------------

alter table ventas.equipos           enable row level security;
alter table ventas.perfiles          enable row level security;
alter table ventas.etapas            enable row level security;
alter table ventas.respuestas_etapa  enable row level security;
alter table ventas.motivos_perdida   enable row level security;
alter table ventas.metas             enable row level security;
alter table ventas.contactos         enable row level security;
alter table ventas.actividades       enable row level security;
alter table ventas.avances           enable row level security;
alter table ventas.historial_etapas  enable row level security;

-- ------------------------------------------------------------------
-- Perfiles y equipos
-- ------------------------------------------------------------------

drop policy if exists perfiles_lectura on perfiles;
create policy perfiles_lectura on perfiles for select to authenticated
  using (
    id = auth.uid()
    or es_super()
    or (mi_rol() = 'jefe' and equipo_id is not null and equipo_id = mi_equipo())
  );

-- Nadie se da de alta solo. Las cuentas las crea el super.
drop policy if exists perfiles_escritura on perfiles;
create policy perfiles_escritura on perfiles for all to authenticated
  using (es_super()) with check (es_super());

drop policy if exists equipos_lectura on equipos;
create policy equipos_lectura on equipos for select to authenticated
  using (tiene_acceso());

drop policy if exists equipos_escritura on equipos;
create policy equipos_escritura on equipos for all to authenticated
  using (es_super()) with check (es_super());

-- ------------------------------------------------------------------
-- Configuración del proceso: todos la leen, solo el super la cambia.
-- Un vendedor tiene que poder ver la pregunta de avance y su SLA; cambiarle
-- el SLA a su propia etapa para no salir en rojo, no.
-- ------------------------------------------------------------------

do $$
declare t text;
begin
  foreach t in array array['etapas', 'respuestas_etapa', 'motivos_perdida', 'metas']
  loop
    -- El nombre de la política se arma antes y se pasa entero a %I. Escribir
    -- '%I_lectura' pondría el sufijo por fuera de las comillas del
    -- identificador y rompería en cuanto una tabla necesite comillas.
    execute format('drop policy if exists %I on ventas.%I', t || '_lectura', t);
    execute format(
      'create policy %I on ventas.%I for select to authenticated using (ventas.tiene_acceso())',
      t || '_lectura', t);
    execute format('drop policy if exists %I on ventas.%I', t || '_escritura', t);
    execute format(
      'create policy %I on ventas.%I for all to authenticated using (ventas.es_super()) with check (ventas.es_super())',
      t || '_escritura', t);
  end loop;
end $$;

-- ------------------------------------------------------------------
-- Los negocios
-- ------------------------------------------------------------------

drop policy if exists contactos_alcance on contactos;
create policy contactos_alcance on contactos for all to authenticated
  using (alcanza_vendedor(vendedor_id))
  with check (alcanza_vendedor(vendedor_id));

-- Doble condición: la actividad tiene que ser de un vendedor que alcanzo Y
-- sobre un negocio que alcanzo. Si no, un jefe podría colgar actividades suyas
-- en negocios de otro equipo.
drop policy if exists actividades_alcance on actividades;
create policy actividades_alcance on actividades for all to authenticated
  using (
    exists (select 1 from contactos c
             where c.id = contacto_id and alcanza_vendedor(c.vendedor_id))
  )
  with check (
    alcanza_vendedor(vendedor_id)
    and exists (select 1 from contactos c
                 where c.id = contacto_id and alcanza_vendedor(c.vendedor_id))
  );

drop policy if exists avances_alcance on avances;
create policy avances_alcance on avances for all to authenticated
  using (
    exists (select 1 from contactos c
             where c.id = contacto_id and alcanza_vendedor(c.vendedor_id))
  )
  with check (
    alcanza_vendedor(vendedor_id)
    and exists (select 1 from contactos c
                 where c.id = contacto_id and alcanza_vendedor(c.vendedor_id))
  );

-- El historial lo escribe el trigger (que va con DEFINER y no pasa por aquí).
-- Esta política es solo para leerlo: es de donde sale la conversión real.
drop policy if exists historial_lectura on historial_etapas;
create policy historial_lectura on historial_etapas for select to authenticated
  using (
    exists (select 1 from contactos c
             where c.id = contacto_id and alcanza_vendedor(c.vendedor_id))
  );

-- ------------------------------------------------------------------
-- Permisos del esquema.
--
-- El esquema public de Supabase viene con permisos para los roles anon y
-- authenticated. Un esquema nuevo NO: sin esto, PostgREST responde
-- "permission denied" aunque el esquema esté expuesto y el RLS bien puesto.
--
-- Esto NO abre los datos: el RLS de arriba sigue decidiendo qué filas ve cada
-- quien. Un GRANT sin política que lo respalde no deja pasar nada, y aquí
-- todas las tablas ya tienen sus políticas.
--
-- anon se queda solo con usage sobre el esquema y sin permiso sobre las
-- tablas: nadie sin sesión tiene nada que hacer aquí.
-- ------------------------------------------------------------------

grant usage on schema ventas to anon, authenticated, service_role;

grant all on all tables    in schema ventas to authenticated, service_role;
grant all on all sequences in schema ventas to authenticated, service_role;
grant execute on all functions in schema ventas to authenticated, service_role;

-- Para las tablas y funciones que se creen después de este archivo.
alter default privileges in schema ventas
  grant all on tables to authenticated, service_role;
alter default privileges in schema ventas
  grant all on sequences to authenticated, service_role;
alter default privileges in schema ventas
  grant execute on functions to authenticated, service_role;
