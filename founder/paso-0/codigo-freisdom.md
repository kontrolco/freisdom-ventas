# Paso 0 · Lo que ya hace el código de freisdom.com (14 dic 2026)

**Fuente:** repositorio privado `kontrolco/freisdom`, carpeta `freisdom-copia`. Último commit `9218df3` del 13 ago 2026. **Ojo:** el despliegue de producción en Vercel es del 20 sep 2026, así que el repositorio **puede estar atrasado** frente a lo que corre en freisdom.com (por confirmar con el fundador). Solo se leyó; no se cambió nada.

Tamaño: unas 60 pantallas, 237 archivos, 59 archivos SQL numerados del 01 al 62 (faltan 52 a 55). Next.js 16 + Supabase. Lee Excel (`xlsx`), hace PDF (`jspdf`), lee QR (`jsqr`) y tiene OCR (`tesseract.js`).

## Contra las 3 funciones del piloto (`plan-producto.md`)
| Función | Qué ya existe | Qué falta |
|---|---|---|
| 1. Importador y cuadre libro-balance | `moviles/importar` (452 líneas), `moviles/importar/contable` (290), `importar/lotes` (257) con RLS por lote (`38_rls_lotes_importacion.sql`); NIIF en `26_moviles_niif.sql` y `27_arreglos_niif.sql` | No se encontró el **cuadre por cuenta contra el balance de prueba**. Validaciones por revisar contra la prueba de 5 errores sembrados |
| 2. Conteo ciego desde el celular, sin señal | `moviles/[id]/inventario` (1.330 líneas): el técnico marca cada ítem OK / Dañado / Faltante y sale un acta; QR y RFID (`31_rfid.sql`); fotos (`28_inventario_fotos.sql`) | **No es ciego**: la pantalla muestra el ítem esperado. **No funciona sin señal**: la cola sin conexión (IndexedDB `freisdom_offline`) solo existe en `/mobile` (equipos), no en el inventario de muebles |
| 3. Conciliación e informe de 6 puntos | `moviles/informe` (368), `moviles/faltantes` (269), acta en PDF (`moviles/[id]/acta`), auditoría automática (`37_auditoria_automatica.sql`) | Ver si el informe trae los 6 puntos de la garantía y los ajustes NIIF y fiscales del contador (C1–C8) |

## Lo que cambia
- **«El módulo no existe como código» (junta 3) es falso en parte.** Hay unas 8.000 líneas del módulo de muebles e inventario. Lo que falta son tres piezas concretas: cuadre contra balance, conteo ciego y trabajo sin señal en el inventario.
- El trabajo pasa de «construir el módulo» a «cerrar 3 brechas y probarlo».
- Lo siguiente: abrir cada pantalla en una copia de prueba con datos de prueba y llenar la lista §a.1 de `plan-producto.md`.
