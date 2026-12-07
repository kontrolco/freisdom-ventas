**Borrador para revisión de abogado. No es asesoría legal. No firmar sin revisión.**

# Anexo C. Acuerdo de transmisión / encargo del tratamiento de datos personales

Versión: borrador 1 · 7 de diciembre de 2026 · Anexo del contrato «Cuadre en 15» (`founder/legal/contrato-saas.md`). Responde a H2 / A2 de `founder/auditoria-interna.md`.

Marco: Ley 1581 de 2012 y Decreto 1377 de 2013, hoy incorporado en el Decreto Único Reglamentario 1074 de 2015 (artículos exactos del decreto sobre el contrato de transmisión: **artículo por verificar**).

> Notas para el abogado van en bloques como este. Los espacios ________ se llenan al firmar.

---

## Partes

- **EL RESPONSABLE:** el cliente, razón social ________, NIT ________, representado por ________.
- **EL ENCARGADO:** [EL PRESTADOR: persona natural o FREISDOM S.A.S.], identificación ________, domicilio ________.

## 1. Papeles de cada parte
1. EL RESPONSABLE decide para qué y cómo se tratan los datos personales de sus empleados y contratistas. Es quien debe tener la autorización de los titulares o la base legal para tratarlos y para entregarlos a EL ENCARGADO.
2. EL ENCARGADO trata esos datos **solo por cuenta de EL RESPONSABLE**, **solo para prestar el servicio «Cuadre en 15»** y **solo según sus instrucciones**. No los usa para fines propios, no los vende, no los cruza con otras bases y no los usa para contactar a los titulares con fines comerciales.
3. Si EL ENCARGADO trata los datos para otro fin, pasa a ser responsable de ese tratamiento y responde por él.

> **Para el abogado:** confirmar si la entrega de datos es una «transmisión» (encargado en Colombia o en el exterior) y qué cláusulas mínimas exige el decreto para el contrato de transmisión (artículo por verificar).

## 2. Qué datos personales se tratan
| Titular | Datos | Para qué |
|---|---|---|
| **Custodios o responsables de activos** (empleados o contratistas de EL RESPONSABLE) | Nombre, cargo, área, correo o celular. Número de cédula **solo si EL RESPONSABLE lo exige para el acta** | Asignar cada activo a un responsable y firmar el acta de entrega |
| **Personas que cuentan** (personal de EL RESPONSABLE) | Nombre, usuario, correo o celular; registro de cuándo, dónde y qué contó | Usuario del módulo y registro de auditoría del conteo |
| **Usuarios del módulo** (contador, gerente, almacenista) | Nombre, cargo, correo, registros de acceso (fecha, hora, IP) | Acceso seguro y prueba de quién hizo qué |
| **Firmantes de actas** | Nombre, fecha, hora, versión y huella del documento firmado | Prueba de la firma del acta |
| **Personas que aparecen en fotos** | Imagen, si aparece por accidente | No es un fin buscado: las fotos son de los activos y del inventario |

Además se tratan datos **no personales** de EL RESPONSABLE (saldos contables, inventarios, activos, ubicaciones), que se rigen por la cláusula de confidencialidad del contrato.

**Datos que no se piden:** datos sensibles (salud, biometría, etc.), datos de niños, niñas o adolescentes, datos financieros personales de los empleados.

**Fotos:** la instrucción es fotografiar el activo, no a las personas. Si una foto muestra a una persona de forma identificable, EL RESPONSABLE puede pedir que se borre o se recorte. **[Por verificar con abogado: si una foto con una persona identificable debe tratarse como dato sensible y qué autorización exige.]**

## 3. Finalidades permitidas
1. Cargar y depurar los listados de activos e inventario de EL RESPONSABLE.
2. Asignar activos a responsables y generar las actas de entrega.
3. Registrar los conteos (quién, cuándo, dónde) como evidencia de la toma física.
4. Generar el informe del día 15 y, en la mensualidad, traslados, asignaciones, conteo cíclico y conciliación.
5. Dar acceso, soporte y seguridad del módulo.

**Finalidad excluida:** EL ENCARGADO no trata los datos para evaluar el desempeño ni para tomar o sugerir decisiones disciplinarias o laborales. El informe dice «responsable asignado», no «culpable». Si EL RESPONSABLE usa el informe para esos fines, lo hace bajo su propia responsabilidad y con su propia base legal.

## 4. Obligaciones de EL ENCARGADO
1. Tratar los datos solo según este acuerdo y las instrucciones escritas de EL RESPONSABLE.
2. Cumplir los deberes de los encargados del tratamiento de la Ley 1581 de 2012 (art. 18; alcance de cada literal por verificar con abogado).
3. Guardar reserva sobre los datos, también después de terminar el contrato, y exigirla por escrito a su personal y contratistas.
4. Dar acceso solo a las personas de su equipo que lo necesiten para prestar el servicio.
5. Aplicar las medidas de seguridad del numeral 6.
6. Ayudar a EL RESPONSABLE a atender consultas y reclamos de los titulares: si un titular se dirige a EL ENCARGADO, este lo remite a EL RESPONSABLE dentro de ________ días hábiles y no le responde directamente sobre el fondo, salvo instrucción escrita.
7. Ejecutar las correcciones, actualizaciones y supresiones que ordene EL RESPONSABLE dentro de ________ días hábiles.
8. Avisar los incidentes de seguridad según el numeral 8.
9. Devolver y borrar los datos al terminar, según el numeral 9.
10. Permitir que EL RESPONSABLE verifique el cumplimiento de este acuerdo, con aviso previo de ________ días hábiles y a su costo, sin acceder a datos de otros clientes.

## 5. Obligaciones de EL RESPONSABLE
1. Tener la autorización de los titulares o la base legal para tratar sus datos y para entregarlos a EL ENCARGADO, e informarles de este tratamiento.
2. Entregar solo los datos necesarios (la cédula solo si de verdad la necesita para el acta).
3. Atender las consultas y reclamos de los titulares.
4. Avisar a EL ENCARGADO cuando un usuario deba darse de baja o un dato deba corregirse o borrarse.
5. No cargar datos sensibles ni de menores al módulo.

## 6. Medidas de seguridad
EL ENCARGADO aplica, como mínimo:
1. **Separación por empresa:** cada cliente solo ve sus propios datos (control de acceso por filas por empresa). Prueba escrita de que un usuario de una empresa no ve datos de otra, antes de cargar datos reales (A3 de `founder/ceo.md`).
2. **Acceso por usuario y rol:** cada persona entra con su propio usuario; no se comparten cuentas.
3. **Cifrado en tránsito** (HTTPS) y **cifrado en reposo** según lo que ofrezca el proveedor de nube (por confirmar al elegirlo).
4. **Archivos por enlace seguro:** los archivos se reciben por un enlace seguro del módulo. **Nada de datos por WhatsApp.**
5. **Registro de auditoría:** queda registro de quién cargó, contó, modificó o firmó, y cuándo. El registro del conteo se bloquea al cerrar la ubicación.
6. **Copias de seguridad** diarias con retención de ________ días.
7. **Credenciales** del repositorio, la base de datos y la nube a nombre de EL ENCARGADO (no de personas), con acceso mínimo y retiro inmediato cuando una persona deja de trabajar con EL ENCARGADO.
8. **Minimización:** solo los datos de la tabla del numeral 2.

> **Para el abogado:** hoy estas medidas están diseñadas, no probadas (H2 de la auditoría: el esquema del producto no está versionado). No firmar este anexo con un cliente hasta tener la prueba del numeral 6.1.

## 7. Subencargados
1. EL RESPONSABLE autoriza a EL ENCARGADO a usar los siguientes subencargados:

| Subencargado | Servicio | País donde se alojan los datos |
|---|---|---|
| **Por definir** | Nube: base de datos, autenticación, alojamiento y almacenamiento de fotos | **Por definir** |
| **Por definir** | Correo transaccional | **Por definir** |
| **Por definir** (si aplica) | Firma electrónica de actas | **Por definir** |

2. EL ENCARGADO firma con cada subencargado condiciones de protección de datos al menos iguales a las de este acuerdo, y responde ante EL RESPONSABLE por lo que hagan.
3. Antes de cambiar o agregar un subencargado, EL ENCARGADO avisa por escrito con ________ días de anticipación. Si EL RESPONSABLE se opone por una razón fundada, puede terminar el contrato sin penalidad.

> **Para el abogado:** si el proveedor de nube aloja los datos fuera de Colombia, revisar las reglas de transferencia y transmisión internacional de la Ley 1581 (art. 26) y del decreto reglamentario (artículo por verificar), y si el país tiene nivel adecuado según la SIC.

## 8. Incidentes de seguridad
1. Si EL ENCARGADO conoce un incidente que afecte o pueda afectar los datos de EL RESPONSABLE (acceso no autorizado, pérdida, fuga, cruce de datos entre clientes), avisa a EL RESPONSABLE por correo y teléfono **sin demora y a más tardar dentro de ________ horas** desde que lo conoce.
2. El aviso dice, con lo que se sepa en ese momento: qué pasó, cuándo, qué datos y cuántos titulares, qué se hizo para contenerlo y a quién contactar. Lo que falte se completa después.
3. EL ENCARGADO colabora con EL RESPONSABLE para informar a la Superintendencia de Industria y Comercio y, si corresponde, a los titulares. **[Por verificar con abogado: plazo y canal del reporte de incidentes ante la SIC y qué parte lo hace.]**
4. EL ENCARGADO guarda un registro de cada incidente y de lo que hizo.

## 9. Devolución y borrado al terminar
1. Al terminar el contrato, EL ENCARGADO entrega a EL RESPONSABLE, dentro de ________ días calendario, una exportación completa: datos, fotos, actas con su registro de firma y registro de conteos.
2. Los datos quedan disponibles para descarga ________ días más. Después, EL ENCARGADO los **borra** de la base activa y del almacenamiento de fotos, y entrega una **constancia de borrado**.
3. Las copias de seguridad se borran al vencer su ciclo de rotación (________ días), y mientras tanto no se usan.
4. EL ENCARGADO solo guarda lo que la ley le exija para sus propias obligaciones (por ejemplo, la prueba de aceptación de este acuerdo), separado y sin uso.
5. EL RESPONSABLE puede pedir el borrado anticipado de cualquier dato en cualquier momento, sin perjuicio de su propio deber de conservar soportes contables.

## 10. Vigencia
Este acuerdo rige desde su aceptación (que debe ser **antes** de cargar cualquier dato) y mientras EL ENCARGADO tenga datos de EL RESPONSABLE. Las obligaciones de reserva y borrado siguen después de terminar el contrato.

## 11. Responsabilidad
Cada parte responde por sus propios incumplimientos de la Ley 1581 de 2012. EL ENCARGADO responde frente a EL RESPONSABLE por los daños que cause al incumplir este acuerdo. **[Por verificar con abogado: si este acuerdo queda fuera del tope de responsabilidad del contrato, como propone la cláusula 15.3.]**

## 12. Aceptación
Se acepta por medios electrónicos con el mismo registro de la cláusula 19 del contrato (quién, cuándo, IP, versión y huella del documento), según la Ley 527 de 1999.

Por EL RESPONSABLE: ________ · Cargo: ________ · Fecha: ________

Por EL ENCARGADO: ________ · Fecha: ________
