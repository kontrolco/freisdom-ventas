# Vuelta 0 · Seguridad de ingreso · intento 3

Repo `/home/user/freisdom`, rama `copia/bucle-producto`, commit `38e7108`, app en `freisdom-copia/`.
Revisión de código y pruebas en Postgres local: clones desechables `seg_v0_r3` y `seg_v0_r3b` de `v0i2`
más un `auth.users` de prueba y sql/69. Clúster `/var/tmp/crm-pg:55433`, que sigue encendido; las dos bases ya se borraron.
Guiones y salidas en `/tmp/claude-0/s/170401449461/scratchpad/seg3/` (`ataques3.sql/.out`, `ataques.out`,
`bypass.out`, `x6.out`, `r.js/.out`). No se tocó producción ni Supabase.

## Veredicto: PASA

- **¿Alguien sin contraseña entra como otro?** No, por los caminos que se probaron. El camino N1 (hacerse
  «dueño» con `PATCH empresas.user_id`) da *permission denied*. Después de ese intento,
  `usuarios_actualizar` sobre el admin de la empresa A sigue en «No tienes permiso», y la clave
  `pwned123` ya no entra (`ataques.out` X1: `entra_como_admin_victima = false`).
- **¿Un rol usuario ve el libro en la app?** En la app, no: el intento 3 no tocó esas pantallas y las guardias siguen. Por la
  API, sí: es el pendiente 1 de `plan-auth.md`, que ya está fechado.

## Estado de lo del intento 2
| | Estado | Prueba |
|---|---|---|
| N1 · dueño por `empresas.user_id` | **Cerrado** | RLS encendida. anon: *permission denied* en UPDATE, INSERT y DELETE. authenticated: UPDATE de `user_id`/`id` da *permission denied*; otra columna de una empresa ajena cambia 0 filas; INSERT con `user_id` ajeno lo rechaza la RLS; DELETE ajeno borra 0 filas (Y1-Y3, Y9) |
| N2 · rebloqueo con 1 fallo | **Cerrado** | 31 fallos: 30 «credenciales» y 1 «bloqueado», y el contador vuelve a 0. Pasado el bloqueo, 1 fallo más da «credenciales» y la víctima entra desde una IP nueva (Y12). La nota de datos móviles quedó fechada en el plan |
| N3 · redirección con `..` | **Cerrado** | `lib/auth.js:216-218`. 15 variantes (`/.//`, `/..//`, `%2e%2e`, `/a/%2e%2e//`, `/;/..//`, etc.) dan `/dashboard` o una ruta del mismo origen, tanto en Node como con `window.location.origin` (`r.out`) |

Se reprodujeron `ataques.sql` y `bypass.sql` del intento 2. Solo cambia X1, que ahora falla. X5 y X6 dan lo mismo que antes:
un usuario no se sube de rol; un admin no toca la empresa B, no da roles en mayúsculas ni nulos y no logra que se tengan en cuenta
las columnas prohibidas. En `bypass`, B2 y B3 siguen en *permission denied*, y B1 sigue abierto (pendiente 2, ya conocido).

## Revisión de sql/69 como atacante
- **Que otro escriba empresas:** no lo logra (ver N1).
- **Super admin por el correo del JWT** (`sql/69:91,93,97`, `sql/68:250`): la política lee el claim `email`
  de nivel superior. Un `user_metadata.email` con ese correo no da nada: cambia 0 filas y `usuarios_actualizar` dice
  «No tienes permiso» (Y6). Para falsificarlo hace falta la llave JWT del proyecto o una cuenta de Auth con ese
  correo. Supabase no deja dos cuentas con el mismo correo. Mientras exista la cuenta del fundador y
  «Confirm email» y «Secure email change» estén encendidos, nadie lo registra. Higiene, ya anotada en el plan.
- **`registrar_empresa`** (`sql/69:102-159`):
  - Ignora `id`, `user_id`, `plan` y `activo`, y no deja crear una segunda empresa.
  - Rechaza un `p_user_id` ajeno cuando hay sesión, un uid inventado, una cuenta de más de 1 h y una cuenta que ya tiene empresa (Y7, Y8).
  - No hay inyección por el nombre de la columna: usa `quote_ident` sobre `pg_attribute` y los valores van por `jsonb_populate_record`.
  - Nadie se vuelve dueño de algo ajeno: la empresa nueva siempre queda a nombre del uid dado y vacía.
- **`empresa_guardar_config`** (`sql/69:162-187`): un admin de A con token guarda en A. Un admin de A en B,
  un usuario de A, un token falso y una cuenta autenticada sin empresa reciben «No tienes permiso» (Y5, Y10).
- **Otras fuentes del nivel «dueño»:** solo `empresas.user_id` (`sql/68:253-256`). `usuarios_legalizaciones`
  y `sesiones_legalizaciones` siguen sin escritura para anon ni authenticated (bypass B2/B3). Ninguna función
  `security definer` ni vista escribe `empresas.user_id`. Las invitaciones (sql/58) dependen de ese mismo
  `user_id` y dan siempre el rol `usuario`.

## Hallazgos restantes (ninguno bloquea)

### R1 · BAJA · authenticated puede insertar en `empresas` con un `id` elegido (adueñarse de huérfanos)
- **Dónde:** `sql/69:71` (`grant insert ... to authenticated` sobre todas las columnas) y `sql/69:83-85`.
- **Explotación:** el super admin borra una empresa desde `/super-admin` (`app/super-admin/page.jsx:171`).
  En el repo, `usuarios_legalizaciones.empresa_id` no tiene FK, así que sus usuarios quedan huérfanos.
  Un atacante con una cuenta gratis lee ese `empresa_id` (anon lo lista, pendiente 2) y hace
  `POST /rest/v1/empresas {"id":"<id borrado>","user_id":"<su uid>"}`. Con eso pasa a ser «dueño» de esos usuarios
  y les cambia la clave. Por la misma vía crea empresas extra con `plan:"enterprise"`.
- **Realismo:** bajo. Hace falta que antes se haya borrado una empresa con usuarios y que la FK no exista en producción.
  La app no hace INSERT directo en `empresas`: `/registro` usa la función.
- **Arreglo mínimo:** `revoke insert on public.empresas from authenticated;` y dejar `registrar_empresa` como única
  forma de crear empresas.

### R2 · BAJA · `registrar_empresa` sin sesión acepta el uid de cualquier cuenta nueva
- **Dónde:** `sql/69:121-131`.
- **Explotación:** quien conozca el uid de una cuenta creada hace menos de 1 h crea la empresa de esa persona con
  nombre y `config` a su gusto (logo externo, por ejemplo). Cuando la víctima intenta registrarse recibe «Esta cuenta ya
  tiene empresa» (Y8). El atacante no gana acceso a nada.
- **Realismo:** muy bajo. El uid solo lo recibe quien hizo el `signUp`.
- **Arreglo mínimo:** sin sesión, exigir además `email_confirmed_at is null` y que `p_datos->>'correo'` sea igual a
  `auth.users.email`.

### Higiene
- `fn_auditar` (sql/37) sigue siendo `security definer` sin `search_path`. Es la única que queda (Y13). Además falla con «more
  than one row» cuando un `user_id` tiene dos empresas (Y7c).
- `/super-admin` hace `update(editForm)`. Si `editForm` llegara a traer `id` o `user_id`, ahora falla. Es un tema funcional, no de seguridad.
- La service role key de la instalación sigue sin rotar. Si se filtró, también firma un JWT con el correo del super admin.

## Ya conocido y fechado en `docs/plan-auth.md` (15 dic 2026)
1. anon lee y escribe casi todas las tablas, incluido el libro.
2. anon lista id, correo y rol de los sub-usuarios (B1).
3. SHA-256 sin sal.
4-9. Igual que en el intento 2.
10. Volver a correr sql/68 y sql/69 si se corre sql/67.
11. El dueño cambia `plan`, `activo` y `modulos_activos` de su propia empresa (nuevo, fechado).
12. Una columna nueva en `empresas` no tiene UPDATE hasta correr sql/69 otra vez (nuevo, fechado).

El bloqueo por correo con datos móviles también está fechado.
