'use client'

import { useCallback, useEffect, useState } from 'react'
import Marco, { useSesion } from '../components/Marco'
import { supabase } from '../../lib/supabaseClient'
import { calcularMeta, MODULOS } from '../../lib/reglas'
import { numero, porcentaje } from '../../lib/formato'

export default function ConfiguracionPage() {
  return (
    <Marco titulo="Configuración">
      <Configuracion />
    </Marco>
  )
}

function Configuracion() {
  const sesion = useSesion()
  const [etapas, setEtapas] = useState([])
  const [respuestas, setRespuestas] = useState([])
  const [motivos, setMotivos] = useState([])
  const [perfiles, setPerfiles] = useState([])
  const [equipos, setEquipos] = useState([])
  const [meta, setMeta] = useState(null)
  const [aviso, setAviso] = useState('')
  const [error, setError] = useState('')

  const cargar = useCallback(() => {
    return Promise.all([
      supabase.from('etapas').select('*').order('orden'),
      supabase.from('respuestas_etapa').select('*').order('orden'),
      supabase.from('motivos_perdida').select('*').order('orden'),
      supabase.from('perfiles').select('*').order('nombre'),
      supabase.from('equipos').select('*').order('nombre'),
      supabase.from('metas').select('*').eq('ambito', 'global').maybeSingle(),
    ]).then(([e, r, m, p, eq, mt]) => {
      setEtapas(e.data || [])
      setRespuestas(r.data || [])
      setMotivos(m.data || [])
      setPerfiles(p.data || [])
      setEquipos(eq.data || [])
      setMeta(mt.data || null)
    })
  }, [])

  useEffect(() => { cargar() }, [cargar])

  function reportar(err, textoOk) {
    if (err) { setError(err.message); setAviso('') }
    else { setAviso(textoOk); setError('') }
  }

  if (sesion && !sesion.esSuper) {
    return (
      <p className="text-sm text-slate-500">
        Solo el administrador puede cambiar la configuración del proceso.
      </p>
    )
  }

  const vendedoresActivos = perfiles.filter((p) => p.activo).length || 1
  const cuenta = calcularMeta({
    etapas,
    cierresMes: meta?.cierres_mes ?? 10,
    diasHabiles: meta?.dias_habiles ?? 22,
    vendedores: vendedoresActivos,
  })

  return (
    <div className="space-y-8">
      {(aviso || error) && (
        <div className="sticky top-2 z-10">
          {aviso && <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-md px-3 py-2">{aviso}</p>}
          {error && <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">{error}</p>}
        </div>
      )}

      {/* ---------------- Metas ---------------- */}
      <Seccion titulo="Metas" nota="La meta diaria sale de la cadena de conversión: no se escribe, se calcula.">
        <div className="grid sm:grid-cols-3 gap-4">
          <NumeroCampo
            etiqueta="Cierres al mes" valor={meta?.cierres_mes ?? 10}
            alCambiar={(v) => setMeta({ ...meta, cierres_mes: v })}
          />
          <NumeroCampo
            etiqueta="Días hábiles al mes" valor={meta?.dias_habiles ?? 22}
            alCambiar={(v) => setMeta({ ...meta, dias_habiles: v })}
          />
          <div>
            <p className="text-xs text-slate-500 mb-1">Vendedores activos</p>
            <p className="text-sm text-slate-900 py-1.5">{vendedoresActivos}</p>
          </div>
        </div>

        <div className="bg-slate-50 border border-slate-200 rounded-md p-4 mt-4 text-sm space-y-1">
          <p className="text-slate-600">
            Cadena de conversión:{' '}
            {etapas.filter((e) => e.tipo === 'activa').map((e) => porcentaje(e.conversion_esperada, 0)).join(' × ')}
            {' '}= <span className="text-slate-900 font-medium">{porcentaje(cuenta.cadena * 100, 1)}</span> de punta a punta
          </p>
          <p className="text-slate-600">
            Para {meta?.cierres_mes ?? 10} cierres hacen falta{' '}
            <span className="text-slate-900 font-medium">{numero(cuenta.contactosMes)}</span> contactos nuevos al mes
          </p>
          <p className="text-slate-600">
            Meta diaria por vendedor:{' '}
            <span className="text-slate-900 font-medium">{cuenta.contactosDia ?? '—'}</span>
            {' '}contactos nuevos
          </p>
          <p className="text-xs text-slate-400 pt-1">
            Con más vendedores la meta por persona baja: los 129 contactos se reparten, no se multiplican.
          </p>
        </div>

        <button
          onClick={async () => {
            const payload = {
              ambito: 'global',
              cierres_mes: Number(meta?.cierres_mes ?? 10),
              dias_habiles: Number(meta?.dias_habiles ?? 22),
              contactos_dia: Math.max(1, Math.round(cuenta.contactosDia ?? 6)),
            }
            const { error: err } = meta?.id
              ? await supabase.from('metas').update(payload).eq('id', meta.id)
              : await supabase.from('metas').insert(payload)
            reportar(err, 'Metas guardadas')
            cargar()
          }}
          className="mt-4 text-sm px-4 py-2 rounded-md bg-marca-600 text-white hover:bg-marca-700"
        >
          Guardar metas
        </button>
      </Seccion>

      {/* ---------------- Etapas ---------------- */}
      <Seccion titulo="Etapas" nota="Los plazos y las conversiones de aquí son estimados. Cámbialos en cuanto midas los reales.">
        <div className="space-y-4">
          {etapas.map((e) => (
            <div key={e.id} className="border border-slate-200 rounded-md p-4">
              <div className="grid sm:grid-cols-4 gap-3">
                <div className="sm:col-span-2">
                  <Etiqueta>Nombre</Etiqueta>
                  <input
                    value={e.nombre}
                    onChange={(ev) => setEtapas(etapas.map((x) => x.id === e.id ? { ...x, nombre: ev.target.value } : x))}
                    className={entrada}
                  />
                </div>
                <div>
                  <Etiqueta>Plazo (días)</Etiqueta>
                  <input
                    type="number" value={e.sla_dias}
                    onChange={(ev) => setEtapas(etapas.map((x) => x.id === e.id ? { ...x, sla_dias: ev.target.value } : x))}
                    className={entrada}
                  />
                </div>
                <div>
                  <Etiqueta>Conversión esperada (%)</Etiqueta>
                  <input
                    type="number" value={e.conversion_esperada} disabled={e.tipo !== 'activa'}
                    onChange={(ev) => setEtapas(etapas.map((x) => x.id === e.id ? { ...x, conversion_esperada: ev.target.value } : x))}
                    className={entrada}
                  />
                </div>
                <div className="sm:col-span-4">
                  <Etiqueta>El cliente está aquí cuando…</Etiqueta>
                  <input
                    value={e.descripcion || ''}
                    onChange={(ev) => setEtapas(etapas.map((x) => x.id === e.id ? { ...x, descripcion: ev.target.value } : x))}
                    className={entrada}
                  />
                </div>
                <div className="sm:col-span-2">
                  <Etiqueta>Acción obligatoria</Etiqueta>
                  <input
                    value={e.accion_obligatoria || ''}
                    onChange={(ev) => setEtapas(etapas.map((x) => x.id === e.id ? { ...x, accion_obligatoria: ev.target.value } : x))}
                    className={entrada}
                  />
                </div>
                <div className="sm:col-span-2">
                  <Etiqueta>Pregunta de avance</Etiqueta>
                  <input
                    value={e.pregunta || ''}
                    onChange={(ev) => setEtapas(etapas.map((x) => x.id === e.id ? { ...x, pregunta: ev.target.value } : x))}
                    className={entrada}
                  />
                </div>
              </div>

              {/* Respuestas de esta etapa */}
              {e.tipo === 'activa' && (
                <div className="mt-4 pt-4 border-t border-slate-100">
                  <p className="text-xs text-slate-500 mb-2">Respuestas posibles y a dónde llevan</p>
                  <div className="space-y-2">
                    {respuestas.filter((r) => r.etapa_id === e.id).map((r) => (
                      <div key={r.id} className="grid sm:grid-cols-12 gap-2 items-center">
                        <input
                          value={r.texto}
                          onChange={(ev) => setRespuestas(respuestas.map((x) => x.id === r.id ? { ...x, texto: ev.target.value } : x))}
                          className={`${entrada} sm:col-span-4`}
                        />
                        <select
                          value={r.efecto}
                          onChange={(ev) => setRespuestas(respuestas.map((x) => x.id === r.id ? { ...x, efecto: ev.target.value } : x))}
                          className={`${entrada} sm:col-span-2 bg-white`}
                        >
                          <option value="avanza">Avanza</option>
                          <option value="se_queda">Se queda</option>
                          <option value="perdido">Perdido</option>
                        </select>
                        {r.efecto === 'perdido' ? (
                          <select
                            value={r.motivo_perdida_id || ''}
                            onChange={(ev) => setRespuestas(respuestas.map((x) => x.id === r.id ? { ...x, motivo_perdida_id: ev.target.value } : x))}
                            className={`${entrada} sm:col-span-4 bg-white`}
                          >
                            <option value="">Motivo…</option>
                            {motivos.map((m) => <option key={m.id} value={m.id}>{m.texto}</option>)}
                          </select>
                        ) : (
                          <input
                            value={r.accion_sugerida || ''} placeholder="Qué hace el vendedor"
                            onChange={(ev) => setRespuestas(respuestas.map((x) => x.id === r.id ? { ...x, accion_sugerida: ev.target.value } : x))}
                            className={`${entrada} sm:col-span-4`}
                          />
                        )}
                        <input
                          type="number" value={r.revisar_en_dias ?? ''} placeholder="Revisar en"
                          onChange={(ev) => setRespuestas(respuestas.map((x) => x.id === r.id ? { ...x, revisar_en_dias: ev.target.value } : x))}
                          className={`${entrada} sm:col-span-1`}
                        />
                        <button
                          onClick={async () => {
                            const { error: err } = await supabase.from('respuestas_etapa').delete().eq('id', r.id)
                            reportar(err, 'Respuesta eliminada'); cargar()
                          }}
                          className="sm:col-span-1 text-xs text-slate-400 hover:text-red-700"
                        >
                          Quitar
                        </button>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={async () => {
                      const { error: err } = await supabase.from('respuestas_etapa').insert({
                        etapa_id: e.id, texto: 'Respuesta nueva', efecto: 'se_queda',
                        orden: respuestas.filter((r) => r.etapa_id === e.id).length + 1,
                      })
                      reportar(err, 'Respuesta agregada'); cargar()
                    }}
                    className="mt-2 text-xs text-marca-700 hover:underline"
                  >
                    + Agregar respuesta
                  </button>
                </div>
              )}
            </div>
          ))}
        </div>

        <button
          onClick={async () => {
            for (const e of etapas) {
              const { error: err } = await supabase.from('etapas').update({
                nombre: e.nombre,
                descripcion: e.descripcion,
                accion_obligatoria: e.accion_obligatoria,
                sla_dias: Number(e.sla_dias),
                pregunta: e.pregunta,
                conversion_esperada: Number(e.conversion_esperada),
              }).eq('id', e.id)
              if (err) { reportar(err); return }
            }
            for (const r of respuestas) {
              const { error: err } = await supabase.from('respuestas_etapa').update({
                texto: r.texto,
                efecto: r.efecto,
                accion_sugerida: r.efecto === 'perdido' ? null : r.accion_sugerida,
                revisar_en_dias: r.revisar_en_dias === '' ? null : r.revisar_en_dias,
                motivo_perdida_id: r.efecto === 'perdido' ? (r.motivo_perdida_id || null) : null,
              }).eq('id', r.id)
              if (err) { reportar(err); return }
            }
            reportar(null, 'Etapas y respuestas guardadas'); cargar()
          }}
          className="mt-4 text-sm px-4 py-2 rounded-md bg-marca-600 text-white hover:bg-marca-700"
        >
          Guardar etapas y respuestas
        </button>
      </Seccion>

      {/* ---------------- Vendedores y equipos ---------------- */}
      <Seccion
        titulo="Vendedores"
        nota="La cuenta se crea antes en Supabase > Authentication > Users. Aquí se le da el perfil, que es lo que abre la puerta."
      >
        <AltaVendedor equipos={equipos} alTerminar={(err) => { reportar(err, 'Vendedor dado de alta'); cargar() }} />

        <table className="w-full text-sm mt-4">
          <thead className="text-slate-500">
            <tr>
              <th className="text-left font-medium py-2">Nombre</th>
              <th className="text-left font-medium py-2">Correo</th>
              <th className="text-left font-medium py-2">Rol</th>
              <th className="text-left font-medium py-2">Equipo</th>
              <th className="text-left font-medium py-2">Activo</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {perfiles.map((p) => (
              <tr key={p.id}>
                <td className="py-2">{p.nombre}</td>
                <td className="py-2 text-slate-500">{p.email}</td>
                <td className="py-2">
                  <select
                    value={p.rol}
                    onChange={async (ev) => {
                      const { error: err } = await supabase.from('perfiles').update({ rol: ev.target.value }).eq('id', p.id)
                      reportar(err, 'Rol actualizado'); cargar()
                    }}
                    className="border border-slate-300 rounded px-2 py-1 text-sm bg-white"
                  >
                    <option value="vendedor">vendedor</option>
                    <option value="jefe">jefe</option>
                    <option value="super">super</option>
                  </select>
                </td>
                <td className="py-2">
                  <select
                    value={p.equipo_id || ''}
                    onChange={async (ev) => {
                      const { error: err } = await supabase.from('perfiles')
                        .update({ equipo_id: ev.target.value || null }).eq('id', p.id)
                      reportar(err, 'Equipo actualizado'); cargar()
                    }}
                    className="border border-slate-300 rounded px-2 py-1 text-sm bg-white"
                  >
                    <option value="">Sin equipo</option>
                    {equipos.map((eq) => <option key={eq.id} value={eq.id}>{eq.nombre}</option>)}
                  </select>
                </td>
                <td className="py-2">
                  <input
                    type="checkbox" checked={p.activo}
                    onChange={async (ev) => {
                      const { error: err } = await supabase.from('perfiles')
                        .update({ activo: ev.target.checked }).eq('id', p.id)
                      reportar(err, 'Estado actualizado'); cargar()
                    }}
                  />
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Seccion>

      <Seccion titulo="Equipos" nota="Un jefe ve los negocios de los vendedores de su equipo. Sin equipos, cada quien ve lo suyo.">
        <NuevoEquipo alTerminar={(err) => { reportar(err, 'Equipo creado'); cargar() }} />
        <ul className="mt-3 space-y-1">
          {equipos.map((eq) => (
            <li key={eq.id} className="text-sm text-slate-700">
              {eq.nombre}
              <span className="text-slate-400 text-xs">
                {' · '}{perfiles.filter((p) => p.equipo_id === eq.id).length} integrantes
              </span>
            </li>
          ))}
          {equipos.length === 0 && <li className="text-sm text-slate-400">Todavía no hay equipos.</li>}
        </ul>
      </Seccion>

      {/* ---------------- Motivos de pérdida ---------------- */}
      <Seccion titulo="Motivos de pérdida" nota="Lista cerrada a propósito. Un motivo 'Otro' con el 40% de las pérdidas adentro no se puede corregir.">
        <ul className="space-y-2">
          {motivos.map((m) => (
            <li key={m.id} className="flex items-center gap-2">
              <input
                value={m.texto}
                onChange={(ev) => setMotivos(motivos.map((x) => x.id === m.id ? { ...x, texto: ev.target.value } : x))}
                onBlur={async () => {
                  const { error: err } = await supabase.from('motivos_perdida')
                    .update({ texto: m.texto }).eq('id', m.id)
                  reportar(err, 'Motivo actualizado')
                }}
                className={`${entrada} flex-1`}
              />
              <label className="text-xs text-slate-500 flex items-center gap-1">
                <input
                  type="checkbox" checked={m.activo}
                  onChange={async (ev) => {
                    const { error: err } = await supabase.from('motivos_perdida')
                      .update({ activo: ev.target.checked }).eq('id', m.id)
                    reportar(err, 'Motivo actualizado'); cargar()
                  }}
                />
                activo
              </label>
            </li>
          ))}
        </ul>
      </Seccion>

      <Seccion titulo="Módulos que se ofrecen" nota="Los que aparecen en la ficha del negocio. Están en lib/reglas.js.">
        <p className="text-sm text-slate-600">{MODULOS.join(' · ')}</p>
      </Seccion>
    </div>
  )
}

const entrada = 'w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm'

function Etiqueta({ children }) {
  return <label className="block text-xs text-slate-500 mb-1">{children}</label>
}

function NumeroCampo({ etiqueta, valor, alCambiar }) {
  return (
    <div>
      <Etiqueta>{etiqueta}</Etiqueta>
      <input type="number" value={valor} onChange={(e) => alCambiar(e.target.value)} className={entrada} />
    </div>
  )
}

function Seccion({ titulo, nota, children }) {
  return (
    <section className="bg-white border border-slate-200 rounded-lg p-5">
      <h2 className="text-sm font-medium text-slate-900">{titulo}</h2>
      {nota && <p className="text-xs text-slate-400 mt-1 mb-4">{nota}</p>}
      {children}
    </section>
  )
}

function AltaVendedor({ equipos, alTerminar }) {
  const [datos, setDatos] = useState({ email: '', nombre: '', rol: 'vendedor', equipo: '' })
  const [ocupado, setOcupado] = useState(false)

  return (
    <div className="grid sm:grid-cols-5 gap-2 items-end">
      <div className="sm:col-span-2">
        <Etiqueta>Correo de la cuenta</Etiqueta>
        <input value={datos.email} onChange={(e) => setDatos({ ...datos, email: e.target.value })} className={entrada} />
      </div>
      <div>
        <Etiqueta>Nombre</Etiqueta>
        <input value={datos.nombre} onChange={(e) => setDatos({ ...datos, nombre: e.target.value })} className={entrada} />
      </div>
      <div>
        <Etiqueta>Rol</Etiqueta>
        <select value={datos.rol} onChange={(e) => setDatos({ ...datos, rol: e.target.value })} className={`${entrada} bg-white`}>
          <option value="vendedor">vendedor</option>
          <option value="jefe">jefe</option>
          <option value="super">super</option>
        </select>
      </div>
      <div className="flex gap-2">
        <select value={datos.equipo} onChange={(e) => setDatos({ ...datos, equipo: e.target.value })} className={`${entrada} bg-white`}>
          <option value="">Sin equipo</option>
          {equipos.map((eq) => <option key={eq.id} value={eq.id}>{eq.nombre}</option>)}
        </select>
        <button
          disabled={ocupado}
          onClick={async () => {
            setOcupado(true)
            const { error } = await supabase.rpc('alta_vendedor', {
              p_email: datos.email, p_nombre: datos.nombre,
              p_rol: datos.rol, p_equipo: datos.equipo || null,
            })
            setOcupado(false)
            if (!error) setDatos({ email: '', nombre: '', rol: 'vendedor', equipo: '' })
            alTerminar(error)
          }}
          className="text-sm px-3 py-1.5 rounded-md bg-marca-600 text-white hover:bg-marca-700 disabled:opacity-50 whitespace-nowrap"
        >
          Dar de alta
        </button>
      </div>
    </div>
  )
}

function NuevoEquipo({ alTerminar }) {
  const [nombre, setNombre] = useState('')
  return (
    <div className="flex gap-2">
      <input
        value={nombre} onChange={(e) => setNombre(e.target.value)}
        placeholder="Nombre del equipo" className={`${entrada} max-w-xs`}
      />
      <button
        onClick={async () => {
          if (!nombre.trim()) return
          const { error } = await supabase.from('equipos').insert({ nombre: nombre.trim() })
          if (!error) setNombre('')
          alTerminar(error)
        }}
        className="text-sm px-3 py-1.5 rounded-md border border-slate-300 hover:bg-slate-50"
      >
        Crear equipo
      </button>
    </div>
  )
}
