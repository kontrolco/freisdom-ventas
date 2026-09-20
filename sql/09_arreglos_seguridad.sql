-- ============================================
-- FREISDOM · Herramienta de seguimiento comercial
-- 09 · Arreglos salidos de la revisión de seguridad
-- ============================================

set search_path = ventas, extensions;

-- ------------------------------------------------------------------
-- 1. historial_etapas solo tenía política de lectura.
--
-- El trigger que la llena va con SECURITY DEFINER y se salta el RLS, así que
-- nadie lo notó. Pero mover_negocio es SECURITY INVOKER —y tiene que serlo, o
-- cualquier vendedor movería negocios ajenos— y también inserta ahí, para
-- anotar las etapas que un negocio se saltó. Sin esta política ese insert
-- falla, y falla justo al cargar un negocio que ya venía andando.
--
-- La tentación es poner mover_negocio en definer. Sería peor: convertiría la
-- función en un salto libre sobre el RLS de contactos.
-- ------------------------------------------------------------------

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

-- ------------------------------------------------------------------
-- 2. Nadie borra su propia medición.
--
-- avances y actividades tenían política "for all", que incluye DELETE. Un
-- vendedor podía borrar el rastro de qué contestó y cuándo, o vaciar sus
-- actividades, que son de donde sale la métrica de adopción. Y contactos
-- también: al borrar un negocio, las cascadas se llevan su historial completo
-- sin pasar por RLS.
--
-- Una herramienta cuyo propósito es medir gente no puede dejar que la gente
-- borre la medición. Se parte "for all" en operaciones separadas y se deja el
-- borrado solo para el super.
-- ------------------------------------------------------------------

do $$
declare t text;
begin
  foreach t in array array['contactos', 'actividades', 'avances']
  loop
    execute format('drop policy if exists %I on ventas.%I', t || '_alcance', t);
    execute format('drop policy if exists %I on ventas.%I', t || '_borrado', t);
  end loop;
end $$;

-- contactos: leer, crear y editar dentro de tu alcance. Borrar, solo el super.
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

-- actividades y avances: se registran y se leen. No se editan ni se borran.
-- Un registro con fecha que se puede reescribir no es un registro.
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

-- ------------------------------------------------------------------
-- 3. Ninguna función del esquema queda abierta a internet.
--
-- Postgres concede EXECUTE a PUBLIC al crear una función. Como anon tiene
-- usage sobre el esquema, hoy cualquiera con la llave anónima —que viaja en el
-- navegador de todos los clientes de FREISDOM— puede invocar las funciones.
-- Ninguna filtra nada ahora mismo, pero es por cómo están escritas, no porque
-- haya una barrera. La próxima que alguien escriba sin comprobar el llamante
-- sería invocable desde cualquier parte.
-- ------------------------------------------------------------------

revoke execute on all functions in schema ventas from public;
alter default privileges in schema ventas revoke execute on functions from public;

grant execute on all functions in schema ventas to authenticated, service_role;

-- ------------------------------------------------------------------
-- 4. Consistencia: la única función trigger a la que le faltaba el search_path.
-- Hoy no es explotable (es invoker y solo usa now()), pero el día que alguien
-- le agregue security definer sin mirar, sí lo sería.
-- ------------------------------------------------------------------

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

-- Comprobación: ninguna fila debe decir 'ALL' en operacion.
select tablename, policyname, cmd as operacion
  from pg_policies
 where schemaname = 'ventas'
   and tablename in ('contactos', 'actividades', 'avances', 'historial_etapas')
 order by tablename, cmd;
