set search_path = ventas, extensions;
drop policy if exists historial_insercion on ventas.historial_etapas;
create policy historial_insercion on ventas.historial_etapas
  for insert to authenticated
  with check (
    exists (
      select 1 from ventas.contactos c
       where c.id = contacto_id
         and ventas.alcanza_vendedor(c.vendedor_id)
    )
  );
do $$
declare t text;
begin
  foreach t in array array['contactos', 'actividades', 'avances']
  loop
    execute format('drop policy if exists %I on ventas.%I', t || '_alcance', t);
    execute format('drop policy if exists %I on ventas.%I', t || '_borrado', t);
  end loop;
end $$;
create policy contactos_lectura on ventas.contactos
  for select to authenticated using (ventas.alcanza_vendedor(vendedor_id));
create policy contactos_insercion on ventas.contactos
  for insert to authenticated with check (ventas.alcanza_vendedor(vendedor_id));
create policy contactos_edicion on ventas.contactos
  for update to authenticated
  using (ventas.alcanza_vendedor(vendedor_id))
  with check (ventas.alcanza_vendedor(vendedor_id));
create policy contactos_borrado on ventas.contactos
  for delete to authenticated using (ventas.es_super());
do $$
declare t text;
begin
  foreach t in array array['actividades', 'avances']
  loop
    execute format(
      'create policy %I on ventas.%I for select to authenticated using (
         exists (select 1 from ventas.contactos c
                  where c.id = contacto_id and ventas.alcanza_vendedor(c.vendedor_id)))',
      t || '_lectura', t);
    execute format(
      'create policy %I on ventas.%I for insert to authenticated with check (
         ventas.alcanza_vendedor(vendedor_id)
         and exists (select 1 from ventas.contactos c
                      where c.id = contacto_id and ventas.alcanza_vendedor(c.vendedor_id)))',
      t || '_insercion', t);
    execute format(
      'create policy %I on ventas.%I for delete to authenticated using (ventas.es_super())',
      t || '_borrado', t);
  end loop;
end $$;
revoke execute on all functions in schema ventas from public;
alter default privileges in schema ventas revoke execute on functions from public;
grant execute on all functions in schema ventas to authenticated, service_role;
create or replace function ventas.fn_contacto_marcas_de_tiempo()
returns trigger language plpgsql set search_path = ventas, public as $$
begin
  if tg_op = 'INSERT' then
    new.fecha_entrada_etapa := coalesce(new.fecha_entrada_etapa, now());
  elsif new.etapa_id is distinct from old.etapa_id then
    new.fecha_entrada_etapa := now();
  end if;
  new.actualizado_en := now();
  return new;
end $$;
select tablename, policyname, cmd as operacion
  from pg_policies
 where schemaname = 'ventas'
   and tablename in ('contactos', 'actividades', 'avances', 'historial_etapas')
 order by tablename, cmd;
