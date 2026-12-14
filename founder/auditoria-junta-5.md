# Auditoría de todo · para la junta 5
Fecha: 14 de diciembre de 2026 · Reporta a: junta y accionista · Hecha por: auditoría interna (con la parte contable de `/contador`)

> Independencia: no se corrigió ningún archivo. Solo hallazgos y recomendaciones.
> Solo lectura: no se corrió SQL, no se hizo commit, no se contactó a nadie.
> Etapa: preoperativo. Cero ventas, cero contratos, cero facturas.

## Alcance
- Gobierno: `board.md`, `asamblea.md`, `aval-fondo.md`, `junta-3.md`, `junta-4.md`, `ceo.md`.
- CRM: `app/`, `lib/`, `sql/01`–`11`, asistente de IA, prospectos.
- Producto: repo privado `kontrolco/freisdom`, rama `copia/bucle-producto`, carpeta `freisdom-copia`; `paso-0/`, `bucle-producto.md`, `plan-producto.md`, `contador-modulo.md`.
- Finanzas: `cfo.md`, `numbers.json`, `pricing.md`, `offer.md`, `hoja-maestra.md`.
- Legal: `legal/`, `brand.md`.
- Seguridad: búsqueda de patrones de llaves en los dos repos y en su historial de git.

## Opinión
**Control deficiente, con mejoras.** Los papeles avanzaron mucho (hoja maestra, borradores legales, CRM con reglas, primera vuelta de producto). Lo que la junta pidió primero (compradores, quién construye, marca, factura) sigue en cero o sin firmar.

---

## 1. Gobierno y decisiones

### G1. La condición número uno de la junta está en pausa sin decisión formal · **Alta**
- Evidencia: `junta-3.md:23` (30 contadores y 5 reuniones al 18 dic); `junta-4.md:31-32` (lo mismo, 14–18 dic); `ceo.md:49` (orden 19 «En pausa» por orden del fundador, 14 dic).
- Efecto: `junta-4.md:40`: si al 18 dic sigue en cero, Monopolio vota NO en la junta 5. Sin contactos no hay pilotos el 3 feb ni regla del 31 mar.
- Recomendación: el accionista decide por escrito en `ceo.md`: (a) reanudar contactos con fecha nueva, o (b) correr el calendario de pilotos y de la regla de salida. No dejarlo «en pausa».
- Responsable: Fundador. Fecha: 18 dic 2026.

### G2. «Quién construye» sigue sin decisión firmada · **Alta**
- Evidencia: `ceo.md:63` (decisión 0 abierta); `junta-4.md:35` (firmado en `ceo.md` el 18 dic); `bucle-producto.md:8-13` (de hecho construyen agentes de IA, y el fundador aprueba).
- Causa: se arrancó el bucle sin registrar que esa es la respuesta a la decisión 0.
- Recomendación: escribir en `ceo.md`: «construye el fundador con agentes; no hay desarrollador pagado; el código es del fundador y se cede a la SAS». Si no se puede cumplir el conteo sin señal antes del ensayo, la oferta deja de prometerlo (`junta-4.md:35`).
- Responsable: Fundador. Fecha: 18 dic 2026.

### G3. Fechas vencidas en el tablero · **Media**
- Evidencia: `ceo.md:54` (RUT e IVA antes del 11 dic); `ceo.md:106` (A9, 11 dic); `ceo.md:108` (A11, 11 dic); `ceo.md:53` (CANVAS corregido, falta pegarlo en la tesis); `junta-3.md:24` (11 dic, «vence ya»).
- Recomendación: cerrar o reprogramar cada una con fecha nueva. Nada vencido sin fecha.
- Responsable: Fundador (A9, CANVAS) · CEO (A11). Fecha: 18 dic 2026.

### G4. Decisiones del accionista que nadie contesta · **Media**
- Evidencia: `ceo.md:65` (elecciones del CEO sin aceptar desde el 6 dic); `ceo.md:137-142` (T1–T6 de talento humano «Decide el accionista»).
- Recomendación: aceptarlas o cambiarlas en la junta 5, en un solo bloque.
- Responsable: Fundador. Fecha: junta 5.

### G5. El tiempo se sigue yendo en herramientas · **Media**
- Criterio: `junta-4.md:16` (el tiempo se fue en CRM, agentes, Croma); `asamblea.md:38` (congelar IA y extras).
- Condición: el 14 dic, después de la junta 4, se agregó el asistente de IA al CRM (`ceo.md:81`, `crm-asistente-ia.md`) y la tabla de prospectos (`sql/11`). Son herramientas internas, no producto, pero consumen las mismas horas.
- Recomendación: hasta los 30 contactos o la decisión G1, no abrir herramientas nuevas en el CRM.
- Responsable: CEO. Fecha: desde hoy.

### G6. Sin sociedad, sin libro de actas · **Baja** (ya conocido)
- Evidencia: `hoja-maestra.md:20` (SAS después del 1 ene 2027); `ceo.md:108` (A11 pendiente).
- Recomendación: fecha concreta de constitución en enero; las «juntas» quedan como ejercicio de análisis hasta entonces.
- Responsable: Fundador. Fecha: 31 ene 2027.

---

## 2. Comercial y ventas (CRM)

### V1. El repositorio del CRM es público y contiene toda la estrategia · **Alta**
- Evidencia: GitHub `kontrolco/freisdom-ventas` visibilidad pública (verificado hoy, solo lectura); `ceo.md:45` lo reconoce. Contiene `founder/` completo (precios, márgenes, borradores legales, plan del fondo, video), `founder/paso-0/inventario-desde-vercel.md:3` (nombre del proyecto Vercel e ID del despliegue de producción) y un correo personal en `sql/04_configuracion.sql:23` (también `sql/compacto/04_configuracion.sql:5` y `sql/compacto/todo_lo_que_falta.sql:160`).
- Efecto: cualquier competidor (Giitic, SmartAssets) lee el plan; el correo personal queda expuesto (A4 sin cerrar); un atacante conoce la estructura de RLS y de producción.
- Recomendación: volver privado el repositorio (o sacar `founder/` a uno privado). Sacar el correo del código y ponerlo en configuración. Recordar que lo ya publicado puede estar copiado: el historial no se borra con un commit.
- Responsable: Fundador (visibilidad) · agente `seguridad` (revisión). Fecha: 16 dic 2026.

### V2. `cobra_comision` frena la venta entera, no solo la comisión · **Media**
- Evidencia: `sql/10_plan_cuadre15.sql:279` (el campo vive en el referidor), `:587-591` (función), `:655-660` (el trigger bloquea pasar a Piloto pagado). Confirmado en `legal/terminos-referidos.md` §8.2 y `ceo.md:44`.
- Condición: si un contador que cobra comisión presenta una empresa de la que es revisor fiscal, no puede firmar la declaración y el negocio no avanza.
- Control compensatorio hoy: nadie está marcado `cobra_comision` y el programa está pospuesto (`junta-3.md:32`).
- Recomendación: columna `comision_aplica` por negocio antes de activar el programa. Mientras tanto, regla escrita: nadie se marca `cobra_comision`.
- Responsable: agente `auditor` (diseño) · Fundador (aprobar). Fecha: antes de activar el programa; no antes del piloto 3.

### V3. No se sabe qué SQL corre en Supabase · **Media**
- Evidencia: `junta-4.md:37` («confirmar si corriste `sql/10`»); `crm-prospectos.md:86-88`; `ceo.md:101` (A4: confirmar 07 y 09).
- Efecto: el CRM en producción puede tener reglas viejas (etapas, RLS) distintas de las del repo.
- Recomendación: el fundador anota en `ceo.md` qué archivos corrió y cuándo (01–11). Sin eso, la auditoría no puede opinar del CRM real.
- Responsable: Fundador. Fecha: 18 dic 2026.

### V4. Asistente de IA: datos y costo · **Baja**
- Bien: sesión verificada antes de todo (`app/api/asistente/route.js:32-33`); lee con el RLS del usuario (`:29-30`); texto libre apagado por defecto (`:46`); no envía mensajes.
- Falta: (1) Anthropic no aparece como encargado en `legal/politica-datos.md:92-93` (proveedores «por definir»); es transferencia internacional (Ley 1581, por verificar con abogado). (2) No hay límite de consultas por usuario; el único freno es el tope de gasto en la consola (`crm-asistente-ia.md:51`). (3) Va contra el espíritu del congelamiento de IA (G5), aunque sea interno.
- Recomendación: no activarlo hasta que la política nombre al proveedor; poner el tope de gasto al crear la llave.
- Responsable: Fundador · abogado. Fecha: 15 ene 2027 (con A2).

### V5. Prospectos: bien controlado · **Baja**
- Evidencia: `sql/11_prospectos.sql:24-40` solo guarda datos de empresa (NIT, cifras públicas); sin nombres ni teléfonos. Estado por defecto «No contactar». Datos en repo privado (`crm-prospectos.md:67`).
- Pendiente: tope de gasto de Croma y revisión Ley 1581 del bono 4 (`ceo.md:48`, `offer.md:248,251`). Si la radiografía trae nombres de socios o representantes, son datos personales.
- Responsable: CEO · /founder-offer. Fecha: antes de la primera reunión.

### V6. Datos de ejemplo con números tipo celular · **Baja**
- Evidencia: `sql/05_ejemplos.sql:47-59` (nombres y números de 10 dígitos).
- Recomendación: confirmar que son ficticios; si no, cambiarlos (repo público).
- Responsable: Fundador. Fecha: 18 dic 2026.

---

## 3. Producto

### P1. El código de la copia es más viejo que producción · **Alta**
- Evidencia: `paso-0/codigo-freisdom.md:3` (último commit en `main` del 13 ago 2026; producción en Vercel del 20 sep 2026); `paso-0/inventario-desde-vercel.md:5` (Vercel devolvió solo 426 de 1.030 archivos).
- Efecto: lo que se construye en la rama puede no encajar con lo que corre en freisdom.com. Al pasar a `main` y desplegar se pueden borrar cambios hechos entre el 13 ago y el 20 sep, en un sistema con datos de clientes.
- Recomendación: antes de mezclar nada a `main`, el fundador consigue el código del 20 sep (su equipo local o quien lo desplegó) y lo compara. Regla: ningún despliegue a freisdom.com desde la copia hasta cerrar esa diferencia.
- Responsable: Fundador · agente `verificador-producto`. Fecha: antes del primer merge.

### P2. Estado de las 3 brechas · **Alta**
| Brecha | Estado real | Evidencia |
|---|---|---|
| Conteo ciego y sin señal (vuelta 1) | **Construido, sin verificar.** Commit `5f1e8d0` del 14 dic (página de inventario, `lib/conteoOffline.js`, `sql/63_conteo_ciego_offline.sql`) en la rama, subido a `origin`. El tablero dice «local, sin subir»: está desactualizado | `bucle-producto.md:18,26`; `git log` de la rama |
| Cuadre libro-balance por cuenta (vuelta 2) | No empezado | `bucle-producto.md:19`; `paso-0/codigo-freisdom.md:10` |
| Informe de 6 puntos con C1–C8 (vuelta 3) | No empezado | `bucle-producto.md:20` |
- Faltan los pasos 2–4 del bucle para la vuelta 1 (verificador, revisor contable, auditor y seguridad): no hay informe en el registro.
- Contra `junta-3.md:25-27` (importador y cuadre al 8 ene, conteo al 15 ene, informe al 22 ene): el ritmo de «una brecha por vuelta» deja poco margen.
- Recomendación: correr la verificación de la vuelta 1 y actualizar `bucle-producto.md`. Decidir si el piloto 1 va con plan B (`plan-producto.md:194`). Probar el plan B en modo avión (`junta-4.md:34`, 17 dic).
- Responsable: agentes del bucle · Fundador (aprobar). Fecha: 18 dic (vuelta 1) · 8 ene (vuelta 2).

### P3. C1–C14 del contador: casi todo abierto · **Media**
- Evidencia: `ceo.md:117-130`; `contador-modulo.md` («adaptado con brechas, solo en el papel»).
- Condición: la vuelta 1 cubre parte de C4 (estados) según su mensaje de commit; C1, C2, C3, C5, C6, C7 y C8 siguen abiertos y son «antes del piloto 1». C9–C14 pospuestos (`junta-3.md:32`).
- Parte contable: la regla de valor (C2) y la leyenda «no es comprobante contable» (C7) son baratas y evitan el error más caro: que el cliente registre un ajuste como si fuera dictamen. Ponerlas primero en el plan B también.
- Responsable: agente `revisor-contable` · Fundador (firma como contador). Fecha: 22 ene 2027.

### P4. RLS por empresa sin prueba escrita · **Alta**
- Criterio: `ceo.md:100` (A3) y `plan-producto.md:72`: no cargar datos reales sin probar que una empresa no ve a otra.
- Condición: el esquema ya está en un repo privado (avance), pero no hay prueba escrita. El producto usa la llave de servicio en rutas de servidor (`app/api/auditoria`, `app/api/integraciones/alegra`, `app/api/evidencia/*`), que salta el RLS; hay que revisar que cada una filtre por empresa.
- Responsable: agentes `auditor` y `seguridad`. Fecha: 15 ene 2027.

### P5. Producción muestra módulos fuera de foco · **Baja**
- Evidencia: `app/landing/page.jsx:30` menciona caja menor; `paso-0/inventario-desde-vercel.md:15` (unas 60 pantallas); `lib/ia` existe en el producto.
- Criterio: `hoja-maestra.md:62-65` (no decir que hay IA ni otros módulos en el año 1).
- Recomendación: no mandar a nadie a freisdom.com hasta que el mensaje diga lo mismo que la hoja maestra.
- Responsable: Fundador · /founder-marketing. Fecha: antes de la primera reunión.

---

## 4. Finanzas (incluye revisión contable)

Cuentas comprobadas: suma de arranque 12,5 M (`numbers.json:22-26`) cuadra; 96,0 − 19,0 = 77,0 y 96,0 − 28,5 = 67,5 (`cfo.md:13-15`) cuadran; 73,5 − 67,5 = 6,0 y 77,0 − 73,5 = 3,5 (`cfo.md:17`) cuadran; reserva 4,5 M igual en `numbers.json:26`, `offer.md:161-169`, `pricing.md:106-109` y `hoja-maestra.md:33`. Precio 600.000 y arranque 1,5 M / piso 1,0 M iguales en `pricing.md:19-21`, `offer.md:137-141`, `hoja-maestra.md:28-29` y el trigger `sql/10:648-651`.

### F1. El modelo paga cosas que el accionista ya decidió no pagar · **Media**
- Evidencia: `numbers.json:13` (desarrollador 3 M al mes) vs. `hoja-maestra.md:22` («sin desarrollador pagado hasta el desembolso»); `numbers.json:14` (contador externo 800.000) vs. `ceo.md:78` (el fundador es contador y puede cubrirlo).
- Efecto: el modelo mezcla dos escenarios: antes y después del fondo. No dice cuánta caja quema hoy el fundador.
- Recomendación: dos columnas: «antes del desembolso» (casi cero) y «con fondo». Es la orden 13 (`ceo.md:43`).
- Responsable: /founder-cfo · /contador. Fecha: después de los pilotos (junta 3 lo pospuso, `junta-3.md:32`), pero dejar escrita la columna «antes del fondo» ya.

### F2. Comisión y tarifa de arranque fuera del modelo · **Media**
- Evidencia: `numbers.json:8` (comisión 60.000 en todos los meses); `terminos-referidos.md:13` (sin comisión en los 3 primeros pilotos); `cfo.md:9` (el arranque no está en la herramienta). `contador.md` está desactualizado (`hoja-maestra.md:60`).
- Contable: el arranque, bajo NIIF para pymes Sección 23, puede no ser ingreso el día que se cobra si no es un servicio separado; la garantía del día 15 lo hace reembolsable. Tratamiento por verificar con el revisor fiscal. El capital semilla va como pasivo hasta la condonación (Sección 24, `ceo.md:86`).
- Responsable: /founder-cfo · /contador. Fecha: con los datos de los pilotos.

### F3. Marca SIC y otros costos sin cotizar · **Baja**
- Evidencia: `numbers.json:24` (marca 1,5 M, de la tesis); `aval-fondo.md:44` (etiquetas QR y pólizas sin cotizar); `ceo.md:59`.
- Recomendación: tarifa oficial de la SIC por clase (por verificar) y cotizaciones antes de rehacer el presupuesto.
- Responsable: Fundador. Fecha: 31 dic 2026.

### F4. Presupuesto del fondo: varias versiones · **Baja** (controlado)
- Evidencia: `aval-fondo.md:36-40` (133,2/134,7 M; 79,2/71,2 M) vs. `cfo.md:13-17` (96,0/77,0/67,5 M). `hoja-maestra.md:60` aclara que manda el CFO. Bien. Falta A10 (`ceo.md:107`): un solo presupuesto oficial y libro de soportes.
- Responsable: /founder-cfo · Fundador. Fecha: 22 ene 2027.

---

## 5. Legal y cumplimiento

### L1. Marca FREISDOM sin radicar · **Alta**
- Evidencia: `junta-4.md:36` (antes del 31 dic); `ceo.md:50` (orden 20 pendiente); `brand.md:10` («Freedom» es palabra muy usada; riesgo de confusión). Con el repo público (V1) el nombre y el plan ya están a la vista.
- Recomendación: búsqueda de antecedentes y solicitud en clases 9 y 42 (clases por confirmar con abogado de marcas), a nombre del fundador con cesión prevista a la SAS.
- Responsable: Fundador. Fecha: 31 dic 2026.

### L2. Facturación electrónica: vencida · **Alta**
- Evidencia: `ceo.md:54,106` (RUT, IVA y habilitación antes del 11 dic). No hay evidencia de que se hiciera.
- Efecto: sin factura no hay «piloto pagado» (`junta-3.md:10`). El cierre del piloto 1 es el 29 ene.
- Recomendación: el fundador (contador público) actualiza el RUT, define IVA del servicio (19 % probable, por verificar) y hace la factura de prueba.
- Responsable: Fundador. Fecha: 15 ene 2027 (factura de prueba, `junta-3.md:26`).

### L3. Contratos solo en borrador · **Media**
- Evidencia: `legal/README.md:1,30-34` (borradores; abogado el 15 ene; contrato final el 22 ene). Contrato SaaS, encargo, política de datos, términos de referidos, contrato y cesión del desarrollador: ninguno revisado ni firmado.
- Recomendación: un solo encargo al abogado con los 6 documentos y su orden (`legal/README.md:16-26`).
- Responsable: Fundador · abogado. Fecha: 15 ene 2027.

### L4. Cesión del código: ahora cambia la pregunta · **Media**
- Evidencia: `legal/cesion-codigo-existente.md` (borrador con blancos); `legal/desarrollador-explicado.md`. El código de freisdom.com existe desde antes (237 archivos, `paso-0/codigo-freisdom.md:5`) y no consta quién lo escribió. El código nuevo lo escriben agentes de IA en el repo del fundador.
- Recomendación: (1) llenar la tabla de la cesión con quién escribió el código hasta el 20 sep; si fue otra persona, cesión firmada. (2) Dejar escrito que el código nuevo es del fundador y se aporta a la SAS. (3) Preguntar al abogado por la titularidad de código hecho con IA (por verificar).
- Responsable: Fundador · abogado. Fecha: 18 dic (paso 1) · 15 ene (abogado).

### L5. Ley 1581: plan B en la nube y proveedores · **Media**
- Evidencia: `plan-producto.md:310` (pide a auditoría revisar si Kobo/ODK/AppSheet cumplen); `legal/politica-datos.md:93` (encargados y país «por definir»); `legal/encargo-tratamiento.md:84` (tabla de subencargados vacía).
- Opinión: hoy **sin evidencia de cumplimiento**. Supabase, Vercel, Anthropic y la herramienta del plan B son subencargados y probablemente alojan fuera de Colombia (transferencia o transmisión internacional, por verificar con abogado).
- Recomendación: llenar la tabla de subencargados con país y servicio antes de cargar un dato real.
- Responsable: Fundador · abogado. Fecha: 15 ene 2027.

### L6. Ley 43 de 1990 y referidos: bien encaminado · **Baja**
- Evidencia: `legal/terminos-referidos.md:29-43` (revisor fiscal de la referida nunca cobra; arts. 48–50 citados); `:13` (sin comisión en los 3 pilotos).
- Falta: revisión del abogado y del punto 7 (`:150`): el fundador, contador público, pagándole comisión a colegas.
- Responsable: abogado. Fecha: 15 ene 2027.

### L7. Entrada a obra sin ARL ni pólizas · **Media** (sigue de H11)
- Evidencia: `ceo.md:110` (A13 pendiente). El ensayo en obra es el 25–29 ene (`launch.md:58`).
- Responsable: Fundador. Fecha: 22 ene 2027.

---

## 6. Seguridad

### S1. Búsqueda de llaves: limpia · resultado
- Se buscaron patrones de JWT, llaves de Anthropic, Stripe, GitHub, AWS, Google, llaves privadas y llaves secretas de Supabase.
- **CRM (`freisdom-ventas`)**: ni en los archivos ni en el historial de git. Las coincidencias con `service_role` son nombres de rol en SQL (`sql/02_seguridad.sql:193-205`, `sql/09:106`, `sql/10:877,916-921`), no llaves. `.env.local.example` solo trae nombres de variables. `.gitignore` excluye `.env*`.
- **Producto (`freisdom`, rama `copia/bucle-producto`)**: ni en los archivos ni en el historial.
- Límite: no se revisó Vercel ni Supabase por dentro, ni ramas que no estén en estos clones.

### S2. Llave de servicio de producción sin rotar · **Alta**
- Evidencia: `ceo.md:142` (T6: `seguridad.md` dice que no se ha rotado; nadie lo recoge). No se puede verificar desde aquí.
- Agravante: el repo del CRM es público y el producto usa esa llave en rutas de servidor (P4).
- Recomendación: rotarla en Supabase y actualizarla en Vercel; anotar la fecha en `ceo.md`.
- Responsable: Fundador. Fecha: 16 dic 2026.

### S3. Superficie pública · **Media**
- Repo público (V1); ID de despliegue y nombre del proyecto Vercel publicados (`paso-0/inventario-desde-vercel.md:3`); correo personal en SQL (`sql/04_configuracion.sql:23`).
- Recomendación: la misma de V1.
- Responsable: Fundador · agente `seguridad`. Fecha: 16 dic 2026.

---

## Seguimiento de la auditoría del 6 dic (H1–H11)
| Hallazgo | Estado hoy | Evidencia |
|---|---|---|
| H1 CANVAS | **En parte.** Corregido por el CEO; falta pegarlo en la tesis | `ceo.md:53,98` |
| H2 Datos y RLS | **Abierto.** Borradores legales hechos; esquema del producto ya en repo privado; sin prueba de RLS; correo personal sigue en `sql/04:23` | `ceo.md:99-101`; P4; V1 |
| H3 Documentos contradictorios | **Cerrado** con la hoja maestra. Riesgo residual: promesa de «sin señal» (`pitch.md:24`, `marketing.md:195`) condicionada a prueba | `ceo.md:102` |
| H4 Referidos y revisor fiscal | **En curso.** Términos en borrador; hallazgo V2 | `ceo.md:44,103` |
| H5 Desarrollador y cesión | **Abierto.** Borradores; nada firmado; ahora construyen agentes | L4 |
| H6 Contrato SaaS | **En curso.** Borrador; abogado el 15 ene | L3 |
| H7 Facturación | **Abierto y vencido.** Entidad decidida; RUT, IVA y factura no | L2 |
| H8 Fondo | **Abierto.** `contador.md` desactualizado; A10 pendiente | F1, F4 |
| H9 Gobierno | **Abierto.** Tablero sí se actualiza; SAS y actas no | G6 |
| H10 CRM y promesas | **En parte.** `sql/10` alinea etapas y piso del arranque; no consta que corra en Supabase | V3 |
| H11 ARL y pólizas | **Abierto** | L7 |

---

## Resumen para la junta (6 líneas)
1. Opinión: control deficiente, con mejoras en papeles y en producto.
2. Compradores: cero. La condición número uno está «en pausa» sin decisión formal.
3. Producto: existe en parte; la vuelta 1 (conteo ciego sin señal) está escrita pero sin verificar; cuadre e informe sin empezar.
4. Riesgo técnico: la copia del código es del 13 ago y producción del 20 sep; no desplegar sin comparar.
5. Legal: marca, factura y contratos sin radicar ni firmar; el repo del CRM es público.
6. Números: cuadran entre archivos; el modelo todavía paga desarrollador y contador que no se van a pagar antes del fondo.

## Top 5 riesgos
1. **Sin compradores al 18 dic** → Monopolio vota NO y se cae el calendario del 3 feb (G1).
2. **Despliegue desde código viejo** → se pierden cambios de producción o se rompen datos de clientes (P1).
3. **Repo público + llave de servicio sin rotar** → exposición del plan y riesgo de acceso a la base de producción (V1, S2).
4. **Piloto «pagado» sin factura ni contrato** → no cuenta como prueba ante el fondo (L2, L3).
5. **Marca sin radicar** con el nombre ya publicado → un tercero puede registrarla primero (L1).

---

## PENDIENTES consolidados (para limpiar el cuadro de control)
Tipo: **cerrar** = hacerlo; **decidir** = el accionista elige; **descartar** = sacarlo del cuadro.

| # | Pendiente | Dueño | Tipo | Fecha | Fuente |
|---|---|---|---|---|---|
| 1 | Reanudar 30 contactos / 5 reuniones, o correr pilotos y regla de salida por escrito | Fundador | decidir | 18 dic | G1; `ceo.md` orden 19 |
| 2 | Escribir la decisión 0: construye el fundador con agentes; código suyo, cedido a la SAS | Fundador | decidir | 18 dic | G2 |
| 3 | Repo `freisdom-ventas` a privado (o sacar `founder/`) | Fundador | cerrar | 16 dic | V1 |
| 4 | Sacar el correo personal de `sql/04` y `sql/compacto` | agente `seguridad` · Fundador | cerrar | 16 dic | V1; A4 |
| 5 | Rotar la llave de servicio de producción y anotar la fecha | Fundador | cerrar | 16 dic | S2; T6 |
| 6 | Conseguir el código del 20 sep y compararlo con la copia; nada a `main` antes | Fundador | cerrar | antes del 1.er merge | P1 |
| 7 | Verificar la vuelta 1 (verificador, revisor contable, auditor, seguridad) y actualizar `bucle-producto.md` | agentes del bucle | cerrar | 18 dic | P2 |
| 8 | Probar el plan B en modo avión | Fundador | cerrar | 17 dic | `junta-4.md:34` |
| 9 | Vuelta 2: cuadre libro-balance por cuenta | `constructor-producto` | cerrar | 8 ene | P2 |
| 10 | Vuelta 3: informe de 6 puntos con C1–C8 (C2 y C7 primero) | `constructor-producto` · `revisor-contable` | cerrar | 22 ene | P2, P3 |
| 11 | Prueba escrita de RLS por empresa y revisión de rutas con llave de servicio | `auditor` · `seguridad` | cerrar | 15 ene | P4; A3 |
| 12 | Anotar qué SQL (01–11) corrió en Supabase | Fundador | cerrar | 18 dic | V3; A4 |
| 13 | Pegar el CANVAS corregido en la tesis | Fundador | cerrar | 18 dic | H1; A1 |
| 14 | RUT, concepto de IVA y factura electrónica de prueba | Fundador (contador) | cerrar | 15 ene | L2; A9 |
| 15 | Solicitud de marca en la SIC (con búsqueda previa) | Fundador | cerrar | 31 dic | L1; orden 20 |
| 16 | Llenar la cesión del código existente (quién lo escribió) | Fundador | cerrar | 18 dic | L4; A7 |
| 17 | Abogado: 6 borradores legales + IA y titularidad del código | Fundador · abogado | cerrar | 15 ene | L3, L4, L6; A2, A6, A8 |
| 18 | Tabla de subencargados con país (Supabase, Vercel, Anthropic, plan B) | Fundador · abogado | cerrar | 15 ene | L5, V4 |
| 19 | ARL, SG-SST mínimo y pólizas para entrar a obra | Fundador | cerrar | 22 ene | L7; A13 |
| 20 | Tope de gasto de Croma y revisión 1581 del bono 4 | CEO · /founder-offer | cerrar | antes de la 1.ª reunión | V5; orden 18 |
| 21 | Activar el asistente de IA del CRM | Fundador | decidir | después de 18 | V4 |
| 22 | Columna `comision_aplica` antes de activar referidos | `auditor` · Fundador | cerrar | antes de activar el programa | V2 |
| 23 | Columna «antes del fondo» en el modelo (sin desarrollador ni contador externo) | /founder-cfo · /contador | cerrar | 15 ene | F1 |
| 24 | Recalcular CFO y contador con arranque, comisión 12 meses, IVA, ICA | /founder-cfo · /contador | cerrar | con datos de pilotos | F2; orden 13 |
| 25 | Un solo presupuesto oficial y libro de soportes | /founder-cfo · Fundador | cerrar | 22 ene | F4; A10 |
| 26 | Aceptar o cambiar las «elecciones del CEO» | Fundador | decidir | junta 5 | G4; `ceo.md:65` |
| 27 | T1–T5 de talento humano (retirar, fusionar, reescribir agentes) | Fundador | decidir | junta 5 | G4 |
| 28 | Fecha de constitución de la SAS y libro de actas | Fundador | decidir | 31 ene | G6; A11 |
| 29 | Alinear freisdom.com con la hoja maestra (sin caja menor ni IA) | Fundador · /founder-marketing | cerrar | antes de la 1.ª reunión | P5 |
| 30 | Confirmar que `sql/05` usa datos ficticios | Fundador | cerrar | 18 dic | V6 |
| 31 | Pedir cotización a Giitic y SmartAssets | Fundador | cerrar | 31 mar | `ceo.md:60`; `junta-3.md:29` |
| 32 | Ruta SENA y perfil de estudiante 2027 | Fundador | cerrar | 31 ene | `aval-fondo.md:48` |
| 33 | Revisión de precios con Firecrawl esta semana | — | descartar | — | `junta-4.md:25` (no esta semana) |
| 34 | Hackathon en diciembre o enero | — | descartar (salvo que cumpla las 3 condiciones) | — | `junta-4.md:24` |
| 35 | Programa de referidos con comisión en los pilotos | — | descartar hasta el piloto 3 | — | `junta-3.md:32` |
| 36 | C9–C14, webinars, «Varias obras», SAP B1, etiquetas QR propias | — | descartar del cuadro hasta después del piloto 1 | — | `junta-3.md:32` |
| 37 | Condiciones duplicadas de `board.md` (primera junta) ya cubiertas por la asamblea y el tablero | CEO | descartar (marcar como superadas) | junta 5 | `board.md:22-31` |

---
*Revisión de documentos y código en solo lectura. No se probó la base de datos ni producción. La visibilidad de los repos se consultó en GitHub sin cambiar nada. Normas, tarifas y plazos: por verificar con abogado o contador. No es asesoría legal, laboral ni tributaria.*
