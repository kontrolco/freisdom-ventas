# Vuelta 2 · Seguridad · intento 1 (commit dd03a9c, freisdom-copia)

**Veredicto: PASA.** No hay nada nuevo explotable. sql/70 no abre lectura ni escritura entre empresas y no reabre nada de sql/64–69. Hay dos cosas de higiene, y ninguna viene de este commit.

## Cómo se probó
Base propia `seg_v2` (copia de `verif_v0c`, con sql/64–69) en el clúster local 55433, más sql/70 corrido dos veces (es repetible). No se tocó Supabase ni producción. Script y salida: `/tmp/claude-0/s/170401449461/scratchpad/seg4/ataques.sql` y `ataques.out`.

| # | Ataque | Resultado |
|---|---|---|
| A1 | anon: SELECT/INSERT/UPDATE/DELETE directo en `cuentas_items_movil` | permission denied (las 4) |
| A2 | anon sin token: `cuadre_libro_por_cuenta` / `cuentas_items_guardar` de A | «No tienes permiso» |
| A3 | anon llama `_actor_admin_de` | permission denied |
| A4 | admin de B con token válido, `p_empresa_id` = A | «No tienes permiso» (lee y escribe) |
| A5 | admin de B, su empresa, `item_id` de A (ligar cuenta a ítem ajeno) | «no existe en esta empresa», no guarda nada |
| A6 | supervisor de A, usuario de A, token de admin vencido | «No tienes permiso» |
| A7 | admin de A legítimo | guarda y cuadra bien |
| A8 | cuenta `=1+1`, uuid con `');--`, `p_cambios` que no es arreglo, empresa null | rechazados; sin SQL dinámico |
| A10 | dueño B (authenticated): SELECT ve solo filas de B; INSERT directo; cuadre de A | RLS filtra; insert denegado; sin permiso |
| A11 | authenticated sin empresa con correo del super en `user_metadata` + token B pidiendo A | sin permiso |
| A12 | las 3 funciones definer | `search_path=public, pg_temp`; los ayudantes sin EXECUTE para anon/authenticated |
| Regresión | batería de la vuelta 0 (`seg3/ataques3.sql`) con y sin sql/70 | idéntica (solo cambian uuids aleatorios) |

Revisado en el código:
- `sql/70_cuenta_contable_cuadre.sql:78` quita también los permisos que Supabase da por defecto. La línea 92 deja leer la tabla solo al dueño. Las líneas 111-112 y 171-172 exigen que el ítem sea de la empresa tanto por `items_movil.empresa_id` como por `moviles.empresa_id`.
- `lib/auth.js:290-307`: las dos llamadas mandan el token guardado y no confían en el rol del cliente.

## CSV/fórmulas, tamaño y parseo (`app/moviles/importar/contable/page.jsx`)
- **Fórmulas en el cuadre descargado (líneas 332-347): no hay riesgo.** Las celdas del cuadre tienen la cuenta (solo dígitos, revisada en el cliente y en la base), números y textos que arma la app. `aoa_to_sheet` guarda los textos como texto, no como fórmula. `NOMBRE_CUENTA`, el único texto libre que se sube, no se vuelve a exportar. La plantilla de saldos (línea 288) solo lleva cuentas que vienen de la base.
- No hay `dangerouslySetInnerHTML`. Los errores que repiten texto del archivo se muestran con React, que escapa el HTML.

## Higiene (no expone datos de clientes; no viene de este commit)
1. **Baja · `package.json:24`, `xlsx` ^0.18.5 (instalada 0.18.5).** Tiene CVE-2023-30533 (prototype pollution al leer un archivo hecho a propósito) y CVE-2024-22363 (ReDoS). Para explotarlas, alguien tiene que lograr que un admin suba ese archivo en su propio navegador, y el daño se queda en esa pestaña. La librería ya se usaba antes. **Arreglo:** pasar a SheetJS 0.20.3 desde `https://cdn.sheetjs.com/xlsx-0.20.3/xlsx-0.20.3.tgz`.
2. **Higiene · `page.jsx:80,105-114`: no hay límite de tamaño ni de filas al leer el archivo.** Un archivo enorme solo congela la pestaña de quien lo sube. La base ya pone tope de 5.000 ítems (`sql/70:145`). **Arreglo:** rechazar `file.size > 5 MB` antes de `readAsArrayBuffer`.

## Ya fechado en `docs/plan-auth.md` (no se cuenta contra esta vuelta)
- **Pendiente 1:** anon lee y escribe `items_movil` y `moviles`. Comprobado en A9: anon cambia `empresa_id`/`movil_id` de un ítem de A y lo pasa a B. Después, el admin de B le puede poner cuenta (la fila queda con empresa B y ya no entra en el cuadre de A). Esto sale del hueco de sql/47, no de sql/70. El cuadre de cada empresa sigue sin mezclar cuentas de otras, porque filtra `c.empresa_id = p_empresa_id` (`sql/70:228`). Los `update` directos de `page.jsx:252,263` siguen el mismo patrón ya fechado.
- **Pendientes 8 y 10:** sin cambios. sql/70 trae su propio aviso: si alguien hace un GRANT a mano sobre la tabla, hay que volver a correr el archivo (`sql/70:27`).

Base `seg_v2` dejada en el clúster (no se apagó).
