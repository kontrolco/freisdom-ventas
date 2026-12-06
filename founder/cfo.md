# Nota del CFO: FREISDOM (versión 2, foco aprobado)

> 6 de diciembre de 2026. Reemplaza la versión 1 (guardada en `cfo-v1.md`), que usaba costos supuestos y un precio de 900.000. Esta usa **los costos de la tesis** (capítulos 8.5, 9.2, 10.1 y 10.2), el foco y el presupuesto que aprobó el accionista (`ceo.md`, `aval-fondo.md`). La rampa de clientes sigue siendo un SUPUESTO: ningún cliente externo ha pagado.

**Lo que cambia frente a la versión 1:** precio de 600.000 (antes 900.000); sin vendedor (vende el fundador); sin pauta; comisión de referido al contador; costos fijos de 10,2 M al mes (antes 11,3 M); inversión inicial de 12,5 M con la reserva de la garantía (3 devoluciones de 1,5 M) (antes 17,5 M).

Webinars: 4 al año (1,2 M), corregido tras la revisión de marketing.

**Lo que la herramienta no ve: la tarifa de arranque.** Se cobra una vez por cliente nuevo. Con la rampa hay 19 clientes nuevos en el año:

| Tarifa de arranque | Ingreso extra del año 1 | Caja necesaria antes de que se pague solo |
|---:|---:|---:|
| 0 | 0 | 96,0 M |
| 1.000.000 (piso) | 19,0 M | 77,0 M |
| 1.500.000 (precio de lista, `pricing.md`) | 28,5 M | **67,5 M** |

Contra 42 SMMLV del Fondo Emprender (≈ 73,5 M con el SMMLV de 2026): con el arranque de lista (1,5 M) sobran unos 6,0 M; con el piso (1,0 M) faltan unos 3,5 M. El desembolso no llega el mes 1 (fecha por verificar).

**Alertas:**
- El equilibrio está en **27 clientes**, y la rampa llega a 19 al mes 12. El año 1 pierde plata en todos los escenarios. El mes 12 todavía pierde 2,9 M.
- Bajar el precio un 10 % sube el equilibrio a 32 clientes. El precio de 450.000 no da.
- Hay dos supuestos sin probar que sostienen todo: que alguien pague 600.000 al mes y que pague la tarifa de arranque. Se prueban en los pilotos de febrero y marzo de 2027.
- El soporte (2 h por cliente) se cuenta como costo variable aunque al principio lo hace el fundador. Es una forma conservadora de reservar plata para el analista que hará falta.

# Unit economics: FREISDOM (toma física y conciliación de inventarios y activos fijos para pymes, suscripción mensual)

Every number below comes from the input file. Nothing is looked up or guessed.

## One cliente activo al mes

| line | per cliente activo al mes |
| --- | ---: |
| Price | $600,000.00 |
| Nube y base de datos por cliente (ESTIMADO) | -$40,000.00 |
| Soporte: 2 horas al mes por cliente (tesis 10.2) a 50.000 COP/h (ESTIMADO) | -$100,000.00 |
| Comisión al contador que refiere: 10 % del primer año (tesis 10.1), repartida por mes | -$60,000.00 |
| Recaudo y facturación electrónica, ~3 % (ESTIMADO) | -$18,000.00 |
| **Contribution** (what each cliente activo al mes leaves to pay the fixed costs) | **$382,000.00** (64%) |

## The margin that matters

Fixed costs: $10,205,600 a month (Fundador, laboral a medio tiempo, costo total (tesis 9.2) $4,980,600, Desarrollador full-stack: 4 M meses 1-6 y 2 M meses 7-12, promedio (tesis 9.2; recorte aprobado) $3,000,000, Contador externo (tesis 9.2) $800,000, Nube y dominio, base (tesis 8.5: 6 M al año) $500,000, Licencias y herramientas (tesis 8.5: 2,4 M al año) $200,000, Canal: visitas a contadores y revisores fiscales (ESTIMADO) $500,000, Webinars trimestrales, 4 al año (tesis 10.1: 300.000 cada uno) $100,000, Casos de éxito (tesis 10.1: 1,5 M una vez), repartido $125,000).

- **Break-even: 27 clientes activos al mes.** Below that you lose money every month.
- **Profit margin at your plan** (30 al mes): **7%** of every sale, after every cost.
- Capacity: 60 al mes.

## Year 1, month by month

| month | clientes activos al mes | revenue | profit | cumulative (after $12,500,000 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $0 | -$10,205,600 | -$22,705,600 |
| 2 | 1 | $600,000 | -$9,823,600 | -$32,529,200 |
| 3 | 2 | $1,200,000 | -$9,441,600 | -$41,970,800 |
| 4 | 3 | $1,800,000 | -$9,059,600 | -$51,030,400 |
| 5 | 5 | $3,000,000 | -$8,295,600 | -$59,326,000 |
| 6 | 7 | $4,200,000 | -$7,531,600 | -$66,857,600 |
| 7 | 9 | $5,400,000 | -$6,767,600 | -$73,625,200 |
| 8 | 11 | $6,600,000 | -$6,003,600 | -$79,628,800 |
| 9 | 13 | $7,800,000 | -$5,239,600 | -$84,868,400 |
| 10 | 15 | $9,000,000 | -$4,475,600 | -$89,344,000 |
| 11 | 17 | $10,200,000 | -$3,711,600 | -$93,055,600 |
| 12 | 19 | $11,400,000 | -$2,947,600 | -$96,003,200 |

- **Year 1 operating profit: -$83,503,200** on $61,200,000 of revenue.
- After the $12,500,000 startup spend: -$96,003,200.
- Startup money earned back: not within year 1.
- Cash you need before it pays for itself: **$96,003,200**.

## What if

| scenario | margin at plan | break-even al mes | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 7% | 27 | -$83,503,200 |
| Price -10% | -3% | 32 | -$89,623,200 |
| Volume -20% | -7% | 27 | -$91,296,000 |
| Unit costs +15% | 2% | 30 | -$86,838,600 |

## Red flags

- Year 1 loses money on operations (-$83,503,200).
- The startup spend is not earned back within year 1.
