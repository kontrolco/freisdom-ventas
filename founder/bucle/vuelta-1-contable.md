# Vuelta 1 · Revisión contable (intento 1)
Fecha: 15 dic 2026 · Revisor: `revisor-contable` (prepara; firma el fundador, contador público) · Contra: C1–C14 (`ceo.md` líneas 118–131; detalle en `contador-modulo.md`, P1–P14).

**Código revisado** (repositorio `/home/user/freisdom`, carpeta `freisdom-copia`; rama `copia/bucle-producto`, commit `5f1e8d0` según el encargo. **Por verificar:** esta revisión leyó los archivos del disco y no pudo confirmar con git que corresponden a ese commit):
- `app/moviles/[id]/inventario/page.jsx` (abreviado `page`)
- `lib/conteoOffline.js` (abreviado `cola`)
- `sql/63_conteo_ciego_offline.sql` (abreviado `sql63`)
- Para contexto, sin cambios en esta vuelta: `lib/grupos.js`, `app/moviles/[id]/page.jsx` (abreviado `detalle`), `app/moviles/[id]/grupos/page.jsx`, `app/moviles/faltantes/page.jsx`.

## Veredicto: FALLA

La base está bien: hay registro propio por conteo (`conteos_inventario`), un id generado en el teléfono que evita duplicados, el sobrante queda fuera del libro y sin valor, y existen los cinco estados. Falla por tres razones que afectan el soporte contable del conteo:
1. **El ciego se rompe al «solo confirmar».** Si quien cuenta deja la cantidad vacía, el sistema guarda la cantidad del libro como si se hubiera contado. Un faltante parcial puede salir como «bueno».
2. **C4 a medias.** «Obsoleto» y «sin uso» se guardan, pero el acta firmada los cuenta como «ok» y no los menciona. Además, la marca no se borra al reiniciar, así que un indicio de deterioro viejo pasa a la ronda siguiente.
3. **El registro de quién contó y cuándo no sirve todavía como soporte.** Quién contó es un texto libre, la hora es la del teléfono, el rol anónimo puede editar y borrar los conteos, y al cerrar el acta se le cuelgan también conteos de otra ronda o de otra caja.

## Puntos de la vuelta (prueba de «listo» y C4)

| # | Punto | Resultado | Evidencia | Qué corregir |
|---|---|---|---|---|
| V1 | La pantalla de conteo no muestra la cantidad del libro | **CUMPLE** | `page`:1052, 1057–1066, 1483–1484. La cantidad del libro (`cantidad_asignada`) no se pinta en la ficha ni en la lista | — |
| V2 | El ciego se sostiene en los datos (sin imputar la cantidad del libro) | **NO CUMPLE** | `page`:785: `cambios.cantidad_retornada = cant !== null ? cant : (item?.cantidad_asignada \|\| 1)`. El campo vacío dice «solo confirmo que está» (`page`:1064). En `conteos_inventario` queda `cantidad_contada = null` (`page`:807, correcto), pero en `items_movil` queda la cantidad del libro como si se hubiera contado. Contar 3 de 5 y marcar «Bueno» deja el ítem como `retornado`, y el acta lo suma en «ok» (`lib/grupos.js`:140, 165–166): **el faltante parcial no aparece en el acta** | No imputar: si no hay cantidad, `cantidad_retornada` queda nula y el acta dice «confirmado sin cantidad». Mejor aún, pedir siempre la cantidad (sin revelar si el libro dice más de 1). Si la cantidad contada es menor que la del libro, contarlo como novedad en el servidor (trigger), no en la pantalla, para no revelar el libro |
| V3 | Ciego en el resto de pantallas que ve quien cuenta | **NO CUMPLE (fuera del archivo cambiado)** | `page`:1271 enlaza a «Detalle», que marca `retornado` con la cantidad del libro y sin pasar por `conteos_inventario` (`detalle`:173–186). `grupos/page.jsx`:251 muestra `×cantidad_asignada`. La consulta trae `select('*')` y la copia local guarda la cantidad del libro en IndexedDB (`page`:621, 638–641): se ve con herramientas del navegador | Para el rol que cuenta, que la consulta no traiga `cantidad_asignada` (vista o columnas explícitas) y que no lo guarde la copia local. Durante una ronda abierta, quitar o bloquear la marca rápida de «Detalle» y la cantidad en «Grupos» |
| V4 | Sin señal: 50 conteos llegan una sola vez | **CUMPLE (en el código; no probado en un dispositivo)** | Id del teléfono (`cola`:33–45), PK `sql63`:29 y `upsert … ignoreDuplicates` (`cola`:188–190). La cola se guarda en disco antes de confirmar (`cola`:69–79). La foto va por una ruta fija según el id (`cola`:161) | Lo prueba el verificador. Ver el riesgo T5 sobre el orden entre dispositivos |
| V5 | Estados C4: bueno, dañado, obsoleto, sin uso, faltante | **CUMPLE A MEDIAS** | Los cinco existen (`cola`:25–31; check `sql63`:35–36), y `conteos_inventario.estado` conserva el estado original. Pero: (a) obsoleto y sin uso pasan a `estado_item='retornado'` (`cola`:28–29) y el acta los suma en `ok` (`page`:344–367; `lib/grupos.js`:140). La tabla `inventarios` no tiene un campo para indicios, así que **el acta firmada no dice que hay ítems obsoletos o sin uso**. (b) `reiniciarInventario` no limpia `condicion_c4` (`page`:446–449): la marca de la ronda anterior sigue viva y se muestra (`page`:1485–1489) en ítems que aún no se han revisado. (c) Sin IndexedDB, si falla la columna, la condición se pierde sin aviso y sin registro de conteo (`page`:790–792). (d) «Dañado» no lleva `condicion_c4`. Se acepta porque su estado propio ya lo separa del faltante, pero el informe (vuelta 3) debe listar dañado, obsoleto y sin uso juntos como indicios | (a) Agregar al acta `obsoletos` y `sin_uso` (o `indicios`) y una línea «Indicios de deterioro: N, sin valorar». (b) Poner `condicion_c4: null` en `limpio`. (c) En ese camino, guardar la condición en las observaciones o bloquear el guardado. Sigue siendo marca, no flujo (`plan-producto.md`:142) |
| V6 | «No está en el libro» (sobrante) con foto y estado | **CUMPLE** | `page`:833–869, 1566–1660; `sql63`:46–49 (no hay sobrante sin descripción); no entra a `items_movil` (`sql63`:9–11). No se puede registrar un sobrante como «faltante» (`page`:1611) | — |
| V7 | Quién contó | **NO CUMPLE** | `contado_por` es el **nombre** de la sesión como texto (`page`:812, 854; `sql63`:41) y puede quedar nulo. Sin señal sale de la copia local (`page`:602). El rol `anon` escribe cualquier valor (`sql63`:84–85) | Guardar el id del usuario autenticado, puesto por la base (`auth.uid()` o la sesión del subusuario), y el nombre solo como dato visible. `not null`. Para parejas: guardar los dos usuarios |
| V8 | Cuándo se contó | **CUMPLE A MEDIAS** | `contado_en` es la hora del teléfono (`page`:771; `sql63`:42). `recibido_en` es la hora del servidor (`sql63`:43): bien, quedan las dos | Mostrar las dos en el registro. Marcar cuando la diferencia pase de un umbral (p. ej. 24 h o una hora futura) |
| V9 | El registro del conteo no se puede alterar | **NO CUMPLE** | La política `anon` es `for all … using (true) with check (true)` (`sql63`:84–85): cualquiera con la llave pública puede hacer `update` o `delete` en los conteos de cualquier empresa. `authenticated` también tiene `for all` (`sql63`:79–82). Las fotos son públicas y la de ítem usa `upsert: true` (`page`:688), así que se pueden reemplazar | Solo `insert` y `select` para la app. `update` únicamente para poner `inventario_id`, con una función del servidor. Nada de `delete`. (Lo de RLS es tema de seguridad; aquí importa porque un registro editable no sirve como soporte: Ley 527 de 1999, arts. 8–9, **por verificar**) |
| V10 | Conteos ligados al acta correcta | **NO CUMPLE** | `page`:394–397 cuelga del acta **todos** los conteos abiertos del móvil, también los de otra caja o kit (el acta cubre solo `alcance`, `page`:335–341) y los de una ronda que se reinició sin acta (`page`:431–455). El error del `update` se ignora (`page`:393–399; Supabase devuelve el error, no lo lanza) | Ligar solo los conteos del `alcance` y de la ronda, desde el servidor y en la misma transacción que el acta. Al reiniciar sin acta, marcar esos conteos como «descartados» (no borrarlos). Si el enlace falla, avisar |
| V11 | Reconteo: queda la historia y vale el último | **CUMPLE A MEDIAS** | Cada marca deja su propia fila en `conteos_inventario`: la historia queda. Pero `items_movil` queda con lo que **llegó de último a la base**, no con lo **contado de último**: un teléfono sin señal que sincroniza tarde pisa un reconteo posterior (`cola`:205–207) | Actualizar `items_movil` solo si `contado_en` es más reciente que `revisado_en`, o calcular el estado vigente desde `conteos_inventario`. La regla formal de reconteo es de la vuelta 4 |
| V12 | Si no se ha corrido sql/63 | **Riesgo** | Si falta la tabla, la marca sobre el ítem del libro igual se aplica y **se borra de la cola sin dejar registro** (`cola`:192–197, 222). El conteo queda sin historia | Condición previa al piloto: sql/63 corrido. Mejor: no sacar el conteo de la cola si no quedó en `conteos_inventario` |

## C1–C14

| C | Tema | Resultado en esta vuelta | Evidencia | Qué corregir / cuándo |
|---|---|---|---|---|
| C1 | Movimientos entre el corte y el conteo | **NO APLICA a esta vuelta** (sigue abierto: vuelta 4) | No hay fecha de corte ni movimientos. Sí queda `contado_en`, que servirá para llevar el conteo hacia atrás hasta el corte | Vuelta 4. Al hacerla, usar `contado_en` (y no `recibido_en`) para ubicar cada conteo frente al corte |
| C2 | Reglas de valor; sobrante sin valor | **CUMPLE en lo que toca** | `conteos_inventario` no tiene costo ni valor (`sql63`:28–50); el sobrante no entra al libro (`page`:831–832). **Riesgo:** «asignar etiqueta en blanco» crea un ítem del libro con la cantidad que escribe quien cuenta, en plena ronda (`page`:703–724). Fuera de la vuelta: `faltantes/page.jsx`:83, 100 valora el faltante a `valor_unitario × cantidad_asignada` (costo histórico y cantidad total, no el neto ni la diferencia) | Durante una ronda, que la etiqueta en blanco se registre como sobrante (`no_en_libro`) y no como un ítem del libro. Lo de faltantes va a la vuelta 3 (C2) |
| C3 | Causa, «última vez visto» y soporte | **NO APLICA a esta vuelta** (vuelta 3) | Solo hay observaciones libres y una foto (`page`:1070–1078, 1088–1125). Un «faltante» no pide causa | Vuelta 3. Sugerencia barata: al marcar «faltante», ofrecer un campo opcional «última vez visto» |
| C4 | Indicio de deterioro en el conteo, listado aparte | **CUMPLE A MEDIAS** | Ver V5 | Ver V5 (antes de cerrar la vuelta 1). La lista aparte en el informe es de la vuelta 3 |
| C5 | «Consumido o cargado a obra» | **NO APLICA** | Muebles y herramienta de móviles, no material de obra | Vuelta 3 |
| C6 | Posible error de un periodo anterior | **NO APLICA** | — | Vuelta 3 (depende de C3) |
| C7 | Leyenda | **NO APLICA** | No hay informe en esta vuelta | Vuelta 3 |
| C8 | Conteo bloqueado al cerrar; quién, cuándo, versión, huella | **NO APLICA a esta vuelta**, pero hay **regresión de riesgo** | El cierre de ubicación es de la vuelta 4. La tabla nueva nace editable y borrable (V9). El acta ya se sella en el servidor (`page`:389–390, fuera de esta vuelta) | V9 se corrige ahora: si la tabla nace abierta, la vuelta 4 hereda datos que no se pueden probar |
| C9 | Flujo de baja | **NO APLICA** (después del piloto). **Riesgo visto** | Marcar «faltante» no da de baja: el ítem sigue en `items_movil` y el acta con novedades sube al supervisor (`page`:412–418). Fuera de la vuelta: `detalle`:155–166 da de baja un activo (`estado_niif='dado_de_baja'`, `valor_venta_baja: 0`) al registrar un arreglo, **sin aprobación, sin acta y sin soporte** | Avisar al fundador; va a C9 |
| C10 | Vida útil y campos fiscales | **NO APLICA** | Esta vuelta no toca depreciación. No se mezcla la fiscal con la contable | — |
| C11 | Fórmula de costo | **NO APLICA** | — | Función 1 |
| C12 | Exportación fiscal | **NO APLICA** | — | Después del piloto |
| C13 | Resumen para las notas | **NO APLICA** | — | Después del piloto |
| C14 | Conservación y entrega | **NO APLICA a esta vuelta** | Las fotos y los conteos que quedan en el teléfono sin enviar no forman parte de la entrega. Las fotos están en un bucket público (`cola`:165; `page`:690) | Al definir C14, incluir los conteos y las fotos. El bucket público es tema de seguridad |

## Riesgos contables (lo que pidió el encargo)
- **Ajustes sin soporte:** esta vuelta no genera ajustes. Pero si se toma V2 como un conteo, se aprobaría una cantidad física que nadie contó.
- **Faltantes dados de baja sin aprobación:** no en esta pantalla (V9/C9 bien). **Sí** en `detalle`:155–166 (baja automática por arreglo), que está fuera de la vuelta.
- **Cantidades del libro visibles:** no en la pantalla de conteo. Sí en «Grupos», en «Detalle» por la vía de la marca rápida, y en la copia local (V3).
- **Fecha de corte:** no existe todavía (C1, vuelta 4). Queda `contado_en`, que es la hora del teléfono (V8).
- **Depreciación fiscal mezclada con la contable:** no aplica a esta vuelta.

## Para pasar (intento 2), mínimo
1. V2: no imputar la cantidad del libro y no contar como «ok» un conteo menor al libro.
2. V5: indicios en el acta y `condicion_c4: null` al reiniciar.
3. V7 y V9: id del usuario puesto por la base, y conteos solo de inserción (sin `update`/`delete` para la app).
4. V10: ligar al acta solo los conteos de su alcance y de su ronda.
5. V3: no traer `cantidad_asignada` al teléfono de quien cuenta.

V8, V11 y V12 pueden quedar anotados para la vuelta 4 si el fundador lo acepta por escrito.

## Por verificar
- Que los archivos leídos correspondan al commit `5f1e8d0` (no se pudo correr git).
- Ley 527 de 1999, arts. 8–9 (integridad), aplicada a registros de conteo en una base editable: requisitos exactos.
- NIIF para pymes, Sección 27: se cita sin número de párrafo.

*Revisión preparada para la firma del contador público. No es asesoría tributaria ni dictamen.*
