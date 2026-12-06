# ¿El módulo cumple NIIF y Estatuto Tributario?
Fecha: 6 de diciembre de 2026 · Parte A de `/contador` · Insumos: `hoja-maestra.md`, `ops.md`, `offer.md`, `pricing.md`, `auditoria-interna.md`; en el repositorio `README.md`, `docs/`, `sql/`, `lib/` (solo lectura).

## Opinión
**Adaptado con brechas, y solo en el papel.** El diseño respeta lo esencial: no registra asientos, valora con el costo del libro del cliente y deja evidencia del conteo. Pero no guarda lo que hace falta para separar faltantes, deterioro, bajas y errores de periodos anteriores, ni la base fiscal, y eso puede llevar a un cliente a un ajuste mal hecho ante su revisor fiscal o la DIAN.

**El módulo no existe como código revisable.** Este repositorio es el CRM de ventas (esquema `ventas`; `README.md` dice que es «interna» y «no es parte del producto»). En `docs/`, `sql/` y `lib/` no hay una sola tabla, función o pantalla de inventarios o activos fijos. El único rastro del producto es un comentario: la base de FREISDOM «tiene más de 200 tablas y su esquema no está versionado completo» (`sql/01_esquema.sql`, líneas 24–25). Todo lo que sigue revisa el **diseño** de `ops.md` §1–3 (recorrido, plantillas, software mínimo) y `offer.md` (entregables del día 15). Nada se pudo probar.

## Qué hace el módulo hoy (según el diseño)

| Qué | Detalle | Fuente |
|---|---|---|
| **Datos que guarda: inventario** | código, descripción, unidad, código de barras, sede/obra, bodega/ubicación, cantidad en libro, costo unitario, valor en libro, cuenta contable (grupo 14), centro de costo, lote/serial, responsable, fecha de corte | `ops.md` §2, plantilla «Inventario» |
| **Datos que guarda: activos fijos** | código/placa, descripción, clase, marca, modelo, serial, sede/obra, área, responsable, centro de costo, cuenta (grupo 15), fecha de adquisición, costo histórico, depreciación acumulada (la del libro, no se recalcula), valor neto, estado (en uso, en bodega, en reparación, para baja), fecha de corte | `ops.md` §2, plantilla «Activos» |
| **Datos de apoyo** | responsables (cédula solo si el cliente la exige), ubicaciones, saldo por cuenta 14xx y 15xx del balance de prueba | `ops.md` §2 |
| **Datos del conteo** | quién contó, cuándo, dónde, con qué usuario; primer y segundo conteo; foto; «no está en el libro» | `ops.md` §1, días 5–10 |
| **Qué calcula** | valida cantidad × costo y costo − depreciación; cuadre libro contra balance por cuenta; cruce libro-físico por código y ubicación; clasifica la diferencia (faltante, sobrante, error de ubicación, error de registro, responsable distinto); valoriza «con el costo del libro»; lista lo que pasa el umbral de reconteo (supuesto: 2 % o un valor que fija el cliente) | `ops.md` §1, días 2–3 y 10–13 |
| **Qué entrega (día 15)** | 1) resumen de una página por cuenta; 2) informe de diferencias en PDF y Excel; 3) activos por responsable con acta; 4) **borrador** de ajustes para que decida el contador del cliente; 5) registro de cada conteo; 6) toda la base en Excel | `ops.md` día 15; `offer.md` núcleo |
| **Después (mensualidad)** | traslados y asignaciones con acta; conteo cíclico; conciliación mensual contra el auxiliar que exporta el cliente | `ops.md` días 16–30 |
| **Lo que no hace, a propósito** | depreciación, avalúos, asientos, integración con ERP, tributario | `ops.md` §3; `offer.md` «No incluye» |

Controles bien pensados: conteo ciego, parejas, quien responde por un área no la cuenta solo, reconteo por otra pareja (vale el segundo; el primero queda), cuadre libro-balance antes de contar con la diferencia reportada aparte, registro de auditoría.

## Matriz NIIF
NIIF para pymes, Grupo 2, anexo 2 del Decreto 2420 de 2015. Los números de párrafo no se citan: verificarlos en el texto oficial.

| Tema | Sección | Qué hace el módulo | Cumple / Brecha / No aplica | Qué falta |
|---|---|---|---|---|
| Medición de inventarios | 13 | Toma el costo unitario del libro. No recalcula | **Brecha** | No guarda la fórmula de costo del cliente (promedio ponderado o PEPS; identificación específica para lo no intercambiable). Sin ella el contador no sabe si el costo del faltante es comparable |
| Valor de los sobrantes | 13 | «Se valoriza con el costo del libro» | **Brecha** | Un sobrante no está en el libro: no tiene costo. El módulo no debe inventarlo. Debe quedar «sin valor; lo asigna el contador del cliente», o usar un costo que el cliente entregue con su fuente |
| Faltantes, sobrantes y deterioro de inventario | 13 y 27 | Separa faltante, sobrante, ubicación, registro y responsable | **Brecha** | No hay categoría para **dañado, obsoleto o sin rotación**. Eso no es un faltante: es un indicio de deterioro (valor neto realizable). Hoy se mezclaría con «faltante» o quedaría oculto en «estado» |
| Material enviado a obra | 13 (y 23 si es contrato de construcción) | Cuenta lo que está en bodega u obra contra el grupo 14 | **Brecha (por verificar)** | En construcción, el material despachado a obra puede estar ya cargado al costo de la obra. Contarlo contra el grupo 14 crea falsos faltantes o sobrantes. Falta una clase de diferencia «consumido o cargado a obra» y preguntar la política el día 1 |
| Activos fijos: datos | 17 | Guarda costo, depreciación acumulada, valor neto, clase, ubicación y custodio | **Cumple en parte** | No guarda vida útil, valor residual, método ni componentes. Correcto no calcular depreciación, pero sin esos campos el informe no sirve para revisar la nota de PPE ni para detectar activos totalmente depreciados en uso |
| Valor del faltante de un activo | 17 | «Costo unitario» en el informe | **Brecha** | Para un activo, la pérdida contable es el **valor neto en libros** a la fecha de corte, no el costo histórico. La regla debe estar escrita en el motor |
| Bajas y traslados | 17 | Traslados y asignaciones con acta (días 16–30). «Para baja» es solo un estado | **Brecha** | No hay flujo de baja: fecha, causa, soporte, quién aprueba, acta. Ni el valor neto en la baja (la ganancia o pérdida la registra el cliente) |
| Deterioro de activos | 27 | Estado «en reparación / para baja»; foto opcional | **Brecha** | Falta marcar en el conteo indicios: dañado, obsoleto, sin uso, fuera de servicio. Y listarlos aparte en el informe como «indicios para evaluar», no como pérdida |
| Ajustes de periodos anteriores | 10 | No distingue | **Brecha** | Un faltante de algo que no se ve desde hace años es un error de un periodo anterior, no un gasto del periodo. Si es material, se reexpresa. El módulo debe pedir «última vez que se vio / desde cuándo falta» y marcar la diferencia para que el contador decida |
| Materialidad y revelaciones | 2 y 8 | Umbral de reconteo (supuesto 2 % o valor del cliente); resumen por cuenta | **Cumple en parte** | El umbral es de reconteo, no de materialidad contable. Falta un resumen por cuenta y por clase que sirva de insumo para las notas de inventarios y PPE |
| Fecha de corte | 13 y 17 | Una fecha de corte por archivo. Movimientos durante el conteo: «se congelan o se anotan aparte» | **Brecha grave** | El conteo es días después del corte. Sin registrar entradas y salidas entre el corte y el conteo, la diferencia mezcla movimientos reales con faltantes. Falta el registro de movimientos posteriores y la conciliación hacia atrás hasta el corte |
| Cuadre libro-balance | 13 y 17 (y 3, presentación) | Cuadra auxiliar contra balance por cuenta; la diferencia se reporta aparte | **Cumple** | Usar la cuenta del plan del cliente, no asumir que todos usan el mismo catálogo |
| Evidencia del conteo | — (apoyo al revisor) | Registro de quién, cuándo, dónde; primer y segundo conteo; fotos | **Cumple (en diseño)** | Que el registro no se pueda editar después de cerrar la ubicación (ver soportes) |

## Matriz tributaria

| Tema | Norma | Qué hace el módulo | Cumple / Brecha / No aplica | Qué falta |
|---|---|---|---|---|
| Sistema de costo de inventarios (permanente o periódico) | ET art. 62, modificado por el art. 42 de la Ley 1819 de 2016. Si sigue vigente un parágrafo que **obligue** a ciertos contribuyentes al inventario permanente: **por verificar** (las fuentes sugieren que se suprimió) | Concilia contra el auxiliar del cliente. No es un kárdex | **No aplica, con riesgo de mensaje** | El módulo no reemplaza el kárdex ni el sistema de inventario del cliente. No debe decirse que «cumple el inventario permanente». Sí puede guardar evidencia del conteo físico que respalda el saldo |
| Faltantes de mercancía | ET art. 64: disminución de hasta el 3 % de la suma del inventario inicial más las compras, para mercancías de fácil destrucción o pérdida; mayor si hay fuerza mayor o caso fortuito y se prueba. Doctrina DIAN: aplica a mercancías para la venta, no a materia prima (por verificar el caso de materiales de construcción) | Clasifica «faltante» sin causa ni soporte | **Brecha** | Guardar la **causa** (merma normal, destrucción, hurto, error, desconocida) y el **soporte** (acta, denuncia, fotos). Exportar el total de faltantes por año para que el contador compare con el límite. El módulo no decide qué es deducible |
| Pérdida de activos fijos | ET art. 148: deducible la pérdida de activos fijos usados en el negocio por fuerza mayor; el hurto no prueba solo la fuerza mayor (jurisprudencia del Consejo de Estado) | «Activo no encontrado» sin causa | **Brecha** | Igual que arriba: causa, fecha, soporte y aprobación. Sin eso el cliente no puede defender la deducción |
| Depreciación fiscal frente a la contable | ET art. 137: tasas máximas anuales; por ejemplo maquinaria y equipo 10 %, equipo de computación 20 %, herramientas 20 %, muebles y enseres 10 %, transporte terrestre 10 %. Arts. 128 a 140: régimen general (detalle por verificar) | Guarda solo la depreciación contable | **Brecha** | Campos opcionales: costo fiscal y depreciación fiscal acumulada, si el cliente los lleva. Sin ellos, la baja de un activo no tiene su valor fiscal y la diferencia no llega a la conciliación fiscal |
| Base contable de la renta | ET art. 21-1: la renta de los obligados a llevar contabilidad parte de los marcos técnicos contables, salvo norma expresa | Entrega ajustes contables propuestos | **Cumple en parte** | Cada ajuste propuesto debe decir si puede tener efecto fiscal distinto (faltante, baja, deterioro). Solo una marca; el contador decide |
| Conciliación fiscal | ET art. 772-1 (Ley 1819 de 2016); reporte en el formato 2516 de la DIAN (versión y resolución vigentes: por verificar) | No entrega nada para la conciliación fiscal | **Brecha** | Exportar, por activo dado de baja y por faltante, el valor contable y el fiscal (si existe) y la causa. Es un insumo, no el formato |
| Bajas y su efecto en IVA | ET art. 421 literal b: el retiro de bienes para uso propio se considera venta. Si un faltante, una destrucción o una baja de inventario genera IVA: **artículo por verificar con el contador o revisor fiscal** | No trata IVA | **No aplica al módulo** | Solo advertir en el borrador de ajustes: «revisar efecto en IVA». No calcular |
| Soportes y conservación | Ley 962 de 2005 art. 28: libros y papeles del comerciante, 10 años, en papel o medio que garantice su reproducción exacta. Soportes tributarios: el término de firmeza de la declaración (art. 46 de la Ley 962, modificado por el art. 304 de la Ley 1819; ET art. 632). Ley 527 de 1999: firma (art. 7), original e integridad (arts. 8 y 9), conservación (art. 12) de mensajes de datos; requisitos exactos por verificar | Registro de auditoría; exportación a Excel; actas «en el sistema» | **Brecha** | Actas con registro de quién firmó, cuándo, qué versión e integridad (huella del documento). Registro de conteo no editable al cerrar. Regla de conservación escrita y entrega completa al terminar (es mes a mes: si el cliente se va, se lleva sus soportes, incluidas fotos y actas) |
| Documento oficial | — | El informe es un borrador y «no es un dictamen» (`hoja-maestra.md`) | **Cumple en el discurso** | Ponerlo en el propio PDF: «No es comprobante contable, ni dictamen, ni documento tributario. Los ajustes los aprueba y registra el cliente» |
| Facturación | Factura electrónica | El módulo no factura | **No aplica** | — |

## Brechas que pueden llevar a un cliente a un error (las más graves primero)
1. **Fecha de corte sin movimientos posteriores.** Se cuenta 5 a 9 días después del corte, en obras que no paran. Si no se registran entradas y salidas del intervalo, el cliente ajusta como faltante lo que era un despacho. Error contable directo.
2. **Sobrantes con costo inventado.** Si el motor «valoriza con el costo del libro» algo que no está en el libro, crea un valor sin soporte. El revisor lo objeta.
3. **Faltante de activo valorado al costo histórico.** La pérdida es el valor neto en libros. Valorarlo al costo infla la pérdida.
4. **Faltantes sin causa ni soporte.** Sin causa, fecha y acta, el cliente no puede sostener la deducción (art. 64 para mercancías, art. 148 para activos) ni defender el gasto ante la DIAN.
5. **Todo faltante como gasto del periodo.** Un activo perdido hace años es un error de un periodo anterior (Sección 10). Si es material, se reexpresa. El módulo no da la pista.
6. **Material de obra contado contra el grupo 14.** En construcción puede estar ya en el costo de la obra. Falsos faltantes.
7. **Deterioro mezclado con faltantes.** Lo dañado u obsoleto está, pero vale menos. Es Sección 27, no una pérdida por faltante.
8. **Bajas sin flujo.** «Para baja» no es una baja. Sin acta, causa y aprobación, el activo sigue en libros o sale sin soporte.
9. **Sin base fiscal.** La baja de un activo con depreciación fiscal distinta no llega a la conciliación fiscal (art. 772-1).
10. **Actas y registros sin integridad probada.** Si el acta o el conteo se pueden editar, no sirven como soporte (Ley 527 de 1999).

## Lo que debe cambiar en el producto (campos, reglas, informes)

| # | Cambio | Tipo | Norma | Prioridad |
|---|---|---|---|---|
| P1 | **Movimientos entre el corte y el conteo:** registrar entradas y salidas del intervalo (o la decisión escrita de congelar) y conciliar el conteo hacia atrás hasta la fecha de corte | Regla + datos | NIIF pymes 13 y 17 | Antes del piloto 1 |
| P2 | **Reglas de valor:** inventario al costo del libro; activo al valor neto en libros; sobrante «sin valor, lo asigna el contador» o costo entregado por el cliente con su fuente. Nunca un costo inventado | Regla del motor | NIIF pymes 13 y 17 | Antes del piloto 1 |
| P3 | **Causa y soporte de cada diferencia:** causa (merma normal, daño, destrucción, hurto, error, desconocida), fecha estimada o «última vez visto», soporte adjunto (acta, denuncia, foto) | Campos | ET arts. 64 y 148; NIIF pymes 10 | Antes del piloto 1 |
| P4 | **Categoría «indicio de deterioro»** en el conteo (dañado, obsoleto, sin uso, fuera de servicio), listada aparte en el informe | Campo + informe | NIIF pymes 27 | Antes del piloto 1 |
| P5 | **Clase de diferencia «consumido o cargado a obra»** y pregunta del día 1 sobre la política contable del material en obra | Campo + guion | NIIF pymes 13 (y 23, por verificar) | Antes del piloto 1 |
| P6 | **Marca de periodo anterior** en el borrador de ajustes: «posible error de un periodo anterior: lo decide el contador» | Informe | NIIF pymes 10 | Antes del piloto 1 |
| P7 | **Leyenda en el PDF y el Excel:** no es comprobante contable, ni dictamen, ni documento tributario; los ajustes los aprueba y registra el cliente; revisar efecto fiscal e IVA | Informe | ET art. 21-1; criterio del revisor | Antes del piloto 1 |
| P8 | **Integridad de actas y conteos:** cerrar la ubicación bloquea el registro; el acta guarda quién, cuándo, versión y huella del documento | Regla + datos | Ley 527 de 1999 (arts. 7, 8, 9, 12; requisitos por verificar) | Antes del piloto 1 |
| P9 | **Flujo de baja de activos:** solicitud, causa, soporte, aprobación, acta, valor neto a la fecha de baja; el asiento lo hace el cliente | Flujo | NIIF pymes 17; ET art. 148 | Después del piloto 1 (antes del día 30) |
| P10 | **Campos opcionales de activos:** vida útil, valor residual, método, componente; costo fiscal y depreciación fiscal acumulada. Se cargan si el cliente los tiene; no se calculan | Plantilla | NIIF pymes 17; ET arts. 137 y 772-1 | Después del piloto 1 |
| P11 | **Fórmula de costo del inventario** (promedio ponderado, PEPS, identificación específica) en la plantilla, como dato del cliente | Plantilla | NIIF pymes 13 | Después del piloto 1 (preguntarla el día 1 desde ya) |
| P12 | **Exportación para la conciliación fiscal:** por faltante y por baja, valor contable, valor fiscal (si existe), causa y soporte; total anual de faltantes de mercancía | Informe | ET arts. 64 y 772-1 | Después del piloto 1 |
| P13 | **Resumen por cuenta y clase para las notas** de inventarios y PPE (saldo libro, físico, diferencias por tipo, indicios de deterioro) | Informe | NIIF pymes 8, 13 y 17 | Después del piloto 1 |
| P14 | **Conservación y salida:** regla escrita de cuánto se guarda y entrega completa (datos, fotos, actas, registro) al terminar | Política + exportación | Ley 962 de 2005 art. 28; ET art. 632 | Después del piloto 1 (la cláusula va en el contrato antes) |

## Lo que el módulo NO debe hacer (para no reemplazar el juicio del contador del cliente)
- Registrar asientos o aprobar ajustes. Solo propone.
- Decidir si un faltante es deducible, si es fuerza mayor o si genera IVA.
- Calcular depreciación, deterioro o valor neto realizable. Solo marca indicios.
- Asignar costo a un sobrante sin un dato del cliente.
- Decidir si una diferencia es error de un periodo anterior o del periodo.
- Llamar «culpable» a un empleado. Dice «responsable asignado» (`ops.md`, riesgo 8).
- Presentarse como el sistema de inventario permanente, como dictamen o como papel de trabajo del revisor.

## Pendientes con un contador público o revisor fiscal
1. Texto vigente del art. 62 ET tras la Ley 1819 de 2016: si queda alguna obligación de inventario permanente y para quién.
2. Si el 3 % del art. 64 aplica a materiales de construcción en bodega u obra (la doctrina DIAN lo limita a mercancías para la venta).
3. Si un faltante, una destrucción o una baja de inventario genera IVA (art. 421 literal b u otro): **artículo por verificar**.
4. Política del material despachado a obra: ¿inventario o costo del contrato? Cambia qué se concilia.
5. Si el registro del conteo y las actas firmadas en el sistema cumplen la Ley 527 y su reglamento (Decreto 2364 de 2012 para la firma electrónica).
6. Versión y resolución vigentes del formato 2516.
7. Mostrar el formato del informe a 2 o 3 revisores fiscales del canal antes del piloto 1 (ya pedido en `ops.md`).
8. Al desarrollador: entregar el esquema del producto versionado. Sin eso esta revisión no se puede repetir sobre código (orden A3 de `ceo.md`).

## Fuentes consultadas (6 dic 2026, por buscador; no se abrió el texto oficial)
- ET art. 62: [estatuto.co/62](https://estatuto.co/62), [actualicese.com](https://actualicese.com/estatutotributario/62-2/), [Concepto DIAN 23095 de 2017 (CIJUF)](https://cijuf.org.co/sites/cijuf.org.co/files/normatividad/2018/ConDIAN23095_17.pdf)
- ET art. 64: [estatuto.co/64](https://estatuto.co/64), [Oficio DIAN 0413 de 2018](https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_0413_2018.htm), [Concepto DIAN 47554 de 1998](https://normograma.dian.gov.co/dian/compilacion/docs/concepto_tributario_dian_0047554_1998.htm)
- ET art. 137: [estatuto.co/137](https://estatuto.co/137), [Oficio DIAN 6738 de 2019](https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_6738_2019.htm)
- ET art. 148: [gerencie.com](https://www.gerencie.com/la-perdida-de-activos-fijos-se-puede-deducir-del-impuesto-a-la-renta.html), [Consejo de Estado 16217](https://normograma.dian.gov.co/dian/compilacion/docs/25000-23-27-000-2004-01987-01(16217).htm)
- ET art. 21-1: [estatuto.co/21-1](https://estatuto.co/21-1), [actualicese.com](https://actualicese.com/estatutotributario/21-1/)
- ET art. 772-1 y formato 2516: [Resolución DIAN 0071 de 2019](https://normograma.dian.gov.co/dian/compilacion/docs/resolucion_dian_0071_2019.htm), [Resolución DIAN 0027 de 2021](https://normograma.dian.gov.co/dian/compilacion/docs/resolucion_dian_0027_2021.htm)
- ET art. 421: [Oficio DIAN 901219 de 2020](https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_901219_2020.htm)
- Conservación: [Oficio DIAN 20796 de 2006](https://normograma.dian.gov.co/dian/compilacion/docs/oficio_dian_20796_2006.htm), [INCP](https://incp.org.co/publicaciones/infoincp-publicaciones/informacion-para-empresas/contable/2024/12/como-se-deben-conservar-los-soportes-contables/)
- Ley 527 de 1999: [normograma DIAN](https://normograma.dian.gov.co/dian/compilacion/docs/ley_0527_1999.htm)
- NIIF para pymes y Decreto 2420 de 2015: [Anexo 2, Función Pública](https://www.funcionpublica.gov.co/eva/gestornormativo/norma.php?i=74535), [Sección 10 (estatuto.co)](https://estatuto.co/niif/seccion-10), [Sección 13 (Forvis Mazars)](https://www.forvismazars.com/uy/es/insights/nuestras-publicaciones/contabilidad-outsourcing/seccion-13-de-las-niif-para-pymes)

*Revisión del diseño, no del software: el código del módulo no está en este repositorio. Las normas se citan solo donde un resultado de búsqueda lo confirmó; lo demás dice «por verificar». No es asesoría tributaria ni la firma de un contador público.*
