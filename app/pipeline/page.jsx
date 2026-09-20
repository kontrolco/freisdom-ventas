'use client'

import { useCallback, useEffect, useState } from 'react'
import Marco from '../components/Marco'
import ModalNegocio from '../components/ModalNegocio'
import FormNegocio from '../components/FormNegocio'
import DialogoMover from '../components/DialogoMover'
import { supabase } from '../../lib/supabaseClient'
import { pesos, numero, diasTexto } from '../../lib/formato'

const POR_COLUMNA = 50

export default function PipelinePage() {
  return (
    <Marco>
      <Pipeline />
    </Marco>
  )
}

function Pipeline() {
  const [etapas, setEtapas] = useState([])
  const [columnas, setColumnas] = useState({})
  const [abierto, setAbierto] = useState(null)
  const [creando, setCreando] = useState(false)
  const [cargando, setCargando] = useState(true)
  const [arrastrando, setArrastrando] = useState(null)   // el negocio que va en la mano
  const [encima, setEncima] = useState(null)             // la columna bajo el cursor
  const [moviendo, setMoviendo] = useState(null)         // { negocio, etapaDestinoId }

  const cargar = useCallback(() => {
    return supabase
      .from('etapas').select('*').eq('activa', true).order('orden')
      .then(({ data: es }) => {
        const lista = es || []
        return Promise.all(
          lista.map((e) =>
            supabase
              .from('v_negocios')
              .select('*', { count: 'exact' })
              .eq('etapa_id', e.id)
              .order('fecha_entrada_etapa', { ascending: true })
              .limit(POR_COLUMNA)
          )
        ).then((resultados) => {
          const mapa = {}
          lista.forEach((e, i) => {
            mapa[e.id] = { filas: resultados[i].data || [], total: resultados[i].count || 0 }
          })
          setEtapas(lista)
          setColumnas(mapa)
          setCargando(false)
        })
      })
  }, [])

  useEffect(() => { cargar() }, [cargar])

  function soltar(etapaId) {
    setEncima(null)
    const negocio = arrastrando
    setArrastrando(null)
    if (!negocio || negocio.etapa_id === etapaId) return
    setMoviendo({ negocio, etapaDestinoId: etapaId })
  }

  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-xl font-semibold text-slate-900">Pipeline</h1>
        <button
          onClick={() => setCreando(true)}
          className="text-sm font-medium px-4 py-2 rounded-md bg-marca-600 text-white hover:bg-marca-700"
        >
          Negocio nuevo
        </button>
      </div>
      <p className="text-sm text-slate-500 mb-6">
        Arrastra una tarjeta a otra columna para moverla. También puedes abrirla y cambiar la etapa
        desde la ficha.
      </p>

      {cargando ? (
        <p className="text-sm text-slate-400">Cargando…</p>
      ) : (
        <div className="flex gap-4 overflow-x-auto pb-4">
          {etapas.map((e) => {
            const col = columnas[e.id] || { filas: [], total: 0 }
            const destinoPosible = arrastrando && arrastrando.etapa_id !== e.id
            return (
              <section
                key={e.id}
                onDragOver={(ev) => { if (destinoPosible) { ev.preventDefault(); setEncima(e.id) } }}
                onDragLeave={() => setEncima((x) => (x === e.id ? null : x))}
                onDrop={(ev) => { ev.preventDefault(); soltar(e.id) }}
                className={`w-72 shrink-0 rounded-lg p-2 -m-2 transition-colors ${
                  encima === e.id ? 'bg-marca-50 outline-2 outline-dashed outline-marca-500'
                  : destinoPosible ? 'bg-slate-100/60' : ''
                }`}
              >
                <div className="flex items-baseline justify-between mb-2 px-1">
                  <h2 className="text-sm font-medium text-slate-800">{e.nombre}</h2>
                  <span className="text-xs text-slate-400">{numero(col.total)}</span>
                </div>
                <p className="text-xs text-slate-400 mb-3 px-1">
                  {e.tipo === 'activa' ? `plazo ${diasTexto(e.sla_dias)}` : 'terminal'}
                </p>

                <div className="space-y-2 min-h-24">
                  {col.filas.map((n) => (
                    <div
                      key={n.id}
                      draggable
                      onDragStart={() => setArrastrando(n)}
                      onDragEnd={() => { setArrastrando(null); setEncima(null) }}
                      onClick={() => setAbierto(n.id)}
                      className={`bg-white border rounded-lg p-3 cursor-grab active:cursor-grabbing hover:border-marca-500 ${
                        n.en_riesgo ? 'border-red-300' : 'border-slate-200'
                      } ${arrastrando?.id === n.id ? 'opacity-40' : ''}`}
                    >
                      <p className="text-sm text-slate-900 font-medium leading-snug">{n.nombre}</p>
                      <p className="text-sm text-slate-700 mt-1">{pesos(n.valor)}</p>
                      <div className="flex items-center justify-between mt-2">
                        <span className="text-xs text-slate-500">{n.vendedor_nombre}</span>
                        <span className={`text-xs ${n.en_riesgo ? 'text-red-700 font-medium' : 'text-slate-400'}`}>
                          {diasTexto(n.dias_en_etapa)}
                        </span>
                      </div>
                    </div>
                  ))}

                  {col.filas.length === 0 && (
                    <p className="text-xs text-slate-400 px-1 py-3">
                      {destinoPosible ? 'Suelta aquí' : 'Vacía'}
                    </p>
                  )}
                  {col.total > col.filas.length && (
                    <p className="text-xs text-slate-400 px-1">
                      y {numero(col.total - col.filas.length)} más · míralos en Contactos
                    </p>
                  )}
                </div>
              </section>
            )
          })}
        </div>
      )}

      {abierto && (
        <ModalNegocio negocioId={abierto} onCerrar={() => setAbierto(null)} onCambio={cargar} />
      )}
      {creando && (
        <FormNegocio onCerrar={() => setCreando(false)} onCreado={() => { setCreando(false); cargar() }} />
      )}
      {moviendo && (
        <DialogoMover
          negocio={moviendo.negocio}
          etapaDestinoId={moviendo.etapaDestinoId}
          onCerrar={() => setMoviendo(null)}
          onListo={() => { setMoviendo(null); cargar() }}
        />
      )}
    </div>
  )
}
