# Informe de auditoría interna: FREISDOM
Fecha: 6 de diciembre de 2026 · Alcance: `founder/ceo.md`, `ops.md`, `offer.md`, `pitch.md`, `pricing.md`, `marketing.md`, `launch.md`, `cfo.md`, `numbers.json`, `contador.md`, `asamblea.md`, `aval-fondo.md`, `asamblea/fondo-brief.md`, `competitors-v2.md`, `brand.md`; y en el repositorio `README.md`, `.env.local.example`, `docs/proceso.html`, `sql/` y `lib/` (solo lectura). Apoyo: `asamblea/brief.md` (resumen de la tesis). · Reporta a: junta y accionista

> Independencia: este informe no corrige ningún documento auditado. Deja hallazgos y recomendaciones. Las áreas corrigen; la auditoría verifica en la siguiente revisión.
>
> Etapa: FREISDOM es **preoperativo**. No hay ventas, contratos, facturas ni nómina. Se audita el **diseño** de los controles, no su operación. Nada se probó con transacciones reales.

## Opinión

**Control deficiente.** Los controles operativos del arranque están bien pensados en papel (conteo ciego, parejas, reconteo, registro de riesgos, RLS en el CRM). Pero los controles legales y de información no existen hoy: no hay entidad que facture, ni contrato, ni política de datos, ni cesión del código, y los documentos se contradicen en lo que se vende (alcance, fechas, garantía, reserva). A esto se suma una afirmación de la tesis («piloto ejecutado») que no tiene soporte. Todo es corregible antes del 22 de enero de 2027 si se asigna y se cumple.

## Mapa de riesgos

Probabilidad (P) e impacto (I) de 1 a 3. Puntaje = P × I. Ordenado de mayor a menor.

| Proceso | Riesgo | P | I | Puntaje | Control hoy |
|---|---|:-:|:-:|:-:|---|
| Solicitud de capital semilla e información pública | Presentar al fondo o a la universidad una afirmación sin soporte («piloto ejecutado», «plataforma desplegada») | 3 | 3 | 9 | Ninguno. Corrección asignada al fundador para el 11 dic (`launch.md` línea 41) |
| Carga y manejo de datos del cliente | Fuga o uso indebido de datos personales y financieros del cliente; incumplimiento de la Ley 1581 | 2 | 3 | 6 | Diseñado, no implementado: encargo, RLS, «nada por WhatsApp» (`ops.md` riesgo 6). La base del producto no se puede auditar |
| Información y comunicación (documentos) | Contrato, pitch y solicitud con alcance, fechas y garantía distintos | 3 | 2 | 6 | Ninguno. Las inconsistencias se anotan (`offer.md` §7) pero no se cierran |
| Venta por referidos | Comisión o beneficios que afectan la independencia del revisor fiscal o del contador del cliente | 2 | 3 | 6 | Regla parcial: sin comisión al revisor de la empresa referida (`marketing.md` líneas 80–85) |
| Nómina y contratistas; desarrollo del software | Contrato realidad del desarrollador; código sin cesión de derechos | 2 | 3 | 6 | Ninguno escrito |
| Venta y contratación (contrato SaaS) | Cobro antes de firmar; garantía sin términos únicos; aceptación electrónica sin prueba | 2 | 3 | 6 | Contrato en borrador para el 22 ene (`launch.md` línea 51). No existe |
| Facturación y cobro | Facturar sin entidad definida, sin IVA claro, sin procedimiento para devolver la garantía | 3 | 2 | 6 | Decisión asignada al contador externo para el 11 dic (`launch.md` línea 42) |
| Solicitud y ejecución del capital semilla | Gastos antes del desembolso; varios presupuestos; indicadores que no se cumplen | 2 | 3 | 6 | Regla de salida y go/no-go (`launch.md` §3 y §4). Bien diseñados |
| Gobierno y monitoreo | Decisiones sin órgano societario; tablero del CEO desactualizado | 3 | 2 | 6 | Tablero del CEO (`ceo.md`), sin actualizar |
| Proceso de venta (CRM) y publicidad | El CRM empuja el proceso viejo (piloto antes del precio); promesas no probadas | 2 | 2 | 4 | Reglas de marketing (`marketing.md` §8) |
| Visitas a obra | Accidente; entrada a obra sin ARL ni póliza | 1 | 3 | 3 | ARL y pólizas por cotizar (`ops.md` §4) |
| Soporte | Promesas de tiempo de respuesta distintas | 2 | 1 | 2 | `offer.md` no promete un número |
| Compras y pagos | Pagos sin soporte a nombre de la empresa | 2 | 2 | 4 | Ninguno descrito |

## Hallazgos (los más graves primero)

### H1. La tesis dice «piloto ejecutado» y la evidencia dice otra cosa
- **Criterio:** lo que se presenta a la universidad y a un fondo de recursos públicos debe ser verdadero y demostrable. Los términos del Fondo Emprender exigen información veraz (alcance exacto: por verificar en los términos de 2027). Regla de la asamblea: «una sola verdad sobre el piloto».
- **Condición:** el CANVAS de la tesis dice «piloto ejecutado en empresa del sector construcción» y «plataforma desplegada en freisdom.com»; el capítulo 8.1 dice «Fase 1, diagnóstico» (`asamblea/brief.md` líneas 37 y 60). El repositorio reconoce que el proceso «salió de un solo caso: un piloto interno, presentado por la misma persona que lo vende. Falta validarlo con un cliente externo que haya pagado» (`docs/proceso.html` línea 618; `README.md` línea 76). Ningún cliente externo ha pagado (`cfo.md` línea 3). La corrección sigue pendiente (`ceo.md` línea 44; `launch.md` líneas 41 y 159).
- **Causa:** el documento se escribió antes del foco actual y nadie lo concilió con la evidencia.
- **Efecto:** pérdida de credibilidad ante el canal (los revisores fiscales verifican), la universidad y el fondo. Si llega a la solicitud, riesgo de rechazo o de consecuencias por información inexacta (por verificar con un abogado). En un producto que vende control, es el riesgo reputacional más caro.
- **Recomendación:** reescribir el CANVAS con lo demostrable: «piloto interno de validación (sin pago); 3 pilotos pagados programados feb–mar 2027». Quitar «plataforma desplegada» si no hay URL pública operando con un cliente. Guardar soporte del piloto interno (qué se hizo, cuándo, con qué datos). Revisar el mismo texto en el material de venta y en `docs/proceso.html`.
- **Responsable:** Fundador. Verifica: auditoría interna.
- **Fecha sugerida:** 11 dic 2026.

### H2. Datos personales y financieros del cliente sin política, sin contrato de encargo y con la base del producto sin poder auditarse
- **Criterio:** Ley 1581 de 2012 y Decreto 1074 de 2015: política de tratamiento, autorización, aviso de privacidad, contrato de transmisión o encargo cuando un tercero trata datos por cuenta del responsable, medidas de seguridad, y registro de bases ante la SIC si aplica (umbral: por verificar con un abogado). Buena práctica: separación de datos por cliente verificable.
- **Condición:**
  - **Producto (datos de los clientes).** FREISDOM recibirá nombre, cargo, correo, celular y a veces cédula de empleados del cliente, más saldos contables y fotos (`ops.md` líneas 187 y 307). Se dice que FREISDOM será encargado. No existe la política (borrador previsto para el 15 ene, `launch.md` línea 50) ni el acuerdo de encargo (22 ene, línea 51). La base del producto «tiene más de 200 tablas y su esquema no está versionado completo» (`sql/01_esquema.sql` líneas 24–25): **no hay evidencia** de RLS por empresa en el producto. La separación por empresa aparece como control en `ops.md` riesgo 6, pero no se puede verificar. `sql/09_arreglos_seguridad.sql` línea 302 dice que la llave anónima viaja «en el navegador de todos los clientes de FREISDOM»: no se sabe qué clientes ni qué datos hay hoy en el producto (por verificar).
  - **CRM de ventas (datos de prospectos).** Aquí FREISDOM es **responsable**. `ventas.contactos` guarda persona, cargo, correo, teléfono y notas libres (`sql/01_esquema.sql` líneas 155–180). El referido llega con «permiso» del cliente (`marketing.md` línea 89), pero la tabla no tiene campo para la fuente, la fecha ni la prueba de esa autorización. No hay regla de conservación ni de supresión. El código versionado trae el correo personal del fundador (`sql/04_configuracion.sql` línea 23).
  - **Seguridad del CRM (lectura, sin ejecutar nada).** Bien: RLS activo en las 10 tablas (`sql/02_seguridad.sql` líneas 72–81); sin perfil activo no se ve nada; alcance por rol; `09` deja el borrado solo al super, vuelve actividades y avances de solo inserción y quita `EXECUTE` a `PUBLIC`. Débil: (1) el `README.md` (líneas 24–33) no incluye `07_mover.sql` ni `09_arreglos_seguridad.sql` en el orden de instalación, así que no hay evidencia de que los arreglos estén aplicados; (2) `README.md` líneas 8–10 dice que se puede compartir el proyecto de Supabase con el producto, y `.env.local.example` líneas 1–3 dice que no; (3) `grant all` a `authenticated` (`02` línea 195) incluye privilegios que el RLS no gobierna (por ejemplo `TRUNCATE`); hoy la API no los expone, pero es más de lo necesario.
  - No se sabe en qué país se alojan los datos (reglas de transferencia internacional de la Ley 1581: por verificar).
- **Causa:** el producto se construyó antes del foco y sin versionar; la parte legal se dejó para el final del calendario.
- **Efecto:** una fuga o un cruce de datos entre clientes destruye la propuesta de valor. Exposición a investigación y sanción de la SIC (montos por verificar con un abogado). Un cliente con área jurídica no firmará sin acuerdo de encargo.
- **Recomendación:**
  1. Política de tratamiento, aviso de privacidad y acuerdo de encargo revisados por abogado antes de cualquier carga real. Incluir finalidad (control de activos, **no** decisiones disciplinarias: `ops.md` riesgo 8), seguridad, subencargados (nube), país de alojamiento, devolución y borrado al terminar.
  2. Versionar el esquema del producto y entregar a auditoría la lista de tablas con datos de cliente y su política RLS por empresa. Prueba documentada: un usuario de la empresa A no ve nada de la B.
  3. Proyecto de Supabase separado para el CRM (seguir `.env.local.example`) y corregir el `README.md` con el orden real (incluido `09`).
  4. En el CRM: campo de fuente y fecha de la autorización del referido; regla de conservación; sacar el correo personal del código.
  5. Decidir si aplica el registro de bases ante la SIC (abogado).
- **Responsable:** Fundador (responsable del tratamiento); Desarrollador (esquema y RLS); abogado (documentos). Verifica: auditoría interna.
- **Fecha sugerida:** 15 ene 2027 (documentos y prueba de RLS); 29 ene 2027 (ensayo con datos reales).

### H3. Los documentos se contradicen en lo que se vende, cuándo y con qué garantía
- **Criterio:** COSO, información y comunicación: una sola versión de la oferta, la que va al contrato, al pitch y a la solicitud del fondo. Mandato de la asamblea: «una sola versión del proyecto» (`asamblea.md` línea 7).
- **Condición:**

| Tema | Versión A | Versión B | Efecto |
|---|---|---|---|
| Alcance del arranque | 3 sedes, 1.500 activos, 3.000 referencias (`ops.md` líneas 22–23; **contrato** en `launch.md` línea 51) | 500 activos y 1 bodega u obra (`pricing.md` línea 66; `offer.md` línea 87; `pitch.md` línea 40) | El contrato regalaría 3 veces lo que se cobra |
| Fechas de los pilotos | 1 feb, 15 feb, 1 mar (`ops.md` línea 232; `pitch.md` línea 49) | 3 feb, 17 feb, 3 mar (`offer.md` líneas 112–118; `launch.md` líneas 24–26) | El pitch promete fechas que el plan no usa |
| Calendario de marketing | Cobro del piloto 1 el 12 feb y arranque el 16–18 feb (`marketing.md` líneas 152–154) | Cierre el 29 ene y arranque el 3 feb (`launch.md` línea 85) | La nota del CEO (línea 105) no corrigió la tabla |
| Quién cuenta | «Conteo en sitio» (`pricing.md` línea 38) | El personal del cliente cuenta (`ops.md` §1; `pricing.md` línea 83) | Promesa de servicio que no se puede cumplir |
| Disparador de la garantía | «Los 6 puntos del informe» (`offer.md` línea 102) | «El informe conciliado» (`pricing.md` línea 95); «el informe» (`pitch.md`) | Disputa sobre si se cumplió |
| Cuándo se corre el reloj | Archivos, acceso o conteo tarde (`offer.md` línea 105) | Solo Excel o acceso (`pricing.md` línea 98) | Disputa sobre la fecha del día 15 |
| Reserva de la garantía | 4,5 M en `numbers.json` (línea 26) | 3,0 M «en `numbers.json`» (`offer.md` línea 153; `pricing.md` línea 106; `contador.md` línea 18) | Los documentos citan una cifra que ya cambió |
| Inversión inicial | 12,5 M (`cfo.md`, `numbers.json`) | 11,0 M (`contador.md` línea 32); 16,4 M (`fondo-brief.md`) | Tres presupuestos para la misma solicitud |
| Caja necesaria (arranque 1,0 M / 1,5 M) | 77,0 M / 67,5 M (`cfo.md` líneas 14–15) | 75,2 M / 65,7 M (`pricing.md` línea 58); 79,9 M (`contador.md`) | Cifras distintas para la tesis |
| Webinars año 1 | 4, 1,2 M (`cfo.md` línea 7) | 3, 0,9 M (`marketing.md` línea 202; `aval-fondo.md`); 1,8 M (`fondo-brief.md`) | — |
| Comisión de referido | 10 % solo el primer año (`marketing.md` línea 67; tesis 10.1) | Para siempre en `numbers.json` (`contador.md` ajuste 6) | Proyección de años 2–3 subestimada |
| Utilidad operativa año 1 | −83.503.200 (`cfo.md`) | −83.203.200 (`contador.md` línea 44) | El contador trabajó sobre una versión anterior |
| Marca y oferta | «Cuadre en 15», un módulo (`offer.md`) | «Control en 15 días», caja menor, vehículos, 900.000, carga en 48 h, respuesta < 4 h (`brand.md` líneas 96–133) | Material de marca del foco viejo |

- **Causa:** cada área corrige su archivo y anota la inconsistencia, pero nadie es dueño de cerrarla. No hay una hoja maestra de parámetros.
- **Efecto:** el contrato o la solicitud del fondo pueden salir con la cifra equivocada. Un cliente puede exigir el alcance mayor o la fecha menor. Los evaluadores del fondo verán números distintos.
- **Recomendación:** una sola hoja de parámetros aprobados (alcance, precio, fechas, términos de la garantía, reserva, comisión), firmada por el CEO, de la que copian todos los documentos. Cada área corrige su archivo contra esa hoja. `brand.md` se rehace para el foco actual.
- **Responsable:** CEO (hoja maestra); `/founder-pricing`, `/founder-offer`, `/founder-ops`, `/founder-marketing`, `/founder-brand`, `/founder-cfo` y `/contador` (cada uno su archivo).
- **Fecha sugerida:** 18 dic 2026 (antes del primer contacto con el canal).

### H4. Comisiones de referidos y la independencia del revisor fiscal y del contador del cliente
- **Criterio:** el revisor fiscal debe ser independiente de la empresa que audita (Ley 43 de 1990 y el código de ética incorporado en el Decreto 2420 de 2015; alcance exacto por verificar con un abogado). Buena práctica: conflictos de interés revelados por escrito y aceptados por el cliente.
- **Condición:**
  - Bien: sin comisión en plata al revisor fiscal de la empresa referida; comisión del contador a la vista del cliente (`marketing.md` líneas 80–85).
  - Falta: el revisor de la empresa referida sí recibe beneficios no monetarios: «prioridad en los cupos», aparecer en el caso de éxito, acceso de solo lectura al sistema del cliente (`marketing.md` líneas 75–78). Además, el bono 3 le entrega evidencia producida por el proveedor que él recomendó (`offer.md` línea 96). Puede verse como amenaza de interés propio o de familiaridad.
  - El **contador del cliente** recibe 60.000 al mes (`marketing.md` línea 67) y luego decide sobre el borrador de ajustes que produce FREISDOM (`ops.md` día 15, punto 4). Conflicto de interés a revelar.
  - El contador externo de FREISDOM aparece como fuente de referidos (`marketing.md` línea 62): parte relacionada.
  - Los términos del programa no están escritos (`marketing.md`, «Antes del 1 de febrero»). Retención en la fuente y soporte del pago de la comisión: por verificar con el contador.
- **Causa:** el canal elegido es exactamente el profesional que debe ser independiente.
- **Efecto:** el revisor puede quedar con una amenaza a su independencia y el cliente puede impugnar el informe o el dictamen. Riesgo reputacional ante el canal entero.
- **Recomendación:** términos escritos del programa, revisados por abogado: (1) al revisor fiscal de la empresa referida, nada de valor, tampoco prioridad ni aparición en casos sin aceptación escrita del cliente; (2) declaración firmada del referidor: «no soy revisor fiscal de esta empresa»; (3) revelación escrita al cliente de la comisión del contador, firmada antes del pago; (4) el contador externo de FREISDOM no cobra comisión; (5) registro de cada comisión con su soporte.
- **Responsable:** `/founder-marketing` (términos); Fundador (ejecuta); abogado (revisión); contador externo (retenciones).
- **Fecha sugerida:** 15 ene 2027 (antes de las reuniones del 12–22 ene).

### H5. El desarrollador es contratista sin contrato escrito y el código no tiene cesión de derechos
- **Criterio:** Código Sustantivo del Trabajo y Ley 2466 de 2025 (reforma laboral; su alcance sobre la prestación de servicios: por verificar con un abogado laboral): si hay prestación personal, subordinación y pago, hay contrato de trabajo, cualquiera sea su nombre. Ley 100 de 1993: el contratista cotiza a seguridad social (base y verificación por el contratante: por verificar). Ley 23 de 1982 y Decisión Andina 351 de 1993: los derechos patrimoniales sobre el software deben quedar en la empresa por escrito (alcance de la presunción en obras por encargo: por verificar con un abogado).
- **Condición:** «desarrollador full-stack contratista» (`ops.md` línea 9), por prestación de servicios a 4 M al mes fijos (`asamblea/brief.md` línea 31). Recibe tareas con fechas del fundador (`launch.md` líneas 48–58), un monto mensual fijo y un recorte a medio tiempo (`ceo.md` línea 21). Son indicios de subordinación. Trabaja desde ya (dic–ene) sin fuente de pago definida (`launch.md` línea 216). No hay contrato, ni cesión de derechos, ni acuerdo de confidencialidad, ni control de quién tiene las credenciales del repositorio y de Supabase. La tesis dice «registro de software ante DNDA ya obtenido» (`asamblea/brief.md` línea 30): no se sabe a nombre de quién ni qué versión.
- **Causa:** se copió la figura de la tesis sin revisión laboral ni de propiedad intelectual.
- **Efecto:** reclamo de salarios, prestaciones y aportes; el código del producto podría no ser de FREISDOM; un fondo o un inversionista lo pedirá. Si el desarrollador se va (`ops.md` riesgo 11), puede llevarse el acceso.
- **Recomendación:** contrato escrito por entregables (la lista «Piloto 1» de `ops.md` §3), sin horario ni subordinación, o contrato laboral si la relación es continua. Cláusula de cesión de derechos patrimoniales de todo el código pasado y futuro, confidencialidad, devolución de accesos. Verificar cada mes su planilla de seguridad social. Credenciales a nombre de la empresa. Confirmar la titularidad del registro ante la DNDA.
- **Responsable:** Fundador; abogado laboral y de propiedad intelectual.
- **Fecha sugerida:** 18 dic 2026.

### H6. Contrato SaaS y aceptación electrónica: hoy se cobraría antes de firmar
- **Criterio:** Ley 527 de 1999: los mensajes de datos y la firma electrónica tienen valor si se puede probar quién aceptó, qué aceptó y cuándo, y si el documento se conserva íntegro (requisitos de su reglamentación: por verificar con un abogado). Buena práctica: firmar antes de cobrar.
- **Condición:** `ops.md` línea 14 dice que el día 0 es el pago, y la línea 34 envía el contrato y el acuerdo de datos **después** del pago. `launch.md` línea 108 dice lo contrario: firmar antes del pago. El contrato no existe (`launch.md` línea 51, 22 ene). Las actas de entrega a cada empleado se firmarían «en el sistema» (`ops.md` §4, firma electrónica por cotizar). No hay definición de cómo se prueba la aceptación (registro de IP, fecha, versión del documento). Los términos de la garantía no son únicos (H3).
- **Causa:** el recorrido se escribió desde la experiencia del cliente, no desde el contrato.
- **Efecto:** un cliente paga sin términos aceptados; ante un reclamo, la garantía y el alcance se discuten sin documento. Actas de entrega sin valor probatorio.
- **Recomendación:** contrato SaaS con anexo de alcance, anexo de garantía (disparador y reloj únicos), acuerdo de encargo de datos, mes a mes y salida de datos. Aceptación electrónica con registro de quién, qué versión y cuándo, conservado. Regla: **ningún pago sin aceptación registrada**. Validar con abogado el método de firma de las actas.
- **Responsable:** Fundador; `/founder-offer` (términos de la garantía); abogado.
- **Fecha sugerida:** 22 ene 2027.

### H7. Facturación electrónica: no se sabe quién factura, con qué IVA, ni cómo se devuelve la garantía
- **Criterio:** Estatuto Tributario y resoluciones vigentes de la DIAN sobre factura electrónica, RUT, IVA y retenciones; nota crédito para devoluciones; documento soporte para pagos a no obligados a facturar (todo por verificar con el contador). Ingreso de la tarifa de arranque según la Sección 23 (`contador.md` línea 17).
- **Condición:** no se ha decidido si factura una persona natural o una SAS que no está constituida (`launch.md` línea 42). La factura electrónica no está habilitada (línea 52). Los precios se publican «sin IVA» y el IVA está «por confirmar» (`pricing.md` línea 23; `contador.md` línea 27). La tarifa de arranque es reembolsable por la garantía, pero no hay procedimiento de nota crédito ni de devolución. La comisión al contador se pagaría «contra cuenta de cobro o factura» sin definir retención ni soporte (`marketing.md` línea 70). ICA de Bogotá sin modelar.
- **Causa:** la entidad jurídica no está decidida.
- **Efecto:** facturar a nombre de una persona y operar a nombre de otra; IVA mal cobrado que sale del margen; devoluciones sin soporte; costos no deducibles.
- **Recomendación:** decidir la entidad (recomendable la misma que firma el contrato y recibe el fondo). RUT con responsabilidades correctas. Habilitar factura electrónica y emitir una de prueba. Concepto escrito del contador sobre IVA del SaaS y del arranque, ICA y retenciones. Procedimiento de devolución de la garantía con nota crédito. Soporte de cada comisión pagada.
- **Responsable:** Contador externo (decide y habilita); Fundador (ejecuta).
- **Fecha sugerida:** 11 dic 2026 (entidad); 15 ene 2027 (factura de prueba).

### H8. Capital semilla: presupuestos que no cuadran, gastos antes del desembolso y soportes sin definir
- **Criterio:** reglamento y términos vigentes del Fondo Emprender (`fondo-brief.md` línea 15 cita el Acuerdo 3 de 2026: por verificar en la fuente oficial): ejecución según el plan aprobado, soportes de cada gasto e indicadores de gestión para la condonación.
- **Condición:**
  - Tres presupuestos distintos (H3: 16,4 M, 12,5 M y 11,0 M de inversión; operación 120,7 M en `fondo-brief.md` vs. 10,2 M al mes en `cfo.md`).
  - El desarrollador, el abogado y las etiquetas se pagan entre diciembre y marzo «sin presupuesto propio y antes del fondo» (`launch.md` línea 216). No se sabe si el fondo reconoce gastos anteriores al desembolso (por verificar). `contador.md` línea 36 pide no gastar antes del desembolso; el calendario sí gasta.
  - Los indicadores a comprometer (1 empleo, unos 10 clientes al mes 12, 80 % en el nicho, visitas, 3 casos; `aval-fondo.md` línea 55) no tienen cómo medirse: el CRM mide contactos y cierres (`sql/01_esquema.sql`), no el nicho ni los casos.
  - El empleo comprometido es el del propio fundador como trabajador de una SAS no constituida (`fondo-brief.md` línea 42). Si el fondo admite el autoempleo así: por verificar.
  - Elegibilidad: «sin vínculo laboral o contractual con el SENA» (`fondo-brief.md` línea 17) y validación con Tecnoparque SENA pendiente (`asamblea/brief.md` línea 37). Si eso crea un vínculo: por verificar.
  - Bien: la regla de salida y el go/no-go de cinco condiciones (`launch.md` §3 y §4) son buenos controles de entrada.
- **Causa:** el presupuesto se rehízo varias veces y ninguno es la versión oficial.
- **Efecto:** solicitud rechazada; si se aprueba, riesgo de no condonación por gastos sin soporte o indicadores incumplidos.
- **Recomendación:** un solo presupuesto oficial (el de `numbers.json` actualizado con los ajustes de `contador.md`), con versión y fecha. Libro de soportes desde hoy: cada gasto con factura a nombre de la entidad, rubro y paso del recorrido que paga. Ficha de cada indicador: definición, fuente (CRM o facturación) y responsable. Confirmar en los términos de 2027: gastos previos, autoempleo, SaaS, Tecnoparque.
- **Responsable:** `/founder-cfo` y `/contador` (presupuesto único); Fundador (soportes y términos); `/founder-plan` (indicadores).
- **Fecha sugerida:** 22 ene 2027 (presupuesto); desde hoy (soportes).

### H9. Gobierno y monitoreo: no hay sociedad, la «junta» es un ejercicio y el tablero no se actualiza
- **Criterio:** Ley 1258 de 2008: las decisiones de la sociedad las toman sus órganos y constan en actas. COSO, ambiente de control y monitoreo: roles definidos y seguimiento de lo ordenado.
- **Condición:**
  - La SAS no está constituida (`launch.md` línea 42). La «junta» y la «asamblea» son ejercicios con tres lentes de análisis, no órganos societarios (`aval-fondo.md` línea 9). El «accionista mayoritario» aprueba (`ceo.md` línea 6), pero no hay sociedad ni libro de actas, y no se sabe quiénes son los demás accionistas.
  - `ceo.md` y `contador.md` remiten pendientes a un «revisor fiscal» de FREISDOM (`ceo.md` línea 63; `contador.md` líneas 178–186). No existe en el presupuesto. Si una SAS de este tamaño está obligada a tenerlo: por verificar con el contador.
  - El tablero tiene las órdenes 2 a 9 en «Pendiente» (`ceo.md` líneas 32–39), aunque sus documentos ya existen. Las «Recomendaciones del contador» no tienen responsable con nombre ni fecha.
  - Una sola persona vende, carga, concilia, aprueba pagos y lleva el tablero. No hay segregación de funciones (normal en esta etapa, pero hay que compensarla).
- **Causa:** etapa de fundador único.
- **Efecto:** decisiones sin validez frente a terceros; órdenes que se pierden; nadie revisa al que ejecuta.
- **Recomendación:** constituir la SAS y llevar libro de actas desde la primera decisión. Aclarar si hay revisor fiscal o solo contador. Actualizar el tablero cada semana: estado real, responsable con nombre y fecha. Control compensatorio: el contador externo revisa cada mes pagos, facturas y devoluciones.
- **Responsable:** Fundador; CEO (tablero); contador externo.
- **Fecha sugerida:** 11 dic 2026 (tablero); según la decisión de H7 (SAS).

### H10. El CRM empuja el proceso viejo y hay promesas comerciales sin prueba
- **Criterio:** el proceso documentado debe ser el aprobado (precio antes de la demo, piloto pagado). Publicidad: lo que se promete debe poder cumplirse y probarse (Ley 1480 de 2011 en lo que aplique; entre empresas, las reglas de competencia desleal; por verificar con un abogado).
- **Condición:** el CRM tiene «Piloto activo» antes de «Cotizado» y sugiere «ofrecer ver el sistema antes de dar precio» (`sql/04_configuracion.sql` línea 113; `docs/proceso.html` línea 353). Usa «módulos» (`sql/01_esquema.sql` línea 167). El pitch dice «Pensado para contar sin señal» y nombra Siigo, World Office y SAP B1 (`pitch.md` líneas 22 y 24), sin prueba en obra ni con esos ERP. Las comparaciones con Giitic y SmartAssets salen de fragmentos de buscador, sin abrir los sitios (`competitors-v2.md` línea 5).
- **Causa:** el CRM se construyó para el foco anterior.
- **Efecto:** el fundador registra un proceso distinto del que vende; las métricas del embudo no sirven para el fondo. Reclamos por promesas incumplidas o por comparaciones no verificadas.
- **Recomendación:** ajustar etapas y respuestas del CRM al proceso aprobado (desde Configuración, sin tocar código). Decir «sin señal» y nombrar ERP solo después del ensayo del 29 ene. Comparaciones con competidores solo con fuente verificada y fecha.
- **Responsable:** Fundador (CRM); `/founder-marketing` (mensajes).
- **Fecha sugerida:** 29 ene 2027.

### H11. Entrada a obra sin SG-SST, ARL ni pólizas confirmadas
- **Criterio:** Decreto 1072 de 2015 y Resolución 0312 de 2019 (SG-SST según tamaño de la empresa); afiliación a ARL de quien entra a obra.
- **Condición:** el fundador entra a obra el día 5 de cada piloto (`ops.md` día 5). ARL, elementos de protección y pólizas (RC profesional, ciberriesgo, RC extracontractual) están «por cotizar» (`ops.md` §4). No hay evidencia de SG-SST.
- **Causa:** se dejó para después del presupuesto.
- **Efecto:** accidente sin cobertura; una constructora puede negar la entrada.
- **Recomendación:** ARL vigente con la clase de riesgo correcta antes del 3 feb; SG-SST mínimo según la Resolución 0312 (alcance por verificar); cotizar y decidir las tres pólizas.
- **Responsable:** Fundador; contador externo (afiliaciones).
- **Fecha sugerida:** 29 ene 2027.

## Cumplimiento normativo

Estado: **Cumple** / **No cumple** / **Sin evidencia**. Como no hay operación, «no cumple» significa que el control requerido no existe hoy y debe existir antes de operar.

| Tema | Estado | Evidencia | Qué falta |
|---|---|---|---|
| Datos personales: política, aviso, autorización (Ley 1581 de 2012; Decreto 1074 de 2015) | No cumple | `launch.md` línea 50 (borrador al 15 ene) | Política, aviso, registro de autorizaciones en el CRM |
| Encargo del tratamiento en el contrato SaaS | No cumple | `ops.md` línea 307; `launch.md` línea 51 | Acuerdo de encargo firmado antes de cargar datos |
| Registro de bases ante la SIC | Sin evidencia | `ops.md` línea 307 | Concepto del abogado sobre si aplica |
| Seguridad de la información del producto | Sin evidencia | `sql/01_esquema.sql` líneas 24–25 | Esquema versionado y prueba de RLS por empresa |
| Seguridad del CRM de ventas | Cumple en diseño, sin evidencia de aplicación | `sql/02` y `sql/09`; `README.md` líneas 24–33 | Confirmar que `07` y `09` están aplicados; proyecto separado |
| Mensajes de datos y aceptación en línea (Ley 527 de 1999) | No cumple | `ops.md` línea 34 vs. `launch.md` línea 108 | Método de aceptación con registro; firmar antes de cobrar |
| Factura electrónica, RUT, IVA, retenciones | No cumple | `launch.md` líneas 42 y 52; `pricing.md` línea 23 | Entidad, habilitación, concepto de IVA e ICA, nota crédito |
| Sociedad, libros y asamblea (Ley 1258 de 2008) | No cumple | `launch.md` línea 42 | Constituir SAS; libro de actas |
| Contratista y seguridad social (CST, Ley 2466 de 2025, Ley 100 de 1993) | Sin evidencia | `ops.md` línea 9; `asamblea/brief.md` línea 31 | Contrato escrito; revisión laboral; verificación de aportes |
| SG-SST (Decreto 1072 de 2015; Resolución 0312 de 2019) | Sin evidencia | `ops.md` §4 | SG-SST mínimo; ARL |
| Propiedad intelectual del software (Ley 23 de 1982; Decisión 351 de 1993) | No cumple | No hay cesión escrita | Cesión de derechos; titularidad del registro DNDA |
| Marca (Decisión 486 de 2000) | Sin evidencia | `brand.md` línea 82 (búsqueda pendiente) | Búsqueda y solicitud en la SIC (clases 9 y 42) |
| Promesas y garantía (Ley 1480 de 2011 en lo que aplique a B2B) | No cumple | H3 y H10 | Términos únicos; promesas probadas |
| Independencia del revisor fiscal (Ley 43 de 1990) | Cumple en parte | `marketing.md` líneas 80–85 | Términos escritos; beneficios no monetarios; revelación al cliente |
| Recursos públicos: ejecución, soportes, indicadores (Fondo Emprender) | Sin evidencia (aún no se radica) | `launch.md` §4; `aval-fondo.md` | Presupuesto único; libro de soportes; ficha de indicadores; términos 2027 |

## Seguimiento de hallazgos anteriores

Es el primer informe de auditoría interna. No hay hallazgos anteriores. La próxima revisión verifica H1 a H11, con prioridad en H1, H3, H5 y H7 (fechas en diciembre) y en H2 y H6 antes del 22 de enero de 2027.

---
*Este informe revisa documentos y código en modo de solo lectura. No ejecuta consultas ni prueba la base de datos. Las normas se citan como referencia; artículos, umbrales, tarifas, plazos y sanciones están «por verificar con un abogado o contador». No es asesoría legal, laboral ni tributaria.*
