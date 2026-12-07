import { readFile } from 'node:fs/promises'
import path from 'node:path'

// El cuadro de control del plan (founder/cuadro-de-control.html) se sirve tal
// cual, leído del disco en cada visita: lo que se actualiza en founder/ es lo
// que se ve aquí, sin copias que sincronizar.
export const dynamic = 'force-dynamic'

const ARCHIVO = path.join(process.cwd(), 'founder', 'cuadro-de-control.html')

export async function GET() {
  try {
    const html = await readFile(ARCHIVO, 'utf8')
    return new Response(html, {
      headers: {
        'content-type': 'text/html; charset=utf-8',
        'cache-control': 'no-store',
        'x-robots-tag': 'noindex',
      },
    })
  } catch {
    return new Response('No encuentro founder/cuadro-de-control.html', { status: 404 })
  }
}
