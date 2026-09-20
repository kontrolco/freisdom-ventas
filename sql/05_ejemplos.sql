-- ============================================
-- FREISDOM · Herramienta de seguimiento comercial
-- 05 · 15 negocios de EJEMPLO
--
-- Nombres inventados. Ningún dato real de ningún cliente.
-- Sirven para que el tablero y el embudo tengan algo que mostrar el primer día.
-- Cuando cargues los reales, bórralos con:
--     delete from contactos where notas like 'EJEMPLO%';
--
-- Repetible: vuelve a correrlo y reemplaza los ejemplos anteriores.
-- ============================================

set search_path = ventas, extensions;

delete from contactos where notas like 'EJEMPLO%';

do $$
declare
  v_vendedor uuid;
  r          record;
  v_etapa    uuid;
  v_entro    timestamptz;
  i          int;
begin
  select id into v_vendedor from perfiles where rol = 'super' order by creado_en limit 1;
  if v_vendedor is null then
    raise exception 'Corre primero sql/04_configuracion.sql: no hay perfil super al que asignarle los ejemplos.';
  end if;

  create temp table tmp_ejemplos (
    nombre            text,
    persona           text,
    cargo             text,
    telefono          text,
    etapa_orden       int,
    llego_hasta       int,     -- la etapa activa más lejana por la que pasó
    dias_en_etapa     int,
    valor             numeric,
    modulos           text[],
    cantidad_activos  int,
    control_actual    text,
    motivo            text
  ) on commit drop;

  insert into tmp_ejemplos values
    -- Etapa 1 · Contactado (SLA 2 días)
    ('Ferretería El Tornillo Feliz', 'Marta Quiroga',  'Dueña',              '3001112233', 1, 1,  1, null, '{}', null, null, null),
    ('Distribuciones La Sabana',     'Hernán Beltrán', 'Gerente',            '3012223344', 1, 1,  0, null, '{}', null, null, null),
    ('Panadería Trigo de Oro',       'Lucía Arenas',   'Administradora',     '3023334455', 1, 1,  2, null, '{}', null, null, null),
    ('Transportes Andinos del Sur',  'Óscar Melo',     'Jefe de operaciones','3034445566', 1, 1,  6, null, '{}', null, null, null),

    -- Etapa 2 · Necesidad conocida (SLA 3 días)
    ('Textiles Puntada Fina',        'Sandra Ocampo',  'Gerente',            '3045556677', 2, 2,  1, null, '{equipos,moviles}',          320,  'Excel',         null),
    ('Lácteos La Colina Verde',      'Julián Ferro',   'Dueño',              '3056667788', 2, 2,  9, null, '{"caja menor",produccion}',  180,  'Papel',         null),
    ('Metalmecánica Yumbo',          'Diana Salcedo',  'Jefe de planta',     '3067778899', 2, 2,  2, null, '{produccion,equipos}',       540,  'Otro software', null),

    -- Etapa 3 · Solución vista (SLA 5 días)
    ('Café de la Cordillera',        'Ramiro Estupiñán','Gerente',           '3078889900', 3, 3,  3, null, '{proyectos,"caja menor"}',   260,  'Excel',         null),
    ('Plásticos Rionegro',           'Beatriz Cañón',  'Directora admin.',   '3089990011', 3, 3, 12, null, '{equipos,legalizaciones}',   410,  'Excel',         null),
    ('Muebles Sauce Blanco',         'Andrés Pineda',  'Dueño',              '3090001122', 3, 3,  4, null, '{"caja menor"}',              95,  'Nada',          null),

    -- Etapa 4 · Piloto activo (SLA 15 días)
    ('Agroinsumos El Llano',         'Patricia Rueda', 'Gerente',            '3101112233', 4, 4,  8, null, '{moviles,equipos}',          730,  'Papel',         null),
    ('Clínica Veterinaria Patas',    'Gustavo Ariza',  'Administrador',      '3112223344', 4, 4, 20, null, '{"caja menor",equipos}',     120,  'Excel',         null),

    -- Etapa 5 · Cotizado (SLA 7 días)
    ('Constructora Piedra Angular',  'Nubia Camargo',  'Directora',          '3123334455', 5, 5, 10, 14800000, '{proyectos,equipos,legalizaciones}', 890, 'Otro software', null),

    -- Terminales
    ('Alimentos Doña Rosa',          'Carlos Nieto',   'Gerente',            '3134445566', 90, 5, 5, 9600000, '{"caja menor",legalizaciones}', 210, 'Excel', null),
    ('Confecciones Aguja Azul',      'Mónica Tovar',   'Dueña',              '3145556677', 99,  3, 18, null, '{equipos}',                  150,  'Excel',
     'Se enfrió: dejó de responder');

  for r in select * from tmp_ejemplos loop
    select id into v_etapa from etapas where orden = r.etapa_orden;
    v_entro := now() - make_interval(days => r.dias_en_etapa);

    insert into contactos (
      nombre, persona, cargo, telefono, etapa_id, vendedor_id, valor, modulos,
      cantidad_activos, control_actual, fecha_entrada_etapa, fecha_ultimo_contacto,
      motivo_perdida_id, notas, creado_en
    ) values (
      r.nombre, r.persona, r.cargo, r.telefono, v_etapa, v_vendedor, r.valor, r.modulos,
      r.cantidad_activos, r.control_actual, v_entro, v_entro,
      (select id from motivos_perdida where texto = r.motivo),
      'EJEMPLO · dato ficticio de arranque',
      -- Se creó antes de llegar a la etapa donde está: 4 días por cada etapa que pasó.
      v_entro - make_interval(days => greatest(r.llego_hasta - 1, 0) * 4)
    );
  end loop;

  -- Historial de las etapas por las que ya pasaron. El trigger solo registró la
  -- etapa donde están hoy; sin estas filas, el embudo mostraría que nadie pasó
  -- nunca por las etapas 1 a 4 y todas las conversiones darían cero.
  for r in select * from tmp_ejemplos loop
    for i in 1 .. (r.llego_hasta - 1) loop
      insert into historial_etapas (contacto_id, etapa_id, entro_en, salio_en)
      select c.id,
             (select id from etapas where orden = i),
             c.fecha_entrada_etapa - make_interval(days => (r.llego_hasta - i) * 4),
             c.fecha_entrada_etapa - make_interval(days => (r.llego_hasta - i - 1) * 4)
        from contactos c where c.nombre = r.nombre;
    end loop;
  end loop;

  -- Un par de actividades por negocio, para que el informe de adopción y la
  -- fecha de último contacto no salgan vacíos.
  insert into actividades (contacto_id, vendedor_id, tipo, nota, fecha)
  select c.id, v_vendedor,
         (array['Llamada', 'Correo', 'WhatsApp', 'Reunión', 'Demo'])[1 + (row_number() over (order by c.nombre) % 5)],
         'EJEMPLO · primer acercamiento',
         c.fecha_entrada_etapa
    from contactos c
   where c.notas like 'EJEMPLO%';
end $$;

-- Comprobación rápida: debe decir 15.
select count(*) as ejemplos_cargados from contactos where notas like 'EJEMPLO%';
