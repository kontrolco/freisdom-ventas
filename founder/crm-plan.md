# El CRM sigue el plan de «Cuadre en 15»

7 de diciembre de 2026. Responde a H10 / A12 (etapas), A4 y A6 (referidos) de `auditoria-interna.md` y `ceo.md`. Nada de esto está aplicado todavía: son archivos en el repositorio. No se tocó ninguna base ni se desplegó nada.

## Qué cambió

**Base (`sql/10_plan_cuadre15.sql`)**
- **Etapas nuevas**, en el orden aprobado (precio antes de la demo, piloto pagado): 10 Contacto recibido → 20 Reunión de 20 min → 30 Precio mostrado → 40 Demo con informe de ejemplo → 50 Propuesta y contrato → 60 Piloto pagado (día 0) → 70 Día 15 entregado → **Mensualidad activa** (era «Ganado») · Perdido. Cada una con su pregunta de avance, respuestas, plazo y conversión esperada (SUPUESTA, sacada de `marketing.md` §7).
- **Las 5 etapas viejas se apagan, no se borran.** Los negocios que estaban en ellas se mueven así, y cada movimiento queda en el historial como «ajuste» de la migración: Contactado → Contacto recibido; Necesidad conocida, Solución vista y Piloto activo → Reunión de 20 min (no consta que vieran el precio); Cotizado → Precio mostrado. Los contactos cuyo nombre empieza por «CANAL ·» no se mueven (son contadores, ver abajo); una empresa como «Canalizaciones del Norte» sí se mueve. La fecha de entrada a la etapa se conserva, así las alertas de plazo siguen contando desde cuando de verdad llegó.
- **Motivos de pérdida** de las objeciones de `offer.md`: confianza, sin faltante reciente, ya tiene software o ERP, se queda con Excel, ya contrató consultora, mensualidad, arranque (aparte, para aplicar la regla de `pricing.md` §6), junta, tiempo de su gente, revisor fiscal, contrato o encargo, fuera de alcance, garantía activada, no renovó al día 30. Los cuatro motivos viejos se apagan.
- **Precio en la base** (tabla `productos`): «Cuadre en 15 · Una obra», 600.000 al mes, arranque 1.500.000 (piso 1.000.000), 500 activos, 1 bodega u obra, 5 cupos hasta el 31 mar 2027. Ningún arranque se guarda por debajo de 1.000.000 (restricción en la tabla).
- **Las reglas del plan están en un trigger de la base**, no solo en la pregunta de avance. Antes solo las revisaba `avanzar_negocio`: con «Solo muévelo» (`mover_negocio`) o un cambio directo por la API se podía llevar un negocio a Mensualidad activa sin fuente, sin precio y con arranque 0 (lo encontró la auditoría del 7 dic). Ahora todo movimiento **hacia adelante**, venga de donde venga (pregunta, «Solo muévelo», alta, API), exige: fuente desde la Reunión; activos, arranque (mínimo el piso) y mensualidad desde la Propuesta; y la declaración y la revelación de la comisión (A6) desde el Piloto pagado si el referidor cobra comisión, aunque quien mueve no vea a ese referidor. Devolver un negocio o pasarlo a Perdido nunca se frena.
- **La meta de pilotos** cuenta solo las respuestas reales del cliente («Firmó y pagó» → Piloto pagado), que únicamente entran por la pregunta de avance; un «Solo muévelo» o un registro metido por la API no suman.
- **Un vendedor desactivado ya no ve ni edita sus negocios ni sus referidores** (antes sí los veía con su sesión).
- **Fuente y referido** en cada negocio (A4): fuente, quién lo refirió, fecha y medio de la autorización del cliente. Un «Referido» sin esos datos no se puede guardar. Para A6: declaración «no soy revisor fiscal de esta empresa» y fecha en que se le reveló la comisión al cliente; se exigen antes del Piloto pagado solo si el referidor está marcado «cobra comisión» (por defecto nadie; el contador de FREISDOM nunca).
- **Tabla `referidores`** para los contadores y revisores (el canal), con estado, fechas de primer contacto, último contacto y reunión, y notas. Misma seguridad que los negocios: cada quien ve lo suyo, solo el super borra.
- **Metas**: 3 pilotos pagados al 31 mar 2027; canal: 30 contactados y 5 reuniones al 18 dic 2026. Si la meta mensual seguía en los valores de fábrica (10 cierres, 6 contactos al día), pasa a 2 cierres al mes (la capacidad de arranques) y 1 contacto al día.

**Aplicación**: pantalla nueva **Referidores** (con los contadores de la meta de la junta); en el negocio, fuente, referidor, autorización y precio con botón «Usar precio de lista»; en el Tablero, la tarjeta «Pilotos pagados x / 3». `npm run build` pasa.

## Cómo aplicarlo (fundador)

El orden importa: la base y la aplicación nueva tienen que quedar juntas. La aplicación vieja con la base nueva muestra etapas que ya no existen; la nueva con la base vieja falla al abrir Referidores y el Tablero.

1. **Deja lista la aplicación antes de tocar la base:** fusiona la rama con estos cambios y deja el despliegue preparado (que compile y esté a un clic de publicarse), sin publicarlo todavía.
2. **Copia de seguridad:** Supabase > Database > Backups, o exporta `contactos`, `avances` y `actividades` a CSV desde el Table Editor.
3. Confirma que `07` y `09` ya están corridos (A4).
4. Supabase > SQL Editor > pega **todo** `sql/10_plan_cuadre15.sql` > Run. Va en una sola transacción: si algo falla (por ejemplo, si no quedan las 7 etapas nuevas, o si un negocio que no es «CANAL ·» quedaría en una etapa apagada) sale un error que empieza por «sql/10 cancelado» y **no se guarda nada**. Si sale bien, al final aparece la lista de etapas: las 7 nuevas activas y las viejas 1 a 5 apagadas.
5. **Publica la aplicación enseguida**, en el mismo rato (eso lo haces tú; aquí no se desplegó nada).
6. Después del 10, **no vuelvas a correr 04, 05 ni 06**. Si pasa con 04 o 06, corre el 10 otra vez.

**Mientras tanto** (antes de correr el 10, o si entre el paso 4 y el 5 alguien tiene la aplicación vieja abierta): para cambiar un negocio de etapa usa **«Solo muévelo»**. La pregunta de avance de la versión vieja pide datos del proceso anterior (módulos, valor) y puede frenarse. Después del 10 «Solo muévelo» también exige los datos del plan para ir hacia adelante; si faltan, la pantalla dice cuáles.

Hazlo **antes del lunes 14 de diciembre**, cuando salen los primeros mensajes a contadores.

## Cómo se anotan los 30 contadores

Esto reemplaza la sección 7 de `plan-contadores.md` una vez aplicado el 10:
- **Cada contador o revisor va en Referidores**, no en Contactos (ya no hace falta el «CANAL ·»). Estado: Por contactar → Contactado → Reunión agendada (con fecha) → Reunión hecha → Refirió / No interesado. Al primer mensaje la fecha de contacto se pone sola. En notas: respuesta, objeciones en sus palabras, si preguntó por pago, a quién podría presentar.
- Arriba de la pantalla salen contactados y reuniones contra la meta (30 y 5 al 18 dic). Eso es lo que pasa a `ceo.md` cada viernes.
- **Cada empresa que un contador presenta** se crea en Contactos > Negocio nuevo con fuente «Referido», el contador y la fecha y el medio del permiso de la empresa. Sin permiso, no se carga (Ley 1581). Nace en «Contacto recibido» y se llama en máximo 2 días hábiles.
- Si ya anotaste contadores como «CANAL ·» en Contactos antes de aplicar el 10, pásalos a Referidores a mano; los «CANAL» se quedan en su etapa vieja y no entran al embudo nuevo.

## Lo que NO cambió

- No se borró ninguna tabla, etapa, motivo ni negocio; lo viejo queda apagado y con su historial.
- No se cambiaron los archivos 01 a 09 ni `sql/compacto/`. El 10 sí redefine dos funciones que nacieron ahí: `alcanza_vendedor` (02, para el vendedor desactivado) y `tablero` (03, para no contar como abiertos los «CANAL ·» que quedan en una etapa apagada). Tampoco se cambió `docs/proceso.html` (sigue describiendo el proceso viejo; la pantalla Proceso sí lee las etapas nuevas de la base).
- El correo personal en `04_configuracion.sql` sigue ahí, el CRM sigue sin proyecto de Supabase propio confirmado y sin regla de conservación de datos (pendientes de A4).
- El programa de referidos con comisión sigue pospuesto (`junta-3.md`); la base solo deja el lugar para registrarlo.
- Las actividades (llamadas, WhatsApp) siguen colgando solo de negocios; para un contador se usan las fechas y notas de Referidores.
- Las conversiones esperadas son supuestos. Ninguna está medida.
