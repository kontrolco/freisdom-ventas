'use client'

import { useState } from 'react'
import { supabase } from '../../lib/supabaseClient'

// Botón de IA en la ficha del negocio: resume dónde va y sugiere el siguiente
// paso. Solo sugiere: no envía correos ni mensajes a nadie (app/api/asistente).
export default function AsistenteNegocio({ negocioId }) {
  const [texto, setTexto] = useState('')
  const [error, setError] = useState('')
  const [cargando, setCargando] = useState(false)

  async function pedir() {
    setCargando(true); setError(''); setTexto('')
    try {
      const { data: { session } } = await supabase.auth.getSession()
      const r = await fetch('/api/asistente', {
        method: 'POST',
        headers: { 'content-type': 'application/json', authorization: `Bearer ${session?.access_token || ''}` },
        body: JSON.stringify({ negocioId }),
      })
      const j = await r.json().catch(() => ({}))
      if (!r.ok) setError(j.error || 'No se pudo consultar el asistente.')
      else setTexto(j.sugerencia)
    } catch {
      setError('No se pudo consultar el asistente.')
    } finally {
      setCargando(false)
    }
  }

  return (
    <div className="mb-6 border border-indigo-200 bg-indigo-50 rounded-md p-3">
      <div className="flex items-center justify-between gap-2">
        <h3 className="text-sm font-medium text-indigo-900">Asistente (IA)</h3>
        <button onClick={pedir} disabled={cargando}
          className="text-sm px-3 py-1 rounded-md bg-indigo-600 text-white disabled:opacity-50">
          {cargando ? 'Pensando…' : 'Sugerir siguiente paso'}
        </button>
      </div>
      <p className="text-xs text-indigo-800 mt-1">Solo sugiere. No envía nada a nadie. No recibe nombres, correos ni teléfonos.</p>
      {error && <p className="text-sm text-red-700 mt-2">{error}</p>}
      {texto && <div className="text-sm text-slate-800 mt-2 whitespace-pre-wrap">{texto}</div>}
    </div>
  )
}
