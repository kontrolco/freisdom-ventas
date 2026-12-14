# Presupuesto 2027 de FREISDOM (versión 3), para la junta 5

14 de diciembre de 2026. Lo arma el CFO (`/founder-cfo`); la presentación sigue las políticas NIIF de `/contador` (`contador.md`). Pesos colombianos, **sin IVA**. Es un **flujo de caja mensual** de enero a diciembre de 2027.

**Ningún cliente externo ha pagado.** Los clientes de los tres escenarios son SUPUESTOS. Las fechas del Fondo Emprender también. No es asesoría financiera, tributaria ni legal: el contador externo debe revisar IVA, ICA, retenciones, renta y nómina antes de mover plata.

## 1. Lo que la junta debe saber (en 8 líneas)

1. **Antes del fondo no hay sueldos** (decisión del accionista del 7 dic, `hoja-maestra.md`). De enero a junio solo salen gastos indispensables: **0,92 M al mes fijos** (herramientas y canal), más los costos de cada arranque, 3,1 M de abogado, marca y dominio en enero y 1,5 M de la SAS en abril.
2. **La caja toca fondo en mayo** (conservador y base) o en enero (optimista), antes de que llegue el fondo.
3. **Capital propio necesario:** **11,7 M** en la base (14,1 M conservador; 8,6 M optimista). Incluye mantener siempre la reserva de garantía de 4,5 M.
4. **Fondo Emprender:** 42 SMMLV ≈ **73,5 M**, SUPUESTO en **julio de 2027**. Paga el sueldo del fundador, el desarrollador, el contador y el portátil.
5. **Punto de equilibrio:** **29 clientes** pagando con el desarrollador a 4 M; **24** cuando baja a 2 M. Ningún escenario lo alcanza en 2027 (base: 10 clientes en diciembre; optimista: 19).
6. **Caja a diciembre:** 18,8 M (conservador), **34,8 M (base)**, 53,5 M (optimista). En la base alcanza para **unos 5 meses de 2028** sin tocar la reserva, si no crecen los clientes.
7. **El riesgo más grande no está en las cifras:** el desarrollador no tiene pago antes del fondo. Si cobra 4 M desde enero, el capital propio sube en **24 M** (a ~35,7 M en la base).
8. **Esta versión no ahorra plata:** corre los sueldos al segundo semestre. Los 12 meses que financia el fondo van de julio de 2027 a junio de 2028.

## 2. Los tres escenarios

| | Conservador | Base | Optimista |
|---|---|---|---|
| Pilotos pagados (feb–mar) | 2; 1 activa la garantía | 3; 1 activa la garantía | 3; ninguno la activa |
| Arranques después de los pilotos | 1 cada dos meses desde mayo (4) | 1 al mes desde abril (9) | 2 al mes desde abril (18) |
| Bajas | El piloto 1 se va después de agosto | Ninguna | Ninguna |
| Tarifa de arranque | 1.000.000 | 1.000.000 | 1.500.000 |
| Arranques en el año | 6 | 12 | 21 |
| Clientes pagando en diciembre | 4 | **10** | 19 |
| Ingresos del año | 18,2 M | **44,0 M** | 92,1 M |
| Salidas del año (costos + gastos + impuestos) | 87,0 M | **94,4 M** | 120,7 M |
| Caja más baja sin aporte (mes) | −9,6 M (mayo) | **−7,2 M (mayo)** | −4,1 M (enero) |
| Capital propio en enero (déficit + reserva 4,5 M) | 14,1 M | **11,7 M** | 8,6 M |
| Caja al 31 dic 2027 | 18,8 M | **34,8 M** | 53,5 M |
| Gasto neto de diciembre (lo que se quema al mes) | 8,9 M | **5,6 M** | 4,0 M |
| Meses de 2028 que alcanza la caja (sin tocar la reserva) | ~1,6 | **~5,4** | ~12 |

Por qué así:
- **Base = lo que se compromete ante el fondo:** unos 10 clientes al mes 12 (`aval-fondo.md`, condición 8). Usa el arranque de 1,0 M porque el CEO ordenó presupuestar con 1,0 M (`ceo.md`). 2 de 3 pilotos renuevan: es la línea de éxito de `launch.md`. La garantía activada en 1 de cada 3 pilotos está cerca del 20 % esperado en `offer.md` §4.
- **Optimista = el calendario de cupos** (`offer.md`: pilotos del 3 feb, 17 feb y 3 mar; cupos 4 y 5 el 1 y el 15 de abril) y después la capacidad máxima de 2 arranques al mes (`ops.md` §2). Llega a 19 clientes en diciembre, la misma rampa de `cfo.md` v2. Arranque a 1,5 M (lista, `pricing.md`).
- **Conservador = la regla de salida apenas cumplida:** un piloto pagado y entregado (`aval-fondo.md`). SUPUESTO.

## 3. Cómo se arma cada línea

- **Mensualidad:** 600.000 desde el mes siguiente al arranque (la primera se cobra después del día 15; el día 30 cae el mes siguiente, `launch.md`).
- **Arranque:** se cobra el día 0. Si se activa la garantía, se devuelve el 100 % ese mismo mes (el día 15) y el cliente no paga mensualidad (`offer.md`).
- **Costos directos:** nube por cliente 40.000 al mes y recaudo y factura electrónica 3 % (`numbers.json`, ESTIMADOS); etiquetas QR y traslados 500.000 por arranque (`pricing.md`: lo que deja libre el arranque de 1,5 M; **sin cotizar**); analista contratista desde que hay 10 clientes activos (`ops.md` §2): 1.000.000 por arranque (20 h × 50.000) y 100.000 por cliente al mes de soporte (2 h × 50.000, `numbers.json`). Antes de 10 clientes, la carga y el soporte los hacen el fundador y el desarrollador dentro de su pago (`ops.md`).
- **Comisión de referidos:** 10 % de la mensualidad por 12 meses = 60.000 al mes por cliente referido (`marketing.md`, `legal/terminos-referidos.md`). Se paga el mes siguiente al pago del cliente. **Los 3 pilotos no pagan comisión** (`marketing.md`). SUPUESTO conservador: todos los demás clientes llegan por un contador que cobra.
- **Nómina** (solo desde el desembolso del fondo): fundador 4.980.600 (tesis 9.2: 3,6 M de salario con factor prestacional del 38,35 %; **supuesto**, como pidió la junta); desarrollador 4.000.000 (tesis 9.2; los meses 1 a 6 del proyecto financiado); contador externo 800.000 (tesis 9.2). Antes del fondo: 0 (`hoja-maestra.md`). El fundador es contador público y lleva él la contabilidad hasta entonces.
- **Herramientas** (todo el año): Vercel 80.000, Supabase 200.000, Anthropic API 40.000, Croma 100.000 al mes; dominio 120.000 en enero. Ver la tabla de supuestos.
- **Legal:** abogado 1,5 M y marca en la SIC 1,5 M en enero; constitución de la SAS 1,5 M en abril (tesis 8.5).
- **Equipo:** portátil 3,5 M al llegar el fondo (tesis 8.5).
- **Mercadeo:** canal (visitas a contadores y revisores) 500.000 al mes; webinars de 300.000 en feb, may, ago y nov; casos de éxito 1,5 M en mayo (tesis 10.1). Pauta: 0 (`aval-fondo.md`). La radiografía (bono 4) cuesta tiempo del fundador y la consulta de Croma, que está dentro del tope de Croma.
- **Impuestos:**
  - **Renta: 0 en 2027.** Todos los escenarios pierden plata en 2027 y la renta de 2027 se declara y paga en 2028 (`contador.md`: impuesto 0 en los años 1 y 2). Anticipo: por verificar.
  - **ICA Bogotá:** 1 % de lo facturado (SUPUESTO; la tarifa según la actividad CIIU, por verificar con el contador). Se pone como salida del mismo mes.
  - **Retención en la fuente que le practican a FREISDOM:** 4 % de lo facturado (SUPUESTO: servicios, cliente constructora agente retenedor; podría ser 11 % si se trata como honorarios o 3,5 % como software). No es gasto: es un anticipo de renta que se recupera en 2028. **Para la caja de 2027 es plata que no entra.**
  - **GMF (4 × 1.000):** 0,4 % de todas las salidas de la cuenta.
  - **IVA: fuera del presupuesto.** Los precios son sin IVA; si FREISDOM es responsable, el IVA se cobra y se paga a la DIAN. Por confirmar con el contador (`pricing.md`).
  - Las retenciones que FREISDOM practica al desarrollador, al contador y a los referidores no cambian la caja: se descuentan del pago y se giran a la DIAN.

## 4. Presupuesto mensual (millones de COP)

Ingresos = mensualidades + arranques − devoluciones. Salidas = costos directos + comisiones + gastos + impuestos. Caja fin = caja del mes anterior + ingresos − salidas + fondo; incluye el aporte de capital propio de enero. Los mismos totales están en `presupuesto.json`.

### Escenario conservador

| Mes | Arranques | Clientes que pagan | Mensualidades | Arranques ($) | Devoluciones | **Ingresos** | Costos directos | Comisiones | Nómina | Herramientas | Legal (abogado, SIC, SAS) | Equipo | Mercadeo | Impuestos | **Salidas** | Fondo | **Caja fin** |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ene | 0 | 0 | 0,0 | 0,0 | 0,0 | **0,0** | 0,0 | 0,0 | 0,0 | 0,5 | 3,0 | 0,0 | 0,5 | 0,0 | **4,1** | 0,0 | **10,0** |
| feb | 1 | 0 | 0,0 | 1,0 | 0,0 | **1,0** | 0,5 | 0,0 | 0,0 | 0,4 | 0,0 | 0,0 | 0,8 | 0,1 | **1,8** | 0,0 | **9,2** |
| mar | 1 | 1 | 0,6 | 1,0 | -1,0 | **0,6** | 0,6 | 0,0 | 0,0 | 0,4 | 0,0 | 0,0 | 0,5 | 0,1 | **1,6** | 0,0 | **8,2** |
| abr | 0 | 1 | 0,6 | 0,0 | 0,0 | **0,6** | 0,1 | 0,0 | 0,0 | 0,4 | 1,5 | 0,0 | 0,5 | 0,0 | **2,5** | 0,0 | **6,3** |
| may | 1 | 1 | 0,6 | 1,0 | 0,0 | **1,6** | 0,6 | 0,0 | 0,0 | 0,4 | 0,0 | 0,0 | 2,3 | 0,1 | **3,4** | 0,0 | **4,5** |
| jun | 0 | 2 | 1,2 | 0,0 | 0,0 | **1,2** | 0,1 | 0,0 | 0,0 | 0,4 | 0,0 | 0,0 | 0,5 | 0,1 | **1,1** | 0,0 | **4,6** |
| jul | 1 | 2 | 1,2 | 1,0 | 0,0 | **2,2** | 0,6 | 0,1 | 9,8 | 0,4 | 0,0 | 3,5 | 0,5 | 0,2 | **15,1** | 73,5 | **65,3** |
| ago | 0 | 3 | 1,8 | 0,0 | 0,0 | **1,8** | 0,2 | 0,1 | 9,8 | 0,4 | 0,0 | 0,0 | 0,8 | 0,1 | **11,4** | 0,0 | **55,7** |
| sep | 1 | 2 | 1,2 | 1,0 | 0,0 | **2,2** | 0,6 | 0,1 | 9,8 | 0,4 | 0,0 | 0,0 | 0,5 | 0,2 | **11,6** | 0,0 | **46,3** |
| oct | 0 | 3 | 1,8 | 0,0 | 0,0 | **1,8** | 0,2 | 0,1 | 9,8 | 0,4 | 0,0 | 0,0 | 0,5 | 0,1 | **11,1** | 0,0 | **36,9** |
| nov | 1 | 3 | 1,8 | 1,0 | 0,0 | **2,8** | 0,7 | 0,2 | 9,8 | 0,4 | 0,0 | 0,0 | 0,8 | 0,2 | **12,1** | 0,0 | **27,7** |
| dic | 0 | 4 | 2,4 | 0,0 | 0,0 | **2,4** | 0,2 | 0,2 | 9,8 | 0,4 | 0,0 | 0,0 | 0,5 | 0,2 | **11,3** | 0,0 | **18,8** |
| **Total** | 6 | — | 13,2 | 6,0 | -1,0 | **18,2** | 4,5 | 0,7 | 58,7 | 5,2 | 4,5 | 3,5 | 8,7 | 1,3 | **87,0** | 73,5 | **18,8** |

Caja inicial: 0. Aporte de capital propio en enero: **14,1 M**. Impuestos del año: ICA 0,2 · retención 0,8 · GMF 0,4 · renta 0.

### Escenario base

| Mes | Arranques | Clientes que pagan | Mensualidades | Arranques ($) | Devoluciones | **Ingresos** | Costos directos | Comisiones | Nómina | Herramientas | Legal (abogado, SIC, SAS) | Equipo | Mercadeo | Impuestos | **Salidas** | Fondo | **Caja fin** |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ene | 0 | 0 | 0,0 | 0,0 | 0,0 | **0,0** | 0,0 | 0,0 | 0,0 | 0,5 | 3,0 | 0,0 | 0,5 | 0,0 | **4,1** | 0,0 | **7,7** |
| feb | 2 | 0 | 0,0 | 2,0 | -1,0 | **1,0** | 1,1 | 0,0 | 0,0 | 0,4 | 0,0 | 0,0 | 0,8 | 0,1 | **2,4** | 0,0 | **6,3** |
| mar | 1 | 1 | 0,6 | 1,0 | 0,0 | **1,6** | 0,6 | 0,0 | 0,0 | 0,4 | 0,0 | 0,0 | 0,5 | 0,1 | **1,6** | 0,0 | **6,3** |
| abr | 1 | 2 | 1,2 | 1,0 | 0,0 | **2,2** | 0,6 | 0,0 | 0,0 | 0,4 | 1,5 | 0,0 | 0,5 | 0,1 | **3,2** | 0,0 | **5,3** |
| may | 1 | 3 | 1,8 | 1,0 | 0,0 | **2,8** | 0,7 | 0,0 | 0,0 | 0,4 | 0,0 | 0,0 | 2,3 | 0,2 | **3,6** | 0,0 | **4,5** |
| jun | 1 | 4 | 2,4 | 1,0 | 0,0 | **3,4** | 0,8 | 0,1 | 0,0 | 0,4 | 0,0 | 0,0 | 0,5 | 0,2 | **1,9** | 0,0 | **6,0** |
| jul | 1 | 5 | 3,0 | 1,0 | 0,0 | **4,0** | 0,8 | 0,1 | 9,8 | 0,4 | 0,0 | 3,5 | 0,5 | 0,3 | **15,4** | 73,5 | **68,1** |
| ago | 1 | 6 | 3,6 | 1,0 | 0,0 | **4,6** | 0,9 | 0,2 | 9,8 | 0,4 | 0,0 | 0,0 | 0,8 | 0,3 | **12,3** | 0,0 | **60,4** |
| sep | 1 | 7 | 4,2 | 1,0 | 0,0 | **5,2** | 0,9 | 0,2 | 9,8 | 0,4 | 0,0 | 0,0 | 0,5 | 0,3 | **12,2** | 0,0 | **53,4** |
| oct | 1 | 8 | 4,8 | 1,0 | 0,0 | **5,8** | 1,0 | 0,3 | 9,8 | 0,4 | 0,0 | 0,0 | 0,5 | 0,3 | **12,3** | 0,0 | **46,9** |
| nov | 1 | 9 | 5,4 | 1,0 | 0,0 | **6,4** | 1,1 | 0,4 | 9,8 | 0,4 | 0,0 | 0,0 | 0,8 | 0,4 | **12,8** | 0,0 | **40,5** |
| dic | 1 | 10 | 6,0 | 1,0 | 0,0 | **7,0** | 1,1 | 0,4 | 9,8 | 0,4 | 0,0 | 0,0 | 0,5 | 0,4 | **12,6** | 0,0 | **34,8** |
| **Total** | 12 | — | 33,0 | 12,0 | -1,0 | **44,0** | 9,6 | 1,7 | 58,7 | 5,2 | 4,5 | 3,5 | 8,7 | 2,6 | **94,4** | 73,5 | **34,8** |

Caja inicial: 0. Aporte de capital propio en enero: **11,7 M**. Impuestos del año: ICA 0,5 · retención 1,8 · GMF 0,4 · renta 0.

### Escenario optimista

| Mes | Arranques | Clientes que pagan | Mensualidades | Arranques ($) | Devoluciones | **Ingresos** | Costos directos | Comisiones | Nómina | Herramientas | Legal (abogado, SIC, SAS) | Equipo | Mercadeo | Impuestos | **Salidas** | Fondo | **Caja fin** |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| ene | 0 | 0 | 0,0 | 0,0 | 0,0 | **0,0** | 0,0 | 0,0 | 0,0 | 0,5 | 3,0 | 0,0 | 0,5 | 0,0 | **4,1** | 0,0 | **4,5** |
| feb | 2 | 0 | 0,0 | 3,0 | 0,0 | **3,0** | 1,1 | 0,0 | 0,0 | 0,4 | 0,0 | 0,0 | 0,8 | 0,2 | **2,5** | 0,0 | **5,0** |
| mar | 1 | 2 | 1,2 | 1,5 | 0,0 | **2,7** | 0,7 | 0,0 | 0,0 | 0,4 | 0,0 | 0,0 | 0,5 | 0,1 | **1,7** | 0,0 | **6,0** |
| abr | 2 | 3 | 1,8 | 3,0 | 0,0 | **4,8** | 1,3 | 0,0 | 0,0 | 0,4 | 1,5 | 0,0 | 0,5 | 0,3 | **3,9** | 0,0 | **6,9** |
| may | 2 | 5 | 3,0 | 3,0 | 0,0 | **6,0** | 1,4 | 0,0 | 0,0 | 0,4 | 0,0 | 0,0 | 2,3 | 0,3 | **4,4** | 0,0 | **8,4** |
| jun | 2 | 7 | 4,2 | 3,0 | 0,0 | **7,2** | 1,5 | 0,1 | 0,0 | 0,4 | 0,0 | 0,0 | 0,5 | 0,4 | **2,9** | 0,0 | **12,7** |
| jul | 2 | 9 | 5,4 | 3,0 | 0,0 | **8,4** | 1,6 | 0,2 | 9,8 | 0,4 | 0,0 | 3,5 | 0,5 | 0,5 | **16,5** | 73,5 | **78,1** |
| ago | 2 | 11 | 6,6 | 3,0 | 0,0 | **9,6** | 1,7 | 0,4 | 9,8 | 0,4 | 0,0 | 0,0 | 0,8 | 0,5 | **13,6** | 0,0 | **74,1** |
| sep | 2 | 13 | 7,8 | 3,0 | 0,0 | **10,8** | 5,1 | 0,5 | 9,8 | 0,4 | 0,0 | 0,0 | 0,5 | 0,6 | **16,9** | 0,0 | **68,0** |
| oct | 2 | 15 | 9,0 | 3,0 | 0,0 | **12,0** | 5,5 | 0,6 | 9,8 | 0,4 | 0,0 | 0,0 | 0,5 | 0,7 | **17,4** | 0,0 | **62,6** |
| nov | 2 | 17 | 10,2 | 3,0 | 0,0 | **13,2** | 5,8 | 0,7 | 9,8 | 0,4 | 0,0 | 0,0 | 0,8 | 0,7 | **18,2** | 0,0 | **57,5** |
| dic | 2 | 19 | 11,4 | 3,0 | 0,0 | **14,4** | 6,1 | 0,8 | 9,8 | 0,4 | 0,0 | 0,0 | 0,5 | 0,8 | **18,4** | 0,0 | **53,5** |
| **Total** | 21 | — | 60,6 | 31,5 | 0,0 | **92,1** | 31,7 | 3,4 | 58,7 | 5,2 | 4,5 | 3,5 | 8,7 | 5,1 | **120,7** | 73,5 | **53,5** |

Caja inicial: 0. Aporte de capital propio en enero: **8,6 M**. Impuestos del año: ICA 0,9 · retención 3,7 · GMF 0,5 · renta 0.
## 5. Fuentes de dinero

| Fuente | Monto | Cuándo | Para qué | Estado |
|---|---:|---|---|---|
| Caja inicial (1 ene 2027) | 0 | — | — | `asamblea/fondo-brief.md`: «hoy no tiene presupuesto propio» |
| **Capital propio del fundador** | **11,7 M** base (14,1 M conservador; 8,6 M optimista) | Enero, o por tramos antes de cada mes en rojo | Abogado, marca, SAS, herramientas, canal, etiquetas de los pilotos y la reserva de 4,5 M | **Sin fuente definida.** `hoja-maestra.md`: los gastos antes del fondo los paga el fundador. `launch.md`: «el fundador debe resolverlo» |
| Tarifas de arranque de los pilotos | 2,0 M (base, neto de 1 devolución); hasta 4,5 M a lista | Feb–mar | Ya están dentro de los ingresos | SUPUESTO |
| **Fondo Emprender** | **73.538.010** (42 × 1.750.905, SMMLV 2026) | **Julio de 2027 (SUPUESTO)** | Nómina (fundador, desarrollador, contador), portátil, operación | Por verificar en los términos de 2027: monto, escala de SMMLV, rubros y topes, fecha y forma del desembolso (`aval-fondo.md`, condición 9) |

**Del fondo, lo que se usa en 2027 (base):** nómina 58,7 M + portátil 3,5 M = 62,2 M de 73,5 M. Quedan ~11,3 M para 2028, más la caja que dejan los clientes.

**Regla del aval:** el presupuesto debe cerrar con el fondo más los ingresos de los pilotos, **sin plata propia** (`aval-fondo.md`, condición 7). **Esta versión no la cumple:** necesita 8,6 a 14,1 M propios antes del fondo. Formas de cerrarlo, de mayor a menor efecto:
1. Cobrar el arranque a lista (1,5 M) en los pilotos: +1,0 M en la base (2 arranques netos × 0,5 M).
2. Cobrar 3 o 6 meses por adelantado a los cupos fundadores (`aval-fondo.md`): con 2 pilotos pagando 3 meses, entran 2,4 M antes.
3. Radicar la marca en la SIC con la tarifa real (la de 1,5 M es de la tesis) y aplazar la SAS hasta el desembolso: hasta −1,5 M antes del fondo.
4. Si nada alcanza, recortar alcance, no inflar la proyección (`aval-fondo.md`).

## 6. Punto de equilibrio

| | Con desarrollador a 4 M (2027) | Con desarrollador a 2 M (desde el mes 7 del fondo, si el módulo está cerrado, `ceo.md`) |
|---|---:|---:|
| Gastos fijos al mes (fundador, desarrollador, contador, herramientas, dominio, canal, webinars) + GMF | 10,85 M | 8,85 M |
| Aporte por cliente al mes: 600.000 − nube 40.000 − recaudo 18.000 − comisión 60.000 − soporte 100.000 − ICA 6.000 − GMF ~900 | 375.100 | 375.100 |
| **Clientes pagando para no perder** | **29** | **24** |

- La retención no se resta: es anticipo de renta, no gasto.
- Antes de 10 clientes el soporte no sale en caja (lo hace el equipo) y el aporte sube a ~475.000; aun así hacen falta 23 clientes con el desarrollador a 4 M.
- `cfo.md` v2 daba 27 clientes. Sube a 29 porque ahora entran ICA y GMF y la nube se detalla por proveedor.
- **Los arranques no pagan el equilibrio:** a 1,0 M, un arranque hecho por el analista cuesta 1,0 M de horas + 0,5 M de etiquetas y traslados = **pierde 0,5 M**. A 1,5 M queda en cero. Con el fundador haciéndolo (antes de 10 clientes) deja 0,5 M a 1,0 M de caja.
- Ningún escenario llega al equilibrio en 2027. La base llega a 10 clientes; el optimista a 19.

## 7. Cuándo toca fondo la caja y cuánto se necesita

| | Conservador | Base | Optimista |
|---|---:|---:|---:|
| Mes en que la caja toca fondo (sin aporte) | mayo: −9,6 M | **mayo: −7,2 M** | enero: −4,1 M |
| Capital propio para no bajar de la reserva de 4,5 M | 14,1 M | **11,7 M** | 8,6 M |
| Si el fondo llega en **octubre** | igual: −9,6 M en mayo | igual: −7,2 M en mayo | igual |
| Si el desarrollador cobra 4 M desde enero (sin fondo para pagarlo) | +24 M → 38,1 M | **+24 M → 35,7 M** | +24 M → 32,6 M |
| Si **no llega el fondo** | Nadie cobra sueldo; la caja de diciembre queda en −6,4 M sin aporte | +12,0 M sin aporte, pero sin sueldos | +33,8 M sin aporte, pero sin sueldos |

Lectura:
- Que el fondo llegue tarde **no agranda el hueco**, porque sin fondo no hay sueldos. Lo que hace es **dejar al fundador más meses sin salario** y al desarrollador sin pago. Ese es el costo real, y no está en la caja.
- Sin fondo, la empresa no puede pagar ningún sueldo en 2027 en ningún escenario. Con 19 clientes (optimista) apenas cubriría al fundador.
- **Para el primer semestre de 2028** (meses 7 a 12 del fondo): en la base se queman ~5,6 M al mes y hay 30,3 M libres en diciembre: alcanza hasta mayo de 2028 si no entran clientes. Cada cliente nuevo baja la quema en ~0,48 M al mes.

## 8. Tabla de supuestos

| # | Número | Valor | De dónde viene |
|---|---|---:|---|
| 1 | Mensualidad | 600.000 sin IVA | `pricing.md`, `hoja-maestra.md` |
| 2 | Arranque en el presupuesto / lista | 1.000.000 / 1.500.000 | `ceo.md` (presupuestar con 1,0 M), `pricing.md` |
| 3 | Primera mensualidad | El mes siguiente al arranque | `launch.md`, `offer.md` (se cobra después del día 15) |
| 4 | Calendario de pilotos y cupos | 3 feb, 17 feb, 3 mar; 1 y 15 abr | `launch.md`, `offer.md`, `hoja-maestra.md` |
| 5 | Capacidad | 2 arranques al mes | `ops.md` §2 |
| 6 | Clientes, bajas y garantías de cada escenario | Tabla de la sección 2 | **SUPUESTO** (base amarrada a `aval-fondo.md` cond. 8 y `launch.md`) |
| 7 | Devolución por garantía | 100 % del arranque, sin mensualidad | `offer.md`, `pricing.md` §4 |
| 8 | Reserva de garantía | 4.500.000, caja mínima | `numbers.json`, `hoja-maestra.md` |
| 9 | Nube por cliente | 40.000 al mes | `numbers.json` (ESTIMADO) |
| 10 | Recaudo y factura electrónica | 3 % | `numbers.json` (ESTIMADO) |
| 11 | Etiquetas QR y traslados | 500.000 por arranque | `pricing.md` (margen del arranque de 1,5 M); **sin cotizar** (`ops.md` §4) |
| 12 | Horas por arranque y soporte | 20 h y 2 h al mes, a 50.000/h | Tesis 10.2 vía `ops.md`; 50.000/h ESTIMADO en `numbers.json` |
| 13 | Analista contratista | Desde 10 clientes activos | `ops.md` §2 (disparador 1) |
| 14 | Comisión de referido | 60.000 al mes × 12 meses; pilotos sin comisión | `marketing.md`, `legal/terminos-referidos.md` |
| 15 | Clientes que pagan comisión (después de los pilotos) | 100 % | **SUPUESTO** conservador |
| 16 | Fundador | 4.980.600 al mes, desde el fondo | Tesis 9.2 (`cfo-sources.md`); «desde el fondo»: `hoja-maestra.md` |
| 17 | Desarrollador | 4.000.000 al mes, desde el fondo | Tesis 9.2; `ceo.md` (2 M solo desde el mes 7 del proyecto) |
| 18 | Desarrollador antes del fondo | 0 | `hoja-maestra.md`. **Riesgo abierto:** `junta-4.md` (quién construye, 18 dic) |
| 19 | Contador externo | 800.000 al mes, desde el fondo | Tesis 9.2 (`cfo-sources.md`) |
| 20 | Vercel | 80.000 al mes (USD 20 × 1 miembro × 4.000) | Plan Pro publicado, `business-plan-v1.md` (por confirmar); TRM 4.000 = **SUPUESTO** de `competitors-v2.md` |
| 21 | Supabase | 200.000 al mes (USD 25 × 2 proyectos × 4.000) | Plan Pro publicado, `business-plan-v1.md` (por confirmar); 2 proyectos (producto y CRM) por la recomendación A4 de `ceo.md`. Precio del segundo proyecto: **SUPUESTO** |
| 22 | Anthropic API (asistente del CRM) | 40.000 al mes (USD 10) | **SUPUESTO**: tope de gasto que pone el fundador (`crm-asistente-ia.md`: «centavos de dólar por consulta», por verificar) |
| 23 | Croma (lista corta y radiografías) | 100.000 al mes | **SUPUESTO**: tope de gasto; precio por consulta por verificar (`croma.md`, `offer.md` bono 4) |
| 24 | Dominio | 120.000 al año, en enero | **SUPUESTO** |
| 25 | Abogado (datos, contrato SaaS, encargo) | 1.500.000 en enero | Tesis 8.5 (`cfo-sources.md`, `ops.md` §4) |
| 26 | Marca en la SIC | 1.500.000 en enero | Tesis 8.5; tarifa real por consultar (`junta-4.md`). Si se radica en dic 2026, sale de la plata del fundador en diciembre |
| 27 | SAS y registro mercantil | 1.500.000 en abril | Tesis 8.5; mes **SUPUESTO** (`hoja-maestra.md`: después del 1 ene 2027) |
| 28 | Portátil | 3.500.000 al llegar el fondo | Tesis 8.5 |
| 29 | Canal | 500.000 al mes | ESTIMADO (`cfo-sources.md`, `asamblea/fondo-brief.md`) |
| 30 | Webinars | 300.000 × 4 (feb, may, ago, nov) | Tesis 10.1; trimestrales por `ceo.md`; feb por `marketing.md`; demás meses **SUPUESTO** |
| 31 | Casos de éxito | 1.500.000 en mayo | Tesis 10.1; mes **SUPUESTO** |
| 32 | Pauta | 0 | `aval-fondo.md` |
| 33 | Renta 2027 | 0 | Pérdida en todos los escenarios; se declara en 2028 (`contador.md`, 35 % por verificar) |
| 34 | ICA Bogotá | 1 % de lo facturado | **SUPUESTO** (por verificar con el contador; `contador.md` y `auditoria-interna.md` lo marcan como faltante) |
| 35 | Retención que practican los clientes | 4 % de lo facturado | **SUPUESTO** (servicios; por verificar) |
| 36 | GMF | 0,4 % de las salidas | 4 × 1.000 del Estatuto Tributario. No está en los archivos: **por verificar** con el contador |
| 37 | IVA | Fuera del presupuesto | `pricing.md` (por confirmar) |
| 38 | Caja inicial | 0 | `asamblea/fondo-brief.md` |
| 39 | Fondo Emprender | 42 SMMLV = 73.538.010 | `aval-fondo.md`, `contador.md`; SMMLV 2026 = 1.750.905 (`cfo-sources.md`). El SMMLV 2027 no se conoce |
| 40 | Mes del desembolso | Julio de 2027 | **SUPUESTO** (convocatorias de 2026 abrieron en marzo, `asamblea/fondo-brief.md`; go/no-go 31 mar, `launch.md`; evaluación de ~3 meses: supuesto) |
| 41 | Pólizas, ARL para visitas a obra, impresora | 0 | **No están**: por cotizar (`ops.md` §4). Faltan en el presupuesto |

## 9. Diferencias contra los presupuestos anteriores

| | v1: brief al fondo (`asamblea/fondo-brief.md`) y CFO v1 (`cfo-v1.md`) | v2: aval de la junta (`aval-fondo.md`) y CFO v2 (`cfo.md`) | **v3: este (base)** |
|---|---|---|---|
| Periodo | Meses 1 a 12 sin fecha | Meses 1 a 12 sin fecha | **Ene–dic 2027 con calendario real** |
| Precio | 900.000 (CFO v1) / 450.000–600.000 (brief) | 600.000 | 600.000 |
| Arranque | No había | 1,0 M o 1,5 M | 1,0 M (base y conservador), 1,5 M (optimista) |
| Clientes al mes 12 | 19 | 19 | **10** (base); 4 a 19 por escenario |
| Gasto del año | 137,1 M (brief) | 133,2 M / 134,7 M | **94,4 M** (salidas de caja 2027) |
| Sueldos | 12 meses | 12 meses | **6 meses** (desde el fondo, julio) |
| Herramientas | 6 M nube + 2,4 M licencias (tesis 8.5) | Igual (0,7 M al mes) | 0,42 M al mes, por proveedor |
| Soporte | 100.000 por cliente siempre | Igual | Solo desde 10 clientes (analista) |
| Comisión | 10 % del vendedor, siempre (CFO v1) | 10 % repartido, sin fin (`ceo.md`) | **10 % × 12 meses, sin pilotos** |
| Impuestos | No | No | **ICA, retención, GMF; renta 0** |
| Equilibrio | 18 clientes (CFO v1) | 27 clientes | **29** (24 con el desarrollador a 2 M) |
| Plata a conseguir | 88,4 M (CFO v1); hueco de 28,6–43,9 M después del fondo (brief) | 71,2–79,2 M a financiar; 67,5–96,0 M de caja; 43,0 M antes del fondo en el mes 4 (`contador.md`) | **11,7 M propios + 73,5 M del fondo** |

**Por qué cambia:**
1. **Sueldos desde el fondo.** El accionista decidió el 7 dic que no hay salarios ni desarrollador pagado antes del desembolso (`hoja-maestra.md`). Las versiones anteriores pagaban 12 meses desde el mes 1. **No es un ahorro:** los 6 meses que no se pagan en 2027 se pagan en 2028, y el fundador trabaja 6 meses sin sueldo.
2. **Calendario real.** Los pilotos son en febrero y marzo, y el fondo no puede desembolsar antes de radicar (después del 31 de marzo). v2 no ponía fechas; `contador.md` suponía el mes 4.
3. **Menos clientes en la base.** La junta pidió comprometer ante el fondo la mitad de lo proyectado: 10 clientes, no 19 (`aval-fondo.md`). La rampa de 19 queda como optimista.
4. **Impuestos.** Lo pidió el contador (`ceo.md`, orden 13). La retención le quita ~1,8 M a la caja de 2027 en la base.
5. **Comisión solo 12 meses y sin pilotos**, como dicen los términos de referidos y la tesis 10.1 (`ceo.md`, orden 13).
6. **Herramientas por proveedor** en vez del monto de la tesis. Bajan de 0,7 M a 0,42 M al mes. Siguen sin cotización real.
7. **Soporte en caja solo con analista.** Antes se reservaba aunque lo hiciera el fundador. Por eso el aporte por cliente de las versiones anteriores (382.000) no es comparable.

## 10. Presentación NIIF (lo que el contador pide mostrar)

- **Fondo Emprender = pasivo** hasta que se condone (Sección 24). En la caja entra; en el estado de resultados no es ingreso (`contador.md`).
- **Reserva de garantía = efectivo restringido**, no gasto.
- **Portátil = activo** (Sección 17), no gasto.
- **Arranque:** ingreso cuando se entrega y vence la garantía del día 15 (Sección 23, por verificar con el revisor fiscal). En la caja entra el día 0.
- **Retención en la fuente = anticipo de impuestos** (activo), no gasto.
- **Desarrollo del software = gasto** (Sección 18).
- Con el fondo como pasivo, el patrimonio queda negativo al cierre de 2027 en todos los escenarios. Revelarlo como incertidumbre de negocio en marcha (`contador.md`).

## 11. Lo que falta para que este presupuesto sea firme

- Fuente del capital propio (11,7 M) antes del 18 de diciembre (`launch.md`).
- Quién construye y cómo se le paga antes del fondo (`junta-4.md`, 18 dic). Hoy vale 0 en el presupuesto.
- Términos de la convocatoria 2027: monto, SMMLV 2027, rubros, fecha y forma del desembolso.
- Cotizaciones: etiquetas, impresión, pólizas, ARL, Vercel y Supabase reales, Croma por consulta, tarifa de la SIC.
- Concepto del contador: IVA, ICA, retención que aplican los clientes y anticipo de renta.
- Los datos de los pilotos (horas reales, si pagan el arranque y la mensualidad). Con ellos se rehace este presupuesto en abril (`launch.md`, revisión del 7 abr).

*Compradores y fechas SUPUESTOS donde se indica. Datos del Fondo Emprender por verificar en los términos oficiales. No es asesoría financiera, tributaria ni legal.*
