-- ============================================
-- FREISDOM · Herramienta de seguimiento comercial
-- 07 · Mover un negocio a mano, sin pasar por la pregunta
--
-- POR QUÉ EXISTE ESTO:
--   La pregunta de avance tiene sentido cuando el cliente de verdad avanzó: es
--   de ahí de donde sale la conversión real. Pero obligarla también para cargar
--   un negocio que ya venía en curso, o para corregir una etapa mal puesta,
--   convierte el proceso en un trámite y la gente termina no usando la
--   herramienta. Un sistema que nadie abre no mide nada.
--
--   Así que se separan los dos casos y se registran distinto:
--     efecto 'avanza' / 'se_queda' / 'perdido' → el cliente cambió de estado
--     efecto 'ajuste'                          → lo movió una persona a mano
--
--   El embudo se calcula sobre historial_etapas, no sobre el efecto, así que un
--   ajuste no infla ninguna conversión. Pero sí queda escrito quién lo hizo y
--   cuándo, que es lo que permite distinguir después.
--
-- Corre esto después de 06_acciones.sql.
-- ============================================

set search_path = ventas, extensions;

create or replace function mover_negocio(
  p_contacto uuid,
  p_etapa    uuid,
  p_nota     text default null,
  p_motivo   uuid default null
)
returns uuid
language plpgsql security invoker set search_path = ventas, public as $$
declare
  v_origen   etapas;
  v_destino  etapas;
  v_negocio  contactos;
begin
  select * into v_negocio from contactos where id = p_contacto;
  if not found then
    raise exception 'No encuentro ese negocio o no tienes permiso sobre él';
  end if;

  select * into v_origen  from etapas where id = v_negocio.etapa_id;
  select * into v_destino from etapas where id = p_etapa;
  if not found then
    raise exception 'La etapa de destino no existe';
  end if;

  if v_destino.id = v_origen.id then
    return v_destino.id;
  end if;

  if v_destino.tipo = 'perdido' and p_motivo is null then
    raise exception 'Para dejarlo en Perdido hace falta elegir el motivo';
  end if;

  update contactos set
    etapa_id          = v_destino.id,
    motivo_perdida_id = case when v_destino.tipo = 'perdido'
                             then p_motivo else motivo_perdida_id end
  where id = p_contacto;

  -- Si saltó etapas hacia adelante, se anotan las que se brincó. Un negocio que
  -- hoy está en Piloto SÍ pasó por Contactado y por Necesidad conocida, aunque
  -- nadie lo haya tecleado el día que ocurrió. Sin estas filas el embudo diría
  -- que nadie pasó nunca por las etapas de en medio.
  if v_destino.orden > v_origen.orden then
    insert into historial_etapas (contacto_id, etapa_id, entro_en, salio_en)
    select p_contacto, e.id, now(), now()
      from etapas e
     where e.tipo = 'activa' and e.activa
       and e.orden > v_origen.orden
       and e.orden < v_destino.orden
       and not exists (
         select 1 from historial_etapas h
          where h.contacto_id = p_contacto and h.etapa_id = e.id
       );
  end if;

  insert into avances (
    contacto_id, etapa_id, respuesta_texto, efecto, etapa_destino_id, vendedor_id
  ) values (
    p_contacto,
    v_origen.id,
    coalesce(
      nullif(trim(p_nota), ''),
      'Movido a mano de ' || v_origen.nombre || ' a ' || v_destino.nombre
    ),
    'ajuste',
    v_destino.id,
    auth.uid()
  );

  return v_destino.id;
end $$;
