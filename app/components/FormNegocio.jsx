'use client'

import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { useSesion } from './Marco'
import { FUENTES, faltaAutorizacion } from '../../lib/reglas'

// Alta de un negocio. Entra siempre por la primera etapa activa (Contacto
// recibido, sql/10). La fuente se anota desde el alta: si es un referido, sin
// referidor y sin la autorización del cliente no se carga (auditoría A4).
export default function FormNegocio({ onCerrar, onCreado }) {
  const sesion = useSesion()
  const [vendedores, setVendedores] = useState([])
  const [etapas, setEtapas] = useState([])
  const [referidores, setReferidores] = useState([])
  const [datos, setDatos] = useState({
    nombre: '', persona: '', telefono: '', email: '', vendedor_id: '', etapa_id: '',
    fuente: '', referidor_id: '', autorizacion_fecha: '', autorizacion_medio: '',
  })
  const [error, setError] = useState('')
  const [guardando, setGuardando] = useState(false)

  useEffect(() => {
    supabase.from('perfiles').select('id, nombre').eq('activo', true).order('nombre')
      .then(({ data }) => setVendedores(data || []))
    supabase.from('etapas').select('id, nombre, orden').eq('tipo', 'activa').eq('activa', true)
      .order('orden')
      .then(({ data }) => setEtapas(data || []))
    supabase.from('referidores').select('id, nombre, tipo').eq('activo', true).order('nombre')
      .then(({ data }) => setReferidores(data || []))
  }, [])

  // Se deriva de la sesión en vez de copiarse al estado con un efecto: por
  // defecto queda a nombre de quien lo está creando, y se puede cambiar.
  const vendedorId = datos.vendedor_id || sesion?.perfil?.id || ''

  async function crear() {
    setError('')
    if (!datos.nombre.trim()) { setError('El nombre del negocio es obligatorio'); return }
    if (!vendedorId) { setError('Cada negocio tiene que tener un vendedor asignado'); return }
    const faltaAut = faltaAutorizacion(datos)
    if (faltaAut.length) { setError(`Para cargar un referido falta: ${faltaAut.join(', ')}`); return }
    setGuardando(true)

    const primera = etapas[0]
    if (!primera) { setError('No hay etapas configuradas'); setGuardando(false); return }

    // Siempre nace en la primera etapa y, si ya venía andando, se mueve con la
    // misma función que usa el kanban. Así el historial queda igual de completo
    // que si hubiera pasado por las etapas en su momento, y el embudo no se
    // queda con huecos.
    const { data: creado, error: err } = await supabase
      .from('contactos')
      .insert({
        nombre: datos.nombre.trim(),
        persona: datos.persona || null,
        telefono: datos.telefono || null,
        email: datos.email || null,
        fuente: datos.fuente || null,
        referidor_id: datos.fuente === 'Referido' ? datos.referidor_id || null : null,
        autorizacion_fecha: datos.fuente === 'Referido' ? datos.autorizacion_fecha || null : null,
        autorizacion_medio: datos.fuente === 'Referido' ? datos.autorizacion_medio.trim() || null : null,
        etapa_id: primera.id,
        vendedor_id: vendedorId,
      })
      .select('id')
      .single()

    if (err) { setGuardando(false); setError(err.message); return }

    const destino = datos.etapa_id || primera.id
    if (destino !== primera.id) {
      const { error: errMover } = await supabase.rpc('mover_negocio', {
        p_contacto: creado.id,
        p_etapa: destino,
        p_nota: 'Cargado en la etapa en la que ya venía',
        p_motivo: null,
      })
      if (errMover) {
        setGuardando(false)
        setError(`El negocio se creó, pero no se pudo dejar en esa etapa: ${errMover.message}`)
        return
      }
    }

    setGuardando(false)
    onCreado?.()
  }

  return (
    <div className="fixed inset-0 z-50 bg-slate-900/40 flex items-center justify-center p-4">
      <div className="bg-white rounded-lg border border-slate-200 w-full max-w-md">
        <div className="px-6 py-4 border-b border-slate-200">
          <h2 className="text-base font-semibold text-slate-900">Negocio nuevo</h2>
        </div>

        <div className="px-6 py-4 space-y-3">
          {[
            ['nombre', 'Negocio o empresa *'],
            ['persona', 'Persona con la que hablaste'],
            ['telefono', 'Teléfono'],
            ['email', 'Correo'],
          ].map(([campo, etiqueta]) => (
            <div key={campo}>
              <label className="block text-xs text-slate-500 mb-1">{etiqueta}</label>
              <input
                value={datos[campo]}
                onChange={(e) => setDatos({ ...datos, [campo]: e.target.value })}
                className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
              />
            </div>
          ))}

          <div>
            <label className="block text-xs text-slate-500 mb-1">¿De dónde vino?</label>
            <select
              value={datos.fuente}
              onChange={(e) => setDatos({ ...datos, fuente: e.target.value })}
              className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm bg-white"
            >
              <option value="">Elige…</option>
              {FUENTES.map((f) => <option key={f} value={f}>{f}</option>)}
            </select>
          </div>

          {datos.fuente === 'Referido' && (
            <div className="border border-slate-200 rounded-md p-3 space-y-3 bg-slate-50">
              <div>
                <label className="block text-xs text-slate-500 mb-1">Quién lo refirió *</label>
                <select
                  value={datos.referidor_id}
                  onChange={(e) => setDatos({ ...datos, referidor_id: e.target.value })}
                  className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm bg-white"
                >
                  <option value="">Elige…</option>
                  {referidores.map((r) => (
                    <option key={r.id} value={r.id}>{r.nombre} · {r.tipo}</option>
                  ))}
                </select>
                {referidores.length === 0 && (
                  <p className="text-xs text-slate-400 mt-1">Primero agrégalo en Referidores.</p>
                )}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Fecha de la autorización *</label>
                  <input
                    type="date" value={datos.autorizacion_fecha}
                    onChange={(e) => setDatos({ ...datos, autorizacion_fecha: e.target.value })}
                    className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-slate-500 mb-1">Cómo la dio *</label>
                  <input
                    value={datos.autorizacion_medio}
                    onChange={(e) => setDatos({ ...datos, autorizacion_medio: e.target.value })}
                    placeholder="Ej.: correo del contador"
                    className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm"
                  />
                </div>
              </div>
              <p className="text-xs text-slate-400">
                El cliente tiene que haberle dado permiso al referidor para pasarnos sus datos.
                Sin permiso, no se carga.
              </p>
            </div>
          )}

          <div>
            <label className="block text-xs text-slate-500 mb-1">Vendedor asignado *</label>
            <select
              value={vendedorId}
              onChange={(e) => setDatos({ ...datos, vendedor_id: e.target.value })}
              className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm bg-white"
            >
              <option value="">Elige…</option>
              {vendedores.map((v) => <option key={v.id} value={v.id}>{v.nombre}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-xs text-slate-500 mb-1">¿En qué etapa está hoy?</label>
            <select
              value={datos.etapa_id || (etapas[0]?.id ?? '')}
              onChange={(e) => setDatos({ ...datos, etapa_id: e.target.value })}
              className="w-full border border-slate-300 rounded-md px-3 py-2 text-sm bg-white"
            >
              {etapas.map((e) => (
                <option key={e.id} value={e.id}>{e.orden}. {e.nombre}</option>
              ))}
            </select>
            <p className="text-xs text-slate-400 mt-1">
              Déjalo en la primera si es un contacto nuevo. Si ya venía andando, elige dónde está
              y el sistema anota por dónde pasó.
            </p>
          </div>

          {error && (
            <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">{error}</p>
          )}
        </div>

        <div className="px-6 py-4 border-t border-slate-200 flex justify-end gap-2">
          <button onClick={onCerrar} className="px-4 py-2 text-sm text-slate-600">Cancelar</button>
          <button
            onClick={crear} disabled={guardando}
            className="px-4 py-2 text-sm font-medium text-white bg-marca-600 hover:bg-marca-700 disabled:opacity-50 rounded-md"
          >
            {guardando ? 'Creando…' : 'Crear'}
          </button>
        </div>
      </div>
    </div>
  )
}
