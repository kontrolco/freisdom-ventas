import { readFile } from 'node:fs/promises'
import path from 'node:path'
import { createClient } from '@supabase/supabase-js'

// El cuadro de control del plan (founder/cuadro-de-control.html) trae precios
// de negociación, números y decisiones: solo lo ve el super. La sesión vive en
// el navegador, así que la pantalla manda su token y aquí se comprueba contra
// Supabase (con el RLS de quien pide) antes de entregar nada.
export const dynamic = 'force-dynamic'

const ARCHIVO = path.join(process.cwd(), 'founder', 'cuadro-de-control.html')
const NO = (estado, texto) => new Response(texto, { status: estado, headers: { 'cache-control': 'no-store' } })

export async function GET(request) {
  const auth = request.headers.get('authorization') || ''
  const token = auth.startsWith('Bearer ') ? auth.slice(7) : ''
  if (!token) return NO(401, 'Sin sesión')

  const supabase = createClient(
    process.env.NEXT_PUBLIC_SUPABASE_URL,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
    { db: { schema: 'ventas' }, global: { headers: { Authorization: `Bearer ${token}` } }, auth: { persistSession: false } }
  )
  const { data: { user } = {} } = await supabase.auth.getUser(token)
  if (!user) return NO(401, 'Sesión inválida')

  const { data: perfil } = await supabase
    .from('perfiles').select('rol').eq('id', user.id).eq('activo', true).maybeSingle()
  if (perfil?.rol !== 'super') return NO(403, 'Solo el administrador ve el plan')

  try {
    const html = await readFile(ARCHIVO, 'utf8')
    return new Response(html, {
      headers: { 'content-type': 'text/html; charset=utf-8', 'cache-control': 'private, no-store', 'x-robots-tag': 'noindex' },
    })
  } catch {
    return NO(404, 'No encuentro founder/cuadro-de-control.html')
  }
}
