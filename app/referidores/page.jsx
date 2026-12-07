'use client'

import { useCallback, useEffect, useState } from 'react'
import Marco, { useSesion } from '../components/Marco'
import { supabase } from '../../lib/supabaseClient'
import { TIPOS_REFERIDOR, ESTADOS_REFERIDOR } from '../../lib/reglas'
import { fecha, numero } from '../../lib/formato'

// El canal: contadores y revisores fiscales (sql/10). No son negocios, no
// compran: presentan empresas. Aquí se lleva el contacto a los 30 de la junta y
// de aquí sale el «quién lo refirió» de cada negocio.
export default function ReferidoresPage() {
  return (
    <Marco titulo="Referidores · contadores y revisores fiscales">
      <Referidores />
    </Marco>
  )
}

const VACIO = {
  nombre: '', tipo: 'Contador', firma: '', telefono: '', email: '',
  como_lo_conoce: '', atiende_construccion: false,
}

function Referidores() {
  const sesion = useSesion()
  const [filas, setFilas] = useState([])
  const [resumen, setResumen] = useState(null)
  const [nuevo, setNuevo] = useState(VACIO)
  const [error, setError] = useState('')

  const cargar = useCallback(() => {
    return Promise.all([
      supabase.from('referidores').select('*').eq('activo', true)
        .order('estado').order('nombre').limit(500),
      supabase.rpc('canal_resumen'),
    ]).then(([r1, r2]) => {
      if (r1.error) setError(r1.error.message)
      setFilas(r1.data || [])
      setResumen(r2.data?.[0] || null)
    })
  }, [])

  useEffect(() => { cargar() }, [cargar])

  async function agregar() {
    setError('')
    if (!nuevo.nombre.trim()) { setError('El nombre es obligatorio'); return }
    const { error: err } = await supabase.from('referidores').insert({
      nombre: nuevo.nombre.trim(),
      tipo: nuevo.tipo,
      firma: nuevo.firma || null,
      telefono: nuevo.telefono || null,
      email: nuevo.email || null,
      como_lo_conoce: nuevo.como_lo_conoce || null,
      atiende_construccion: nuevo.atiende_construccion,
      vendedor_id: sesion?.perfil?.id,
    })
    if (err) { setError(err.message); return }
    setNuevo(VACIO)
    await cargar()
  }

  async function cambiar(id, cambios) {
    setError('')
    const { error: err } = await supabase.from('referidores').update(cambios).eq('id', id)
    if (err) { setError(err.message); return }
    await cargar()
  }

  return (
    <div className="space-y-6">
      {resumen && (
        <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Dato
            etiqueta={`Contactados · meta al ${fecha(resumen.fecha_limite)}`}
            valor={`${numero(resumen.contactados)} / ${numero(resumen.meta_contactados)}`}
            alerta={Number(resumen.contactados) < Number(resumen.meta_contactados ?? 0)}
          />
          <Dato
            etiqueta="Reuniones agendadas"
            valor={`${numero(resumen.reuniones_agendadas)} / ${numero(resumen.meta_reuniones)}`}
            pie={`${numero(resumen.reuniones_hechas)} ya hechas`}
            alerta={Number(resumen.reuniones_agendadas) < Number(resumen.meta_reuniones ?? 0)}
          />
          <Dato etiqueta="Refirieron al menos una empresa" valor={numero(resumen.refirieron)} />
          <Dato etiqueta="Empresas referidas" valor={numero(resumen.empresas_referidas)} />
        </section>
      )}

      <section className="bg-white border border-slate-200 rounded-lg p-5">
        <h2 className="text-sm font-medium text-slate-900 mb-3">Agregar</h2>
        <div className="grid gap-2 sm:grid-cols-3 lg:grid-cols-6">
          <input
            value={nuevo.nombre} placeholder="Nombre *"
            onChange={(e) => setNuevo({ ...nuevo, nombre: e.target.value })}
            className="border border-slate-300 rounded-md px-3 py-1.5 text-sm"
          />
          <select
            value={nuevo.tipo} onChange={(e) => setNuevo({ ...nuevo, tipo: e.target.value })}
            className="border border-slate-300 rounded-md px-3 py-1.5 text-sm bg-white"
          >
            {TIPOS_REFERIDOR.map((t) => <option key={t} value={t}>{t}</option>)}
          </select>
          <input
            value={nuevo.firma} placeholder="Firma o empresa"
            onChange={(e) => setNuevo({ ...nuevo, firma: e.target.value })}
            className="border border-slate-300 rounded-md px-3 py-1.5 text-sm"
          />
          <input
            value={nuevo.telefono} placeholder="Teléfono"
            onChange={(e) => setNuevo({ ...nuevo, telefono: e.target.value })}
            className="border border-slate-300 rounded-md px-3 py-1.5 text-sm"
          />
          <input
            value={nuevo.como_lo_conoce} placeholder="Cómo lo conoces"
            onChange={(e) => setNuevo({ ...nuevo, como_lo_conoce: e.target.value })}
            className="border border-slate-300 rounded-md px-3 py-1.5 text-sm"
          />
          <label className="flex items-center gap-2 text-xs text-slate-600">
            <input
              type="checkbox" checked={nuevo.atiende_construccion}
              onChange={(e) => setNuevo({ ...nuevo, atiende_construccion: e.target.checked })}
            />
            Atiende constructoras
          </label>
        </div>
        <div className="flex items-center justify-between mt-3">
          <p className="text-xs text-slate-400">
            Al pasar de «Por contactar» a cualquier otro estado, la fecha del primer contacto se anota sola.
          </p>
          <button
            onClick={agregar}
            className="text-sm font-medium px-4 py-1.5 rounded-md bg-marca-600 text-white hover:bg-marca-700"
          >
            Agregar
          </button>
        </div>
        {error && (
          <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2 mt-3">{error}</p>
        )}
      </section>

      <section className="bg-white border border-slate-200 rounded-lg overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="text-xs text-slate-500 border-b border-slate-200">
            <tr>
              <th className="text-left font-normal px-4 py-2">Nombre</th>
              <th className="text-left font-normal px-4 py-2">Tipo</th>
              <th className="text-left font-normal px-4 py-2">Teléfono</th>
              <th className="text-left font-normal px-4 py-2">Estado</th>
              <th className="text-left font-normal px-4 py-2">Primer contacto</th>
              <th className="text-left font-normal px-4 py-2">Último contacto</th>
              <th className="text-left font-normal px-4 py-2">Reunión</th>
              <th className="text-left font-normal px-4 py-2">Notas</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {filas.map((r) => (
              <tr key={r.id}>
                <td className="px-4 py-2 text-slate-800">
                  {r.nombre}
                  {r.firma && <span className="text-xs text-slate-400"> · {r.firma}</span>}
                  {r.atiende_construccion && <span className="text-xs text-marca-700"> · construcción</span>}
                </td>
                <td className="px-4 py-2 text-slate-600">{r.tipo}</td>
                <td className="px-4 py-2 text-slate-600">{r.telefono || '—'}</td>
                <td className="px-4 py-2">
                  <select
                    value={r.estado}
                    onChange={(e) => cambiar(r.id, { estado: e.target.value })}
                    className="border border-slate-300 rounded-md px-2 py-1 text-sm bg-white"
                  >
                    {ESTADOS_REFERIDOR.map((s) => <option key={s} value={s}>{s}</option>)}
                  </select>
                </td>
                <td className="px-4 py-2 text-slate-600">{fecha(r.fecha_primer_contacto)}</td>
                <td className="px-4 py-2">
                  <CampoFila tipo="date" fila={r} campo="ultimo_contacto" alGuardar={cambiar} />
                </td>
                <td className="px-4 py-2">
                  <CampoFila tipo="date" fila={r} campo="fecha_reunion" alGuardar={cambiar} />
                </td>
                <td className="px-4 py-2 min-w-56">
                  <CampoFila fila={r} campo="notas" alGuardar={cambiar}
                    placeholder="Respuesta, objeciones, a quién podría presentar" />
                </td>
              </tr>
            ))}
            {filas.length === 0 && (
              <tr>
                <td colSpan={8} className="px-4 py-6 text-sm text-slate-400">
                  Todavía no hay referidores. Si no aparece nada después de agregar, falta correr sql/10.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </section>
    </div>
  )
}

// Se guarda al salir del campo, y solo si cambió: escribir una nota no dispara
// una llamada por cada letra.
function CampoFila({ fila, campo, tipo = 'text', placeholder, alGuardar }) {
  return (
    <input
      type={tipo} defaultValue={fila[campo] || ''} placeholder={placeholder}
      onBlur={(e) => {
        const v = e.target.value.trim() || null
        if (v !== (fila[campo] || null)) alGuardar(fila.id, { [campo]: v })
      }}
      className="w-full border border-slate-300 rounded-md px-2 py-1 text-sm"
    />
  )
}

function Dato({ etiqueta, valor, pie, alerta }) {
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4">
      <p className="text-xs text-slate-500">{etiqueta}</p>
      <p className={`text-2xl font-semibold mt-1 ${alerta ? 'text-red-700' : 'text-slate-900'}`}>
        {valor}
      </p>
      {pie && <p className="text-xs text-slate-400 mt-1">{pie}</p>}
    </div>
  )
}
