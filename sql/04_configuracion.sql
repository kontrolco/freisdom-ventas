-- ============================================
-- FREISDOM · Herramienta de seguimiento comercial
-- 04 · Configuración inicial del proceso
--
-- Esto NO es código: es el punto de partida editable desde la pantalla de
-- Configuración. Todo lo que hay aquí está marcado como "propuesto" en el
-- documento del proceso, empezando por los SLA y las conversiones. Cámbialo
-- desde la aplicación en cuanto tengas el primer dato medido.
--
-- Antes de correr esto, crea tu cuenta: Supabase > Authentication > Users >
-- Add user, con tu correo. El bloque de abajo la convierte en el super.
-- ============================================

set search_path = ventas, extensions;

-- ------------------------------------------------------------------
-- Tu perfil de super. Sin esta fila, la aplicación no deja entrar a nadie.
-- ------------------------------------------------------------------

insert into perfiles (id, nombre, email, rol, activo)
select u.id, 'Felipe Pinilla', u.email, 'super', true
  from auth.users u
 where lower(u.email) = lower('felipepinillat@gmail.com')
on conflict (id) do update
  set rol = 'super', activo = true;

do $$
begin
  if not exists (select 1 from perfiles where rol = 'super') then
    raise exception
      'No se creó ningún super. Crea primero el usuario en Authentication > Users y vuelve a correr este archivo.';
  end if;
end $$;

-- ------------------------------------------------------------------
-- Motivos de pérdida. Lista cerrada, sin "Otro": un motivo "Otro" con el 40%
-- de las pérdidas adentro no dice nada y no se puede corregir.
-- ------------------------------------------------------------------

insert into motivos_perdida (texto, orden) values
  ('Se enfrió: dejó de responder',                        1),
  ('Sin responsable que lo asuma adentro',                 2),
  ('El piloto no los convenció',                           3),
  ('El precio no le sirve',                                4),
  ('No hubo presupuesto este año',                         5),
  ('Se quedó con lo que ya tiene (Excel o su software actual)', 6)
on conflict (texto) do update set orden = excluded.orden, activo = true;

-- ------------------------------------------------------------------
-- Las cinco etapas activas más las dos terminales.
-- Ganado y Perdido llevan orden 90 y 99 para que siempre queden al final
-- aunque mañana se agreguen etapas intermedias.
-- ------------------------------------------------------------------

insert into etapas (orden, nombre, descripcion, accion_obligatoria, sla_dias, pregunta, conversion_esperada, tipo) values
  (1, 'Contactado',
      'Ya habló con nosotros al menos una vez y sabe qué es FREISDOM.',
      'Identificar quién decide', 2,
      '¿Te dijo qué necesita controlar y de qué tamaño?', 60, 'activa'),
  (2, 'Necesidad conocida',
      'Ya nos dijo qué necesita controlar, de qué tamaño y con qué módulos.',
      'Preparar la demo con sus datos', 3,
      '¿Quedó fecha para ver el sistema?', 60, 'activa'),
  (3, 'Solución vista',
      'Ya vio FREISDOM funcionando, no solo se lo contaron.',
      'Definir el alcance del piloto', 5,
      '¿Quién firma el sí para arrancar el piloto?', 60, 'activa'),
  (4, 'Piloto activo',
      'Tiene sus propios datos cargados en el sistema y lo está usando.',
      'Revisar el uso con el usuario', 15,
      '¿Cargaron sus datos y hay alguien entrando cada semana?', 60, 'activa'),
  (5, 'Cotizado',
      'Tiene el precio y las condiciones por escrito en la mano.',
      'Enviar precio y condiciones por escrito', 7,
      '¿Qué falta exactamente para cerrar?', 60, 'activa'),
  (90, 'Ganado',
      'Aceptó las condiciones y hay acuerdo de pago.',
      null, 365, null, 0, 'ganado'),
  (99, 'Perdido',
      'No compra en este ciclo, con motivo registrado.',
      null, 365, null, 0, 'perdido')
-- OJO: volver a correr este archivo DEVUELVE las etapas a estos valores. Si ya
-- ajustaste plazos o conversiones desde la pantalla de Configuración, se
-- pierden. Es a propósito: este archivo es el punto de partida, no un parche.
on conflict (orden) do update set
  nombre              = excluded.nombre,
  descripcion         = excluded.descripcion,
  accion_obligatoria  = excluded.accion_obligatoria,
  sla_dias            = excluded.sla_dias,
  pregunta            = excluded.pregunta,
  conversion_esperada = excluded.conversion_esperada,
  tipo                = excluded.tipo;

-- ------------------------------------------------------------------
-- Las respuestas de avance con su ruta.
-- Se borran y se vuelven a insertar para que el archivo sea repetible.
-- ------------------------------------------------------------------

delete from respuestas_etapa
 where etapa_id in (select id from etapas where orden between 1 and 5);

with e as (select id, orden from etapas),
     m as (select id, texto from motivos_perdida)
insert into respuestas_etapa (etapa_id, texto, efecto, accion_sugerida, revisar_en_dias, motivo_perdida_id, orden)
select e.id, d.texto, d.efecto, d.accion, d.dias,
       (select m.id from m where m.texto = d.motivo),
       d.orden
from e
join (values
  -- etapa, texto, efecto, acción si se queda, días, motivo si se pierde, orden
  (1, 'Sí, me dio el qué y el cuánto',      'avanza',   null,                                                       null, null, 1),
  (1, 'Habló en general, sin números',      'se_queda', 'Pedir el número de activos y qué módulos necesita',           2, null, 2),
  (1, 'Solo pidió precio',                  'se_queda', 'Ofrecer ver el sistema antes de dar precio',                  2, null, 3),
  (1, 'No contestó',                        'se_queda', 'Segundo intento por otro canal',                              2, null, 4),

  (2, 'Sí, con fecha',                      'avanza',   null,                                                       null, null, 1),
  (2, 'Sí, pero sin fecha',                 'se_queda', 'Proponer dos fechas concretas',                               3, null, 2),
  (2, 'Quiere solo precio sin ver',         'se_queda', 'Enviar rango condicionado a ver el sistema',                  3, null, 3),
  (2, 'No responde',                        'perdido',  null,                                            null, 'Se enfrió: dejó de responder', 4),

  (3, 'El que vio la demo, él decide',      'avanza',   null,                                                       null, null, 1),
  (3, 'Él más alguien de arriba',           'se_queda', 'Pedir reunión con esa persona',                               5, null, 2),
  (3, 'Nadie se hace cargo',                'perdido',  null,                                    null, 'Sin responsable que lo asuma adentro', 3),

  (4, 'Cargaron y lo usan',                 'avanza',   null,                                                       null, null, 1),
  (4, 'Cargaron pero nadie entra',          'se_queda', 'Agendar sesión de uso con el usuario real',                   7, null, 2),
  (4, 'Ni cargaron',                        'se_queda', 'Cargar con ellos un primer lote de datos',                    7, null, 3),
  (4, 'Dijeron que no siguen',              'perdido',  null,                                             null, 'El piloto no los convenció', 4),

  (5, 'Nada, va a pagar',                   'avanza',   null,                                                       null, null, 1),
  (5, 'Falta que decida otro',              'se_queda', 'Conseguir reunión con quien decide',                          7, null, 2),
  (5, 'Espera presupuesto',                 'se_queda', 'Preguntar la fecha del presupuesto y agendar seguimiento',    7, null, 3),
  (5, 'El precio no le sirve',              'perdido',  null,                                                  null, 'El precio no le sirve', 4)
) as d(etapa, texto, efecto, accion, dias, motivo, orden)
  on d.etapa = e.orden;

-- ------------------------------------------------------------------
-- La meta. La cuenta: 10 cierres / (0,6^5 = 7,8%) = 129 contactos nuevos al
-- mes; 129 / 22 días hábiles / 1 vendedor = 6 por día.
--
-- Ojo con esos 6: la cuenta reparte entre los vendedores que haya. Cuando
-- entren cinco, la meta por persona no son 6 sino 129/22/5 ≈ 1,2. La pantalla
-- de Configuración recalcula esto sola.
-- ------------------------------------------------------------------

insert into metas (ambito, cierres_mes, contactos_dia, dias_habiles)
select 'global', 10, 6, 22
where not exists (select 1 from metas where ambito = 'global');
