# Revisión contable bajo NIIF para pymes: FREISDOM
Fecha: 6 de diciembre de 2026

> Insumos: `numbers.json` y `cfo.md` (versión 2), `cfo-sources.md`, `ceo.md`, `aval-fondo.md`, `asamblea/fondo-brief.md`, `asamblea/brief.md`, `ops.md`, `offer.md`. Todas las cifras salen de `founder/contador/modelo.py` (Python, solo biblioteca estándar). La salida completa está en `founder/contador/resultados.md` y `resultados.json`. Para repetirlo: `python3 founder/contador/modelo.py`.
>
> SUPUESTO = cifra del contador sin respaldo en un archivo. Ningún cliente externo ha pagado: toda la rampa es SUPUESTA.

> **Recalculado el 6 de diciembre de 2026** después de dos cambios del CFO: la reserva de la garantía subió a 4,5 M (3 devoluciones de 1,5 M) y los webinars pasaron a 4 al año. Los indicadores y las sensibilidades de este informe ya usan esas cifras. Algunas cifras del texto (por ejemplo, la reserva de 3,0 M y la inversión de 11,0 M) se refieren a la versión anterior: **mandan `contador/resultados.md` y `hoja-maestra.md`**. Con el fondo en el mes 4, hay que financiar **43,0 M** antes del desembolso; sin fondo, 81,8 M.

## Opinión

**Con salvedades.** Las cifras del CFO son aritméticamente correctas, pero no están presentadas como estados financieros: mezclan activo, gasto y caja restringida en la inversión inicial, no muestran la tarifa de arranque ni su costo, y no tratan el capital semilla como pasivo hasta que se condone. Los años 2 y 3 no existen en el CFO; los que aquí se muestran son un SUPUESTO del contador y sostienen todo el VPN y la TIR.

## Políticas contables propuestas

| Tema | Tratamiento | Sección | Efecto en los números |
|---|---|---|---|
| Suscripción mensual | Ingreso mes a mes, a medida que se presta el servicio. Lo cobrado por adelantado es ingreso diferido (pasivo) | 23 | Ninguno: el CFO ya la cuenta mes a mes. Supuesto: se cobra en el mismo mes |
| Tarifa de arranque (1,0 M) | Se propone como servicio separado (carga y conciliación inicial). Ingreso cuando la carga se entrega y vence la garantía del día 15. Si el revisor fiscal juzga que no es separable, se difiere en la vida esperada del cliente. **Por verificar con el revisor fiscal** | 23 | +19,0 M de ingreso en el año 1. El costo de la carga (20 h, tesis 10.2) no está en el CFO: a 50.000/h son 1.000.000 por cliente, 19,0 M en el año 1 |
| Garantía del día 15 | Mientras no venza, lo cobrado es pasivo por reembolso, no ingreso. La reserva de 3,0 M **no es gasto**: es efectivo restringido. Provisión solo si una devolución es probable | 21 y 23 | La inversión inicial que es gasto baja de 11,0 M; la reserva queda en el activo |
| Software desarrollado | Gasto cuando se incurre. NIIF para pymes no permite activar investigación ni desarrollo interno | 18 | Desarrollador: 36,0 M de gasto en el año 1. No se crea intangible |
| Constitución, marca y protección de datos | Gasto (actividades de inicio y marca generada internamente). El registro de la marca ante la SIC podría discutirse como intangible adquirido: **por verificar** | 18 | 4,5 M de gasto en el mes 1 |
| Licencias, nube y dominio | Gasto del periodo (servicios, no activo controlado) | 18 y 20 | Ninguno |
| Portátil | Propiedad, planta y equipo. Depreciación en línea recta a 3 años (vida útil SUPUESTA) | 17 | 3,5 M al activo; 1.166.667 de depreciación al año |
| Capital semilla Fondo Emprender (73.538.010 = 42 × 1.750.905) | Subvención con condiciones de rendimiento futuras: **pasivo** al recibirla; ingreso solo cuando se cumplen los indicadores y se condona. Si no se condona, se devuelve. La fecha de condonación no se conoce: en el horizonte se deja como pasivo. Su tratamiento fiscal: **por verificar** | 24 | No es ingreso en los años 1 a 3. Si se condona, ingreso no monetario de 73,5 M el año en que ocurra |
| Nómina y contratistas | Fundador con contrato laboral: 4.980.600 con factor prestacional del 38,35 % (tesis 9.2). Desarrollador por prestación de servicios: gasto. Riesgo de que se reclasifique como laboral: **por verificar** (ver auditoría interna) | 28 | Ninguno en las cifras |
| Impuesto de renta | Tarifa usada: 35 % (**por verificar**; no se asume régimen especial). Pérdidas fiscales se compensan. **No** se reconoce activo por impuesto diferido: con la incertidumbre actual no es probable la renta futura | 29 | Impuesto 0 en los años 1 y 2; 30,2 M en el año 3 (SUPUESTO) |
| Arrendamiento (coworking) | La tesis menciona coworking, pero `numbers.json` no tiene arriendo. Si se toma, gasto del periodo | 20 | Falta en las cifras |
| IVA e ICA | No están modelados. Precios antes de IVA. Si el SaaS está excluido de IVA y cuánto es el ICA en Bogotá: **por verificar** | — | Falta en las cifras |
| Presentación y flujo de efectivo | Estado de resultados por función; flujo de efectivo por el método indirecto; el capital semilla en una línea aparte. Negocio en marcha: con el fondo como pasivo, el patrimonio es negativo en los años 1 y 2 | 3, 4, 5 y 7 | Ver estados |

## Ajustes a los números del CFO

1. **Reclasificar la inversión inicial de 11,0 M:** 3,5 M a activo (portátil), 4,5 M a gasto del mes 1, 3,0 M a efectivo restringido.
2. **Meter la tarifa de arranque en el modelo** (hoy está fuera de `numbers.json`): +19,0 M de ingreso en el año 1, con el 3 % de recaudo (−570.000).
3. **Costear la carga de datos del arranque.** Con 20 h a 50.000 el costo es 1.000.000 por cliente: se come toda la tarifa de 1,0 M. Con ese costo el VPN al 15 % pasa de 21,8 M a −13,2 M.
4. **El capital semilla es pasivo, no ingreso**, hasta que se condone (Sección 24).
5. **La fecha del desembolso manda.** Si el fondo llega el mes 4, hay que financiar 41,5 M antes (la caja llega a −38,5 M en el mes 3). Si llega el mes 1, faltan 6,4 M. Si llega el mes 7, faltan 64,4 M. El gasto no debe arrancar antes del desembolso.
6. **La comisión del 10 % es solo del primer año** (tesis 10.1). `numbers.json` la deja para siempre. En los años 2 y 3 eso resta: corregida, la utilidad del año 3 sube de 103,2 M a 116,0 M y el VPN al 15 % sube a 34,9 M.
7. **Agregar lo que falta:** IVA e ICA, arriendo si hay coworking, pólizas y etiquetas QR (sin cotizar).

Conciliación de la utilidad operativa del año 1:

| Paso | Valor |
|---|---:|
| Utilidad operativa año 1 según el CFO | -83.203.200 |
| + Ingresos por arranque (19 clientes nuevos × 1,0 M) | 19.000.000 |
| − Recaudo del 3 % sobre el arranque | -570.000 |
| − Constitución, marca y datos llevados a gasto (Secc. 18) | -4.500.000 |
| − Depreciación del portátil (Secc. 17, 3 años) | -1.166.667 |
| **= Utilidad operativa año 1 según el contador** | **-70.439.867** |

## Estados financieros proyectados

**Supuestos de los años 2 y 3 (SUPUESTO del contador, no del CFO):** 2 clientes netos nuevos al mes después del mes 12 (21 al mes 13, 43 al mes 24, 67 al mes 36); mismo precio (600.000), arranque (1,0 M) y costo variable (218.000 por cliente, comisión incluida); desarrollador en 2 M; casos de éxito solo en el año 1; ejecutivo comercial desde el mes 13 a 3.060.085 al mes (tesis 9.2). Fijos de los años 2 y 3: 12.115.685 al mes. Sin abandono de clientes. Cobro y pago en el mismo mes. Impuesto pagado al año siguiente.

### Estado de resultados (base: arranque 1,0 M)

| Concepto | Año 1 | Año 2 | Año 3 |
|---|---:|---:|---:|
| Ingresos por suscripción (Secc. 23) | 61.200.000 | 230.400.000 | 403.200.000 |
| Ingresos por arranque (Secc. 23) | 19.000.000 | 24.000.000 | 24.000.000 |
| **Ingresos totales** | 80.200.000 | 254.400.000 | 427.200.000 |
| Costo de prestación (nube, soporte) | 20.280.000 | 59.760.000 | 100.080.000 |
| **Utilidad bruta** | 59.920.000 | 194.640.000 | 327.120.000 |
| Gastos de ventas (comisión, recaudo, canal, webinars, casos, ejecutivo) | 16.926.000 | 74.293.020 | 96.757.020 |
| Gastos de administración (fundador, contador, licencias, constitución, depreciación) | 77.433.867 | 72.933.867 | 72.933.867 |
| Gasto de desarrollo de software (Secc. 18) | 36.000.000 | 24.000.000 | 24.000.000 |
| **Utilidad operativa** | -70.439.867 | 23.413.113 | 133.429.113 |
| Impuesto de renta (35 %, por verificar) | 0 | 0 | 30.240.826 |
| **Utilidad neta** | -70.439.867 | 23.413.113 | 103.188.287 |
| Pérdida fiscal por compensar al cierre | 70.439.867 | 47.026.753 | 0 |

### Estado de situación financiera al cierre (con capital semilla en el mes 4)

| Concepto | Año 1 | Año 2 | Año 3 |
|---|---:|---:|---:|
| Efectivo disponible | 39.220.610 | 63.800.390 | 198.396.170 |
| Efectivo restringido (reserva de la garantía) | 3.000.000 | 3.000.000 | 3.000.000 |
| PPE neta (portátil) | 2.333.333 | 1.166.667 | 0 |
| **Total activos** | 44.553.943 | 67.967.057 | 201.396.170 |
| Impuesto por pagar | 0 | 0 | 30.240.826 |
| Subvención por condonar (Secc. 24) | 73.538.010 | 73.538.010 | 73.538.010 |
| **Total pasivos** | 73.538.010 | 73.538.010 | 103.778.836 |
| Aportes o deuda por conseguir (SUPUESTO, sin costo) | 41.455.800 | 41.455.800 | 41.455.800 |
| Resultados acumulados | -70.439.867 | -47.026.753 | 56.161.534 |
| **Total patrimonio** | -28.984.067 | -5.570.953 | 97.617.334 |

Sin capital semilla, los aportes o deuda por conseguir son 79.942.255 y el patrimonio al cierre es 9.502.388, 32.915.502 y 136.103.789. Los dos balances cuadran (control en el script).

### Flujo de efectivo, método indirecto (con capital semilla)

| Concepto | Año 1 | Año 2 | Año 3 |
|---|---:|---:|---:|
| Utilidad neta | -70.439.867 | 23.413.113 | 103.188.287 |
| + Depreciación | 1.166.667 | 1.166.667 | 1.166.667 |
| + Aumento del impuesto por pagar | 0 | 0 | 30.240.826 |
| **Flujo de operación** | -69.273.200 | 24.579.780 | 134.595.780 |
| Compra del portátil (inversión) | -3.500.000 | 0 | 0 |
| **Capital semilla Fondo Emprender (aparte)** | 73.538.010 | 0 | 0 |
| Aportes o deuda por conseguir | 41.455.800 | 0 | 0 |
| **Variación del efectivo** | 42.220.610 | 24.579.780 | 134.595.780 |

### La caja con y sin el capital semilla

Supuesto de fecha: el fondo desembolsa todo en el **mes 4** (fecha real por verificar).

| Mes | Caja acumulada sin fondo | Caja acumulada con fondo (mes 4) |
|---:|---:|---:|
| 1 | -19.180.600 | -19.180.600 |
| 3 | -38.455.800 | -38.455.800 |
| 4 | -47.520.400 | 26.017.610 |
| 6 | -61.417.600 | 12.120.410 |
| 9 | -70.533.400 | 3.004.610 |
| 12 | -72.773.200 | 764.810 |
| 15 | -76.942.255 | -3.404.245 |
| 18 | -74.235.310 | -697.300 |
| 24 | -48.193.420 | 25.344.590 |
| 30 | 5.352.470 | 78.890.480 |
| 36 | 86.402.360 | 159.940.370 |

- Financiación que hace falta (guardando la reserva de 3 M): **79,9 M sin fondo; 41,5 M además del fondo si llega el mes 4**; 6,4 M si llega el mes 1; 64,4 M si llega el mes 7.
- Sin fondo, el peor mes es el 15, no el 12: el ejecutivo del mes 13 vuelve a abrir el hueco. Por eso la cifra sube frente a los 75,2 M del CFO.
- Con el fondo en el mes 4, la caja cae por debajo de la reserva en el mes 10.

## Indicadores

| Indicador | Valor | Cómo se calcula |
|---|---:|---|
| Margen bruto | 74,7 % / 76,5 % / 76,6 % (años 1, 2, 3) | Utilidad bruta / ingresos |
| Margen operativo | -87,8 % / 9,2 % / 31,2 % | Utilidad operativa / ingresos |
| Aporte por cliente | 382.000 (63,7 %) | 600.000 − 218.000 |
| Punto de equilibrio año 1 | 27 clientes | Fijos 10.180.600 / 382.000 |
| Punto de equilibrio años 2 y 3 | 32 clientes (28 si la comisión se paga solo el primer año) | Fijos 12.115.685 / aporte |
| Primer mes con utilidad operativa | Mes 16 | Script |
| Flujos del proyecto, sin subvención (t0, años 1, 2, 3) | -11.000.000; -64.773.200; 24.579.780; 107.354.954 | Inversión inicial en t0; impuesto causado; la reserva vuelve en el año 3; sin valor terminal |
| **VPN al 15 %** | **20.857.373** sin subvención; 84.803.468 con ella | Horizonte de 3 años |
| **VPN al 25 %** | **6.721.916** sin subvención; 65.552.324 con ella | Horizonte de 3 años |
| **TIR** | **31,4 %** sin subvención (única); 165,0 % con ella | Bisección sobre los flujos anuales |
| ROI a 3 años | 67,9 % | Utilidad neta acumulada (55.576.534) / financiación máxima sin fondo (81.817.255) |
| Payback | Mes 32 | Flujo acumulado del proyecto sin subvención, desde la inversión inicial |

**Tasa de descuento.** No hay una tasa de mercado para FREISDOM. Se usa un rango del 15 % al 25 % anual, propio de un emprendimiento en etapa temprana y sin ventas (riesgo alto). Las dos puntas son SUPUESTO: el revisor o el director de tesis pueden fijar otra. **Horizonte:** 3 años, sin valor terminal, porque es lo que pide la tesis y lo único que se puede proyectar con algo de base.

**Lectura honesta.** El VPN es positivo y la TIR existe solo porque los años 2 y 3 SUPUESTOS crecen 2 clientes al mes. Con un solo año (lo que tiene el CFO), la TIR no sirve: todos los flujos son negativos. La TIR con subvención (165,0 %) no mide el negocio, mide el regalo: no se debe poner en la tesis como rentabilidad del proyecto.

### Sensibilidades

| Escenario | Utilidad neta año 1 | Utilidad neta año 3 | Financiación sin fondo | Financiación con fondo (mes 4) | VPN 15 % | VPN 25 % | TIR | Payback |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Base: arranque 1,0 M | -70.739.867 | 103.203.287 | 81.817.255 | 43.030.800 | 20.857.373 | 6.721.916 | 31,4 % | 32 |
| Arranque 1,5 M (lista) | -61.524.867 | 103.470.037 | 70.011.570 | 42.060.800 | 37.847.321 | 21.680.092 | 47,7 % | 29 |
| Arranque 0 | -89.169.867 | 102.669.787 | 109.255.310 | 44.970.800 | -13.122.524 | -23.194.436 | 6,3 % | 35 |
| Arranque 1,0 M con costo de carga 20 h x 50.000 | -89.739.867 | 102.653.287 | 110.185.310 | 45.030.800 | -14.173.449 | -24.119.684 | 5,7 % | 36 |
| Desarrollador en 4 M hasta el mes 9 | -76.739.867 | 105.303.287 | 87.817.255 | 43.030.800 | 17.020.765 | 2.997.116 | 27,7 % | 32 |
| Comisión solo el primer año de cada cliente | -70.739.867 | 116.037.287 | 81.637.255 | 43.030.800 | 33.923.535 | 17.209.724 | 41,1 % | 30 |
| Precio -10 % | -76.064.267 | 89.281.547 | 92.676.025 | 43.187.400 | -8.083.059 | -17.494.207 | 8,9 % | 35 |

El proyecto se vuelve negativo (VPN < 0 a las dos tasas) si no se cobra el arranque, si la carga cuesta lo que se cobra o si el precio baja un 10 %.

### Contraste con la tesis (no respaldado por ninguna evidencia)

- La tesis dice 300 clientes y ~3.600 M de ingresos en el año 3. Este modelo (SUPUESTO): 67 clientes al mes 36 y 427,2 M de ingresos en el año 3.
- Llegar de 19 a 300 clientes entre los meses 13 y 36 exige 11,7 clientes nuevos netos al mes (frente a 2). Es un 58,5 % de cierre sobre 20 demos al mes y el 97,6 % de la capacidad de 12 implementaciones al mes (tesis 10.2).
- 300 clientes × 600.000 × 12 = 2.160 M. Ni al precio aprobado cuadran los 3.600 M.
- **Ningún cliente ha pagado. La cifra de 300 no debe usarse como proyección.**

## Lo que debe pasar a la tesis

La numeración exacta debe confirmarse con el índice del documento; el contenido es este:

- **Preoperativo:** inversión de 11,0 M separada en activo (3,5 M), gasto (4,5 M) y reserva de garantía (3,0 M). Políticas contables de este informe (NIIF para pymes, Grupo 2).
- **Proyección de ingresos:** suscripción y arranque por separado, con la rampa marcada como SUPUESTO y los años 2 y 3 como escenario del contador. Sin los 300 clientes.
- **Proyección de costos y gastos:** costo de prestación, gastos de ventas, administración y desarrollo (Sección 18: gasto). Con el costo de la carga del arranque cuando los pilotos lo midan.
- **Financiación:** capital semilla de 73,5 M como pasivo condonable (Sección 24), fecha de desembolso por verificar, y el faltante (41,5 M si llega el mes 4; 79,9 M sin fondo) con su fuente por definir.
- **Capital de trabajo:** la reserva de 3,0 M, cobro mensual en el mes y el impuesto que se paga al año siguiente.
- **Flujo de caja:** el flujo mensual con y sin fondo, y el flujo indirecto anual de este informe.
- **Indicadores:** VPN al 15 % y 25 %, TIR sin subvención, ROI, payback y equilibrio, con la tabla de sensibilidades y la advertencia de que dependen de los años 2 y 3 SUPUESTOS.

## Pendientes con el revisor fiscal

1. Si la tarifa de arranque es un servicio separado (ingreso al entregar) o se difiere (Sección 23).
2. Tratamiento contable y fiscal del capital semilla, y cuándo se entiende condonado (Sección 24 y términos del fondo de 2027).
3. Tarifa de renta aplicable (se usó 35 %) y si aplica algún beneficio; IVA del SaaS e ICA de Bogotá.
4. Si el registro de marca se activa como intangible o va a gasto.
5. Vida útil del portátil (se usaron 3 años).
6. Riesgo laboral del desarrollador por prestación de servicios.
7. Negocio en marcha con patrimonio negativo en los años 1 y 2 si el fondo es pasivo.

---
*Esta revisión aplica la NIIF para pymes a cifras proyectadas y SUPUESTAS. No es asesoría tributaria ni legal, y no reemplaza el juicio ni la firma de un contador público o del revisor fiscal.*
