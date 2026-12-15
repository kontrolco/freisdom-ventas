# Vuelta 0 · Seguridad de ingreso · intento 1

Repo `/home/user/freisdom`, rama `copia/bucle-producto`, commit `78d4775`, app en `freisdom-copia/`.
Revisión de código + pruebas en Postgres local (base desechable `seg_v0_revisor` en el clúster
`/var/tmp/crm-pg:55433`, ya borrada; guion en el scratchpad). No se tocó producción ni Supabase.

## Veredicto: FALLA (arreglos pequeños)

Lo que la vuelta construyó está bien hecho: funciones `security definer` con `search_path`
fijo, token de 244 bits con `gen_random_uuid()` (fuente fuerte), solo su SHA-256 en la base,
vencimiento, revocación, `activo` revisado en cada uso, rol leído fresco de la base, mismo
mensaje para correo inexistente y clave mala, contador serializado con `FOR UPDATE` (no se
salta con peticiones en paralelo), y `anon` no lee `sesiones_legalizaciones` ni `intentos_ingreso`.

Falla porque el punto 4 de la vuelta («anon ya no lee `password_hash`») **no es cierto**: hay
otro camino a los hashes, no listado en `plan-auth.md` (H1), y porque el plan afirma «Nadie
entra sin contraseña» cuando, con lo que sigue abierto, se entra como cualquiera en dos
peticiones (H2). H1 y la corrección del documento se arreglan en minutos.

Respuestas a las preguntas clave:
- **¿Entrar como otro sin contraseña?** Sí, hoy, en 2 peticiones con la llave anónima (H2).
  Es lo ya conocido (pendientes 1 y 2 de `plan-auth.md`), no un error nuevo de esta vuelta,
  pero el documento dice lo contrario.
- **¿Un rol usuario ve la cantidad del libro?** En la app, no: las pantallas protegidas no se
  montan y las de conteo piden columnas sin `cantidad_asignada`. Por la API, sí:
  `GET /rest/v1/items_movil?select=cantidad_asignada` (pendiente 1, ya conocido). O se sube
  a admin con `PATCH` de su propio `rol` (pendiente 2) y la app se lo muestra.

---

## Hallazgos de esta vuelta

### H1 · ALTA · Los hashes de contraseña siguen legibles para anon, de todas las empresas
- **Dónde:** `freisdom-copia/sql/37_auditoria_automatica.sql:51-58` (el disparador guarda
  `to_jsonb(OLD/NEW)` completo, con `password_hash`) y `:242-256` (vista
  `v_auditoria_detallada`, sin `security_invoker`: corre como su dueño y se salta el RLS de
  `auditorias`). Con los privilegios por defecto de Supabase, `anon` tiene SELECT sobre la vista.
- **Cómo se explota:**
  `GET /rest/v1/v_auditoria_detallada?entidad=eq.usuarios_legalizaciones&campo=eq.password_hash&select=entidad_id,valor_anterior,valor_nuevo,creado_en`
  devuelve el hash anterior y el nuevo de cada cambio de clave hecho en `/perfil`,
  `/admin/usuarios` o `/super-admin`, de todas las empresas. SHA-256 sin sal: se descifra fuera
  de línea a miles de millones por segundo, y la clave en claro sirve también en otros sitios
  donde la persona la repita. Comprobado en local: un `UPDATE` de clave hecho como anon deja el
  hash nuevo legible como anon por la vista.
- **Realismo:** alto; basta la llave pública. Falta confirmar en producción que la vista tiene
  el grant (propuesta, sin correr: `select has_table_privilege('anon','public.v_auditoria_detallada','select')`).
  La misma vista entrega además a anon todo cambio auditado de `empresas` y del resto de tablas
  con disparador, de todas las empresas (problema anterior a esta vuelta, mismo arreglo).
- **Arreglo mínimo (en sql/67 o un sql/68):**
  `alter view public.v_auditoria_detallada set (security_invoker = true); revoke all on public.v_auditoria_detallada from anon;`
  y en `fn_auditar` quitar la columna: `to_jsonb(NEW) - 'password_hash'` (y lo mismo con `OLD`);
  limpiar lo ya guardado (`detalle #- '{campos_cambiados,password_hash}'`, `#- '{creado,password_hash}'`,
  `#- '{eliminado,password_hash}'`). Después de corregir, pedir cambio de clave a quien la haya
  cambiado alguna vez, porque esos hashes ya estuvieron expuestos.

### H2 · ALTA (conocido) / el documento lo niega · Toma de cualquier cuenta en 2 peticiones
- **Dónde:** `freisdom-copia/sql/47_rls_general.sql:76-79` (`for all to anon using (true) with check (true)`
  en `usuarios_legalizaciones`); sql/67 solo quita el SELECT de `password_hash`, no el UPDATE ni
  el INSERT. Afirmación falsa en `freisdom-copia/docs/plan-auth.md:6` («Nadie entra sin contraseña»).
- **Cómo se explota:** (1) `PATCH /rest/v1/usuarios_legalizaciones?email=eq.victima@x.co`
  con `{"password_hash":"<sha256 de algo que yo sé>"}`; (2) `POST /rest/v1/rpc/iniciar_sesion_usuario`
  con esa clave → token válido como la víctima, con su rol. Variante: `POST` de una fila nueva
  `rol:'admin'` en la `empresa_id` que quiera (los ids se leen por la API) y entrar con ella.
  Los correos se listan con `GET /rest/v1/usuarios_legalizaciones?select=email,rol,empresa_id`.
  Las dos variantes comprobadas en local (`entra = true`).
- **Arreglo mínimo:** no lo cierra esta vuelta (es el paso A/B del plan), pero el documento debe
  decir la verdad: cambiar la línea 6 a «Nadie entra sin contraseña *por la app*; por la API
  sí, hasta cerrar los pendientes 1 y 2», y añadir a los pendientes el INSERT de filas nuevas
  en `usuarios_legalizaciones`. Mientras siga así, no cargar datos reales de un cliente.

### H3 · MEDIA (nuevo en esta vuelta) · Cualquiera bloquea a cualquier usuario, sin límite
- **Dónde:** `freisdom-copia/sql/67_ingreso_seguro.sql:105-134`.
- **Cómo se explota:** 5 llamadas a `rpc/iniciar_sesion_usuario` con el correo de la víctima y
  una clave cualquiera → 15 minutos sin entrar, aunque luego ponga la clave buena (comprobado).
  Repetido cada 15 minutos sobre la lista completa de correos (legible por la API), deja a toda
  una empresa fuera el día de inventario. Cuesta ~20 peticiones por hora y por usuario.
- **El bloqueo no se salta** (mayúsculas, espacios y peticiones en paralelo dan lo mismo), pero
  permite 480 intentos al día por cuenta y no frena ataques repartidos sobre muchos correos.
- **Arreglo mínimo:** contar por (correo, IP) usando `current_setting('request.headers')::json->>'x-forwarded-for'`
  (primer valor) para el bloqueo de 15 min, y dejar por correo solo un tope alto (p. ej. 50 por
  hora) como freno global.

### H4 · BAJA (anterior a la vuelta, en `app/login`) · Redirección abierta tras el ingreso
- **Dónde:** `freisdom-copia/app/login/page.jsx:22-25`.
- **Cómo se explota:** `https://freisdom.com/login?redirect=%2F%5Cevil.com` pasa el filtro
  (`/\evil.com` empieza por `/` y no por `//`); `new URL('/\\evil.com', origen)` da
  `https://evil.com/` y el router de Next 16 hace `location.assign` a un origen externo.
  También vale con tabulador: `%2F%09%2Fevil.com`. La víctima entra con su clave real y cae en
  una página falsa que le pide la clave «otra vez».
- **Arreglo mínimo:** `const u = new URL(redirectParam, location.origin); destino = u.origin === location.origin ? u.pathname + u.search + u.hash : '/dashboard'`.

## Higiene (no expone datos)
- `intentos_ingreso` crece sin tope: cada correo inventado crea una fila (`sql/67:105-106`).
  Borrar filas sin bloqueo vigente y con `ultimo_en` de hace más de un día dentro de la misma función.
- Cambiar la clave o el rol no revoca las sesiones abiertas (pendiente 5 conocido). Para el rol
  no importa, porque se lee fresco; para la clave sí.
- El token vive en `localStorage`: un XSS lo robaría. No hay `dangerouslySetInnerHTML` en `app/`.
- `sql/67:32-33` ya lo advierte: si se vuelve a correr sql/47 o se agrega una columna, los
  permisos por columna se descuadran. Conviene una comprobación en CI con `has_column_privilege`.
- `usuarioGuardadoId()` (`lib/auth.js:151-156`) da por bueno un id con *cualquier* token presente,
  sin validarlo. Solo es comodidad sin red, pero no debe usarse para decidir permisos.

## Ya conocido en `docs/plan-auth.md`, fuera de esta vuelta (confirmado)
1. Anon lee y escribe `items_movil` (con el libro), `moviles`, etc. por sql/47 y sql/48.
2. Anon hace UPDATE de `password_hash` y `rol` (y además INSERT de usuarios: añadirlo).
3. SHA-256 sin sal, calculado en el navegador (agrava H1).
4. Pantallas viejas confían en el id guardado; `/e/[id]` escribe sin sesión.
5. Cambiar la clave no revoca las sesiones.

## Para pasar en el intento 2
H1 cerrado (vista + disparador + limpieza), `plan-auth.md` corregido (H2), y H3 y H4 arreglados
o anotados como pendientes con fecha.
