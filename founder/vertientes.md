# ¿Ramificar FREISDOM en vertientes?

14 de diciembre de 2026. Pregunta del fundador: «¿es mejor ramificar la empresa y crear vertientes?».
Mirada: las tres lentes de la junta (Ofertas, Monopolio, Producto), aplicadas por un solo asesor, sin sub-agentes. Las lentes aplican marcos publicados y no hablan por sus autores.

**Convenciones:** **SUPUESTO** = estimado, nadie lo ha medido. **SIMULADO** = viene del panel de compradores simulados. Todo lo demás sale de los archivos de `founder/` o del código.

Fuentes: `board.md`, `junta-3.md`, `junta-4.md`, `hoja-maestra.md`, `idea.md`, `competitors.md`, `competitors-v2.md`, `offer.md`, `pricing.md`, `cfo.md`, `aval-fondo.md`, `paso-0/codigo-freisdom.md`, `/home/user/freisdom/comercial/lista-corta.md`, el código de `freisdom-copia` y los repos de contaia.

---

## 1. Respuesta directa

**Después, no ahora.** Hoy hay cero clientes que paguen y cero contadores contactados; ramificar reparte lo único escaso: las horas del fundador.
**Primero, profundizar:** un módulo, un sector, un canal, hasta 3 pilotos pagados y entregados (regla del 31 de marzo de 2027).
**La primera vertiente que vale la pena** es el mismo módulo en un segundo sector, no un producto nuevo ni una marca nueva. Se abre con datos, no con ganas.

---

## 2. Por qué no ahora (en cifras)

- Equilibrio: **27 clientes**. La rampa SUPUESTA llega a 19 al mes 12. El año 1 pierde 83,5 M (`cfo.md`).
- Fundador a medio tiempo. Capacidad: **2 arranques al mes** (`idea.md`). Ya no alcanza para soporte + arranques con 19 clientes (`aval-fondo.md`).
- La junta lo dijo tres veces: el riesgo n.º 1 fue **falta de foco** (`board.md`). El puntaje subió (3,7 → 4,3 → 4,7) solo cuando se cortó a un módulo.
- Ante el Fondo Emprender se comprometió **≥ 80 % de clientes dentro del nicho** (`aval-fondo.md`, condición 8). Ramificar antes de radicar rompe ese indicador.
- `hoja-maestra.md` prohíbe decir que FREISDOM «tiene otros módulos en el año 1» o «usa IA». Una vertiente hoy obliga a romper la hoja maestra.

Lo que sí está a favor de ramificar **después**: el código ya trae mucho (≈ 72 carpetas de pantallas en `freisdom-copia/app`). Esa es una ventaja guardada, no una razón para venderla ya.

---

## 3. Las opciones de vertiente

Puntaje 1–10 por lente, **leído hoy** (diciembre 2026, cero clientes). La columna «Después» dice cuánto subiría si se cumple la condición de la sección 4. Costos: SUPUESTOS salvo donde se cita.

### A. Por sector: el mismo módulo en otra industria

- **Qué es:** «Cuadre en 15» para un segundo sector con inventario y activos fijos: salud (IPS, clínicas), comercio e industria con mercancía, colegios, propiedad horizontal grande.
- **A quién:** gerente administrativo y financiero de pyme mediana; lo recomienda el mismo contador o revisor fiscal.
- **Qué ya existe en el código:** todo el módulo (`moviles` ~8.600 líneas, `inventario` ~2.700, `activos-fijos` ~840, `inventarios` ~650, `kardex` ~340). Es el mismo producto con otra plantilla.
- **Costo:** bajo. Una plantilla de carga por sector y una lista corta nueva con Croma (como `lista-corta.md`). SUPUESTO: 10–20 h del fundador.
- **Riesgo:** medio. Salud ya tiene firma especialista (RCM nació en sector público y hospitales, `competitors-v2.md`). Comercio tiene Siigo con conteo físico. Diluye el caso de éxito si se abre antes de tener 3 en construcción.
- **Puntaje hoy:** Ofertas 4 · Monopolio 4 · Producto 6. **Después:** 7 · 6 · 7.
- **Veredicto:** la mejor primera vertiente. Pero no antes de la condición.

### B. Por producto: vender otros módulos que ya están en el código

| Módulo | Qué hay en el código | Competencia (`competitors.md`) | Ofertas · Monopolio · Producto |
|---|---|---|---|
| Caja menor y legalizaciones | `caja-menor` ~560, `legalizaciones` ~1.270 + admin/usuario | Kiaro, Tickelia, LogiXpense, desde US$4/usuario, con foto de factura e IA | 3 · 2 · 3 |
| Flotas | `flotas` ~440 | Flota Inteligente (gratis 1 vehículo), cloudFleet 18–22 mil/vehículo | 3 · 2 · 3 |
| Contabilidad, facturación, BI, nómina | `contabilidad` ~330, `bi` ~480; `facturacion` y `nomina` son de 13 líneas (redirección o vacías) | Siigo, Alegra, World Office desde ~75 mil/mes | 2 · 1 · 2 |
| Equipo menor y herramienta de obra | `equipos` ~770, `mantenimiento-predictivo` ~590 | SINCO M&E, Hilti ON!Track | 4 · 4 · 5 |

- **Qué es:** abrir líneas por módulo, cada una con su precio.
- **A quién:** el mismo cliente (venta cruzada) o clientes nuevos de cada módulo.
- **Costo:** alto en horas: cada módulo pide oferta, precio, soporte, pruebas y garantía propios. Las pantallas existen, pero nadie ha probado que funcionen de punta a punta (el Paso 0 solo revisó el módulo de inventario).
- **Riesgo:** alto. Cada módulo pelea con un especialista barato. Es volver a la versión que la junta castigó (seis módulos, diez industrias).
- **Excepción con sentido:** equipo menor y herramienta de obra es **extensión del mismo módulo** para constructoras (es un activo que se pierde en obra). Entra como peldaño o bono del cliente que ya paga, no como vertiente.

### C. Por canal: contadores, revisores fiscales, firmas

- **Qué es:** un programa formal para firmas pequeñas de contadores: referido (ya existe, 10 % del primer año) y, más adelante, socio que entrega el servicio con su propio equipo.
- **A quién:** firmas que llevan contabilidad o revisoría a varias constructoras (`plan-contadores.md`).
- **Qué ya existe:** `comisiones` (~300 líneas), `terminos-referidos.md`, el CRM con «Referidores».
- **Costo:** bajo como referido. Medio como socio que entrega (capacitación, manual, control de calidad).
- **Riesgo:** independencia. El revisor fiscal de la empresa referida **no** puede cobrar comisión (`idea.md`). Un socio que entrega mal quema la marca.
- **Puntaje hoy:** Ofertas 6 · Monopolio 6 · Producto 5.
- **Veredicto:** no es una vertiente: es **el canal del negocio actual**. Se trabaja ya (30 contactos al 18 dic). El modelo «socio que entrega» se piensa cuando haya 10 clientes y falte capacidad.

### D. Servicio de toma física hecho por personas

- **Qué es:** FREISDOM manda gente a contar (como INFIS, Proinventarios, RCM).
- **A quién:** la pyme que no tiene personal para contar.
- **Qué ya existe:** el software de conteo (`moviles/[id]/inventario`), el acta en PDF, fotos, QR.
- **Costo:** alto y variable. Personal, transporte, pólizas (nadie las ha cotizado, `aval-fondo.md`). SUPUESTO: un conteo de 500 activos en obra son 2–3 personas por 1–2 días.
- **Riesgo:** alto. Choca con la hoja maestra («FREISDOM no cuenta por el cliente»). Convierte un SaaS en una cuadrilla, con margen de servicio y sin costo de cambio. Las firmas de inventario ya lo hacen.
- **Puntaje hoy:** Ofertas 6 · Monopolio 3 · Producto 4.
- **Veredicto:** solo como **complemento pagado por hora** («conteo asistido»), cuando las horas reales de los pilotos estén medidas y bajo 30 h por arranque (`junta-3.md`). Nunca como línea propia.

### E. contaia como marca separada de IA contable

- **Qué es:** una segunda marca de IA para contadores.
- **A quién:** contadores y firmas (el mismo canal de FREISDOM).
- **Qué ya existe:** **nada de producto.** `/home/user/contaia2` es un repo vacío (sin un solo commit). El repo `contaia` solo tiene el paquete de skills Founder (1 commit). Ni idea escrita, ni cliente, ni precio.
- **Costo:** alto. Otra marca, otro dominio, otro registro en la SIC, otro producto desde cero, otro discurso de venta.
- **Riesgo:** muy alto. La IA contable ya la venden Siigo, Alegra, Kiaro (`competitors.md`). La hoja maestra prohíbe decir que FREISDOM usa IA en el año 1. Y le habla al **mismo contador** al que el fundador le pide referidos: dos mensajes al mismo canal confunden.
- **Puntaje hoy:** Ofertas 2 · Monopolio 3 · Producto 2.
- **Veredicto:** congelar. Si el fundador quiere guardar la idea, una página `idea.md` en el repo de contaia, sin horas de construcción hasta la condición de la sección 4.

### F. Estructura legal

| Opción | Qué es | Costo (SUPUESTO) | Riesgo | O · M · P |
|---|---|---|---|---|
| **Una SAS con líneas de negocio** | Una sociedad, un RUT, una contabilidad; las líneas se separan con centros de costo | Constitución + 1 contabilidad. El fundador es contador público y la lleva él (`hoja-maestra.md`) | Bajo. Si una línea falla, arrastra a la otra | 7 · 6 · 7 |
| SAS holding con filiales | Una SAS dueña de otras (FREISDOM, contaia…) | Cada sociedad extra: otra contabilidad (~800 mil/mes de contador externo como referencia de la tesis 9.2), otra declaración de renta, ICA, registro mercantil, actas. SUPUESTO: +1 M/mes por filial | Alto ahora. Duplica trámites sin ingresos. El Fondo Emprender evalúa un plan de negocio (encaje por verificar en los términos 2027) | 2 · 3 · 2 |

- **Hoy no existe ni la primera SAS.** Factura el fundador como persona natural; la SAS se constituye después del 1 de enero de 2027 (`hoja-maestra.md`).
- **Holding solo cuando:** una segunda línea tenga ingresos propios, un socio o inversionista distinto, o un riesgo legal que convenga aislar (por ejemplo, el servicio con personal en obra). Confirmar con abogado y contador antes.
- Una idea barata que sí sirve: que el **objeto social de la SAS sea amplio** (software, servicios de inventario y consultoría contable). Así una vertiente futura no obliga a reformar estatutos. Verificar con abogado.

### Resumen de puntajes (hoy)

| Opción | Ofertas | Monopolio | Producto | Promedio |
|---|:-:|:-:|:-:|:-:|
| A. Mismo módulo, otro sector | 4 | 4 | 6 | 4,7 |
| B. Otros módulos (caja menor, flotas, contable) | 2–3 | 1–2 | 2–3 | ≈ 2,3 |
| B'. Equipo menor de obra (como extensión) | 4 | 4 | 5 | 4,3 |
| C. Canal de firmas (es el negocio actual) | 6 | 6 | 5 | 5,7 |
| D. Servicio de conteo con personas | 6 | 3 | 4 | 4,3 |
| E. contaia, IA contable | 2 | 3 | 2 | 2,3 |
| F1. Una SAS con líneas | 7 | 6 | 7 | 6,7 |
| F2. Holding con filiales | 2 | 3 | 2 | 2,3 |

Nada pasa de 6 salvo «una SAS» y «el canal», que no son vertientes: son ordenar la casa.

---

## 4. Recomendación

### Qué abrir y cuándo

**Hoy: ninguna vertiente.** Una sola SAS, un módulo, un sector (construcción), un canal (contadores).

**Primera vertiente: A, el mismo módulo en un segundo sector.** Se abre cuando se cumplan **las tres**:
1. **3 pilotos pagados y entregados** en construcción, con su informe del día 15 (meta de `aval-fondo.md`).
2. **2 de 3 clientes renovando** al mes 2 (pagan la segunda mensualidad).
3. **Horas reales por arranque ≤ 30 h**, medidas (`junta-3.md`). Si pasa de ahí, ni el sector actual cubre su costo.

Y una señal de demanda: **≥ 5 pedidos espontáneos** del mismo sector nuevo anotados en el CRM (contadores que dicen «tengo una clínica / un comercio con el mismo problema»). Sin esa señal, se elige el sector con datos de Croma, no con intuición.

Fecha más temprana posible (SUPUESTA): **abril–mayo de 2027**, después de la decisión del Fondo (31 mar 2027).

**Segunda en la fila:** B', equipo menor de obra, como **peldaño** para clientes que ya pagan. Condición: 5 clientes activos y al menos 2 que lo pidan.

**Tercera:** D, conteo asistido, como complemento por hora. Condición: horas medidas y una póliza cotizada.

**contaia y holding:** se revisan en la junta de **10 clientes pagando**, no antes.

### Qué NO hacer

- No poner en la web, el pitch ni las llamadas los otros módulos (caja menor, flotas, BI, contabilidad). Si freisdom.com hoy los muestra, ocultarlos (por confirmar qué muestra el sitio en vivo; el Paso 0 dice que el repo puede estar atrasado).
- **No borrar** ese código. Queda guardado, apagado, para después.
- No crear la marca contaia, ni dominio, ni redes, ni repo con producto.
- No constituir holding ni dos SAS.
- No mandar gente a contar por el cliente en los pilotos.
- No usar diciembre (14–18) ni enero (8–29) para nada de esto. Esas semanas son de llamadas y del piloto 1.

---

## 5. Qué habría que agregar

### Estructura
- **Una SAS** en enero 2027, con objeto social amplio (verificar con abogado).
- **Centros de costo por línea** desde el día uno en la contabilidad (aunque haya una sola). Así, cuando exista una vertiente, se ve si gana o pierde por separado. Lo lleva el fundador como contador.
- Marca FREISDOM radicada en la SIC antes del 31 dic (`junta-4.md`). **Sin** radicar contaia por ahora.

### Marca
- **Una marca madre: FREISDOM.** Las vertientes futuras son nombres de oferta bajo ella («Cuadre en 15 · Obra», «Cuadre en 15 · Salud»), no marcas nuevas. Una marca cuesta un solo registro y un solo esfuerzo de confianza.

### CRM (barato, sirve para decidir después)
- Campo **«Sector (CIIU)»** en cada empresa. Croma ya lo trae.
- Campo **«Otro dolor mencionado»** en cada reunión: caja menor, flota, equipo menor, conteo con personas, otro sector. Es la forma de medir demanda de vertientes sin construir nada.
- Campo **«Horas reales del arranque»** en cada piloto.
- Un reporte que cuente esos campos. Si en abril nadie pidió otra cosa, la respuesta se cae sola.

### Producto
- Un **interruptor por módulo** (menú y rutas) para que el cliente piloto vea solo el módulo de inventario y activos fijos. Revisar si `modulos` o `super-admin` ya lo hace (no verificado).
- Cerrar primero las 3 brechas del Paso 0: cuadre contra balance, conteo ciego y trabajo sin señal. Ninguna vertiente antes de eso.

---

## 6. Órdenes propuestas para el CEO

Para `ceo.md`. Ninguna le quita horas a la semana del 14 al 18 de diciembre.

| # | Orden | Dueño | Fecha | Hecho cuando |
|---|---|---|---|---|
| V1 | Registrar la decisión: «No se ramifica antes de 3 pilotos pagados, 2 renovaciones y ≤ 30 h por arranque» | CEO · Fundador | 18 dic 2026 | Línea en `ceo.md` y en `hoja-maestra.md` |
| V2 | Agregar al CRM los campos Sector (CIIU), Otro dolor mencionado y Horas reales del arranque | CEO | 23 dic 2026 | Campos visibles en una ficha de prueba |
| V3 | Revisar qué muestra hoy freisdom.com (landing y menú). Si ofrece otros módulos, ocultarlos sin borrar el código | Fundador (con el desarrollador) | 5 ene 2027 | Captura de la página nueva; lista de lo ocultado |
| V4 | Confirmar si el producto puede mostrar un solo módulo por cliente (interruptor por módulo) | Desarrollador | 8 ene 2027 | Nota en `founder/paso-0/` |
| V5 | Al constituir la SAS: objeto social amplio y centros de costo por línea | Fundador · abogado · contador | Enero 2027 | Estatutos y plan de cuentas con centros de costo |
| V6 | Congelar contaia: una página `idea.md` en su repo, cero horas de construcción | Fundador | Cuando quiera | Archivo escrito; nada más |
| V7 | Junta de vertientes: leer los campos del CRM y decidir el sector 2 con datos de Croma | Junta (`/founder-board`) | Tras el piloto 3 (≈ 18 mar 2027) o en abril | Acta con el sector elegido o «aún no» |
| V8 | Revisar contaia y holding | Junta | Con 10 clientes pagando | Acta |

---

*Asesoría con marcos publicados, no asesoría legal, tributaria ni financiera. Las líneas de código son conteos del repo `freisdom-copia` (commit del 13 ago 2026), que puede estar atrasado frente a freisdom.com. Los costos de la holding, del servicio con personas y de las horas de cada vertiente son SUPUESTOS. Las objeciones de compradores citadas en otros archivos son SIMULADAS.*
