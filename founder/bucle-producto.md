# Bucle de producto de freisdom.com

Desde el 14 dic 2026. Código: repositorio privado `kontrolco/freisdom`, carpeta `freisdom-copia`. Diagnóstico de partida: `founder/paso-0/codigo-freisdom.md`.

**Regla del fundador (14 dic):** un módulo a la vez. No se abre la vuelta siguiente hasta cerrar la anterior.

## Regla de simplicidad (fundador, 15 dic 2026)
«Que sea simple, como Croma: no es un sistema complejo de manejar». Toda vuelta cumple esto:
- **Una cosa por pantalla:** máximo 3 pasos visibles (Contar → Revisar → Informe).
- **Botones grandes y pocos.** Quien cuenta no ve menús ni pestañas extra.
- **Textos cortos y sin jerga técnica.**
- **En celular, tarjetas y no tablas.** Los números importantes van arriba y el detalle va plegado.
- **El verificador revisa esta regla.** Si una pantalla necesita instrucciones para usarse, falla.

## Cómo es una vuelta
1. **Construir** (`constructor-producto`): una sola brecha, en la rama `copia/bucle-producto` del repositorio del producto (copia aparte, pedida por el fundador). Nunca en `main`.
2. **Verificar** (`verificador-producto`): contra la «prueba de listo» de `plan-producto.md`.
3. **Revisar contable** (`revisor-contable`): contra C1–C14.
4. **Revisar seguridad** (`auditor` y `seguridad`): RLS por empresa, permisos, datos.
5. Si algo FALLA, vuelve al paso 1 con el informe. Máximo 3 intentos por vuelta; si no pasa, se le avisa al fundador.
6. **El fundador mira** el enlace de prueba y aprueba. Solo él decide pasar a `main` y a freisdom.com.

## Vueltas
| # | Brecha | Prueba de «listo» (resumen) | Estado |
|---|---|---|---|
| 1 | Conteo ciego y sin señal en el inventario de muebles (`app/moviles/[id]/inventario`) | Nunca muestra la cantidad del libro; modo avión, 50 conteos, cerrar y abrir, reconectar: llegan 50 sin duplicados; estados C4; «no está en el libro» | En construcción (local, sin subir) |
| 2 | Cuadre libro-balance por cuenta (`app/moviles/importar/contable`) | Diferencia sembrada de 150.000 aparece aparte, por cuenta; archivo con 5 errores muestra los 5 | Pendiente |
| 3 | Informe de 6 puntos con C1–C8 (`app/moviles/informe`) | El informe de ejemplo (`plantillas/informe-ejemplo.xlsx`) sale igual desde la app | Pendiente |
| 4 | Cerrar ubicación (C8), reconteo por otra pareja, movimientos posteriores al corte (C1) | Ver Función 2 de `plan-producto.md` | Pendiente |

## Registro
| Fecha | Vuelta | Intento | Resultado |
|---|---|---|---|
| 14 dic 2026 | 1 | 1 | 5f1e8d0 · FALLA en los 3 (sin señal, ciego, anon, C4, trazabilidad) |
| 15 dic 2026 | 1 | 2 | f315f8e + 3a8430c · contable y seguridad PASAN con arreglos; verificador FALLA (Kardex) |
| 15 dic 2026 | 1 | 3 | 1b07d0d · seguridad PASA, contable PASA; verificador FALLA: /moviles/faltantes, /moviles/informe y /activos-fijos muestran o reciben la cantidad del libro por URL directa (no revisan el rol). **Bucle detenido: decide el fundador.** |
