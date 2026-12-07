# Hoja maestra de FREISDOM: una sola versión

6 de diciembre de 2026. Responde al hallazgo H3 de `auditoria-interna.md`. **Si un archivo de `founder/` dice algo distinto de esta hoja, manda esta hoja.** El contrato, el pitch, la tesis y la solicitud al Fondo Emprender copian de aquí. Los cambios se hacen primero aquí y después en los demás archivos.

Los documentos de la junta (`asamblea.md`, `aval-fondo.md`, `asamblea/fondo-brief.md`) son actas: guardan lo que la junta vio ese día y no se corrigen.

## El producto

| Tema | Versión única | Fuente |
|---|---|---|
| Qué se vende | Un módulo: toma física y conciliación libro-físico de inventarios y activos fijos | `ceo.md` |
| Nombre de la oferta | «Cuadre en 15» | `offer.md` |
| Promesa | «En 15 días sabes qué tienes, dónde está y quién lo tiene, cuadrado con tu contabilidad, sin digitar» | `asamblea.md` |
| Cliente | Pyme mediana de Bogotá con un faltante, un hallazgo del revisor fiscal o un cierre doloroso reciente. Construcción primero | `ceo.md` |
| Alcance del arranque en los pilotos (peldaño «Una obra») | Hasta **500 activos fijos** y el inventario de **1 bodega u obra** en Bogotá, con una fecha de corte. Si las referencias de inventario pasan de 3.000, se cotiza aparte. Lo que pase de ahí se dice y se cotiza antes de firmar | `pricing.md` §2; tope de referencias de `ops.md` |
| Peldaño «Varias obras» | Hasta 1.500 activos y 4 bodegas u obras en Bogotá | `pricing.md` §2 |
| Quién cuenta | **El personal del cliente**, en parejas, con su celular y la app. El fundador acompaña y arranca el primer conteo el día 5. FREISDOM no cuenta por el cliente | `ops.md`, `offer.md` bono 2 |
| Quién carga los datos | FREISDOM limpia y carga el Excel que exporta el cliente. El equipo del cliente no digita | `ops.md` |
| Integración | Importar y exportar Excel. Sin API con SAP B1 en el año 1 | `ceo.md` |
| Quién vende y factura | El fundador como **persona natural** hasta que exista la SAS; la SAS se constituye después del 1 de enero de 2027 y los contratos traen una cláusula para cederse a ella | Decisión del accionista, 7 dic 2026 |
| El fundador | **Contador público** (dicho por el accionista, 7 dic 2026). Lleva él la contabilidad, el RUT, el IVA y la factura de FREISDOM; firma la revisión NIIF y tributaria del módulo. No puede ser revisor fiscal de FREISDOM ni de un cliente al que le vende (independencia, por verificar en la Ley 43 de 1990) | Accionista |
| Gastos antes del fondo | Los paga el fundador, solo los indispensables; sin salarios ni desarrollador pagado hasta el desembolso | Decisión del accionista, 7 dic 2026 |

## Precio y garantía

| Tema | Versión única | Fuente |
|---|---|---|
| Mensualidad | **600.000** antes de IVA, mes a mes, sin permanencia. Se cobra después de la entrega del día 15 | `pricing.md`, `offer.md` |
| Tarifa de arranque | **1.500.000** de lista. Piso de negociación: 1.000.000 (lo que cuestan ~20 h de carga) | `pricing.md` |
| Qué activa la garantía | Que al día 15 no se entreguen **los 6 puntos del informe** de `offer.md` | `offer.md` |
| Qué devuelve | El 100 % de la tarifa de arranque. No se cobra mensualidad. El cliente se queda con el Excel limpio y las etiquetas | `offer.md` |
| Cuándo corre el reloj | Desde que llegan **los archivos completos** y el acceso a la bodega u obra. Si los archivos, el acceso o el conteo del cliente llegan tarde, el día 15 se corre los mismos días, **por escrito** | `offer.md`, `ops.md` |
| Reserva para la garantía | **4.500.000** (3 devoluciones de 1,5 M) | `numbers.json` |
| Cupos fundadores | 5, firmados hasta el 31 de marzo de 2027, precio de lista congelado 12 meses. Arrancan uno por quincena | `pricing.md`, `offer.md` |

## Calendario

| Hito | Fecha | Fuente |
|---|---|---|
| Piloto 1: cierre (contrato y tarifa pagada) | A más tardar el 29 de enero de 2027 | `launch.md` |
| Piloto 1: día 0 / día 15 | Miércoles 3 de febrero / jueves 18 de febrero de 2027 | `launch.md` |
| Piloto 2: día 0 / día 15 | Miércoles 17 de febrero / jueves 4 de marzo de 2027 | `launch.md` |
| Piloto 3: día 0 / día 15 | Miércoles 3 de marzo / jueves 18 de marzo de 2027 | `launch.md` |
| Cupos 4 y 5 | 1 y 15 de abril de 2027 | `offer.md` |
| Decisión de radicar en el Fondo Emprender (go/no-go) | Miércoles 31 de marzo de 2027, o el día hábil anterior al cierre de la convocatoria si cierra antes | `launch.md` |
| Regla de salida | Sin un piloto pagado y entregado al 31 de marzo de 2027, no se radica y se replantea la oferta | `aval-fondo.md` |

## Números (presupuesto vigente: `numbers.json` y `cfo.md`, versión 2)

| Tema | Valor |
|---|---:|
| Aporte por cliente al mes | 382.000 (64 %) |
| Costos fijos al mes | 10,2 M |
| Inversión inicial (con la reserva de 4,5 M) | 12,5 M |
| Equilibrio | 27 clientes |
| Pérdida operativa del año 1 (sin arranques) | −83,5 M |
| Caja necesaria antes de que se pague solo: sin arranque / arranque 1,0 M / arranque 1,5 M | 96,0 M / 77,0 M / 67,5 M |
| Capital semilla supuesto (42 SMMLV 2026, por verificar) | ≈ 73,5 M |

Las cifras de 16,4 M y 137,1 M (`asamblea/fondo-brief.md`) y de 133,2 M y 134,7 M (`aval-fondo.md`) son el presupuesto que vio la junta: sirven de historia, no se usan. `contador.md` se calculó antes de subir la reserva a 4,5 M y de corregir los webinars, y debe recalcularse (orden en `ceo.md`).

## Lo que no se dice en ningún documento

- Que hubo un «piloto ejecutado» con un cliente externo. Lo que hubo fue un **piloto interno**. Ningún cliente externo ha pagado.
- Que FREISDOM usa IA, hace el tributario o tiene otros módulos en el año 1.
- Que el informe del día 15 es un dictamen. El revisor fiscal decide qué usa.
