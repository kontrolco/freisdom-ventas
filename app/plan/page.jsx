'use client'

import { useEffect, useState } from 'react'
import Marco, { useSesion } from '../components/Marco'
import { supabase } from '../../lib/supabaseClient'

// El plan de negocio dentro del CRM: el mismo cuadro de control de founder/.
// Se pide con el token de la sesión; el servidor solo lo entrega al super.
export default function PlanPage() {
  return (
    <Marco titulo="Plan · cuadro de control">
      <Plan />
    </Marco>
  )
}

function Plan() {
  const sesion = useSesion()
  const [html, setHtml] = useState(null)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (!sesion?.esSuper) return
    let vivo = true
    ;(async () => {
      const { data: { session } } = await supabase.auth.getSession()
      const r = await fetch('/plan/cuadro', { headers: { Authorization: `Bearer ${session?.access_token || ''}` } })
      const texto = await r.text()
      if (!vivo) return
      if (r.ok) setHtml(texto); else setError(texto)
    })().catch((e) => vivo && setError(e.message))
    return () => { vivo = false }
  }, [sesion])

  if (!sesion?.esSuper) return <p className="text-sm text-slate-600">Solo el administrador ve el plan.</p>
  if (error) return <p className="text-sm text-red-700">No se pudo cargar el plan: {error}</p>
  if (!html) return <p className="text-sm text-slate-500">Cargando el plan…</p>

  const abrir = () => {
    const url = URL.createObjectURL(new Blob([html], { type: 'text/html' }))
    window.open(url, '_blank', 'noopener')
  }

  return (
    <>
      <iframe
        srcDoc={html}
        title="Cuadro de control del plan"
        className="w-full rounded-lg border border-slate-200 bg-white"
        style={{ height: 'calc(100vh - 160px)', minHeight: 480 }}
      />
      <button onClick={abrir} className="text-xs text-slate-500 underline mt-2">Abrir en pantalla completa</button>
    </>
  )
}
