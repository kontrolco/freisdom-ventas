# Vuelta 1 · Revisión contable (intento 2)
Fecha: 15 dic 2026 · Prepara: revisor contable · Firma: el fundador (contador público) · Contra: `contador-modulo.md` (P1–P14 / C1–C14) y el informe anterior `vuelta-1-contable.md`.

**Código revisado** (`/home/user/freisdom/freisdom-copia`, rama `copia/bucle-producto`, commits `f315f8e` y `3a8430c` según el encargo. **Por verificar:** se leyeron los archivos del disco; no se pudo correr git para confirmar que son esos commits):
- `app/moviles/[id]/inventario/page.jsx` (`page`)
- `lib/conteoOffline.js` (`cola`)
- `sql/64_conteo_seguro.sql` (`sql64`), `sql/65_cierre_acta_servidor.sql` (`sql65`); `sql/63` como base
- `app/moviles/[id]/page.jsx` (`detalle`), `app/moviles/[id]/grupos/page.jsx` (`grupos`), `lib/grupos.js`

## Veredicto: PASA (con 3 condiciones antes del piloto)

Los cinco puntos que bloquearon el intento 1 quedaron corregidos en el camino normal: el ciego ya no imputa la cantidad del libro, el acta separa obsoleto y sin uso, la marca C4 se limpia al reiniciar, el conteo no se puede editar ni borrar desde la app, quién contó lo pone la base, el acta se cierra en el servidor en una sola transacción con su ronda y su alcance, y el faltante parcial ya no sale como «ok». Quedan tres huecos de borde que afectan el soporte del acta (C1–C3 abajo). Son baratos y no cambian el diseño; si el fundador no los acepta como condición, el veredicto pasa a FALLA.

## Punto por punto contra el informe anterior

| # | Lo que se marcó | Resultado ahora | Evidencia | Queda |
|---|---|---|---|---|
| V2 | Ciego: «solo confirmar» imputaba la cantidad del libro | **CORREGIDO** | `page`:874–880: sin cantidad no se guarda («Escribe cuántos contaste»); 0 obliga a «Faltante». `cantidad_retornada` sale de `cantidad_contada` al enviar (`cola`:316–318), nunca de `cantidad_asignada`. Etiqueta en blanco: pide lo contado (`page`:805–811) | — |
| V3 | Libro visible fuera de la pantalla de conteo | **CORREGIDO para el rol que cuenta** | Columnas explícitas sin `cantidad_asignada` ni `cantidad_retornada` (`cola`:174–206); la copia local también las quita (`cola`:151–155). `grupos`:63–68, 258 oculta `×cantidad` al rol `usuario`. `detalle`:125–129 y 184 bloquean la marca rápida al rol `usuario` | Ver observaciones O1 (admin) y O2 (API) |
| V5 / C4 | Obsoleto y sin uso contados como «ok»; marca C4 viva al reiniciar | **CORREGIDO** | `sql65`:91–97: «ok» exige `condicion_c4 is null`; columnas `obsoletos`, `sin_uso`, `indicios_c4` (`sql64`:75–77) y línea «Indicios de deterioro (sin valorar)» en observaciones (`sql65`:112–113). Reinicio pone `condicion_c4: null` (`page`:511–514). Dañado sigue con estado propio | La lista aparte en el informe sigue siendo de la vuelta 3. Sin IndexedDB la condición se pierde si falta la columna (`page`:903–905): solo pasa sin sql/63; condición previa |
| V7 | Quién contó: texto libre, anónimo | **CORREGIDO A MEDIAS (deuda declarada)** | `sql64`:114–132: con sesión Supabase el id lo da `auth.uid()`; con subusuario se exige un usuario **activo de la empresa del móvil** y el nombre sale de la base. `check (contado_por_id is not null)` para filas nuevas (`sql64`:54–65) | Un subusuario viaja con la llave anónima: cualquiera con esa llave puede poner el id de otro subusuario activo de la empresa. Se cierra al migrar a Supabase Auth (declarado en `sql64`:27–32). Parejas: no hay segundo usuario. Aceptable para el piloto si el fundador lo acepta por escrito |
| V8 | Cuándo: hora del teléfono | **CUMPLE** | `recibido_en := now()` siempre en la base (`sql64`:110); `contado_en` del teléfono se conserva | Mostrar las dos y marcar diferencias grandes: vuelta 4 (como se acordó) |
| V9 | Conteo editable y borrable | **CORREGIDO** | `revoke all` + `grant select, insert` (`sql64`:167–168); sin políticas de update/delete; trigger que rechaza cualquier cambio salvo ligar una vez al acta (`sql64`:148–164). Fotos con `upsert:false` y sin política UPDATE (`sql64`:293; `page`:787; `cola`:260). Auditoría si existe `fn_auditar` | Lectura anónima abierta de todos los conteos (`sql64`:190–191): seguridad, no soporte |
| V10 | Acta se llevaba conteos de otra caja o de otra ronda; error ignorado | **CORREGIDO en el cierre; ver condiciones C1 y C2** | `cerrar_acta_inventario` crea el acta, calcula totales y liga solo conteos de la ronda vigente y de `p_item_ids` (más sobrantes de la ronda) en **una transacción** (`sql65`:136–143). El error se lanza (`page`:450–455). Reinicio abre ronda nueva (`sql64`:236–257; `page`:527) | C1, C2 y C3 |
| Parcial | Faltante parcial salía como «ok» | **CORREGIDO** | `sql65`:66–106: compara el último conteo de la ronda con `cantidad_asignada` en el servidor; si es menor no suma «ok», suma en `faltantes`, queda en `faltantes_parciales` y su detalle, y escribe «Faltante parcial … sin valorar». La pantalla recibe solo totales (`sql65`:145–150) | Ver O3 (doble conteo) y O4 (sobrante parcial) |
| V11 | Reconteo: vale lo que llega último | **SIN CAMBIO (aceptado para vuelta 4)** | El acta ya toma el último conteo por `contado_en` dentro de la ronda (`sql65`:79). `items_movil` sigue quedando con lo que llega último | Ver C2 |
| V12 | Sin sql/63 la marca se aplica sin registro | **SIN CAMBIO** | `cola`:299–304 | Condición previa: sql/63, 64 y 65 corridos y verificados (las consultas de `sql64`:299–308) |

## Condiciones para que el PASA se sostenga (antes del piloto)

- **C1. `ligar_conteos_acta` quedó expuesta y ya no se usa.** La app cierra con `cerrar_acta_inventario`; pero `sql64`:200–232 y 261 dejan `ligar_conteos_acta` ejecutable por `anon`, que salta el chequeo de permisos (`auth.uid()` nulo). Con el id de un acta **vieja** del mismo móvil, cualquiera puede colgarle los conteos de la ronda vigente; como el enlace es de una sola vez, el acta correcta ya no los recibe. Los totales no cambian (el cálculo de `sql65` no filtra por `inventario_id`), pero el soporte queda pegado al acta equivocada. Corrección: `revoke execute on function public.ligar_conteos_acta(uuid, uuid[]) from anon, authenticated;` o borrarla.
- **C2. Un conteo de una ronda descartada puede volver a marcar el ítem en la ronda nueva.** El enlace al acta filtra por ronda, pero al sincronizar, `cola`:312–331 aplica `cambios_item` a `items_movil` **sin mirar la ronda**. Si otro teléfono contó antes del reinicio y sincroniza después, el ítem queda `retornado` con `revisado_en` y `cantidad_retornada` viejos, y `sql65`:69–72 lo cuenta como revisado y «ok» en el acta nueva (sin conteo de esa ronda, toma `cantidad_retornada`). El bloqueo de `bloqueoPorSync` solo mira la cola del teléfono que reinicia. Corrección: en `cerrar_acta_inventario`, un ítem cuenta como revisado solo si tiene conteo de la ronda vigente (o la marca hecha por un admin, ver O1), o no aplicar `cambios_item` cuya `ronda` no sea la vigente.
- **C3. Si falla `nueva_ronda_conteo`, el reinicio sigue en silencio.** `page`:527–532 limpia los ítems y, si la función falla, no avisa: la ronda vieja sigue vigente y sus conteos se ligan al acta siguiente, y el «último conteo de la ronda» puede ser uno anterior al reinicio (`sql65`:71 prefiere el conteo a `cantidad_retornada`). Corrección: abrir la ronda primero y detener el reinicio si falla, o hacer las dos cosas en una función del servidor.

## Observaciones (no bloquean esta vuelta)

- **O1. La marca rápida del admin en «Detalle»** (`detalle`:181–197) todavía pone `cantidad_retornada = cantidad_asignada` y no deja conteo en `conteos_inventario`. Si un admin la usa durante una ronda, el ítem entra al acta como «ok» sin que nadie lo haya contado. Es un tema de separación de funciones (C8, vuelta 4): bloquearla mientras haya una ronda abierta o hacer que pase por un conteo.
- **O2. El ciego vive en la app, no en la base.** El subusuario usa la llave anónima; si la política de `items_movil` deja leer a `anon` (no se revisó en esta vuelta, **por verificar**), la cantidad del libro sale por la API. Misma deuda de migrar los subusuarios a Supabase Auth.
- **O3. Doble conteo en los totales del acta.** Un ítem «dañado» u «obsoleto» con cantidad menor al libro suma en `dañados` (u `obsoletos`) y también en `faltantes` (`sql65`:93–97). Los dos hechos son ciertos, pero `total` ya no es la suma de las columnas. Basta una nota en el acta («un ítem puede tener más de una novedad») o un campo aparte.
- **O4. Sobrante parcial.** Si lo contado es **mayor** que el libro, el ítem cuenta como «ok» sin marca (`sql65`:85–86 solo mira `contado < libro`). Contablemente es un sobrante (sin valor, P2). Anotarlo para la vuelta 3.
- **O5. El detalle del faltante parcial guarda la cantidad del libro** en el acta (`faltantes_parciales_detalle`, `sql65`:98–100). Está bien para el supervisor. En la vuelta 4 (reconteo por otra pareja), quien recuenta no debe poder abrir esa acta antes de contar.
- **O6.** Ningún faltante (total o parcial) se valora ni da de baja en esta vuelta: correcto (C2, C9). Ninguna fecha de corte se toca (C1, vuelta 4); `contado_en` queda para llevar el conteo al corte. No se mezcla depreciación fiscal con contable (C10).

## Pendientes fuera de esta vuelta (los dejó el constructor; no son falla de la vuelta 1)

- **Bajas en «Detalle» sin flujo (C9 / P9).** `detalle`:165–175: registrar un arreglo capitalizable da de baja el componente reemplazado (`dado_de_baja`, `valor_venta_baja: 0`) sin aprobación, causa, soporte ni acta, y sin revisar el error del `update`. `detalle`:245–286: baja de componente y de activo con un `prompt`, sin aprobación ni acta; el `motivo_baja` es el texto de ganancia o pérdida, no una causa. Sin base fiscal (P10). Va al flujo de baja después del piloto 1; mientras tanto, conviene limitar esas acciones a un rol con aprobación.
- **Valoración de faltantes (C2 / P2, vuelta 3).** `app/moviles/faltantes/page.jsx` sigue valorando a `valor_unitario × cantidad_asignada`: costo histórico y cantidad total. Debe ser el valor neto en libros a la fecha de corte para activos, y la diferencia (libro − contado) para el faltante parcial.

## Por verificar
- Que los archivos leídos sean los de `f315f8e` y `3a8430c` (no se pudo correr git).
- Que sql/63, 64 y 65 estén corridos en la base del piloto y que la verificación de `sql64` muestre solo SELECT e INSERT.
- Política RLS de `items_movil` para `anon` (O2).
- Ley 527 de 1999, arts. 8–9: si un registro de conteo con identidad del subusuario no autenticada sirve como soporte (V7).
- NIIF para pymes, Secciones 13, 17 y 27: se citan sin número de párrafo.

*Revisión preparada para la firma del contador público. No es asesoría tributaria ni dictamen.*
