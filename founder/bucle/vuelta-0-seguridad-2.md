# Vuelta 0 · Seguridad de ingreso · intento 2

Repo `/home/user/freisdom`, rama `copia/bucle-producto`, commit `52823cf`, app en `freisdom-copia/`.
Revisión de código + pruebas en Postgres local (clones desechables `seg_v0_r2` y `seg_v0_r2b` de
`v0i2`, clúster `/var/tmp/crm-pg:55433`, ya borrados). Guiones y salidas en
`/tmp/claude-0/s/170401449461/scratchpad/seg2/` (`ataques.sql`, `ataques.out`, `bypass.out`, `h.out`, `r.js`).
No se tocó producción ni Supabase.

## Veredicto: FALLA (un hallazgo ALTO nuevo, arreglo de pocas líneas)

Respuestas a las preguntas clave:
- **¿Alguien sin contraseña entra como otro?** Sí. Ya no por `PATCH` a `usuarios_legalizaciones`
  (cerrado), sino haciéndose «dueño» de la empresa víctima con una cuenta gratis de `/registro` (N1).
  Tres peticiones; reproducido en local.
- **¿Un rol usuario ve el libro en la app?** En la app, no (las pantallas del módulo no cambiaron
  y las guardias siguen). Por la API, sí: pendiente 1 de `plan-auth.md`, ya fechado.

## Estado de lo del intento 1
| | Estado | Prueba |
|---|---|---|
| H1 hashes en `v_auditoria_detallada` | **Cerrado** | anon: *permission denied* en la vista; `security_invoker=on`; 0 auditorías con hash; un cambio de clave nuevo queda `[oculto]` |
| H2 toma por PATCH/INSERT directo | **Cerrado por ese camino**; `plan-auth.md` corregido | B2/B3 de `bypass.sql` dan *permission denied*. Pero ver N1 |
| H3 bloqueo ajeno | **Parcial** | 5 fallos desde una IP ya no bloquean a otra IP (entra). Queda N2 |
| H4 redirección abierta | **Abierto con otra variante** | N3 |

`bypass.sql` (v5) reproducido: B1 sigue (pendiente 2, conocido); B2 y B3 fallan; B4 da
«bloqueado» solo porque en psql no hay encabezados (todo cae en `sin-ip`, comportamiento documentado);
B5-B7 bien.

Lo que sql/68 hace bien (comprobado): todas las funciones `security definer` con
`search_path = public, pg_temp`; las de apoyo (`_actor_*`, `_ip_peticion`, `_usuarios_columnas_editables`)
sin EXECUTE para anon; sin token → «No tienes permiso»; un usuario no se sube de rol; un admin de A no
toca ni borra usuarios de B; no se toca a sí mismo; `rol` en mayúsculas o nulo se rechaza; `empresa_id`,
`id` y `password_hash` en `p_cambios` se ignoran (lista blanca de columnas); cambiar clave o desactivar
revoca sesiones; `cambiar_mi_clave` exige la actual.

---

## N1 · ALTA (nuevo; lo abre sql/68) · Cualquiera con cuenta de Supabase Auth se vuelve «dueño» de otra empresa y cambia la clave de sus admins
- **Dónde:** `freisdom-copia/sql/68_ingreso_cerrado.sql:253-256` (`_actor_usuarios` da nivel `dueno`
  a quien tenga `empresas.user_id = auth.uid()`), y `empresas` sigue sin RLS ni restricción de UPDATE:
  `sql/47_rls_general.sql:30-35,57` la excluye a propósito, y la app la escribe desde el navegador
  (`app/super-admin/page.jsx:110,120,133,157`, `app/perfil/page.jsx:270,323`). El alta es libre:
  `app/registro/page.jsx:105` (`auth.signUp`).
- **Explotación:**
  1. Crear cuenta en `/registro` (o `POST /auth/v1/signup`) → JWT con mi `uid`.
  2. `PATCH /rest/v1/empresas?id=eq.<empresa víctima>` `{"user_id":"<mi uid>"}` (los ids de empresa
     se leen por la API; `empresa_id` sale de `GET /rest/v1/usuarios_legalizaciones?select=empresa_id,email,rol`).
  3. `POST /rest/v1/rpc/usuarios_actualizar` `{"p_token":null,"p_usuario_id":"<id del admin>","p_cambios":{"password":"pwned123"}}`
     → `{"ok":true}`; o `rpc/usuarios_crear` con `rol:"superadmin"`.
  4. `rpc/iniciar_sesion_usuario` con esa clave → token como el admin víctima. Luego se devuelve
     `user_id` al dueño real para no dejar rastro visible.
  Reproducido (`ataques.out`, X1): antes del paso 2 «No tienes permiso»; después `ok:true`,
  `entra_como_admin_victima = true`, intruso con rol `superadmin` en la empresa A.
- **Realismo:** alto, no hace falta ninguna contraseña. Depende de que en producción `empresas` siga sin
  RLS y con UPDATE para `authenticated`/`anon`, que es lo que dicen sql/47 y el código. Confirmar (propuesta,
  no ejecutada): `select relrowsecurity from pg_class where oid='public.empresas'::regclass;
  select has_column_privilege('authenticated','public.empresas','user_id','update'), has_column_privilege('anon','public.empresas','user_id','update');`
  Nota: el mismo agujero ya daba antes acceso a todo lo que filtran las políticas `*_auth` de sql/47
  (`empresa_id in (select id from empresas where user_id = auth.uid())`), y no figura en `plan-auth.md`.
- **Arreglo mínimo (sql/69):** quitar a `anon` y `authenticated` el UPDATE de `empresas.user_id` e `id`
  (`revoke update on public.empresas from anon, authenticated;` y `grant update (<columnas menos id y user_id>) on public.empresas to authenticated;`)
  y anotar en el plan que ninguna RLS que confíe en `empresas.user_id` vale mientras esa columna sea escribible.

## N2 · MEDIA (residuo de H3) · Dejar fuera a los usuarios con datos móviles sigue costando ~35 peticiones por hora
- **Dónde:** `sql/68_ingreso_cerrado.sql:149-166,187-192`.
- **Explotación:** 30 fallos por hora con el correo de la víctima, repartidos en ≥2 IPs (o inventando
  `x-forwarded-for` si Supabase no lo reescribe) bloquean el correo 15 minutos para toda IP
  «no conocida». Como el contador de la hora no se reinicia al bloquear, **cada fallo adicional vuelve
  a bloquear** (X4: 1 petición = 15 min más). La excepción de IP conocida no ayuda a quien cuenta con
  datos móviles: en Colombia el operador cambia la IP pública (CGNAT), así que el contador de inventario
  en campo queda fuera (X3: clave buena desde IP nueva → «bloqueado»).
- **IP inventada:** con `x-forwarded-for` rotando se salta el tope de 5 por IP, pero el tope de 30 por hora
  aguanta (X2: 30 «credenciales» y luego «bloqueado»). Que Supabase reescriba `cf-connecting-ip`/`x-real-ip`
  no se puede saber sin probar en vivo; ya está anotado en `plan-auth.md:31-32`. Propuesta de prueba
  (en un proyecto de Supabase que no sea producción): una RPC que devuelva `_ip_peticion()` llamada con
  `cf-connecting-ip: 1.2.3.4` y `x-real-ip: 1.2.3.4`.
- **Abuso de la excepción:** quien comparte la IP pública de la víctima (misma oficina, mismo CGNAT) no
  tiene tope global: 5 intentos por 15 min = 480 al día, como en el intento 1. Bajo con clave de 6+ caracteres.
- **Arreglo mínimo:** al poner el bloqueo global, reiniciar `fallidos = 0` y `ventana_desde = now()`
  (así cada bloqueo cuesta 30 fallos, no 1), y anotar en el plan que el bloqueo global sí afecta a
  usuarios con datos móviles.

## N3 · BAJA (H4 sigue abierto) · Redirección abierta con `..`
- **Dónde:** `freisdom-copia/lib/auth.js:211-215` (`rutaInternaSegura`), usada en `app/login/page.jsx:23`.
- **Explotación:** `https://freisdom.com/login?redirect=%2F..%2F%2Fevil.com` (también `/.//evil.com`,
  `/a/..//evil.com`). Pasa los filtros de texto; `new URL` normaliza a pathname `//evil.com` y la función
  devuelve `//evil.com`, que `router.push` resuelve a `https://evil.com/` (Next 16.2.6, URL externa →
  navegación completa). Comprobado con `r.js`. Phishing tras un ingreso real.
- **Arreglo mínimo:** antes del `return` de la línea 215, `if (u.pathname.startsWith('//')) return porDefecto`.

## Higiene (no expone datos)
- `registrar_con_invitacion` (`sql/61_documento_y_telefono.sql:83-89`) revisa el correo repetido solo
  dentro de la empresa; sql/68 asume correo único global (login con `limit 1`, IP «conocida» por correo).
  Con un link de invitación sin aprobación, alguien registra el correo de otro en su empresa: no entra como
  él, pero vuelve «conocidas» sus IPs para ese correo. Igualar la regla a la de `usuarios_crear`.
- `regional_id`/`regionales_supervisadas` (`sql/68:339-340`) se aceptan sin comprobar que sean de la misma empresa.
- Super admin por correo del JWT fijo en el SQL (`sql/68:250`): depende de que Supabase Auth exija
  confirmar el correo. Mantener «confirm email» y «secure email change» encendidos.
- `fn_auditar` (sql/37) es `security definer` sin `search_path` (anterior a la vuelta).
- `/registro` + `empresas` sin RLS también permite a cualquiera cambiar `modulos_activos`, `plan`, `activo`
  de cualquier empresa (lo mismo que N1, sin `user_id`); lo cierra el mismo grant por columnas + RLS.

## Ya conocido y fechado en `docs/plan-auth.md` (15 dic 2026), confirmado
1. anon lee `items_movil.cantidad_asignada` y escribe casi todo (pendiente 1). 2. anon lista id/correo/rol de
todos los sub-usuarios (pendiente 2; B1). 3. SHA-256 sin sal (3). 4-9. reset de clave, `/mapa`, `/e/[id]`,
formulario de clave propia, INSERT en `auditorias`, `/caja-*` (4-9). 10. Correr sql/67 después de 68.

## Para pasar en el intento 3
N1 cerrado (grant por columnas en `empresas`) y anotado en el plan; N3 arreglado (1 línea); N2 arreglado
o fechado como pendiente con la nota de datos móviles.
