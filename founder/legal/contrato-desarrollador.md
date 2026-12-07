**Borrador para revisión de abogado. No es asesoría legal.**

*Preparado el 7 de diciembre de 2026 para la acción A7 (hallazgo H5, `founder/auditoria-interna.md`). Todo lo marcado «por verificar» debe confirmarlo un abogado laboral y de propiedad intelectual antes de firmar.*

# CONTRATO DE PRESTACIÓN DE SERVICIOS DE DESARROLLO DE SOFTWARE

Entre los suscritos:

**EL CONTRATANTE:** ______________________________, mayor de edad, identificado con cédula de ciudadanía n.º ______________ de ______________, domiciliado en ______________, quien actúa en nombre propio como persona natural y para el proyecto empresarial denominado **FREISDOM**, en adelante «EL CONTRATANTE».

**EL CONTRATISTA:** ______________________________, mayor de edad, identificado con cédula de ciudadanía n.º ______________ de ______________, domiciliado en ______________, RUT n.º ______________, en adelante «EL CONTRATISTA».

Acuerdan celebrar el presente contrato de prestación de servicios, que se regirá por las siguientes cláusulas:

## PRIMERA. Objeto
EL CONTRATISTA se obliga, con plena autonomía técnica y administrativa, a desarrollar y entregar las funciones del software de toma física y conciliación de inventarios y activos fijos de FREISDOM (en adelante «EL SOFTWARE») necesarias para el **Piloto 1**, a saber:

1. **Importador de Excel** con validaciones, sobre las plantillas «Inventario», «Activos», «Responsables», «Ubicaciones» y «Cuadre»; empresas y roles; enlace seguro de carga; **cuadre libro contra balance**.
2. **Conteo desde el celular sin señal:** lectura de QR y código de barras, conteo ciego, foto, registro «no está en el libro», sincronización al recuperar conexión.
3. **Conciliación e informe de 6 puntos:** tablero de avance, reconteo por otra pareja, motor de conciliación, explicación por diferencia, informe en PDF y Excel, registro de auditoría.
4. **C1.** Registro de movimientos entre la fecha de corte y el conteo (o decisión escrita de congelar) y conciliación hacia atrás hasta el corte.
5. **C2.** Reglas de valor: inventario al costo del libro; activo al valor neto en libros; sobrante sin valor hasta que lo asigne el contador del cliente.
6. **C3.** Causa, fecha estimada («última vez visto») y soporte adjunto por cada diferencia.
7. **C7.** Leyenda en PDF y Excel: el informe no es comprobante contable, dictamen ni documento tributario.
8. **C8.** Conteo bloqueado al cerrar la ubicación; actas con quién, cuándo, versión y huella del documento.
9. Separación de datos entre empresas (cada empresa cliente solo ve sus datos), con prueba escrita.

Las funciones C4 a C6 se entregan, como mínimo, como marcas en el informe. Las funciones C9 a C14 no hacen parte de este contrato, salvo otrosí.

## SEGUNDA. Entregables y fechas

| Entrega | Fecha límite | Contenido | Criterio de aceptación |
|---|---|---|---|
| 1 | **8 de enero de 2027** | Ítem 1 (plantillas, importador, cuadre) e informe de ejemplo con los 6 puntos sobre datos de prueba | Importa un Excel de prueba de EL CONTRATANTE sin errores no reportados; el cuadre coincide |
| 2 | **15 de enero de 2027** | Ítem 2 (conteo sin señal) | Conteo de prueba en modo avión que sincroniza sin pérdida |
| 3 | **22 de enero de 2027** | Ítems 3 a 9 | Informe de 6 puntos generado sobre datos de prueba; prueba de separación entre empresas |

Cada entrega incluye el código fuente en el repositorio de EL CONTRATANTE, instrucciones para instalarlo y una nota de lo que hace y lo que falta. EL CONTRATANTE tiene ______ días hábiles para aceptar u objetar por escrito (correo electrónico vale). Si no objeta en ese plazo, la entrega se entiende aceptada.

Además, EL CONTRATISTA prestará soporte técnico al ensayo en obra real (25 a 29 de enero de 2027) y al Piloto 1 hasta el ______ de ______ de 2027.

## TERCERA. Precio y forma de pago
El precio total es de **$______________ (______________ pesos)**, que [incluye / no incluye] IVA si EL CONTRATISTA es responsable de él (por verificar con el contador).

Se paga según **una** de las siguientes opciones (marcar la escogida y tachar las demás):

- [ ] **Opción A. Por entregable:** $________ contra la entrega 1 aceptada; $________ contra la entrega 2; $________ contra la entrega 3.
- [ ] **Opción B. Atado a las tarifas de arranque de los pilotos:** el ______ % de cada tarifa de arranque efectivamente recibida y no devuelta por garantía, pagado dentro de los ______ días siguientes a su recaudo, hasta completar el precio total.
- [ ] **Opción C. Diferido al desembolso del fondo:** el precio total (o el saldo) se paga dentro de los ______ días siguientes al primer desembolso del Fondo Emprender u otra fuente de financiación a favor de EL CONTRATANTE o de la sociedad a la que se ceda este contrato.
- [ ] **Opción D. Mixta:** anticipo de $________ a la firma; el saldo según la opción ______.

**Fecha límite de pago:** si en las opciones B o C el precio no se ha pagado completo al ______ de ______ de 2027, el saldo [se paga en ______ cuotas mensuales de $________ / se reduce a lo entregado y aceptado / otra: ______]. Las partes reconocen que el pago diferido depende de hechos inciertos y lo aceptan libremente.

Cada pago exige: (i) cuenta de cobro o factura electrónica, según corresponda, y (ii) la constancia de la cláusula décima. Las retenciones en la fuente se aplican según la ley (por verificar con el contador).

## CUARTA. Cesión total de derechos patrimoniales
4.1. EL CONTRATISTA **cede a EL CONTRATANTE, de forma total, exclusiva, sin límite de territorio y por todo el tiempo de protección legal**, todos los derechos patrimoniales de autor sobre el código fuente, código objeto, bases de datos, esquemas, diseños, documentación, manuales, interfaces y demás obras que cree en ejecución de este contrato (en adelante «LAS OBRAS»), incluidos los derechos de reproducción, transformación, adaptación, distribución, comunicación pública, puesta a disposición, alquiler y licenciamiento a terceros, por cualquier medio conocido o por conocer.
4.2. La remuneración de esta cesión está incluida en el precio de la cláusula tercera.
4.3. EL CONTRATISTA conserva los derechos morales que la ley le reconoce y no se opondrá a modificaciones necesarias para el uso, mantenimiento y evolución del software.
4.4. Esta cláusula se pacta por escrito y en forma expresa, sin perjuicio de la presunción del artículo 20 de la Ley 23 de 1982, modificado por el artículo 28 de la Ley 1450 de 2011 (redacción vigente: artículo por verificar), y de la Decisión Andina 351 de 1993. Las partes acuerdan que la cesión va más allá de esa presunción: cubre todos los usos, no solo los necesarios para las actividades habituales de EL CONTRATANTE. Formalidades de la cesión (art. 183 de la Ley 23 de 1982 y sus modificaciones; si se requiere reconocimiento de firma o registro ante la DNDA): por verificar.
4.5. **Software de terceros y de código abierto:** EL CONTRATISTA listará cada librería o componente de terceros usado y su licencia, y no usará componentes cuya licencia obligue a publicar el código de FREISDOM sin autorización escrita de EL CONTRATANTE.
4.6. **Herramientas previas de EL CONTRATISTA:** si usa código propio creado antes de este contrato, lo listará en el Anexo 1 y otorga sobre él una licencia gratuita, perpetua, no exclusiva, transferible y sublicenciable para usarlo dentro del SOFTWARE. Lo que no esté en el Anexo 1 se entiende cubierto por la cesión del numeral 4.1 o por el documento separado de cesión de código existente.
4.7. EL CONTRATISTA declara que LAS OBRAS son originales y no infringen derechos de terceros, y responderá si lo hacen.

## QUINTA. Documentación y accesos a nombre de la empresa
5.1. Todo repositorio de código, proyecto de base de datos o nube (por ejemplo, GitHub y Supabase), dominio, correo técnico, llave de API y cuenta de servicio del SOFTWARE estará **a nombre de EL CONTRATANTE** (y luego de la sociedad). EL CONTRATISTA trabajará con acceso de colaborador.
5.2. EL CONTRATISTA no creará cuentas del SOFTWARE a su nombre. Si existe alguna, la transferirá a EL CONTRATANTE dentro de los ______ días siguientes a la firma.
5.3. Al terminar el contrato, o cuando EL CONTRATANTE lo pida, EL CONTRATISTA entregará todo el código, la documentación y las credenciales, y borrará las copias que conserve, certificándolo por escrito.
5.4. EL CONTRATISTA mantendrá documentación suficiente para que otro desarrollador continúe el trabajo: instalación, esquema de base de datos versionado, variables de entorno (sin valores secretos en el repositorio) y decisiones técnicas.

## SEXTA. Confidencialidad y datos personales
6.1. EL CONTRATISTA guardará reserva sobre toda información de EL CONTRATANTE y de sus clientes: datos de inventarios y activos, datos personales, método de trabajo, precios, planes y código. La obligación dura la vigencia del contrato y ______ años más.
6.2. Frente a los datos personales de los clientes, EL CONTRATISTA actúa como encargado o subencargado del tratamiento (Ley 1581 de 2012; calificación por verificar): solo los trata para ejecutar este contrato, con medidas de seguridad, y no los copia fuera de los sistemas de EL CONTRATANTE.
6.3. EL CONTRATISTA no habla con clientes de FREISDOM salvo autorización escrita de EL CONTRATANTE.

## SÉPTIMA. No competencia y no captación (limitada, por verificar)
Durante la vigencia del contrato y ______ meses después, EL CONTRATISTA no desarrollará para terceros un software de toma física y conciliación de inventarios y activos fijos que use el código, el diseño o la información confidencial de FREISDOM, ni ofrecerá servicios directamente a clientes que conoció por este contrato. **Validez, alcance y plazo de esta cláusula en Colombia (libertad de trabajo, art. 26 de la Constitución): por verificar con abogado.** Si un juez la encuentra excesiva, se reduce a lo permitido sin afectar las demás cláusulas.

## OCTAVA. Independencia (sin subordinación)
8.1. EL CONTRATISTA actúa con autonomía técnica, administrativa y financiera, con sus propios equipos y en el lugar y horario que él decida. No hay horario, ni jornada, ni órdenes sobre la forma de trabajar: EL CONTRATANTE solo define los entregables, las fechas y los criterios de aceptación.
8.2. EL CONTRATISTA puede prestar servicios a otras personas, salvo lo previsto en la cláusula séptima.
8.3. Este contrato no genera relación laboral ni prestaciones sociales.
8.4. **Nota para el abogado (riesgo de contrato realidad):** si en la práctica hay prestación personal, subordinación y pago, la relación se considera laboral sin importar el nombre del contrato (Código Sustantivo del Trabajo). La **Ley 2466 de 2025** (reforma laboral) puede haber endurecido las reglas sobre prestación de servicios y la presunción de contrato de trabajo: **alcance por verificar**. Indicios a evitar: monto mensual fijo sin entregables, tareas diarias asignadas, horario, reuniones obligatorias. Si la relación será continua y de tiempo completo, el abogado debe evaluar un contrato laboral.

## NOVENA. Plazo y terminación
Vigencia desde la firma hasta el ______ de ______ de 2027. Cualquiera de las partes puede terminarlo por incumplimiento grave de la otra, avisando por escrito con ______ días para corregir. EL CONTRATANTE puede terminarlo sin causa con ______ días de aviso, pagando lo entregado y aceptado. A la terminación aplica la cláusula 5.3; las cláusulas cuarta, sexta y séptima sobreviven.

## DÉCIMA. Seguridad social del contratista
EL CONTRATISTA cotizará a salud, pensión y riesgos laborales como trabajador independiente, sobre el ingreso base que fije la ley (base y porcentajes: por verificar con el contador). Antes de cada pago entregará la planilla PILA pagada del periodo. EL CONTRATANTE verificará la planilla antes de pagar y conservará copia (obligación de verificación del contratante: por verificar).

## UNDÉCIMA. Cesión del contrato a la sociedad
EL CONTRATANTE constituirá una sociedad por acciones simplificada (SAS) para FREISDOM, prevista después del 1 de enero de 2027. **EL CONTRATISTA acepta desde ya** que EL CONTRATANTE ceda a esa sociedad su posición en este contrato y todos los derechos cedidos en la cláusula cuarta, bastando para ello una comunicación escrita a EL CONTRATISTA con el nombre y NIT de la sociedad. Desde esa comunicación, la sociedad será EL CONTRATANTE para todos los efectos, y los pagos pendientes, incluidos los diferidos, quedarán a su cargo (liberación de EL CONTRATANTE persona natural: por verificar).

## DUODÉCIMA. Varios
- Las comunicaciones y aceptaciones por correo electrónico a las direcciones ______________ y ______________ son válidas (Ley 527 de 1999).
- Cualquier cambio se hace por otrosí escrito.
- Controversias: arreglo directo durante ______ días; luego, conciliación en ______________ y, si no, juez competente de ______________.

Firmado en ______________, el ______ de ______________ de 20___, en dos ejemplares.

| EL CONTRATANTE | EL CONTRATISTA |
|---|---|
| ______________________________ | ______________________________ |
| C.C. ______________ | C.C. ______________ |

**Anexo 1.** Herramientas o código previo de EL CONTRATISTA licenciado (cláusula 4.6): ______________________________ (si no hay, escribir «Ninguno»).
**Anexo 2.** Librerías de terceros y sus licencias (cláusula 4.5): se actualiza con cada entrega.
