-- ============================================
-- FREISDOM · Herramienta de seguimiento comercial
-- 06 · Mover un negocio de etapa
--
-- Es una sola función y no tres llamadas desde el navegador porque las tres
-- tienen que pasar juntas o no pasar: cambiar la etapa, guardar la respuesta
-- con su fecha y fijar la próxima revisión. Si se hacen por separado y la
-- segunda falla, queda un negocio movido del que nadie sabe por qué se movió,
-- y el embudo empieza a mentir.
--
-- Va con SECURITY INVOKER: si el vendedor no alcanza ese negocio, el update no
-- toca ninguna fila y la función avisa. La regla de quién puede mover qué la
-- sigue poniendo el RLS, no esta función.
-- ============================================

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
    -- Alguien más lo movió mientras esta pantalla estaba abierta.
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

    -- Los datos obligatorios de cada etapa se exigen aquí y no solo en la
    -- pantalla: la pantalla se puede saltar llamando a la API directamente.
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

-- Dar de alta a un vendedor desde la pantalla de Configuración.
--
-- Va con SECURITY DEFINER porque tiene que leer auth.users, que nadie puede
-- leer directamente, y la primera línea comprueba que quien llama sea el super.
-- Sin esto, sumar un vendedor obliga a entrar a la base a copiar un uuid a
-- mano: con uno da igual, con cien es inviable.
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

-- Marcar perdido a mano, sin pasar por la pregunta de avance. El motivo es
-- obligatorio por firma: no hay forma de llamar a esto sin uno.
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
