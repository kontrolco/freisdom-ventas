'use client'

import { useCallback, useEffect, useState } from 'react'
import Marco from '../components/Marco'
import ModalNegocio from '../components/ModalNegocio'
import FormNegocio from '../components/FormNegocio'
import { supabase } from '../../lib/supabaseClient'
import { pesos, fecha, diasTexto, numero } from '../../lib/formato'

const POR_PAGINA = 25

export default function ContactosPage() {
  return (
    <Marco>
      <Contactos />
    </Marco>
  )
}

function Contactos() {
  const [filas, setFilas] = useState([])
  const [total, setTotal] = useState(0)
  const [pagina, setPagina] = useState(0)
  const [etapas, setEtapas] = useState([])
  const [vendedores, setVendedores] = useState([])
  const [filtroEtapa, setFiltroEtapa] = useState('')
  const [filtroVendedor, setFiltroVendedor] = useState('')
  const [busqueda, setBusqueda] = useState('')
  const [abierto, setAbierto] = useState(null)
  const [creando, setCreando] = useState(false)

  useEffect(() => {
    supabase.from('etapas').select('id, nombre, orden').order('orden')
      .then(({ data }) => setEtapas(data || []))
    supabase.from('perfiles').select('id, nombre').eq('activo', true).order('nombre')
      .then(({ data }) => setVendedores(data || []))
  }, [])

  const cargar = useCallback(() => {
    // La paginación es del servidor, no del navegador: se piden 25 filas, no
    // todas para cortarlas después.
    let q = supabase
      .from('v_negocios')
      .select('*', { count: 'exact' })
      .order('fecha_entrada_etapa', { ascending: true })
      .range(pagina * POR_PAGINA, pagina * POR_PAGINA + POR_PAGINA - 1)

    if (filtroEtapa) q = q.eq('etapa_id', filtroEtapa)
    if (filtroVendedor) q = q.eq('vendedor_id', filtroVendedor)
    if (busqueda.trim()) q = q.ilike('nombre', `%${busqueda.trim()}%`)

    return q.then(({ data, count }) => {
      setFilas(data || [])
      setTotal(count || 0)
    })
  }, [pagina, filtroEtapa, filtroVendedor, busqueda])

  useEffect(() => { cargar() }, [cargar])

  const ultimaPagina = Math.max(0, Math.ceil(total / POR_PAGINA) - 1)

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-xl font-semibold text-slate-900">Contactos</h1>
        <button
          onClick={() => setCreando(true)}
          className="text-sm font-medium px-4 py-2 rounded-md bg-marca-600 text-white hover:bg-marca-700"
        >
          Negocio nuevo
        </button>
      </div>

      <div className="flex flex-wrap gap-2 mb-4">
        {/* Cada filtro devuelve la vista a la primera página: si estabas en la
            página 4 y filtras a algo que solo tiene una, no queda en blanco. */}
        <input
          value={busqueda} onChange={(e) => { setBusqueda(e.target.value); setPagina(0) }}
          placeholder="Buscar por nombre"
          className="border border-slate-300 rounded-md px-3 py-1.5 text-sm bg-white flex-1 min-w-48"
        />
        <select
          value={filtroVendedor} onChange={(e) => { setFiltroVendedor(e.target.value); setPagina(0) }}
          className="border border-slate-300 rounded-md px-3 py-1.5 text-sm bg-white"
        >
          <option value="">Todos los vendedores</option>
          {vendedores.map((v) => <option key={v.id} value={v.id}>{v.nombre}</option>)}
        </select>
        <select
          value={filtroEtapa} onChange={(e) => { setFiltroEtapa(e.target.value); setPagina(0) }}
          className="border border-slate-300 rounded-md px-3 py-1.5 text-sm bg-white"
        >
          <option value="">Todas las etapas</option>
          {etapas.map((e) => <option key={e.id} value={e.id}>{e.nombre}</option>)}
        </select>
      </div>

      <div className="bg-white border border-slate-200 rounded-lg overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50 text-slate-500">
              <tr>
                <th className="text-left font-medium px-4 py-2.5">Negocio</th>
                <th className="text-left font-medium px-4 py-2.5">Etapa</th>
                <th className="text-left font-medium px-4 py-2.5">Vendedor</th>
                <th className="text-right font-medium px-4 py-2.5">Valor</th>
                <th className="text-right font-medium px-4 py-2.5">En etapa</th>
                <th className="text-left font-medium px-4 py-2.5">Último contacto</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {filas.map((n) => (
                <tr
                  key={n.id}
                  onClick={() => setAbierto(n.id)}
                  className="hover:bg-slate-50 cursor-pointer"
                >
                  <td className="px-4 py-2.5">
                    <p className="text-slate-900">{n.nombre}</p>
                    {n.persona && <p className="text-xs text-slate-400">{n.persona}</p>}
                  </td>
                  <td className="px-4 py-2.5">
                    <span className={`text-xs px-2 py-1 rounded ${
                      n.etapa_tipo === 'ganado' ? 'bg-emerald-50 text-emerald-700'
                      : n.etapa_tipo === 'perdido' ? 'bg-slate-100 text-slate-500'
                      : 'bg-marca-50 text-marca-700'
                    }`}>
                      {n.etapa_nombre}
                    </span>
                  </td>
                  <td className="px-4 py-2.5 text-slate-600">{n.vendedor_nombre}</td>
                  <td className="px-4 py-2.5 text-right text-slate-700">{pesos(n.valor)}</td>
                  <td className={`px-4 py-2.5 text-right ${
                    n.en_riesgo ? 'text-red-700 font-medium' : 'text-slate-500'
                  }`}>
                    {diasTexto(n.dias_en_etapa)}
                  </td>
                  <td className="px-4 py-2.5 text-slate-500">{fecha(n.fecha_ultimo_contacto)}</td>
                </tr>
              ))}
              {filas.length === 0 && (
                <tr>
                  <td colSpan={6} className="px-4 py-8 text-center text-slate-400">
                    Sin negocios con esos filtros.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between px-4 py-3 border-t border-slate-100">
          <span className="text-xs text-slate-500">
            {numero(total)} negocios · página {pagina + 1} de {ultimaPagina + 1}
          </span>
          <div className="flex gap-2">
            <button
              onClick={() => setPagina((p) => Math.max(0, p - 1))} disabled={pagina === 0}
              className="text-sm px-3 py-1 rounded-md border border-slate-300 disabled:opacity-40"
            >
              Anterior
            </button>
            <button
              onClick={() => setPagina((p) => Math.min(ultimaPagina, p + 1))}
              disabled={pagina >= ultimaPagina}
              className="text-sm px-3 py-1 rounded-md border border-slate-300 disabled:opacity-40"
            >
              Siguiente
            </button>
          </div>
        </div>
      </div>

      {abierto && (
        <ModalNegocio negocioId={abierto} onCerrar={() => setAbierto(null)} onCambio={cargar} />
      )}
      {creando && (
        <FormNegocio onCerrar={() => setCreando(false)} onCreado={() => { setCreando(false); cargar() }} />
      )}
    </div>
  )
}
