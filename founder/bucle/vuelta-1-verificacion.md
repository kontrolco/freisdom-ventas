# Vuelta 1: verificación (intento 1)

Fecha: 15 dic 2026 · Verificador: `verificador-producto`
Código: repositorio `freisdom`, rama `copia/bucle-producto`, commit `5f1e8d0` (no hay cambios en `freisdom-copia` entre `5f1e8d0` y `HEAD`).
Archivos de la vuelta: `app/moviles/[id]/inventario/page.jsx`, `lib/conteoOffline.js`, `sql/63_conteo_ciego_offline.sql`.
Prueba de «listo»: `plan-producto.md`, Función 2 (filas «Ciego», «Sin señal», C4 y «no está en el libro»), y la fila 1 de la tabla de vueltas de `bucle-producto.md`.

## Veredicto: FALLA

Dos criterios fallan:
1. **Sin señal.** Si se cierra el navegador sin señal, la pantalla no vuelve a abrir (`net::ERR_FAILED`). Además, al volver la señal el indicador dice «Sincronizado» mientras todavía faltan por enviar 49 de 51 conteos.
2. **Ciego.** Desde la pantalla de conteo, con dos toques («← Detalle» y luego «Acta PDF»), quien cuenta ve la cantidad del libro de los 50 ítems.

Lo demás pasa: los 51 conteos llegan sin duplicados cuando la página se reabre con señal, funcionan los estados C4 y el registro de lo que no está en el libro, y el SQL 63 es idempotente y valida bien.

## Cómo se probó

- **Lint:** `npm run lint` en todo el repositorio da 282 errores que ya existían antes. Sobre los dos archivos de la vuelta, `npx eslint` da 3 errores y 2 avisos. Son **los mismos** que tenía la versión anterior de `page.jsx` (commit `9218df3`): setState dentro de un efecto en la línea 86 y comillas sin escapar en la 1493. La vuelta no agrega errores nuevos.
- **Build:** se exportó el commit exacto a una carpeta aparte y se compiló con `NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54399` y una llave anónima falsa. `npm run build` termina con código 0 y la ruta `ƒ /moviles/[id]/inventario` aparece en la salida.
- **SQL 63:** se probó en un Postgres 16 local, base nueva `producto_v1`, con stubs mínimos: `empresas`, `moviles`, `items_movil` con el check de `estado_item` de sql/50, `inventarios`, los roles `anon` y `authenticated`, y `auth.uid()`. Se corrió dos veces y se probaron llaves, checks y RLS. No se tocó Supabase ni producción. El clúster quedó apagado.
- **Pantalla (E2E):** se usó Playwright 1.63 con Google Chrome headless y perfil persistente, para que «cerrar el navegador» sea cerrarlo de verdad. La pantalla corrió con `next start` sobre el build anterior. El backend fue un Supabase falso (PostgREST, Storage y Auth mínimos) que escribe `conteos_inventario` e `items_movil` en el Postgres local con sql/63 aplicado. Así la llave primaria y los checks son los reales. El ingreso fue como sub-usuario de rol `usuario`. Se sembraron 50 muebles con cantidades del libro reconocibles (4321 a 4370), para buscarlas en cada pantalla.
- **Modo avión:** `context.setOffline(true)` y además **se apagaron los dos servidores** (app y backend), para que nada pudiera llegar por la red.

## Criterios

| # | Criterio (prueba de «listo») | Resultado | Evidencia |
|---|---|---|---|
| 1 | **Ciego:** nunca muestra la cantidad del libro (revisión de todas las pantallas) | **FALLA** | La pantalla de conteo sí es ciega: la lista con señal, la ficha del ítem, el modal «no está en el libro», la lista de revisados sin señal, el modal de cierre, la pantalla reabierta y la lista sincronizada no muestran ningún número del libro (texto visible, valores, placeholders, title y aria-label). Pero la misma sesión del contador, en `/moviles/{id}/acta` (enlace «← Detalle» y luego «📄 Acta PDF»), muestra la columna «Cant.» con `cantidad_asignada`: **50 de 50 cantidades del libro visibles** (4328, 4329, 4330…). Esa pantalla no revisa el rol. |
| 2 | **Sin señal:** modo avión, 50 conteos, cerrar y abrir el navegador, reconectar: llegan 50, sin duplicados | **FALLA** | (a) Sin señal se marcan 50 ítems y 1 sobrante con foto; el indicador dice «📵 Sin señal: 51 pendientes». (b) Se cierra el navegador. (c) **Al reabrirlo sin señal, la página no carga: `page.goto: net::ERR_FAILED`.** (d) Se reconecta y se abre con señal: el indicador dice **«Sincronizado» cuando en la cola del teléfono quedan 49 registros y en la base hay 3**. (e) Esperando a que la cola se vacíe, llegan **51 de 51, con 51 ids distintos y 0 ítems con más de un conteo**. En la primera corrida se cerró el navegador 1,5 s después de ver «Sincronizado»: habían llegado 22 y quedaban 30 en el teléfono, que no se pierden pero tampoco llegan. |
| 2b | Sin duplicados cuando se pierde la respuesta del servidor | PASA | Se marcaron 20 conteos sin señal. El backend guardó los 5 primeros y cortó la conexión antes de responder. Resultado: 25 POST con `resolution=ignore-duplicates` y **20 filas en la base, 20 ids distintos y 0 duplicados**. |
| 2c | Sin duplicados con dos pestañas enviando la misma cola | PASA | Con dos pestañas abiertas al volver la señal hubo 40 POST y **20 filas, 0 duplicados**. Lo impide la llave primaria `id`. |
| 2d | Si la página se visitó **dos veces** con señal antes del modo avión | PASA | Prueba con 10 conteos y 1 sobrante: la página reabre sin señal con «📵 Sin señal: 11 pendientes», hay 11 en la cola local y llegan 11, sin duplicados. Muestra que la causa del paso (c) del criterio 2 es el service worker (ver abajo). |
| 3 | **Estados C4:** bueno, dañado, obsoleto, sin uso | PASA | Los cinco botones de la ficha (Bueno, Dañado, Obsoleto, Sin uso, Faltante) llegan a la base. En `conteos_inventario` quedan los estados `dañado,faltante,obsoleto,ok,sin_uso`. En `items_movil` quedan 10 `dañado`, 10 `faltante`, 10 `retornado/obsoleto`, 10 `retornado/sin_uso` y 10 `retornado/-`. SQL: un estado `malo` se rechaza por el check, y `condicion_c4='roto'` también. |
| 4 | **«No está en el libro»** con foto y estado «dañado» | PASA | Se registró sin señal «Escritorio gris sin placa», código X-9, cantidad 2, Dañado, con foto. Llegó con `no_en_libro=true`, `item_id` nulo y foto subida a `inventario-fotos/{movil}/conteos/{id}.jpg`. No entra a `items_movil`. SQL: un sobrante sin descripción y un conteo del libro sin `item_id` se rechazan por `conteos_inventario_libro_check`. |
| 5 | SQL 63 idempotente, con RLS por empresa | PASA, con observación | Correrlo dos veces no da errores y deja RLS = true y las 2 políticas. Un `ON CONFLICT (id) DO NOTHING` repetido deja 1 fila. El trigger hereda `empresa_id` del móvil. Con `authenticated`, la empresa A no puede insertar filas con `empresa_id` de B y solo ve las suyas. Observación para seguridad: ver la sección siguiente. |
| — | Lint y build | PASA | La vuelta no agrega errores de lint. El build termina con código 0. |

## Fallos y cómo reproducirlos

### F1. Sin señal: la pantalla no abre al reabrir el navegador (bloqueante)
**Causa:** `public/sw.js` (no es de esta vuelta, pero la vuelta depende de él).
- En `install`, `cache.addAll(['/', '/mobile', '/dashboard', '/offline'])` falla entero porque `/offline` da **404** (también `/` da 307). Por eso el caché queda vacío.
- La página de inventario solo queda guardada si se navega a ella **con el service worker ya activo**, es decir desde la segunda visita con señal. Con una sola visita, que es lo que le dice la pantalla al usuario («Ábrelo una vez con señal y después podrás contar sin conexión»), no queda guardada.
- El respaldo `caches.match('/') || new Response(...)` nunca usa el `Response`, porque `caches.match` devuelve una promesa y una promesa siempre cuenta como verdadera.
- Los `/_next/static` dependen del caché HTTP del navegador.

**Reproducir:** perfil nuevo de Chrome → abrir `/moviles/{id}/inventario` una vez con señal → modo avión → contar → cerrar el navegador → abrirlo sin señal en la misma URL → error de red, sin pantalla. Con Playwright: `node e2e.js principal 50` (ver «Archivos de la prueba»).

**Qué tiene que lograr el arreglo:** que la pantalla abra sin señal después de **una** sola visita con señal. Por ejemplo, guardar la ruta de inventario y sus chunks en la primera carga, no fallar el precache por una ruta que no existe, y servir un HTML de respaldo de verdad.

### F2. Sin señal: «Sincronizado» aparece antes de enviar la cola (bloqueante)
**Causa:** en `page.jsx`, `pendientesSync` empieza en `0` (línea 121) y el efecto `ciclo()` **primero envía toda la cola** y solo después la cuenta (líneas 145–163). Mientras se envía, la cabecera muestra «✅ Sincronizado». Por la misma razón, `bloqueoPorSync()` devuelve vacío y **deja cerrar el acta con conteos todavía en camino**. Los que lleguen después quedan con `inventario_id` nulo, por fuera del acta. Esto último se deduce del código y no se probó en pantalla.

**Reproducir:** contar 50 sin señal → reabrir con señal → leer la cabecera apenas carga. Medido: dice «Sincronizado» con 49 en la cola del teléfono y 3 filas en la base.

**Qué tiene que lograr el arreglo:** contar la cola antes de enviar y mostrar «Enviando: N pendientes» hasta que la cola esté en 0.

### F3. Ciego: el acta muestra la cantidad del libro a quien cuenta (bloqueante para «todas las pantallas»)
**Dónde:** `app/moviles/[id]/acta/page.jsx`, línea 151, `{it.cantidad_asignada || 1}`, enlazada desde `app/moviles/[id]/page.jsx` («📄 Acta PDF»), que a su vez se abre desde «← Detalle» en la pantalla de conteo. Ninguna de las dos revisa el rol.

**Reproducir:** entrar como sub-usuario de rol `usuario` → `/moviles/{id}/inventario` → «← Detalle» → «📄 Acta PDF» → la columna «Cant.» muestra las cantidades del libro. Con Playwright: `node otras.js` da 50 cantidades visibles en `/acta` y 0 en `/inventario`, en el detalle y en `/grupos`.

**Qué tiene que lograr el arreglo:** mientras el móvil tenga un conteo abierto, nadie de rol `usuario` ve la cantidad del libro en ninguna pantalla a la que pueda llegar. Lo mínimo es ocultar la columna para ese rol o quitar el enlace en el flujo del contador. La decisión es del constructor.

## Observaciones (no cambian el veredicto; las tienen que mirar contable y seguridad)

- **«Solo confirmo» copia la cantidad del libro.** Si quien cuenta deja la cantidad vacía y marca Bueno, Obsoleto o Sin uso, `items_movil.cantidad_retornada` se llena con `cantidad_asignada` (`page.jsx`, línea 785). En la base de prueba pasó con 10 de 50 ítems. En `conteos_inventario` sí queda `cantidad_contada = null`, así que se puede distinguir. El plan admite «cantidad o confirmación», pero en inventario a granel (por ejemplo 100 sillas) una confirmación queda registrada como si se hubieran contado 100. Hay que decidir si la confirmación solo vale para activos con placa (cantidad 1).
- **El teléfono sí recibe la cantidad del libro.** `items_movil` se pide con `select('*')` y se guarda completo en IndexedDB (`cache_moviles`). No aparece en pantalla, pero se ve con las herramientas del navegador. Para un conteo ciego estricto, la consulta de la pantalla de conteo debería excluir `cantidad_asignada`.
- **RLS de sql/63:**
  - La política `anon` es `using (true)`: cualquier llave anónima lee y escribe conteos de **todas** las empresas. En la prueba, `anon` vio 9 filas de 2 empresas. Está declarado en el SQL como deuda heredada de sql/47 y sql/48.
  - La política `authenticated` no revisa que el `movil_id` sea de la empresa. Un usuario de A pudo insertar un conteo con `empresa_id` de A en el **móvil de B**, y el trigger solo hereda la empresa cuando `empresa_id` viene nulo.
- **Permisos de tabla:** sql/63 no tiene `grant` para `anon` ni `authenticated`. En Supabase funciona por los privilegios por defecto del esquema `public`. En un Postgres sin esa configuración la tabla no se podría usar.
- **Pantalla «Etiqueta en blanco»:** ahí el contador escribe `cantidad_asignada`, es decir la cantidad del libro, para etiquetas reservadas. No la muestra, pero quien cuenta queda escribiendo el libro. La función existía antes de la vuelta.

## Archivos de la prueba (scratchpad; se pueden borrar al limpiar)
- Backend falso: `/tmp/claude-0/s/170401449461/scratchpad/mock/mock-supabase.js`
- E2E: `/tmp/claude-0/s/170401449461/scratchpad/mock/e2e.js` (`principal N`, `perdidas N`, `dos_pestanas N`; `SEGUNDA_VISITA=1` para la variante 2d)
- Otras pantallas: `/tmp/claude-0/s/170401449461/scratchpad/mock/otras.js`
- SQL: `/tmp/claude-0/s/170401449461/scratchpad/stubs.sql`, `/tmp/claude-0/s/170401449461/scratchpad/pruebas63.sql`, `/tmp/claude-0/s/170401449461/scratchpad/seed_e2e.sql`
- Resultados y capturas: `/tmp/claude-0/s/170401449461/scratchpad/e2e-principal-50/` (corrida de 50), `/tmp/claude-0/s/170401449461/scratchpad/e2e-principal/` (variante con dos visitas), `/tmp/claude-0/s/170401449461/scratchpad/e2e-perdidas/`, `/tmp/claude-0/s/170401449461/scratchpad/e2e-dos_pestanas/`

## Para el registro de `bucle-producto.md`
| 15 dic 2026 | 1 | 1 | FALLA verificación: no reabre sin señal (sw.js), «Sincronizado» antes de enviar, acta muestra cantidad del libro al contador |
