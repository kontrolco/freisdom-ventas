'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { camposFaltantes, etapaDestino, mensajeBase } from '../../lib/reglas'
import { diasTexto } from '../../lib/formato'

// Mover un negocio a una etapa concreta, elegida antes de abrir esto (soltando
// la tarjeta en una columna, o con el selector de la ficha).
//
// Regla de la pantalla: el destino no cambia. Solo se ofrecen las respuestas
// que llevan justamente ahí, más la salida de moverlo sin contestar. Si
// eligieras una respuesta que manda el negocio a otra parte, la tarjeta
// terminaría en una columna distinta de donde la soltaste, y eso se siente como
// un error del sistema aunque sea correcto según el proceso.
export default function DialogoMover({ negocio, etapaDestinoId, onCerrar, onListo }) {
  const [etapas, setEtapas] = useState([])
  const [respuestas, setRespuestas] = useState([])
  const [motivos, setMotivos] = useState([])
  const [elegida, setElegida] = useState('ajuste')
  const [nota, setNota] = useState('')
  const [motivo, setMotivo] = useState('')
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)

  useEffect(() => {
    let vivo = true
    Promise.all([
      supabase.from('etapas').select('*').order('orden'),
      supabase.from('respuestas_etapa').select('*, motivo:motivos_perdida(texto)')
        .eq('etapa_id', negocio.etapa_id).order('orden'),
      supabase.from('motivos_perdida').select('id, texto').eq('activo', true).order('orden'),
    ]).then(([e, r, m]) => {
      if (!vivo) return
      setEtapas(e.data || [])
      setRespuestas(r.data || [])
      setMotivos(m.data || [])
    })
    return () => { vivo = false }
  }, [negocio.etapa_id])

  const origen  = etapas.find((e) => e.id === negocio.etapa_id)
  const destino = etapas.find((e) => e.id === etapaDestinoId)

  // Solo las respuestas cuya ruta termina exactamente en el destino elegido.
  const aplicables = origen
    ? respuestas.filter((r) => etapaDestino(r, origen, etapas)?.id === etapaDestinoId)
    : []

  const vaAdelante = origen && destino && destino.orden > origen.orden
  const faltantes = destino && vaAdelante ? camposFaltantes(negocio, destino, etapas) : []
  const exigeMotivo = destino?.tipo === 'perdido'

  async function guardar() {
    setError('')
    if (exigeMotivo && elegida === 'ajuste' && !motivo) {
      setError('Para dejarlo en Perdido hace falta elegir el motivo')
      return
    }
    setGuardando(true)

    const { error: err } = elegida === 'ajuste'
      ? await supabase.rpc('mover_negocio', {
          p_contacto: negocio.id,
          p_etapa: etapaDestinoId,
          p_nota: nota || null,
          p_motivo: motivo || null,
        })
      : await supabase.rpc('avanzar_negocio', {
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
            {origen?.nombre} <span className="text-slate-400">→</span> {destino?.nombre}
          </h2>
          {destino?.descripcion && (
            <p className="text-xs text-slate-500 mt-2">{destino.descripcion}</p>
          )}
        </div>

        <div className="px-6 py-4 space-y-2">

          {aplicables.length > 0 && (
            <>
              <p className="text-xs text-slate-500">
                {origen?.pregunta}
              </p>
              {aplicables.map((r) => (
                <label
                  key={r.id}
                  className={`block border rounded-md px-4 py-3 cursor-pointer ${
                    elegida === r.id ? 'border-marca-600 bg-marca-50' : 'border-slate-200 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex gap-3">
                    <input
                      type="radio" name="mover" className="mt-1"
                      checked={elegida === r.id}
                      onChange={() => { setElegida(r.id); setError('') }}
                    />
                    <div>
                      <p className="text-sm text-slate-900">{r.texto}</p>
                      <p className="text-xs text-slate-400 mt-0.5">
                        Queda registrado como respuesta del cliente y cuenta para la conversión
                        {r.revisar_en_dias ? ` · revisar en ${diasTexto(r.revisar_en_dias)}` : ''}
                      </p>
                    </div>
                  </div>
                </label>
              ))}
            </>
          )}

          {/* La salida sin trámite. Siempre disponible. */}
          <label
            className={`block border rounded-md px-4 py-3 cursor-pointer ${
              elegida === 'ajuste' ? 'border-marca-600 bg-marca-50' : 'border-slate-200 hover:bg-slate-50'
            }`}
          >
            <div className="flex gap-3">
              <input
                type="radio" name="mover" className="mt-1"
                checked={elegida === 'ajuste'}
                onChange={() => { setElegida('ajuste'); setError('') }}
              />
              <div>
                <p className="text-sm text-slate-900">
                  {aplicables.length > 0 ? 'Solo muévelo' : 'Mover a esta etapa'}
                </p>
                <p className="text-xs text-slate-400 mt-0.5">
                  Para cargar un negocio que ya venía andando o corregir una etapa mal puesta.
                  Queda anotado como ajuste, no como respuesta del cliente.
                </p>
              </div>
            </div>
          </label>

          {elegida === 'ajuste' && (
            <div className="pl-4 space-y-2 pt-1">
              <input
                value={nota} onChange={(e) => setNota(e.target.value)}
                placeholder="Por qué lo mueves (opcional)"
                className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
              />
              {exigeMotivo && (
                <select
                  value={motivo} onChange={(e) => setMotivo(e.target.value)}
                  className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm bg-white"
                >
                  <option value="">Motivo de pérdida (obligatorio)…</option>
                  {motivos.map((m) => <option key={m.id} value={m.id}>{m.texto}</option>)}
                </select>
              )}
              {faltantes.length > 0 && (
                <p className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-md px-3 py-2">
                  Para moverlo hacia adelante hace falta llenar: {faltantes.join(', ')}. La base
                  no lo deja pasar sin esos datos, aunque sea a mano. Complétalos en la ficha.
                  Devolverlo a una etapa anterior o pasarlo a Perdido sí se puede siempre.
                </p>
              )}
            </div>
          )}

          {elegida !== 'ajuste' && faltantes.length > 0 && (
            <p className="text-sm text-amber-800 bg-amber-50 border border-amber-200 rounded-md px-3 py-2">
              Para avanzar hace falta llenar: {faltantes.join(', ')}. Complétalos en la ficha.
              «Solo muévelo» tampoco lo deja pasar sin esos datos.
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
            disabled={guardando || faltantes.length > 0}
            className="px-4 py-2 text-sm font-medium text-white bg-marca-600 hover:bg-marca-700 disabled:opacity-40 rounded-md"
          >
            {guardando ? 'Moviendo…' : 'Mover'}
          </button>
        </div>
      </div>
    </div>
  )
}
