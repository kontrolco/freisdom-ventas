'use client'

import { useCallback, useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { MODULOS, CONTROL_ACTUAL, TIPOS_ACTIVIDAD, FUENTES, PISO_ARRANQUE, faltaAutorizacion, mensajeBase } from '../../lib/reglas'
import { fecha, fechaHora, diasTexto, pesos } from '../../lib/formato'
import { useSesion } from './Marco'
import DialogoAvance from './DialogoAvance'
import DialogoMover from './DialogoMover'
import AsistenteNegocio from './AsistenteNegocio'

// El POPUP de la pantalla de Contactos: la ficha del negocio con el botón de
// registrar actividad ya precargado con ese contacto.
export default function ModalNegocio({ negocioId, onCerrar, onCambio }) {
  const sesion = useSesion()
  const [negocio, setNegocio] = useState(null)
  const [actividades, setActividades] = useState([])
  const [avances, setAvances] = useState([])
  const [vendedores, setVendedores] = useState([])
  const [motivos, setMotivos] = useState([])
  const [borrador, setBorrador] = useState(null)
  const [mensaje, setMensaje] = useState('')
  const [error, setError] = useState('')
  const [moviendo, setMoviendo] = useState(false)
  const [etapas, setEtapas] = useState([])
  const [destinoDirecto, setDestinoDirecto] = useState(null)
  const [perdiendo, setPerdiendo] = useState(false)
  const [motivoElegido, setMotivoElegido] = useState('')
  const [referidores, setReferidores] = useState([])
  const [producto, setProducto] = useState(null)

  // Actividad nueva: el contacto ya viene fijo, el vendedor arranca en quien
  // está usando la herramienta pero se puede cambiar (los dos son obligatorios).
  const [act, setAct] = useState({ tipo: 'Llamada', vendedor_id: '', nota: '' })

  const cargar = useCallback(() => {
    return Promise.all([
      supabase.from('v_negocios').select('*').eq('id', negocioId).maybeSingle(),
      supabase
        .from('actividades')
        .select('*, vendedor:perfiles(nombre)')
        .eq('contacto_id', negocioId)
        .order('fecha', { ascending: false })
        .limit(50),
      supabase
        .from('avances')
        .select('*, etapa:etapas!avances_etapa_id_fkey(nombre)')
        .eq('contacto_id', negocioId)
        .order('creado_en', { ascending: false })
        .limit(50),
    ]).then(([{ data: n }, { data: a }, { data: av }]) => {
      setNegocio(n)
      setBorrador(n ? { ...n } : null)
      setActividades(a || [])
      setAvances(av || [])
    })
  }, [negocioId])

  useEffect(() => { cargar() }, [cargar])

  useEffect(() => {
    supabase.from('perfiles').select('id, nombre').eq('activo', true).order('nombre')
      .then(({ data }) => setVendedores(data || []))
    supabase.from('motivos_perdida').select('id, texto').eq('activo', true).order('orden')
      .then(({ data }) => setMotivos(data || []))
    supabase.from('etapas').select('id, nombre, orden').eq('activa', true).order('orden')
      .then(({ data }) => setEtapas(data || []))
    supabase.from('referidores').select('id, nombre, tipo, cobra_comision').eq('activo', true).order('nombre')
      .then(({ data }) => setReferidores(data || []))
    // El precio de lista sale de la base (sql/10), no del código.
    supabase.from('productos').select('*').eq('activo', true).order('creado_en').limit(1)
      .then(({ data }) => setProducto(data?.[0] || null))
  }, [])

  // El vendedor arranca en quien está usando la herramienta, pero se deriva en
  // vez de copiarse al estado: así no hace falta un efecto que lo sincronice
  // cuando llega la sesión, y sigue pudiéndose cambiar a mano.
  const vendedorActividad = act.vendedor_id || sesion?.perfil?.id || ''

  async function guardarDatos() {
    setError(''); setMensaje('')
    const faltaAut = faltaAutorizacion(borrador)
    if (faltaAut.length) { setError(`Para un referido falta: ${faltaAut.join(', ')}`); return }
    const vacioANull = (v) => (v === '' || v === undefined ? null : v)
    const arranque = vacioANull(borrador.tarifa_arranque)
    if (arranque !== null && Number(arranque) < PISO_ARRANQUE) {
      setError('La tarifa de arranque no puede quedar por debajo del piso de 1.000.000')
      return
    }
    const { error: err } = await supabase
      .from('contactos')
      .update({
        nombre: borrador.nombre,
        persona: borrador.persona,
        cargo: borrador.cargo,
        email: borrador.email,
        telefono: borrador.telefono,
        valor: borrador.valor === '' ? null : borrador.valor,
        modulos: borrador.modulos || [],
        cantidad_activos: borrador.cantidad_activos === '' ? null : borrador.cantidad_activos,
        control_actual: borrador.control_actual || null,
        notas: borrador.notas,
        fuente: borrador.fuente || null,
        // La evidencia del referido (A4, A6) se guarda tal cual aunque la
        // fuente cambie: cambiar la fuente no la borra. Para borrarla está el
        // botón «Borrar datos del referido», que es una decisión explícita.
        referidor_id: vacioANull(borrador.referidor_id),
        autorizacion_fecha: vacioANull(borrador.autorizacion_fecha),
        autorizacion_medio: vacioANull(borrador.autorizacion_medio),
        referidor_no_es_revisor: borrador.referidor_no_es_revisor ?? null,
        comision_revelada_fecha: vacioANull(borrador.comision_revelada_fecha),
        tarifa_arranque: vacioANull(borrador.tarifa_arranque),
        mensualidad: vacioANull(borrador.mensualidad),
      })
      .eq('id', negocioId)
    if (err) { setError(mensajeBase(err)); return }
    setMensaje('Datos guardados')
    await cargar()
    onCambio?.()
  }

  async function registrarActividad() {
    setError(''); setMensaje('')
    if (!vendedorActividad) { setError('Elige el vendedor que hizo la actividad'); return }
    const { error: err } = await supabase.from('actividades').insert({
      contacto_id: negocioId,
      vendedor_id: vendedorActividad,
      tipo: act.tipo,
      nota: act.nota || null,
    })
    if (err) { setError(err.message); return }
    setAct((a) => ({ ...a, nota: '' }))
    setMensaje('Actividad registrada')
    await cargar()
    onCambio?.()
  }

  async function marcarPerdido() {
    setError('')
    if (!motivoElegido) { setError('El motivo de pérdida es obligatorio'); return }
    const { error: err } = await supabase.rpc('marcar_perdido', {
      p_contacto: negocioId, p_motivo: motivoElegido,
    })
    if (err) { setError(err.message); return }
    setPerdiendo(false)
    await cargar()
    onCambio?.()
  }

  if (!negocio || !borrador) {
    return (
      <div className="fixed inset-0 z-40 bg-slate-900/40 flex items-center justify-center p-4">
        <div className="bg-white rounded-lg p-8 text-sm text-slate-500">Cargando…</div>
      </div>
    )
  }

  const terminal = negocio.etapa_tipo !== 'activa'
  const referidor = referidores.find((r) => r.id === borrador.referidor_id)
  // Datos de referido guardados en un negocio que ya no dice «Referido».
  const evidenciaReferido = borrador.fuente !== 'Referido' && Boolean(
    borrador.referidor_id || borrador.autorizacion_fecha || borrador.autorizacion_medio
    || borrador.referidor_no_es_revisor || borrador.comision_revelada_fecha
  )

  return (
    <>
      <div className="fixed inset-0 z-40 bg-slate-900/40 flex items-start justify-center p-4 overflow-y-auto">
        <div className="bg-white rounded-lg border border-slate-200 w-full max-w-3xl my-8">

          {/* Cabecera */}
          <div className="px-6 py-4 border-b border-slate-200 flex items-start gap-4">
            <div className="flex-1">
              <h2 className="text-lg font-semibold text-slate-900">{negocio.nombre}</h2>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span className={`text-xs px-2 py-1 rounded-md ${
                  negocio.etapa_tipo === 'ganado' ? 'bg-emerald-50 text-emerald-700'
                  : negocio.etapa_tipo === 'perdido' ? 'bg-slate-100 text-slate-600'
                  : 'bg-marca-50 text-marca-700'
                }`}>
                  {negocio.etapa_nombre}
                </span>
                <span className={`text-xs px-2 py-1 rounded-md ${
                  negocio.en_riesgo ? 'bg-red-50 text-red-700' : 'text-slate-500'
                }`}>
                  {diasTexto(negocio.dias_en_etapa)} en etapa
                  {negocio.en_riesgo ? ` · pasó el plazo de ${negocio.sla_dias}` : ''}
                </span>
                <span className="text-xs text-slate-500">{negocio.vendedor_nombre}</span>
              </div>
              {negocio.motivo_perdida && (
                <p className="text-xs text-red-700 mt-2">Motivo: {negocio.motivo_perdida}</p>
              )}
            </div>
            <button onClick={onCerrar} className="text-slate-400 hover:text-slate-700 text-xl leading-none">×</button>
          </div>

          <div className="px-6 py-4 grid md:grid-cols-2 gap-6">

            {/* Datos del negocio */}
            <section>
              <h3 className="text-sm font-medium text-slate-900 mb-3">Datos</h3>
              <div className="space-y-3">
                <Campo etiqueta="Negocio" valor={borrador.nombre}
                  alCambiar={(v) => setBorrador({ ...borrador, nombre: v })} />
                <Campo etiqueta="Persona" valor={borrador.persona}
                  alCambiar={(v) => setBorrador({ ...borrador, persona: v })} />
                <Campo etiqueta="Cargo" valor={borrador.cargo}
                  alCambiar={(v) => setBorrador({ ...borrador, cargo: v })} />
                <Campo etiqueta="Teléfono" valor={borrador.telefono}
                  alCambiar={(v) => setBorrador({ ...borrador, telefono: v })} />
                <Campo etiqueta="Correo" valor={borrador.email}
                  alCambiar={(v) => setBorrador({ ...borrador, email: v })} />

                <div>
                  <label className="block text-xs text-slate-500 mb-1">
                    De dónde vino · obligatorio desde la Reunión
                  </label>
                  <select
                    value={borrador.fuente || ''}
                    onChange={(e) => setBorrador({ ...borrador, fuente: e.target.value })}
                    className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm bg-white"
                  >
                    <option value="">—</option>
                    {FUENTES.map((f) => <option key={f} value={f}>{f}</option>)}
                  </select>
                </div>

                {evidenciaReferido && (
                  <div className="text-xs text-amber-800 bg-amber-50 border border-amber-200 rounded-md px-3 py-2 space-y-2">
                    <p>
                      Este negocio tiene datos de referido guardados
                      {borrador.referidor_id ? `: ${referidor?.nombre || negocio.referidor_nombre || 'referidor'}` : ''}
                      {borrador.autorizacion_fecha ? ` · autorización del ${borrador.autorizacion_fecha}` : ''}.
                      Se conservan aunque cambies la fuente: son la prueba del permiso del cliente.
                      Bórralos solo si se anotaron por error.
                    </p>
                    <button
                      type="button"
                      onClick={() => setBorrador({
                        ...borrador,
                        referidor_id: null,
                        autorizacion_fecha: null,
                        autorizacion_medio: null,
                        referidor_no_es_revisor: null,
                        comision_revelada_fecha: null,
                      })}
                      className="underline text-amber-900"
                    >
                      Borrar datos del referido (se aplica al guardar)
                    </button>
                  </div>
                )}

                {borrador.fuente === 'Referido' && (
                  <div className="border border-slate-200 rounded-md p-3 space-y-3 bg-slate-50">
                    <div>
                      <label className="block text-xs text-slate-500 mb-1">Quién lo refirió *</label>
                      <select
                        value={borrador.referidor_id || ''}
                        onChange={(e) => setBorrador({ ...borrador, referidor_id: e.target.value })}
                        className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm bg-white"
                      >
                        <option value="">Elige…</option>
                        {referidores.map((r) => (
                          <option key={r.id} value={r.id}>{r.nombre} · {r.tipo}</option>
                        ))}
                        {/* Si el referidor ya no está activo, que siga saliendo su nombre. */}
                        {borrador.referidor_id && !referidor && (
                          <option value={borrador.referidor_id}>{negocio.referidor_nombre || 'Referidor'}</option>
                        )}
                      </select>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-slate-500 mb-1">Autorización del cliente *</label>
                        <input
                          type="date" value={borrador.autorizacion_fecha || ''}
                          onChange={(e) => setBorrador({ ...borrador, autorizacion_fecha: e.target.value })}
                          className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
                        />
                      </div>
                      <Campo etiqueta="Cómo la dio *" valor={borrador.autorizacion_medio}
                        alCambiar={(v) => setBorrador({ ...borrador, autorizacion_medio: v })} />
                    </div>
                    {referidor?.cobra_comision && (
                      <div className="grid grid-cols-2 gap-3">
                        <label className="flex items-center gap-2 text-xs text-slate-600">
                          <input
                            type="checkbox" checked={!!borrador.referidor_no_es_revisor}
                            onChange={(e) => setBorrador({ ...borrador, referidor_no_es_revisor: e.target.checked })}
                          />
                          Declaró que no es revisor fiscal de esta empresa
                        </label>
                        <div>
                          <label className="block text-xs text-slate-500 mb-1">Comisión revelada al cliente</label>
                          <input
                            type="date" value={borrador.comision_revelada_fecha || ''}
                            onChange={(e) => setBorrador({ ...borrador, comision_revelada_fecha: e.target.value })}
                            className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                )}

                <div>
                  <div className="flex items-baseline justify-between mb-1">
                    <label className="block text-xs text-slate-500">
                      Precio · obligatorio desde Propuesta
                    </label>
                    {producto && (
                      <button
                        type="button"
                        onClick={() => setBorrador({
                          ...borrador,
                          tarifa_arranque: producto.arranque_lista,
                          mensualidad: producto.mensualidad,
                        })}
                        className="text-xs text-marca-700 underline"
                      >
                        Usar precio de lista
                      </button>
                    )}
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <input
                      type="number" value={borrador.tarifa_arranque ?? ''} placeholder="Arranque"
                      onChange={(e) => setBorrador({ ...borrador, tarifa_arranque: e.target.value })}
                      className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
                    />
                    <input
                      type="number" value={borrador.mensualidad ?? ''} placeholder="Mensualidad"
                      onChange={(e) => setBorrador({ ...borrador, mensualidad: e.target.value })}
                      className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
                    />
                  </div>
                  {producto && (
                    <p className="text-xs text-slate-400 mt-1">
                      {producto.nombre} · {producto.peldano}: arranque {pesos(producto.arranque_lista)}
                      {' '}(piso {pesos(producto.arranque_piso)}) + {pesos(producto.mensualidad)} al mes, antes de IVA
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-xs text-slate-500 mb-1">
                    Valor del primer año (COP) · si lo dejas vacío, al pasar a Propuesta
                    se llena con arranque + 12 mensualidades
                  </label>
                  <input
                    type="number" value={borrador.valor ?? ''}
                    onChange={(e) => setBorrador({ ...borrador, valor: e.target.value })}
                    className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs text-slate-500 mb-1">
                    Módulos que pidió · del proceso anterior, ya no se exige
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    {MODULOS.map((m) => {
                      const activo = (borrador.modulos || []).includes(m)
                      return (
                        <button
                          key={m} type="button"
                          onClick={() => setBorrador({
                            ...borrador,
                            modulos: activo
                              ? borrador.modulos.filter((x) => x !== m)
                              : [...(borrador.modulos || []), m],
                          })}
                          className={`text-xs px-2 py-1 rounded-md border ${
                            activo ? 'bg-marca-600 text-white border-marca-600'
                                   : 'border-slate-300 text-slate-600 hover:bg-slate-50'
                          }`}
                        >
                          {m}
                        </button>
                      )
                    })}
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">Cuántos activos · desde Propuesta</label>
                    <input
                      type="number" value={borrador.cantidad_activos ?? ''}
                      onChange={(e) => setBorrador({ ...borrador, cantidad_activos: e.target.value })}
                      className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-slate-500 mb-1">Cómo controlan hoy</label>
                    <select
                      value={borrador.control_actual || ''}
                      onChange={(e) => setBorrador({ ...borrador, control_actual: e.target.value })}
                      className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm bg-white"
                    >
                      <option value="">—</option>
                      {CONTROL_ACTUAL.map((c) => <option key={c} value={c}>{c}</option>)}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs text-slate-500 mb-1">Notas</label>
                  <textarea
                    rows={3} value={borrador.notas || ''}
                    onChange={(e) => setBorrador({ ...borrador, notas: e.target.value })}
                    className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
                  />
                </div>

                <button
                  onClick={guardarDatos}
                  className="text-sm px-3 py-1.5 rounded-md border border-slate-300 hover:bg-slate-50"
                >
                  Guardar datos
                </button>

                <dl className="text-xs text-slate-500 pt-2 space-y-1">
                  <div className="flex justify-between">
                    <dt>Último contacto</dt><dd>{fecha(negocio.fecha_ultimo_contacto)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Próxima revisión</dt><dd>{fecha(negocio.proxima_revision)}</dd>
                  </div>
                  <div className="flex justify-between">
                    <dt>Creado</dt><dd>{fecha(negocio.creado_en)}</dd>
                  </div>
                </dl>
              </div>
            </section>

            {/* Actividad e historial */}
            <section>
              <AsistenteNegocio negocioId={negocioId} />
              <h3 className="text-sm font-medium text-slate-900 mb-3">Registrar actividad</h3>
              <div className="border border-slate-200 rounded-md p-3 space-y-3 bg-slate-50">
                <p className="text-xs text-slate-500">
                  Contacto: <span className="text-slate-800">{negocio.nombre}</span>
                </p>
                <div className="grid grid-cols-2 gap-2">
                  <select
                    value={act.tipo} onChange={(e) => setAct({ ...act, tipo: e.target.value })}
                    className="border border-slate-300 rounded-md px-2 py-1.5 text-sm bg-white"
                  >
                    {TIPOS_ACTIVIDAD.map((t) => <option key={t} value={t}>{t}</option>)}
                  </select>
                  <select
                    value={vendedorActividad}
                    onChange={(e) => setAct({ ...act, vendedor_id: e.target.value })}
                    className="border border-slate-300 rounded-md px-2 py-1.5 text-sm bg-white"
                  >
                    <option value="">Vendedor…</option>
                    {vendedores.map((v) => <option key={v.id} value={v.id}>{v.nombre}</option>)}
                  </select>
                </div>
                <input
                  value={act.nota} onChange={(e) => setAct({ ...act, nota: e.target.value })}
                  placeholder="Qué pasó"
                  className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
                />
                <button
                  onClick={registrarActividad}
                  className="w-full text-sm font-medium text-white bg-marca-600 hover:bg-marca-700 rounded-md py-2"
                >
                  Registrar actividad
                </button>
              </div>

              <h3 className="text-sm font-medium text-slate-900 mt-6 mb-3">Historial</h3>
              <ul className="space-y-2 max-h-72 overflow-y-auto">
                {avances.map((a) => (
                  <li key={`av-${a.id}`} className="text-xs border-l-2 border-marca-200 pl-3 py-1">
                    <p className="text-slate-800">{a.respuesta_texto}</p>
                    <p className="text-slate-400">
                      {a.etapa?.nombre} · {a.efecto} · {fechaHora(a.creado_en)}
                    </p>
                  </li>
                ))}
                {actividades.map((a) => (
                  <li key={`ac-${a.id}`} className="text-xs border-l-2 border-slate-200 pl-3 py-1">
                    <p className="text-slate-800">{a.tipo}{a.nota ? ` · ${a.nota}` : ''}</p>
                    <p className="text-slate-400">{a.vendedor?.nombre} · {fechaHora(a.fecha)}</p>
                  </li>
                ))}
                {avances.length === 0 && actividades.length === 0 && (
                  <li className="text-xs text-slate-400">Todavía no hay nada registrado.</li>
                )}
              </ul>
            </section>
          </div>

          {(mensaje || error) && (
            <div className="px-6">
              {mensaje && <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-md px-3 py-2">{mensaje}</p>}
              {error && <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2">{error}</p>}
            </div>
          )}

          {/* Acciones */}
          <div className="px-6 py-4 border-t border-slate-200 mt-4">
            {perdiendo ? (
              <div className="flex flex-wrap items-center gap-2">
                <select
                  value={motivoElegido} onChange={(e) => setMotivoElegido(e.target.value)}
                  className="border border-slate-300 rounded-md px-3 py-1.5 text-sm bg-white flex-1 min-w-56"
                >
                  <option value="">Motivo de pérdida (obligatorio)…</option>
                  {motivos.map((m) => <option key={m.id} value={m.id}>{m.texto}</option>)}
                </select>
                <button onClick={marcarPerdido}
                  className="text-sm px-3 py-1.5 rounded-md bg-red-600 text-white hover:bg-red-700">
                  Confirmar pérdida
                </button>
                <button onClick={() => setPerdiendo(false)} className="text-sm text-slate-500 px-2">
                  Cancelar
                </button>
              </div>
            ) : (
              <div className="flex flex-wrap items-center justify-end gap-2">
                {/* Llevarlo a cualquier etapa, sin pasar por la pregunta. Para
                    cargar algo que ya venía andando o corregir una etapa mal
                    puesta, que es cuando el trámite sobra. */}
                <select
                  value=""
                  onChange={(e) => { if (e.target.value) setDestinoDirecto(e.target.value) }}
                  className="text-sm border border-slate-300 rounded-md px-3 py-1.5 bg-white text-slate-600 mr-auto"
                >
                  <option value="">Mover a…</option>
                  {etapas.filter((e) => e.id !== negocio.etapa_id).map((e) => (
                    <option key={e.id} value={e.id}>{e.nombre}</option>
                  ))}
                </select>

                {!terminal && (
                  <button onClick={() => setPerdiendo(true)}
                    className="text-sm px-3 py-1.5 rounded-md border border-slate-300 text-slate-600 hover:bg-slate-50">
                    Marcar perdido
                  </button>
                )}
                {!terminal && (
                  <button onClick={() => setMoviendo(true)}
                    className="text-sm font-medium px-4 py-1.5 rounded-md bg-marca-600 text-white hover:bg-marca-700">
                    Contestar y avanzar
                  </button>
                )}
                <button onClick={onCerrar}
                  className="text-sm px-3 py-1.5 rounded-md border border-slate-300 hover:bg-slate-50">
                  Cerrar
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {moviendo && (
        <DialogoAvance
          negocio={negocio}
          onCerrar={() => setMoviendo(false)}
          onListo={async () => { setMoviendo(false); await cargar(); onCambio?.() }}
        />
      )}

      {destinoDirecto && (
        <DialogoMover
          negocio={negocio}
          etapaDestinoId={destinoDirecto}
          onCerrar={() => setDestinoDirecto(null)}
          onListo={async () => { setDestinoDirecto(null); await cargar(); onCambio?.() }}
        />
      )}
    </>
  )
}

function Campo({ etiqueta, valor, alCambiar }) {
  return (
    <div>
      <label className="block text-xs text-slate-500 mb-1">{etiqueta}</label>
      <input
        value={valor ?? ''} onChange={(e) => alCambiar(e.target.value)}
        className="w-full border border-slate-300 rounded-md px-3 py-1.5 text-sm"
      />
    </div>
  )
}
