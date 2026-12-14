# Asistente de IA en el CRM (14 dic 2026)

**Pedido del fundador:** IA en el CRM; eligió «Asistente por negocio». Regla: no contacta a nadie.

## Qué hace
En la ficha de cada negocio hay un recuadro «Asistente (IA)» con el botón **Sugerir siguiente paso**. Responde en 4 líneas: dónde va, siguiente paso (según el proceso de la etapa), qué falta anotar y un riesgo. **Solo sugiere**: no envía correos, WhatsApp ni mensajes, y no cambia nada en el CRM.

## Archivos
| Archivo | Qué es |
|---|---|
| `app/api/asistente/route.js` | Ruta del servidor. Verifica la sesión, lee el negocio con el RLS de quien pregunta (un vendedor solo ve sus negocios) y llama a Claude |
| `lib/asistente.js` | Qué datos salen hacia la IA e instrucciones del asistente |
| `app/components/AsistenteNegocio.jsx` | El recuadro y el botón en la ficha (`ModalNegocio.jsx`) |

## Qué datos salen (Ley 1581: lo mínimo)
- **Sí:** etapa, días en etapa, plazo, fuente, tipo de referidor (contador o revisor), módulos, número de activos, control actual, valores, notas y actividades (texto), y el proceso de etapas.
- **No:** nombre de la empresa, persona, cargo, correo, teléfono, vendedor, nombre del referidor.
- En las notas se tapan correos, teléfonos y números largos (NIT, cédulas). **Límite:** un nombre propio escrito a mano en una nota sí sale. Recomendación: no escribir nombres de personas en las notas.
- Proveedor: Anthropic (Claude), fuera de Colombia. Hay que mencionarlo en la política de datos (`legal/politica-datos.md`) como encargado; por verificar con el abogado.

## Modelo y costo
`claude-opus-5-5` con esfuerzo bajo y respuesta corta (máximo 120 palabras). Con fallback automático del servidor si el modelo se niega a responder. Costo por consulta: centavos de dólar (por verificar con el uso real). Se cobra solo cuando alguien aprieta el botón.

## Para activarlo (lo hace el fundador)
1. Crear una llave de API en la consola de Anthropic (console.anthropic.com → API Keys). Ponerle un límite de gasto mensual.
2. Vercel → proyecto `freisdom-ventas` → Settings → Environment Variables → `ANTHROPIC_API_KEY`, marcada como sensible, en Preview y Production. **No pegar la llave en el chat.**
3. Volver a desplegar. Sin la llave, el botón responde «El asistente no está activado».

## Cómo se probó
- `eslint` y `npm run build` pasan; aparece la ruta `/api/asistente`.
- Prueba del filtro: nombre de empresa, persona, correo y teléfonos no salen en el JSON; en las notas se cambian por «[correo]» y «[número]».
- No se probó contra la API real: no hay llave configurada.

## Revisión de seguridad (14 dic 2026)
No hubo hallazgos graves. Un vendedor no puede ver negocios ajenos y la llave nunca llega al navegador.

**Corregido:**
- **Texto libre apagado por defecto.** Las notas, las actividades y las respuestas salen como «[texto oculto]».
  - Para mandarlas, el fundador pone `ASISTENTE_TEXTO_LIBRE=si` en Vercel.
  - Hazlo solo después de anotar a Anthropic como encargado en la política de datos.
- **Más datos tapados:** ahora también se tapan los números desde 7 dígitos y los correos escritos a mano («arroba … punto com»).
- **Delimitación:** los datos van en una etiqueta delimitada `<datos_del_negocio>`, y las instrucciones dicen que se ignore cualquier orden que venga en una nota.
- **Sesión primero:** el asistente comprueba la sesión antes de decir si está activado. Así no revela la configuración a quien no ha iniciado sesión.
- **Respuesta más corta:** `max_tokens` bajó de 2000 a 1200.

**Queda pendiente:**
- **Tope de gasto** en la consola de Anthropic. Es obligatorio antes de activar.
- **Límite diario por vendedor**, si hace falta: una tabla `ventas.uso_asistente` con un máximo de 30 consultas al día. Necesita un SQL nuevo.
- **`npm audit`** antes de pasar a producción.
