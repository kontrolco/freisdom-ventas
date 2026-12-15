# Vuelta 1: verificación (intento 2)

Fecha: 15 dic 2026 · Verificador: `verificador-producto`
Código: repositorio `freisdom`, rama `copia/bucle-producto`, commits `f315f8e` y `3a8430c` sobre `5f1e8d0`, carpeta `freisdom-copia`. Se exportó `3a8430c` con `git archive` a una carpeta aparte; no se editó código ni se hizo commit.
Prueba de «listo»: `plan-producto.md`, Función 2 («Ciego: nunca muestra la cantidad del libro · Revisión de todas las pantallas»; «Sin señal · modo avión, 50 conteos, cerrar y abrir el navegador, reconectar: llegan 50, sin duplicados»; C4; «no está en el libro»), y la fila 1 de `bucle-producto.md`.

## Veredicto: FALLA

Se arreglaron los tres fallos del intento 1 (F1 no reabría sin señal, F2 «Sincronizado» antes de tiempo y F3 el acta mostraba el libro). Todos los criterios de la pantalla de conteo y del SQL pasan.

**Falla un criterio.** «Ciego · Revisión de todas las pantallas»: desde la pantalla de conteo, con dos toques («← Detalle» y luego «📒 Kardex»), el contador de rol `usuario` ve **la cantidad del libro de los 40 ítems** que la tienen reconocible (por ejemplo `+4332`), además del total «Unidades en obra». Es el mismo tipo de fallo que tuvo el Acta PDF en el intento 1, ahora en la pantalla de al lado.

## Cómo se probó
- **Lint:** `npm run lint` da **282 errores**, los mismos que antes de la vuelta (el intento 1 midió 282). Ninguno es nuevo.
- **Build:** `npm run build` con `NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54399` termina con código 0. Aparecen las rutas `/moviles/[id]/inventario`, `/acta`, `/grupos`, `/moviles/[id]` y `/kardex/[id]`.
- **SQL:** Postgres 16 local (clúster `/var/tmp/crm-pg`, puerto 55433), base `producto_v1` recreada desde cero. Se cargaron stubs (`empresas`, `moviles`, `items_movil`, `usuarios_legalizaciones`, `inventarios`, el trigger de sql/57 y los roles `anon`/`authenticated` con `auth.uid()`). Se corrieron **63 → 64 → 65 dos veces seguidas** desde los archivos del commit. Al terminar, el clúster quedó **apagado**.
- **E2E:** Playwright con Chrome headless y **perfil persistente**: el navegador se cierra (`ctx.close()`) y se vuelve a abrir con el mismo perfil. Se usó `next start` sobre el build. El backend es un Supabase falso nuevo (`mock2.js`):
  - Respeta `select=columnas`, así que lo que llega al navegador es lo que pide la app.
  - Ejecuta lecturas, inserciones, PATCH y las RPC `cerrar_acta_inventario` y `nueva_ronda_conteo` **como rol `anon`** sobre el Postgres con 63–65. Así se aplican de verdad los triggers, los grants y el RLS.
  - Sesión: sub-usuario de rol `usuario`.
- **Datos sembrados:** 50 muebles. Los ítems 1–40 tienen libro 4321–4360 (reconocible en pantalla y en la red) y los ítems 41–50 tienen libro 7.
- **Modo avión:** `context.setOffline(true)` y además se **apagaron los dos servidores**.

## Criterios

| # | Criterio | Resultado | Evidencia |
|---|---|---|---|
| 1 | Abre sin señal tras **UNA** visita con señal, cerrando y reabriendo el navegador | **PASA** | Perfil nuevo y una sola visita. El caché del SW quedó con la página y 16 estáticos. Se activó el modo avión, se apagaron los servidores y se cerró el navegador. Al reabrirlo sin señal, **la pantalla abre** con «📵 Sin señal: 51 pendientes» y hay 51 registros en la cola. |
| 2 | Sin señal: 50 conteos + sobrante, reconectar → llegan sin duplicados | **PASA** | En la base hay **51 filas, 51 ids distintos, 50 ítems distintos y 0 ítems con más de un conteo**. Hubo 51 POST con `ignore-duplicates`. Los 51 llevan `contado_por_id` del sub-usuario y el nombre lo puso la base. |
| 2b | Respuesta perdida (la base guarda y corta la conexión 5 veces) | PASA | 20 conteos, 25 POST y **20 filas, 0 duplicados**. |
| 2c | Dos pestañas envían la misma cola | PASA | 40 POST y **20 filas, 0 duplicados**. |
| 3 | El indicador no dice «Sincronizado» con cola pendiente | **PASA** | Con 150 ms de demora por petición, a los 1,5 s de reconectar el indicador dice «⏳ Enviando: 48 pendientes» (cola 48, base 4). Un vigía dentro de la página comparó el texto con la cola real en IndexedDB cada 50 ms: **463 muestras y 0 veces «Sincronizado» con cola > 0**. Al final la cola queda en 0 y el indicador dice «✅ Sincronizado». |
| 4 | No deja cerrar el acta con cola pendiente | **PASA** | Sin señal: se firmó y se pulsó «Firmar y cerrar acta» → «Sin señal… para esto necesitas conexión» y 0 actas. Con 47 en la cola: aviso en el modal y diálogo «Espera: faltan 47 conteos por enviar» → **0 actas**. Con la cola vacía, el acta se cierra (INV-000001) y **se ligan 51 de 51 conteos**. |
| 5 | La cantidad del libro no llega al navegador en la pantalla de conteo | **PASA** | Se revisaron **113 respuestas del backend** en toda la sesión (carga, sincronización, sobrantes y `cerrar_acta_inventario`): **0** traen `cantidad_asignada`, `"libro"` ni valores 4321–4360. `items_movil` se pide con columnas explícitas. En IndexedDB (cola y copia) no está `cantidad_asignada` ni `cantidad_retornada` ni valores 43xx. |
| 6 | Ciego en pantalla de conteo (todos los estados) | PASA | 0 apariciones de 4321–4360 en texto, valores, placeholders, title y aria-label. Se revisaron: lista con señal, ficha, modal de sobrante, revisados sin señal, modal de cierre sin y con señal, pantalla reabierta, lista sincronizada y acta cerrada. |
| 7 | Rol `usuario` no ve el libro en Acta, Grupos y Detalle | **PASA** | `/acta`, `/grupos` y `/moviles/{id}` muestran 0 cantidades y 0 respuestas de red con el libro. La marca rápida de Detalle está bloqueada para `usuario`. |
| 7b | «Revisión de todas las pantallas»: otras pantallas a las que llega el contador | **FALLA** | `/kardex/{id}`, enlazado como «📒 Kardex» en Detalle, muestra **40 cantidades del libro** («Salida … +4332») y el total «Unidades en obra 173690». También las recibe por red (`items_movil?select=*`). Se reprodujo con clics desde la pantalla de conteo. RFID y Hoja de vida no las muestran, pero **sí las reciben por red** (`select=*`). `/moviles`, `/moviles/faltantes` e `/inventarios` muestran 0. |
| 8 | Conteo obligatorio | **PASA** | «Bueno» con la cantidad vacía da «Escribe cuántos contaste.» y la cola queda en 0. Cantidad 0 con «Bueno» da «Si no hay ninguno, marca Faltante.» En la base hay 0 conteos sin cantidad fuera de faltante y 0 ítems con `cantidad_retornada` igual al libro. «Etiqueta en blanco» ya no escribe `cantidad_asignada`; esto se vio en el código y no se probó en pantalla. |
| 9 | Conteo menor que el libro = faltante parcial | **PASA** | **E2E:** la prueba calculó por su lado ok=1, dañados=10, faltantes=10 y parciales=36, obsoletos=10 y sin uso=10. El acta en la base dio **ok=1, dañados=10, faltantes=46 (10+36), faltantes_parciales=36, obsoletos=10, sin_uso=10, sin_revisar=0, estado pendiente**. **SQL:** libro 4322 contado 3 → parcial. Un reconteo posterior completo → ok (vale el último). Libro 7 contado 5 → parcial. Dañado con menos y obsoleto con menos → parcial. |
| 10 | Obsoleto y sin uso aparte (C4) | PASA | No suman en ok. Quedan en `obsoletos`, `sin_uso` e `indicios_c4`, más la línea «Indicios de deterioro (sin valorar): 2 obsoleto(s), 1 sin uso» en las observaciones. En `items_movil` quedan `retornado/obsoleto` y `retornado/sin_uso`. |
| 11 | «No está en el libro» con foto y «dañado» | PASA | El sobrante «Escritorio gris sin placa», X-9, cantidad 2, dañado, se registró sin señal con su foto. La foto se subió a `inventario-fotos/{movil}/conteos/{id}.jpg` y el conteo se ligó al acta. |
| 12 | SQL 63→64→65 idempotente | PASA | Dos pasadas sin errores. Al final quedan 4 políticas (select/insert por rol), `anon` y `authenticated` con solo INSERT y SELECT, y los triggers `validar` y `solo_ligar`. |
| 13 | Una empresa no inserta en un móvil de otra | **PASA** (con la deuda declarada) | `authenticated`, dueño de A, en un móvil de B: **rechazado por RLS**, con `empresa_id` A y también sin él. `anon` con el sub-usuario de A en un móvil de B: **rechazado** («Quien contó no es un usuario activo de esta empresa»). También se rechazan un ítem de B en un móvil de A, un usuario inactivo y la falta de `contado_por_id`. Un `empresa_id` falso se reemplaza por el del móvil. `contado_por_id` falso con `authenticated` → la base pone `auth.uid()`. |
| 14 | El conteo no se altera | PASA | `anon` y `authenticated` no tienen UPDATE ni DELETE (permission denied). Hasta el dueño de la base es rechazado por el trigger («Un conteo no se modifica»). Ligar un conteo dos veces → rechazado. `recibido_en` lo pone la base. Reenviar el mismo id → 1 fila. |
| 15 | Acta y ligado en una transacción | PASA | Un acta con `consecutivo_general='x'` falla y no queda ni acta ni conteos ligados. Solo se ligan los conteos de la ronda y del alcance: un conteo de una ronda vieja y un ítem fuera del alcance quedan sin ligar. Las claves `empresa_id`, `estado_revision` y `ok` que manda el teléfono se ignoran. La respuesta trae solo id, estado y totales, sin el libro. Dueño B sobre el móvil A → «Sin permiso». |
| — | Lint y build | PASA | Sin errores nuevos de lint (282 = 282). El build termina con código 0. |

## Fallo y cómo reproducirlo

### F4. Kardex muestra la cantidad del libro al contador (bloqueante para «todas las pantallas»)
**Dónde:**
- `app/kardex/[id]/page.jsx`, línea 50: `supabase.from('items_movil').select('*')`, sin revisar el rol.
- `lib/kardex.js`, líneas 68 y 81: `unidades: asignada`, que es `cantidad_asignada`.
- El enlace «📒 Kardex» está en `app/moviles/[id]/page.jsx`, líneas 577–582, y se muestra a todos los roles.

Pasa aunque el ítem no tenga `fecha_disponible_uso` y el móvil no tenga `fecha_salida`: un móvil `en_obra` usa `creado_en`.

**Reproducir:**
1. Entrar como sub-usuario de rol `usuario`.
2. Abrir `/moviles/{id}/inventario`.
3. Tocar «← Detalle».
4. Tocar «📒 Kardex».
5. La columna de unidades muestra `+4321…+4360` y arriba aparece «Unidades en obra».

Con Playwright: `node /tmp/claude-0/s/170401449461/scratchpad/v2/ruta.js` da «Kardex visibles 43xx: 40».

**Qué tiene que lograr el arreglo:** que el rol `usuario` no vea ni reciba la cantidad del libro en Kardex. Puede ser ocultando la pantalla y su enlace para ese rol o pidiendo columnas sin el libro. Vale lo mismo para RFID (`/moviles/[id]/rfid`, línea 39) y Hoja de vida (líneas 65–89), que no la muestran pero la reciben con `select('*')`. RFID además marca `cantidad_retornada = cantidad_asignada` en una «entrada» (línea 73), es decir, una confirmación sin conteo desde otra pantalla a la que llega el contador.

## Observaciones (no cambian el veredicto; para contable y seguridad)
- **El libro llega al contador después del cierre.** `inventarios.faltantes_parciales_detalle` guarda `libro` y `diferencia`. `/inventarios` (enlace «Ver inventarios realizados» en la pantalla de conteo) y Hoja de vida hacen `select('*')` de `inventarios`, así que el navegador del `usuario` recibe esas cantidades: se midió 1 respuesta con `"libro":4332`. No se muestra en pantalla. Importa si hay reconteo después de un acta.
- **El acta suma algunos ítems dos veces.** Un dañado o un obsoleto con cantidad menor cuenta en `dañados` (u `obsoletos`) y también en `faltantes`. En el E2E la suma da 77 sobre un total de 50. Es defendible porque son dos novedades distintas, pero el informe tiene que explicarlo (contable).
- **Deuda `anon` declarada en 64/65, probada:**
  - Con el id de un sub-usuario de B, que `anon` puede leer, se inserta un conteo en un móvil de B.
  - `anon` puede llamar `cerrar_acta_inventario` sobre un móvil de B, y crea un acta vacía.
  - `anon` puede llamar `nueva_ronda_conteo` sobre un móvil de B. Eso deja los conteos en curso de B fuera de su acta.
  - Todo esto se cierra al migrar los sub-usuarios a Supabase Auth (seguridad).
- **Volver a correr solo sql/63 después de 64** recrea las políticas `for all` y el trigger viejo. No da UPDATE ni DELETE porque los grants siguen revocados, pero deja políticas de más. Correr siempre 63→64→65.
- **`/api/evidencia/firma` falló en la prueba** («column firma_hash does not exist») porque el stub no tiene esa columna. No es de la vuelta.
- **Sin probar:** abrir sin señal con un `?item=` distinto al de la primera visita (el SW tiene un respaldo `ignoreSearch`; se vio en el código) y un dispositivo real Android/iOS.

## Archivos de la prueba (scratchpad)
- `/tmp/claude-0/s/170401449461/scratchpad/v2/mock2.js`: backend falso v2.
- `/tmp/claude-0/s/170401449461/scratchpad/v2/e2e2.js`: E2E con los escenarios `principal 50`, `perdidas 20`, `dos_pestanas 20` y `otras`.
- `/tmp/claude-0/s/170401449461/scratchpad/v2/ruta.js`: ruta Conteo → Detalle → Kardex y la fuga por `/inventarios`.
- `/tmp/claude-0/s/170401449461/scratchpad/v2/stubs.sql`, `/tmp/claude-0/s/170401449461/scratchpad/v2/seed.sql`, `/tmp/claude-0/s/170401449461/scratchpad/v2/pruebas.sql`, `/tmp/claude-0/s/170401449461/scratchpad/v2/pruebas_acta.sql`
- Resultados y capturas: `/tmp/claude-0/s/170401449461/scratchpad/v2/e2e-principal/`, `/tmp/claude-0/s/170401449461/scratchpad/v2/e2e-perdidas/`, `/tmp/claude-0/s/170401449461/scratchpad/v2/e2e-dos_pestanas/`, `/tmp/claude-0/s/170401449461/scratchpad/v2/e2e-otras/` (Kardex: `otra_kardex_M.png`)

## Para el registro de `bucle-producto.md`
| 15 dic 2026 | 1 | 2 | FALLA verificación: todo lo de la pantalla de conteo y el SQL pasa (reabre sin señal tras una visita, 51/51 sin duplicados, indicador y cierre bloqueados con cola, parcial, C4); Kardex muestra la cantidad del libro al rol usuario (Detalle → Kardex) |
