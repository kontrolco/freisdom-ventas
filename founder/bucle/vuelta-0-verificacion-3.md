# Vuelta 0: verificación (intento 3, el último)

Fecha: 15 dic 2026 · Verificador: `verificador-producto`
Código: repositorio `freisdom`, rama `copia/bucle-producto`, commit `38e7108`, carpeta `freisdom-copia`. Se exportó con `git archive` a `/tmp/claude-0/s/170401449461/scratchpad/v9/app/freisdom-copia`. No se editó código ni se hizo commit. No se tocó `main`, producción ni Supabase real.
Prueba de «listo» (fila 0 de `bucle-producto.md`): nadie entra sin contraseña, y quien cuenta no abre por dirección las pantallas de supervisor. Se revisó que F1 y F2 del intento 2 quedaran cerrados, que el arreglo no rompiera nada y que O2 se resolviera. Después se repitieron en corto los puntos que ya pasaban.

## Veredicto: PASA

No logré demostrar que la vuelta no está lista.
- **F1 está cerrado.** Una cuenta gratis ya no puede adueñarse de otra empresa, ni por SQL ni por la API simulada ni por el navegador.
- **F2 está cerrado.** Probé 16 variantes de `redirect` en el navegador. Ninguna saca al usuario del sitio y no hubo ninguna petición a otro host.
- **Lo que podía romper el arreglo sigue funcionando:**
  - `/registro` crea la empresa con `registrar_empresa`, con `plan=free`.
  - `/admin/personalizacion` guarda la configuración.
  - En `/perfil`, `/super-admin` y `/modulos`, los cambios se guardan en la base.
- **O2 está resuelto.** A 390 px, la lista de `/admin/usuarios` ya no queda tapada.
- **Lo que ya pasaba sigue pasando:**
  - Las 12 pantallas viejas mandan a `/login` cuando no hay sesión.
  - El rol usuario no recibe el libro (0 consultas a `items_movil`).
  - El conteo sin señal da 51/51, sin duplicados y con 0 respuestas con el libro.
  - Lint: 0 errores nuevos. Build: correcto.
  - SQL 63→69 corre dos veces con código 0.

Quedan observaciones que no cambian el veredicto (ver abajo). La que más importa es O-A: la base de producción tiene que exigir que cada usuario pertenezca a una empresa que exista.

## Cómo se probó
- **Base:** `verif_v0c` en el clúster `/var/tmp/crm-pg`, puerto 55433.
  - Es una copia de `verif_v0b` (intento 2, ya con 63→68). Se borró un usuario que había dejado el ataque anterior y se agregó `v8/stubs69.sql` (`auth.users`, `config`, `plan`, `activo`).
  - Se corrió **63→69 dos veces** (14 corridas, todas con código 0).
  - Después se agregaron las columnas que usa `/registro` y `/super-admin` y se corrió sql/69 una tercera vez, también con código 0. El permiso de UPDATE es por columna: ver pendiente 12 de `plan-auth.md`.
  - La verificación final de 69 da `empresas_con_rls=t` y todo lo demás `f`. La de 68 da `{security_invoker=on}` y «Auditorías que aún guardan un password_hash: 0».
- **El clúster estaba apagado al retomar.** Se encendió con el comando indicado y no se apagó.
- **Lint:** `npm run lint` da 280 errores. Comparado por archivo y regla con `52823cf` (también 280): **0 nuevos**.
- **Build:** `npm run build` termina con código 0 (`NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54412`).
- **Navegador:** Playwright con Chrome headless, a 390 px y a 1280 px, sobre `next start` del build.
- **Backend simulado:** `mock9.js` es el mock7 más cuatro cosas:
  - Supabase Auth simulado (`signup`, `token`, `user`). El JWT no va firmado.
  - Con JWT, las peticiones corren como `authenticated`, con `request.jwt.claim.sub` y `claims`. Sin JWT, corren como `anon`.
  - Las RPC `registrar_empresa` y `empresa_guardar_config`.
  - DELETE de verdad.
- **Límite de la prueba:** no es PostgREST ni GoTrue reales. En particular, no pude confirmar con GoTrue real que el JWT de una cuenta sin confirmar no sirve, ni que no se puede cambiar el correo al del super admin. `plan-auth.md` lo deja como configuración que hay que mantener: «Confirm email» y «Secure email change».

## Criterios

| # | Criterio | Resultado | Evidencia |
|---|---|---|---|
| **F1** | Una cuenta gratis no se adueña de otra empresa | **PASA** | **SQL** (`ataque_f1.out`): <br>• `authenticated` UPDATE de `user_id` de la víctima → *permission denied*. <br>• UPDATE de `config` de la víctima → 0 filas. <br>• Upsert con `user_id` → *permission denied*; upsert con `nombre` → *violates RLS*. <br>• DELETE de la víctima → 0 filas. <br>• `anon` UPDATE, INSERT y DELETE → *permission denied*. <br>• Cambiar el `id` de su propia empresa → *permission denied*. <br>• `registrar_empresa` con el uid del dueño A (cuenta de hace 30 días) → «Cuenta no válida». <br>• `registrar_empresa` con una cuenta nueva, mandando `id`, `user_id` y `plan` ajenos → crea una empresa **nueva**, con `plan=free` y a nombre de la cuenta. Una segunda vez → «Esta cuenta ya tiene empresa». <br>• Ya «dueño» de su propia empresa: `usuarios_actualizar` sobre el admin de A → «No tienes permiso sobre este usuario.». `usuarios_crear` con `empresa_id` de A → el usuario queda en **su** empresa. `empresa_guardar_config` sobre A → «No tienes permiso». <br>• Al final, la clave robada da `ok=false` y la clave real del admin A sigue entrando. <br>**API** (`nuevos9.out`): `POST /auth/v1/signup`; luego `PATCH /rest/v1/empresas?id=eq.A {"user_id":…}` con el JWT → 400 *permission denied*; luego `PATCH config` → 204 sin cambio (config en base `{}`); luego `DELETE` → sigue 1 fila; luego `rpc/usuarios_actualizar` → «No tienes permiso». **Navegador:** `/login` con admin@a.test y `Robada-123` → «Correo o contraseña incorrectos». <br>**El dueño legítimo** cambia su empresa (1 fila), pero no `user_id` (*permission denied*). El **super admin** (correo del JWT) cambia otra empresa (1 fila). |
| **F2** | `/login?redirect` solo interno, en navegador | **PASA** | Se entró con la clave buena y con 16 valores de `redirect`: <br>• `%2F.%2F%2Fevil.test%2Fx` (`/.//evil.test/x`) <br>• `%2Fa%2F..%2F%2Fevil.test%2Fx` <br>• `%2F..%2F%2Fevil.com` <br>• `%252F..%252F%252Fevil.com` <br>• `//evil.test` <br>• `/\evil.test` (en dos formas) <br>• `/%09/` <br>• `%09//` <br>• `/%09%09//` <br>• `/%0A/` <br>• `https://evil.test` <br>• `/./\evil.test` <br>• `///evil.test` <br>• `//evil.test/@127.0.0.1` <br>Todos terminan en `/dashboard` del mismo sitio, con **0 peticiones** a cualquier host que no sea 127.0.0.1. `/moviles` termina en `/moviles`. <br>Además, un barrido de la función con **6 736 858 combinaciones** (`/`, `.`, `..`, `\`, `%2F`, `%5C`, `%09`, `@`, `:`, `?`, `#`, `;`, `。`, `／`, …) da **0 salidas a otro origen** (`redir_fuzz.out`). |
| R1 | `/registro` sigue creando la empresa | PASA | A 390 px, se llenaron los 3 pasos y se pulsó «Crear cuenta empresarial». Aparece «¡Cuenta creada!». En la red: `POST /auth/v1/signup` 200 y `rpc/registrar_empresa` 200 `{"ok":true}`. En la base: «Nueva Cliente SAS», `plan=free`, `ciudad=Cali`, el correo correcto y `user_id` igual a la cuenta creada. |
| R2 | `/admin/personalizacion` guarda | PASA | El dueño A (Supabase Auth) pulsa «Guardar cambios» y aparece «✓ Guardado». `rpc/empresa_guardar_config` responde 200 `{"ok":true}` y `config` queda en la base. Con un token de admin, la función guarda su empresa (B ok) y rechaza la ajena, un token falso y un token de usuario (`ataque_f1.out`, A9). Ver O-B. |
| R3 | `/perfil` funciona | PASA | El dueño A pulsa «Editar perfil», cambia el nombre de la empresa y pulsa «Guardar». `PATCH empresas` 204, 1 fila, y en la base queda «A Empresa Editada». No sale ninguna alerta de error. |
| R4 | `/super-admin` funciona | PASA | felipepinillat@ entra a `/super-admin` y ve la lista. Al editar B: `PATCH` 204, 1 fila. «Suspender empresa» deja `activo=f` en la base, 1 fila. |
| R5 | `/modulos` funciona | PASA | El super admin pulsa «+ Activar módulo» y `modulos_activos` pasa de `{core}` a `{core,activos}`. El dueño A pulsa «+ Solicitar activación» y aparece «✓ Solicitud enviada…» (`solicitudes_modulos` 201); sus módulos no cambian. |
| O2 | `/admin/usuarios` a 390 px: la lista no queda tapada | PASA | Hay 2 botones en la lista y **0 tapados** (`elementFromPoint` cae en el propio botón). El clic en contador@a.test funciona y abre el detalle («Cambiar contraseña»). El ancho del documento es 390 px. En `v0auth9.out` (sección A, a 390 px), el admin crea a «Nueva Contadora», la elige en la lista y le cambia la clave: «Contraseña actualizada correctamente». En el intento 2 esto fallaba con «subtree intercepts pointer events». Capturas en `nuevos/o2-390-*.png`. |
| 1e | 12 pantallas viejas sin sesión van a `/login` | PASA | Se probaron 4 casos: id sin token, id con token inventado, id de admin sin token e id de admin con token inventado. Las 11 pantallas, `equipos/detalle?id=…` (1e bis), `/dashboard`, `/admin/usuarios` y el conteo terminan en `/login`. Hay 0 consultas a `usuarios_legalizaciones` y 0 nombres visibles. Igual que en el intento 2. |
| 1b-1d | Clave mala, bloqueo, revocación | PASA | La clave mala da «Correo o contraseña incorrectos». Con 5 fallos desde 10.0.0.66 queda bloqueado, también con la clave buena. Desde otra IP, el dueño entra. Cuando vence el bloqueo, entra. El token revocado ya no da sesión. |
| 2 | Rol usuario: 0 consultas a `items_movil` desde pantallas protegidas | PASA | Se probaron 8 rutas de supervisor y todas terminan en `/moviles`, con 1 sola consulta (`rpc/sesion_usuario_actual`), 0 a `items_movil` y 0 respuestas con el libro. En las 12 pantallas que el usuario sí abre (2b) hay 0 valores 43xx visibles y 0 respuestas con el libro. |
| 3 | Supervisor y admin entran a lo suyo | PASA | Igual que en el intento 2. El supervisor solo entra a `faltantes`; el `admin_cliente` entra a las 8. 0 errores de API. |
| 3c | Conteo ciego sin señal | PASA | Se hizo con `context.setOffline(true)` y los servidores apagados; se cerró el navegador y se reabrió sin señal: «📵 Sin señal: 51 pendientes». La cola guarda 51 registros. IndexedDB no tiene `cantidad_asignada` ni valores 4321-4360. Al reconectar, el vigía tomó 493 muestras y en 0 decía «Sincronizado» con cola. En la base quedan **51 filas, 51 ids distintos y 0 ítems con más de un conteo**; los 51 llevan el `contado_por_id` del sub-usuario. El acta liga 51 de 51. Hubo 115 respuestas del backend, **0 con el libro**. El error `firma_user_agent` es del stub y ya salía igual en el intento 2. |
| 4 | Pantallas con columnas explícitas | PASA | Igual que en el intento 2. Los 2 errores de `/dashboard` vienen de columnas que mi stub de `moviles` no tiene. |
| 6 | Lint, build y SQL ×2 | PASA | Ver «Cómo se probó». |
| Ciego | La cantidad del libro en las pantallas del cambio | PASA | `/login`, `/registro`, `/admin/personalizacion`, `/admin/usuarios`, `/perfil`, `/super-admin` y `/modulos` no muestran cantidades del libro. Las 5 lecturas de `items_movil` en esa corrida salen del `/dashboard` del dueño y del super admin, que pueden verlo. |

## Observaciones (no cambian el veredicto)
- **O-A. Un `INSERT` de `authenticated` en `empresas` acepta cualquier `id` y cualquier `plan`.**
  - Con la llave pública y una cuenta nueva: `insert into empresas(id,user_id,plan) values ('dddd…', <mi uid>, 'enterprise')` funciona. Solo `registrar_empresa` fuerza `free`.
  - Lo de `plan` cae en el pendiente 11 fechado, porque el dueño ya puede cambiar el plan de su propia empresa.
  - Lo de `id` solo es una toma de cuentas si en producción hay `usuarios_legalizaciones.empresa_id` que apuntan a una empresa que ya no existe: el atacante crea la empresa con ese id, pasa a «dueño» y cambia claves.
  - En mi stub hay llave foránea, así que no se puede. El repo no tiene el `create table` de producción.
  - **Comprobarlo en Supabase:** `select count(*) from usuarios_legalizaciones u left join empresas e on e.id=u.empresa_id where u.empresa_id is not null and e.id is null;` debe dar 0, y conviene que exista la llave foránea.
- **O-B. Un sub-usuario `admin_cliente` no puede abrir `/admin/personalizacion`.** Sale «Sin acceso. Solo administradores de empresa.» porque la regla de la página es `admin_empresa` o `super_admin`. Es de antes de este cambio. Por eso la rama con token de `empresa_guardar_config` solo se probó en SQL, y ahí funciona.
- **O1. Bloqueo por correo.** Es el mismo límite que declara `plan-auth.md`.
- **O4. «¿Olvidaste tu contraseña?»** sigue sin servir a los sub-usuarios. Es el pendiente 4, fechado.
- **`/equipos/detalle` sin `?id`** se queda en «Cargando hoja de vida...», sin datos. Igual que en el intento 2.
- **Percances míos:**
  - Al retomar, el clúster estaba apagado; lo encendí.
  - Una vez lancé `pkill -f next-server` sin filtrar por carpeta. Justo antes, `ps` no mostraba servidores de otros, pero si el otro agente tenía uno levantado en ese momento pudo caerse.
  - Después solo maté procesos cuya carpeta fuera `v9/app`.
  - No apagué el clúster en ningún momento.

## Archivos (`/tmp/claude-0/s/170401449461/scratchpad/v9/`)
- `ataque_f1.sql` → `ataque_f1.out`: F1 en SQL, casos A0 a A12.
- `redir_fuzz.js` → `redir_fuzz.out`
- `mock9.js`
- `nuevos9.js` → `nuevos9.out` (F1 por API y navegador, F2, registro) y `nuevos9b.out` (personalización, perfil, super-admin, módulos, O2). Capturas en `nuevos/`.
- `v0auth9.js` → `v0auth9.out` y `v0auth9b.js` → `v0auth9b.out`: puntos 1, 1e, R, A, 2, 3 y 4.
- `e2e9.js` → `e2e-principal.out` y `e2e-principal/`
- `lint.log`, `lint_new.json`, `build.log`, `sql_6{3..9}_pass{1,2}.log` y `sql_69_pass3_cols.log`
- Base `verif_v0c`.

## Para el registro de `bucle-producto.md`
| 15 dic 2026 | 0 | 3 | 38e7108 · PASA verificación: F1 cerrado (`empresas` con RLS; con el JWT de una cuenta nueva, PATCH de `user_id` da *permission denied*, otras columnas o DELETE ajenos dan 0 filas, `registrar_empresa` ignora `id`, `user_id` y `plan`; la clave del admin ajeno no cambia); F2 cerrado (16 `redirect` en navegador sin salir del sitio; barrido de 6,7 M combinaciones sin salida); `/registro`, `/admin/personalizacion`, `/perfil`, `/super-admin` y `/modulos` guardan; O2 resuelto a 390 px; 12 pantallas viejas a `/login`; usuario con 0 `items_movil`; sin señal 51/51 sin duplicados y 0 libro en red; lint 0 nuevos; build y SQL 63→69 ×2. Observación: el INSERT de `authenticated` acepta `id` y `plan` libres; confirmar en Supabase que no hay usuarios con `empresa_id` huérfano |
