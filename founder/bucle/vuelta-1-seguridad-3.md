# Vuelta 1, intento 3: revisión de seguridad

Revisado: repo /home/user/freisdom, rama copia/bucle-producto, commit 1b07d0d. Rutas relativas a freisdom-copia/.
Solo lectura. No se hizo ninguna petición contra producción.

## Veredicto: PASA

## N1–N5
| Id | Estado | Evidencia |
|---|---|---|
| N1 conteo con fecha futura | Cerrado en lo que tocaba a esta vuelta | sql/66:70 `least(coalesce(contado_en, now()), now())`. sql/66:67 `recibido_en := clock_timestamp()`. sql/66:178 ordena por `recibido_en desc`. Que `anon` inserte un conteo que llega último y manda sigue siendo la deuda de producto: antes ya podía hacer PATCH a items_movil. |
| N2 ligar_conteos_acta | Cerrado | sql/66:34 revoca de public, anon y authenticated. sql/66:276-277 lo verifica. Ojo: si alguien vuelve a correr sql/64 después, el grant vuelve. Hay que correr sql/66 al final. |
| N3 lista negra | Cerrado | sql/66:226-233 deja pasar solo 13 claves. empresa_id y los totales los pone el servidor (234-240). No pasan id, estado_revision, supervisor_id, revisado_*, firma_supervisor_url ni firmado_supervisor_por. El SQL dinámico sigue usando %I, nombres sacados de pg_attribute y valores por $1. |
| N4 detalle con el libro | Cerrado en la app | app/inventarios/page.jsx:36-43 y hoja-vida/[itemId]/page.jsx:15 usan columnas explícitas, sin faltantes_parciales_detalle, para el rol usuario. `leerColumnas` nunca cae a `*`. Por API sigue abierto: es deuda de producto. |
| N5 cierres de sesión y cola | Cerrado, con un resto de higiene | Los 10 cierres de sesión llaman a cerrarSesionLocal(). inventario/page.jsx:694 y 750 usan leerCola(id, uid). Queda inventario/page.jsx:154: `leerCola(id)` sin uid alimenta `colaLocal`, y la línea 1101 muestra los sobrantes pendientes de cualquier usuario. Solo pasa si el teléfono es compartido y no se cerró sesión. Se cierra pasando el uid. La línea 381 (sin uid) bloquea el cierre del acta, así que falla del lado seguro. |

## sql/66: lo nuevo
- Las tres funciones son SECURITY DEFINER con `set search_path = public, pg_temp`: el trigger (no se puede llamar por RPC), nueva_ronda_conteo y cerrar_acta_inventario. Los grants son `revoke all from public` y `execute` a anon y authenticated, igual que en sql/64-65. No aparece ningún definer nuevo.
- La columna nueva `moviles.ronda_inicio` la puede escribir anon, porque tiene `for all` sobre moviles. Moverla al futuro deja ítems sin revisar. Es la misma clase de daño que anon ya puede hacer sobre items_movil, así que no amplía nada.
- `ronda` la sigue aceptando del cliente (sql/66:72). Un conteo de anon con otra ronda puede marcar un ítem como de otra ronda (sql/66:167-170). Tampoco amplía nada, por la misma razón.
- El patrón que falla abierto (`auth.uid() is not null and ...`) sigue en sql/66:114 y 152. Es higiene, y hay que invertirlo al migrar a Auth.

## Deuda de producto
No empeora. No hay grants nuevos a anon fuera de los que ya existían. No se toca el bucket inventario-fotos ni sus políticas. No hay secretos en el diff. package.json no cambia.
