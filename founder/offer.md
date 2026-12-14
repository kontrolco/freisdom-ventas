> Reemplaza la versión 1 de este archivo («Control en 15 días, sin digitar», foco amplio de caja menor, gastos y vehículos). La v1 queda en el historial de git.

# La oferta de FREISDOM, versión 2: «Cuadre en 15»

6 de diciembre de 2026. Orden 5 del tablero del CEO (`ceo.md`). Método: la lente Offers (resumen propio de un marco publicado, en `../.claude/skills/founder-board/lenses.md`).

**Foco aprobado:** un módulo. Toma física y conciliación libro-físico de **inventarios y activos fijos**. Cliente: pyme mediana de Bogotá con un faltante, un hallazgo del revisor fiscal o un cierre doloroso reciente. Construcción primero.

**Fuentes:** `ceo.md` (lo aprobado), `pricing.md` v2 (precio, garantía, cupos, escalera), `ops.md` v2 (recorrido, horas, capacidad, riesgos), `competitors-v2.md`, `cfo.md` v2 y `numbers.json` (costos y reserva). Las objeciones de `panel-v2/results.md` y `customer.json` son de compradores **SIMULADOS** y de **otro foco** (caja menor, gastos, vehículos). Se usan como pista, no como prueba.

Convenciones: **SUPUESTO** = estimado, se mide en los pilotos. **Por cotizar** = no hay precio real todavía.

---

## 1. Los obstáculos del comprador (en sus palabras)

**Antes de comprar**
1. «¿Quién más lo usa? No conozco a nadie.» (confianza: la razón n.º 1 del panel simulado, 9 de 17 que no compran)
2. «No me dicen el precio hasta el final.» (panel v1: 19 de 20)
3. «Son 7,2 millones al año por algo que hoy resuelvo con Excel y el contador.» (panel: P002, P003)
4. «Mi Excel funciona más o menos. Nadie me pidió cambiarlo.» (costumbre)
5. «Ya me vendieron un software que nadie usó.» (panel: P006)
6. «No quiero cambiar de ERP ni digitar dos veces.» (Giitic va dentro de su ERP: `competitors-v2.md`)
7. «Me empujan al plan caro por el número de activos.» (panel: P003, P009)
8. «Las firmas de inventario hacen la foto y se van. Al año el faltante vuelve.» (`competitors-v2.md` §4)
9. «Tengo que justificarlo ante la junta o los socios.»

**Durante el arranque**
10. «Mi gente no tiene tiempo de cargar ni de contar.»
11. «Mi Excel está desordenado. ¿Quién lo arregla?»
12. «Mi libro ni siquiera cuadra con el balance.» (`ops.md`, riesgo 5)
13. «En la obra no hay señal.» (`ops.md`, riesgo 7)
14. «La obra no para mientras cuentan.» (`ops.md`, riesgo 4)
15. «Mis almacenistas no son de sistemas.»
16. «Van a copiar el número del libro en vez de contar.» (`ops.md`, riesgo 3)
17. «¿Y si no entregan a tiempo?»

**Después**
18. «Mi revisor fiscal no va a aceptar ese informe.» (`ops.md`, riesgo 9)
19. «El informe va a servir para culpar a un empleado.» (`ops.md`, riesgo 8)
20. «Las etiquetas se caen en obra.» (`ops.md`, riesgo 12)
21. «En tres meses nadie lo abre y yo sigo pagando.»
22. «Me amarran con permanencia.»
23. «La empresa desaparece con mis datos.»

## 2. Soluciones, puntuadas y recortadas

Valor para el comprador y costo de entregar, de 1 a 5. El costo sale de las horas de `ops.md` a 50.000 COP/h (ESTIMADO en `numbers.json`). Solo entra lo que `ops.md` dice que el equipo actual (fundador a medio tiempo, desarrollador, contador externo) puede entregar.

| # | Solución | Valor | Costo | ¿Entra? |
|---|---|:-:|:-:|---|
| 2, 7 | Precio publicado desde la primera llamada. Topes anchos (hasta 500 activos en el primer peldaño) | 5 | 1 | Sí |
| 6, 10, 11 | **Carga sin digitar:** el cliente exporta lo que ya tiene; FREISDOM limpia e importa (días 2–3, 5 h) | 5 | 2 | Sí. Núcleo |
| 12 | **Cuadre libro-balance antes de contar,** con la diferencia reportada aparte (días 2–3, 2 h) | 5 | 1 | Sí. Bono 1 |
| 15, 16 | Conteo desde el celular, sin instalar nada. Conteo ciego. Parejas | 4 | 2 | Sí. Núcleo (software «Piloto 1») |
| 13 | Conteo sin señal que sincroniza después | 4 | 3 | Sí, **solo si se prueba en una obra antes del 3 feb 2027** |
| 10, 15 | **El fundador acompaña en sitio el primer conteo** (día 5, 4 h) + capacitación de 30 min | 5 | 3 | Sí. Bono 2 |
| 14 | Fecha de corte y movimientos del periodo anotados aparte | 3 | 1 | Sí. Núcleo |
| 16 | Reconteo de diferencias por otra pareja (día 10) | 4 | 1 | Sí. Núcleo |
| 1, 3, 4, 9 | **Radiografía de inventarios y activos** de una página, gratis, con los estados financieros públicos de Supersociedades. Solo cuando un contador presentó a la empresa. Se entrega en la primera reunión (orden 18, junta 4) | 4 | 1 | Sí. Bono 4 |
| 18, 9 | **Paquete para el revisor fiscal:** invitación al día 1, 14 y 15; registro de cada conteo; reconteo; cuadre; informe de diferencias explicadas | 5 | 1 | Sí. Bono 3 |
| 19 | Informe dice «responsable asignado», con la explicación de cada uno. Actas de entrega por responsable | 4 | 1 | Sí. Núcleo |
| 17 | Fecha del día 15 escrita en el minuto 0. Control del día 7 con aviso al gerente | 5 | 1 | Sí |
| 17, 5 | Garantía del día 15 con devolución del arranque | 5 | 3 | Sí. Costo en §4 |
| 8, 21 | Mensualidad que mantiene el cuadre: traslados, asignaciones, conteo cíclico de una ubicación al mes, conciliación mensual contra el auxiliar | 5 | 2 | Sí. Núcleo (2 h al mes por cliente) |
| 22, 23 | Mes a mes, sin permanencia. Toda la base en Excel cuando quieras | 4 | 1 | Sí |
| 20 | Etiqueta resistente; reetiquetar en los conteos cíclicos | 3 | 2 | Sí, material **por cotizar** y a probar en el piloto 1 |
| 1 | Clientes de referencia | 5 | — | **No existen.** Se dice de frente. Los 3 pilotos son la cura |
| 6 | Integración con SAP B1 o Siigo | 4 | 5 | No. Año 1 es solo Excel (`ceo.md`) |
| — | Depreciación NIIF, avalúos, mantenimiento, app nativa | 3 | 5 | No. Fuera del alcance (`ops.md` §3) |
| — | Soporte con tiempo de respuesta garantizado | 4 | 3 | No se promete un número. «WhatsApp en horario hábil» hasta medirlo |
| 10 | FREISDOM cuenta por el cliente | 5 | 5 | **No.** Con 2 arranques al mes, el fundador no alcanza. Cuenta el personal del cliente |
| 3 | Bajar a 450.000 al mes | 3 | 5 | No. El CFO dice que no da (`cfo.md`) |

## 3. La oferta armada

### El núcleo
**«En 15 días sabes qué tienes, dónde está y quién lo tiene, cuadrado con tu contabilidad, sin digitar. Y cada mes lo mantenemos cuadrado.»**

Qué recibe el cliente el día 15 (`ops.md`, día 15):
1. Resumen de una página: libro contra físico por cuenta, faltantes, sobrantes, diferencia neta en pesos, exactitud del inventario.
2. Informe de diferencias en PDF y Excel, cada una con valor, tipo y explicación del responsable.
3. Listado de activos por responsable con acta para firmar.
4. Borrador de ajustes para que su contador decida.
5. Registro de cada conteo: quién, cuándo, dónde, primer y segundo conteo, fotos.
6. Toda la base en Excel.

**Alcance del peldaño «Una obra»** (`pricing.md` §2): hasta 500 activos fijos y el inventario de 1 bodega u obra en Bogotá, una fecha de corte. Etiquetas QR incluidas hasta 500 activos (costo por cotizar).

**Lo que pone el cliente** (dicho antes de firmar): exportar sus archivos (~2 h), 3 personas a la reunión de arranque (45 min), parejas para contar con su celular (500 activos ≈ 8 a 13 horas-pareja, SUPUESTO de `ops.md`), explicar diferencias (~2 h) y 2 reuniones de 1 hora. **Sin digitar no es sin esfuerzo.** Se dice así.

**No incluye:** avalúos, depreciación, asientos contables, integración con ERP, otros módulos.

### Los bonos (cada uno mata una objeción; los bonos 1 a 3 están en `ops.md`; el 4 falta agregarlo ahí)
- **Bono 1: «Tu libro, cuadrado antes de contar».** En los días 2 y 3 cuadramos tu auxiliar contra el balance de prueba, cuenta por cuenta (PUC 14 y 15). Si no cuadra, te lo decimos aparte y por escrito. Mata: «mi libro ni siquiera cuadra» y «mi Excel está desordenado». Costo: 2 h del fundador (~100.000).
- **Bono 2: «Contamos contigo el primer día».** El fundador va a tu obra o bodega más grande el día 5 y arranca el conteo con tu gente. Antes, 30 minutos de capacitación. Mata: «mi gente no es de sistemas» y «no tengo tiempo». Costo: 5 h del fundador con desplazamiento (~250.000 + transporte por cotizar).
- **Bono 3: «Listo para tu revisor fiscal».** Invitamos a tu revisor al día 1, al borrador del día 14 y a la entrega. Le dejamos el registro de cada conteo, el reconteo hecho por otra pareja, la fecha de corte y el cuadre. **No es un dictamen:** el revisor decide qué usa. Mata: «mi revisor no lo va a aceptar» y «tengo que justificarlo ante la junta». Costo: casi cero; sale del mismo registro del sistema.

- **Bono 4: «Tu radiografía antes de firmar»** (agregado el 14 dic 2026, orden 18 del CEO, propuesta de la lente de Ofertas en la junta 4). Si tu contador nos presentó, llegamos a la primera reunión con una página sobre tu empresa hecha solo con los estados financieros que reportaste a Supersociedades: cuánto pesan tu inventario y tus activos sobre el total, cómo rota el inventario, cuánto te costaría un faltante del 1 % en pesos, hasta 3 preguntas que tus cifras dejan abiertas y lo que revisaría un revisor fiscal en el cierre. Es tuya aunque no compres. Formato: `../../freisdom/comercial/radiografia-plantilla.md`.
  - **Mata:** «¿quién más lo usa?» (no lo cura, pero muestra que sabemos leer tus números antes de cobrarte), «son 7,2 millones al año» (lo pone al lado de lo que cuesta un faltante del 1 %), «mi Excel funciona» y «tengo que justificarlo ante la junta» (una página que el gerente puede mostrar).
  - **Valor para el comprador:** 4 de 5. Un diagnóstico de su propio balance, gratis y antes de decidir; a un contador externo le tomaría más de una hora armarlo.
  - **Costo de entrega:** ~20 min del fundador (~17.000 COP a 50.000 COP/h, ESTIMADO) + la consulta de datos en Croma: **costo por consulta por verificar**. Junta 4: poner un tope de gasto en consultas antes de la primera. Puntaje de costo: 1 de 5 si la consulta resulta barata.
  - **Límites (se dicen así):** solo para empresas que reportan estados financieros a Supersociedades; si no hay datos públicos, no hay radiografía. Solo con referido de un contador, no a puerta fría. No es auditoría ni opinión: son preguntas, y las cifras no se han verificado con la empresa. Usa datos de la empresa, no de personas (Ley 1581: revisar con `/auditoria-interna` antes de la primera).
  - **Volumen:** lo pone el número de reuniones (meta junta 4: 5 reuniones), no la lista de ~40 constructoras. Con 5 radiografías el costo es ~1,7 h del fundador más 5 consultas.

Fuera de los bonos, en el núcleo: tus datos en Excel siempre, mes a mes sin permanencia.

### La garantía del día 15
**Términos** (de `pricing.md` §4 y `ops.md`):
- Si al día 15 no entregamos los 6 puntos del informe, **te devolvemos el 100 % de la tarifa de arranque.**
- La primera mensualidad se cobra **solo después** de la entrega. Si la garantía se activa, no pagas nada.
- Te quedas con el Excel limpio y las etiquetas puestas.
- El reloj corre desde que llegan los archivos completos y el acceso a la bodega u obra. Si tus archivos, el acceso o el conteo llegan tarde, el día 15 se corre los mismos días, por escrito.
- No cubre que el revisor fiscal use o no el informe. Eso lo decide él.

### Urgencia y escasez (reales)
- **Capacidad real: 2 arranques al mes, uno por quincena** (`ops.md` §2). El cuello de botella es el fundador: 15,5 h por arranque y 42 h libres al mes. Los primeros pilotos toman ~30 h.
- **Calendario de quincenas para los 5 cupos fundadores:**

| Cupo | Arranque (día 0) | Entrega (día 15) |
|---|---|---|
| 1 (piloto) | 3 feb 2027 | 18 feb 2027 |
| 2 (piloto) | 17 feb 2027 | 4 mar 2027 |
| 3 (piloto) | 3 mar 2027 | 18 mar 2027 |
| 4 | 1 abr 2027 | 16 abr 2027 |
| 5 | 15 abr 2027 | 30 abr 2027 |

- Por qué no antes: 3 pilotos a ~30 h son ~90 h, y febrero y marzo dejan ~84 h libres (`ops.md`). Ya van justos.
- Los cupos se **firman** hasta el **31 de marzo de 2027** o hasta el quinto contrato. El arranque se agenda en la siguiente quincena libre.
- **Lo que ganan:** mensualidad de 600.000 congelada 12 meses. **Lo que dan:** permiso para publicar el caso (con o sin nombre) y una llamada de referencia.
- Después del cupo 5 el precio sigue igual, sin congelar. La escasez de quincenas sigue: quien firma espera la siguiente libre.
- Sin descuentos inventados, sin precio «antes», sin cuenta regresiva falsa.

### El precio (sin IVA; IVA por confirmar con el contador)
| | Precio |
|---|---:|
| Tarifa de arranque (lista) | **1.500.000**, una vez |
| Mensualidad | **600.000**, mes a mes |
| Primer mes total | 2.100.000 |

Piso del arranque si el piloto lo pide por precio: 1.000.000 (`pricing.md` §6). Nunca menos. Solo «Una obra» está aprobado. «Varias obras» y «Cierre auditado» no se venden antes de cerrar los pilotos.

### El nombre
**«Cuadre en 15»**: inventario de obra y activos fijos, contados y cuadrados con tu contabilidad en 15 días.

Dice el resultado (cuadre), el plazo (15) y el alcance. No usa el nombre de la empresa.

---

## 4. El costo de la garantía

Por cliente que activa la garantía, a precio de lista:

| Concepto | Monto | Tipo |
|---|---:|---|
| Devolución del arranque | 1.500.000 | Salida de caja. Sale de la reserva |
| Mensualidad que no se cobra (el cliente puede irse) | 600.000 | Ingreso que no entra |
| Horas trabajadas (20 h; ~30 h en un piloto × 50.000) | 1.000.000 a 1.500.000 | Ya pagadas en sueldos fijos. No sale caja extra, pero se pierden |
| Etiquetas y traslados | Por cotizar | Salida de caja |

**Contra la reserva aprobada** (`numbers.json`: 4.500.000, 3 devoluciones de 1,5 M):

| Devoluciones | A 1,0 M | A 1,5 M | ¿Alcanza la reserva de 4,5 M? |
|---:|---:|---:|---|
| 1 | 1.000.000 | 1.500.000 | Sí |
| 2 | 2.000.000 | 3.000.000 | Sí |
| 3 | 3.000.000 | **4.500.000** | Sí, justo |

> La reserva de 4,5 M cubre las 3 devoluciones a 1,5 M que aprobó la junta (`hoja-maestra.md`).

**Tasa realista de reclamo** (SUPUESTO; ningún arranque se ha hecho):
- Pilotos (primeros 5 cupos): 1 de 5 (20 %). Costo esperado: 1,5 M en caja. Cabe en la reserva.
- Escenario malo: 2 de 5. Costo: 3,0 M. Cabe en la reserva.
- Año 1 completo (19 arranques en la rampa del CFO) al 10 %: ~2 reclamos, ~2,9 M. Al 20 %: ~4 reclamos, ~5,7 M. Ahí la reserva no alcanza si no se repone con los arranques que sí se cobran.
- **Tope natural:** con 2 arranques al mes, lo máximo que se puede devolver en un mes es 3,0 M.

Qué baja la tasa de reclamo (de `ops.md`): reloj desde archivos completos, calendario de conteo firmado el día 1, control del día 7, un arranque por quincena, alcance escrito antes de firmar.

---

## 5. La ecuación de valor (1 a 10, más alto es mejor)

«Antes» es la oferta v1 aplicada al foco nuevo. «Después» es «Cuadre en 15».

| Elemento | Antes | Después | Qué lo movió |
|---|:-:|:-:|---|
| Resultado soñado | 7 | **8** | Un resultado que el comprador ya pide: faltantes y sobrantes en pesos, por responsable, cuadrado con el balance. El bono 3 lo vuelve algo para mostrarle al revisor y a la junta |
| Probabilidad percibida | 3 | **4** | Garantía con devolución, bono 1 (sabe desde el día 3 si su libro cuadra), bono 2 (el fundador en sitio), bono 3 (el revisor ve el proceso). **Sigue baja: no hay un solo cliente de referencia** |
| Tiempo hasta el resultado | 7 | **8** | Fecha del día 15 escrita en el minuto 0. Primer resultado visible al día 3 («cargamos N activos por $X») |
| Esfuerzo del comprador | 8 | **6** | **Baja a propósito, por honestidad.** En la v1 se prometía «nadie hace nada». Aquí el cliente cuenta con su gente (8 a 13 horas-pareja por 500 activos) y va a 3 reuniones. El bono 2 y la carga sin digitar evitan que baje más |
| **Total** | **25 / 40** | **26 / 40** | |

**Puntaje: 26 de 40 (6,5 de 10).** Con la fórmula (resultado × probabilidad) ÷ (tiempo × esfuerzo), invirtiendo tiempo y esfuerzo (11 − puntaje): antes 21 ÷ 12 = 1,75; después 32 ÷ 15 = **2,1**.

**Lectura:** la oferta sube poco porque se dejó de prometer lo que no se puede cumplir. El techo lo pone la **probabilidad** (4). Ningún bono la sube más. Solo la suben los casos reales de los pilotos.

### Re-puntaje con el bono 4 (14 dic 2026, orden 18)

| Elemento | v2 (6 dic) | v2 + bono 4 | Qué cambió |
|---|:-:|:-:|---|
| Resultado soñado | 8 | 8 | Sin cambio. La radiografía pone el faltante del 1 % en pesos, pero el resultado prometido es el mismo |
| Probabilidad percibida | 4 | **5** | El comprador ve, con sus propias cifras y antes de pagar, que FREISDOM sabe leer su inventario y sus activos, y llega de la mano de su contador. Sube 1 y no más: **sigue sin haber un cliente de referencia** |
| Tiempo hasta el resultado | 8 | 8 | Sin cambio en el día 15. Se recibe algo útil en la primera reunión, pero no es el cuadre |
| Esfuerzo del comprador | 6 | 6 | Sin cambio. La radiografía no le pide nada al comprador |
| **Total** | **26 / 40** | **27 / 40** | |

**Puntaje: 27 de 40 (6,75 de 10).** Con la fórmula: antes 32 ÷ 15 = 2,1; después (8 × 5) ÷ (3 × 5) = 40 ÷ 15 = **2,7**.

**Sin probar:** el +1 en probabilidad es un juicio de esta skill, no una medición. No se corrió el panel de compradores. **Re-probar en el próximo panel** (y en las 5 reuniones de enero: anotar si la radiografía abrió la conversación o si el prospecto la ignoró).

---

## 6. La re-prueba: los 3 pilotos pagados

**No se corre un panel nuevo.** El panel simulado necesita muchos sub-agentes, sus compradores son amables y además se hizo para otro foco. La re-prueba de esta oferta son **los 3 pilotos pagados** (1 feb a 31 mar 2027), con el precio mostrado **antes** de la demo.

**Cada piloto debe confirmar:**

| # | Qué se confirma | Cómo se mide | Umbral |
|---|---|---|---|
| 1 | Que paga **1.500.000** de arranque | Factura pagada antes del día 0. Si pide bajar, anotar la razón | Sí o no, con la razón en sus palabras |
| 2 | Que paga **600.000** el día 30 | Primera mensualidad cobrada | Sí o no |
| 3 | Que se cumple el **día 15** | Fecha de entrega contra fecha escrita, descontando demoras del cliente | Sin activar la garantía |
| 4 | **Horas reales de FREISDOM** por paso | Cronómetro por paso de `ops.md` §2 | ≤ 30 h. Si pasa de 30, el arranque de 1,0 M ya no cubre el costo |
| 5 | **Horas reales del cliente** y si las acepta | Horas-pareja de conteo; preguntar al gerente si le pareció mucho | Sin queja de «me tocó todo a mí» |
| 6 | Que «sin digitar» es verdad | ¿El cliente digitó algo fuera de cantidades en el celular? | Cero digitación |
| 7 | Que el **revisor fiscal** usa el informe | Preguntarle qué partes usó como evidencia | Al menos 1 de 3 revisores lo usa |
| 8 | Que el **conteo sin señal** funciona en obra | Conteos sincronizados sin pérdida | Cero conteos perdidos |
| 9 | Que las **etiquetas** aguantan | Revisar 20 etiquetas al día 30 | Menos de 10 % caídas o ilegibles |
| 10 | El **costo real** de etiquetas y traslados | Facturas | Que quepa en los ~500.000 de margen del arranque de 1,5 M |
| 11 | Qué **objeción** pesó más al decidir | Anotar cada sí y cada no con su razón (también de los prospectos que no compraron) | Ver si la confianza sigue siendo la n.º 1 |
| 12b | Que la **radiografía** (bono 4) sirve | En cada primera reunión: ¿la leyó?, ¿preguntó por alguna de las 3 preguntas?, ¿pasó a la segunda reunión? Minutos reales y costo real de la consulta | Costo por radiografía conocido; al menos la mitad de los prospectos la comenta |
| 12 | Que da el **caso y la referencia** | Permiso firmado para publicar y una llamada de referencia | Sí |

**Regla de decisión:** la de `pricing.md` §6 y la regla de salida de `ceo.md`. Sin un piloto pagado y entregado al 31 de marzo de 2027, no se radica en el Fondo Emprender y se replantea la oferta. Si 2 o más dicen no a los 600.000, el problema puede ser el mercado o el precio, no la oferta. Se dice así.

Tres pilotos no son estadística. Son una señal de seguir o parar.

---

## 7. Inconsistencias encontradas (no se corrigen aquí)

1. **Quién cuenta.** `pricing.md` §3 dice «FREISDOM cuenta los activos en sitio». `ops.md` dice que cuenta el personal del cliente, en parejas, y el fundador acompaña solo el día 5. Esta oferta sigue a `ops.md`, porque es lo que el equipo puede entregar. Corregido en `pricing.md` según `hoja-maestra.md`.
2. **Alcance del arranque.** `ops.md` habla de hasta 3 sedes, 1.500 activos y 3.000 referencias. `pricing.md` pone «Una obra» en 500 activos y 1 bodega u obra. Esta oferta usa el de `pricing.md` (es el precio aprobado). El alcance de `ops.md` se parece más a «Varias obras». Corregido en `ops.md` según `hoja-maestra.md`.
3. **Reserva de la garantía.** Subida a 4,5 M: cubre 3 devoluciones a 1,5 M (§4).
4. **Cupos y capacidad.** Los 5 cupos no caben todos antes del 31 de marzo: los cupos 4 y 5 se firman antes y arrancan el 1 y el 15 de abril (§3).

5. **Bono 4 y Ley 1581.** La radiografía usa datos públicos de la empresa; si el informe incluye nombres de representantes o socios, son datos personales. La plantilla no los pide; mantenerla así.

## Siguiente
- Verificar el costo por consulta de Croma y fijar el tope de gasto (bono 4). Re-probar la oferta con el bono 4 en el próximo panel.
- `/founder-cfo` (orden 6): reponer la reserva de 4,5 M con los arranques cobrados.
- `/founder-pricing`: corregir §3 (quién cuenta) y alinear el alcance con `ops.md`.
- `/founder-marketing` (orden 8): usar el pitch de `pitch.md` con contadores y revisores fiscales.
