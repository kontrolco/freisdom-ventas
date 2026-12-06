> Reemplaza la versión 1 de este archivo (precio de 900.000 por tres módulos, foco anterior). La v1 queda en el historial de git.

# Precio de FREISDOM, versión 2: toma física y conciliación de inventarios y activos fijos

6 de diciembre de 2026. Orden 4 del tablero del CEO (`ceo.md`). Foco aprobado: un solo módulo. Cliente: pyme mediana de Bogotá, construcción primero.

**Fuentes:** `ceo.md` (lo aprobado), `competitors-v2.md` y `competitors.csv` (competidores), `cfo.md` y `numbers.json` (márgenes), `pricing-curve-v2.md` y `panel-v2/` (panel SIMULADO del foco anterior). No se corrió un panel nuevo.

## 0. Aviso sobre el panel

El panel de `panel-v2/` es **simulado** (20 compradores). Además se hizo para **otro foco**: un software por módulos (caja menor, legalizaciones, vehículos, producción). No para la toma física de inventarios y activos fijos.

Su rango fue de ~200.000 a ~900.000 al mes. La indiferencia quedó en ~450.000 **por módulo**. Sirve como pista, no como prueba. No mide lo que una constructora pagaría por un inventario contado y cuadrado. Eso solo lo dicen los 3 pilotos.

## 1. El precio

| Concepto | Precio (sin IVA) | Estado |
|---|---:|---|
| **Mensualidad** | **600.000 COP** | Aprobado (`ceo.md`) |
| **Tarifa de arranque, lista** | **1.500.000 COP**, una vez | Aprobado como precio de lista, a probar |
| Tarifa de arranque, presupuesto | 1.000.000 COP | Lo que usa el CFO, para ser conservador |

IVA: el software y el servicio suelen llevar 19 %. **Por confirmar con el contador.**

### Por qué 600.000 al mes

- **Margen** (`cfo.md`, herramienta del CFO): cada cliente deja **382.000** al mes (64 %). El equilibrio está en **27 clientes**. La rampa llega a 19 al mes 12. El año 1 pierde en todos los escenarios.
- **Más abajo no da.** Con −10 % el equilibrio sube a 32 clientes. A 450.000 no da (`cfo.md`). Por eso el ~450.000 del panel viejo no se usa como precio.
- **Contra el panel viejo:** 600.000 cae dentro del rango simulado (200.000 a 900.000). Está arriba de la indiferencia. Es una advertencia, no un veto, porque era otro producto.
- **Contra la competencia:** ver la tabla de abajo.

### Contra los competidores

Solo SmartAssets publica precios. Para comparar uso **4.000 COP por dólar**. Es el supuesto de `competitors-v2.md`, **por verificar** con la TRM del Banco de la República el día de la propuesta.

| Opción | Primer mes | Cada mes después | Qué incluye | Fuente |
|---|---:|---:|---|---|
| **FREISDOM (lista)** | 2.100.000 (1,5 M + 600.000) | 600.000 | Carga del Excel, etiquetas, app para que el personal del cliente cuente (el fundador acompaña el primer conteo), informe del día 15, cuadre mensual. Sin cambiar de ERP | Este documento |
| SmartAssets Starter | ~2.744.000 (USD 499 + USD 187) | ~748.000 (USD 187) | Software en la nube. El cliente opera | [planes](https://smartassets.co/planes/) |
| SmartAssets Starter + servicio de inventario, 300 activos | ~3.932.000 (+ USD 0,99 × 300 = USD 297) | ~748.000 | Lo anterior más inventario y marcación digital | [inventario](https://smartassets.co/inventario/) |
| Giitic, activos fijos | No publicado | No publicado | Software dentro de su ERP. El cliente cuenta y carga | [planes](https://www.giitic.com/software-activos-fijos/planes) |
| PwC, Crowe, RCM, INFIS, Proinventarios | Por cotización | No aplica: es una vez al año | Toma física y conciliación. Foto de una vez | `competitors.csv` |
| Excel + conteo propio | 0 en licencias | 0 en licencias | Horas del almacenista y del contador | `competitors.csv` |

**Lectura:**
- FREISDOM queda **por debajo** del plan más barato de SmartAssets, con el conteo y la conciliación incluidos.
- Las consultoras no publican tarifa. No se puede decir que FREISDOM sea más barato que ellas. Sí se puede decir que ellas hacen la foto y se van.
- **No es igual con igual.** SmartAssets trae mantenimiento y app. Giitic trae depreciación NIIF. FREISDOM no hace eso. Vende el resultado: contado, etiquetado y cuadrado por otro.
- SmartAssets tiene dos esquemas de precio en dos sitios. No se sabe cuál está vigente.
- Pendiente del fundador: cotizar Giitic y SmartAssets como «pyme constructora de Bogotá, ~300 activos y una bodega de obra».

### Por qué 1.500.000 de arranque

- La carga y la conciliación toman **~20 horas por cliente** (tesis 10.2, citado en `aval-fondo.md`). A 50.000 COP/h (ESTIMADO en `numbers.json`) son ~1.000.000 de trabajo.
- **1.000.000 cubre las horas y nada más.** Es el piso. Por debajo, cada arranque pierde plata.
- **1.500.000 deja ~500.000** para etiquetas QR y traslados a obra. Etiquetas y traslados no tienen cotización real todavía.
- Queda por debajo del set-up de SmartAssets (~2.000.000, USD 499) y del set-up más el inventario de 300 activos (~3.184.000).
- Caja (`cfo.md`): con arranque de 1,0 M hacen falta 77,0 M antes de que el negocio se pague solo. Con 1,5 M, 67,5 M.

## 2. La escalera (un solo módulo)

Los tres peldaños son **el mismo módulo**. Cambia el tamaño: cuántos activos, cuántas bodegas u obras y cada cuánto se cuenta en sitio. **No se agregan módulos.**

| Peldaño | Para quién | Incluye | Mensual | Arranque |
|---|---|---|---:|---:|
| **Una obra** (bueno) | Constructora con una bodega o una obra activa | Hasta 500 activos fijos y 1 bodega u obra. Cuadre mensual contra el Excel del ERP. Informe mensual de diferencias | **600.000** | **1.500.000** |
| **Varias obras** (mejor) | Constructora con varias obras a la vez | Hasta 1.500 activos y 4 bodegas u obras en Bogotá. Todo lo anterior más un conteo cíclico en sitio cada trimestre | 900.000 (propuesta) | 2.500.000 (propuesta) |
| **Cierre auditado** (el mejor) | Empresa con revisor fiscal exigente o junta | Hasta 3.000 activos, obras sin límite en Bogotá. Conteo cíclico mensual en sitio. Reunión con el revisor fiscal antes del cierre anual | 1.200.000 (propuesta) | 3.500.000 (propuesta) |

**Por qué subir:**
- De «Una obra» a «Varias obras»: el material y los equipos se mueven entre obras. Un solo punto de conteo no alcanza.
- De «Varias obras» a «Cierre auditado»: el revisor fiscal pide evidencia antes del cierre. El cliente no quiere sorpresas en el dictamen.

**Reglas de la escalera:**
- **Solo «Una obra» está aprobado.** Los otros dos son propuesta. No se venden antes de cerrar los pilotos.
- Los topes son anchos a propósito. En el panel viejo, cuatro compradores se fueron porque el tope de activos los empujaba a un plan más caro (`pricing.md` v1, sección 6). El cliente típico (~300 activos, una bodega) cabe en el primer peldaño.
- Si un cliente pasa el tope a mitad de año, no se le sube el precio hasta la renovación.
- **Margen de los peldaños altos.** La herramienta del CFO da 682.000 por cliente a 900.000 y 982.000 a 1.200.000. Pero usa los mismos costos por cliente que a 600.000. En la vida real, más obras y conteos en sitio cuestan más horas. Hay que medirlo antes de publicar esos precios. Los arranques de 2,5 M y 3,5 M son ESTIMADOS, a escala de las 20 horas del primer peldaño.

## 3. Qué incluye la tarifa de arranque

1. **Carga del Excel.** El cliente exporta de su ERP (Siigo, World Office, SAP B1 u otro) el listado de activos fijos y el inventario de bodega u obra. FREISDOM lo limpia y lo carga. El equipo del cliente no digita.
2. **Conteo físico en sitio.** Cuenta el personal del cliente, en parejas, con su celular y la app de FREISDOM; el fundador acompaña el primer conteo (ver `ops.md`). Una bodega u obra en Bogotá, hasta 500 activos.
3. **Etiquetas QR** para los activos contados (hasta 500). Costo real por cotizar.
4. **Conciliación libro-físico.** Faltantes, sobrantes, diferencias de ubicación y de custodio.
5. **Informe del día 15.** Lista de diferencias explicadas. Excel con los ajustes propuestos para que el contador del cliente los registre. Versión para el revisor fiscal.

**No incluye:** avalúos, depreciación NIIF, el registro contable de los ajustes (lo hace el contador del cliente), integración con SAP B1, ni otros módulos.

**El reloj del día 15** arranca cuando el cliente entrega los archivos completos, da acceso a la bodega u obra y nombra un contacto. El recorrido exacto está en `ops.md`.

## 4. La garantía del día 15

**Términos:**
- Si al día 15 FREISDOM no entrega los 6 puntos del informe (`offer.md`), **se devuelve el 100 % de la tarifa de arranque**.
- La primera mensualidad se factura **solo después** de entregar el informe. Si la garantía se activa, el cliente no paga nada.
- El cliente se queda con el Excel limpio y las etiquetas puestas.
- El reloj corre desde que llegan los archivos completos y el acceso a la bodega u obra. Si los archivos, el acceso o el conteo del cliente llegan tarde, el día 15 se corre los mismos días, por escrito.

**Su costo:**

| | Con arranque de 1,0 M | Con arranque de 1,5 M |
|---|---:|---:|
| Plata que se devuelve por cliente | 1.000.000 | 1.500.000 |
| Horas ya trabajadas que se pierden (~20 h × 50.000, ESTIMADO) | ~1.000.000 | ~1.000.000 |
| Reserva aprobada (`numbers.json`: 3 × 1,5 M) | 4.500.000 | 4.500.000 |
| Devoluciones que cubre la reserva | **4** | **3** |

**Reserva:** 4.500.000 en `numbers.json` (3 devoluciones de 1,5 M), según la hoja maestra.

## 5. Cupos fundadores

- **5 cupos.** Los 3 pilotos de febrero y marzo de 2027 más 2.
- Se cierran con el quinto contrato o el **31 de marzo de 2027**, lo que pase primero.
- **Precio:** el de lista (600.000 y 1.500.000). No hay descuento ni precio «antes» inventado.
- **Lo que ganan:** la mensualidad de 600.000 congelada 12 meses y la garantía del día 15.
- **Lo que dan:** permiso para publicar el caso (con o sin nombre) y atender una llamada de referencia de otro prospecto.
- Después del cupo 5 el precio sigue igual, pero sin congelar.

## 6. Qué probar en los 3 pilotos

**La pregunta:** ¿una pyme paga 600.000 al mes y 1.500.000 de arranque por este resultado?

**Cómo:**
- Todos los prospectos ven el precio **antes** de la demo. En el panel viejo, el precio escondido fue la queja más repetida (19 de 20).
- Se ofrece el arranque a 1.500.000 a todos. Sin negociar caso por caso.
- Por cada prospecto se anota: vio el precio, dijo sí o no, y la razón en sus palabras.
- Por cada piloto se mide: horas reales del arranque, costo real de etiquetas y traslados, si se cumplió el día 15 y si pagó la primera mensualidad.

**Regla de decisión** (al 31 de marzo de 2027):

| Resultado | Decisión |
|---|---|
| 3 de 3 pagan 600.000 y 1.500.000 | Se mantiene. Se prueba 1.800.000 de arranque con los cupos 4 y 5 |
| 2 de 3 pagan a esos precios | Se mantiene el precio de lista |
| 2 o más dicen sí a 600.000 pero no al arranque, por precio | El arranque baja a **1.000.000**. Nunca menos: es el costo de las horas |
| 2 o más dicen no a los 600.000 al mes | **No se baja a 450.000** (el CFO dice que no da). Se revisa la oferta con `/founder-offer` |
| Ningún piloto pagado y entregado | Se aplica la regla de salida: no se radica en el Fondo Emprender y se replantea la oferta |
| Las horas reales del arranque pasan de 30 | 1.000.000 ya no cubre el costo. El arranque de 1.500.000 es el piso |

Tres pilotos son pocos. Esto no es estadística. Es una señal de seguir o parar.

## 7. Objeciones de precio a esperar

Vienen del panel **simulado del foco anterior** (`panel-v2/results.md`). Se usan para preparar respuestas, no como prueba.

1. **«Precio escondido.»** Querían ver el precio antes del piloto. Respuesta: tabla publicada desde la primera llamada.
2. **«Me empujan al plan caro por el número de activos.»** (P003, P009). Respuesta: topes anchos; el cliente típico cabe en «Una obra».
3. **«Son 7,2 millones al año por algo que hoy resuelvo con Excel y el contador.»** (P002, P003). Respuesta: el costo de un faltante o de un hallazgo del revisor fiscal, y la garantía del día 15.

## Lo que falta verificar

- Tasa de cambio: 4.000 COP/USD es un supuesto. Verificar con la TRM del día.
- Cuál esquema de precio de SmartAssets está vigente.
- Precio de Giitic (cotización pendiente).
- IVA del servicio (con el contador).
- Costo real de etiquetas QR y traslados a obra.
- Horas reales de un arranque (se miden en los pilotos).

**Siguiente:** `/founder-offer` (orden 5) arma la oferta con este precio. `/founder-cfo` (orden 6) decide la reserva de la garantía al precio de lista.
