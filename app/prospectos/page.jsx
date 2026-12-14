'use client'

import { useCallback, useEffect, useState } from 'react'
import Marco, { useSesion } from '../components/Marco'
import { supabase } from '../../lib/supabaseClient'
import { numero } from '../../lib/formato'

// Empresas candidatas SIN contactar (sql/11). No son negocios: no cuentan en
// el embudo ni en el tablero. Solo las ve el super. Desde aquí no se envía
// nada a nadie: el contacto, cuando el fundador lo decida, va por un contador.
export default function ProspectosPage() {
  return (
    <Marco titulo="Prospectos · sin contactar">
      <Prospectos />
    </Marco>
  )
}

const ESTADOS = ['No contactar', 'Lista para el canal', 'Descartada']

function Prospectos() {
  const sesion = useSesion()
  const [filas, setFilas] = useState([])
  const [filtro, setFiltro] = useState('No contactar')
  const [error, setError] = useState('')

  const cargar = useCallback(() => {
    return supabase.from('prospectos').select('*')
      .order('ventas_m', { ascending: false }).limit(500)
      .then(({ data, error: e }) => {
        if (e) setError(e.message)
        setFilas(data || [])
      })
  }, [])

  useEffect(() => { cargar() }, [cargar])

  async function cambiarEstado(id, estado) {
    if (estado === 'Lista para el canal' &&
        !window.confirm('¿Ya decidiste por escrito pasar esta empresa al canal? Nadie la contacta directo: va por un contador.')) return
    const { error: e } = await supabase.from('prospectos').update({ estado }).eq('id', id)
    if (e) setError(e.message)
    else cargar()
  }

  if (sesion?.perfil && sesion.perfil.rol !== 'super') {
    return <p className="text-sm text-slate-600">Solo el administrador ve los prospectos.</p>
  }

  const visibles = filtro ? filas.filter(f => f.estado === filtro) : filas

  return (
    <div className="space-y-4">
      <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-md px-3 py-2">
        No contactar. Datos públicos de Supersociedades. Las señales son preguntas para una reunión, no conclusiones.
      </p>
      {error && <p className="text-sm text-red-700">{error}</p>}
      <div className="flex gap-2 text-sm">
        {['', ...ESTADOS].map(e => (
          <button key={e || 'todas'} onClick={() => setFiltro(e)}
            className={`px-3 py-1 rounded-md border ${filtro === e ? 'bg-slate-900 text-white border-slate-900' : 'bg-white border-slate-300'}`}>
            {e || 'Todas'} ({e ? filas.filter(f => f.estado === e).length : filas.length})
          </button>
        ))}
      </div>
      <div className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-slate-50 text-left text-xs text-slate-500">
            <tr>
              <th className="px-3 py-2">Empresa</th>
              <th className="px-3 py-2">NIT</th>
              <th className="px-3 py-2">Actividad</th>
              <th className="px-3 py-2 text-right">Ventas (M)</th>
              <th className="px-3 py-2 text-right">Activos (M)</th>
              <th className="px-3 py-2 text-right">Utilidad (M)</th>
              <th className="px-3 py-2">Señales</th>
              <th className="px-3 py-2">Estado</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {visibles.map(f => (
              <tr key={f.id}>
                <td className="px-3 py-2 font-medium text-slate-900">{f.razon_social}</td>
                <td className="px-3 py-2 text-slate-600">{f.nit}</td>
                <td className="px-3 py-2 text-slate-600">{f.ciiu} {f.actividad}</td>
                <td className="px-3 py-2 text-right">{numero(f.ventas_m)}</td>
                <td className="px-3 py-2 text-right">{numero(f.activos_m)}</td>
                <td className="px-3 py-2 text-right">{numero(f.utilidad_m)}</td>
                <td className="px-3 py-2 text-slate-600">{f.senales || '—'}</td>
                <td className="px-3 py-2">
                  <select value={f.estado} onChange={ev => cambiarEstado(f.id, ev.target.value)}
                    className="border border-slate-300 rounded-md px-2 py-1 text-sm bg-white">
                    {ESTADOS.map(e => <option key={e}>{e}</option>)}
                  </select>
                </td>
              </tr>
            ))}
            {visibles.length === 0 && (
              <tr><td colSpan={8} className="px-3 py-6 text-center text-slate-500">
                {filas.length === 0 ? 'No hay prospectos. Falta correr sql/11 y el archivo de datos.' : 'Nada en este filtro.'}
              </td></tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
