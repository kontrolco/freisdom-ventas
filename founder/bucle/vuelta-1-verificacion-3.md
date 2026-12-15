# Vuelta 1: verificación (intento 3, el último)

Fecha: 15 dic 2026 · Verificador: `verificador-producto`
Código: repositorio `freisdom`, rama `copia/bucle-producto`, commit `1b07d0d` sobre `3a8430c`, carpeta `freisdom-copia`. Se exportó `1b07d0d` con `git archive` a una carpeta aparte. No se editó código y no se hizo commit.
Prueba de «listo»: `plan-producto.md`, Función 2 («Ciego: nunca muestra la cantidad del libro · Revisión de todas las pantallas»; «Sin señal · modo avión, 50 conteos, cerrar y abrir el navegador, reconectar: llegan 50, sin duplicados»; C4; «no está en el libro»), y la fila 1 de `bucle-producto.md`.

## Veredicto: FALLA

Se arregló todo lo que falló en el intento 2: Kardex, RFID, Hoja de vida e `/inventarios` ya no muestran ni reciben la cantidad del libro con el rol `usuario`. La pantalla de conteo, la sincronización sin señal y el SQL 63→66 pasan completos.

**Falla «Ciego · Revisión de todas las pantallas» por URL directa.** Quien cuenta (rol `usuario`, misma sesión y en medio del conteo) escribe la dirección y entra, porque ninguna de estas páginas revisa el rol:
- **`/moviles/faltantes`**: muestra en pantalla la columna «Cant.» con **la cantidad del libro** de cada ítem que se marcó Faltante (4325) y, con «Incluir dañados», también la de los Dañados (4326). Además recibe por red `cantidad_asignada` de **todos** los ítems del móvil.
- **`/moviles/informe`**: muestra el «Costo NIIF» de cada ítem, que es libro × valor unitario. Son **40 filas** del tipo «Mueble AA $ 432.100.000». El valor unitario ($100.000) se ve en Hoja de vida, así que el libro sale con una división. También recibe `items_movil?select=*`, que trae `cantidad_asignada`.
- **`/activos-fijos`** (encontrada en esta revisión): no muestra la cantidad, pero recibe por red `items_movil?select=*` de toda la empresa, con el libro.

**Por qué es falla y no observación:** la prueba dice «nunca muestra la cantidad del libro · revisión de **todas** las pantallas». El menú lateral oculta estas páginas al rol `usuario`, pero eso no lo impide: la sesión es la misma, basta escribir la dirección (o tener un marcador del navegador o un enlace compartido) y la página carga sin ninguna barrera. En `/moviles/faltantes`, quien cuenta marca un ítem como Faltante y ve justo al lado el libro de ese ítem y de los dañados, en la misma jornada. Ese libro le sirve para «ajustar» el conteo de los demás ítems o el reconteo. Con la regla que fijó el contratante («si quien cuenta puede llegar ahí por URL durante el conteo, es falla»), estas páginas fallan.

**Corrección a mi informe anterior:** en el intento 2 escribí que `/moviles/faltantes` mostraba 0. Fue un error del montaje de prueba: a mi tabla falsa `moviles` le faltaba la columna `tipo_`, la consulta fallaba y la página quedaba vacía. Con la columna agregada, la fuga aparece, y ya existía en el intento 2.

## Cómo se probó
- **Lint:** `npm run lint` da **282 errores** (375 problemas), los mismos que antes de la vuelta. Ninguno es nuevo.
- **Build:** `npm run build` con `NEXT_PUBLIC_SUPABASE_URL=http://127.0.0.1:54399` termina con código 0.
- **SQL:** Postgres 16 local (`/var/tmp/crm-pg`, puerto 55433). La base `producto_v1` se borró y se recreó, y se cargaron los stubs. Se corrió **63→64→65→66 dos veces seguidas** desde los archivos del commit: código 0 las 8 veces.
  - Estado final: 4 políticas (select/insert por rol); `anon` y `authenticated` con solo INSERT y SELECT; los triggers `validar` y `solo_ligar`; `ligar_conteos_acta` sin EXECUTE para `anon` ni `authenticated`.
  - Al terminar, **el clúster quedó apagado** (`pg_ctl stop`).
- **E2E:** Playwright con Chrome headless, viewport de celular 390×844 y perfil persistente: el navegador se cierra (`ctx.close()`) y se vuelve a abrir. Se usó `next start` sobre el build.
  - Backend: el Supabase falso `mock2.js`, que ejecuta como `anon` sobre el Postgres con 63–66.
  - Sesión: sub-usuario de rol `usuario`.
  - Datos: 50 muebles. Los ítems 1–40 tienen libro 4321–4360 y los ítems 41–50 tienen libro 7.
  - Modo avión: `context.setOffline(true)` y además se apagaron los dos servidores.

## Criterios

| # | Criterio | Resultado | Evidencia |
|---|---|---|---|
| 1 | Abre sin señal tras UNA visita, con el navegador cerrado y reabierto | **PASA** | Perfil nuevo y una sola visita. El caché del SW quedó con 19 entradas (la página y 16 estáticos). Sin señal y con los servidores apagados, se cerró el navegador. Al reabrirlo **la pantalla abre** con «📵 Sin señal: 51 pendientes» y hay 51 en la cola. |
| 2 | 50 conteos + sobrante sin señal, reconectar → llegan sin duplicados | **PASA** | En la base hay **51 filas, 51 ids distintos, 50 ítems distintos y 0 ítems con dos conteos**. Hubo 51 POST, todos con `ignore-duplicates`. Los 51 llevan `contado_por_id` del sub-usuario. |
| 2b | Respuesta perdida (5 cortes) | PASA | 20 conteos, 25 POST y **20 filas, 0 duplicados**. |
| 2c | Dos pestañas envían la misma cola | PASA | 40 POST y **20 filas, 0 duplicados**. |
| 3 | El indicador no dice «Sincronizado» con cola pendiente | **PASA** | A los 1,5 s de reconectar dice «⏳ Enviando: 49 pendientes». El vigía tomó **484 muestras: 0 con «Sincronizado» y cola > 0**. Al final, la cola queda en 0 y el indicador dice «✅ Sincronizado». |
| 4 | No deja cerrar el acta con cola pendiente | **PASA** | Sin señal: «Sin señal… necesitas conexión» y 0 actas. Con 48 en la cola: «Espera: faltan 48 conteos por enviar» y 0 actas. Con la cola vacía, el acta INV-000001 se cierra y **se ligan 51 de 51**. |
| 5 | Ciego en red e IndexedDB (pantalla de conteo) | **PASA** | **114 respuestas** del backend en toda la sesión: 0 traen `cantidad_asignada`, `"libro"` ni valores 4321–4360. En IndexedDB no aparecen `cantidad_asignada`, `cantidad_retornada` ni valores 43xx. |
| 6 | Ciego en la pantalla de conteo (9 estados) | **PASA** | 0 apariciones en texto, valores, placeholders, title y aria-label. Se revisaron: lista, ficha, sobrante, revisados sin señal, cierre sin y con señal, pantalla reabierta, sincronizada y acta cerrada. |
| 7 | Kardex (lo que falló en el intento 2) | **PASA** | Ruta con clics Conteo → «← Detalle» → «📒 Kardex»: 0 visibles y 0 respuestas con el libro. Muestra «Movimientos 50 · Conteo ciego: sin cantidades ni valores» y «—» en unidades, valor y saldo. |
| 7b | RFID | **PASA** (ciego) | 0 visibles y 0 en la red (columnas explícitas). Una «ENTRADA» del rol usuario ya no copia el libro: `cantidad_retornada = null`. Ver la observación O1. |
| 7c | Hoja de vida | **PASA** | 0 visibles y 0 en la red, con un acta previa que tiene `faltantes_parciales_detalle` con `"libro":4322`. |
| 7d | `/inventarios` | **PASA** | La respuesta trae el acta con columnas explícitas, **sin** `faltantes_parciales_detalle`: 0 respuestas con el libro. |
| 7e | Detalle, `/acta`, `/grupos`, `/moviles`, `/dashboard`, `/activos`, `/moviles/importar/contable` | PASA | 0 visibles y 0 en la red. |
| 7f | **`/moviles/faltantes` por URL** | **FALLA** | Visible: «Mueble AE · MUE-AE · Cant. **4325** · faltante». Con «Incluir dañados» también aparece «Mueble AF … **4326** · dañado». Por la red llega `cantidad_asignada` de todos los ítems del móvil. |
| 7g | **`/moviles/informe` por URL** | **FALLA** | **40 filas** con costo = libro × $100.000 («Mueble AA $ 432.100.000») y el total «$ 17.369.000.000», que es 173.690 unidades × $100.000. Por la red llega `items_movil?select=*`. |
| 7h | `/activos-fijos` por URL | **FALLA** (red) | No muestra la cantidad en pantalla, pero recibe por red `items_movil?select=*` de toda la empresa, con `cantidad_asignada`. |
| 8 | Conteo obligatorio (pantalla de conteo) | **PASA** | «Bueno» con la cantidad vacía da «Escribe cuántos contaste.» y la cola queda en 0. Cantidad 0 con «Bueno» da «Si no hay ninguno, marca Faltante.» En la base hay 0 conteos sin cantidad fuera de faltante y 0 ítems con `cantidad_retornada` igual al libro. Ver la observación O1 para RFID. |
| 9 | Faltante parcial | **PASA** | **E2E:** la prueba esperaba ok=1, dañados=10 y faltantes=10+36. El acta dio **ok=1, dañados=10, faltantes=46, faltantes_parciales=36, obsoletos=10, sin_uso=10, sin_revisar=0**. **SQL:** libro 4322 contado 3 → parcial; libro 7 contado 5 → parcial; dañado u obsoleto con menos → parcial. |
| 10 | Obsoleto y sin uso aparte (C4) | PASA | Quedan en `obsoletos`, `sin_uso` e `indicios_c4`, con la línea «Indicios de deterioro (sin valorar): …». En `items_movil` quedan `retornado/obsoleto` y `retornado/sin_uso`. |
| 11 | «No está en el libro» con foto y dañado | PASA | El sobrante «Escritorio gris sin placa», X-9, cantidad 2, dañado, se registró sin señal con su foto. La foto se subió a `inventario-fotos/…/conteos/{id}.jpg`. |
| 12 | SQL 63→66 dos veces | **PASA** | 8 corridas con código 0. Pruebas: inserciones y RLS (T1–T11), cierre del acta y atomicidad, y las pruebas del constructor `pruebas_v3.sql`: `ligar_conteos_acta` rechazado a `anon` y `authenticated`, `contado_en` 2099 recortado a ahora, lista blanca (no acepta `id`, `revisado_por`, `estado_revision` ni `supervisor_id` falsos), y una marca de la ronda vieja sincronizada tarde queda sin revisar (total=3, ok=1, sin_revisar=2). `ronda_inicio` lo pone `nueva_ronda_conteo`: verificado aparte. La salida del constructor decía «inicio puesto: false» porque leía la fila en la misma sentencia. |
| 13 | Una empresa no inserta en un móvil de otra | PASA (con la deuda `anon` declarada) | Igual que en el intento 2: T3, T6 y el resto rechazados. La deuda `anon` sigue abierta (T10, cerrar acta y ronda de B). |
| 14 | El conteo no se altera | PASA | `anon` y `authenticated` no tienen UPDATE ni DELETE. El dueño de la base es rechazado por el trigger. Ligar dos veces → rechazado. |
| — | Lint y build | PASA | 282 = 282. El build termina con código 0. |

## Fallo y cómo reproducirlo

### F5. `/moviles/faltantes`, `/moviles/informe` y `/activos-fijos` entregan el libro al rol `usuario` por URL directa
**Dónde:**
- `app/moviles/faltantes/page.jsx`, línea 48: `select('…, cantidad_asignada, …')`. Las líneas 98 y 241 muestran `it.cantidad_asignada`. La página no revisa `sesion.rol`.
- `app/moviles/informe/page.jsx`, línea 41: `select('*')`. El costo por ítem sale de `comparativoNiifFiscal`. La página no revisa el rol.
- `app/activos-fijos/page.jsx`, línea 103: `select('*')`. La página no revisa el rol.
- El menú las oculta (`Sidebar.jsx`, líneas 340 y 345: `mandaEnLaOperacion` y `esAdministrador`), pero la página carga igual por URL.

**Reproducir:**
1. Entrar como sub-usuario de rol `usuario` y abrir `/moviles/{id}/inventario`.
2. Marcar un ítem como Faltante y otro como Dañado, y dejar que sincronice.
3. Escribir `/moviles/faltantes` en la barra: la columna «Cant.» muestra el libro (4325). Marcar «Incluir dañados» → aparece 4326.
4. Escribir `/moviles/informe`: el «Costo NIIF» de cada ítem es libro × valor unitario (4321 × $100.000 = $432.100.000).
5. Escribir `/activos-fijos`: no hay nada en pantalla, pero en las herramientas de red la respuesta de `items_movil` trae `cantidad_asignada`.

Con Playwright: `node /tmp/claude-0/s/170401449461/scratchpad/v4/ruta4.js`, después de preparar la base con `prep_ruta.sql` y `stubs_extra.sql`, da «faltantes | visibles 43xx: 1 4325 | respuestas con libro: 2» e «informe | respuestas con libro: 1». La salida está en `ruta4c.out` y `ruta5.out`, y las pantallas en `ruta-faltantes*.png` y `ruta-informe.png`.

**Qué tiene que lograr el arreglo:** que el rol `usuario` no pueda abrir estas páginas (redirigir o «Sin permiso» antes de consultar) o que las consultas para ese rol no pidan `cantidad_asignada` ni `*`. Conviene un guardia común por rol para todas las páginas que leen `items_movil`, no página por página: este es el tercer intento que falla por una pantalla vecina. Como en todo lo demás, el cierre de verdad es RLS por rol cuando los sub-usuarios pasen a Supabase Auth, porque hoy `anon` puede leer la tabla directamente.

## Observaciones (no cambian el veredicto)
- **O1. RFID «ENTRADA» deja ítems en «ok» sin conteo.** Ya no copia el libro, pero el rol `usuario` marca `estado_item='retornado'` sin conteo. La pantalla de conteo los pasa a «Revisados» (de 3 a 5 de 50) y `cerrar_acta_inventario` los cuenta como **ok**: en la prueba SQL dio 3 ítems, ok=3 y 0 conteos para 2 de ellos.
  - Así se salta el conteo obligatorio y el faltante parcial: un lote de 4322 con un tag leído queda en «ok».
  - El plan admite «cantidad o confirmación». Que una lectura RFID valga como confirmación debería decidirlo el contable. Sugiero que el acta solo cuente como ok lo que tiene un conteo en la ronda.
  - Reproducir: `/tmp/claude-0/s/170401449461/scratchpad/v4/rfid_acta.sql`.
- **O2. Lo mismo vale para un ítem que ya estaba `retornado` antes de la ronda y tiene `revisado_en` nulo.** Esos ítems también entran como ok sin conteo, porque la condición `de_otra_ronda` solo mira `revisado_en`. Visto en el código de sql/66 y no probado aparte.
- **O3.** `/inventarios` con el rol `usuario` sin regional muestra «0 inventarios», aunque recibe el acta. Es el filtro de alcance regional y no tiene que ver con el ciego.
- **O4.** La deuda `anon` (sql/64–66) sigue igual. Se cierra con Supabase Auth (seguridad).
- **O5. Sin probar:** abrir sin señal con un `?item=` distinto y un dispositivo real Android/iOS.

## Regla de simplicidad aplicada a la pantalla de conteo (observación)
Capturas a 390 px de ancho: `v4/ruta-Conteo.png`, `v4/e2e-principal/02-ficha-item.png` y `08-modal-cierre-con-senal.png`.

**Cumple:**
- **Ficha del ítem:** una cosa por pantalla. Arriba la cantidad, luego la foto, luego los botones grandes (Bueno, Dañado, Obsoleto, Sin uso, Faltante) y al final Cancelar.
- **Textos cortos:** los errores se entienden sin ayuda («Escribe cuántos contaste.», «Si no hay ninguno, marca Faltante.»).
- **Lista en tarjetas, no en tabla:** el avance (3 de 50, barra) y el estado de señal van arriba.
- **Cierre:** un modal con los números arriba, la firma y un solo botón.
- Se puede usar sin instrucciones: se toca un ítem, se escribe cuántos hay y se marca el estado. **No hay motivo de falla por esta regla.**

**No cumple (para la próxima vuelta):**
- **Menús y botones extra para quien cuenta:** «← Detalle», «📷 QR», «📡 NFC», el bloque «Kits de este móvil», «Ver inventarios realizados» y «🔄 Volver a hacer inventario». Este último reinicia la ronda y está al alcance de quien cuenta. «← Detalle» y la URL abren las pantallas de F5.
- **Pestañas:** Pendientes, Revisados, Dañados, Faltantes y una más que se corta a la derecha. Son 5 filtros, cuando la regla pide no mostrar pestañas extra.
- **No hay 3 pasos visibles (Contar → Revisar → Informe):** Revisar y cerrar es un modal desde «Finalizar y firmar inventario».
- **Jerga:** «móvil», «kit», «NFC», «acta», «consecutivo general», «regional», «fuera del libro».
- **La lista necesita una instrucción al pie:** «Toca cualquier ítem para marcar su estado».
- **Lista larga:** con 50 ítems la página mide más de 5.000 px y no hay buscador visible arriba. Con 300 ítems obliga a desplazarse mucho.

## Archivos de la prueba (scratchpad)
- Exportación del commit: `/tmp/claude-0/s/170401449461/scratchpad/app3/freisdom-copia`. Los `node_modules` se movieron allí desde `app2`.
- `/tmp/claude-0/s/170401449461/scratchpad/v4/e2e4.js`: E2E con `principal 50`, `perdidas 20`, `dos_pestanas 20` y `otras`. Salidas en `e2e-*.out` y `e2e-*/`.
- `/tmp/claude-0/s/170401449461/scratchpad/v4/ruta4.js`, `/tmp/claude-0/s/170401449461/scratchpad/v4/ruta5.js`: ruta del rol usuario por las pantallas vecinas y por URL. Salidas en `ruta4c.out` y `ruta5.out`; textos completos y red en `ruta-*.txt`; pantallas en `ruta-*.png`.
- `/tmp/claude-0/s/170401449461/scratchpad/v4/prep_ruta.sql`, `/tmp/claude-0/s/170401449461/scratchpad/v4/stubs_extra.sql`, `/tmp/claude-0/s/170401449461/scratchpad/v4/rfid_acta.sql`
- SQL: `/tmp/claude-0/s/170401449461/scratchpad/v4/sql_*_pass*.log` y `/tmp/claude-0/s/170401449461/scratchpad/v4/pruebas*.out`
- Lint y build: `/tmp/claude-0/s/170401449461/scratchpad/v4/lint.log` y `/tmp/claude-0/s/170401449461/scratchpad/v4/build.log`

## Para el registro de `bucle-producto.md`
| 15 dic 2026 | 1 | 3 | FALLA verificación: conteo, sin señal (51/51, 0 duplicados), indicador, parcial, C4 y SQL 63→66 pasan; Kardex, RFID, Hoja de vida e /inventarios arreglados. Por URL directa, el rol usuario ve el libro en /moviles/faltantes y /moviles/informe, y lo recibe en /activos-fijos. Tercer intento: se avisa al fundador |
