set search_path = ventas, extensions;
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
drop policy if exists perfiles_lectura on perfiles;
create policy perfiles_lectura on perfiles for select to authenticated
  using (
    id = auth.uid()
    or es_super()
    or (mi_rol() = 'jefe' and equipo_id is not null and equipo_id = mi_equipo())
  );
drop policy if exists perfiles_escritura on perfiles;
create policy perfiles_escritura on perfiles for all to authenticated
  using (es_super()) with check (es_super());
drop policy if exists equipos_lectura on equipos;
create policy equipos_lectura on equipos for select to authenticated
  using (tiene_acceso());
drop policy if exists equipos_escritura on equipos;
create policy equipos_escritura on equipos for all to authenticated
  using (es_super()) with check (es_super());
do $$
declare t text;
begin
  foreach t in array array['etapas', 'respuestas_etapa', 'motivos_perdida', 'metas']
  loop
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
drop policy if exists contactos_alcance on contactos;
create policy contactos_alcance on contactos for all to authenticated
  using (alcanza_vendedor(vendedor_id))
  with check (alcanza_vendedor(vendedor_id));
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
drop policy if exists historial_lectura on historial_etapas;
create policy historial_lectura on historial_etapas for select to authenticated
  using (
    exists (select 1 from contactos c
             where c.id = contacto_id and alcanza_vendedor(c.vendedor_id))
  );
grant usage on schema ventas to anon, authenticated, service_role;
grant all on all tables    in schema ventas to authenticated, service_role;
grant all on all sequences in schema ventas to authenticated, service_role;
grant execute on all functions in schema ventas to authenticated, service_role;
alter default privileges in schema ventas
  grant all on tables to authenticated, service_role;
alter default privileges in schema ventas
  grant all on sequences to authenticated, service_role;
alter default privileges in schema ventas
  grant execute on functions to authenticated, service_role;
