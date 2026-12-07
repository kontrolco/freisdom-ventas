# Plan de producto para el piloto 1

7 de diciembre de 2026. Responde a la junta 3 (`junta-3.md`, `junta-3/product.md`): «el producto no existe como algo verificable y nadie tiene asignada ni pagada su construcción».

Insumos: `ops.md` (recorrido y software mínimo), `contador-modulo.md` y `ceo.md` (cambios C1–C14), `launch.md` (ruta crítica), `hoja-maestra.md` (manda si hay contradicción), `offer.md` (garantía y 6 puntos).

**Fechas que no se mueven sin mover todo:**

| Hito | Fecha |
|---|---|
| Paso 0: inventario de freisdom.com y esquema versionado | viernes 18 dic 2026 |
| Decisión escrita: quién construye y cómo se le paga (cesión del código, A7) | viernes 18 dic 2026 |
| Función 1: importador y cuadre libro-balance | viernes 8 ene 2027 |
| Función 2: conteo ciego desde el celular, sin señal | viernes 15 ene 2027 |
| Función 3: conciliación e informe de 6 puntos | viernes 22 ene 2027 |
| Ensayo en obra real | lunes 25 – jueves 28 ene 2027; veredicto el viernes 29 ene |
| Piloto 1, día 0 / día 15 | miércoles 3 feb / jueves 18 feb 2027 |

**Lo que sabemos y lo que no.** La plataforma está desplegada en freisdom.com (la tesis dice «plataforma web desarrollada y desplegada en freisdom.com»). Su código **no está en este repositorio** (este es el CRM de ventas) y nadie aquí ha visto su esquema. Lo único que hay es un comentario en `sql/01_esquema.sql` (líneas 24–25): la base de FREISDOM «tiene más de 200 tablas y su esquema no está versionado completo». Como el CRM se instala en Supabase, **es probable** que el producto también viva en Supabase (Postgres). **Por verificar** en el Paso 0.

**La idea de este plan:** el piloto 1 se entrega **con lo que exista el 29 de enero**, sea la app o el plan B manual. La garantía se cumple con los 6 puntos, no con el software. Por eso el plan B (sección d) se prepara desde ya, en paralelo, y las plantillas de Excel de `founder/plantillas/` le sirven a los dos caminos.

---

## a) Paso 0: qué hace hoy freisdom.com (vence el viernes 18 de diciembre)

### a.1 Lista de comprobación (la llena el fundador)

Reglas para llenarla:
- **Sí** solo si lo probaste tú, hoy, en freisdom.com, y guardaste la evidencia (captura o video corto). Lo que «se acuerda que hacía» vale **A medias**.
- **A medias** = existe, pero falta algo de la columna «Qué tiene que hacer para el piloto 1». Escribe qué falta.
- Usa **datos de prueba**, nunca datos de un cliente.
- Guarda las capturas en una carpeta `paso-0/` del repositorio de la empresa (a.3).

| # | ¿freisdom.com…? | Qué tiene que hacer para el piloto 1 | Cómo probarlo (10 min o menos) | Sí | No | A medias | Evidencia / qué falta |
|---|---|---|---|:-:|:-:|:-:|---|
| 1 | ¿Separa los datos por empresa (RLS)? | Una empresa nunca ve datos de otra | Crea las empresas de prueba A y B. Entra con un usuario de A. Cambia el id de la URL por uno de B y pide un registro de B. Debe fallar | [ ] | [ ] | [ ] | |
| 2 | ¿Tiene usuarios y roles? | Administrador del cliente, contador, revisor solo lectura, FREISDOM | Crea un usuario «revisor» e intenta editar algo. No debe poder | [ ] | [ ] | [ ] | |
| 3 | ¿Importa Excel? | Sube la plantilla de inventario y la de activos | Sube `plantillas/inventario.xlsx` y `plantillas/activos-fijos.xlsx` llenas con 20 filas de prueba | [ ] | [ ] | [ ] | |
| 4 | ¿Valida al importar? | Columnas obligatorias, duplicados, códigos vacíos, cantidad × costo, costo − depreciación | Mete a propósito un código repetido, una fila sin código y un valor que no cuadra. Debe avisar de los tres | [ ] | [ ] | [ ] | |
| 5 | ¿Cuadra libro contra balance? | Total por cuenta (PUC 14 y 15) contra el balance de prueba; la diferencia se muestra aparte | Carga un saldo de balance distinto al del Excel por 100.000. Debe mostrar la diferencia | [ ] | [ ] | [ ] | |
| 6 | ¿Abre en el celular sin instalar nada? | Página web en Android y iPhone de gama media | Ábrela en tu celular y en el de otra persona | [ ] | [ ] | [ ] | |
| 7 | ¿Lee QR y código de barras con la cámara? | Lee la placa o QR del activo y el código de barras del fabricante | Escanea un QR impreso y el código de barras de un producto cualquiera | [ ] | [ ] | [ ] | |
| 8 | ¿El conteo es ciego? | El celular no muestra la cantidad del libro | Cuenta un ítem. Mira si en algún lado aparece la cantidad del libro | [ ] | [ ] | [ ] | |
| 9 | ¿Cuenta **sin señal**? | Guarda en el celular y sincroniza al volver la señal, sin perder ni duplicar | Modo avión. Cuenta 10 ítems. Cierra el navegador. Ábrelo. Quita el modo avión. Deben llegar 10, ni 9 ni 20 | [ ] | [ ] | [ ] | |
| 10 | ¿Guarda foto, estado y «no está en el libro»? | Estado: bueno, dañado, obsoleto, sin uso (C4). Sobrante con foto | Registra un ítem que no exista en el libro, con foto y estado «dañado» | [ ] | [ ] | [ ] | |
| 11 | ¿Registra movimientos después del corte? (C1) | Entradas y salidas entre la fecha de corte y el conteo | Busca una pantalla de movimientos con fecha y soporte | [ ] | [ ] | [ ] | |
| 12 | ¿Bloquea la ubicación al cerrarla? (C8) | Después de cerrar no se puede editar; queda quién y cuándo | Cierra una ubicación e intenta cambiar una cantidad | [ ] | [ ] | [ ] | |
| 13 | ¿Permite un reconteo por otra pareja? | Vale el segundo conteo; el primero queda guardado | Recuenta un ítem con otro usuario. ¿Se ven los dos? | [ ] | [ ] | [ ] | |
| 14 | ¿Concilia libro contra físico? | Cruce por código y ubicación; faltante, sobrante, error de ubicación, error de registro, responsable distinto, consumido en obra (C5) | Con los datos de 3 y 9, pide la conciliación | [ ] | [ ] | [ ] | |
| 15 | ¿Aplica las reglas de valor? (C2) | Inventario al costo del libro; activo al valor neto en libros; sobrante **sin valor** | Mira cómo valora un activo faltante y un sobrante | [ ] | [ ] | [ ] | |
| 16 | ¿Guarda causa y soporte por diferencia? (C3) | Causa, «última vez visto», soporte adjunto | Escribe una causa y adjunta un PDF a una diferencia | [ ] | [ ] | [ ] | |
| 17 | ¿Genera el informe? | Los 6 puntos en PDF y Excel, con la leyenda (C7) | Pide el informe. Compáralo con `plantillas/informe-ejemplo.xlsx` | [ ] | [ ] | [ ] | |
| 18 | ¿Tiene registro de auditoría? | Quién hizo qué y cuándo, sin poder borrarlo | Cambia un dato y busca dónde queda el rastro | [ ] | [ ] | [ ] | |
| 19 | ¿Exporta toda la base a Excel? | Punto 6 del informe; los datos son del cliente | Exporta y abre el archivo | [ ] | [ ] | [ ] | |
| 20 | ¿Tiene copias de seguridad? | Copia diaria que se puede restaurar | Mira la configuración del proveedor | [ ] | [ ] | [ ] | |

**Preguntas de propiedad (sin estas, lo demás no sirve):**

| Pregunta | Respuesta |
|---|---|
| ¿Dónde está el código fuente de freisdom.com? (tu computador, GitHub de quién, un tercero) | |
| ¿Quién lo escribió y quién tiene los derechos? ¿Hay algo firmado? (A7) | |
| ¿A nombre de quién están el dominio, el hosting y la base de datos? | |
| ¿Qué tecnología usa? (Supabase u otra base, framework, dónde se aloja) | |
| ¿Quién tiene las claves de administrador? ¿Hay alguna en un chat o un correo? | |
| ¿Qué parte es del piloto interno y se puede reusar? ¿Qué parte es de otros módulos (caja menor, vehículos) y no se toca? | |
| ¿Cuánto cuesta hoy al mes tenerlo en línea y quién lo paga? | |

**Cómo se lee el resultado:**
- Si las filas 3, 9 y 14 dicen **No**, el piloto 1 corre con el plan B (sección d) y la app entra por partes después.
- Si la fila 1 dice **No** o **A medias**, **no se carga un dato real de un cliente en freisdom.com** hasta que se arregle y se pruebe por escrito (A3). Plan B mientras tanto.
- Si nadie sabe dónde está el código, eso es lo primero que se resuelve, antes que cualquier función.

### a.2 Qué no hacer en el Paso 0
- No cambiar nada en la base de producción para «ver si funciona».
- No subir datos reales de nadie.
- No borrar tablas que «parecen viejas». Hay más de 200 y no sabemos cuáles usa qué.

### a.3 Cómo sacar el esquema a un repositorio de la empresa

Objetivo (A3): que el esquema quede versionado y que alguien distinto del autor pueda revisarlo. **Solo estructura, nunca datos ni claves.**

1. **Repositorio.** Crea un repositorio **privado** nuevo, por ejemplo `freisdom-producto`, en una organización de GitHub a nombre de la empresa (gratis). Si la SAS aún no existe, créala a tu nombre y anota que se transfiere al constituirla. No lo mezcles con este CRM.
2. **Si la base es Supabase** (probable; por verificar):
   - Instala la CLI de Supabase (gratis): `npm install -g supabase` o el instalador de su página.
   - `supabase login`
   - `supabase link --project-ref <id del proyecto>` (el id está en la URL del panel).
   - `supabase db dump --schema-only -f esquema/esquema.sql` (estructura, funciones, políticas).
   - Sin CLI: en el panel, **SQL Editor**, corre y guarda como CSV:
     - `select table_schema, table_name from information_schema.tables where table_schema not in ('pg_catalog','information_schema') order by 1,2;`
     - `select * from pg_policies;` (las políticas de seguridad por empresa, RLS)
     - `select table_schema, table_name, column_name, data_type from information_schema.columns where table_schema = 'public' order by 2;`
3. **Si es otro Postgres:** `pg_dump --schema-only --no-owner --no-privileges -f esquema/esquema.sql "<cadena de conexión>"`. Si es MySQL: `mysqldump --no-data`.
4. **El código de la app**, si lo tienes: súbelo al mismo repositorio. Antes, revisa que no haya archivos `.env`, llaves ni contraseñas. Si están, no se suben y esas claves se cambian.
5. Agrega `paso-0/` con la lista a.1 llena y las capturas.
6. Escribe en el `README.md` de ese repositorio: fecha, de dónde salió el esquema, cuántas tablas tiene, cuáles son del módulo de inventarios y activos y cuáles no.
7. **Si el código lo tiene un tercero:** pídele por escrito el código y la cesión de derechos (A7) antes del 18 de diciembre.

Costo: cero pesos. Tiempo: 3 a 5 horas del fundador (SUPUESTO).

---

## b) Las funciones mínimas del piloto 1, en orden

Solo entra lo que necesita un paso del recorrido (`ops.md` §1) o un cambio del contador marcado «antes del piloto 1» (C1–C8). Lo que el Paso 0 marque **Sí** se prueba y se salta.

### Función 1. Importador con validaciones y cuadre libro-balance · viernes 8 de enero
| Qué | Prueba de «listo» |
|---|---|
| Lee las plantillas `inventario.xlsx` y `activos-fijos.xlsx` (o el formato del ERP pasado a ellas) | Carga 500 activos y 1.000 referencias sin error |
| Valida: obligatorios, duplicados, códigos vacíos, cantidad × costo, costo − depreciación | Un archivo con 5 errores sembrados muestra los 5 |
| Cuadre por cuenta contra la hoja «Cuadre» (balance de prueba) | Una diferencia sembrada de 150.000 aparece aparte, por cuenta |
| Guarda la fecha de corte y la fórmula de costo del inventario (C11, solo como dato) | Se ven en el resumen de la carga |
| Separación por empresa (RLS) y roles mínimos | Prueba escrita de la fila 1 del Paso 0 |

### Función 2. Conteo ciego desde el celular, sin señal · viernes 15 de enero
| Qué | Prueba de «listo» |
|---|---|
| Página web en el celular: ubicación, código (cámara o escrito), cantidad o confirmación, estado (bueno, dañado, obsoleto, sin uso: C4), foto, «no está en el libro» | Una pareja cuenta 30 ítems en 15 minutos sin ayuda |
| **Ciego:** nunca muestra la cantidad del libro | Revisión de todas las pantallas |
| **Sin señal:** guarda en el teléfono y sincroniza después | Modo avión, 50 conteos, cerrar y abrir el navegador, reconectar: llegan 50, sin duplicados |
| Movimientos posteriores al corte (C1): entradas y salidas con soporte, o la decisión escrita de congelar | Se registran 5 movimientos y aparecen en la conciliación |
| Cerrar ubicación bloquea los conteos (C8) | Después de cerrar no se puede editar |
| Reconteo por otra pareja; vale el segundo, el primero queda | Se ven los dos conteos |
| Placas existentes del cliente; sin generador de QR | Lee una placa real |
| Avance: **una lista** por ubicación (abierta, cerrada, ítems contados), no un tablero | La lista existe |

### Función 3. Conciliación e informe de 6 puntos · viernes 22 de enero
| Qué | Prueba de «listo» |
|---|---|
| Cruce libro contra físico por código y ubicación, **llevado a la fecha de corte** con los movimientos (C1): físico al corte = contado − entradas + salidas | El caso del cemento de `informe-ejemplo.xlsx` da el mismo número |
| Tipos: faltante, sobrante, error de ubicación, error de registro, responsable distinto, **consumido o cargado a obra (C5, marca)** | Los 6 tipos salen en el ejemplo |
| **Reglas de valor (C2):** inventario al costo del libro; activo al valor neto en libros; sobrante **sin valor** | Un activo faltante se valora al neto, no al costo |
| **Causa, «última vez visto» y soporte (C3)** por diferencia, escritos por el responsable | Cada fila del ejemplo tiene causa y soporte o «pendiente» |
| **Indicios de deterioro (C4)** listados aparte, sin valorar | Hoja aparte en el informe |
| **Marca «posible error de un periodo anterior» (C6)** en el borrador de ajustes | Se marca cuando «última vez visto» es de un año anterior |
| **Leyenda (C7)** en el PDF y en cada hoja del Excel | Visible en cada hoja |
| **Integridad (C8):** actas y conteos con quién, cuándo, versión y huella (SHA-256) del archivo | La huella del PDF entregado coincide al recalcularla |
| Informe: los 6 puntos de `offer.md`, en PDF y Excel; registro de auditoría | El informe de prueba tiene las mismas hojas que `informe-ejemplo.xlsx` |

**C4, C5 y C6 son marcas, no flujos.** Un campo o un tipo de diferencia y una línea en el informe. Nada de pantallas de deterioro, de costos de obra ni de reexpresión. Lo decide el contador del cliente.

**Lo que sigue después del piloto 1** (de `launch.md`): traslados y asignaciones con acta, y reimportar el auxiliar del mes. Fecha: 4 de marzo (día 30 del piloto 1 es el 5 de marzo).

---

## c) Tres maneras de construirlo sin plata

Contexto: el fundador paga los gastos pequeños de su bolsillo. Los 3 pilotos traen como máximo 4,5 M en tarifas de arranque, y esa misma cifra es la reserva de la garantía (`hoja-maestra.md`). **No se pueden gastar dos veces.** El fondo, si llega, llega después del 31 de marzo y su fecha de desembolso está por verificar.

### Opción 1. El fundador lo construye, con ayuda
El fundador arma lo que falte con herramientas de bajo código, o con hojas de cálculo más formularios de celular, apoyándose en asistentes de programación y en un amigo o compañero que revise.

- **Variante 1a, sobre freisdom.com:** si el Paso 0 muestra que el importador y el conteo existen a medias, el fundador completa lo que falta en el mismo código.
- **Variante 1b, hojas + formularios:** las plantillas de `founder/plantillas/` + un formulario de celular que funcione sin señal (por ejemplo KoboToolbox u ODK, o AppSheet sobre Google Sheets; **planes gratuitos, condiciones y dónde guardan los datos por verificar**, y por revisar con `/auditoria-interna` por la Ley 1581) + la conciliación en Excel. Es el plan B (sección d) hecho «producto».

| A favor | En contra |
|---|---|
| Cuesta cero o casi cero | Le quita horas al fundador, que ya es el cuello de botella (42 h libres al mes, `ops.md`) y tiene que conseguir los 30 contactos antes del 18 dic |
| El código o las hojas son de la empresa desde el día 1; no hay cesión que negociar | Si el fundador no programa, la variante 1a no llega a tiempo |
| La 1b se prueba en días, no semanas | La 1b no es «la plataforma»: para el fondo hay que mostrar luego el producto en una URL |
| Lo que se aprende en el piloto 1 entra directo al diseño | Una sola persona: si se enferma, no hay quien siga |

**Fechas realistas:** 1b completa el **22 de enero** (es el plan B). 1a: importador el 8 ene solo si el Paso 0 da «A medias» o mejor; conteo sin señal y conciliación, **no antes de los pilotos 2 o 3**.

### Opción 2. Un desarrollador pagado con las tarifas de arranque
Un desarrollador contratista cobra por entregable aceptado, con la plata que entra de las tarifas de arranque.

| A favor | En contra |
|---|---|
| Alguien con oficio hace el conteo sin señal, que es lo más difícil | La primera tarifa entra entre el 29 ene y el 3 feb: **después** de las fechas de entrega. El desarrollador trabaja diciembre y enero sin cobrar, o no trabaja |
| Costo variable: si no hay pilotos, no se paga | Esa plata es la reserva de la garantía. Si se gasta en desarrollo y se activa una garantía, no hay con qué devolver |
| El fundador queda libre para vender | Precio por cotizar; con 4,5 M de techo puede no alcanzar para las 3 funciones |
| | Exige contrato con cesión del código (A7) antes de escribir una línea |

**Fechas realistas:** si firma el 18 dic y acepta cobrar después: las de `launch.md` (8, 15 y 22 ene) **solo si el Paso 0 da mucho «Sí»**. Si arranca de cero: el piloto 1 corre con plan B y la app entra para el piloto 2 (17 feb) o el 3 (3 mar).

**Regla:** de cada arranque cobrado, primero se repone la reserva de la garantía de ese piloto; lo que sobre (si sobra) paga desarrollo. Lo recalcula `/founder-cfo`.

### Opción 3. Pago diferido hasta el fondo
Un desarrollador construye ahora y cobra si llega el capital semilla.

| A favor | En contra |
|---|---|
| Cero caja hoy | El fondo es incierto: depende de la regla del 31 de marzo, de que abra la convocatoria 2027 y de que acepte un SaaS (todo por verificar). Puede no llegar nunca |
| Puede cumplir las fechas de `launch.md` | El aval del fondo dice «1 empleo, no contratar para subir de escala»: por verificar si el rubro permite pagar trabajo hecho **antes** del desembolso. Si no lo permite, la promesa de pago no se puede cumplir |
| Alinea al desarrollador con el resultado | Un desarrollador que no cobra se va cuando le sale un trabajo pagado (riesgo 11 de `ops.md`) |
| | Si se le ofrece participación en vez de pago, es otra negociación (sociedad, abogado) y no cabe antes del 18 dic |

**Fechas realistas:** las de `launch.md` si empieza el 14 dic y el Paso 0 da algo reusable. Si no, igual que la opción 2.

### Recomendación
1. **El piloto 1 se entrega con el plan B** (sección d), pase lo que pase con la app. Ese es el seguro de la garantía. Listo el **22 de enero**.
2. **Con el Paso 0 en la mano (18 dic) se escoge:**
   - Mucho «Sí» o «A medias» en las filas 3, 9 y 14 → opción 1a o 2 (cobro al entregar), para completar lo que falta. La app reemplaza partes del plan B solo si pasa su prueba de «listo» y el ensayo del 29 ene.
   - Casi todo «No» → opción 1b para los pilotos 1 y 2. Opción 2 o 3 para tener la app en el piloto 3 o después.
3. **En cualquier opción:** contrato con cesión del código antes de empezar (A7), código en el repositorio de la empresa (a.3), y ningún pago comprometido con la reserva de la garantía.
4. **La decisión se escribe el 18 de diciembre** con: quién, qué funciones, cómo y cuándo se paga, y qué pasa si no entrega.

---

## d) Plan B manual: los 6 puntos el día 15 sin la app

Sirve para que la garantía se pueda cumplir aunque el software no esté. Todo con las plantillas de `founder/plantillas/`. **Se prepara aunque la app vaya bien.**

### Las piezas
| Paso del recorrido | Herramienta del plan B | Plantilla |
|---|---|---|
| Días 1–3: carga y cuadre | El fundador pega lo que exporta el cliente en las plantillas. Las fórmulas validan cantidad × costo y costo − depreciación. La hoja «Cuadre» compara con el balance | `inventario.xlsx`, `activos-fijos.xlsx` |
| Días 5–9: conteo | **Opción B1:** formulario de celular que funcione sin señal (KoboToolbox, ODK o AppSheet, por verificar) con los mismos campos de `conteo.xlsx`. **Opción B2 (sin internet ni celular):** hojas de conteo impresas de `conteo.xlsx`, a lápiz, firmadas por la pareja, fotografiadas al cerrar la ubicación y digitadas por FREISDOM esa noche | `conteo.xlsx` |
| Conteo ciego | El formulario o la hoja impresa **no tienen** la columna de cantidad del libro | `conteo.xlsx` |
| Movimientos post-corte (C1) | El almacenista anota cada entrada y salida con su soporte | `movimientos-post-corte.xlsx` |
| Cierre de ubicación (C8) | Al cerrar, se exporta el conteo de esa ubicación a PDF, la pareja firma, y se calcula la huella SHA-256 (en Windows: `certutil -hashfile archivo.pdf SHA256`). La huella se anota en la hoja «Cierre» | `conteo.xlsx`, hoja «Cierre» |
| Día 10: reconteo | Filtro en Excel: diferencias de más del 2 % o del valor que fije el cliente. Otra pareja recuenta con la misma hoja, marcando conteo 2 | `conteo.xlsx` |
| Días 11–13: conciliación | El fundador cruza en Excel (BUSCARV o tabla dinámica) libro contra físico llevado al corte; clasifica; aplica las reglas de valor (C2); pide causa y soporte (C3) | `informe-ejemplo.xlsx` como molde |
| Día 15: informe | Se llena el molde de `informe-ejemplo.xlsx` con los datos reales, se quita «DATOS DE EJEMPLO», se exporta a PDF y se calcula su huella | `informe-ejemplo.xlsx` |

### Datos y seguridad en el plan B
- Una carpeta por cliente, compartida solo con las personas del contrato. Nada por WhatsApp (`ops.md`).
- Si se usa un formulario en la nube, revisar dónde guarda los datos y si hay transferencia internacional (Ley 1581): `/auditoria-interna` antes del 22 ene.
- Cédulas solo si el cliente las exige para el acta.

### Cuánto cuesta en horas (SUPUESTO; se mide en el ensayo)
El plan B le pone al fundador unas horas más que la app, sobre todo en la conciliación y, con B2, en digitar los conteos. Estimado: 30 h del fundador en lugar de 15,5 h, más 3 a 6 h de digitación con B2. **Si el ensayo da más de 30 h, la oferta no cubre su costo** (`junta-3.md`) y el piloto 1 se corre o se reduce el alcance.

### Cuándo se activa
- El 29 de enero, si la app no pasa el ensayo.
- Durante un piloto, si la app falla (la caída de la nube o la falta de señal ya están en los riesgos 7 y 14 de `ops.md`): se pasa a la hoja impresa B2 ese mismo día.
- Se le dice al cliente desde la venta: «el conteo se hace con el celular; si falla, con hoja firmada. El informe llega igual».

---

## e) El ensayo en una obra real (vence el viernes 29 de enero)

### Quién
- **Fundador:** dirige, toma el tiempo, concilia y arma el informe.
- **Una pareja de conteo** de la obra (almacenista y auxiliar o residente), que **no haya visto** la app ni el plan B. Si cuentan amigos del fundador, el ensayo no mide nada.
- **Un contador** (el externo o uno del canal) que mire el informe el día 4 del ensayo como lo miraría el contador del cliente.
- **Desarrollador**, si lo hay: soporte remoto. No toca los celulares.

### Dónde
Una obra en Bogotá de una constructora conocida (de la lista del canal o la red del fundador), con:
- Una bodega de obra con al menos **100 referencias** de inventario.
- Al menos **50 activos** (herramienta, equipo menor), idealmente con placa.
- **Un sitio sin señal** (sótano, sitio cerrado) o, si no hay, los celulares en modo avión toda la jornada.
- Un Excel real del almacén (puede estar anonimizado) y su saldo en el balance de prueba.
- Acuerdo de confidencialidad firmado. ARL vigente y elementos de protección del fundador (`ops.md` §4–5).

**Conseguirla:** pedirla en las llamadas del 14–18 dic. Confirmada a más tardar el **viernes 15 de enero**. Si no aparece, el piloto 1 se corre (condición 3 de la lente de Producto).

### Calendario
| Día | Fecha | Qué |
|---|---|---|
| 1 | lunes 25 ene | Carga del Excel real, validación y cuadre libro-balance. Hojas de conteo o formulario listos |
| 2 | martes 26 ene | En la obra: capacitación de 30 min y conteo de 50 activos + 100 referencias, **sin señal**. Registrar 5 movimientos post-corte reales o simulados |
| 3 | miércoles 27 ene | Reconteo de las diferencias por otra persona. Conciliación |
| 4 | jueves 28 ene | Informe de 6 puntos. Revisión de 1 hora con el contador |
| — | viernes 29 ene | **Veredicto escrito:** pasa o no pasa. Si no pasa, se corre el piloto 1 por escrito |

### Qué se mide con cronómetro
Un registro por paso, con hora de inicio y fin, en la hoja «Ensayo» del registro del piloto. Mismos pasos que `ops.md` §2:

| Paso | Qué se anota |
|---|---|
| Revisión del Excel y cuadre | Minutos; errores encontrados; diferencia libro-balance |
| Limpieza e importación | Minutos; filas con error |
| Capacitación | Minutos hasta que la pareja cuenta sola |
| Conteo de activos | Minutos; activos; **activos por hora por pareja** (SUPUESTO de `ops.md`: 40 a 60) |
| Conteo de inventario | Minutos; referencias; **referencias por hora por pareja** (SUPUESTO: 30 a 60) |
| Sincronización sin señal | Conteos hechos sin señal; conteos que llegaron; duplicados |
| Reconteo | Minutos; diferencias recontadas |
| Conciliación y clasificación | Minutos; diferencias por tipo |
| Armar el informe | Minutos |
| Revisión con el contador | Minutos; qué objetó |

Después se **proyecta** a un arranque completo (500 activos y 1 bodega de hasta 3.000 referencias) con las tasas medidas.

### Criterios para pasar (los tres)
1. **Los 6 puntos del informe salen completos**, con C1, C2, C3, C7 y C8, y C4–C6 como marcas. El contador no encuentra un error de valor (C2) ni de corte (C1).
2. **Horas de FREISDOM proyectadas a un arranque completo ≤ 30 h.**
3. **El conteo sin señal funciona:** cero conteos perdidos, cero duplicados, con la app o con el plan B.

Si pasa con el plan B y no con la app, el piloto 1 va con el plan B. Si no pasa con ninguno, el piloto 1 se corre, y con él el 2 y el 3 (`launch.md`).

---

## f) Lo que NO se construye antes de los pilotos

| No se construye | Por qué / qué se usa en su lugar |
|---|---|
| Generador de etiquetas QR | Se usan las placas del cliente (`junta-3.md`). Si un activo no tiene, etiqueta simple con su código |
| Tablero de avance | Basta una lista por ubicación |
| Traslados y asignaciones con acta; reimportar el auxiliar del mes | Después, para el 4 de marzo (día 30 del piloto 1) |
| C9 a C14: flujo de bajas, campos fiscales y de vida útil, exportación fiscal, notas, conservación | Después del piloto 1 (la cláusula de conservación sí va en el contrato) |
| Flujos completos de deterioro, material en obra y periodos anteriores (C4–C6) | Solo marcas en el informe; lo decide el contador del cliente |
| Integración con SAP B1, Siigo u otro ERP | Año 1 es solo Excel |
| Cálculo de depreciación, deterioro, valor neto realizable o costos | El módulo no recalcula; usa el libro del cliente |
| App nativa | Página web en el celular |
| IA, WMS, mantenimiento, módulos de gastos o tributarios | Fuera del foco |
| Firma electrónica de terceros | Firma en papel o en el sistema, con huella del documento |
| Peldaño «Varias obras», varias sedes, webinars | Después de los pilotos |
| Cambios a los otros módulos de freisdom.com (caja menor, vehículos) | No se tocan durante los pilotos |
| Cualquier función que no esté en la sección b | Condición 4 de la lente de Producto |

---

## Pendientes y preguntas abiertas
- **Del fundador, 18 dic:** lista a.1 llena, esquema en el repositorio de la empresa, decisión escrita de la sección c, contrato con cesión del código.
- **De `/auditoria-interna`:** si un formulario en la nube del plan B cumple la Ley 1581 (transferencia internacional, encargo).
- **De `/founder-cfo`:** cuánto de las tarifas de arranque puede ir a desarrollo sin tocar la reserva de 4,5 M.
- **Del contador externo o un revisor del canal:** si el informe de ejemplo (`plantillas/informe-ejemplo.xlsx`) serviría como evidencia. Mostrarlo antes del 22 ene.
- **Por verificar:** si el producto vive en Supabase; condiciones y costo de los formularios sin señal; si el fondo permite pagar trabajo previo al desembolso.

*Plan hecho sin ver el código de freisdom.com. Lo marcado SUPUESTO o «por verificar» no está comprobado. No es asesoría legal, tributaria ni contable.*
