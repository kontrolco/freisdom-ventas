import Anthropic from '@anthropic-ai/sdk'
import { createClient } from '@supabase/supabase-js'
import { resumenParaIA, INSTRUCCIONES } from '../../../lib/asistente'

// Asistente por negocio: resume dónde va y sugiere el siguiente paso.
// No envía nada a nadie. Lee el negocio con el token de quien pregunta, así
// que el RLS decide qué puede ver (un vendedor solo sus negocios).
export const dynamic = 'force-dynamic'

const RESPUESTA = (estado, cuerpo) => Response.json(cuerpo, { status: estado, headers: { 'cache-control': 'no-store' } })

export async function POST(request) {
  const auth = request.headers.get('authorization') || ''
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : ''
  if (!token) return RESPUESTA(401, { error: 'Sin sesión' })

  let negocioId
  try {
    ({ negocioId } = await request.json())
  } catch {
    return RESPUESTA(400, { error: 'Pedido inválido' })
  }
  if (typeof negocioId !== 'string' || !/^[0-9a-f-]{36}$/i.test(negocioId)) {
    return RESPUESTA(400, { error: 'Negocio inválido' })
  }

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    { db: { schema: 'ventas' }, global: { headers: { Authorization: `Bearer ${token}` } }, auth: { persistSession: false } }
  )
  const { data: { user } = {} } = await supabase.auth.getUser(token)
  if (!user) return RESPUESTA(401, { error: 'Sesión inválida' })
  if (!process.env.ANTHROPIC_API_KEY) {
    return RESPUESTA(503, { error: 'El asistente no está activado todavía.' })
  }

  const [{ data: negocio }, { data: actividades }, { data: avances }, { data: etapas }] = await Promise.all([
    supabase.from('v_negocios').select('*').eq('id', negocioId).maybeSingle(),
    supabase.from('actividades').select('tipo, fecha, nota').eq('contacto_id', negocioId).order('fecha', { ascending: false }).limit(15),
    supabase.from('avances').select('creado_en, efecto, respuesta_texto, etapa:etapas!avances_etapa_id_fkey(nombre)').eq('contacto_id', negocioId).order('creado_en', { ascending: false }).limit(10),
    supabase.from('etapas').select('orden, nombre, accion_obligatoria, pregunta').eq('activa', true).order('orden'),
  ])
  if (!negocio) return RESPUESTA(404, { error: 'No encuentro el negocio o no tienes acceso' })

  const datos = resumenParaIA({ negocio, actividades, avances, etapas }, { textoLibre: process.env.ASISTENTE_TEXTO_LIBRE === 'si' })

  const client = new Anthropic()
  try {
    const respuesta = await client.beta.messages.create({
      model: 'claude-opus-5-5',
      max_tokens: 1200,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      output_config: { effort: 'low' },
      system: INSTRUCCIONES,
      messages: [{ role: 'user', content: `<datos_del_negocio>\n${JSON.stringify(datos)}\n</datos_del_negocio>` }],
    })
    if (respuesta.stop_reason === 'refusal') {
      return RESPUESTA(422, { error: 'El asistente no pudo responder sobre este negocio.' })
    }
    const texto = respuesta.content.filter(b => b.type === 'text').map(b => b.text).join('\n').trim()
    return RESPUESTA(200, { sugerencia: texto || 'Sin respuesta.' })
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) return RESPUESTA(503, { error: 'La llave de IA no es válida.' })
    if (e instanceof Anthropic.RateLimitError) return RESPUESTA(429, { error: 'Demasiadas consultas. Intenta en un minuto.' })
    if (e instanceof Anthropic.APIError) return RESPUESTA(502, { error: 'El servicio de IA falló. Intenta de nuevo.' })
    return RESPUESTA(502, { error: 'No pude conectar con el servicio de IA.' })
  }
}
