'use client'

import Marco from '../components/Marco'

// El plan de negocio dentro del CRM: el mismo cuadro de control de founder/,
// con el veredicto, las tareas, el organigrama y la tesis.
export default function PlanPage() {
  return (
    <Marco titulo="Plan · cuadro de control">
      <iframe
        src="/plan/cuadro"
        title="Cuadro de control del plan"
        className="w-full rounded-lg border border-slate-200 bg-white"
        style={{ height: 'calc(100vh - 160px)', minHeight: 480 }}
      />
      <p className="text-xs text-slate-500 mt-2">
        <a href="/plan/cuadro" target="_blank" rel="noopener" className="underline">Abrir en pantalla completa</a>
      </p>
    </Marco>
  )
}
