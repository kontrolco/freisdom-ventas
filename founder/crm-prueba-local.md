# CRM de ventas · prueba local de `sql/10_plan_cuadre15.sql`

Fecha: 2026-12-07. Todo corrió **dentro del contenedor**: PostgreSQL 16 local
(`localhost:55432`, base `crm`), sin conectarse a Supabase, Vercel ni a ningún
servicio remoto. No se tocó nada en `sql/`, `app/` ni `lib/`. No hay commit.

Andamiaje y salidas: `/tmp/claude-0/s/170401449461/scratchpad/crm-test/`
(ver `README-local.txt` ahí para arrancar, entrar y parar la base; si `/tmp/claude-0` vuelve a quedar en 700, hace falta `chmod o+x /tmp/claude-0` para que el usuario postgres llegue a `pgdata`). La base quedó apagada al terminar.

## Resumen

| # | Verificación | Resultado |
|---|---|---|
| 1 | Correr 01, 02, 03, 04, 06, 05, 07, 09 con `ON_ERROR_STOP=1` | PASA (0 errores) |
| 2 | Correr 10 la primera vez | PASA (0 errores) |
| 3 | Correr 10 por segunda vez (idempotencia) | PASA (0 errores, nada duplicado) |
| 4 | Etapas nuevas y su orden; viejas apagadas | PASA |
| 5 | Negocios remapeados (antes/después) | PASA |
| 6 | Motivos de pérdida | PASA con un detalle de orden (hallazgo 1) |
| 7 | Producto y precios | PASA |
| 8 | Tabla `referidores` con RLS y políticas | PASA |
| 9 | Metas (pilotos y canal) | PASA |
| 10 | RLS simulado: super, vendedor, jefe, usuario sin perfil, anon | PASA |
| 11 | Reglas de `avanzar_negocio` del plan nuevo (fuente, propuesta, piso, comisión) | PASA |
| 12 | `avance_pilotos`, `canal_resumen`, `embudo`, `tablero`, `mover_negocio`, `marcar_perdido` | PASA |
| 13 | Recuperación del README: correr 04 + 06 después del 10 y luego el 10 otra vez | PASA |
| 14 | Orden del README: 05 después del 10 y luego el 10 otra vez | PASA |
| 15 | Permisos: «sin TRUNCATE» en las tablas nuevas | FALLA (hallazgo 2) |
| 16 | `npm run build` con variables de entorno de mentira | PASA (11 rutas, incluida `/referidores`) |

## Cómo se montó

- `initdb` en el scratchpad, escuchando solo en localhost.
- Stub mínimo de lo que trae Supabase (`00_supabase_stub.sql`): roles `anon`,
  `authenticated`, `service_role` (este con BYPASSRLS); esquema `extensions`
  con `pgcrypto` y `uuid-ossp`; esquema `auth` con `auth.users` (id, email,
  raw_user_meta_data, …) y `auth.uid()`, `auth.jwt()`, `auth.role()` que leen
  `request.jwt.claims`.
- Usuarios falsos en `auth.users`: el correo fijo que exige `04_configuracion.sql`
  (línea 23, solo en esta base local), un vendedor, un jefe del mismo equipo y un
  usuario sin perfil.
- Antes del 10 se agregaron dos negocios de prueba: uno del vendedor en la etapa
  vieja 2 y un «CANAL · Contador Prueba» del super en la etapa vieja 1, para
  probar el remapeo por dueño y la excepción de los `CANAL%`.

## Resultados en detalle

### Ejecución de los archivos

Todos terminaron con código 0. Solo salen avisos `NOTICE … does not exist,
skipping` (primera corrida) y `… already exists, skipping` (segunda corrida del
10), que son los esperados de `if exists` / `if not exists`. Ningún `ERROR` ni
`WARNING`.

Segunda corrida del 10: mismas 14 etapas, mismos conteos, 14 avances de
«ajuste» (no se duplicaron), un solo producto, una sola meta global, y las
restricciones `check` de `contactos` y `metas` no se repitieron.

### Etapas y remapeo de negocios

| orden | etapa | antes del 10 | después del 10 | activa |
|---|---|---|---|---|
| 1 | Contactado | 5 | 1 (el «CANAL ·», a propósito) | no |
| 2 | Necesidad conocida | 4 | 0 | no |
| 3 | Solución vista | 3 | 0 | no |
| 4 | Piloto activo | 2 | 0 | no |
| 5 | Cotizado | 1 | 0 | no |
| 10 | Contacto recibido (`contacto`) | — | 4 | sí |
| 20 | Reunión de 20 min (`reunion`) | — | 9 (4 + 3 + 2) | sí |
| 30 | Precio mostrado (`precio`) | — | 1 | sí |
| 40 | Demo con informe de ejemplo (`demo`) | — | 0 | sí |
| 50 | Propuesta y contrato (`propuesta`) | — | 0 | sí |
| 60 | Piloto pagado (día 0) (`piloto_pagado`) | — | 0 | sí |
| 70 | Día 15 entregado (`dia15`) | — | 0 | sí |
| 90 | Ganado → **Mensualidad activa** (`mensualidad`) | 1 | 1 | sí |
| 99 | Perdido (`perdido`) | 1 | 1 | sí |

17 negocios antes y 17 después. Los 14 movidos quedaron en `avances` como
`ajuste`, con el vendedor dueño de cada negocio (el del vendedor de prueba quedó
a su nombre, no al del super). Respuestas: 5/4/6/6/6/3/3 por etapa nueva;
ninguna respuesta «perdido» sin motivo.

### Motivos, producto y metas

- 16 motivos activos del plan nuevo; los 4 viejos («El piloto no los convenció»,
  «El precio no le sirve», «No hubo presupuesto este año», «Se quedó con lo que
  ya tiene…») apagados.
- Producto: Cuadre en 15 · Una obra · 600.000 al mes · arranque 1.500.000 ·
  piso 1.000.000 · 500 activos · 1 bodega · 3.000 referencias · 5 cupos hasta
  2027-03-31.
- Meta global: 2 cierres al mes, 1 contacto al día, 22 días; 3 pilotos al
  2027-03-31; canal 30 contactados y 5 reuniones al 2026-12-18.

### Seguridad (RLS simulado con `set role authenticated` + `request.jwt.claims`)

- RLS encendido en las 12 tablas de `ventas`, incluidas `productos` y
  `referidores`. Políticas de `referidores`: lectura, inserción, edición
  (alcance del vendedor) y borrado (solo super). `productos`: lectura con
  perfil, escritura solo super.
- **Super**: ve los 17 negocios y sus referidores; `vendedor_id` se llena solo
  con `auth.uid()`; la fecha de primer contacto se pone sola al salir de «Por
  contactar».
- **Vendedor**: ve solo su negocio y su referidor, no los del super; no puede
  crear un referidor a nombre del super (lo para el RLS); cambiar el precio y
  borrar su referidor afectan 0 filas; no puede avanzar un negocio del super
  («No encuentro ese negocio o no tienes permiso sobre él»); su embudo solo
  cuenta lo suyo.
- **Jefe** del mismo equipo: ve el negocio y el referidor del vendedor, no los
  del super.
- **Usuario con cuenta pero sin perfil**: 0 contactos, 0 referidores, 0 etapas,
  0 productos.
- **anon**: `permission denied` en `referidores` y en `canal_resumen()`; ninguna
  función de `ventas` es ejecutable por anon.
- Restricciones: «Contador de FREISDOM» con comisión y referido sin
  autorización fallan como deben.

### Reglas del plan (`avanzar_negocio` nuevo)

Un negocio referido recorrió todo el embudo hasta «Mensualidad activa»:

- Sin fuente no pasa a la Reunión (probado con el vendedor sobre su negocio
  migrado). Con la fuente puesta, pasa.
- Sin activos, arranque y mensualidad no pasa a la Propuesta.
- Con arranque de 900.000 lo frena: «por debajo del piso aprobado
  (1000000.00)». Con 1.500.000 pasa y el valor se llena solo con
  1.500.000 + 12 × 600.000 = 8.700.000.
- Con un referidor que cobra comisión no pasa a Piloto pagado sin la
  declaración y la fecha de revelación. Con ellas, pasa.
- `avance_pilotos()` cuenta 1 pagado y 1 entregado; `canal_resumen()` cuenta el
  referidor y la empresa referida; `tablero()` suma el valor ganado.
- `mover_negocio` (07) saltando de Contacto recibido a Demo anota en el
  historial las etapas activas intermedias. `marcar_perdido` funciona con un
  motivo nuevo.

## Hallazgos

### 1. Dos motivos conservan el orden viejo (menor, visual)

`sql/10_plan_cuadre15.sql:111-128`. «Se enfrió: dejó de responder» y «Sin
responsable que lo asuma adentro» ya existían (los crea el 04 con orden 1 y 2).
Como el insert es `on conflict (texto) do nothing`, no reciben el 15 y el 16 que
pide el 10: en la lista (ordenada por `orden` en `app/proceso/page.jsx:32` y en
Configuración) salen arriba, mezclados con «Confianza…» (1) y «No tiene
faltante…» (2).

Arreglo propuesto, justo después de ese insert:

```sql
update ventas.motivos_perdida set orden = 15
 where texto = 'Se enfrió: dejó de responder' and orden < 15;
update ventas.motivos_perdida set orden = 16
 where texto = 'Sin responsable que lo asuma adentro' and orden < 15;
```

(Con `orden < 15` no pisa un orden que ya se haya ajustado a mano después.)

### 2. Las tablas nuevas sí quedan con TRUNCATE para `authenticated` (bajo)

`sql/10_plan_cuadre15.sql:692-695`. El comentario dice «solo lo que la API usa
(sin TRUNCATE)», pero el `alter default privileges … grant all on tables to
authenticated` de `sql/02_seguridad.sql:200-201` ya le dio a `authenticated`
**todos** los permisos sobre `productos` y `referidores` al crearlas, y el 10
solo hace `grant`, no quita. Verificado en `information_schema`:
`authenticated` tiene `DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE,
UPDATE` en las dos. TRUNCATE se salta el RLS. Por la API (PostgREST) no hay
forma de mandar un TRUNCATE, así que el riesgo real es bajo, pero el archivo no
hace lo que dice.

Arreglo propuesto: cambiar la línea 693 por

```sql
revoke all on ventas.productos, ventas.referidores from anon, authenticated;
```

y dejar el `grant select, insert, update, delete … to authenticated` que sigue.
Lo mismo aplica a las tablas del 01 (vienen con `grant all` del 02, línea 195);
si se quiere cerrar del todo: `revoke truncate, references, trigger on all
tables in schema ventas from authenticated;` y quitar `all` del `alter default
privileges` del 02.

### 3. El 09 no se puede correr dos veces (preexistente, no es del 10)

`sql/09_arreglos_seguridad.sql:46-54`. El bloque solo borra las políticas
`_alcance` y `_borrado`; al correrlo otra vez falla en la política de la línea 57 (psql la reporta como 58): `ERROR:
policy "contactos_lectura" for table "contactos" already exists`. No afecta al
10, pero el README pide correr los archivos enteros y alguien puede repetirlo.

Arreglo propuesto: en el `foreach` de la línea 49, borrar también
`_lectura`, `_insercion` y `_edicion`:

```sql
foreach t in array array['contactos', 'actividades', 'avances'] loop
  foreach s in array array['_alcance','_borrado','_lectura','_insercion','_edicion'] loop
    execute format('drop policy if exists %I on ventas.%I', t || s, t);
  end loop;
end loop;
```

(declarando `s text`).

### Observación (no es error): el embudo cuenta la migración como entrada

Los 9 negocios que la migración puso en «Reunión de 20 min» cuentan en
`embudo()` como «entraron» a esa etapa. Con datos reales, la conversión real de
la Reunión arrancará baja (en la prueba: 10 % contra 95 % esperado) hasta que
esos negocios se muevan. Es coherente con «no se inventa historial», pero
conviene saberlo al leer el embudo las primeras semanas.

## Lo que no se pudo probar localmente

- **Login real** (Supabase Auth, correo y contraseña, sesión en el navegador):
  aquí `auth.uid()` es un stub que lee `request.jwt.claims`.
- **PostgREST / la API real**: no se levantó; el RLS se probó directamente en
  SQL con `set role authenticated`, que es lo que hace PostgREST, pero no se
  probó «Exposed schemas» ni los mensajes de error que ve la pantalla.
- **Las pantallas**: solo se comprobó que compilan (`npm run build`, Next.js
  16.3.1, 11 rutas, código 0). No hay capturas porque no hay backend real.
- **Datos reales**: solo se usaron los 15 de `05_ejemplos.sql` y 2 de prueba. El
  conteo real de negocios por etapa vieja y los «CANAL ·» reales solo se ven al
  correr el 10 en la base de verdad (con copia de seguridad antes, como dice el
  archivo).
- **Diferencias del Postgres de Supabase** (versión, extensiones, permisos del
  rol `postgres` en el SQL Editor): el stub es mínimo.

## Correcciones tras auditoría (7 dic)

Se corrigió `sql/10_plan_cuadre15.sql` y la aplicación según las dos revisiones (auditor y seguridad), y se volvió a probar **solo en local**: base nueva `crm_v2` en un Postgres 16 local (puerto 55433, datos en `/var/tmp/crm-pg`, porque la carpeta temporal de la prueba anterior perdía los permisos y tumbaba el servidor), con el mismo stub de Supabase. Orden: 01, 02, 03, 04, 06, 05, 07, 09, datos de prueba, 10 y 10 otra vez. Ninguna base remota tocada.

| Prueba | Resultado |
|---|---|
| 01 → 09 y el 10 dos veces seguidas, sin errores; la segunda no duplica nada (16 ajustes de migración, uno por negocio) | PASA |
| El archivo va en `begin … commit`; si falta una etapa nueva (se apagó «demo» en una copia) sale «sql/10 cancelado…» y no queda nada a medias (el negocio viejo sigue en su etapa, sin avances nuevos) | PASA |
| «Canalizaciones del Norte» (etapa vieja 3) pasa a Reunión de 20 min; «CANAL · Contador Prueba» se queda en su etapa apagada | PASA |
| La fecha de entrada a la etapa de los 19 negocios es la misma antes y después del 10 | PASA |
| Script del auditor (`aud_bypass.sql`): poner arranque 0 lo frena la restricción del piso; `mover_negocio` directo a Mensualidad activa lo frena el trigger («Falta la fuente…»); la meta de pilotos sigue en 0 | PASA (bloqueado) |
| PATCH directo de etapa, alta directa en Piloto pagado, «Solo muévelo» y la pregunta: todos frenados sin fuente / sin datos de propuesta / sin A6; la A6 se exige aunque el vendedor no vea al referidor que cobra comisión | PASA |
| Devolver un negocio a una etapa anterior y pasarlo a Perdido sin datos | PASA |
| INSERT directo en `avances` con efecto «avanza» por la API: rechazado. Con todo completo, «Firmó y pagó» por la pregunta sube la meta a 1; una fila de `historial_etapas` metida a mano no la sube | PASA |
| Vendedor desactivado: activo veía 1 negocio y 1 referidor; desactivado ve 0 y no puede editar | PASA |
| Tablero: abiertos 16 (no cuenta el «CANAL ·» de la etapa apagada), y el «CANAL ·» no sale en riesgo | PASA |
| Fecha del primer contacto de un referidor: la de Bogotá (6 dic a las 11:34 p. m. de Bogotá, cuando en UTC ya era 7 dic) | PASA |
| `anon` sin EXECUTE en ninguna función; las tres funciones de trigger nuevas sin EXECUTE para nadie y aun así se disparan | PASA |
| `npx eslint app lib` y `npm run build` (variables de relleno, 13 rutas) | PASA |

Queda abierto (no se tocó): `historial_etapas` todavía acepta un INSERT directo por la API (lo necesita `mover_negocio`, que es SECURITY INVOKER). Ya no afecta la meta de pilotos, pero sí puede inflar el embudo. Tampoco se cambió `tablero()` para contar «hoy» y «este mes» en hora de Bogotá (sigue en UTC, como en 03).
