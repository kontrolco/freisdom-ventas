# Prospectos en el CRM, sin contactar (14 dic 2026)

**Pedido del fundador:** «coloca data pero igual no contactes». Ni correos ni mensajes a nadie, tampoco a quienes ya están en el CRM.

## Qué se hizo
| Pieza | Dónde | Qué hace |
|---|---|---|
| Tabla nueva | `sql/11_prospectos.sql` (este repositorio) | `ventas.prospectos`: empresas candidatas con NIT, actividad, ventas, activos, utilidad y señales. Estado por defecto «No contactar». Solo el administrador la ve y la edita; nadie la puede borrar (se marca «Descartada») |
| Datos | `comercial/crm-prospectos.sql`, en el repositorio **privado** `kontrolco/freisdom` (rama `copia/bucle-producto`) | Las 40 constructoras de `comercial/lista-corta.md` (Supersociedades vía Croma, año 2025). No van aquí porque este repositorio es público |
| Pantalla | `app/prospectos/page.jsx`, menú «Prospectos» (solo administrador) | Lista con filtro por estado. Pasar a «Lista para el canal» pide confirmación. No tiene botón de llamar, escribir ni enviar |

## Por qué una tabla aparte y no en el embudo
El embudo (`sql/10`) empieza en «Contacto recibido», que supone que ya hubo contacto y arranca un plazo de 2 días para llamar. Meter estas empresas ahí inflaría los números y empujaría a llamarlas.

## Qué no hace
- No envía nada: el CRM no tiene correo, WhatsApp ni mensajes automáticos (revisado en `app/`, `lib/` y `sql/`; solo existen los tipos de actividad para anotar a mano).
- No toca los contactos ni los referidores que ya están.
- No se corrió nada en Supabase. Lo corre el fundador.

## Cómo se probó (base local, nada remoto)
Postgres 16 local con la copia del CRM (`crm_v2`):
- `11_prospectos.sql` corrido dos veces: sin error.
- Datos cargados dos veces: quedan 40, todas «No contactar».
- Administrador ve 40 y puede cambiar el estado; vendedor y jefe ven 0 y no pueden cambiar nada; borrar: permiso denegado; anónimo: permiso denegado.
- `eslint` y `npm run build` pasan; aparece la ruta `/prospectos`.

## Para cargarlo (lo hace el fundador)
1. Supabase → SQL Editor: correr `sql/10_plan_cuadre15.sql` si no se ha corrido.
2. Correr `sql/11_prospectos.sql`.
3. Correr `comercial/crm-prospectos.sql` (del repositorio privado).
4. Entrar al CRM como administrador → «Prospectos».

## Auditoría (agente auditor, 14 dic)
Sin hallazgos graves. Se corrigió lo bajo: la verificación de `sql/11` ahora exige exactamente 3 políticas, ninguna de borrado y sin permisos de borrado (si se vuelve a correr 02, hay que correr 11 otra vez); el archivo de datos actualiza las cifras al correrlo de nuevo sin pisar el estado ni las notas. Probado otra vez en base local: 40 filas, el estado cambiado a mano se respeta.
