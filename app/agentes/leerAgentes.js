import { readdir, readFile } from 'node:fs/promises'
import path from 'node:path'

// Los agentes no viven en la base: son archivos .md que Claude Code lee de
// .claude/agents al arrancar. El panel lee exactamente esos archivos, no una
// copia. Si mañana editas un agente, el panel lo refleja sin que nadie sincronice
// nada; y si el panel muestra algo que no existe, es que el archivo no está.
const CARPETA = path.join(process.cwd(), '.claude', 'agents')

// Un agente sin `tools:` hereda todas las herramientas de la sesión, incluidas
// las de escritura. El caso de "no declara nada" es el más permisivo, no el más
// inocente, y por eso se marca igual que uno que pide Write explícitamente.
const HERRAMIENTAS_QUE_ESCRIBEN = ['Edit', 'Write', 'NotebookEdit']

export async function leerAgentes() {
  let archivos
  try {
    archivos = (await readdir(CARPETA)).filter((n) => n.endsWith('.md'))
  } catch {
    return { agentes: [], carpeta: CARPETA, error: 'sin-carpeta' }
  }

  const agentes = await Promise.all(
    archivos.sort().map(async (archivo) => {
      const crudo = await readFile(path.join(CARPETA, archivo), 'utf8')
      const { campos, cuerpo } = separar(crudo)

      const herramientas = campos.tools
        ? campos.tools.split(',').map((t) => t.trim()).filter(Boolean)
        : null

      return {
        archivo,
        nombre: campos.name || archivo.replace(/\.md$/, ''),
        descripcion: campos.description || '',
        modelo: campos.model || 'heredado',
        herramientas,
        escribe: herramientas === null
          || herramientas.some((t) => HERRAMIENTAS_QUE_ESCRIBEN.includes(t)),
        navega: herramientas !== null
          && herramientas.some((t) => t.startsWith('mcp__')),
        lineas: cuerpo.split('\n').length,
        cuerpo,
      }
    })
  )

  return { agentes, carpeta: CARPETA, error: null }
}

// Frontmatter a mano en vez de una dependencia: son cuatro claves de una línea.
// El valor puede traer dos puntos dentro (las descripciones los traen), así que
// se corta en el primero y no se vuelve a mirar.
function separar(texto) {
  const lineas = texto.split(/\r?\n/)
  if (lineas[0]?.trim() !== '---') return { campos: {}, cuerpo: texto.trim() }

  const cierre = lineas.findIndex((l, i) => i > 0 && l.trim() === '---')
  if (cierre === -1) return { campos: {}, cuerpo: texto.trim() }

  const campos = {}
  for (const linea of lineas.slice(1, cierre)) {
    const corte = linea.indexOf(':')
    if (corte === -1) continue
    campos[linea.slice(0, corte).trim()] = linea.slice(corte + 1).trim()
  }

  return { campos, cuerpo: lineas.slice(cierre + 1).join('\n').trim() }
}
