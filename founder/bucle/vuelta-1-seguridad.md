# Vuelta 1: revisión de seguridad (conteo ciego y sin señal)

Revisado: repo /home/user/freisdom, rama copia/bucle-producto, commit 5f1e8d0. Los tres archivos no cambian entre 5f1e8d0 y HEAD (905fe40).
- freisdom-copia/app/moviles/[id]/inventario/page.jsx
- freisdom-copia/lib/conteoOffline.js
- freisdom-copia/sql/63_conteo_ciego_offline.sql

Solo se leyó el código. No se hizo ninguna petición contra la base de producción.

## Veredicto: FALLA

Dos razones:
1. Cualquiera que tenga la llave anónima puede leer, modificar y borrar `conteos_inventario` de todas las empresas. Es el mismo modelo que sql/47 y sql/48 aplican al resto del repo, pero el commit lo presenta como "RLS por empresa", y eso solo es verdad para el rol `authenticated`.
2. El conteo ciego solo existe en la pantalla. La cantidad del libro llega al navegador, se guarda en el teléfono, y además se puede marcar un ítem sin contarlo.

## ALTA

### A1. Con la llave anónima se leen y se modifican los conteos de todas las empresas
- Dónde: sql/63_conteo_ciego_offline.sql:84-85 (`for all to anon using (true) with check (true)`).
- Qué hace el atacante:
  - `GET /rest/v1/conteos_inventario?select=*` devuelve los conteos de todas las empresas: códigos, descripciones, observaciones, URL de fotos, nombre de quien contó y movil_id.
  - Con `PATCH ...?id=eq.<uuid>` cambia `cantidad_contada` o `estado`.
  - Con `DELETE` borra conteos.
  - Con `POST` mete conteos con cualquier `empresa_id` y cualquier `contado_por`.
- Qué tan realista es: trivial. Solo hace falta la llave anónima, que es pública. Ninguna auditoría lo registra (ver B3).
- Contexto: el patrón viene heredado de sql/47:75-79 y sql/48:45-46, 82-83, porque los sub-usuarios viajan como `anon`. Esta vuelta no empeora el modelo, pero sí agrega una tabla nueva expuesta. La política de `authenticated` (sql/63:79-82) sí está bien cerrada, y es más estricta que sql/47 porque también filtra el `with check`.
- Qué lo cierra: migrar los sub-usuarios a Supabase Auth. Mientras tanto se puede reducir el daño: quitar DELETE a `anon` y limitar UPDATE a `inventario_id` con un grant por columna.

### A2. El bucket `inventario-fotos` es público, se puede listar y cualquiera puede sobrescribir
- Dónde:
  - sql/28_inventario_fotos.sql:12-28: bucket público, SELECT/INSERT/UPDATE sin restricción de rol, sin límite de tamaño y sin lista de tipos permitidos.
  - lib/conteoOffline.js:161-165 y page.jsx:687-690: suben con `upsert: true` a rutas predecibles (`<movil_id>/conteos/<id_conteo>.jpg`).
  - page.jsx:688 y conteoOffline.js:163: el `contentType` lo pone el cliente.
- Qué hace el atacante:
  - Lista el bucket completo con la llave anónima (la política de SELECT lo permite) y descarga las fotos y las firmas (`firmas/<movil>/...`, page.jsx:311) de todas las empresas.
  - Sobrescribe la foto de evidencia de un conteo ajeno. Los movil_id y los id de conteo los saca de A1.
  - Sube archivos de cualquier tamaño o tipo, incluidos html y svg.
- Qué tan realista es: trivial, solo con la llave anónima. El problema es anterior a esta vuelta, pero esta vuelta añade más fotos y usa `upsert: true`.
- Qué lo cierra: bucket privado con URL firmadas, `file_size_limit` y `allowed_mime_types` en el bucket, quitar la política de UPDATE y subir con `upsert: false`.

## MEDIA

### M1. El conteo ciego se rompe por la red y por el propio flujo
- Dónde:
  - page.jsx:621: `items_movil.select('*')` devuelve `cantidad_asignada` y la `cantidad_retornada` de rondas anteriores.
  - page.jsx:638-641: lo mismo queda guardado en IndexedDB.
  - page.jsx:785: si quien cuenta no escribe nada, se guarda `cantidad_asignada` como devuelta.
- Qué hace quien cuenta:
  - Puede ver la cantidad del libro en la pestaña Network o en IndexedDB (en el teléfono necesita depuración remota).
  - Más fácil todavía: deja la cantidad vacía y pulsa "Bueno". El sistema registra exactamente la cantidad del libro, y en `conteos_inventario` queda `cantidad_contada` nulo.
- Qué tan realista es: lo de page.jsx:785 no exige ninguna habilidad. Lo de la red exige herramientas de desarrollador.
- Qué lo cierra: pedir la columnas explícitas sin `cantidad_asignada` y obligar a escribir `cantidad_contada` en ok, obsoleto y sin uso. Ojo: mientras `anon` pueda hacer select sobre `items_movil`, quien quiera saltarse el ciego lo puede consultar directamente. Un ciego real depende del mismo cambio que A1.

### M2. La copia del teléfono se abre sin sesión y no se borra al cerrar sesión
- Dónde:
  - page.jsx:591-607 y 610: sin señal, abre `abrirDesdeCopia` sin llamar a `obtenerSesion`.
  - lib/auth.js:106-111: `cerrarSesionLocal` solo limpia localStorage y sessionStorage.
  - Sidebar.jsx:152 y page.jsx:669-672: los cierres de sesión no tocan IndexedDB.
  - page.jsx:141-188: la sincronización envía la cola sin comprobar que haya sesión.
- Qué se guarda en `freisdom_conteo`: la fila completa del móvil, todos los ítems con campos NIIF (valor_residual, valor_venta_baja, motivo_baja...), empresa_id, el nombre del usuario y las fotos pendientes.
- Qué hace el atacante: en un teléfono compartido, después de que el técnico cierra sesión, pone el modo avión y abre `/moviles/<id>/inventario`. Ve el inventario y puede marcar ítems. Esas marcas se envían al volver la señal con `contado_por` igual al nombre del técnico anterior.
- Qué tan realista es: necesita acceso físico a un teléfono compartido.
- Qué lo cierra: llamar a `indexedDB.deleteDatabase('freisdom_conteo')` al cerrar sesión (avisando si hay pendientes) y guardar en la copia el id del usuario, exigiendo que coincida antes de abrirla o de enviar la cola.

### M3. Se pueden falsear la empresa y la identidad, y meter conteos en el acta de otra empresa
- Dónde:
  - page.jsx:775, 812, 854 y conteoOffline.js:185: `contado_por` y `revisado_por` son texto que pone el cliente.
  - sql/63:59-66: el trigger solo hereda la empresa cuando viene nula y no comprueba que `empresa_id` coincida con la del móvil ni que `item_id` pertenezca al móvil.
  - sql/63:79-82: el `with check` de `authenticated` no valida `movil_id`.
  - page.jsx:166-173 y 394-397: la lista de sobrantes y el cierre del acta filtran solo por `movil_id`.
- Qué hace el atacante: un admin de la empresa A inserta una fila con `empresa_id` de A y `movil_id` de B. Los usuarios de B la ven como sobrante y, al cerrar, la cuelgan de su acta.
- Qué tan realista es: con A1 abierto, cualquiera con la llave anónima ya puede hacerlo, así que este punto aporta poco por sí solo. Gana importancia cuando se cierre A1.
- Qué lo cierra: un trigger que siempre fije `empresa_id := moviles.empresa_id` y rechace un `item_id` que no sea del móvil.

## BAJA / HIGIENE

- **B1. El upsert es idempotente y con él no se pisan conteos ajenos.** `ignoreDuplicates` equivale a ON CONFLICT DO NOTHING (lib/conteoOffline.js:188-190) y los UUID v4 son aleatorios, también en el respaldo con getRandomValues. Pisar un conteo solo es posible con un PATCH directo, que es A1. Caso borde: si el id ya existe, el cliente cree que lo envió y lo saca de la cola, así que ese conteo se pierde sin aviso. Exige conocer un UUID ajeno.
- **B2. El cierre del acta engancha conteos de otros técnicos.** page.jsx:394-397 cuelga del acta todos los conteos abiertos del móvil, aunque sean de técnicos que siguen contando. Además el error no se revisa: supabase-js no lanza excepciones, así que el try/catch no sirve.
- **B3. Sin auditoría.** `conteos_inventario` no está en la lista de sql/37_auditoria_automatica.sql:193-216, así que las ediciones y borrados de A1 no dejan rastro.
- **B4. search_path sin fijar.** `conteos_inventario_hereda_empresa` (sql/63:59-66) no fija `search_path`. No es security definer, así que es higiene.
- **Lo que pasa:** sql/63 no crea ninguna función SECURITY DEFINER. No hay `dangerouslySetInnerHTML`. El `?redirect=` de page.jsx:660 usa el pathname propio.
