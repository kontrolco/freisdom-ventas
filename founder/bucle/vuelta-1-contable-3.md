# Vuelta 1 · Revisión contable (intento 3)
Fecha: 15 dic 2026 · Prepara: revisor contable · Firma: el fundador (contador público) · Contra: `contador-modulo.md` (P1–P14) y el informe anterior `vuelta-1-contable-2.md` (condiciones C1–C3).

**Código revisado** (`/home/user/freisdom/freisdom-copia`, rama `copia/bucle-producto`, commit `1b07d0d` según el encargo. **Por verificar:** se leyeron los archivos del disco; no se pudo correr git para confirmar el commit ni ver el diff):
- `sql/66_conteo_ronda_y_cierre.sql` (`sql66`), con `sql/65` como base
- `lib/conteoOffline.js` (`cola`)
- `app/moviles/[id]/inventario/page.jsx` (`page`)
- `app/kardex/[id]/page.jsx`, `app/moviles/[id]/rfid/page.jsx` (`rfid`), `app/moviles/[id]/hoja-vida/[itemId]/page.jsx`, `app/inventarios/page.jsx`

## Veredicto: PASA

Las tres condiciones del intento 2 quedaron cumplidas. Lo que ya pasaba (ciego, C4, conteo no editable, cierre en una transacción, faltante parcial) sigue igual o mejor. Queda una observación nueva (O7, RFID del rol `usuario`) que conviene corregir en la vuelta 2; no bloquea porque el efecto es un faltante de más que va al supervisor, sin valorar ni dar de baja.

## Condiciones del intento 2

| # | Condición | Resultado | Evidencia | Queda |
|---|---|---|---|---|
| C1 | `ligar_conteos_acta` expuesta a `anon` | **CUMPLIDA** | `sql66`:34 `revoke execute … from public, anon, authenticated`; verificación en `sql66`:276–277 (debe dar false, false). Ningún archivo fuera de `sql/` la llama | Si alguien vuelve a correr `sql/64` después de `sql/66`, el `grant` de `sql64`:261 la reabre. Correr en orden 63→66 y repetir la verificación |
| C2 | Conteo de una ronda descartada marcaba el ítem en la ronda nueva | **CUMPLIDA (en dos capas)** | Teléfono: no aplica `cambios_item` si `r.ronda` no es la vigente y avisa cuántos (`cola`:269–276, 339–341; `page`:172); `aplicarCola` igual (`cola`:223–228). Servidor: `de_otra_ronda` deja el ítem **sin revisar** si no tiene conteo de la ronda vigente y su marca es anterior a `ronda_inicio`, o si llegó después del reinicio un conteo de otra ronda (`sql66`:163–190) | `ronda_inicio` es nulo en móviles cuya ronda se abrió antes de `sql66`: el chequeo del servidor no actúa hasta el primer reinicio. Condición previa: correr `sql66` y reiniciar la ronda de cada móvil del piloto antes de contar |
| C3 | Falla de `nueva_ronda_conteo` silenciosa | **CUMPLIDA** | La ronda se abre primero; si falla, se detiene con «No se borró nada» (`page`:510–516). Si la limpieza de ítems falla después, se avisa (`page`:539, 560) y las marcas viejas quedan sin revisar por `revisado_en < ronda_inicio` (`sql66`:166) | — |

## Lo que ya pasaba: sin retroceso

- **Ciego (V2/V3):** sin cantidad no se guarda; 0 exige «Faltante» (`page`:884–888). El rol `usuario` ya no ve cantidades del libro en kárdex (columnas explícitas y «—» en unidades y valores), RFID, hoja de vida ni en actas (`inventarios`:36–43, 106–114 excluye `faltantes_parciales_detalle`): esto cierra O5 del intento 2.
- **C4 (V5):** «ok» sigue exigiendo `condicion_c4 is null`; obsoleto y sin uso aparte con su línea «sin valorar» (`sql66`:199–221). Reinicio limpia `condicion_c4` (`page`:529).
- **Conteo no editable (V9):** `sql66` no toca permisos de `conteos_inventario`; el trigger sigue forzando empresa, `inventario_id` nulo y quién contó desde la base (`sql66`:54–92).
- **Cuándo (V8):** mejora. `contado_en` ya no puede ir al futuro (`sql66`:70) y `recibido_en` usa `clock_timestamp()` (`sql66`:67).
- **Cierre (V10) y parcial:** misma transacción y misma regla de faltante parcial «sin valorar»; el alcance se liga por ronda (`sql66`:255–260). Nuevo: lista blanca de claves del teléfono (`sql66`:226–233); el teléfono ya no puede escribir campos de la revisión del supervisor. Mejora de soporte.
- **Sin valoración, baja ni fecha de corte en esta vuelta:** correcto (P2, P9, P1 quedan para sus vueltas). No se mezcla depreciación fiscal con contable.

## Observaciones (no bloquean)

- **O7 (nueva). RFID del rol `usuario` produce un faltante parcial falso.** `rfid`:84 ya no pone `cantidad_retornada` para el ciego (bien: una lectura no es un conteo), pero sí pone `estado_item = 'retornado'`. Tras un reinicio `cantidad_retornada = 0` (`page`:528), así que al cerrar el ítem queda revisado con `contado = 0 < libro` y entra como **faltante parcial** por el total del libro (`sql66`:185–194), sin conteo que lo soporte. Va al supervisor y no se valora, pero es una diferencia sin soporte en el acta. Corrección sugerida: que la entrada RFID del ciego no marque `retornado` (o no cuente como revisado sin conteo de la ronda). **Por verificar** si esta línea es de este commit o anterior (no se pudo ver el diff).
- **O8. «Último conteo» ahora es el último en llegar** (`sql66`:178, `recibido_en desc`). Evita que la hora del teléfono mande, pero un teléfono sin señal que contó antes y sincroniza después pisa un reconteo posterior. Coherente con V11 aceptado para la vuelta 4 (reconteo por otra pareja: vale el segundo, el primero queda).
- **O9. Camino sin IndexedDB** (`page`:908–918): marca directo con `revisado_en` = hora del teléfono y sin fila de conteo. Si el reloj del teléfono va atrasado respecto al servidor, una marca hecha justo tras el reinicio queda «sin revisar» (`sql66`:166). Es conservador (no infla «ok»); sigue la condición previa de usar navegador con IndexedDB.
- **O1, O2, O3, O4 del intento 2 siguen abiertas** (marca rápida del admin sin conteo; ciego solo en la app para `anon`; doble conteo dañado/obsoleto + faltante; sobrante parcial como «ok»). La entrada RFID del admin (`rfid`:84) es otro caso de O1: pone `cantidad_retornada = cantidad_asignada` y entra como «ok» sin conteo.
- **Fuera de la vuelta (ya anotado):** `hoja-vida`:126–134 calcula depreciación lineal en la app y `hoja-vida`:186–190 da de baja (`dado_de_baja`) sin aprobación, causa ni acta. Contradice «no calcular depreciación» y P9; va con el flujo de baja después del piloto 1.

## Por verificar
- Que los archivos leídos sean los de `1b07d0d` (no se pudo correr git) y si `rfid`:84 cambió en este commit (O7).
- Que `sql/63`–`66` estén corridos en orden en la base del piloto, que la verificación de `sql66` dé false/false y que cada móvil del piloto tenga `ronda_inicio` (reinicio después de `sql66`).
- Si `service_role` conserva EXECUTE sobre `ligar_conteos_acta` por privilegios por defecto de Supabase (no es la app, pero conviene saberlo).
- Política RLS de `items_movil` para `anon` (O2).
- Ley 527 de 1999, arts. 8–9, sobre la identidad no autenticada del subusuario (V7). NIIF para pymes, Secciones 13, 17 y 27, sin número de párrafo.

*Revisión preparada para la firma del contador público. No es asesoría tributaria ni dictamen.*
