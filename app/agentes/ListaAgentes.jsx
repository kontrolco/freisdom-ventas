'use client'

import { useState } from 'react'

export default function ListaAgentes({ agentes, carpeta, error }) {
  if (error === 'sin-carpeta') {
    return (
      <div className="bg-white border border-slate-200 rounded-lg p-5">
        <p className="text-sm text-slate-800">No hay carpeta de agentes en este proyecto.</p>
        <p className="text-xs text-slate-500 mt-2">
          Se buscó en <code className="text-slate-700">{carpeta}</code>.
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <Aviso carpeta={carpeta} cuantos={agentes.length} />

      <div className="grid gap-4 lg:grid-cols-2">
        {agentes.map((a) => <Tarjeta key={a.archivo} agente={a} />)}
      </div>

      {agentes.length === 0 && (
        <p className="text-sm text-slate-400">La carpeta existe pero no tiene archivos .md.</p>
      )}
    </div>
  )
}

// El panel muestra los agentes; no los ejecuta. Decirlo aquí y no en la
// documentación evita la única confusión que esta pantalla puede causar: creer
// que un botón los lanza.
function Aviso({ carpeta, cuantos }) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg px-4 py-3">
      <p className="text-sm text-slate-700">
        {cuantos} agentes definidos en este proyecto. Esta pantalla los lee del disco;
        quien los ejecuta es Claude Code, no la app.
      </p>
      <p className="text-xs text-slate-400 mt-1">
        <code>{carpeta}</code>
      </p>
    </div>
  )
}

function Tarjeta({ agente }) {
  const [abierto, setAbierto] = useState(false)
  const [copiado, setCopiado] = useState(false)

  const copiar = async () => {
    try {
      await navigator.clipboard.writeText(`Usa el subagente ${agente.nombre} para: `)
      setCopiado(true)
      setTimeout(() => setCopiado(false), 1500)
    } catch {
      setCopiado(false)
    }
  }

  return (
    <section className="bg-white border border-slate-200 rounded-lg p-5 flex flex-col">
      <div className="flex items-baseline gap-2 flex-wrap">
        <h2 className="text-sm font-medium text-slate-900">{agente.nombre}</h2>
        <Etiqueta texto={agente.modelo} />
        {agente.escribe
          ? <Etiqueta texto="escribe" alerta />
          : <Etiqueta texto="solo lee" />}
        {agente.navega && <Etiqueta texto="navegador" />}
      </div>

      <p className="text-sm text-slate-600 mt-2 flex-1">{agente.descripcion}</p>

      <p className="text-xs text-slate-400 mt-3">
        {agente.herramientas === null
          ? 'Sin herramientas declaradas: hereda todas'
          : agente.herramientas.map(nombreCorto).join(' · ')}
      </p>

      <div className="flex items-center gap-3 mt-4 pt-3 border-t border-slate-100">
        <button
          onClick={() => setAbierto(!abierto)}
          className="text-sm text-marca-700 hover:underline"
        >
          {abierto ? 'Ocultar instrucciones' : `Ver instrucciones (${agente.lineas} líneas)`}
        </button>
        <span className="flex-1" />
        <button
          onClick={copiar}
          className="text-sm text-slate-500 hover:text-slate-900"
        >
          {copiado ? 'Copiado' : 'Copiar llamada'}
        </button>
      </div>

      {abierto && (
        <pre className="mt-3 text-xs text-slate-700 bg-slate-50 border border-slate-200 rounded-md p-3 overflow-x-auto whitespace-pre-wrap font-mono">
          {agente.cuerpo}
        </pre>
      )}
    </section>
  )
}

// Las herramientas del navegador llegan como mcp__Claude_Browser__read_page y
// ocupan la línea entera sin decir nada de más.
function nombreCorto(t) {
  return t.startsWith('mcp__') ? t.split('__').pop() : t
}

function Etiqueta({ texto, alerta }) {
  return (
    <span className={`text-xs px-1.5 py-0.5 rounded ${
      alerta ? 'bg-amber-50 text-amber-800' : 'bg-slate-100 text-slate-500'
    }`}>
      {texto}
    </span>
  )
}
