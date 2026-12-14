# Tablero del CEO
Actualizado: 14 de diciembre de 2026, junta 4 (sin contacto con clientes por orden del fundador)

## Mandato del accionista mayoritario (6 de diciembre de 2026)

El accionista mayoritario aprobó «todo lo que se dijo en la asamblea» y ordenó trabajar sin pausa. Donde la junta no se puso de acuerdo, el CEO eligió la opción anotada y el accionista puede cambiarla.

| Decisión | Lo aprobado | Fuente |
|---|---|---|
| Foco | Un módulo: toma física y conciliación libro-físico de **inventarios y activos fijos** | asamblea.md |
| Cliente | Pyme mediana de Bogotá con un faltante, un hallazgo del revisor fiscal o un cierre doloroso reciente. Construcción primero | asamblea.md (construcción: 2 de 3) |
| Promesa | «En 15 días sabes qué tienes, dónde está y quién lo tiene, cuadrado con tu contabilidad, sin digitar» | asamblea.md |
| Fuera del alcance del año 1 | IA, tributario, caja menor, legalizaciones, nómina, WMS, producción, mantenimiento, vehículos, importaciones | asamblea.md (los tres) |
| Integración | Importar y exportar Excel al inicio. SAP B1 después | 2 de 3; **elección del CEO** |
| Nuevos módulos | Ninguno antes de 10 clientes pagando en el nicho | Monopoly; **elección del CEO** (la más estricta) |
| Precio | 600.000 al mes | aval-fondo.md (los tres) |
| Tarifa de arranque | Lista de 1.500.000, a probar en los pilotos. El presupuesto se hace con 1.000.000, para ser conservador | 1,0 a 1,5 M; **elección del CEO** |
| Garantía | Día 15, con reserva para devolver 3 arranques | aval-fondo.md |
| Canal | Contadores y revisores fiscales. Pauta en LinkedIn: 0 | los tres |
| Webinars | Trimestrales | **elección del CEO** (punto medio) |
| Desarrollador | Se recorta a 2 M en el mes 7 solo si el módulo y la importación de Excel están cerrados al mes 6. Si no, sigue en 4 M hasta el mes 9 | Monopoly y Product; **elección del CEO** |
| Salario del fundador | No se toca | los tres |
| Empleos para el fondo | 1 (autoempleo del fundador). No se contrata para llegar a 56 SMMLV | los tres |
| Indicadores ante el fondo | 1 empleo; unos 10 clientes al mes 12; 80 % en el nicho; visitas al canal; 3 casos | aval-fondo.md |
| Orden | 3 pilotos pagados (1 feb a 31 mar 2027) **antes** de radicar en el Fondo Emprender | los tres |
| Regla de salida | Sin un piloto pagado y entregado al 31 de marzo de 2027, no se radica y se replantea la oferta | los tres |

## Órdenes
| # | Orden | Viene de | Responsable | Estado | Resultado |
|---|---|---|---|---|---|
| 1 | Escribir el foco en una línea | asamblea 1 | CEO | Hecho | Este tablero y `hoja-maestra.md` |
| 2 | Estudiar Giitic, SmartAssets y Kiaro | asamblea 3; aval 3 | /founder-competitors | Hecho | `competitors-v2.md`: Giitic no publica precio y ya hace el software; SmartAssets desde USD 187/mes + USD 499; Kiaro no compite en este foco |
| 3 | Recorrido del cliente del minuto 0 al día 15 | asamblea 4–5; aval 4 | /founder-ops | Hecho | `ops.md`: 20 h por arranque, 2 arranques al mes, analista hacia 10 clientes |
| 4 | Precio con tarifa de arranque | asamblea 6 | /founder-pricing | Hecho | `pricing.md`: 600.000 al mes + 1.500.000 de arranque (piso 1.000.000) |
| 5 | Oferta escrita con el foco nuevo | aval 2 | /founder-offer | Hecho | `offer.md` y `pitch.md`: «Cuadre en 15», 26/40 |
| 6 | Números con los costos de la tesis | asamblea 7–8; aval 7 | /founder-cfo | Hecho | `cfo.md` v2: equilibrio 27 clientes, caja 67,5 M con arranque de 1,5 M |
| 7 | NIIF, estados proyectados, TIR, VPN, payback | asamblea 8 | /contador | Hecho | `contador.md`: con salvedades; VPN 20,9 M al 15 %, TIR 31,4 % (años 2 y 3 SUPUESTOS) |
| 8 | Un solo canal y su costo por cliente | asamblea 9 | /founder-marketing | Hecho | `marketing.md`: contadores y revisores fiscales; ~1,8 M por cliente con horas (SUPUESTO) |
| 9 | Pilotos, regla de salida, Fondo Emprender | asamblea 10; aval 5 | /founder-launch | Hecho | `launch.md`: pilotos el 3 feb, 17 feb y 3 mar 2027; go/no-go el 31 mar |
| 10 | Revisión de procesos y regulación | — | /auditoria-interna | Hecho | `auditoria-interna.md`: control deficiente, 11 hallazgos, 13 recomendaciones |
| 11 | Una sola versión de los parámetros (A5) | auditoría H3 | CEO | Hecho | `hoja-maestra.md`; documentos alineados |
| 12 | Recalcular el veredicto | — | /founder-plan | Hecho | `business-plan.md`, `summary.md`, `one-pager.md`: «Todavía no» (2 de 4 pruebas) |
| 13 | Meter en el CFO lo que pidió el contador: arranque y su costo, fondo como pasivo, comisión solo el primer año, IVA e ICA | contador | /founder-cfo | Pendiente | Requiere datos reales de los pilotos |
| 14 | Términos del programa de referidos sin pago al revisor fiscal de la empresa referida (A6) | auditoría H4 | /founder-marketing | Hecho (borrador) | `marketing.md` y `legal/terminos-referidos.md`: 10 % de la mensualidad por 12 meses, declaración firmada del referidor y revelación al cliente; Ley 43/1990 arts. 48–50 confirmados. Hallazgo: en `sql/10` el revisor fiscal marcado `cobra_comision` frena la venta entera; mientras no haya `comision_aplica` por negocio, nadie se marca `cobra_comision`. Revisión del abogado |
| 15 | Lista corta de ~40 constructoras y una radiografía de ejemplo (sin contactar) | junta 4 | CEO + Croma | Hecho | Repositorio privado `kontrolco/freisdom`, carpeta `comercial/` (lista-corta, radiografía plantilla y ejemplo). No se guarda aquí porque este repositorio es público |
| 16 | Paso 0: qué hace freisdom.com | junta 3 y 4 | CEO + agente investigador | Hecho en parte | `paso-0/codigo-freisdom.md`: el módulo existe en parte (~8.000 líneas); faltan cuadre contra balance, conteo ciego y trabajo sin señal. La lista §a.1 la prueba el fundador a mano |
| 17 | Cerrar las brechas del módulo, una por vuelta | junta 4 (Producto) | agentes constructor, verificador, revisor contable, auditor, seguridad | En curso | `bucle-producto.md`: vuelta 1 (conteo ciego sin señal) en construcción en la rama `copia/bucle-producto` |
| 18 | Radiografía gratis como bono de la oferta | junta 4 (Ofertas) | /founder-offer | Hecho | `offer.md` Bono 4 y `pitch.md`: 26/40 → 27/40 (juicio, sin panel). Falta: agregarlo a `ops.md`, tope de gasto en Croma y revisión Ley 1581 con /auditoria-interna |
| 19 | 30 contactos y 5 reuniones | junta 3 y 4 | Fundador | En pausa | Por orden del fundador (14 dic): no contactar a nadie todavía |
| 20 | Solicitud de marca FREISDOM en la SIC | junta 4 (Monopolio) | Fundador | Pendiente | Antes del 31 dic. Trámite: solo el fundador |

## Te toca a ti (solo una persona puede hacerlo)
- **Hecho por el CEO, falta que lo pegues:** CANVAS corregido en `tesis/FREISDOM-canvas-corregido.docx` (A1). Reemplaza tu archivo de la tesis por ese o copia las dos frases.
- **Decidido (7 dic):** hasta que exista la SAS factura el fundador como persona natural. SAS después del 1 de enero de 2027. Antes del 11 dic: RUT de persona natural con la actividad del servicio y preguntar a un contador si debe responder IVA y habilitarse para factura electrónica (A9).
- Empezar la ruta emprendedora del SENA y confirmar tu perfil de estudiante para 2027.
- Del 14 al 18 de diciembre: primer contacto con 30 contadores y revisores fiscales (`launch.md`).
- Abogado: política de datos, encargo del tratamiento y contrato SaaS con la garantía (A2, A8).
- Contrato y cesión del código con el desarrollador (A7).
- Cotizar la nube, las etiquetas QR, las pólizas y la ARL para entrar a obra (A13).
- Pedir cotización a Giitic y a SmartAssets como comprador.

## Decisiones que necesito de ti
0. **Nueva, de la junta 3 (7 dic): ¿quién construye el módulo y con qué plata?** La recomendación (a) («sin desarrollador hasta el desembolso») choca con `launch.md`, que necesita al desarrollador del 8 al 22 de enero. La junta pide decidirlo por escrito, con contrato y cesión del código, a más tardar el 18 de diciembre. Si no hay cómo, el piloto 1 se corre por escrito. Ver `junta-3.md`.
1. **Decidido por el accionista (7 dic): opción (a).** Lo poco que se gaste antes del fondo lo paga el fundador; no hay plata para salarios ni desarrollador. Queda abierto quién construye (punto 0): ver `plan-producto.md` y `legal/desarrollador-explicado.md`.
2. ¿Aceptas las «elecciones del CEO» de la tabla del mandato (SAP B1 después, 10 clientes antes de otro módulo, webinars trimestrales, recorte condicionado del desarrollador)?

## Bitácora
- 6 dic 2026: el accionista aprobó lo dicho en la asamblea. Se crearon las skills auditoria-interna y contador. Se abrió el tablero.
- 6 dic 2026: órdenes 2 a 10 hechas por las áreas. El CEO alineó las fechas de los pilotos (manda `launch.md`), corrigió quién cuenta en `pricing.md` y subió la reserva de la garantía a 4,5 M. Se recalculó el contador.
- 6 dic 2026: auditoría interna: control deficiente. El CEO escribió `hoja-maestra.md` (A5) y se alinearon seis documentos.
- 6 dic 2026: `idea.md` pasó al foco aprobado (la anterior quedó en `idea-v1.md`). Plan recompilado: «Todavía no». Cuadro de control actualizado.
- 6 dic 2026: el contador revisó el módulo contra NIIF y Estatuto Tributario (`contador-modulo.md`): adaptado con brechas, solo en diseño. 14 cambios al producto (C1–C14); C1–C8 antes del piloto 1.

- 7 dic 2026: junta 3: 3 FINANCIAR SI, 4,3/10. Lo más grave: el módulo no existe como código y nadie tiene pagado construirlo; cero compradores contactados. Lista con fechas en `junta-3.md`.

- 7 dic 2026: el accionista decidió: persona natural factura hasta la SAS (enero 2027); los gastos previos al fondo los paga él (opción a). CANVAS corregido. Encargados: borradores legales, plan de contadores, ruta SENA, plan de producto con plantillas y CRM alineado al plan.

- 7 dic 2026: el accionista es **contador público**. Consecuencias: A9 (RUT, IVA, factura) y la revisión del módulo (`contador-modulo.md`, pendientes con contador público) los firma él; el contador externo de 800.000/mes (`numbers.json`) puede cubrirlo él en el año 1 (orden al CFO cuando se rehagan los números); con los 30 contadores habla como colega. Límite: no puede ser revisor fiscal de FREISDOM ni de un cliente (por verificar).
- 14 dic 2026: junta 4: 3 FINANCIAR SI, 4,7/10. Lo más grave: cero contadores contactados en 7 días; no hay Paso 0 ni decisión de quién construye. Solo se cumplió el CANVAS. Lista del 15 al 18 dic en `junta-4.md`. Si al 18 dic sigue en cero, Monopolio vota NO.
- 14 dic 2026: por orden del fundador («coloca data pero no contactes»): tabla `ventas.prospectos` (`sql/11`), pantalla «Prospectos» y datos de 40 constructoras en el repositorio privado. Probado en base local. Sin contacto a nadie. Ver `crm-prospectos.md`. También: bono 4 en la oferta, términos de referidos (borrador) y bucle de producto con agentes (`bucle-producto.md`).
- 14 dic 2026: IA en el CRM: «Asistente por negocio» (sugiere el siguiente paso, no envía nada, no recibe nombres ni datos de contacto). Falta la llave de IA en Vercel. Ver `crm-asistente-ia.md`.
- 14 dic 2026: preparado lo de la junta 5. Archivos: auditoría de todo (`auditoria-junta-5.md`, 37 pendientes), presupuesto 2027 v3 (`presupuesto.md`/`.json`), vertientes (`vertientes.md`, ramificar después), página principal en borrador (`web/index.html`) y video (`video/freisdom-junta.mp4`). En el cuadro de control quedan las secciones «Junta 5», «Limpiar pendientes» y «Presupuesto 2027».

## Recomendaciones del contador
- CFO: separar la inversión inicial de 11,0 M en activo (portátil 3,5 M), gasto (4,5 M) y efectivo restringido (reserva 3,0 M). Fuente: `contador.md`.
- CFO: meter la tarifa de arranque en el modelo (+19,0 M en el año 1) con su recaudo del 3 % y con el costo de la carga (20 h por cliente; a 50.000/h se come toda la tarifa de 1,0 M y el VPN al 15 % pasa a -13,2 M). Medir las horas reales en los pilotos.
- CFO: tratar el capital semilla (73,5 M) como pasivo hasta que se condone (Sección 24), no como ingreso.
- CFO: amarrar el arranque del gasto a la fecha de desembolso. Si el fondo llega el mes 4 faltan 41,5 M; si llega el mes 1, 6,4 M.
- CFO: pagar la comisión del 10 % solo el primer año de cada cliente, como dice la tesis 10.1 (hoy se paga para siempre).
- CFO: construir los años 2 y 3 con supuestos propios; el escenario del contador (2 clientes netos al mes, ejecutivo desde el mes 13) da VPN de 21,8 M al 15 % y 7,9 M al 25 %, TIR del 32,8 %, todo SUPUESTO.
- CFO: agregar IVA, ICA, arriendo si hay coworking, pólizas y etiquetas QR. No usar los 300 clientes del año 3 de la tesis.
- Revisor fiscal: confirmar tarifa de renta (se usó 35 %), tratamiento del arranque y de la subvención, y el riesgo laboral del desarrollador.

## Recomendaciones de auditoría interna
Fuente: `founder/auditoria-interna.md` (6 dic 2026). Opinión: **control deficiente**. La auditoría no corrige: cada responsable corrige y la auditoría verifica en la siguiente revisión.

| # | Recomendación | Hallazgo | Responsable | Fecha | Estado |
|---|---|---|---|---|---|
| A1 | Corregir el CANVAS: «piloto interno de validación, sin pago; 3 pilotos pagados programados feb–mar 2027». Quitar «plataforma desplegada» si no hay cliente operando. Guardar soporte del piloto interno | H1 | Fundador | 11 dic 2026 | Hecho por el CEO (`tesis/FREISDOM-canvas-corregido.docx`); falta reemplazarlo en la tesis |
| A2 | Política de tratamiento, aviso de privacidad y acuerdo de encargo revisados por abogado, antes de cargar datos reales | H2 | Fundador · abogado | 15 ene 2027 | Pendiente |
| A3 | Versionar el esquema del producto y probar por escrito que una empresa no ve los datos de otra (RLS por empresa) | H2 | Desarrollador | 15 ene 2027 | Pendiente |
| A4 | CRM en un proyecto de Supabase separado; confirmar que `07` y `09` están aplicados; campo de fuente y fecha de la autorización del referido; sacar el correo personal del código | H2 | Desarrollador · Fundador | 15 ene 2027 | Pendiente |
| A5 | Hoja maestra de parámetros (alcance, precio, fechas, garantía, reserva, comisión) y corregir cada documento contra ella, incluido `brand.md` | H3 | CEO · cada skill en su archivo | 18 dic 2026 | Hecho (`hoja-maestra.md`) |
| A6 | Términos escritos del programa de referidos: nada de valor al revisor fiscal de la empresa referida; declaración del referidor; revelación firmada de la comisión del contador; el contador de FREISDOM no cobra comisión | H4 | /founder-marketing · abogado · contador externo | 15 ene 2027 | Pendiente |
| A7 | Contrato escrito del desarrollador (por entregables o laboral, según el abogado), cesión de derechos del código, confidencialidad, accesos a nombre de la empresa, verificación mensual de aportes; confirmar titularidad del registro DNDA | H5 | Fundador · abogado | 18 dic 2026 | Pendiente |
| A8 | Contrato SaaS con anexos de alcance, garantía y datos; aceptación electrónica registrada; ningún pago sin aceptación | H6 | Fundador · /founder-offer · abogado | 22 ene 2027 | Pendiente |
| A9 | Decidir la entidad que factura; RUT; factura electrónica de prueba; concepto escrito de IVA, ICA y retenciones; procedimiento de nota crédito para la garantía | H7 | Contador externo · Fundador | 11 dic 2026 (entidad) · 15 ene 2027 (factura) | Entidad decidida: persona natural hasta la SAS (después del 1 ene 2027). Falta RUT, IVA y factura electrónica |
| A10 | Un solo presupuesto oficial para el fondo; libro de soportes desde hoy; ficha de cada indicador; confirmar en los términos 2027 gastos previos, autoempleo, SaaS y Tecnoparque | H8 | /founder-cfo · /contador · /founder-plan · Fundador | 22 ene 2027 | Pendiente |
| A11 | Actualizar este tablero cada semana con estado real; constituir la SAS y llevar libro de actas; aclarar si hay revisor fiscal o solo contador; revisión mensual del contador externo a pagos y facturas | H9 | CEO · Fundador · contador externo | 11 dic 2026 | Pendiente |
| A12 | Ajustar etapas del CRM al proceso aprobado (precio antes de la demo, piloto pagado); decir «sin señal» y nombrar ERP solo después del ensayo; comparaciones solo con fuente verificada | H10 | Fundador · /founder-marketing | 29 ene 2027 | Pendiente |
| A13 | ARL vigente para entrar a obra, SG-SST mínimo y decisión sobre las tres pólizas | H11 | Fundador · contador externo | 29 ene 2027 | Pendiente |

## Cambios al producto pedidos por el contador
Fuente: `founder/contador-modulo.md` (6 dic 2026). Opinión: **adaptado con brechas, solo en el papel** (el código del módulo no está versionado; se revisó el diseño de `ops.md`). Lo marcado «antes del piloto 1» debe estar listo el 1 de febrero de 2027.

| # | Cambio | Norma | Responsable | Prioridad |
|---|---|---|---|---|
| C1 | Registrar movimientos entre la fecha de corte y el conteo (o la decisión escrita de congelar) y conciliar hacia atrás hasta el corte | NIIF pymes 13 y 17 | Desarrollador · /founder-ops | Antes del piloto 1 |
| C2 | Reglas de valor: inventario al costo del libro; activo al valor neto en libros; sobrante sin valor hasta que lo asigne el contador del cliente | NIIF pymes 13 y 17 | Desarrollador · /founder-ops | Antes del piloto 1 |
| C3 | Causa, fecha estimada («última vez visto») y soporte adjunto por cada diferencia | ET arts. 64 y 148; NIIF pymes 10 | Desarrollador · /founder-ops | Antes del piloto 1 |
| C4 | Categoría «indicio de deterioro» en el conteo (dañado, obsoleto, sin uso), listada aparte en el informe | NIIF pymes 27 | Desarrollador · /founder-ops | Antes del piloto 1 |
| C5 | Clase de diferencia «consumido o cargado a obra» y pregunta del día 1 sobre la política del material en obra | NIIF pymes 13 (y 23, por verificar) | Desarrollador · /founder-ops | Antes del piloto 1 |
| C6 | Marca «posible error de un periodo anterior» en el borrador de ajustes | NIIF pymes 10 | Desarrollador · /founder-ops | Antes del piloto 1 |
| C7 | Leyenda en PDF y Excel: no es comprobante contable, dictamen ni documento tributario; revisar efecto fiscal e IVA | ET art. 21-1 | Desarrollador · /founder-ops | Antes del piloto 1 |
| C8 | Conteo bloqueado al cerrar la ubicación; actas con quién, cuándo, versión y huella del documento | Ley 527 de 1999 (requisitos por verificar) | Desarrollador · /founder-ops | Antes del piloto 1 |
| C9 | Flujo de baja de activos: causa, soporte, aprobación, acta y valor neto a la fecha de baja | NIIF pymes 17; ET art. 148 | Desarrollador · /founder-ops | Después del piloto 1 (antes del día 30) |
| C10 | Campos opcionales de activos: vida útil, valor residual, método, componente, costo fiscal y depreciación fiscal acumulada | NIIF pymes 17; ET arts. 137 y 772-1 | Desarrollador · /founder-ops | Después del piloto 1 |
| C11 | Fórmula de costo del inventario como dato del cliente en la plantilla | NIIF pymes 13 | Desarrollador · /founder-ops | Después del piloto 1 |
| C12 | Exportación para la conciliación fiscal: valor contable, fiscal, causa y soporte por faltante y baja; total anual de faltantes | ET arts. 64 y 772-1 | Desarrollador · /founder-ops | Después del piloto 1 |
| C13 | Resumen por cuenta y clase para las notas de inventarios y PPE | NIIF pymes 8, 13 y 17 | Desarrollador · /founder-ops | Después del piloto 1 |
| C14 | Regla de conservación y entrega completa de datos, fotos, actas y registro al terminar | Ley 962 de 2005 art. 28; ET art. 632 | Desarrollador · /founder-ops | Después del piloto 1 (cláusula en el contrato antes) |

## Recomendaciones de talento humano
Fuente: `founder/talento-humano.md` (7 dic 2026). Se evaluaron los 8 agentes de `.claude/agents/` en detalle y las 15 skills en tabla breve. Ninguno de los 8 agentes tiene evidencia de uso: 0 invocaciones en las transcripciones de este equipo y solo el commit de creación del 20 sep 2026. Las 15 skills se mantienen. No se borró ni editó nada.

| # | Decisión pendiente | Recomendación | Por qué | Estado |
|---|---|---|---|---|
| T1 | influencer | Retirar | Describe otros módulos (caja menor, producción…) que la hoja maestra prohíbe decir, apunta a pymes y redes cuando el canal son contadores y la pauta es 0. founder-marketing ya cubre los mensajes | Decide el accionista |
| T2 | director | Fusionar con founder-ceo | Duplica la priorización del CEO con premisas viejas («no hay precio») | Decide el accionista |
| T3 | investigador, analista-digital, creativo, tester | Reescribir | Describen el CRM anterior a `sql/10` (5 etapas, exigencias viejas), usan rutas de Windows, y creativo y tester piden herramientas `mcp__Claude_Browser__*` que no se pudieron verificar | Decide el accionista |
| T4 | auditor, seguridad | Mantener | Sirven ya: revisar `sql/10` antes de correrlo (antes del 14 dic) y A3/A4 | Encargar la revisión de `sql/10` |
| T5 | Hueco: nadie construye ni prueba el módulo «Cuadre en 15» (C1–C8 antes del 1 feb 2027) | Asignar dueño | Va con la decisión 0 (junta 3) | Decide el accionista |
| T6 | Hueco: `seguridad.md` dice que la service role key de producción no se ha rotado; ninguna orden lo recoge | Confirmar y, si falta, rotarla | No verificable desde aquí | Fundador |
