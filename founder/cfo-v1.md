# Nota del CFO: FREISDOM

> **Todos los costos son estimados** (no hay cotizaciones ni nómina reales en el repositorio). Cámbialos en `numbers.json` por los reales y vuelve a correr `/founder-cfo`. Una «unidad» es **un cliente activo pagando un mes**; la herramienta dice «a day» pero aquí cada «día» es un mes (`days_per_month: 1`). Precio sin IVA. No es asesoría financiera, contable ni tributaria: un contador debe revisar la estructura, la nómina y los impuestos antes de mover plata.

- **El margen:** cada cliente a 900.000 COP/mes deja **643.000 (71 %)** después de sus propios costos. Con 30 clientes activos el margen del negocio sería **30 %**.
- **El punto de equilibrio:** **18 clientes pagando cada mes** para cubrir ~11,3 millones de costos fijos estimados.
- **El año 1 pierde plata:** con la rampa supuesta (de 0 a 19 clientes en 12 meses), el año cierra en **−70,0 millones** de operación y **−87,5 millones** contando la inversión inicial. El mes 12 es el primero con ganancia (+0,9 millones).
- **Caja que hace falta antes de que se pague solo: ~88,4 millones COP.**
- **La línea que más mueve el resultado es la rampa de clientes.** Con la mitad de clientes, el año 1 pierde 102,8 millones y la caja necesaria sube a 120,3 millones. Y la rampa supuesta (19 clientes al mes 12) es **mucho más optimista que el panel**: 1 de cada 20 compradores simulados compraría con la oferta original.
- **Tres formas de mejorar el resultado** (corridas con la herramienta):
  1. **Subir el precio promedio a 1.200.000** (más clientes en el plan Completo): equilibrio en 12 clientes, año 1 en −39,4 millones, caja necesaria 72,1 millones.
  2. **50 % más clientes en la rampa** (por ejemplo, con la oferta nueva): año 1 en −37,2 millones, caja 71,2 millones.
  3. **Bajar costos fijos** (que el fundador venda y dé soporte en el arranque, sin el vendedor de 4 millones): bajaría el equilibrio a ~12 clientes. *Esto no se corrió con la herramienta: cámbialo en `numbers.json` y vuelve a correrla.*
- **Condiciones de la junta sobre plata:** «margen y costo de conseguir un cliente contra el valor de un negocio»: **a medias**. El margen por cliente es sano (71 %), pero el negocio no cubre sus costos en el año 1, y el costo real de conseguir un cliente no se ha medido (sale del CRM cuando haya cierres).

# Unit economics: FREISDOM (software de control operativo para pymes, suscripción mensual)

Every number below comes from the input file. Nothing is looked up or guessed.

## One cliente activo al mes

| line | per cliente activo al mes |
| --- | ---: |
| Price | $900,000.00 |
| Servidores y base de datos por cliente (ESTIMADO) | -$40,000.00 |
| Soporte: 2 horas al mes por cliente a 50.000 COP/h (ESTIMADO) | -$100,000.00 |
| Comisión del vendedor repartida en el mes, 10 % (ESTIMADO) | -$90,000.00 |
| Recaudo y facturación electrónica, ~3 % (ESTIMADO) | -$27,000.00 |
| **Contribution** (what each cliente activo al mes leaves to pay the fixed costs) | **$643,000.00** (71%) |

## The margin that matters

Fixed costs: $11,300,000 a month (Vendedor, con carga prestacional (ESTIMADO) $4,000,000, Desarrollo y soporte técnico, una persona (ESTIMADO) $6,000,000, Herramientas, dominio, correo, Supabase base (ESTIMADO) $500,000, Contador externo (ESTIMADO) $800,000).

- **Break-even: 18 cliente activo al mess a day.** Below that you lose money every month.
- **Profit margin at your plan** (30 a day): **30%** of every sale, after every cost.
- Capacity: 60 a day.

## Year 1, month by month

| month | cliente activo al mess a day | revenue | profit | cumulative (after $17,500,000 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $0 | -$11,300,000 | -$28,800,000 |
| 2 | 1 | $900,000 | -$10,657,000 | -$39,457,000 |
| 3 | 2 | $1,800,000 | -$10,014,000 | -$49,471,000 |
| 4 | 3 | $2,700,000 | -$9,371,000 | -$58,842,000 |
| 5 | 5 | $4,500,000 | -$8,085,000 | -$66,927,000 |
| 6 | 7 | $6,300,000 | -$6,799,000 | -$73,726,000 |
| 7 | 9 | $8,100,000 | -$5,513,000 | -$79,239,000 |
| 8 | 11 | $9,900,000 | -$4,227,000 | -$83,466,000 |
| 9 | 13 | $11,700,000 | -$2,941,000 | -$86,407,000 |
| 10 | 15 | $13,500,000 | -$1,655,000 | -$88,062,000 |
| 11 | 17 | $15,300,000 | -$369,000 | -$88,431,000 |
| 12 | 19 | $17,100,000 | $917,000 | -$87,514,000 |

- **Year 1 operating profit: -$70,014,000** on $91,800,000 of revenue.
- After the $17,500,000 startup spend: -$87,514,000.
- Startup money earned back: not within year 1.
- Cash you need before it pays for itself: **$88,431,000**.

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 30% | 18 | -$70,014,000 |
| Price -10% | 22% | 21 | -$79,194,000 |
| Volume -20% | 19% | 18 | -$83,131,200 |
| Unit costs +15% | 25% | 19 | -$73,946,100 |

## Red flags

- Year 1 loses money on operations (-$70,014,000).
- The startup spend is not earned back within year 1.
