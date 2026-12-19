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

## Vueltas (orden nuevo, 15 dic 2026, tras revisar módulo por módulo: `paso-0/modulos-freisdom.md`)
Regla: no rehacer lo que ya existe (firma, consecutivo, huella del acta, bandeja del supervisor, QR/RFID, fotos, auditoría, validaciones del importador).

| # | Módulo / brecha | Prueba de «listo» (resumen) | Estado |
|---|---|---|---|
| 0 | Seguridad de ingreso: hoy `/legalizaciones` deja entrar como cualquier usuario sin contraseña, y las pantallas no revisan el rol | Nadie entra sin contraseña; quien cuenta no abre por dirección las pantallas de supervisor (faltantes, informe, activos fijos) | **Cerrada** (intento 3, 38e7108). Pendientes fechados en `freisdom-copia/docs/plan-auth.md` |
| 1 | Conteo ciego y sin señal (`app/moviles/[id]/inventario`) | Ver informes `bucle/vuelta-1-*` | **Cerrada** con la vuelta 0 (la guardia de rol cerró lo que faltaba; conteo sin señal 51/51 reverificado) |
| 2 | Importador con cuadre libro-balance por cuenta (`app/moviles/importar/contable`) | Diferencia sembrada de 150.000 aparece aparte, por cuenta; archivo con 5 errores muestra los 5 | En construcción |
| 3 | Conciliación sobre la lista de faltantes (valor neto, no costo × cantidad total) | Ver Función 2 de `plan-producto.md` | Pendiente |
| 4 | Informe de 6 puntos (`app/moviles/informe`) | El informe de ejemplo sale igual desde la app | Pendiente |
| 5 | Ubicación (C8) y movimientos después del corte (C1) | Ver `plan-producto.md` | Pendiente |
| 6 | Bodega de materiales (WMS): decidir si entra al piloto | Decisión del fundador | Pendiente |

## Registro
| Fecha | Vuelta | Intento | Resultado |
|---|---|---|---|
| 14 dic 2026 | 1 | 1 | 5f1e8d0 · FALLA en los 3 (sin señal, ciego, anon, C4, trazabilidad) |
| 15 dic 2026 | 1 | 2 | f315f8e + 3a8430c · contable y seguridad PASAN con arreglos; verificador FALLA (Kardex) |
| 15 dic 2026 | 1 | 3 | 1b07d0d · seguridad PASA, contable PASA; verificador FALLA: /moviles/faltantes, /moviles/informe y /activos-fijos muestran o reciben la cantidad del libro por URL directa (no revisan el rol). **Bucle detenido: decide el fundador.** |
| 15 dic 2026 | 0 | 1 | 78d4775 · verificador FALLA (7 pantallas viejas aceptan id sin token); seguridad FALLA (auditoría expone hashes, anon cambia claves) |
| 15 dic 2026 | 0 | 2 | 52823cf · ambos FALLAN: cuenta gratis se pone de dueño de otra empresa (empresas sin RLS); redirect abierto |
| 15 dic 2026 | 0 | 3 | 38e7108 · verificador PASA, seguridad PASA (R1, R2 bajos). **Vuelta 0 y vuelta 1 cerradas.** Antes de producción: correr sql/63→69 en orden, todos los sub-usuarios vuelven a entrar, revisar empresa_id huérfanos (consulta en vuelta-0-verificacion-3.md) |
| 15 dic 2026 | 2 | 1 | dd03a9c · seguridad PASA; contable PASA con condiciones (K1 fecha de corte obligatoria; K2 cuentas 1592/1597/1599 y saldos negativos + rótulo «cuadre a costo bruto»); verificador detenido por el fundador sin informe. **Pausa: se retoma el sábado 19 dic 2026** con el intento 2 (K1+K2) y las 3 revisiones |
| 19 dic 2026 | 2 | 2 | 179afd4 · K1 y K2 pasan en local con Excel y datos simulados. Compila. ESLint global falla. Pendientes pruebas de roles en Supabase y aprobación. Ver bucle/vuelta-2-verificacion-2.md. |
