# Vuelta 1, intento 2: revisión de seguridad

Revisado: repo /home/user/freisdom, rama copia/bucle-producto, commits f315f8e y 3a8430c (árbol limpio). Rutas relativas a freisdom-copia/.
Solo se leyó el código. No se hizo ninguna petición contra la base de producción. No se cambió nada en el repo.

## Veredicto: PASA (con dos arreglos baratos recomendados antes de correr sql/64-65 en producción)

Nada de lo nuevo expone datos de clientes que `anon` no pudiera leer ya. Las funciones nuevas fijan `search_path`. El service worker no guarda respuestas de la API. Lo que sigue abierto para `anon` en `conteos_inventario` (SELECT e INSERT) es la deuda de producto de los sub-usuarios, y está declarada en el SQL.

## Estado de los hallazgos anteriores

| Id | Estado | Evidencia |
|---|---|---|
| A1 (conteos_inventario) | **Cerrado lo de modificar y borrar.** Lectura e inserción de `anon` quedan como pendiente de producto. | sql/64:180-194 hace `revoke all` y solo `grant select, insert`, sin UPDATE ni DELETE. El trigger `solo_ligar` (sql/64:148-162) rechaza cualquier cambio que no sea ligar una vez. La única puerta que queda para tocar un conteo es N2. |
| M1 ciego | Cerrado en la app | lib/conteoOffline.js:174-206 usa columnas explícitas y quita las del libro también de la copia. page.jsx:873-879 exige la cantidad. Acta, grupos y detalle usan `traerItemsSinLibro` para el rol usuario. Saltarse el ciego por API (items_movil abierto a anon) es pendiente de producto. |
| M2 copia y cierre de sesión | Cerrado, con un resto menor (B-n3) | lib/auth.js:111-118 y conteoOffline.js:83-100 borran la base. La copia exige el mismo usuario (conteoOffline.js:158-167). La cola se envía solo si es de ese usuario (conteoOffline.js:245-248). |
| M3 empresa e identidad | Cerrado | sql/64:82-136: `empresa_id` siempre sale del móvil, se rechaza un `item_id` de otro móvil, `contado_por` lo pone la base, `inventario_id` y `recibido_en` los fija el servidor. Para `anon`, `contado_por_id` sigue siendo un dato que manda el cliente (ver N1). |
| B2 cierre engancha de más / error sin revisar | Cerrado | sql/65:137-142: solo la ronda y el alcance, en la misma transacción que el acta. El error se revisa en page.jsx:446-456. |
| B3 auditoría | Cerrado si sql/37 está corrido | sql/64:266-279. Si `fn_auditar` no existe, solo deja un aviso. |
| B4 search_path | Cerrado | El trigger viejo se borra. Las cinco funciones nuevas tienen `set search_path = public, pg_temp`. |

## Lo nuevo

### Funciones SECURITY DEFINER
- `conteos_inventario_antes_insertar` (sql/64:82): es definer, con search_path fijo. Es una función de trigger y no se puede llamar por RPC. Está bien.
- `conteos_inventario_solo_ligar` (sql/64:148): es invoker, con search_path fijo. Está bien.
- `ligar_conteos_acta`, `nueva_ronda_conteo` y `cerrar_acta_inventario`: son definer, con search_path fijo y SQL dinámico seguro (`%I` sobre nombres sacados de pg_attribute y los valores por `$1`/`jsonb_populate_record`).
- Las tres validan empresa **solo si hay `auth.uid()`** (sql/64:218, 250; sql/65:59). Con `anon` no validan nada. Esto no le da a `anon` ningún poder nuevo, porque sql/47 y sql/48 ya le dan `for all` sobre `inventarios`, `moviles` e `items_movil`. Sí es un patrón que falla abierto y hay que invertirlo al migrar a Supabase Auth.
- Para `authenticated`, la validación de empresa es correcta.

### Service worker (public/sw.js)
No guarda datos de otra sesión:
- Supabase es otro origen, así que sw.js:61 no lo intercepta.
- `/api/` queda excluido (sw.js:62 y 118).
- RSC no se guarda (sw.js:81).
- Todas las páginas son `'use client'` y no hay rewrites en next.config.mjs, así que el HTML guardado es solo la cáscara, sin datos.

El caché no se borra al cerrar sesión, pero solo contiene cáscaras y chunks: es higiene.

### ¿Puede anon insertar conteos falsos?
**Sí.** Es la deuda declarada. El trigger lo acota a un `contado_por_id` que corresponda a un sub-usuario activo de la empresa del móvil. Pero `anon` puede leer `usuarios_legalizaciones` completo, así que el acote no detiene a nadie. Ver N1.

## MEDIA

### N1. Un conteo falso con `contado_en` en el futuro manda sobre el real en el cálculo del servidor, y queda firmado con el nombre de un empleado real
- Qué hace el atacante, con solo la llave anónima:
  1. `GET /rest/v1/usuarios_legalizaciones?activo=eq.true&select=id,empresa_id` para sacar un id válido.
  2. `POST /rest/v1/conteos_inventario` con `{movil_id, item_id, contado_por_id:<id>, cantidad_contada:<cualquiera>, contado_en:"2099-01-01"}`. El trigger lo acepta y pone el nombre real del empleado.
  3. `cerrar_acta_inventario` toma "el último conteo" ordenando por `contado_en desc` (sql/65:79), o sea el falso. Así se puede borrar un faltante parcial o inventar uno.
- Qué tan realista es: trivial para quien tenga la llave y lea la API. `anon` ya podía hacer un PATCH directo a `items_movil` con el mismo efecto, así que el daño no crece. Lo que cambia es que ahora el nombre "lo pone la base" y el conteo parece más confiable de lo que es. Si sql/37 está corrido, queda en la auditoría.
- Dónde: sql/64:108-112 (no limita `contado_en` y acepta la `ronda` del cliente) y sql/65:79.
- Qué lo cierra: en el trigger, `new.contado_en := least(coalesce(new.contado_en, now()), now())`, y ordenar por `recibido_en`. La identidad real llega con Supabase Auth.

## BAJA

### N2. `ligar_conteos_acta` sigue abierta para anon y la app ya no la usa
- Qué hace el atacante: `POST /rest/v1/rpc/ligar_conteos_acta {p_inventario_id:<acta vieja del mismo móvil>, p_item_ids:[...]}` cuelga los conteos de la ronda en curso de un acta equivocada. El acta queda fija para siempre porque `solo_ligar` impide volver a cambiarla, y los sobrantes desaparecen de la pantalla del técnico (page.jsx:185-190 filtra `inventario_id is null`). Es la única forma que le queda a `anon` de modificar un conteo. El cálculo del acta no cambia, porque sql/65 no filtra por `inventario_id`.
- Dónde: sql/64:200-231 y 261.
- Qué lo cierra: `revoke execute on function public.ligar_conteos_acta(uuid, uuid[]) from anon, authenticated` (o borrarla). `cerrar_acta_inventario` ya hace el ligado.

### N3. `cerrar_acta_inventario` acepta cualquier columna de `inventarios`
- Solo quita `id`, `estado_revision` y `supervisor_id` (sql/65:115). Quien llama puede escribir `revisado_por`, `revisado_en`, `observaciones_revision`, `firma_supervisor_url` y `firmado_supervisor_por`, y crear un acta que parece revisada por el supervisor.
- Qué tan realista es: hoy no agrega nada, porque `anon` ya puede insertar en `inventarios` directamente y el admin de la empresa es dueño de esa empresa. Importa el día que se cierre `inventarios`.
- Qué lo cierra: una lista blanca de claves en lugar de una lista negra.

### N4. `faltantes_parciales_detalle` guarda la cantidad del libro y la app la descarga con `select('*')`
- Qué pasa: guarda `libro` y `diferencia` por ítem (sql/65:98-100). app/inventarios/page.jsx:96-100 y hoja-vida/[itemId]/page.jsx:81 leen `inventarios` con `select('*')`, así que el técnico recibe el libro de esos ítems para la ronda siguiente.
- Qué tan realista es: hace falta abrir las herramientas de desarrollador, y `items_movil` ya está abierto a `anon`.
- Qué lo cierra: pedir columnas explícitas para el rol usuario, o guardar el detalle en una tabla aparte.

### N5. Restos de M2
- Otros cierres de sesión no borran `freisdom_conteo`: perfil/page.jsx:402-405, legalizaciones-usuario/page.jsx:125, equipos-usuario/page.jsx:97, equipos-admin/page.jsx:121 y produccion-admin/page.jsx:109. Lo mitiga el control de usuario de la copia y de la cola.
- `cargar()` y `abrirDesdeCopia()` aplican `leerCola(id)` sin filtrar por usuario (inventario/page.jsx:687 y 742). Con señal, el siguiente usuario ve en pantalla las marcas pendientes del anterior (estado, observaciones, revisado_por), aunque no se envían.
- Qué tiene que pasar: acceso físico a un teléfono compartido.
- Qué lo cierra: llamar a `cerrarSesionLocal()` en todos los cierres de sesión y usar `leerCola(id, uid)` en los dos sitios.

## Higiene
- Patrón que falla abierto, `auth.uid() is not null and ...`, en las tres RPC. Al migrar a Auth hay que exigir pertenencia siempre.
- `foto_url` de los conteos lo pone el cliente, sin validar dominio.
- El caché `freisdom-v2` del service worker no se borra al cerrar sesión. Solo tiene cáscaras.
- No hay secretos en los dos commits. `package.json` no cambia.

## Pendiente de producto (no es falla de esta vuelta, y esta vuelta no lo empeora)
- Sub-usuarios como `anon`: leen todos los conteos de todas las empresas (sql/64:191), insertan conteos (N1), y leen y escriben `items_movil`, `inventarios`, `moviles` y `usuarios_legalizaciones` (incluido `password_hash`).
- Bucket `inventario-fotos` público y listable. Mejoró: 10 MB, solo imágenes, sin UPDATE y con `upsert:false`.
