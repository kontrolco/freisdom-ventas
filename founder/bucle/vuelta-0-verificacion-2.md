# Vuelta 0: verificación (intento 2)

Fecha: 15 dic 2026 · Verificador: `verificador-producto`
Código: repositorio `freisdom`, rama `copia/bucle-producto`, commit `52823cf`, carpeta `freisdom-copia`. Se exportó con `git archive` a `/tmp/claude-0/s/170401449461/scratchpad/app7/freisdom-copia`. No se editó código ni se hizo commit. No se tocó `main`, producción ni Supabase real.
Prueba de «listo» (fila 0 de `bucle-producto.md`): nadie entra sin contraseña, y quien cuenta no abre por dirección las pantallas de supervisor. Se repitieron los puntos 1 a 6 del intento 1 y se probó lo nuevo de sql/68.

## Veredicto: FALLA

**F1. Cualquiera con una cuenta gratis se adueña de otra empresa y entra como su admin sin saber ninguna contraseña.** Esto contradice directamente «nadie entra sin contraseña».
- La tabla `empresas` sigue sin RLS y con UPDATE abierto (sql/43 y sql/47 la excluyen a propósito).
- Las funciones nuevas de sql/68 (`_actor_usuarios`) dan el nivel «dueño» a quien cumpla `empresas.user_id = auth.uid()`.
- El ataque toma 3 pasos:
  1. Crear una cuenta en `/registro` (Supabase Auth).
  2. `PATCH /rest/v1/empresas?id=eq.<empresa víctima>` con `{"user_id":"<mi uid>"}`.
  3. `rpc/usuarios_actualizar(null, <id del admin víctima>, {"password":"..."})`. Con esa misma vía se puede crear un `superadmin`.
- Después se entra por `/login` como el admin víctima.
- No está en `docs/plan-auth.md`. Al contrario, el plan dice que por la API «ya no se puede cambiar la clave».
- El agente de seguridad lo encontró por su cuenta (N1 en `vuelta-0-seguridad-2.md`).

**F2. `/login?redirect` no es solo interno.** `rutaInternaSegura('/.//evil.test/x')` devuelve `//evil.test/x`, y lo mismo pasa con `/a/..//evil.test/x`. Después de entrar con la clave buena, el navegador va a `http://evil.test/x`. Este punto lo dio el contratante como parte de la vuelta, y falla.

Pasa todo lo demás:
- Las 12 pantallas viejas ya no dan sesión.
- `anon` ya no escribe en `usuarios_legalizaciones`, y las funciones nuevas revisan quién pide el cambio.
- Cambiar la clave o desactivar a un usuario cierra sus sesiones.
- La auditoría ya no guarda el hash.
- El bloqueo por IP funciona.
- El admin crea usuarios y cambia claves por pantalla.
- La guardia de rol sigue cerrando las pantallas protegidas.
- El conteo ciego sin señal da 51/51.
- Lint, build y SQL ×2 pasan.

## Cómo se probó
- **Lint:** `npm run lint` encuentra 280 errores. Comparados por archivo y regla con `78d4775` (también 280): **0 errores nuevos**.
- **Build:** `npm run build` termina con código 0. Se corrió con `NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54412`.
- **SQL:**
  - Postgres 16 local (`/var/tmp/crm-pg`, puerto 55433), en una base propia `verif_v0b`.
  - Se cargaron los stubs, luego `auditorias.sql` y sql/37 (para probar `v_auditoria_detallada`).
  - Se corrió **63→68**, después la semilla y otra vez **63→68**: 12 corridas con código 0.
  - Las verificaciones de sql/68 dieron todo `false`, `{security_invoker=on}` y «Auditorías que aún guardan un password_hash: 0».
- **E2E:**
  - Playwright con Chrome headless a 390 px, y a 1280 px para la pantalla de admin. `next start` sobre el build.
  - `mock7.js` es el mock3 con dos cambios: las RPC nuevas, y `request.headers` armado con el `x-forwarded-for` que manda el navegador. Todo corre como `anon` sobre el Postgres.
- **Límite de la prueba:** no hay Supabase Auth real.
  - F1 se probó en SQL, con `auth.uid()` simulado (`request.jwt.claim.sub`) y con los permisos por defecto de Supabase sobre `empresas`.
  - En producción depende de que `empresas` siga sin RLS, que es lo que dicen sql/43 y 47. Se comprueba con: `select relrowsecurity from pg_class where oid='public.empresas'::regclass; select has_column_privilege('authenticated','public.empresas','user_id','update');`

## Criterios

| # | Criterio | Resultado | Evidencia |
|---|---|---|---|
| 1a | `/legalizaciones` no lista usuarios | PASA | Sin sesión termina en `/login?redirect=/legalizaciones`. Aparecen 0 nombres y hay 0 consultas a `usuarios_legalizaciones`. |
| 1b | Clave mala no entra | PASA | Muestra «Correo o contraseña incorrectos» y el token queda en `null`. Con la contraseña vacía el botón está deshabilitado. |
| 1c | Los fallos bloquean | PASA | Desde la IP 10.0.0.66, el 5.º fallo da «Demasiados intentos. Espera 15 minutos.». Con la clave buena desde esa IP también da bloqueado, y el correo en mayúsculas igual. En la base queda `fallidos=5 bloqueado_min=15`. **Desde otra IP (10.0.0.7), el dueño entra** a `/dashboard`. Cuando vence el bloqueo, entra. |
| 1d | Cerrar sesión revoca el token | PASA | `sesion_usuario_actual` da `admin_cliente` antes de cerrar y `null` después. El usuario inactivo da «credenciales». `anon` recibe *permission denied* en `sesiones_legalizaciones`, `intentos_ingreso`, `intentos_ingreso_ip`, `password_hash` y `v_auditoria_detallada`. |
| 1e | Un id puesto a mano sin token válido NO da sesión | **PASA** | Se probaron 4 casos: id de usuario sin token, id de usuario con token inventado, id de admin sin token y id de admin con token de 64 caracteres. **Las 12 pantallas** (las 7 de F1 más `legalizaciones-admin`, `legalizaciones-usuarios`, `equipos-admin`, `equipos/detalle?id=…` y `produccion-admin`), además de `/dashboard`, `/admin/usuarios` y la pantalla de conteo, terminan en `/login`. Hay 0 consultas a `usuarios_legalizaciones` y 0 nombres visibles. `/moviles`, `/moviles/{id}` y `/perfil` se quedan sin datos («Móvil no encontrado», «Necesitas iniciar sesión»). |
| **1f** | **Nadie entra sin contraseña (base)** | **FALLA** | B2 y B3 del intento 1 ahora fallan: *permission denied* y `credenciales`. **Pero hay un camino nuevo (F1): `entra_como_admin_A {"ok": true}` y `entra_intruso2 {"ok": true}`.** |
| 2 | El rol usuario no abre por URL las pantallas de supervisor, sin consulta a `items_movil` | PASA | Se probaron 8 rutas y todas terminan en `/moviles`. Sale 1 consulta (`rpc/sesion_usuario_actual`), 0 a `items_movil` y 0 respuestas con el libro. |
| 2b | El libro no sale en las 12 pantallas que el usuario sí abre | PASA | 0 valores 43xx visibles y 0 respuestas con el libro. |
| 3a/3b | Supervisor y admin entran a lo suyo | PASA | El supervisor entra a `faltantes` y las demás lo mandan a `/moviles`, como antes. El `admin_cliente` entra a las 8. 0 errores de API. |
| 3c | El conteo ciego sin señal de la vuelta 1 sigue funcionando | **PASA** | Modo avión con los servidores apagados, se cierra el navegador y se reabre sin señal: «Sin señal: 51 pendientes». Al reconectar, el vigía tomó 496 muestras y en ninguna decía «Sincronizado» con cola. En la base quedan **51 filas, 51 ids distintos y 0 ítems con dos conteos**; los 51 llevan el `contado_por_id` del sub-usuario (por `idSesionValidada`). El acta liga 51/51. Hubo 115 respuestas del backend y **0 con el libro**. IndexedDB no tiene `cantidad_asignada` ni valores 43xx. |
| 4 | Las 14 pantallas con columnas explícitas cargan sin error | PASA | Como usuario y como admin_cliente hay 0 errores de columna o de permiso en `usuarios_legalizaciones`. Los 2 errores de `/dashboard` son de columnas que mi stub de `moviles` no tiene, y ya salían igual en el intento 1. |
| 5 | Simplicidad del ingreso | PASA | Igual que en el intento 1: 2 campos y 1 botón. |
| 6 | Lint, build y SQL dos veces | PASA | Ver «Cómo se probó». |
| N1 | `anon` y `authenticated` no escriben en `usuarios_legalizaciones` | PASA | UPDATE de `password_hash`, `rol` y `activo`, DELETE e INSERT dan *permission denied*. Las verificaciones de sql/68 dan todo `false`. |
| N2 | Las funciones exigen dueño, super admin o admin con token de su empresa | PASA (pero ver F1) | Sin token, con token falso, con token de usuario y con token de supervisor responden «No tienes permiso». El admin A no toca a nadie de la empresa B. Si crea un usuario con `empresa_id` de B, queda en A. No se toca a sí mismo y no da el rol `superadmin`. `empresa_id` y `password_hash` mandados directo se ignoran. |
| N3 | Cambiar la clave cierra las sesiones | PASA | Lo que cambia el admin revoca la sesión del usuario: la clave vieja da «credenciales» y la nueva entra. Desactivar también revoca. `cambiar_mi_clave` rechaza una clave actual mala; con la buena deja esta sesión y cierra la otra. |
| N4 | `v_auditoria_detallada` cerrada a `anon` y sin hash | PASA | `anon` recibe *permission denied*. Hay 0 filas con un hex de 64 caracteres y 9 con `[oculto]` después de los cambios de clave. `authenticated` la lee con `security_invoker`, o sea con la RLS de `auditorias`. |
| N5 | Bloqueo por IP con tope por correo | PASA (observación O1) | 30 fallos repartidos en 6 IPs bloquean el correo. Una IP nueva, incluso con la clave buena, da «bloqueado». La red donde el dueño ya entró sigue entrando. |
| N6 | `/login?redirect` solo interno | **FALLA** | `https://evil.test`, `//evil.test`, `/\evil.test` y `javascript:` terminan en `/dashboard`. `/%09/…` se queda dentro del sitio. **`/.//evil.test/x` y `/a/..//evil.test/x` piden `http://evil.test/x` (F2).** |
| N7 | El admin crea un usuario y le cambia la clave por pantalla | PASA | A 1280 px, «Nuevo usuario» crea a «Nueva Contadora»: rol `usuario`, empresa A, hash calculado en la base y `rpc/usuarios_crear` 200 `ok`. Ella entra con la clave temporal. «Cambiar contraseña» muestra «Contraseña actualizada correctamente». La clave vieja da «Correo o contraseña incorrectos» y la nueva entra. |
| N8 | Ataques del intento 1 | Fallan | `v5/bypass.sql` literal: B2 y B3 dan *permission denied* y el login da `credenciales`. Con el guion de navegador del intento 1, ya no hay ninguna línea `DENTRO` con sesión. |

## Fallos y cómo reproducirlos

### F1. Toma de cuenta adueñándose de la empresa
Es SQL equivalente a la API. Archivo: `/tmp/claude-0/s/170401449461/scratchpad/v7/bypass2.sql`, bloque N7; salida en `bypass2.out`.
```sql
set role authenticated;  -- cualquier cuenta creada en /registro
select set_config('request.jwt.claim.sub','<uid atacante>',false);
update empresas set user_id = '<uid atacante>' where id = '<empresa víctima>';            -- UPDATE 1
select usuarios_actualizar(null, '<id admin víctima>', '{"password":"Robada-123"}');      -- {"ok": true}
set role anon;
select iniciar_sesion_usuario('admin@a.test','Robada-123');                               -- {"ok": true, ...}
```
Por la API son los mismos pasos: `POST /auth/v1/signup`, luego `PATCH /rest/v1/empresas?id=eq.<víctima>` con `{"user_id":"<uid>"}` y el JWT de la cuenta, y luego `POST /rest/v1/rpc/usuarios_actualizar`. Los ids de empresa y de usuario se leen con la llave pública (pendiente 2).
**Qué tiene que lograr el arreglo:** que `anon` y `authenticated` no puedan cambiar `empresas.user_id` ni `empresas.id`, y que el plan diga que ninguna regla que confíe en `empresas.user_id` vale mientras esa columna se pueda escribir.

### F2. Redirección abierta
1. Abrir `/login?redirect=%2F.%2F%2Fevil.test%2Fx`.
2. Entrar con una clave buena.
3. El navegador pide `http://evil.test/x?_rsc=…` y después `http://evil.test/x`.

La causa: `new URL('/.//evil.test/x', base).pathname` es `//evil.test/x`, y `rutaInternaSegura` lo devuelve sin revisarlo otra vez. **Qué tiene que lograr el arreglo:** que el valor final que se devuelve no empiece por `//` ni por `/\`.

## Observaciones (no cambian el veredicto)
- **O1. Bloqueo.** Con 30 fallos desde IPs que el dueño no conoce, el correo queda bloqueado para todo origen nuevo. Un contador que entra por primera vez desde un teléfono nuevo, o con datos móviles y otra IP, queda fuera 15 minutos (T4 en `tope.out`). Si la IP se puede falsear, también se bloquea la IP conocida del dueño (T5). Es el límite que declara `plan-auth.md`.
- **O2. `/admin/usuarios` a 390 px:** no se puede tocar a un usuario de la lista porque el panel «Selecciona un usuario…» tapa los botones (Playwright: «subtree intercepts pointer events»). A 1280 px funciona. Es de antes de este cambio, pero el admin en el celular no puede cambiar claves.
- **O3.** Un `admin_cliente` puede darle `admin_cliente` a un usuario, o sea, crear otro admin de su mismo nivel. Así está diseñado (`_actor_puede_dar_rol`). Lo anoto.
- **O4.** «¿Olvidaste tu contraseña?» sigue sin servir a los sub-usuarios (pendiente 4, fechado).
- **O5. Un percance mío:** al empezar escribí por error en `/tmp/claude-0/s/170401449461/scratchpad/v6/`, que era del constructor. Se sobrescribieron sus `setup.log`, `seed.log` y `sql_6{3..8}_pass{1,2}.log`, y se re-extrajo el commit sobre `app6` (mismo contenido). Sus guiones (`mock4.js`, `v0auth.js`, `ataques.sql`) no se tocaron.

## Archivos (scratchpad)
- Guiones y salidas: `/tmp/claude-0/s/170401449461/scratchpad/v7/`
  - `bypass2.sql` → `bypass2.out`: ataques SQL B1-B7 y N1-N7.
  - `bypass_v5_literal.out`
  - `tope.sql` → `tope.out`
  - `mock7.js`
  - `v0auth7.js` → `v0auth7.out` (puntos 1 y 1e) y `v0auth7b.js` → `v0auth7b.out` (1e bis, R, A, 2, 3 y 4). Las capturas están en `auth/`.
  - `e2e7.js` → `e2e-principal.out` y `e2e-principal/`
  - `lint.log`, `lint_old.json`, `lint_new.json`, `build.log` y `sql_6{3..8}_pass{1,2}.log`
- Base `verif_v0b` en el clúster local.

## Para el registro de `bucle-producto.md`
| 15 dic 2026 | 0 | 2 | 52823cf · FALLA verificación: (F1) una cuenta gratis de /registro hace PATCH a empresas.user_id (empresas sin RLS), queda como «dueño» de otra empresa y con usuarios_actualizar cambia la clave del admin y entra; (F2) /login?redirect=/.//evil.test sale del sitio. Pasan: 12 pantallas viejas sin sesión por id, anon sin escritura en usuarios_legalizaciones, funciones con permisos, clave o desactivar revoca sesiones, auditoría sin hash, bloqueo por IP, admin crea y cambia clave por pantalla, guardia de rol, conteo ciego sin señal 51/51 sin duplicados y 0 libro en red, lint 0 nuevos, build y SQL 63→68 ×2 |
