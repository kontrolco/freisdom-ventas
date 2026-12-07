'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { camposFaltantes, etapaDestino, mensajeBase } from '../../lib/reglas'
import { diasTexto } from '../../lib/formato'

// La automatización 2 del proceso: al mover un negocio, la pregunta de avance
// de la etapa actual aparece como campo obligatorio y la respuesta se guarda
// con fecha. No hay forma de mover un negocio sin contestarla.
export default function DialogoAvance({ negocio, onCerrar, onListo }) {
  const [etapa, setEtapa] = useState(null)
  const [etapas, setEtapas] = useState([])
  const [respuestas, setRespuestas] = useState([])
  const [elegida, setElegida] = useState(null)
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)

  useEffect(() => {
    let vivo = true
    async function cargar() {
      const [{ data: todas }, { data: r }] = await Promise.all([
        supabase.from('etapas').select('*').order('orden'),
        supabase
          .from('respuestas_etapa')
          .select('*, motivo:motivos_perdida(texto)')
          .eq('etapa_id', negocio.etapa_id)
          .order('orden'),
      ])
      if (!vivo) return
      setEtapas(todas || [])
      setEtapa((todas || []).find((e) => e.id === negocio.etapa_id) || null)
      setRespuestas(r || [])
    }
    cargar()
    return () => { vivo = false }
  }, [negocio.etapa_id])

  const respuesta = respuestas.find((r) => r.id === elegida)
  // Se avisa ANTES de guardar, no después del error de la base: si le faltan
  // datos, que lo sepa mientras todavía tiene la ficha abierta.
  // Lo que se exige depende de a dónde va, no de dónde está: la fuente se pide
  // desde la Reunión; activos, arranque y mensualidad desde la Propuesta.
  const destino = respuesta && etapa ? etapaDestino(respuesta, etapa, etapas) : null
  const faltantes =
    respuesta?.efecto === 'avanza' && destino ? camposFaltantes(negocio, destino, etapas) : []

  async function guardar() {
    if (!elegida) { setError('Elige una respuesta para poder mover el negocio'); return }
    setError('')
    setGuardando(true)
    const { error: err } = await supabase.rpc('avanzar_negocio', {
      p_contacto: negocio.id,
      p_respuesta: elegida,
    })
    setGuardando(false)
    if (err) { setError(mensajeBase(err)); return }
    onListo?.()
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg border border-slate-200 w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <div className="px-6 py-4 border-b border-slate-200">
          <p className="text-xs uppercase tracking-wide text-slate-400">{negocio.nombre}</p>
          <h2 className="text-base font-semibold text-slate-900 mt-1">
            {etapa?.pregunta || 'Mover de etapa'}
          </h2>
          {etapa?.accion_obligatoria && (
            <p className="text-xs text-slate-500 mt-2">
              Acción obligatoria de esta etapa: {etapa.accion_obligatoria}
            </p>
          )}
        </div>

        <div className="px-6 py-4 space-y-2">
          {respuestas.length === 0 && (
            <p className="text-sm text-slate-500">
              Esta etapa no tiene respuestas configuradas. Agrégalas en Configuración.
            </p>
          )}

          {respuestas.map((r) => (
            <label
              key={r.id}
              className={`block border rounded-md px-4 py-3 cursor-pointer ${
                elegida === r.id ? 'border-marca-600 bg-marca-50' : 'border-slate-200 hover:bg-slate-50'
              }`}
            >
              <div className="flex gap-3">
                <input
                  type="radio" name="respuesta" className="mt-1"
                  checked={elegida === r.id}
                  onChange={() => { setElegida(r.id); setError('') }}
                />
                <div className="flex-1">
                  <p className="text-sm text-slate-900">{r.texto}</p>
                  <p className="text-xs mt-1">
                    {r.efecto === 'avanza' && (
                      <span className="text-marca-700">
                        Avanza a {etapaDestino(r, etapa, etapas)?.nombre || 'la siguiente etapa'}
                      </span>
                    )}
                    {r.efecto === 'se_queda' && (
                      <span className="text-slate-500">
                        Se queda · {r.accion_sugerida}
                        {r.revisar_en_dias ? ` · revisar en ${diasTexto(r.revisar_en_dias)}` : ''}
                      </span>
                    )}
                    {r.efecto === 'perdido' && (
                      <span className="text-red-700">Perdido · {r.motivo?.texto}</span>
                    )}
                  </p>
                </div>
              </div>
            </label>
          ))}

          {faltantes.length > 0 && (
            <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-md px-3 py-2">
              Antes de avanzar hay que llenar: {faltantes.join(', ')}. Cierra esto y complétalos en la ficha.
            </p>
          )}

          {error && (
            <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">{error}</p>
          )}
        </div>

        <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-2">
          <button onClick={onCerrar} className="px-4 py-2 text-sm text-slate-600 hover:text-slate-900">
            Cancelar
          </button>
          <button
            onClick={guardar}
            disabled={guardando || !elegida || faltantes.length > 0}
            className="px-4 py-2 text-sm font-medium text-white bg-marca-600 hover:bg-marca-700 disabled:opacity-40 rounded-md"
          >
            {guardando ? 'Guardando…' : 'Guardar respuesta'}
          </button>
        </div>
      </div>
    </div>
  )
}
