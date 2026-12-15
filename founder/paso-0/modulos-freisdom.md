# Paso 0 · Inventario de módulos de FREISDOM (15 dic 2026)

**Para qué:** antes de hacer demos, saber qué ya existe. Así no se hace dos veces.

**Fuente:** repositorio `kontrolco/freisdom`, carpeta `freisdom-copia`.
- **Producción = rama `main`** (commit base `9218df3`).
- **Lo nuevo del bucle = rama `copia/bucle-producto`** (commits `5f1e8d0`, `f315f8e`, `3a8430c`, `1b07d0d`): 24 archivos, +2.216 líneas. Nada de eso está en producción.
- Solo se leyó. No se cambió nada ni se probó en pantalla. Lo que dice «funciona» se dedujo del código; falta probarlo a mano (lista §a.1 de `plan-producto.md`).

## Lo primero que hay que saber

1. **«Móviles» no son celulares.** Un móvil es un **kit de herramienta** (una caja, un camión) con sus ítems. Es el corazón del inventario de activos. Tablas `moviles` e `items_movil`.
2. **Hay dos inventarios distintos:**
   - **Activos y herramienta** (`moviles`): completo, con conteo, acta, firma, fotos, QR, RFID, NIIF.
   - **Bodega de materiales** (`inventario`, el «WMS»): catálogo y saldos. **No tiene conteo físico ni importador.** Entrada, salida y traslados solo muestran listas.
3. **El piloto incluye «1 bodega u obra».** Hoy el conteo solo sirve para activos y herramienta. El cemento de la demo **no se puede contar en el producto**.
4. **Los módulos ya se prenden y apagan por empresa** (`empresas.modulos_activos`, `sql/25_seed_modulos.sql`, menú en `app/components/Sidebar.jsx`). Esconder módulos en el piloto **no requiere código**. Ojo: quien sabe la dirección (URL) igual entra.
5. **Las tablas base no están versionadas.** `moviles`, `items_movil`, `empresas`, `usuarios_legalizaciones`, `equipos`, `productos`, `stock`, cajas y legalizaciones no tienen `create table` en `sql/`. Solo viven en la base de producción. Faltan los SQL 52 a 55.

## Roles (en `lib/auth.js`)

| Rol | Quién es | Cómo entra |
|---|---|---|
| super_admin | El dueño de la app | Correo fijo en el código (`lib/auth.js:9`) |
| admin_empresa | Dueño de la cuenta cliente | Usuario real de Supabase |
| admin_cliente | Administrador del cliente | Sub-usuario: un id guardado en el navegador |
| supervisor | Aprueba actas con novedades de su regional | Sub-usuario |
| usuario | Técnico o quien cuenta | Sub-usuario |

Roles viejos (`admin`, `superadmin`) siguen vivos en equipos, legalizaciones, producción y proyectos.

## Riesgo de seguridad que afecta a todo (leer antes del piloto)

- **Cualquiera puede hacerse pasar por otro usuario.** `/legalizaciones` lista todos los usuarios activos y deja escoger uno **sin contraseña** (`app/legalizaciones/page.jsx:43-48` y `:89-92`). Ese id queda como sesión para toda la app (`lib/auth.js:61-70`).
- **La base no separa empresas para los sub-usuarios.** Las políticas para el rol anónimo son «todo permitido» (`sql/47_rls_general.sql:75-79`, `sql/48_arreglar_politicas.sql`). El propio SQL lo dice: «esto sube el piso, no cierra la puerta».
- **Claves:** el login de sub-usuarios compara un SHA-256 sin sal calculado en el navegador contra una tabla que el anónimo puede leer (`app/login/page.jsx:50-55`).
- **Pantallas sin control de rol.** El rol solo esconde el menú. Casi ninguna pantalla revisa el rol al abrirla por URL.
- **Conclusión:** con esto, la fila 1 del Paso 0 (separar empresas) da **No**. Según `plan-producto.md`, **no se carga un dato real de un cliente** hasta migrar los sub-usuarios a Supabase Auth. El bucle lo dejó como pendiente.

---

## Tabla A · Núcleo y apoyo del piloto

Estado: **Completo** / **Con huecos** / **Esqueleto** / **Suelto** (duplicado o que no se usa).

| Módulo | Qué hace | Pantallas | Tablas / SQL | Estado | Roles | Foco | Ya existía (main) / Nuevo (bucle) | Riesgos |
|---|---|---|---|---|---|---|---|---|
| **1. Inventario de activos y herramienta** («Móviles») | Lista los kits, sus ítems y su estado. Se cuenta, se firma el acta y se sigue cada ítem | `/moviles`, `/moviles/nuevo`, `/moviles/[id]` (detalle, 1.465 líneas), `/moviles/[id]/inventario` (conteo), `/moviles/[id]/acta`, `/moviles/[id]/grupos` (cajas), `/moviles/[id]/rfid`, `/moviles/[id]/hoja-vida/[itemId]`, `/moviles/[id]/qr`, `/moviles/qr`, `/inventarios` (historial y bandeja del supervisor), `/kardex`, `/kardex/[id]` | `moviles`, `items_movil`, `inventarios` (30), `grupos_inventario` (56), RFID (31), fotos (28, 32), reservados (50), consecutivos y firma (51), regionales y supervisor (57), evidencia (59), `arreglos_movil`, `reparaciones_item`. Bucle: `conteos_inventario` (63–66) | **Con huecos.** Lo más maduro del producto (≈8.000 líneas) | usuario cuenta; supervisor aprueba; admin todo | **Núcleo** | **Ya existía:** buscar y escanear QR, lector RFID, estados OK / Dañado / Faltante, foto y comparación con foto de referencia, firma obligatoria en pantalla, consecutivo del acta, **sello con huella del acta calculada en el servidor** (`app/api/evidencia/firma/route.js`), acta imprimible, acta con novedades que sube al supervisor (sql/57), historial de actas, etiquetas QR por ítem y por caja, kardex de salidas y retornos, cola sin señal **solo en `/mobile` (equipos)**. **Nuevo del bucle:** conteo ciego (no muestra la cantidad del libro), cantidad contada obligatoria, cola sin señal propia con id del teléfono (`lib/conteoOffline.js`, `public/sw.js`), estados Obsoleto y Sin uso (C4), «No está en el libro», ronda de conteo (reconteo), cierre del acta en una sola transacción en el servidor, conteo que no se puede alterar | Ver riesgo general. Conteo bajo el libro marcado «Bueno» contaba como OK en main (el bucle lo corrige en el servidor). Fotos en bucket público (`getPublicUrl`). Baja de componente desde el detalle sin aprobación. Bucle detenido: `/moviles/faltantes`, `/moviles/informe` y `/activos-fijos` muestran el libro por URL directa |
| **2. Importar Excel** | Sube los kits e ítems desde una plantilla. Valida y deja revertir el lote | `/moviles/importar`, `/moviles/importar/contable`, `/moviles/importar/lotes` | `lotes_importacion` (38), NIIF (26, 27), `lib/contableMoviles.js` | **Con huecos** | admin | **Núcleo** (Función 1) | **Ya existía:** plantilla descargable, obligatorios (código y nombre), códigos repetidos en el archivo y ya existentes en la base, descarga de errores, hoja «Contable» con costo, vida útil y depreciación, revertir un lote. **Falta:** cantidad × costo, costo − depreciación, **cuenta contable por ítem** y **cuadre contra el balance de prueba**. No existe ningún campo de cuenta (PUC) en `items_movil`. Nada nuevo del bucle aquí | Revertir un lote **borra** kits e ítems (`app/moviles/importar/lotes/page.jsx:74-75`); se pierde el rastro. Modelo «kit → ítem»: un Excel plano de activos hay que agruparlo en kits |
| **3. Pérdidas y daños** | Lista lo faltante y dañado, con valor, y lo exporta a Excel | `/moviles/faltantes` | `items_movil` | **Con huecos** | supervisor y admin (por menú) | **Núcleo** (Función 3) | **Ya existía:** lista por kit, filtros por regional, valor, exportar a Excel. Es la base del punto 2 del informe. Nada nuevo del bucle | **Contable:** valora a costo × **toda** la cantidad asignada, no a valor neto ni a la cantidad que falta (`app/moviles/faltantes/page.jsx:83`). Choca con C2. Sin control de rol por URL |
| **4. Informe de depreciación** | Compara depreciación NIIF y fiscal por activo, con impuesto diferido | `/moviles/informe` | `lib/niif.js`, sql/26 | **Completo** para lo que hace; **no es** el informe de 6 puntos | admin | **Apoyo** | **Ya existía:** Excel de depreciación NIIF vs fiscal. **No existe** el informe de 6 puntos ni la leyenda C7 | El piloto dice «el módulo no recalcula; usa el libro del cliente». Este informe recalcula. Esconder o mostrar solo como referencia |
| **5. Activos fijos** | Vista de todos los activos (equipos y kits), reavalúos, depreciación y reparaciones | `/activos`, `/activos-fijos` | `equipos`, `moviles`, `items_movil`, `reavaluos_activo` (`supabase/migrations`) | **Con huecos** | admin | **Apoyo** | **Ya existía:** lista unificada, PDF, reavalúos con historial. Duplica datos del detalle del kit y de la hoja de vida | Recalcula depreciación (mismo choque con el piloto). Muestra el libro por URL a cualquier rol (bucle) |
| **6. Equipos y mantenimiento** | Hoja de vida de máquinas con QR, horas de uso, mantenimientos y órdenes de trabajo | `/equipos`, `/equipos/nuevo`, `/equipos/detalle`, `/equipos-admin`, `/equipos-usuario`, `/e/[id]` (al escanear), `/mobile` (sin señal), `/ots/[id]`, `/reportes`, `/mantenimiento-predictivo` | `equipos`, `mantenimientos`, `lecturas_uso`, `ordenes_trabajo`, `reportes_falla`, sql/01 | **Con huecos** | admin, usuario (roles viejos) | **Apoyo** (un equipo es un activo fijo) | **Ya existía:** la **primera cola sin señal** (`app/mobile/page.jsx`, IndexedDB `cola_sync`). El bucle hizo otra cola para el conteo. Son dos colas para lo mismo: unificar después, no ahora | `/e/[id]` escribe horas, OT y reportes **sin sesión** (`app/e/[id]/page.jsx:102`, `:203`, `:212`). La cola de `/mobile` usa id autoincremental: reintentar puede duplicar (por probar). «Predictivo» se vende como IA: la hoja maestra prohíbe decir IA |
| **7. Bodega de materiales** (WMS) | Catálogo de productos, bodegas, ubicaciones y saldos | `/inventario`, `/inventario/catalogo`, `/inventario/entrada`, `/inventario/salida`, `/inventario/traslados`, `/inventario/picking`, `/inventario/reportes` | `productos`, `almacenes`, `ubicaciones`, `stock`, `movimientos_inventario`, `ordenes_picking` (sin SQL en el repo) | **Esqueleto** en lo que importa. Catálogo y picking guardan; entrada, salida y traslados **solo listan** | todos (sin control) | **Apoyo** (el piloto trae 1 bodega) | **Ya existía:** catálogo con costo, saldo valorizado, lista de movimientos con fecha y referencia (sirve de base para C1, movimientos después del corte). **No existe:** importador, conteo, conciliación | Sin control de rol. Tablas no versionadas |
| **8. Auditoría** | Registra quién cambió qué y cuándo | `/auditoria`, `/api/auditoria` | `auditorias`, sql/37 (disparadores), sql/42 | **Con huecos** | admin_empresa, super_admin | **Apoyo** (fila 18 del Paso 0, punto 5 del informe) | **Ya existía:** disparadores en la base con antes y después. El bucle conectó `conteos_inventario` a esa auditoría | Para sub-usuarios no sabe quién fue (lo dice el propio sql/37) |
| **9. Mapa de activos** | Muestra dónde está cada kit y equipo; geocercas | `/mapa` | `ubicaciones_activos`, `geocercas`, sql/02 | Con huecos | supervisor y admin | Apoyo (bajo) | Ya existía. No se usó en la demo | Datos de ubicación de personas: revisar Ley 1581 |
| **10. Tablero** | Indicadores de los módulos activos | `/dashboard` | `moviles`, `items_movil` | Con huecos | todos | Apoyo (bajo) | Ya existía. El piloto pide «una lista», no un tablero | Se ve siempre en el menú |
| **11. Usuarios, empresas e ingreso** | Crear usuarios, regionales, invitaciones por enlace, perfil, módulos y marca | `/login`, `/registro`, `/reset-password`, `/unirse/[token]`, `/perfil`, `/admin/usuarios`, `/admin/regionales`, `/admin/personalizacion`, `/admin/soporte`, `/admin/facturacion`, `/super-admin`, `/modulos`, `/legalizaciones-usuarios` | `empresas`, `usuarios_legalizaciones`, `regionales` (57), `invitaciones` (58, 60), `solicitudes_modulos` (24) | **Con huecos** | admin_empresa, super_admin | **Apoyo** (fila 2 del Paso 0) | Ya existía todo. El bucle solo hizo que cerrar sesión borre el conteo guardado en el teléfono | **El riesgo general está aquí** (sesión por id, `/legalizaciones` sin clave). `/legalizaciones-usuarios` es otra gestión de usuarios aparte de `/admin/usuarios` |

## Tabla B · Fuera de foco (esconder en el piloto)

Todos sin control de rol por URL y con el riesgo general. «Ya existía / nuevo»: no aplica; el bucle no los tocó salvo el botón de salir.

| Módulo | Qué hace | Pantallas | Tablas / SQL | Estado | Roles |
|---|---|---|---|---|---|
| Caja menor | Registra gastos con foto de la factura y lectura automática (OCR) | `/caja-menor`, `/caja-admin`, `/caja-usuario` | `cajas_menor`, `movimientos_caja` (sin SQL), sql/44 | Con huecos. Encabezados de archivo cambiados entre sí | admin, usuario |
| Legalizaciones | Documentos que varios firman, con historial | `/legalizaciones`, `/legalizaciones/nuevo`, `/legalizaciones/[id]`, `/legalizaciones-admin`, `/legalizaciones-usuario` | `documentos_legales`, `firmantes_documento`, `historial_legalizaciones` (sin SQL) | Con huecos. **`/legalizaciones` es el hueco de seguridad** | admin, usuario (viejos) |
| Firma digital | Otra pantalla de firmas con certificados | `/firma-digital` | `documentos_firma`, `firmantes`, sql/04 | Con huecos. **Duplica** firmas de legalizaciones, OT y acta | admin |
| Producción / MRP | Órdenes de producción, recetas, fases | `/produccion`, `/produccion/nueva`, `/produccion/[id]`, `/produccion-admin`, `/produccion-usuario` | `ordenes_produccion`, `bom_items`, sql/23 | Con huecos | admin, usuario (viejos) |
| Costeo | Centros de costo, CIF, costo por orden | `/costeo` | sql/35, 36 | Con huecos | admin |
| Trazabilidad | Lotes y seriales de producto | `/trazabilidad` | sql/11, 29 | Con huecos | admin |
| Finanzas | Facturas, contabilidad, presupuestos y comisiones en una sola pantalla | `/finanzas` (y `/facturacion` que redirige aquí) | `facturas`, `plan_cuentas`, sql/06, 18, 33 | Con huecos. `/facturacion` es **suelto** | admin |
| Contabilidad | Plan de cuentas, asientos y balance | `/contabilidad` | `plan_cuentas`, `asientos_contables`, sql/14 | Con huecos. **Duplica** parte de Finanzas | admin |
| Presupuestos | Presupuesto contra ejecución | `/presupuestos` | sql/15 | Con huecos. Duplica Finanzas | admin |
| Comisiones | Comisiones de vendedores | `/comisiones` | sql/13 | Con huecos. Duplica Finanzas | admin |
| Comercial / CRM | Contactos, cotizaciones, PQRS, portal del cliente | `/comercial` (y `/crm`, `/portal-cliente` que redirigen aquí) | sql/07, 08, 19 | Con huecos. `/crm` y `/portal-cliente` **sueltos** | admin |
| Contratos | Contratos e hitos | `/contratos` | sql/10 | Con huecos | admin |
| RR. HH., nómina y turnos | Empleados, nómina, turnos, desempeño | `/rrhh`, `/turnos` (y `/nomina` que redirige) | sql/05, 16, 17 | Con huecos. `/nomina` **suelto**; turnos duplica RR. HH. | admin |
| Seguridad industrial y residuos | Incidentes, EPP, ARL; residuos | `/seguridad`, `/residuos` | sql/03, 12 | Con huecos | admin |
| Calidad | No conformidades, auditorías del sistema de calidad | `/calidad` | sql/20 | Con huecos | admin |
| Colaboración y soporte | Intranet, tickets, encuestas | `/colaboracion`, `/soporte` | sql/21 | Con huecos | todos |
| Flotas | Vehículos, conductores, combustible | `/flotas` | sql/22 | Con huecos | admin |
| Logística y comercio exterior | DIAN, contenedores, proveedores | `/logistica` | **ninguna**: datos fijos en el código (`app/logistica/page.jsx:98`) | **Esqueleto** | admin |
| Proyectos | Tablero kanban de proyectos | `/proyectos`, `/proyectos/nuevo`, `/proyectos/[id]` | `proyectos`, `tarjetas` | Con huecos. **4 archivos sueltos** `page (28).jsx` a `page (31).jsx`: no son pantallas | admin (viejos) |
| BI | Preguntas sobre los datos y reportes | `/bi` | sql/09 | Con huecos. Se presenta como IA | admin |
| Integraciones | Conexión con Alegra | `/integraciones`, `/api/integraciones/alegra` | `lib/alegraSync.js` | Con huecos | admin_empresa |
| Público y legal | Página de inicio, precios, términos | `/landing`, `/precios`, `/proximamente`, `/legal/*` | — | Completo | público / super_admin |

---

## (1) Lo que el producto YA resuelve de las 3 funciones del piloto

**Función 1 · Importar y cuadrar libro-balance**
- Sí: importar Excel de activos (como kits e ítems), obligatorios, repetidos, códigos ya existentes, lista de errores, revertir lote, datos contables (costo, vida útil).
- No: cantidad × costo, costo − depreciación, cuenta contable, **cuadre por cuenta contra el balance**, fecha de corte, importar la bodega de materiales.

**Función 2 · Conteo ciego y sin señal**
- En producción (main): QR, RFID, foto, estado, firma, acta con consecutivo y huella, supervisor que aprueba. **No era ciego ni funcionaba sin señal.**
- En la rama del bucle (no en producción): ciego, sin señal, C4, «no está en el libro», reconteo por ronda, cierre en el servidor. **El verificador aún falla** en 3 pantallas.
- No existe: cerrar una ubicación (C8 por ubicación; hoy se cierra por kit), movimientos después del corte (C1), conteo de la bodega de materiales.

**Función 3 · Conciliación e informe de 6 puntos**
- Sí, a medias: lista de faltantes y dañados con valor y Excel; acta firmada y sellada; registro de auditoría; activos por responsable (campo `tecnico_responsable` del kit).
- No: informe de 6 puntos, valor neto (C2), causa y soporte por diferencia (C3), tipos de diferencia (C5), leyenda (C7), **exportar toda la base a Excel** (punto 6), diferencia por cuenta.

## (2) Lo que NO se debe rehacer

- **Firma, consecutivo y huella del acta.** Ya existen (`/moviles/[id]/inventario`, `sql/51`, `/api/evidencia/firma`). C8 se arma encima, no de nuevo.
- **Bandeja del supervisor.** Ya existe (`/inventarios`, `sql/57`). Sirve como «revisión» del piloto.
- **Lectura de QR, RFID y etiquetas.** Ya existen. El piloto usa las placas del cliente; no se construye generador (ya hay uno; esconderlo).
- **Fotos y comparación con foto de referencia.** Ya existen.
- **Auditoría por disparadores.** Ya existe (`sql/37`). Solo conectar tablas nuevas.
- **Validaciones del importador.** Ya existen las básicas. Agregar solo las que faltan.
- **Lista de faltantes con Excel.** Ya existe. Corregir la valoración (C2), no hacer otra.
- **Prender y apagar módulos por empresa.** Ya existe. No construir un «modo piloto».
- **Cola sin señal.** Ya hay dos (`/mobile` y la del bucle). No hacer una tercera.
- **Firmas en general.** Hay cuatro (acta, OT, legalizaciones, firma digital). No crear otra.
- **Depreciación NIIF y fiscal.** Ya existe, y el piloto no la necesita.

## (3) Orden recomendado para el bucle «uno por uno»

1. **Seguridad de ingreso** (antes de cualquier dato real): cerrar `/legalizaciones` sin clave, sesión real para sub-usuarios (Supabase Auth) y control de rol en cada pantalla del núcleo. Sin esto la fila 1 del Paso 0 da No.
2. **Vuelta 1, cerrar** (conteo ciego y sin señal): arreglar las 3 pantallas que fallaron (`/moviles/faltantes`, `/moviles/informe`, `/activos-fijos`). Decide el fundador.
3. **Importar** (Función 1): cuenta contable por ítem, fecha de corte, cantidad × costo, costo − depreciación, hoja «Cuadre» contra el balance. Sobre `/moviles/importar`, no una pantalla nueva.
4. **Pérdidas y daños → conciliación** (Función 3): valor neto, cantidad que falta, causa y soporte, tipos C5. Sobre `/moviles/faltantes`.
5. **Informe de 6 puntos y exportar toda la base:** pantalla nueva, la única nueva del núcleo. Reusar acta, huella y auditoría.
6. **Ubicación y movimientos** (C8 por ubicación, C1): reusar regionales o grupos para la ubicación y `movimientos_inventario` como idea para C1.
7. **Bodega de materiales:** decidir si se cuenta como «kit» de `moviles` (rápido) o se termina el WMS (largo). Hasta decidir, la bodega va con el plan B en Excel.

**Esconder en el piloto** (dejar solo «Móviles» e «Inventarios»): tablero, mapa, informe de depreciación, administrador de activos fijos, kardex, etiquetas QR, RFID (salvo que el cliente lo tenga), equipos, mantenimiento predictivo, BI, WMS, y todos los de la Tabla B. Quien cuenta (rol usuario) ve solo **Contar**. Como el menú no protege la URL, el paso 1 tiene que bloquearlas también.

## (4) Qué cambiar en la demo (`founder/demo/index.html`)

La demo es un HTML aparte, con datos inventados. Para que muestre lo que ya existe:

- **Contar:** agregar la **foto** del ítem y la **firma** de quien cuenta. Ya existen en el producto y la demo no las muestra.
- **Revisar:** mostrar el **acta con consecutivo y huella** y la **aprobación del supervisor**, como hace `/inventarios`. Hoy la demo solo imprime líneas de firma.
- **Quitar o marcar «en construcción»:** la **diferencia por cuenta** (1524 / 1528 / 1435). El producto no tiene cuenta contable por ítem ni cuadre contra balance.
- **Quitar los materiales** (cemento, varilla, bloque, cuenta 1435) **o** decir «bodega: por Excel en el piloto». El producto no cuenta la bodega.
- **Informe:** dejar claro que los 6 puntos son la **meta del piloto**, no algo que la app ya hace. Lo que sí existe hoy: Excel de faltantes, acta firmada, registro de auditoría.
- **Valor de los faltantes:** la demo valora a costo × cantidad faltante. El producto valora a costo × toda la cantidad. Ninguno usa valor neto (C2). No prometer valor neto todavía.
- **Lo mejor:** cambiar la demo por **capturas o un video de la copia real** (`freisdom-copia` en Vercel, con la rama del bucle y datos de prueba). Así se muestra lo que existe y no se inventa.
- Mantener el aviso «Demo con datos ficticios. No es el sistema en producción».

---

*Solo lectura. Nada probado en pantalla. No es asesoría legal, tributaria ni contable.*
