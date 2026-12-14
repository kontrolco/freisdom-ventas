-- ============================================================================
-- 11 · Prospectos: empresas candidatas, SIN contactar (14 dic 2026)
--
-- Por qué: el fundador pidió cargar datos en el CRM sin contactar a nadie.
-- Las etapas del embudo (sql/10) empiezan en «Contacto recibido», que supone
-- que ya hubo contacto y arranca un plazo de 2 días para llamar. Meter
-- empresas ahí inflaría el embudo y empujaría a llamarlas. Por eso van en una
-- tabla aparte, que no cuenta en ningún indicador ni en el tablero.
--
-- Qué hace:
--   - Crea ventas.prospectos (datos públicos de Supersociedades por empresa).
--   - Estado por defecto «No contactar». Solo el super la ve y la edita.
--   - Nada aquí envía correos ni mensajes: el CRM no tiene envío automático.
--
-- Se puede correr dos veces. Requiere 01, 02 y 10. Si se vuelve a correr 02,
-- correr 11 otra vez después: 02 devuelve permisos de borrado a todas las tablas. Los datos de las empresas
-- NO están en este archivo (este repositorio es público): van en un archivo
-- aparte en el repositorio privado del producto, comercial/crm-prospectos.sql.
-- ============================================================================

begin;

create table if not exists ventas.prospectos (
  id            uuid primary key default gen_random_uuid(),
  nit           text not null unique check (nit ~ '^[0-9]{6,12}$'),
  razon_social  text not null,
  ciiu          text,
  actividad     text,
  ventas_m      numeric(14, 0),   -- millones de pesos, último año reportado
  activos_m     numeric(14, 0),
  utilidad_m    numeric(14, 0),
  senales       text,             -- preguntas para la reunión, no conclusiones
  fuente_datos  text not null default 'Supersociedades vía Croma',
  anio_dato     int,
  estado        text not null default 'No contactar'
                check (estado in ('No contactar', 'Lista para el canal', 'Descartada')),
  contacto_id   uuid references ventas.contactos(id) on delete set null,
  notas         text,
  creado_en     timestamptz not null default now(),
  actualizado_en timestamptz not null default now()
);

comment on table ventas.prospectos is
  'Empresas candidatas sin contactar. No cuentan en el embudo. Pasar a «Lista para el canal» solo por decisión escrita del fundador; el contacto va por un contador (marketing.md §3).';

alter table ventas.prospectos enable row level security;

revoke all on ventas.prospectos from anon, authenticated;
grant select, insert, update on ventas.prospectos to authenticated;

drop policy if exists prospectos_lectura  on ventas.prospectos;
drop policy if exists prospectos_insercion on ventas.prospectos;
drop policy if exists prospectos_edicion  on ventas.prospectos;
create policy prospectos_lectura   on ventas.prospectos for select to authenticated using (ventas.es_super());
create policy prospectos_insercion on ventas.prospectos for insert to authenticated with check (ventas.es_super());
create policy prospectos_edicion   on ventas.prospectos for update to authenticated
  using (ventas.es_super()) with check (ventas.es_super());
-- Sin política de borrado: un prospecto se marca «Descartada», no se borra.

create or replace function ventas.fn_prospecto_actualizado()
returns trigger language plpgsql set search_path = ventas, public as $$
begin
  new.actualizado_en := now();
  return new;
end $$;

drop trigger if exists tg_prospecto_actualizado on ventas.prospectos;
create trigger tg_prospecto_actualizado
  before update on ventas.prospectos
  for each row execute function ventas.fn_prospecto_actualizado();

-- Verificación
do $$
begin
  if not exists (select 1 from pg_tables where schemaname = 'ventas' and tablename = 'prospectos') then
    raise exception 'No se creó ventas.prospectos';
  end if;
  if not (select relrowsecurity from pg_class where oid = 'ventas.prospectos'::regclass) then
    raise exception 'RLS no quedó activa en ventas.prospectos';
  end if;
  if (select count(*) from pg_policies where schemaname = 'ventas' and tablename = 'prospectos') <> 3 then
    raise exception 'ventas.prospectos debe tener exactamente 3 políticas (lectura, inserción, edición)';
  end if;
  if exists (select 1 from pg_policies where schemaname = 'ventas' and tablename = 'prospectos' and cmd in ('DELETE', 'ALL')) then
    raise exception 'ventas.prospectos no debe tener política de borrado';
  end if;
  if has_table_privilege('authenticated', 'ventas.prospectos', 'DELETE')
     or has_table_privilege('anon', 'ventas.prospectos', 'SELECT') then
    raise exception 'Permisos de más en ventas.prospectos: corre 11 otra vez (02 los devuelve si se corre después)';
  end if;
end $$;

commit;
