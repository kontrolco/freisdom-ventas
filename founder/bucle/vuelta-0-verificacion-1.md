# Vuelta 0: verificación (intento 1)

Fecha: 15 dic 2026 · Verificador: `verificador-producto`
Código: repositorio `freisdom`, rama `copia/bucle-producto`, commit `78d4775`, carpeta `freisdom-copia`. Se exportó el commit con `git archive` a una carpeta aparte. No se editó código, no se hizo commit y no se tocó `main`, producción ni Supabase real.
Prueba de «listo»: la fila 0 de `bucle-producto.md` y los 6 puntos que dio el contratante. Regla de simplicidad: `bucle-producto.md`.

## Veredicto: FALLA

**Falla el punto 1: un id escrito a mano en el navegador, sin token, sigue dando sesión en 7 pantallas.**
- En un navegador nuevo se guarda solo `kontrolco_legalizaciones_usuario_id` con el id del contador. No hay token, o el token es inventado.
- Con eso se abren como «Contador Prueba», sin contraseña: `/legalizaciones-usuario`, `/legalizaciones/nuevo` (crea documentos legales a su nombre), `/equipos` (pasa a `/equipos-usuario`), `/equipos-usuario`, `/equipos/nuevo`, `/produccion-usuario` y `/produccion/nueva`. Todas dicen «Hola Contador Prueba».
- El id no es secreto. Con la llave pública, `anon` lee por la API el id, el correo y el rol de todos los sub-usuarios de todas las empresas.
- La prueba pedía, literalmente, que un id puesto a mano en localStorage sin token válido **NO** diera sesión.
- `/login`, `/dashboard`, la pantalla de conteo, `/moviles/faltantes`, `/admin/usuarios` y las pantallas `*-admin` sí lo rechazan.

**Además, «nadie entra sin contraseña» no se cumple a nivel de la base.**
- `anon` cambia el `password_hash` de cualquier usuario y entra con la clave que eligió.
- `anon` también puede crearse un usuario `admin_cliente` en otra empresa y entrar con él.
- El constructor lo declaró como pendiente en `docs/plan-auth.md`, puntos 2 y 4. Lo anoto porque contradice el criterio tal como está escrito.

Los puntos 2 a 6 pasan. La guardia de rol funciona: el rol usuario no abre las 8 pantallas protegidas, y en la red no sale ninguna consulta a `items_movil` desde ellas. El conteo ciego sin señal da 51/51 sin duplicados. La parte de la vuelta 1 que dependía del punto 2 queda resuelta, pero la vuelta 0 no se cierra.

## Cómo se probó
- **Lint:** 280 errores (372 problemas). Antes del commit eran 282 (`1b07d0d`). Comparé archivo por archivo y regla por regla: **0 errores nuevos**, y 3 menos en `app/legalizaciones/page.jsx`.
- **Build:** `npm run build` con `NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54411` termina con código 0.
- **SQL:**
  - Postgres 16 local (`/var/tmp/crm-pg`, puerto 55433), en una base propia `verif_v0` creada desde cero. No se usó `producto_v1`, para no chocar con el agente de seguridad.
  - Se cargaron los stubs (`v3/stubs.sql` más las columnas `password_hash`, `cargo`, `creado_en`, `creado_por`, `documento` y `telefono`).
  - Se corrió **63→64→65→66→67 dos veces**: 10 corridas, todas con código 0. Las verificaciones de sql/67 dieron `false/false`, `false/false` y las 3 funciones con `security definer`.
- **E2E:**
  - Playwright con Chrome headless, celular de 390×844 y `next start` sobre el build.
  - Backend: un Supabase falso (`mock3.js`) que ejecuta todo como `anon` sobre el Postgres. Llama de verdad a `iniciar_sesion_usuario`, `sesion_usuario_actual` y `cerrar_sesion_usuario`.
  - Usuarios: `contador@a.test` (usuario), `sup@a.test` (supervisor), `admin@a.test` (admin_cliente) y uno inactivo.
  - Libro reconocible: los ítems 1–40 tienen 4321–4360.
- **Límite de la prueba:** el mock no tiene Supabase Auth, así que no se probó al dueño `admin_empresa` ni la rama de `/perfil` que solo se abre con él.
- **Corrección durante la prueba:** mi semilla re-otorgaba SELECT de tabla a `anon` después de sql/67, lo que anulaba la restricción de columnas. Volví a correr sql/67, confirmé `anon` sin SELECT de tabla ni de `password_hash` y repetí toda la prueba de navegador. Los resultados de arriba son de esa segunda corrida (`v0auth2.out`).

## Criterios

| # | Criterio | Resultado | Evidencia |
|---|---|---|---|
| 1a | `/legalizaciones` no lista usuarios | PASA | Sin sesión termina en `/login?redirect=/legalizaciones`. Aparecen 0 nombres de usuarios y hay 0 consultas a `usuarios_legalizaciones`. |
| 1b | Clave mala no entra | PASA | Muestra «Correo o contraseña incorrectos», el token queda en `null` y se sigue en `/login`. Con la contraseña vacía el botón está deshabilitado. |
| 1c | 5 fallos bloquean | PASA | Los fallos 1–4 dan «Correo o contraseña incorrectos». El 5.º da «Demasiados intentos. Espera 15 minutos.» **Con la clave buena también da bloqueado** y el token es `null`. En la base queda `fallidos=5`, `bloqueado_min=15`. El correo en mayúsculas y con espacio también queda bloqueado. Cuando vence el bloqueo, la clave buena entra a `/dashboard` y se borra la fila de intentos. |
| 1d | Cerrar sesión revoca el token | PASA (SQL) | `sesion_usuario_actual(t)` da `admin_cliente` antes de `cerrar_sesion_usuario(t)` y `null` después. Un usuario inactivo da «credenciales». `anon` no lee `sesiones_legalizaciones`, `intentos_ingreso` ni `password_hash` (permission denied). |
| **1e** | **Un id puesto a mano sin token válido NO da sesión** | **FALLA** | Ver F1: hay sesión como «Contador Prueba» en 7 pantallas, sin token o con token `abc123`. |
| **1f** | **Nadie entra sin contraseña (base)** | **FALLA** (deuda declarada) | Ver F2: `anon` reescribe `password_hash` y entra (`{"ok": true}`), y crea un `admin_cliente` y entra. |
| 2 | El rol usuario no abre por URL `/moviles/faltantes`, `/moviles/informe` ni `/activos-fijos`, sin consulta a `items_movil` | **PASA** | Se probaron las 3 más `/activos`, `/moviles/nuevo`, `/moviles/importar`, `/importar/contable` e `/importar/lotes`. Las 8 terminan en `/moviles`. Mientras la URL protegida está abierta sale **una sola consulta**, `rpc/sesion_usuario_actual`, y **0 a `items_movil`**. En todas las respuestas hay 0 con el libro y en pantalla hay 0 valores 43xx. |
| 2b | El libro no sale en las pantallas que el usuario sí abre | PASA | Conteo, detalle del móvil, `/kardex/{id}`, RFID, Hoja de vida, grupos, acta, `/inventarios`, `/moviles`, `/dashboard` y las dos pantallas de QR: 0 visibles y 0 respuestas con el libro. |
| 3a | El supervisor entra a lo suyo | PASA | `/moviles/faltantes` **entra** y muestra el libro (4325), como le corresponde. Informe, activos fijos, activos, nuevo e importar lo mandan a `/moviles`, porque son solo para admin según el diseño de `GuardiaRol`. 0 errores de API. |
| 3b | El admin entra a lo suyo | PASA | El `admin_cliente` entra a las 8 pantallas con 0 errores de API. |
| 3c | El conteo ciego de la vuelta 1 sigue funcionando con el rol usuario | **PASA** | `e2e5.js principal 50`, con sesión por token. Una visita, luego modo avión (`setOffline(true)`) con los servidores apagados y 50 conteos más el sobrante. Se cierra el navegador y se reabre sin señal: **la pantalla abre** con «Sin señal: 51 pendientes» y hay 51 en la cola. Al reconectar, el vigía tomó 475 muestras y en ninguna decía «Sincronizado» con cola. En la base quedan **51 filas, 51 ids distintos, 50 ítems y 0 ítems con dos conteos**; los 51 llevan el `contado_por_id` del sub-usuario. El acta se cierra con 51/51 ligados, `faltantes=46` y `parciales=36`. Hubo 114 respuestas del backend y **0** con el libro. En IndexedDB no aparecen `cantidad_asignada` ni valores 43xx. |
| 4 | Las 14 pantallas con columnas explícitas cargan sin error de columna | PASA | Se abrieron las 14 como usuario y como admin_cliente. Las consultas a `usuarios_legalizaciones` responden **200** y hay **0 errores de columna o de permiso**. Además, las 6 listas de columnas distintas del código se ejecutaron como `anon` y como `authenticated` sobre la base con sql/67: las 6 funcionan. `/perfil` dice «Necesitas iniciar sesión» porque solo abre con Supabase Auth, así que su consulta no se probó en navegador; solo en SQL. Las rutas de crear y actualizar no se recorrieron en la interfaz. |
| 5 | Simplicidad: ingreso con 2 campos y 1 botón, sin jerga | PASA (con observaciones) | Captura a 390 px (`auth/1b-clave-mala.png`): correo, contraseña y un botón grande «Iniciar sesión». Los errores son cortos y claros. Ver las observaciones O2 y O3. |
| 6 | Lint sin errores nuevos, build OK, SQL 63→67 dos veces | PASA | Lint: 280 errores, 0 nuevos. Build: código 0. SQL: 10 de 10 con código 0. |

## Fallos y cómo reproducirlos

### F1. Las pantallas viejas aceptan el id guardado sin token
**Dónde:** leen `localStorage.getItem('kontrolco_legalizaciones_usuario_id')` y consultan `usuarios_legalizaciones` por ese id, sin llamar a `obtenerSesion()`:
- `app/legalizaciones-usuario/page.jsx:58`
- `app/legalizaciones/nuevo/page.jsx:67`
- `app/equipos/page.jsx:29`
- `app/equipos-usuario/page.jsx:62`
- `app/equipos/nuevo/page.jsx`
- `app/equipos/detalle/page.jsx:82`
- `app/produccion-usuario/page.jsx:68`
- `app/produccion/nueva/page.jsx`
- y también `app/legalizaciones-usuarios`, `app/legalizaciones-admin`, `app/equipos-admin` y `app/produccion-admin`.

Las de admin no dieron sesión con el id del admin porque redirigen por rol. Igual leen el id sin token. `docs/plan-auth.md` punto 4 lo reconoce como pendiente.

**Reproducir:**
1. Abrir el sitio en una ventana privada, sin entrar.
2. En la consola: `localStorage.setItem('kontrolco_legalizaciones_usuario_id','<id de cualquier sub-usuario>')`. El id sale de `GET /rest/v1/usuarios_legalizaciones?select=id,email,rol` con la llave pública.
3. Ir a `/legalizaciones-usuario`: «Hola Contador Prueba, aquí están los documentos donde participa». Ir a `/legalizaciones/nuevo`: muestra el formulario para crear un documento legal a nombre de ese usuario.

Con Playwright: `node /tmp/claude-0/s/170401449461/scratchpad/v5/v0auth.js`, líneas `1e […] DENTRO` de `v0auth2.out`. Las capturas son `auth/1e-*.png`.

**Qué tiene que lograr el arreglo:** que esas pantallas usen `obtenerSesion()` (token validado por la base) o el `GuardiaRol`, y que no lean el id suelto.

### F2. La base deja entrar sin conocer la contraseña
**Reproducir** (SQL como `anon`, `/tmp/claude-0/s/170401449461/scratchpad/v5/bypass.sql`, salida en `bypass.out`):
- `update usuarios_legalizaciones set password_hash = encode(sha256('x'::bytea),'hex') where email='contador@a.test'` seguido de `iniciar_sesion_usuario('contador@a.test','x')` da `{"ok": true}`.
- `insert into usuarios_legalizaciones(..., rol='admin_cliente', empresa_id=<empresa A>, password_hash=sha256('x'))` y luego entrar da una sesión con `rol = admin_cliente`.
- B1: `anon` lista los ids, correos y roles de todas las empresas.

Con la API REST y la llave pública es lo mismo (sql/47: `for all to anon`). Es deuda declarada: el cierre real es Supabase Auth con RLS por empresa y rol (`docs/plan-auth.md`, paso A). Para esta vuelta, lo mínimo es quitar a `anon` el UPDATE de `password_hash` y `rol` y el INSERT directo en `usuarios_legalizaciones`, y mover esas escrituras a funciones que validen el token.

## Observaciones (no cambian el veredicto)
- **O1. Cualquiera puede bloquear a otro.** Cinco claves malas con el correo de alguien lo dejan fuera 15 minutos, aunque después use su clave buena. Se probó con `sup@a.test`. El bloqueo es por correo y no por dispositivo. En una jornada de conteo, un compañero puede dejar fuera al supervisor.
- **O2. «¿Olvidaste tu contraseña?» no sirve a los sub-usuarios.** Llama a `supabase.auth.resetPasswordForEmail`, y los sub-usuarios no existen en Supabase Auth. La pantalla dice «Revisa tu correo», pero el correo nunca llega. Para quien cuenta, eso es confuso.
- **O3. Ruido en la pantalla de ingreso:** «Plataforma Modular» y «Registrar empresa» le sobran a quien cuenta. No es motivo de falla: hay 2 campos y 1 botón principal.
- **O4.** Una sesión de 7 días en un celular compartido sigue abierta si nadie toca «salir». Cambiar la clave no revoca las sesiones abiertas (`plan-auth.md`, punto 5).
- **O5.** Sin señal, la pantalla de conteo abre la copia local con `usuarioGuardadoId()`, que solo pide que exista *algún* token, no uno válido. Solo abre la copia que guardó ese mismo usuario en ese teléfono, así que el riesgo es bajo. Lo anoto para cuando se migre a Supabase Auth.

## Archivos de la prueba (scratchpad)
- Exportación del commit: `/tmp/claude-0/s/170401449461/scratchpad/app5/freisdom-copia`. Los `node_modules` se movieron allí desde `app3`.
- `/tmp/claude-0/s/170401449461/scratchpad/v5/mock3.js`: Supabase falso con las RPC de ingreso, sobre la base `verif_v0`.
- `/tmp/claude-0/s/170401449461/scratchpad/v5/v0auth.js` → `v0auth2.out`: ingreso, id a mano, rol por URL, supervisor y admin, y las 14 pantallas. Capturas y red en `/tmp/claude-0/s/170401449461/scratchpad/v5/auth/`.
- `/tmp/claude-0/s/170401449461/scratchpad/v5/e2e5.js` → `e2e-principal.out` y `e2e-principal/`: conteo ciego sin señal con sesión por token.
- `/tmp/claude-0/s/170401449461/scratchpad/v5/bypass.sql` → `bypass.out`. También `seed_v0.sql` y `stubs_v0.sql`.
- SQL: `/tmp/claude-0/s/170401449461/scratchpad/v5/sql_6{3..7}_pass{1,2}.log`
- Lint y build: `/tmp/claude-0/s/170401449461/scratchpad/v5/lint.log`, `build.log`, `lint_old.txt` y `lint_new.txt`.
- Al terminar, el clúster Postgres quedó apagado (`pg_ctl stop`). La base `verif_v0` queda en el clúster.

## Para el registro de `bucle-producto.md`
| 15 dic 2026 | 0 | 1 | 78d4775 · FALLA verificación: un id puesto a mano en localStorage, sin token, da sesión en 7 pantallas viejas (legalizaciones, equipos, producción), y anon puede reescribir password_hash o crearse un admin. Pasan: guardia de rol (8 pantallas, 0 consultas a items_movil), 5 fallos bloquean, supervisor y admin entran, conteo ciego sin señal 51/51 sin duplicados, 14 pantallas sin error de columna, lint, build y SQL 63→67 ×2 |
