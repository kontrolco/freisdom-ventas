# FREISDOM · Business plan

**Verdict: Not yet**

- ✓ Each cliente activo al mes earns $643000.00 before fixed costs (71% contribution).
- ✗ Year 1 operating LOSS: $70,014,000.
- ✓ Break-even is 18 cliente activo al mess a day against a capacity of 60.
- ✗ 1 of 20 simulated buyers buy (5%, the bar is 25%).

| key number | |
| --- | ---: |
| Price | $900000.00 a cliente activo al mes |
| Profit margin at plan | 30% per cliente activo al mes |
| Break-even | 18 cliente activo al mess a day |
| Year 1 operating profit | $-70,014,000 |
| Startup spend | $17,500,000 |
| Cash needed before it pays for itself | $88,431,000 |
| Startup money earned back | not in year 1 |
| Buyer panel | 1 buy · 19 pass |

## The idea

> Escrito a partir del repositorio `freisdom-ventas` (README, `docs/proceso.html`, `lib/reglas.js`, `sql/`). Lo que no aparece ahí queda marcado como **no definido**; nada se inventó.

- **Qué es:** un software de control administrativo y operativo para empresas, por módulos: caja menor, legalizaciones (de gastos), producción, proyectos, equipos y móviles (vehículos/flota). El cliente carga sus "activos" (equipos, vehículos, etc.) y los controla desde el sistema.
- **Para quién:** pymes colombianas (ejemplos usados en el proceso: ferreterías, distribuidoras, panaderías, transportadoras, textileras, lácteos, metalmecánicas, plásticos, constructoras, clínicas veterinarias), con entre ~100 y ~900 activos, que hoy controlan con Excel, papel, otro software o nada. Quien decide suele ser el dueño, gerente o director administrativo.
- **Qué vende y a qué precio:** licencia/suscripción del software por módulos. **El precio no está definido**: no existe lista de precios. En los datos de ejemplo aparecen dos negocios cotizados en $14.800.000 y $9.600.000 COP, pero son datos inventados de prueba, no precios reales.
- **Dónde y cómo:** venta directa B2B en Colombia (los teléfonos y nombres son colombianos). Proceso de 5 etapas: Contactado (2 días) → Necesidad conocida (3) → Solución vista, con demo usando los datos del cliente (5) → Piloto activo de 15 días con sus propios datos → Cotizado (7) → Ganado/Perdido. El software se entrega en línea.
- **Presupuesto y restricciones:**
  - Hoy hay **un solo vendedor**.
  - Meta: **10 cierres al mes** → 129 contactos nuevos al mes → 6 al día, suponiendo 60 % de conversión en cada paso (supuesto, no medido).
  - Ninguna conversión ni plazo está medido; no hay valor promedio de un negocio.
  - Todo el proceso salió de **un solo piloto interno**, presentado por la misma persona que lo vende. Ningún cliente externo ha pagado todavía.
  - Presupuesto de lanzamiento, costos y equipo: **no definidos**.

## Summary

**Veredicto: TODAVÍA NO (Not yet).** Lo calcula `compile.py` a partir de los números; no está escrito a mano. Fallan dos de cuatro pruebas:

- ✗ **El año 1 pierde ~70,0 millones COP** en la operación, con costos estimados y una rampa de 0 a 19 clientes.
- ✗ **Muy pocos compradores simulados compran:** 1 de 20 (5 %) con la oferta original y 3 de 20 (15 %) con la nueva; la barra es 25 %.
- ✓ Cada cliente deja 643.000 COP al mes (71 %) antes de los costos fijos.
- ✓ El equilibrio (18 clientes) cabe en la capacidad estimada (60).

**Qué tiene que cambiar, y qué paso lo cambia:** conseguir **3 clientes externos que paguen** (`/founder-launch`); con sus números reales, reemplazar los costos estimados y la rampa (`/founder-cfo`); y resolver la tensión de precio, porque las pymes aceptan ~450.000 por un módulo y el negocio necesita ~900.000 promedio (`/founder-pricing`).

**Qué es:** FREISDOM es un software en línea para que las pymes colombianas controlen caja menor, legalización de gastos, equipos y vehículos sin Excel. Es para dueños y gerentes de pymes de 100 a 600 activos, y entra primero por las que **acaban de tener un faltante o un problema de control**.

**En qué coinciden la junta y el panel:** el problema es real, pero **nadie confía en un software sin clientes**. La confianza fue el primer motivo para no comprar en las dos pruebas del panel, y los tres miembros de la junta pidieron clientes externos que paguen. También coinciden en el foco: un módulo y un tipo de cliente primero.
**En qué difieren:** la junta veía el piloto con datos del cliente como la mayor barrera; con la carga hecha por FREISDOM, esa objeción desapareció del panel. Lo que el panel agregó y la junta no vio: **el precio publicado espanta a las pymes pequeñas**.

**El riesgo más grande:** que no haya un primer cliente externo que pague. **Qué se hace:** la prueba de 3 pilotos pagados con el grupo «apagando incendios» (`launch.md`), antes de gastar más.

**Lo que hace falta para arrancar:** con los costos estimados, **~88,4 millones COP** de caja antes de que el negocio se pague solo. Con costos reales más bajos (por ejemplo, sin el vendedor en el arranque) esa cifra baja: hay que volver a correrla.

**Lo único que hay que hacer esta semana:** escribir la lista de 20 pymes que hayan tenido un faltante o un problema de control reciente y llamar a las 5 primeras con la tabla de precios en la mano.

> El panel es de compradores simulados y los números son proyecciones con costos estimados: los clientes reales y las cotizaciones reales los confirman. No es asesoría financiera, legal ni tributaria.

## What the board said

**Voto: 3 FUND IF (financiar con condiciones), 0 FUND, 0 PASS. Puntaje promedio: 3,7 / 10** (Offers 4 · Monopoly 3 · Product 4).

Nadie dijo que no, pero nadie lo financiaría tal como está hoy. El dolor es real; lo que falta es foco, precio y prueba.

### Riesgos que señaló más de un miembro (van primero)

1. **Falta de foco** (los tres). Seis módulos para diez industrias: no hay una frase que diga qué es, para quién y por qué gana.
2. **Cero prueba** (los tres). Ningún cliente externo ha pagado; todo viene de un piloto interno presentado por quien vende.
3. **No hay precio** (los tres). La etapa "Cotizado" no existe de verdad, y sin precio la única comparación es contra Excel, que es gratis.
4. **El piloto le cuesta trabajo al cliente** (Offers, Product). Cargar cientos de activos y entrar cada semana; "se enfrió" y "nadie lo asume adentro" son ese esfuerzo.
5. **Distribución sin números** (Offers, Monopoly). Un vendedor, conversiones del 60 % supuestas y ningún dato de cuánto cuesta conseguir un cliente.

### Donde la junta no está de acuerdo

- **El piloto con datos del cliente.** Para la lente Monopoly es la semilla de durabilidad (una vez cargados los datos, irse duele). Para Offers y Product es la mayor barrera de entrada. Las dos cosas pueden ser ciertas: el costo de cambio sirve solo si la carga se la hace FREISDOM al cliente.
- **Qué tan lleno está el mercado.** Monopoly es el más escéptico: cree que caja menor, legalizaciones y flota ya tienen ERP y herramientas de nicho, y no ve nada diez veces mejor. Es una sospecha, no un dato: lo responde `/founder-competitors`.

### Condiciones (lista de control para el resto del paquete)

- [ ] **Elegir un nicho:** una industria y un módulo líder, por escrito. → `/founder-competitors`, `/founder-consumer`
- [ ] **Propuesta en una frase**, probada con prospectos reales. → `/founder-consumer`, `/founder-marketing`
- [ ] **Mapa de competidores** con precios reales y la brecha concreta. → `/founder-competitors`
- [ ] **Precio publicado** antes de abrir pilotos nuevos. → `/founder-pricing`
- [ ] **Margen y costo de conseguir un cliente** contra el valor de un negocio. → `/founder-cfo`
- [ ] **Piloto sin esfuerzo:** FREISDOM carga los datos (desde su Excel) y el cliente ve un resultado el día uno; medir cuánto tarda. → `/founder-offer`, `/founder-ops`
- [ ] **Oferta completa:** garantía medible, bonos de puesta en marcha, urgencia real (cupos limitados por un solo vendedor). → `/founder-offer`
- [ ] **3 clientes externos que paguen**, con su resultado en cifras. → `/founder-launch`
- [ ] **Conversiones medidas en cada etapa** (el CRM interno ya lo permite).
- [ ] **Ventaja durable a 12 meses** nombrada: costo de cambio por datos, marca en el nicho o integraciones. → `/founder-plan`

### La versión más fuerte que ve la junta

No es la que está en el pitch hoy. La versión fuerte de FREISDOM no es "software de control para pymes": es **un módulo que resuelve el dolor más caro de una sola industria**, vendido con un precio publicado y un piloto donde el equipo de FREISDOM importa el Excel del cliente y le muestra su primer resultado el mismo día. Con tres clientes externos que paguen y puedan contar su resultado en cifras, el costo de cambio de tener los datos cargados empieza a trabajar a favor, y solo entonces tiene sentido abrir los otros módulos y la meta de 10 cierres al mes. Cuál módulo y cuál industria no lo sabe todavía nadie: es la primera pregunta que deben responder `/founder-competitors` y `/founder-consumer`.

## The competition

> Investigación del 6 de diciembre de 2026, con fuentes públicas. Los precios salen de las páginas de cada proveedor o de comparadores, y no están verificados con cotización: confírmalos antes de usarlos en una decisión. La columna «lema» quedó vacía porque no copié textualmente los lemas de cada página.

### El hallazgo en una frase

**Nadie vende los seis módulos de FREISDOM juntos para pymes, pero cada módulo por separado ya tiene un especialista colombiano barato, y la contabilidad la tienen Siigo y Alegra.** FREISDOM no entra a un mercado vacío: entra a pelear con especialistas por módulo y con Excel, que es gratis.

### Tabla (de más a menos directo)

| Competidor | Tipo | Precio publicado | Qué vende |
|---|---|---|---|
| [Kiaro](https://kiaro.co/) | Directo: caja menor y legalizaciones | No publicado | Legalización de gastos y caja menor con IA (lee la foto de la factura) |
| [Tickelia](https://tickelia.com/co/) | Directo: caja menor y legalizaciones | ~8 € por usuario/mes ([GetApp](https://www.getapp.com/finance-accounting-software/a/tickelia/)) | Gastos y legalización, conciliación con factura electrónica DIAN |
| [LogiXpense](https://glogic.com.co/logixpense/) | Directo: caja menor y legalizaciones | Desde US$4 por usuario/mes | Legalización de gastos y caja menor |
| [SmartAssets](https://smartassets.co/) | Directo: equipos/activos | Desde US$0,99 por activo | Inventario de activos con QR, NIIF, mantenimiento |
| [GIAcore](https://www.insercor.com/giacore-activos-fijos/) | Directo: equipos/activos | No publicado | Activos fijos, inventarios y mantenimiento |
| [Flota Inteligente](https://www.flotainteligente.com/) | Directo: móviles/flota | 8.000–14.000 COP por vehículo/mes; gratis 1 vehículo | Gestión de flota |
| [cloudFleet](https://blog.cloudfleet.com/precio-software-gestion-flotillas/) | Directo: móviles/flota | 18.000–22.000 COP por vehículo/mes, mínimo 180.000 COP | Gestión y mantenimiento de flotas |
| [CAC Móvil](https://cac.com.co/) | Directo: flota (transporte) | 23.999–44.999 COP por vehículo/mes | Control de flotas para transporte de pasajeros |
| [Siigo](https://www.siigo.com/) | Indirecto: ERP contable | Desde ~80.000 COP/mes ([Guía de Software](https://www.guiadesoftware.com/software/siigo)) | Contabilidad, facturación, nómina, inventario |
| [Alegra](https://alegra.com/colombia/) | Indirecto: ERP contable | 74.900–163.900 COP/mes ([blog de Alegra](https://blog.alegra.com/colombia/alegra-vs-siigo-colombia/)) | Contabilidad, facturación, POS, inventario |
| [Loggro](https://loggro.com/pymes/planes/) | Indirecto: ERP/POS | 43.990–60.990 COP/mes por caja | POS y gestión para pymes |
| Excel o papel | Sustituto | 0 | Lo que usa hoy la mayoría de los prospectos del CRM |
| El módulo que ya trae su ERP | Sustituto | Ya pagado | Caja menor o activos dentro de Siigo, Alegra o [Softpymes](https://soporte.softpymes.com.co/como-legalizar-gastos-por-pagar) |

No encontré competidores con precio publicado para los módulos de **producción** y **proyectos** orientados a pymes colombianas; hay ERP generales ([Odoo](https://www.odoo.com/es/pricing), [MRPeasy](https://www.mrpeasy.com/es/precios)) pero sin cifras en pesos en los resultados.

### Rangos de precio (lo comparable por módulo)

- **Caja menor y legalizaciones:** desde US$4 por usuario/mes (LogiXpense) hasta ~8 € por usuario/mes (Tickelia). Kiaro no publica.
- **Flota:** entre 8.000 y 44.999 COP por vehículo/mes; mediana de los que publican ~20.000 COP. Una pyme con 20 vehículos paga entre 160.000 y 450.000 COP/mes.
- **Activos/equipos:** desde US$0,99 por activo (SmartAssets).
- **ERP contable completo:** entre ~75.000 y ~190.000 COP/mes ([La República](https://www.larepublica.co/empresas/implementar-software-de-gestion-empresarial-puede-costar-desde-us-1-000-4511556) cita rangos de $28.750 a US$390 al mes).

**Lo que esto le dice al precio de FREISDOM:** un cliente que compare módulo por módulo verá precios bajos y por unidad (por usuario, por vehículo, por activo). Los dos negocios de ejemplo cotizados en $9,6 y $14,8 millones del CRM son datos inventados; si un precio así fuera anual, se compara con 2 a 5 especialistas juntos, y si fuera mensual, queda muy por encima de todo el mercado. Lo resuelve `/founder-pricing`.

### Mapa de posicionamiento

Ejes: **amplitud** (un módulo ↔ todo el control operativo) y **esfuerzo de arranque para el cliente** (bajo ↔ alto).

```
                    ESFUERZO DE ARRANQUE BAJO
                              │
  Kiaro, Tickelia,            │
  LogiXpense (foto de         │        ← hueco: amplio Y fácil de arrancar
  factura, por usuario)       │          (nadie aquí todavía)
  Flota Inteligente           │
  (gratis 1 vehículo)         │
UN MÓDULO ────────────────────┼──────────────────── TODO EL CONTROL
                              │
  SmartAssets, GIAcore        │   Siigo, Alegra (contable, no operativo)
  (etiquetar cada activo)     │   FREISDOM hoy: 6 módulos, piloto de 15
                              │   días con carga de datos por el cliente
                    ESFUERZO DE ARRANQUE ALTO
```

### Quejas de los clientes de la competencia

No leí reseña por reseña, así que no hay conteos firmes: **todos los temas son delgados** (menos de tres reseñas leídas cada uno).

1. **Soporte lento o malo** (Siigo y Alegra). Es el tema que más se repite en ambos. En Trustpilot, un usuario de Alegra: «Uso Alegra desde hace 2 años, siempre el servicio de soporte técnico fue malo, pero ahora es pésimo» ([Trustpilot](https://es.trustpilot.com/review/alegra.com?page=2)). En Capterra, servicio al cliente es la nota más baja de Alegra (3,7) ([Capterra](https://www.capterra.com/p/196363/Alegra-ERP/)), y hay reseñas de Siigo que dicen que el call center conoce poco el sistema ([Capterra](https://www.capterra.com/p/209269/Siigo/reviews/)).
2. **Importar desde Excel cuesta trabajo** (Siigo): una reseña de 3 estrellas se queja de tener que corregir datos en Excel antes de importarlos ([Capterra](https://www.capterra.com/p/209269/Siigo/reviews/)). En cambio, un usuario de Alegra valora poder cargar información por Excel ([Comparasoftware](https://www.comparasoftware.co/alegra-software-contabilidad)). **La carga inicial de datos le importa al comprador.**
3. **Usabilidad del reporte de gastos** (Tickelia): una reseña dice que la plataforma para enviar informes de gastos no es fácil de usar ([Capterra](https://www.capterra.com/p/180802/Tickelia/)).

### El hueco

**Control operativo amplio que arranque sin esfuerzo para el cliente, con soporte de una persona real.** La evidencia:

- Los especialistas cobran poco pero cubren un solo módulo; quien tiene caja menor, flota y equipos termina con tres herramientas o con Excel.
- Siigo y Alegra son contables, y su punto más débil según las reseñas es el soporte.
- La queja de importar datos desde Excel coincide con el riesgo número uno que vio la junta (el piloto le cuesta trabajo al cliente).

**Pero ojo:** que nadie junte los seis módulos no prueba que alguien lo quiera. Puede que el comprador prefiera el especialista barato de su dolor más grande. Eso lo prueba `/founder-consumer`. Y la junta pidió elegir **un** módulo de entrada; con este mapa, los dos con competencia más barata y visible son **flota** y **caja menor/legalizaciones**; **producción** y **proyectos** para pymes aparecen menos atendidos en esta búsqueda, aunque podría ser falta de resultados y no de competidores.

### La amenaza

- **Kiaro y Tickelia** ya están en caja menor y legalizaciones con IA y foto de factura: si FREISDOM entra por ese módulo, pelea contra un arranque más fácil que el suyo.
- **Siigo y Alegra** tienen la base de clientes pymes y podrían añadir un módulo de control operativo; para un cliente que ya les paga, sumar un módulo es más fácil que adoptar otro sistema.
- **Lo que no se copia fácil:** el piloto con los datos del cliente cargados por FREISDOM y el acompañamiento humano, si el soporte es mejor que el de los grandes.

## The buyer panel

**1 buy · 19 pass** (5% buy) out of 20 simulated buyers. Seed 705896, so the same cards can be dealt again.

These are simulated buyers, not customers. Use this to find objections and weak spots, then confirm the big ones with real people before you spend.

### By segment

| group | buyers | buy rate |
| --- | ---: | ---: |
| Pyme mediana (250 a 600 activos), gerente con junta o socios | 8 | 12% |
| Pyme pequeña (100 a 250 activos), el dueño decide todo | 8 | 0% |
| Pyme grande (600 a 900 activos), director administrativo que responde a gerencia | 4 | 0%  (thin) |

### By buying behaviour

| group | buyers | buy rate |
| --- | ---: | ---: |
| Apagando incendios | 3 | 33%  (thin) |
| Fiel a su Excel | 5 | 0%  (thin) |
| Cuida cada peso | 3 | 0%  (thin) |
| Quemado por un software anterior | 3 | 0%  (thin) |
| Delega en su gente | 3 | 0%  (thin) |
| Con el ERP contable de siempre | 3 | 0%  (thin) |

### By income

| group | buyers | buy rate |
| --- | ---: | ---: |
| $114,768,000 to $142,405,000 | 7 | 14%  (thin) |
| $142,405,000 and up | 7 | 0%  (thin) |
| under $114,768,000 | 6 | 0%  (thin) |

### Why they pass

| reason | buyers | in their words |
| --- | ---: | --- |
| trust | 8 | "Mi Excel lleva años funcionando y gerencia no me va a aprobar meter 600 o 900 activos en un sistema que ninguna empresa conocida usa. Además un piloto de 15 días cargando datos y entrando cada semana es trabajo extra para mi equipo, y yo paso medio día a la semana en planta." (P005) · "Ya pagué un sistema que nadie usó y el soporte desapareció; una empresa sin un solo cliente con caso publicado y que ni siquiera me dice el precio antes del piloto no me da confianza. Con Excel y la contadora el viernes la caja menor sale, mal que bien." (P006) |
| habit | 6 | "Mi Excel funciona más o menos y lo controlo yo; no voy a meter a mis jefes de área a cargar datos y entrar cada semana a un piloto de un software que nadie más ha usado y cuyo precio ni siquiera me dicen antes." (P002) · "Ya tengo Excel y el contador viene una vez al mes; meter otro sistema donde alguien tiene que entrar cada semana es una carga que en mi empresa nadie va a cumplir. Y ni siquiera me dicen el precio antes del piloto." (P003) |
| price | 3 | "Yo necesito controlar los vehículos y la caja menor, y para eso ya hay apps baratas que pago por vehículo y sé cuánto me cuestan desde el primer día. Aquí me piden hacer un piloto, meter mis datos y poner a alguien cada semana, y solo al final me dicen el precio; eso no lo hago sin saber cuánto vale." (P004) · "Me piden demo con mis datos, 15 días de piloto y que alguien entre cada semana, y solo al final me dicen cuánto cuesta. No le pongo horas de mi equipo a algo sin saber si me cabe en el presupuesto, y menos sin un solo cliente que lo respalde." (P013) |
| convenience | 2 | "El piloto me pide que mi contadora y mi jefe de operaciones carguen cientos de activos y entren cada semana, y ellos ya no dan abasto. Además nadie externo lo ha usado todavía, así que estaría poniendo a mi gente a hacer de conejillo de indias." (P015) · "Sí necesito control ya después del faltante, pero el piloto me pide que mi gente cargue los datos y entre cada semana, y no tengo a nadie libre para eso. Además no sé cuánto me va a costar hasta el final, y no hay ni un cliente que me diga que les funcionó." (P017) |

### Why they buy

| reason | buyers | in their words |
| --- | ---: | --- |
| need | 1 | "Después del faltante en caja menor y el vehículo sin mantenimiento, la junta me está pidiendo control ya, y un piloto de 15 días con mis propios equipos cargados no me cuesta nada probarlo. Si en el piloto mi gente de verdad lo usa, firmo los módulos de caja menor y vehículos, no todo." (P001) |

### What would flip a no

- Que un dueño de una pyme como la mía me cuente que lleva meses usándolo y que cuando algo falla le contestan rápido por WhatsApp, y que me digan el precio desde el principio.
- Un precio claro por vehículo o por activo publicado desde el principio, con un solo módulo barato (por ejemplo caja menor) y una empresa parecida a la mía que lo use y me lo recomiende.
- Un precio publicado por vehículo al mes, solo por el módulo de flota y caja menor, que quede por debajo de lo que pago hoy en las apps baratas.
- Hablar con dos o tres empresas colombianas de nuestro tamaño que ya lo usen hace meses, y ver el precio por escrito antes del piloto.
- Hablar con dos o tres gerentes de pymes como la mía que lo lleven usando más de seis meses, y ver el precio por escrito antes de arrancar el piloto, con salida sin penalidad si a los tres meses nadie lo usa.
- Hablar con dos o tres empresas parecidas a la mía que ya lo usen y me digan cómo les responde el soporte, y que ellos mismos carguen los datos en el piloto sin quitarle tiempo a mi gente.
- Hablar con una empresa parecida a la mía que lleve meses usándolo con vehículos en terreno, y tener el precio por escrito antes del piloto con salida sin costo si mi equipo no lo usa.
- Una tabla de precios por módulo y por cantidad de activos publicada desde el principio, y que el piloto sea solo con caja menor y legalización de gastos sin obligarme a cargar todos los activos.
- Hablar con el administrativo de una empresa de tamaño parecido que lo tenga andando hace meses, y que ustedes mismos carguen los datos en el piloto con un precio de referencia por escrito antes de empezar.
- Que se integre directo con mi contable para no digitar dos veces, y poder hablar con otra empresa de mi tamaño que lo lleve usando varios meses.
- Hablar con una empresa colombiana parecida a la mía (cientos de vehículos o equipos en terreno) que lo use hace meses, y tener un rango de precio por escrito antes de empezar el piloto.
- Una tabla de precios publicada antes del piloto, por módulo y por vehículo o activo, para calcular yo misma cuánto me sale con mis 400 activos.

Buyers say they would buy **1.0 times** in the first month on average.

20 buyers gave all four price answers. Run founder-pricing's van_westendorp.py on the answers folder.

## Pricing

> Las respuestas de precio vienen de **20 compradores simulados**: sirven para escoger qué probar, no son prueba. Los márgenes salen de `numbers.json`, cuyos costos son **estimados** (ver `cfo-sources.md`).

### 1. El precio: 900.000 COP al mes por el plan de tres módulos (sin IVA)

- **Dónde cae en el rango del panel** (`pricing-curve.md`): el rango aceptable va de **~306.000** (por debajo «no puede ser bueno») a **~2.500.000 COP/mes** (por encima casi nadie compra). 900.000 está justo en el punto de indiferencia (~893.000): tantos lo ven como ganga como lo ven caro. La mediana del «es una ganga» fue 700.000 y la de «se empieza a poner caro» 2.000.000.
- **Contra la competencia** (`competitors.md`): un ERP contable cuesta ~75.000 a ~190.000 COP/mes; una flota de 20 vehículos, 160.000 a 450.000 COP/mes; caja menor por usuario, desde ~US$4. Tres especialistas juntos para una pyme mediana pueden llegar a 500.000–900.000 COP/mes. **A 900.000 FREISDOM solo se justifica si reemplaza varias herramientas y trae la carga de datos y el soporte incluidos.** Como un solo módulo contra un especialista, pierde.
- **El margen que deja** (herramienta del CFO, con costos estimados):

| precio por cliente al mes | lo que deja cada cliente | clientes para no perder plata | resultado del año 1 |
|---:|---:|---:|---:|
| 450.000 | 193.000 | 59 | −115.914.000 |
| **900.000** | **643.000** | **18** | **−70.014.000** |
| 1.500.000 | 1.243.000 | 10 | −8.814.000 |

A 450.000 harían falta 59 clientes pagando solo para cubrir los costos fijos estimados: con un vendedor eso no se alcanza en años. **Por debajo de ~600.000 por cliente, este negocio no funciona con la estructura actual.**

### 2. La escalera

| plan | qué incluye | precio COP/mes | por qué subir |
|---|---|---:|---|
| **Arranque** | 1 módulo (caja menor y legalizaciones, o vehículos) · hasta 150 activos · carga inicial hecha por FREISDOM | 600.000 | Entrada para quien solo tiene un dolor |
| **Operación** | 3 módulos · hasta 500 activos · carga inicial · soporte por WhatsApp en horario hábil | 900.000 | Reemplaza 2 o 3 herramientas y el Excel |
| **Completo** | 6 módulos · activos ilimitados · reunión mensual de revisión de uso | 1.500.000 | Pyme grande con junta que pide informes |

Activos extra: cotizar por bloques. Los tres precios son **sin IVA**; en Colombia el software suele llevar IVA del 19 %: confírmalo con el contador.

### 3. La oferta de apertura

**Cupos fundadores: los 5 primeros clientes** pagan el plan Operación a 900.000 con el precio congelado 12 meses y la carga de datos gratis. Se acaba con el quinto contrato o el 31 de marzo de 2027, lo que pase primero. No es un descuento sobre un precio inflado: es el precio de lista con dos garantías extra.

### 4. Qué probar con compradores reales

- **Precio A: 900.000 vs. precio B: 1.200.000** por el plan Operación, en una página con la tabla publicada y un botón «Quiero un piloto». Se mide cuántas pymes piden el piloto con cada precio.
- En las llamadas del CRM, la mitad de los prospectos recibe la tabla de precios **antes** de la demo; la otra mitad, como hoy, al final. Si el avance de Contactado a Solución vista sube con la tabla antes, el precio escondido era el freno.

### 5. Las objeciones de precio del panel (para marketing)

1. «Aquí me piden hacer un piloto, meter mis datos y poner a alguien cada semana, y solo al final me dicen el precio; eso no lo hago sin saber cuánto vale.» (P004)
2. «No le pongo horas de mi equipo a algo sin saber si me cabe en el presupuesto, y menos sin un solo cliente que lo respalde.» (P013)
3. «Una tabla de precios publicada antes del piloto, por módulo y por vehículo o activo, para calcular yo misma cuánto me sale.» (lo que pide P013 para cambiar de opinión)

**La conclusión más fuerte del panel no es el número: es que el precio escondido hasta después del piloto espanta.** 19 de las 20 respuestas mencionan que el precio llega tarde o piden conocerlo antes del piloto.

### 6. Lo que cambió al mostrar el precio (re-prueba del panel)

Con la oferta nueva (`pitch.md`), los mismos 20 compradores vieron **precios concretos**, y su rango aceptable bajó mucho (`pricing-curve-v2.md`):

| punto | precio escondido (v1) | precio publicado (v2) |
|---|---:|---:|
| Por debajo «no puede ser bueno» | ~306.000 | ~200.000 |
| Menor resistencia | ~415.000 | ~255.000 |
| Indiferencia (ganga = caro) | ~893.000 | ~450.000 |
| Por encima casi nadie compra | ~2.502.000 | ~900.000 |

Cuando el precio era abstracto, los compradores aceptaban más; con números en la mano, **900.000 queda en el borde de lo que aceptan**. Y la escalera tuvo un defecto: cuatro compradores (P009, P012, P013, P016) quedaron obligados a subir de plan **por la cantidad de activos, no por los módulos que usan**, y eso los sacó.

**La tensión que nadie puede esconder:** el panel aguanta ~450.000 por un módulo; el negocio, con los costos fijos estimados, necesita ~900.000 promedio. A 600.000, cada cliente deja 343.000, el equilibrio sube a **33 clientes** y el año 1 pierde ~100,6 millones (herramienta del CFO). **Con esta estructura de costos, el precio que aceptan las pymes no alcanza.** Las salidas: bajar costos fijos en el arranque (el fundador vende y da soporte), o vender a pymes medianas y grandes que paguen el plan Operación.

**Precio revisado para probar con compradores reales:**

| plan | qué incluye | precio COP/mes |
|---|---|---:|
| Arranque | 1 módulo, **sin límite de activos** | 450.000 o 600.000 (probar las dos) |
| Operación | 3 módulos, sin límite de activos | 900.000 |
| Completo | 6 módulos y revisión mensual | 1.500.000 |

## The offer

> Método: la lente Offers (resumen de un marco publicado, en `../.claude/skills/founder-board/lenses.md`). Fuentes: las objeciones del panel (`panel/results.md`), las quejas de la competencia (`competitors.md`), las condiciones de la junta (`board.md`) y los costos estimados del CFO.

### 1. Los obstáculos del comprador (en sus palabras)

**Antes de comprar**
1. No me dicen el precio hasta después del piloto (19 de 20 compradores).
2. Nadie conocido lo usa; ¿quién más lo tiene?
3. Ya pagué un software que nadie usó.
4. Ya tengo Excel y funciona más o menos.
5. Tengo Siigo/Alegra; no quiero digitar dos veces.
6. Hay apps baratas por vehículo o por usuario.
7. Me obligan a pagar módulos que no necesito.
8. Tengo que justificarlo ante la junta o los socios.

**Durante el piloto**
9. Mi gente no tiene tiempo de cargar cientos de activos.
10. Alguien tiene que entrar cada semana y nadie lo va a hacer.
11. Mi gente no es de sistemas; vuelven al papel.
12. Mi Excel está desordenado; ¿quién lo arregla?
13. Si algo falla, ¿quién responde? El soporte colombiano es malo.

**Después**
14. Que en tres meses nadie lo abra y yo siga pagando.
15. Que la empresa desaparezca con mis datos.
16. Que me amarren con permanencia.
17. Que no me sirva para mostrarle algo a la junta.

### 2. Soluciones, puntuadas y recortadas

| obstáculo | solución | valor para el comprador (1-5) | costo de entregarla (1-5) | ¿entra? |
|---|---|:-:|:-:|---|
| 1 | Precio publicado desde la primera llamada | 5 | 1 | Sí |
| 9, 12 | Carga del Excel hecha por FREISDOM en 48 h | 5 | 3 | Sí: estimado 4–8 h de trabajo por cliente |
| 10, 11, 14 | Garantía: si al día 15 tu equipo no entra cada semana, no pagas | 4 | 2 | Sí |
| 7 | Piloto con un solo módulo, el que más duela | 4 | 1 | Sí |
| 13 | Soporte por WhatsApp, persona con nombre, < 4 h hábiles | 5 | 3 | Sí, **solo si se cumple** (medirlo) |
| 15, 16 | Mes a mes, sin permanencia; exportación de todos tus datos en Excel | 4 | 1 | Sí |
| 17 | Informe del día 15 listo para la junta | 4 | 2 | Sí |
| 2 | Clientes de referencia | 5 | — | **No se puede todavía**: no existen. Se reemplaza con honestidad («buscamos 5 fundadores») |
| 5 | Integración con Siigo/Alegra | 4 | 5 | No por ahora; una exportación compatible es el primer paso |
| 6 | Precio por vehículo para pymes pequeñas | 3 | 2 | A probar (ver `pricing.md`) |

### 3. La oferta armada

- **El núcleo:** «Sabes dónde está cada peso, equipo y vehículo de tu empresa en 15 días, sin que tu gente digite nada.»
- **Bono 1: carga sin digitar.** Nos mandas tu Excel, aunque esté desordenado, y en 48 horas está cargado. Mata la objeción número uno del piloto.
- **Bono 2: el informe del día 15.** Quién entró, qué se registró y qué se encontró, listo para la junta. Mata «no tengo cómo justificarlo».
- **Bono 3: tus datos son tuyos.** Exportación completa en Excel cuando quieras. Mata «¿y si desaparecen?».
- **Garantía:** si al día 15 tu equipo no está entrando cada semana, no pagas nada. Costo: el trabajo de carga de un piloto que no paga (estimado en `numbers.json` como parte de los 3 millones de «pilotos fundadores»). Con la tasa del panel v2 (3 de 20), **la mayoría de los pilotos podría no convertir**: el costo real de la garantía es el tiempo de la persona técnica, y por eso se limita a 5 pilotos a la vez.
- **Urgencia real:** 5 cupos fundadores con precio congelado 12 meses, hasta el 31 de marzo de 2027. Es real porque una persona técnica no puede cargar más de ~5 pilotos al tiempo.
- **Nombre:** «Control en 15 días, sin digitar».

### 4. La ecuación de valor, antes y después (1 a 10)

| elemento | antes | después | qué lo movió |
|---|:-:|:-:|---|
| Resultado soñado | 6 | 7 | El informe del día 15 lo vuelve concreto |
| Probabilidad percibida | 2 | 3 | La garantía; **sigue baja porque no hay clientes de referencia** |
| Tiempo hasta el resultado | 4 | 7 | Carga en 48 h y piloto con un solo módulo |
| Esfuerzo del comprador | 3 | 8 | Nadie digita; se paga solo si el equipo usa el sistema |

### 5. Re-prueba con el mismo panel (misma semilla, mismos 20 compradores)

| | oferta original | oferta nueva |
|---|---:|---:|
| Compran | **1 de 20 (5 %)** | **3 de 20 (15 %)** |
| Motivo principal para no comprar | Confianza (8), costumbre (6), precio (3), comodidad (2) | Confianza (9), costumbre (4), precio (4) |
| Rango aceptable de precio | ~306.000 a ~2.502.000 | ~200.000 a ~900.000 |

- **Lo que bajó:** desaparecieron las quejas de «no tengo gente para cargar» (comodidad: de 2 a 0) y de «el precio llega al final».
- **Lo que no se movió:** **la confianza.** Nueve de diecisiete siguen diciendo que no porque nadie conocido lo usa. Ninguna garantía la reemplaza: **la cura es un cliente real que pague y cuente su resultado.**
- **Lo que empeoró:** al ver el número, varios dicen que 600.000 o 900.000 es mucho, y el límite de activos por plan obligó a subir de plan a cuatro compradores. Ver `pricing.md` §6.
- **Quién compra ahora:** las tres compras son del grupo **«apagando incendios»** (tuvieron un faltante o un vehículo sin mantenimiento): 3 de 3. Ese es el primer cliente de FREISDOM.

Recordatorio: son compradores simulados; tienden a ser amables, así que el 15 % es un techo, no un pronóstico.

## The numbers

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

## Unit economics: FREISDOM (software de control operativo para pymes, suscripción mensual)

Every number below comes from the input file. Nothing is looked up or guessed.

### One cliente activo al mes

| line | per cliente activo al mes |
| --- | ---: |
| Price | $900,000.00 |
| Servidores y base de datos por cliente (ESTIMADO) | -$40,000.00 |
| Soporte: 2 horas al mes por cliente a 50.000 COP/h (ESTIMADO) | -$100,000.00 |
| Comisión del vendedor repartida en el mes, 10 % (ESTIMADO) | -$90,000.00 |
| Recaudo y facturación electrónica, ~3 % (ESTIMADO) | -$27,000.00 |
| **Contribution** (what each cliente activo al mes leaves to pay the fixed costs) | **$643,000.00** (71%) |

### The margin that matters

Fixed costs: $11,300,000 a month (Vendedor, con carga prestacional (ESTIMADO) $4,000,000, Desarrollo y soporte técnico, una persona (ESTIMADO) $6,000,000, Herramientas, dominio, correo, Supabase base (ESTIMADO) $500,000, Contador externo (ESTIMADO) $800,000).

- **Break-even: 18 cliente activo al mess a day.** Below that you lose money every month.
- **Profit margin at your plan** (30 a day): **30%** of every sale, after every cost.
- Capacity: 60 a day.

### Year 1, month by month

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

### What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 30% | 18 | -$70,014,000 |
| Price -10% | 22% | 21 | -$79,194,000 |
| Volume -20% | 19% | 18 | -$83,131,200 |
| Unit costs +15% | 25% | 19 | -$73,946,100 |

### Red flags

- Year 1 loses money on operations (-$70,014,000).
- The startup spend is not earned back within year 1.

## Marketing

> Basado en `panel/results.md` y `panel-v2/results.md` (compradores **simulados**), `competitors.md`, `offer.md`, `pricing.md` y `numbers.json` (costos estimados). Las frases del panel son investigación: **nunca se usan como testimonios** en anuncios.

### 1. A quién primero

El único grupo que compró en las dos pruebas es **«apagando incendios»**: pymes que **acaban de tener un problema** (un faltante en caja menor, un vehículo sin mantenimiento, un equipo perdido) y cuyo dueño o junta pide control ya. Compraron 1 de 3 con la oferta original y 3 de 3 con la nueva. Por tamaño, las pymes pequeñas y medianas compraron; las grandes (600–900 activos) no compraron en ninguna prueba.

### 2. Posicionamiento

Tres versiones:

1. **(Recomendada)** *Para el dueño o gerente de una pyme que acaba de descubrir un faltante en caja menor o un vehículo sin mantenimiento, FREISDOM es el control operativo que queda andando en 15 días sin que su gente digite nada, a diferencia del Excel que nadie revisa a tiempo o de una app por cada problema.*
   Evidencia: las 3 compras del panel v2 citan un faltante o un mantenimiento atrasado y la carga hecha por FREISDOM.
2. *Para pymes que controlan caja menor, gastos y vehículos en Excel, FREISDOM junta todo en un solo sistema con soporte de una persona real, a diferencia de Siigo o Alegra, que son contables.*
   Evidencia: el hueco de `competitors.md`; pero «un solo sistema» no movió a nadie en el panel.
3. *Para pymes que ya se quemaron con un software, FREISDOM cobra solo si tu equipo lo usa.*
   Evidencia: la garantía gustó, pero los «quemados» siguieron diciendo que no (0 de 3).

### 3. Canales

| canal | por qué sirve | costo aproximado | cómo saber si funcionó |
|---|---|---|---|
| **Contactos directos y referidos del contador** (elegido) | Los contadores externos ven los faltantes de caja menor primero; el panel menciona al contador en casi todos los casos | Tiempo del vendedor; una comisión de referido por cliente (definir) | Pilotos que llegan por contador |
| **LinkedIn y WhatsApp del vendedor** (elegido) | Gerentes y directores administrativos están ahí; el CRM ya mide 6 contactos al día | Tiempo; LinkedIn Sales Navigator tiene costo publicado en su página | Respuestas y demos por semana |
| **Búsqueda pagada en Google** (elegido, pequeño) | Quien tiene el problema busca «control caja menor empresa» o «software legalización de gastos» | Presupuesto de prueba (ver §5) | Costo por solicitud de piloto |
| Ferias y gremios (Fenalco, cámaras de comercio) | Buen alcance, pero lento y caro para un solo vendedor | Alto | — No por ahora |
| Instagram y TikTok | El comprador es un gerente B2B; no es ahí donde busca software | — | — No por ahora |
| Anuncios masivos en redes | Sin clientes de referencia, el anuncio promete algo que nadie puede confirmar | — | — No por ahora |

### 4. Campaña de 30 días

**Fecha de lanzamiento propuesta: lunes 1 de febrero de 2027** (ver `launch.md`). Calendario de −14 a +16 días:

| fecha | canal | qué sale |
|---|---|---|
| 18 ene | Web | Publicar la tabla de precios y el formulario «Quiero el piloto sin digitar» |
| 19 ene | WhatsApp | Mensaje a contactos actuales del CRM: «Ahora publicamos precios; buscamos 5 empresas fundadoras» |
| 20 ene | LinkedIn | Publicación del fundador: por qué FREISDOM publica sus precios (gancho 1) |
| 21–22 ene | Contadores | Llamar a 10 contadores externos de pymes; ofrecer el informe del día 15 como herramienta para sus clientes |
| 25 ene | LinkedIn | «Cómo se ve una caja menor descuadrada» (gancho 4) con un ejemplo inventado y marcado como ejemplo |
| 26 ene | Google | Arranca la campaña de búsqueda pequeña (3 palabras clave) |
| 27 ene | LinkedIn | Cómo funciona la carga sin digitar, con capturas (gancho 2) |
| 28–29 ene | Directo | 30 mensajes a gerentes de pymes medianas de 2 sectores elegidos |
| **1 feb** | Todos | **Lanzamiento:** abren los 5 cupos fundadores |
| 2–5 feb | Directo | Demos con el Excel del prospecto |
| 8 feb | LinkedIn | Qué es la garantía del día 15 y por qué existe (gancho 5) |
| 10 feb | WhatsApp | Seguimiento a quienes vieron la demo |
| 12 feb | LinkedIn | Detrás de cámaras: la persona que carga los datos y contesta el WhatsApp (gancho 7) |
| 15 feb | Interno | Revisión: pilotos abiertos, uso, costo por solicitud |
| 16 feb | LinkedIn | «Somos nuevos: esto es lo que te prometemos y lo que no» (gancho 3) |
| 17 feb | Contadores | Segunda ronda con los contadores que respondieron |

Cuando no haya nada nuevo: mostrar el proceso real (cómo se cargó un Excel, cómo se ve el informe del día 15 con datos de ejemplo, qué se arregló esta semana).

**Los diez ganchos** (cada uno responde una objeción del panel):
1. «Te decimos el precio antes de que nos digas tu nombre: 900.000 al mes por tres módulos.» (precio escondido)
2. «Mándanos tu Excel, aunque esté desordenado. En 48 horas está cargado.» (no hay gente para cargar)
3. «Somos nuevos. Buscamos 5 empresas fundadoras, no miles de clientes.» (nadie lo usa)
4. «¿Cuánto falta en tu caja menor? La mayoría se entera a fin de mes.» (el que apaga incendios)
5. «Si al día 15 tu gente no lo está usando, no pagas.» (otro software que nadie abre)
6. «Mes a mes. Te vas cuando quieras y te llevas tus datos en Excel.» (miedo a amarrarse)
7. «Te contesta una persona, con nombre, por WhatsApp.» (mal soporte de los grandes)
8. «Un módulo, el que más te duela. Los demás, cuando quieras.» (pagar lo que no uso)
9. «El informe del día 15 está listo para tu junta.» (justificarlo ante socios)
10. «Tu contador va a dejar de cuadrar la caja menor el viernes en la tarde.» (el hábito del Excel)

### 5. Presupuesto y números

- **Presupuesto de prueba del primer mes (ESTIMADO, para decidir):** 1.500.000 COP en Google Ads + tiempo del vendedor + comisión de referido a contadores por cliente cerrado. No está en `numbers.json`: si se aprueba, agregarlo a la inversión inicial y volver a correr `/founder-cfo`.
- **Lo máximo que se puede pagar por conseguir un cliente:** cada cliente deja **643.000 COP al mes** (CFO, a 900.000). El panel dice **1 compra en el primer mes** por comprador que compra. Si un cliente se queda en promedio 12 meses (**supuesto**, no medido), deja ~7,7 millones; pagar hasta un tercio de eso por conseguirlo (**~2,5 millones**) deja margen. Con clientes que se queden 6 meses, el tope baja a ~1,3 millones.
- **Los tres números de cada semana:**

| número | nivel que exige cambiar algo |
|---|---|
| Solicitudes de piloto por semana | Menos de 2 en dos semanas seguidas: cambiar el mensaje o el canal |
| Pilotos con alguien entrando cada semana al día 7 | Menos de la mitad: revisar la carga y la capacitación |
| Pilotos que pagan al día 15 | Menos de 1 de cada 3: volver a `/founder-offer` o `/founder-pricing` |

Reglas: nada de reseñas, cifras de clientes ni logos falsos; la frase «somos nuevos» va en todo hasta que haya clientes reales.

## Brand

> El nombre **FREISDOM ya existe y está en uso** (producto, herramienta comercial, colores en `app/globals.css`). Este documento no propone cambiarlo: propone cómo llamar a la **oferta**, revisa los riesgos del nombre y deja la voz y el look por escrito. No es asesoría legal sobre marcas.

### 1. El nombre: qué revisar antes de invertir en él

| revisión | cómo hacerla | estado |
|---|---|---|
| Marca registrada en Colombia | Buscar «FREISDOM» en el [SIPI de la Superintendencia de Industria y Comercio](https://sipi.sic.gov.co/) en las clases **9** (software descargable) y **42** (software como servicio). Si no está registrada a tu nombre, solicitarla. | **Pendiente: tú.** No se pudo consultar desde aquí. |
| Parecido con otras marcas | En la misma búsqueda, probar variantes: «FREEDOM», «FREISDOM», «FREE SDOM». «Freedom» es una palabra muy usada en software; un examinador podría ver confusión. | Pendiente |
| Dominio | Revisar en un registrador (por ejemplo [GoDaddy](https://www.godaddy.com/) o [.CO](https://www.go.co/)) si `freisdom.com`, `freisdom.co` y `freisdom.com.co` están libres o a tu nombre. Desde aquí ninguno respondió a la consulta de nombres, pero eso **no prueba** que estén libres. | Pendiente |
| Redes | Revisar `@freisdom` en Instagram, LinkedIn (página de empresa), YouTube y TikTok. Para un software B2B, **LinkedIn y WhatsApp Business importan más que TikTok**. | Pendiente |
| Confusión con competidores | Ninguno de los competidores de `competitors.md` usa un nombre parecido. | Revisado: sin conflicto |

Nada de esto queda registrado hasta que tú lo registres; un abogado de marcas confirma la búsqueda.

**La pronunciación es el riesgo práctico:** «FREISDOM» se puede leer «freis-dom» o «fríi-dom». En ventas por teléfono, decirlo y deletrearlo igual siempre («FREISDOM, con S antes de la D»).

### 2. El nombre de la oferta (no de la empresa)

Tres candidatos para el paquete de `offer.md`:

1. **«Control en 15 días, sin digitar»** (recomendado): dice el resultado, el plazo y quita la objeción número uno (la carga de datos). Funciona en una llamada.
2. **«Piloto sin digitar»**: más corto; pierde el resultado.
3. **«Tu caja menor bajo control en 15 días»**: más concreto, sirve si se entra solo por caja menor.

### 3. Promesa, lema y voz

- **Promesa en una línea:** *Sabes dónde está cada peso, cada equipo y cada vehículo de tu empresa, sin que tu gente digite nada para empezar.*
- **Lemas (3 opciones):** «Control sin Excel.» · «Tu operación, en orden.» · «Lo que se mide, no se pierde.»
- **La voz, en tres adjetivos:**

| adjetivo | sí | no |
|---|---|---|
| **Directa** | «El plan Operación cuesta 900.000 al mes, sin IVA.» | «Contáctanos para conocer nuestros planes personalizados.» |
| **Cercana** | «Te contesta una persona por WhatsApp.» | «Nuestro equipo de soporte multicanal está a tu disposición.» |
| **Honesta** | «Somos nuevos: los 5 primeros clientes son los fundadores.» | «Miles de empresas confían en nosotros.» |

**Antes y después** (de `pitch-v1.md`):
- Antes: «El precio se cotiza por escrito al terminar el piloto, según los módulos y la cantidad de activos.»
- Después: «Operación: 900.000 al mes por tres módulos. Lo sabes desde la primera llamada.»

### 4. El look, como brief

- **Colores** (los de la marca hoy, en `app/globals.css`):

| color | hex | para qué | contraste (WCAG) |
|---|---|---|---|
| Morado | `#6C2BD9` | Color principal, botones, logo | Texto blanco encima: 7,0:1 (pasa AA y AAA) |
| Azul | `#1E40AF` | Enlaces, datos, gráficos | Texto blanco encima: 8,7:1 (pasa AA y AAA) |
| Tinta | `#1A1626` sobre fondo `#FAF9FC` | Texto | 16,9:1 |

  El README dice que **falta el hex exacto de la marca**: si hay un manual previo, sus valores mandan sobre estos.
- **Tipografía:** [Inter](https://fonts.google.com/specimen/Inter) para textos y números (gratuita, licencia OFL), y la misma en negrita para títulos. Es legible en tablas y en celular, que es donde el cliente verá el sistema.
- **Logo, como brief:** que diga «orden y control», no «libertad» (el nombre ya lo dice). Debe leerse a 32 px como ícono de la app y de WhatsApp, en una factura en blanco y negro y en una presentación. Evitar: candados, escudos y engranajes (todos los competidores los usan), degradados morados. Si quieres, genero conceptos con una herramienta de imágenes; serían conceptos, no un logo terminado.
- **Los primeros cinco puntos de contacto:**
  1. **La página web:** la tabla de precios visible arriba, el botón «Quiero el piloto sin digitar» y la frase «Somos nuevos: buscamos 5 empresas fundadoras».
  2. **El primer mensaje de WhatsApp:** presentación, precio y una pregunta: «¿Qué te duele más: la caja menor, los vehículos o los equipos?».
  3. **La confirmación del piloto:** qué Excel mandar, cuándo estará cargado (48 h) y quién es su persona de soporte, con nombre.
  4. **El informe del día 15:** cuántas personas entraron, qué se registró y qué se encontró (un faltante, un mantenimiento atrasado). Es lo que el gerente le muestra a su junta.
  5. **La respuesta a la primera queja:** en menos de 4 horas hábiles, por la misma vía, con el nombre de quien responde y la fecha en que queda resuelto.

## Operations

> Cómo se corre FREISDOM en el día a día con **un vendedor y una persona técnica** (lo que supone `numbers.json`). Los costos aquí repiten los estimados del CFO; donde una cifra solo sale de una cotización, está en «Preguntas abiertas». No es asesoría legal.

### 1. El ciclo de cada semana

Un negocio de software no tiene «apertura y cierre» de tienda: tiene un ciclo por cliente. Los pasos que **el cliente ve** van marcados con 👁.

1. Prospección: 6 contactos nuevos al día (meta actual del CRM, `docs/proceso.html`).
2. 👁 Primera llamada: decir el precio y preguntar qué duele más.
3. 👁 Demo con sus datos (si mandó Excel) o con datos de ejemplo de su sector.
4. 👁 Recibir su Excel → **carga hecha por FREISDOM en 48 horas** (nuevo en la oferta).
5. 👁 Piloto de 15 días con un módulo: revisión de uso los días 3, 7 y 12.
6. 👁 Informe del día 15 y decisión (paga o no paga, según la garantía).
7. 👁 Cliente activo: soporte por WhatsApp, revisión mensual de uso, factura electrónica.
8. Cada viernes: actualizar el CRM, revisar conversiones por etapa y clientes con poco uso.

### 2. Proveedores y herramientas

| necesidad | opciones | precio | nota |
|---|---|---|---|
| Base de datos y autenticación | [Supabase](https://supabase.com/pricing) (ya en uso) | Plan Pro publicado desde US$25/mes más uso | Confirmar en la página de precios y con la factura real |
| Alojamiento de la app | [Vercel](https://vercel.com/pricing) | Plan Pro publicado desde US$20 por miembro/mes | Confirmar en la página de precios |
| WhatsApp para soporte | [WhatsApp Business](https://business.whatsapp.com/) (app gratuita) o su API (cobro por conversación) | La app es gratis; la API cobra según país y tipo | Empezar con la app y un número de soporte |
| Facturación electrónica DIAN | Siigo, Alegra o el facturador gratuito de la [DIAN](https://www.dian.gov.co/) | Ver `competitors.md` para Siigo y Alegra | Pedir cotización |
| Recaudo | Pasarelas colombianas (por ejemplo Wompi, PayU, Mercado Pago) | Comisión por transacción publicada por cada una | Cotizar; en `numbers.json` va un estimado de ~3 % |

Si alguna tarifa real difiere de `numbers.json`, cámbiala y vuelve a correr `/founder-cfo`.

### 3. Personas

| rol | quién | horas | carga en el arranque (1 a 10 clientes) |
|---|---|---|---|
| Ventas | Vendedor (hoy uno) | Lunes a viernes | Prospección, demos, seguimiento del piloto |
| Carga de datos y soporte | Persona técnica | Lunes a viernes, WhatsApp de 8 a. m. a 6 p. m. | Cargar cada Excel (estimado: 4 a 8 horas por cliente; **medirlo**), responder en menos de 4 horas hábiles |
| Desarrollo | La misma persona técnica | El tiempo que sobre | Importador de Excel, tabla de precios, arreglos |

**El cuello de botella es la persona técnica:** carga datos, da soporte y desarrolla. Con más de ~5 pilotos al mismo tiempo no alcanza. Los costos de nómina más allá del salario (prestaciones, seguridad social) los confirma el contador.

### 4. Rutinas (una página cada una)

**A. Carga de datos del piloto (48 horas)**
1. Recibir el Excel del cliente por correo o WhatsApp y confirmar recibido en menos de 1 hora.
2. Revisar columnas: nombre del activo, tipo, ubicación, responsable, valor. Si falta algo, preguntar una sola vez, con la lista completa.
3. Cargar con el importador (o a mano mientras no exista) y registrar cuánto se tardó.
4. Revisar 10 registros al azar contra el Excel.
5. Enviar al cliente: usuario, enlace, «tus 10 primeros activos se ven así» (captura) y la fecha de la primera revisión.

**B. Revisión de uso del piloto (días 3, 7 y 12)**
1. Mirar en el sistema quién entró y qué registró.
2. Si nadie entró: llamar ese día al usuario real (no al gerente) y hacer una sesión de 20 minutos.
3. Anotar en el CRM la respuesta a «¿hay alguien entrando cada semana?».

**C. Queja o falla**
1. Responder en menos de 4 horas hábiles con nombre propio.
2. Decir qué pasó, qué se hace y para cuándo.
3. Si es una falla del sistema: arreglar o dar una salida temporal ese mismo día.
4. Registrar la queja y su causa; revisarlas los viernes.

**D. Cierre del piloto (día 15)**
1. Enviar el informe: quién entró, qué se registró, qué se encontró.
2. Preguntar: «¿Seguimos?». Si el equipo no está entrando cada semana, aplicar la garantía sin discutir.
3. Si sigue: contrato mes a mes, factura y fecha de la revisión mensual.

### 5. Licencias, permisos y obligaciones (para confirmar con un profesional)

- **Registro de la empresa y RUT:** [Cámara de Comercio](https://www.ccb.org.co/) y [DIAN](https://www.dian.gov.co/).
- **Facturación electrónica:** obligatoria para la mayoría de empresas; ver [DIAN](https://www.dian.gov.co/).
- **Protección de datos personales (Ley 1581 de 2012):** FREISDOM guarda datos de empleados de sus clientes (responsables de activos, quienes legalizan gastos). Hace falta política de tratamiento de datos, autorización y, según el tamaño, registro de bases de datos ante la [SIC](https://www.sic.gov.co/). **Es el punto legal más importante para un software así.**
- **Contrato de servicio:** términos de uso, nivel de soporte prometido (las 4 horas), qué pasa con los datos al terminar (exportación en Excel) y la garantía del piloto.
- **IVA del software:** confirmar con el contador si el servicio lleva IVA del 19 %.

Las reglas cambian y dependen del caso: confírmalas con la autoridad o un abogado.

### 6. Registro de riesgos

| riesgo | probabilidad | gravedad | plan |
|---|---|---|---|
| La persona técnica se enferma o se va | Media | Muy alta | Documentar la carga de datos y el despliegue; tener un contratista de respaldo |
| Más pilotos de los que se pueden cargar en 48 h | Media | Alta | Máximo 5 pilotos al tiempo (coincide con los cupos fundadores) |
| El cliente no usa el sistema en el piloto | Alta | Alta | Revisiones de los días 3, 7 y 12 con el usuario real |
| Se cae Supabase o Vercel | Baja | Alta | Copias de seguridad diarias; aviso al cliente en menos de 1 hora |
| Fuga de datos de un cliente | Baja | Muy alta | Revisar las políticas RLS (ya existen en el CRM); auditoría antes del primer cliente |
| El soporte no cumple las 4 horas | Media | Alta | Medirlo desde el primer cliente; no prometer menos tiempo del que se cumple |
| Precio demasiado alto para pymes pequeñas | Alta | Media | El panel lo dice: entrar por pymes medianas primero |
| Siigo o Alegra lanzan algo parecido | Baja | Alta | Ganar por la carga de datos y el soporte, no por funciones |
| El vendedor no llega a 6 contactos diarios | Media | Alta | Revisar la meta del CRM cada semana |
| Un cliente pide su plata después de la garantía | Baja | Media | Contrato claro: la garantía solo aplica al día 15 |

### Preguntas abiertas (solo tú o un proveedor las responden)

- ¿Cuánto tarda de verdad cargar el Excel de un cliente? (cambia la capacidad y el costo)
- ¿Cuál es la factura real de Supabase y Vercel hoy?
- ¿Quiénes son hoy el vendedor y la persona técnica, y cuánto ganan?
- ¿La empresa ya tiene RUT, facturación electrónica y política de datos?

## Launch plan

> Fechas propuestas desde hoy, 6 de diciembre de 2026. Ajústalas a tu calendario real. Dueños: **F** = fundador, **V** = vendedor, **T** = persona técnica.

### 1. La prueba antes de gastar: 3 pilotos pagados

Antes de contratar a nadie más o gastar la inversión inicial completa, vender **3 pilotos a empresas externas con el precio publicado**.

- **La línea de éxito, escrita antes de empezar:** de **20 prospectos** del grupo «apagando incendios» contactados con la tabla de precios, **al menos 3 aceptan el piloto** y **al menos 1 paga** al día 15, entre el 18 de enero y el 31 de marzo de 2027.
- **Comparación con el panel:** el panel simulado dio 15 % con la oferta nueva (3 de 20). Si los reales quedan muy por debajo (0 o 1 piloto de 20), **creerle a los reales** y volver a `/founder-offer` o `/founder-pricing` antes de seguir.
- **Qué se mide en cada piloto:** horas reales de carga de datos, si alguien entra cada semana y si paga al día 15. Esos tres números reemplazan los estimados de `numbers.json`.

### 2. La cuenta regresiva

| semana | tarea | dueño | fecha límite | ruta crítica |
|---|---|---|---|:-:|
| 7–11 dic | Confirmar marca «FREISDOM» en el SIPI de la SIC, dominio y redes (`brand.md`) | F | 11 dic | |
| 7–18 dic | Política de tratamiento de datos y contrato de servicio con garantía (`ops.md`) | F + abogado | 18 dic | **Sí** |
| 7–18 dic | Revisar RUT, facturación electrónica e IVA del software con el contador | F | 18 dic | **Sí** |
| 14 dic–8 ene | Importador de Excel en el producto (o plantilla y carga manual mientras tanto) | T | 8 ene | **Sí** |
| 14 dic–8 ene | Tabla de precios en el producto y en la web | T | 8 ene | **Sí** |
| 11–15 ene | Probar la carga con un Excel real de prueba y medir el tiempo | T | 15 ene | **Sí** |
| 11–15 ene | Número de WhatsApp de soporte y respuesta en < 4 h hábiles probada una semana | T | 15 ene | |
| 11–15 ene | Elegir 2 sectores de entrada y armar la lista de 20 prospectos «apagando incendios» | V | 15 ene | |
| 18 ene | Arranca la campaña de −14 días (`marketing.md`) | V | 18 ene | |
| 25–29 ene | **Ensayo:** carga y piloto completo con una empresa amiga o el piloto interno | F + T | 29 ene | **Sí** |
| **1 feb** | **Lanzamiento: abren los 5 cupos fundadores** | Todos | 1 feb | |

**La ruta crítica** es el importador de Excel y el contrato con la garantía: si se atrasan, se atrasa el lanzamiento, porque la oferta entera se basa en «sin digitar» y «no pagas si no lo usan».

### 3. El día del lanzamiento (lunes 1 de febrero de 2027)

| hora | quién | qué |
|---|---|---|
| 8:00 | T | Revisar que la web, el formulario y el WhatsApp funcionen |
| 8:30 | F | Publicación en LinkedIn: «Hoy abrimos 5 cupos fundadores» |
| 9:00–12:00 | V | Llamadas y WhatsApp a los 20 prospectos de la lista, con la tabla de precios |
| 9:00–18:00 | T | Responder el WhatsApp de soporte en menos de 1 hora ese día |
| 14:00 | F + V | Llamar a los 10 contadores contactados en enero |
| 17:30 | Todos | Revisión de 15 minutos: solicitudes, demos agendadas, problemas |

**Si algo se rompe** (riesgos en `ops.md`): si se cae la web, mandar la tabla de precios en PDF por WhatsApp; si llega más de un Excel el mismo día, decir la fecha real de carga en vez de prometer 48 horas.

### 4. Los primeros 30 días

| número | de dónde sale | nivel que exige cambiar algo |
|---|---|---|
| Solicitudes de piloto por semana | CRM | < 2 por semana dos semanas seguidas |
| Horas de carga por cliente | Registro de la persona técnica | > 8 horas: simplificar la plantilla |
| Pilotos con uso semanal al día 7 | El sistema | < 50 % |
| Pilotos que pagan al día 15 | Facturación | < 1 de cada 3 |
| Clientes activos contra el equilibrio | CFO: 18 clientes a 900.000 | Muy por debajo de la rampa supuesta en `numbers.json` |

**Revisiones:**
- **Día 7 (8 feb):** ¿llegan solicitudes? ¿El mensaje del precio publicado funciona en las llamadas?
- **Día 14 (15 feb):** ¿cuántas horas toma de verdad cargar un Excel? ¿Alguien entra cada semana?
- **Día 30 (3 mar):** ¿pagó alguien? Actualizar `numbers.json` con los datos reales, volver a correr `/founder-cfo` y `/founder-plan`, y decidir si se sigue, se cambia el precio o se cambia el sector.

_The panel is simulated buyers and the numbers are projections from your inputs. Confirm demand with real customers and costs with real quotes before you spend. Not financial, legal or tax advice._
