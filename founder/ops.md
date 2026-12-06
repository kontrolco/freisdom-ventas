> Esta versión (6 dic 2026) reemplaza la anterior, hecha para el foco amplio (caja menor, legalizaciones, vehículos). La anterior queda en el historial de git (commit f15ffcc).

# Operaciones de FREISDOM: toma física y conciliación en 15 días

Orden 3 del CEO (`founder/ceo.md`). Foco aprobado: **un módulo**. Toma física y conciliación libro-físico de **inventarios y activos fijos**. Cliente: pyme mediana de Bogotá con un faltante o un hallazgo del revisor fiscal reciente. Construcción primero.

Promesa: **«En 15 días sabes qué tienes, dónde está y quién lo tiene, cuadrado con tu contabilidad, sin digitar».**

Equipo del año 1: fundador a medio tiempo, un desarrollador full-stack contratista y el contador externo.

Convenciones:
- **SUPUESTO** = estimado, no medido. Se mide en los 3 pilotos (feb–mar 2027).
- **Por cotizar** = no hay precio. No se inventa ninguno.
- Los días son calendario. El día 0 es el pago de la tarifa de arranque.
- No es asesoría legal, laboral ni tributaria.

---

## 1. Recorrido del cliente, del minuto 0 al día 30

### Alcance de un arranque (SUPUESTO, se ajusta en los pilotos)
- Hasta 500 activos fijos y el inventario de 1 bodega u obra en Bogotá (peldaño «Una obra»).
- Si las referencias de inventario pasan de 3.000, se cotiza aparte.
- Una fecha de corte contable.
- Si el cliente tiene más, se parte en dos arranques o se cotiza aparte. Se dice antes de firmar.

### Minuto 0: los primeros 5 minutos
El cliente dijo que sí y pagó el arranque. En menos de 5 minutos recibe, por correo y por WhatsApp:
1. Un mensaje con nombre propio: «Soy [fundador]. Yo llevo tu arranque».
2. **Su fecha del día 15, escrita.** Ejemplo: «Tu entrega es el 18 de febrero».
3. Las dos plantillas de Excel (inventario y activos fijos) y un enlace seguro para subirlas. Nada por WhatsApp.
4. Una lista de una página: qué necesitamos de ti y qué día.
5. Tres horarios para la reunión de arranque (día 1).
6. El contrato y el acuerdo de tratamiento de datos para firmar.

Lo que el cliente siente: «ya empezó, y sé cuándo termina».

### Día 1: datos
- **Reunión de arranque, 45 minutos.** Van el gerente administrativo-financiero, el contador y el almacenista o jefe de activos. Se invita al revisor fiscal.
- Se acuerdan:
  - La **fecha de corte** contable.
  - Las sedes, obras y bodegas a contar.
  - **Quién cuenta y qué días** (calendario firmado).
  - Si se congelan los movimientos durante el conteo o se anotan aparte.
- El cliente sube lo que ya tiene: el auxiliar de inventarios, el listado de activos fijos y el balance de prueba a la fecha de corte. **No digita nada nuevo.** Si su ERP exporta otro formato, lo mandamos así y nosotros lo pasamos a la plantilla.
- **El reloj de la garantía corre desde que llegan los archivos completos y el acceso a la bodega u obra.** Si los archivos, el acceso o el conteo del cliente llegan tarde, el día 15 se corre los mismos días, por escrito.

### Días 2 y 3: carga
Lo hace FREISDOM. El cliente no hace nada.
1. Revisar columnas, duplicados, códigos vacíos y unidades de medida.
2. **Cuadrar el libro con el balance:** el total por cuenta (PUC 14 inventarios, 15 propiedad, planta y equipo) debe dar igual al balance de prueba. Si no da, la diferencia se reporta aparte. No se esconde.
3. Importar al sistema.
4. Revisar 10 registros al azar contra el Excel.
5. Generar las etiquetas QR.
6. Enviar al cliente: «Así se ven tus primeros 10 activos» (captura) y «Cargamos N activos y M referencias, por $X en libros».

### Día 4: etiquetas y capacitación
- Llegan las etiquetas impresas a la sede principal.
- Capacitación de 30 minutos a los que van a contar, por videollamada o en sitio.
- Cada contador abre el enlace en su celular, entra con su usuario y hace un conteo de prueba.

### Días 5 a 9: conteo físico
**Quién cuenta:** personal del cliente (almacenistas, auxiliares, residentes de obra), en **parejas**: uno cuenta y escanea, otro verifica. El responsable de un área no cuenta solo su propia área.

**Con qué:** el **celular** del contador, con la cámara, en una página web. No se instala nada. Lee **QR** y **código de barras**. Un lector de código de barras externo solo si hace falta (por cotizar).

**Etiquetas:**
- **Activos fijos:** una etiqueta QR por activo. Se pega en el momento del conteo. Si el activo ya tiene placa, se usa la placa.
- **Inventario:** no se etiqueta cada unidad. Se etiqueta la **ubicación** (estante, zona, contenedor) con un QR. El ítem se lee por su código de barras del fabricante, o se busca por código o nombre.

**Cómo es un conteo:**
1. Escanear el QR de la ubicación.
2. Escanear el ítem o el activo.
3. Escribir la cantidad (inventario) o confirmar estado y responsable (activo).
4. Foto opcional.
5. Si algo no está en el libro: «no está en el libro» y se registra como posible sobrante, con foto.
6. Cerrar la ubicación.

**Conteo ciego:** el celular **no muestra la cantidad del libro**. Así nadie copia el número.

- **Día 5:** el fundador acompaña en sitio el primer conteo (la obra o sede más grande).
- **Días 6 a 9:** seguimiento remoto. Tablero de avance por ubicación. Llamada corta diaria si algo se atrasa.
- **Día 7:** punto de control. Si el conteo va por debajo del 50 %, se avisa al gerente ese día y se acuerda cómo recuperar.

### Día 10: reconteo
- El sistema lista las diferencias por encima de un umbral (SUPUESTO: más del 2 % en cantidad o más de un valor que define el cliente con su contador).
- **Otra pareja** las recuenta. Vale el segundo conteo; el primero queda guardado.

### Días 11 a 13: conciliación
1. Cruce libro contra físico, por código y por ubicación.
2. Cada diferencia se clasifica:
   - **Faltante** (está en el libro, no apareció).
   - **Sobrante** (apareció, no está en el libro).
   - **Error de ubicación** (está, pero en otra sede u obra).
   - **Error de registro** (código, unidad de medida o duplicado).
   - **Responsable distinto** (el activo lo tiene otra persona).
3. Se valoriza con el costo del libro del cliente. FREISDOM no recalcula costos ni depreciación.
4. El almacenista o responsable escribe la explicación de cada diferencia en el sistema.

### Día 14: borrador
- Revisión de 1 hora con el contador del cliente. Se invita al revisor fiscal.
- Se corrigen errores de registro antes de cerrar el informe.

### Día 15: entrega
Reunión de 1 hora con el gerente, el contador y el revisor fiscal si quiere. El cliente recibe:

1. **Resumen de una página:**
   - Total en libros contra total físico, por cuenta contable.
   - **Faltantes:** número de ítems y valor.
   - **Sobrantes:** número de ítems y valor.
   - **Diferencia neta** en pesos.
   - Exactitud del inventario (% de ítems sin diferencia).
   - Activos sin responsable y activos no encontrados.
2. **Informe de diferencias** (PDF y Excel), una fila por diferencia: código, descripción, ubicación en libro y física, responsable, cantidad en libro, cantidad física, costo unitario, **valor de la diferencia**, tipo, explicación del responsable, estado.
3. **Listado de activos por responsable,** con un acta de entrega para que cada persona firme.
4. **Borrador de ajustes contables** para que el contador del cliente decida. FREISDOM no hace asientos ni los aprueba.
5. **Registro de cada conteo:** quién contó, cuándo, en qué ubicación, con qué usuario, primer y segundo conteo, fotos. Exportable.
6. **Toda la base en Excel.** Los datos son del cliente.

**Lo que puede usar el revisor fiscal:** el registro de conteos, el reconteo hecho por otra pareja, la fecha de corte, el cuadre libro-balance y el informe de diferencias con explicaciones. Le sirve como evidencia de la toma física (si asistió o la revisa, aplica sus propios procedimientos, por ejemplo de la NIA 501). **No es un dictamen ni un papel de trabajo completo.** El revisor decide qué usa. Confirmarlo con revisores del canal antes del primer piloto.

**La garantía se cumple si:** el informe de los puntos 1 a 6 se entrega el día 15 (corrido por los días de demora del cliente, si los hubo). Si no, se devuelve la tarifa de arranque. Las condiciones exactas las escribe `/founder-offer`.

### Días 16 a 29: operación
- El cliente registra **traslados** (de una obra a otra) y **asignaciones** (quién recibe un activo), con acta.
- Soporte por WhatsApp en horario hábil.
- Se agenda el primer **conteo cíclico**: una bodega u obra por mes, no todo.

### Día 30: renovación
- Revisión de 30 minutos: quién entró, cuántos traslados se registraron, cuántas diferencias se cerraron.
- Se cobra la mensualidad de 600.000. Mes a mes.
- Qué paga la mensualidad: mantener cuadrado lo que se contó (traslados, asignaciones, conteos cíclicos y una conciliación mensual contra el auxiliar que exporta su contabilidad).
- Si renueva: pedir permiso para el caso documentado y una referencia, y pedirle al contador o revisor que presente a otro cliente.
- Si no renueva: preguntar por qué y anotarlo. Es el dato más importante de los pilotos.

---

## 2. Quién carga, con qué plantilla y cuántas horas

### Quién carga
- **El cliente** solo exporta lo que ya tiene (auxiliar, listado de activos, balance de prueba). Tiempo estimado: 2 horas de su auxiliar (SUPUESTO).
- **El fundador** revisa el Excel y hace el cuadre con el balance. Es trabajo contable.
- **El desarrollador** limpia, importa y genera etiquetas.
- Regla: si el cliente tuvo que digitar algo, se rompió la promesa.

### Plantilla de inventario (hoja «Inventario»)
| Columna | Obligatoria | Nota |
|---|---|---|
| codigo_item | Sí | Código del ERP o del Excel |
| descripcion | Sí | |
| unidad_medida | Sí | Und, kg, m, m², m³, gl, bulto… |
| codigo_barras | No | Si el producto trae uno del fabricante |
| sede_obra | Sí | |
| bodega_ubicacion | Sí | Bodega, estante o zona |
| cantidad_libro | Sí | A la fecha de corte |
| costo_unitario | Sí | El del libro |
| valor_libro | Sí | Se valida: cantidad × costo |
| cuenta_contable | Sí | PUC, grupo 14 |
| centro_costo | No | En construcción: la obra |
| lote_serial | No | |
| responsable_bodega | No | Almacenista a cargo |
| fecha_corte | Sí | Una sola por archivo |

### Plantilla de activos fijos (hoja «Activos»)
| Columna | Obligatoria | Nota |
|---|---|---|
| codigo_activo | Sí | Placa o código interno |
| placa_existente | Sí | Sí / No. Si es No, se etiqueta con QR |
| descripcion | Sí | |
| clase | Sí | Maquinaria, equipo de obra, herramienta, cómputo, muebles, vehículo… |
| marca | No | |
| modelo | No | |
| serial | No | Muy útil para herramienta y cómputo |
| sede_obra | Sí | |
| area_ubicacion | Sí | |
| responsable | Sí | Nombre del que lo tiene |
| centro_costo | No | |
| cuenta_contable | Sí | PUC, grupo 15 |
| fecha_adquisicion | Sí | |
| costo_historico | Sí | |
| depreciacion_acumulada | Sí | La del libro. No se recalcula |
| valor_neto_libros | Sí | Se valida: costo − depreciación |
| estado | Sí | En uso, en bodega, en reparación, para baja |
| fecha_corte | Sí | |

### Hojas de apoyo
- **«Responsables»:** nombre, cargo, área, correo o celular. El número de cédula **solo si el cliente lo exige para el acta** (minimizar datos personales).
- **«Ubicaciones»:** sede u obra, dirección, bodega o área.
- **«Cuadre»:** saldo de cada cuenta 14xx y 15xx según el balance de prueba a la fecha de corte.

### Horas por arranque (SUPUESTO; se miden en cada piloto)
| Paso | Día | Quién | Horas FREISDOM | Horas del cliente |
|---|---|---|---:|---:|
| Bienvenida y envío de plantillas | 0 | Fundador | 0,5 | 0 |
| Reunión de arranque | 1 | Fundador | 1,0 | 1 por persona (3 personas) |
| Revisión del Excel y cuadre con el balance | 1–2 | Fundador | 2,0 | 2 (exportar) |
| Limpieza e importación | 2–3 | Desarrollador | 2,5 | 0 |
| Control de 10 registros y capturas | 3 | Fundador | 0,5 | 0 |
| Etiquetas: archivo y coordinación de impresión | 3–4 | Desarrollador | 1,0 | 0 |
| Capacitación a contadores | 4 | Fundador | 1,0 | 0,5 por contador |
| Acompañamiento en sitio, primer conteo (con desplazamiento) | 5 | Fundador | 4,0 | — |
| Seguimiento remoto y soporte del conteo | 6–9 | Fundador 1 · Desarrollador 1 | 2,0 | Conteo: ver abajo |
| Reconteo dirigido | 10 | Fundador | 1,0 | 2–4 |
| Conciliación y clasificación | 11–13 | Fundador | 2,5 | 2 (explicaciones) |
| Borrador con el contador | 14 | Fundador | 1,0 | 1 |
| Entrega del día 15 | 15 | Fundador | 1,0 | 1 por persona |
| **Total** | | **Fundador 15,5 · Desarrollador 4,5** | **20,0** | |

- El total coincide con las 20 h por implementación de la tesis (10.2). Es una coincidencia buscada, no una medición.
- **El conteo lo pone el cliente.** SUPUESTO: una pareja etiqueta y escanea 40 a 60 activos por hora, o 30 a 60 referencias por hora. 1.500 activos ≈ 25 a 40 horas-pareja.
- Los primeros pilotos tomarán más (SUPUESTO: 1,5 veces, unas 30 h). Por eso no se arrancan dos pilotos en la misma quincena.

### Cuántos arranques caben al mes
Supuestos:
- Fundador a medio tiempo: 20 h por semana ≈ **86 h al mes** (SUPUESTO).
- Horas fijas del fundador: ventas y demos 20 h, visitas al canal (contadores y revisores) 16 h, administración y contador 8 h. Total 44 h. **Quedan 42 h** para arranques y soporte.
- Soporte: 2 h al mes por cliente (tesis 10.2). Se parte: 1 h el fundador (dudas contables), 1 h el desarrollador (técnico).
- Cada arranque: 15,5 h del fundador, 4,5 h del desarrollador.

Arranques al mes = (42 − clientes activos) ÷ 15,5

| Clientes activos | Horas libres del fundador | Arranques que caben |
|---:|---:|---:|
| 0 | 42 | 2 (3 solo si ese mes no hay ventas) |
| 5 | 37 | 2 |
| 10 | 32 | 2 |
| 12 | 30 | 1 |
| 15 | 27 | 1 |

- **Capacidad: 2 arranques al mes, uno por quincena,** hasta unos 11 clientes activos. Así nunca hay dos conteos en sitio a la vez.
- **El cuello de botella es el fundador,** no el desarrollador. Para el desarrollador, 2 arranques más el soporte de 11 clientes son unas 20 h al mes: el 13 % de 160 h, o el 25 % si baja a medio tiempo en el mes 7.
- **Pilotos (feb–mar 2027):** 3 pilotos a unas 30 h cada uno caben en dos meses (84 h libres), pero justo. Uno el 3 de febrero, otro el 17 de febrero, otro el 3 de marzo (día 15: 18 de febrero, 4 de marzo y 18 de marzo).

### Cuándo contratar un analista de implementación
Se contrata cuando pase **cualquiera** de estas tres cosas:
1. **10 clientes activos** y se venden 2 o más arranques al mes.
2. Hay **más de 2 arranques al mes** vendidos dos meses seguidos (lista de espera).
3. Se incumple un día 15 por falta de horas.

Con el compromiso ante el fondo (unos 10 clientes al mes 12) el fundador alcanza solo en el año 1, sin margen. Con la rampa del CFO (19 clientes al mes 12, unos 11 activos al mes 8) **se contrata hacia el mes 8**.

Un analista a tiempo completo (~160 h) hace unos 6 arranques al mes o el soporte de unos 60 clientes (tesis 10.2). El fundador se queda con la reunión de arranque y la entrega (2 h por cliente).

Cómo pagarlo sin romper lo aprobado:
- No sale del Fondo Emprender (el aval dice: 1 empleo, no contratar para subir de escala).
- Sale de la **tarifa de arranque**. Primera opción: un contratista que cobra por arranque entregado (costo variable). Se pasa a nómina solo si el volumen se sostiene.
- El costo está **por cotizar**. Lo calcula `/founder-cfo`.

---

## 3. El software mínimo (sale del recorrido)

Solo entra lo que un paso necesita. Lo demás no se construye en el año 1.

| Función | Paso que la necesita | Para cuándo |
|---|---|---|
| Empresas separadas, usuarios y roles (administrador del cliente, contador, revisor solo lectura, FREISDOM) | Minuto 0 y día 1 | Piloto 1 |
| Enlace seguro para subir archivos | Minuto 0 | Piloto 1 |
| **Importador de Excel** con validaciones (columnas, duplicados, cantidad × costo, costo − depreciación) | Días 2–3 | Piloto 1 |
| **Cuadre libro contra balance** por cuenta | Días 2–3 | Piloto 1 |
| Generador de etiquetas QR en PDF, listo para imprimir | Días 3–4 | Piloto 1 |
| **Conteo desde el celular** (página web): leer QR y código de barras con la cámara, cantidad, estado, responsable, foto, «no está en el libro» | Días 5–9 | Piloto 1 |
| Conteo ciego (no muestra la cantidad del libro) | Días 5–9 | Piloto 1 |
| **Funciona sin señal** y sincroniza después (obras) | Días 5–9 | Piloto 1. Probarlo en una obra real antes |
| Tablero de avance por ubicación | Días 6–9 | Piloto 1 |
| Reconteo asignado a otra pareja | Día 10 | Piloto 1 |
| **Motor de conciliación:** cruce, clasificación, valor | Días 11–13 | Piloto 1 |
| Explicación del responsable por diferencia | Días 11–13 | Piloto 1 |
| Informe en PDF y exportación a Excel | Día 15 | Piloto 1 |
| Registro de auditoría (quién, qué, cuándo) | Día 15 | Piloto 1 |
| Traslados y asignaciones con acta | Días 16–30 | Antes del día 30 del piloto 1 |
| Volver a importar el auxiliar del mes y conciliar | Día 30 | Antes del día 30 del piloto 1 |
| Conteo cíclico (es el mismo conteo, por una ubicación) | Día 30 | Reusa lo anterior |

**No se construye:** integración con SAP B1 u otro ERP (año 1 es solo Excel), cálculo de depreciación, IA, WMS, mantenimiento, módulos de gastos o tributario, app nativa.

Consecuencia para el desarrollador: lo marcado «Piloto 1» debe estar listo y probado antes del **1 de febrero de 2027**. Esa es la condición para recortarlo en el mes 7 (`founder/ceo.md`).

---

## 4. Costos por cotizar

No hay precios aquí a propósito. Cada uno se cotiza con al menos dos proveedores y se le pasa a `/founder-cfo`.

| Costo | Qué cotizar | Quién lo paga | Estado |
|---|---|---|---|
| Nube para un módulo | Base de datos y autenticación, alojamiento, almacenamiento de fotos, copias de seguridad, correo transaccional, dominio. Con el volumen de 10 a 20 clientes | FREISDOM (costo fijo) | Por cotizar. El presupuesto usa 6 M al año (tesis 8.5); Monopoly sugiere 3 M (por verificar) |
| Etiquetas QR para activos | Material resistente a polvo, sol y agua de obra (poliéster o similar), adhesivo fuerte, tamaño, precio por 500 y por 2.000 | Incluido en el arranque hasta un tope (SUPUESTO); el exceso se cobra | Por cotizar |
| Etiquetas para ubicaciones (bodega) | Papel o vinilo de interior, por 100 | Incluido en el arranque | Por cotizar |
| Impresión | Opción A: proveedor de etiquetas que imprime y entrega. Opción B: impresora térmica propia más cinta y rollos | FREISDOM | Por cotizar las dos; decidir con el volumen de los pilotos |
| Lector de código de barras externo | Solo si la cámara del celular no basta | FREISDOM, en préstamo | Por cotizar; puede no hacer falta |
| Desplazamientos en Bogotá | Visitas a obras y sedes (día 5 y entregas) | FREISDOM, dentro del arranque | Por cotizar o medir |
| Elementos de protección para entrar a obra | Casco, botas, chaleco, gafas | FREISDOM | Por cotizar |
| Póliza de responsabilidad civil profesional (errores y omisiones) | Por un error en el informe | FREISDOM | Por cotizar |
| Póliza de ciberriesgo | Por una fuga de datos de un cliente | FREISDOM | Por cotizar |
| Póliza de responsabilidad civil extracontractual | Por daños en una visita a obra | FREISDOM | Por cotizar; algunas constructoras la exigen |
| ARL del fundador y del contratista | Clase de riesgo para quien entra a obra | FREISDOM | Confirmar con la ARL |
| Contrato, términos y acuerdo de tratamiento de datos | Abogado | FREISDOM | En el presupuesto: 1,5 M (tesis 8.5) |
| Firma electrónica de actas | Solo si el cliente no acepta firma en el sistema | FREISDOM | Por cotizar; puede no hacer falta |
| Facturación electrónica | Proveedor o facturador gratuito de la DIAN | FREISDOM | Por cotizar |
| Analista o contratista de implementación | Por arranque entregado | Sale de la tarifa de arranque | Por cotizar (sección 2) |

---

## 5. Licencias y obligaciones (confirmar con un profesional)

- **Protección de datos (Ley 1581 de 2012 y su reglamento).** FREISDOM recibe datos personales de los empleados del cliente (nombre del responsable, a veces cédula) y datos financieros. El cliente es el responsable; FREISDOM es el **encargado**. Hace falta: contrato de transmisión o encargo, política de tratamiento, seguridad razonable y qué pasa con los datos al terminar. Confirmar si aplica el registro de bases de datos ante la [SIC](https://www.sic.gov.co/). Revisar con `/auditoria-interna`.
- **RUT, registro mercantil y facturación electrónica:** [DIAN](https://www.dian.gov.co/) y [Cámara de Comercio de Bogotá](https://www.ccb.org.co/).
- **Seguridad en el trabajo:** quien entre a una obra necesita ARL vigente y la inducción de seguridad de la obra.
- **Contrato con el cliente:** alcance del arranque, condiciones de la garantía, calendario de conteo, de quién son los datos (del cliente, se entregan en Excel), soporte y mes a mes.
- **IVA del servicio:** confirmar con el contador externo.
- Las reglas cambian. Confirmar cada punto con la autoridad o un abogado.

---

## 6. Registro de riesgos (foco nuevo)

| # | Riesgo | Probabilidad | Gravedad | Plan |
|---|---|---|---|---|
| 1 | **Falla la garantía del día 15** porque el cliente manda los datos tarde, no pone contadores o tiene más volumen del acordado | Media | Muy alta | El reloj corre con archivos completos; calendario de conteo firmado el día 1; alcance máximo escrito; control del día 7 con aviso al gerente; un arranque por quincena; reserva para devolver 3 arranques |
| 2 | **Fundador saturado:** vende, va a obra y concilia | Alta | Alta | Máximo 2 arranques al mes; los 3 disparadores de contratación (sección 2); medir horas reales en cada piloto |
| 3 | **Errores de conteo:** doble conteo, ítem omitido, unidad equivocada, código mal leído | Alta | Alta | Parejas; conteo ciego; unidad visible en pantalla; cerrar cada ubicación; reconteo por otra pareja de lo que pase el umbral |
| 4 | **Movimientos durante el conteo** (la obra no para) | Alta | Media | Fecha de corte; congelar o anotar entradas y salidas del periodo; conciliarlas aparte |
| 5 | **El libro no cuadra con el balance** antes de contar | Alta | Alta | Cuadre en los días 2–3; la diferencia libro-balance se reporta aparte; se dice en la venta que eso puede salir |
| 6 | **Fuga o mal uso de datos del cliente** (personales y financieros) | Baja | Muy alta | Acuerdo de encargo; separación por empresa (RLS) y roles; nada de Excel por WhatsApp; cédula solo si hace falta; copias de seguridad; borrar o entregar al terminar; revisión antes del piloto 1 |
| 7 | **No hay señal en la obra** | Media | Alta | Conteo sin conexión con sincronización; probarlo en una obra antes del 1 de febrero |
| 8 | **El informe se usa para culpar a un empleado** (descuentos o despidos) | Media | Alta | El informe dice «responsable asignado», no «culpable»; la explicación del empleado queda escrita; la decisión es del cliente con su asesor laboral (los descuentos de nómina tienen reglas: confirmar con abogado) |
| 9 | **El revisor fiscal no acepta el informe** | Media | Alta | Invitarlo al día 1 y al conteo; registro de auditoría completo; mostrar el formato a revisores del canal antes de vender |
| 10 | **No renueva el día 30:** solo quería la foto del día 15 | Alta | Alta | Agendar el conteo cíclico desde el día 15; traslados y asignaciones listos para el día 30; preguntar y anotar cada no; si se repite, probar la opción de servicio (Offers) |
| 11 | **El desarrollador se va o se recorta** antes de cerrar importador, conteo y conciliación | Media | Muy alta | Lista de «Piloto 1» como entregable; documentar; el recorte del mes 7 solo con eso cerrado |
| 12 | **Las etiquetas se caen o se dañan** en obra | Media | Media | Probar el material en el piloto 1; reetiquetar en los conteos cíclicos |
| 13 | **Accidente en una visita a obra** | Baja | Alta | ARL vigente; elementos de protección; inducción de la obra; póliza por cotizar |
| 14 | **Se cae la nube** durante un conteo | Baja | Alta | Conteo sin conexión guarda en el celular; copias diarias; aviso al cliente en menos de 1 hora |

**Riesgo principal:** el 1 (garantía del día 15), porque depende del cliente y del fundador a la vez (riesgo 2). Se controla con el reloj que corre desde los archivos completos, el calendario firmado el día 1 y un solo arranque por quincena.

---

## Preguntas abiertas (las responden los pilotos o un proveedor)

- ¿Cuántas horas toma de verdad cada paso? Medir con cronómetro en los 3 pilotos.
- ¿Cuántos activos y referencias por hora cuenta una pareja en obra?
- ¿El alcance de 500 activos y 1 bodega u obra (más de 3.000 referencias se cotiza aparte) es el correcto para una pyme mediana de construcción?
- ¿Cuánto cuestan la nube, las etiquetas, la impresión y las pólizas? (sección 4)
- ¿Los revisores fiscales del canal aceptan el informe como evidencia?
- ¿Qué porcentaje renueva el día 30?
- ¿Cuánto cuesta un contratista por arranque entregado?

Siguiente: `/founder-cfo` con las horas y los costos por cotizar de este documento; `/founder-offer` con el alcance del arranque y las condiciones de la garantía.
