# Vuelta 2 · Revisión contable (intento 1)
Fecha: 15 dic 2026 · Prepara: revisor contable · Firma: el fundador (contador público) · Contra: `contador-modulo.md` (P1–P14 = C1–C14 de `ceo.md`), NIIF para pymes (Grupo 2, anexo 2 del Decreto 2420 de 2015) y Estatuto Tributario.

**Código revisado** (`/home/user/freisdom/freisdom-copia`, commit `dd03a9c` según el encargo. **Por verificar:** se leyeron los archivos del disco; no se corrió git ni se vio el diff):
- `app/moviles/importar/contable/page.jsx` (`page`)
- `lib/cuadreCuentas.js` (`cuadre`)
- `lib/contableMoviles.js` (`contable`)
- `sql/70_cuenta_contable_cuadre.sql` (`sql70`)
- `docs/ejemplos-cuadre/LEEME.txt` (los `.xlsx` no se abrieron)

## Veredicto: PASA CON CONDICIONES

El cuadre está bien planteado: compara costo bruto contra costo bruto por cuenta, que es como el PUC separa los activos (15xx y 1435 al costo; depreciación en 1592 y deterioro en 1599 por aparte). Deja la diferencia por cuenta, aparte del libro, y muestra los ítems sin cuenta y los incompletos. No registra asientos ni ajusta nada.

Pero hay **2 condiciones baratas que bloquean el cierre de la vuelta 2** (K1, K2). Sin ellas, el Excel que se descarga no le sirve a un revisor fiscal y puede mostrar diferencias falsas. Lo demás va a las vueltas 3 a 5.

## Condiciones para cerrar la vuelta 2 (bloquean)

| # | Qué falta | Por qué bloquea | Evidencia | Corrección mínima |
|---|---|---|---|---|
| K1 | **Fecha de corte del saldo, como dato.** El Excel solo dice la fecha en que se descargó (`page`:336). El libro se toma «hoy» de `items_movil` (`sql70`:221–231) | Un cuadre sin la fecha del balance no es papel de trabajo: el revisor no sabe contra qué corte se comparó. Si el balance es del 30 nov y el libro de hoy, la diferencia mezcla movimientos con errores (es el riesgo 1 de `contador-modulo.md`) | `page`:332–348 | Campo obligatorio «Saldos del balance a (fecha)» en el paso 2. Imprimirlo en pantalla y en el Excel, con la hora en que se leyó el libro. La conciliación de movimientos hasta el corte (C1) sigue siendo de la vuelta 5 |
| K2 | **Cuentas de valuación y signo.** Cada ítem tiene una sola cuenta (`sql70`:51–57), así que la depreciación acumulada (1592), la amortización (1597, por verificar si aplica) y el deterioro (1599) nunca tienen libro. Si el usuario agrega 1592 en «Otra cuenta» (`page`:312–319), sale una diferencia del 100 % en rojo. El saldo acepta negativos sin decir qué significan (`cuadre`:23–36) | Un usuario que escriba en 1520 el valor neto (costo − depreciación) obtiene una diferencia falsa igual a la depreciación. Uno que escriba 1592 con signo crédito ve otra falsa | `page`:572; `cuadre`:115–119 | 1) Rótulo en pantalla y en el Excel: «Cuadre a costo bruto. La depreciación acumulada (1592) y el deterioro (1599) no entran aquí; se concilian en la vuelta 3». 2) Si la cuenta empieza por 1592, 1597 o 1599, o si el saldo es negativo: avisar y no contarla en «cuentas con diferencia» |

## C1–C14 en esta vuelta

| C | Tema | Resultado | Nota |
|---|---|---|---|
| C1 | Movimientos entre el corte y el conteo | **NO APLICA (vuelta 5)**, pero ver K1 | Basta con guardar la fecha como dato ahora |
| C2 | Reglas de valor | **CUMPLE en lo que toca** | Usa el costo del libro y no valora sobrantes ni faltantes. El valor neto es de la vuelta 3 |
| C3, C5, C6 | Causa y soporte; consumido en obra; periodo anterior | **NO APLICA** | Vuelta 3. Ojo con 1435: el material en un móvil puede estar ya consumido (C5) y aparecer como diferencia |
| C7 | Leyenda | **CUMPLE A MEDIAS** | El Excel dice «No es un comprobante contable ni un dictamen…» (`page`:342). Falta en la pantalla. El informe completo es de la vuelta 4 |
| C8 | Integridad, quién y cuándo | **CUMPLE A MEDIAS** | La cuenta guarda quién y cuándo (`sql70`:55–56, 189–196). El cambio de `valor_unitario` y `costo_armado` no deja rastro del valor anterior (`page`:249–255). Ver R1 |
| C9 | Flujo de baja | **NO APLICA**, con riesgo heredado. Ver R3 | — |
| C10 | Vida útil y campos fiscales | **CUMPLE (no mezcla)** | La plantilla trae vida útil, residual e inicio de depreciación (`contable`:32–42), todos contables. No hay depreciación fiscal ni cálculo. Correcto |
| C11 | Fórmula de costo | **NO CUMPLE; no bloquea** | El cuadre a costo del libro no depende de la fórmula. Sí importa para valorar faltantes de 1435 (vuelta 3) y para las notas (C13). Pedirla en la plantilla antes de la vuelta 4 |
| C12–C14 | Exportación fiscal, notas, conservación | **NO APLICA** | Los saldos no se guardan en la base: el cuadre solo existe en el Excel descargado. Ver pendiente P-a |

## Pendientes del constructor: ¿bloquean?

| Pendiente | ¿Bloquea la vuelta 2? | Va a |
|---|---|---|
| P-a. Los saldos no se guardan en la base | **No**, si se cumple K1 (el Excel con fecha de corte y leyenda es el soporte por ahora) | **Vuelta 4**: el informe de 6 puntos necesita saldo, fecha de corte, quién lo cargó y cuándo, sin poder editarlo después (C8, C14) |
| P-b. Sin fecha de corte | **Sí, solo como dato** (K1). La conciliación hacia atrás no bloquea | K1 ahora; C1 en la **vuelta 5** |
| P-b'. Sin fórmula de costo (C11) | **No** | Plantilla antes de la **vuelta 4**; la usa la **vuelta 3** para 1435 |
| P-c. No incluye el costo de armado del móvil | **No**, pero sí produce una diferencia sistemática en la cuenta donde el cliente capitaliza el móvil (por ejemplo 1520 o 1540, según su plan). Hoy solo lo advierte la nota al pie (`page`:572), y la nota no va al Excel | **Vuelta 3**: dar cuenta al armado (hoy se rechaza: `contable`:127) o mostrarlo aparte como «costo de armado no incluido: $X», igual que «sin cuenta». Barato: poner ya la frase en el Excel |

## Riesgos contables vistos

- **R1. Libro editable sin rastro antes de cuadrar.** El paso 1 sobrescribe `valor_unitario` y `costo_armado` sin guardar el valor anterior (`page`:249–255). El mismo admin puede subir valores hasta que «cuadre». Es un ajuste sin soporte en el dato fuente. Vuelta 3: bitácora de valor anterior, valor nuevo, quién y cuándo.
- **R2. Guardado a medias.** Las cuentas se guardan juntas (todo o nada, `sql70`:150–196), pero los datos contables se escriben ítem por ítem (`page`:249–255). Si uno falla, el cuadre mezcla valores nuevos y viejos. Se avisa («Libro guardado con fallos»), así que no bloquea. Vuelta 3: una sola función de la base.
- **R3. Ítems dados de baja fuera del libro.** `sql70`:231 excluye `dado_de_baja`. La baja automática sin aprobación que ya se anotó (`hoja-vida`:186–190 y `detalle`:155–166, vuelta 1) saca ítems del cuadre que el cliente quizá aún tiene en libros. Saldría como diferencia sin explicación. Vuelta 3: listarlos aparte con su valor, como «sin cuenta».
- **R4. Cantidad vacía.** El cuadre cuenta 0 (`sql70`:223) y `costoCapitalizado` cuenta 1 (`contable`:163). El mismo ítem vale distinto en el móvil y en el cuadre. Se marca «incompleto» (bien). Unificar en la vuelta 3.
- **R5. Cuenta sin validar contra el plan del cliente.** Acepta cualquier número de 4 a 10 dígitos (`cuadre`:9). Es lo que pide `contador-modulo.md` (no asumir el PUC). Sugerencia: avisar si el ítem no queda en 14xx o 15xx.
- **Sin riesgo:** no se ven cantidades del libro desde el rol que cuenta (guardia `ROLES_ADMIN`, `page`:591–593; la función exige admin, `sql70`:95–116). No hay faltantes dados de baja ni asientos. No hay depreciación fiscal mezclada.

## ¿Es el cuadre que necesita un revisor fiscal?

En parte. **Sí**: es por cuenta, a costo bruto, y deja la diferencia aparte, junto con los ítems sin cuenta y los incompletos. **Falta**: la fecha de corte (K1), las cuentas de valuación (1592 y 1599) y el valor neto (vuelta 3), el armado (vuelta 3) y que el cuadre quede guardado y firmado en la base (vuelta 4). Con K1 y K2 sirve como **cuadre previo al conteo** (el paso del día 2–3 de `ops.md`). No sirve todavía como papel de trabajo de la nota de propiedad, planta y equipo.

## Por verificar
- Que los archivos leídos sean los de `dd03a9c`, y que los 4 Excel de ejemplo den lo que dice `LEEME.txt` (la diferencia de 150.000 en 1528 y los 5 errores). Lo prueba el verificador.
- Cuentas de valuación del PUC (Decreto 2650 de 1993): 1592 depreciación acumulada, 1597 amortización acumulada, 1599 provisiones/deterioro. Confirmar los nombres vigentes y si el cliente usa un plan propio bajo NIIF.
- En qué cuenta capitaliza el cliente el móvil armado y si el armado es componente (NIIF pymes, Sección 17; párrafo sin citar).
- Si la vuelta 3 concilia 1592 por activo o solo en total (depende de que el cliente entregue la depreciación acumulada por ítem).

*Revisión preparada para la firma del contador público. No es asesoría tributaria ni dictamen.*
