'use client'

import { useCallback, useEffect, useMemo, useState } from 'react'
import Marco from '../components/Marco'
import ModalNegocio from '../components/ModalNegocio'
import { supabase } from '../../lib/supabaseClient'
import { pesos, numero, fecha, fechaHora, diasTexto, porcentaje } from '../../lib/formato'

export default function InformesPage() {
  return (
    <Marco>
      <Informes />
    </Marco>
  )
}

// El lunes 00:00 de la semana a la que pertenece esa fecha.
function lunesDe(base) {
  const d = new Date(base)
  const dia = (d.getDay() + 6) % 7   // getDay() pone el domingo en 0; aquí el lunes es 0
  d.setDate(d.getDate() - dia)
  d.setHours(0, 0, 0, 0)
  return d
}

// El tablero responde "cómo vamos ahora". Esta pantalla responde "cómo fue la
// semana", que es otra pregunta: importa el movimiento, no el nivel. Un embudo
// con los mismos 40 negocios que hace un mes se ve idéntico en el tablero y es
// una alarma; aquí se nota.
//
// No hace falta ningún permiso nuevo: todo sale de las mismas tablas y con la
// sesión que ya tienes. Las cuentas las hace Postgres con `head: true`, así que
// viaja el número, no las filas.
function Informes() {
  const [datos, setDatos] = useState(null)
  const [movimientos, setMovimientos] = useState([])
  const [cerrados, setCerrados] = useState([])
  const [riesgo, setRiesgo] = useState([])
  const [embudo, setEmbudo] = useState([])
  const [meta, setMeta] = useState(null)
  const [vendedores, setVendedores] = useState(1)
  const [abierto, setAbierto] = useState(null)

  // Cadenas y no objetos Date: un Date que se muta después de crearlo no sirve
  // como dependencia estable, y el compilador de React lo rechaza con razón.
  const isoIni = useMemo(() => lunesDe(new Date()).toISOString(), [])
  const isoAnt = useMemo(() => {
    const d = lunesDe(new Date())
    d.setDate(d.getDate() - 7)
    return d.toISOString()
  }, [])
  const inicio = new Date(isoIni)

  const cargar = useCallback(() => {
    const cuenta = (tabla, campo, desde, hasta) => {
      let q = supabase.from(tabla).select('id', { count: 'exact', head: true }).gte(campo, desde)
      if (hasta) q = q.lt(campo, hasta)
      return q
    }

    return Promise.all([
      cuenta('contactos', 'creado_en', isoIni),
      cuenta('contactos', 'creado_en', isoAnt, isoIni),
      cuenta('actividades', 'fecha', isoIni),
      cuenta('actividades', 'fecha', isoAnt, isoIni),
      cuenta('avances', 'creado_en', isoIni),
      cuenta('avances', 'creado_en', isoAnt, isoIni),

      supabase.from('avances')
        .select('*, contacto:contactos(nombre), etapa:etapas!avances_etapa_id_fkey(nombre), destino:etapas!avances_etapa_destino_id_fkey(nombre)')
        .gte('creado_en', isoIni)
        .order('creado_en', { ascending: false })
        .limit(60),

      supabase.from('v_negocios').select('*')
        .in('etapa_tipo', ['ganado', 'perdido'])
        .gte('fecha_entrada_etapa', isoIni)
        .order('fecha_entrada_etapa', { ascending: false }),

      supabase.from('v_negocios').select('*').eq('en_riesgo', true)
        .order('dias_en_etapa', { ascending: false }).limit(15),

      supabase.rpc('embudo'),
      supabase.from('metas').select('*').eq('ambito', 'global').maybeSingle(),
      supabase.from('perfiles').select('id', { count: 'exact', head: true }).eq('activo', true),
    ]).then((r) => {
      setDatos({
        contactos: r[0].count || 0,   contactosAnt: r[1].count || 0,
        actividades: r[2].count || 0, actividadesAnt: r[3].count || 0,
        avances: r[4].count || 0,     avancesAnt: r[5].count || 0,
      })
      setMovimientos(r[6].data || [])
      setCerrados(r[7].data || [])
      setRiesgo(r[8].data || [])
      setEmbudo(r[9].data || [])
      setMeta(r[10].data || null)
      setVendedores(r[11].count || 1)
    })
  }, [isoIni, isoAnt])

  useEffect(() => { cargar() }, [cargar])

  const ganados  = cerrados.filter((n) => n.etapa_tipo === 'ganado')
  const perdidos = cerrados.filter((n) => n.etapa_tipo === 'perdido')
  const valorGanado = ganados.reduce((s, n) => s + Number(n.valor || 0), 0)

  // La meta de la semana: la diaria por vendedor, por 5 días, por vendedores.
  const metaSemana = (meta?.contactos_dia ?? 6) * 5 * vendedores

  return (
    <div className="space-y-6">

      <div>
        <h1 className="text-xl font-semibold text-slate-900">La semana</h1>
        <p className="text-sm text-slate-500 mt-1">
          Del {fecha(inicio)} a hoy. Comparado con la semana anterior.
        </p>
      </div>

      {/* Movimiento, no nivel */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Dato
          etiqueta="Contactos nuevos"
          valor={numero(datos?.contactos ?? 0)}
          anterior={datos?.contactosAnt}
          actual={datos?.contactos}
          pie={`meta de la semana: ${numero(metaSemana)}`}
          alerta={(datos?.contactos ?? 0) < metaSemana}
        />
        <Dato
          etiqueta="Actividades"
          valor={numero(datos?.actividades ?? 0)}
          anterior={datos?.actividadesAnt}
          actual={datos?.actividades}
          pie="llamadas, correos, demos"
        />
        <Dato
          etiqueta="Movimientos de etapa"
          valor={numero(datos?.avances ?? 0)}
          anterior={datos?.avancesAnt}
          actual={datos?.avances}
          pie="negocios que cambiaron de sitio"
        />
        <Dato
          etiqueta="Cerrados"
          valor={`${numero(ganados.length)} / ${numero(perdidos.length)}`}
          pie={`ganados / perdidos · ${pesos(valorGanado)}`}
        />
      </section>

      <div className="grid gap-6 lg:grid-cols-3">

        {/* Qué se movió */}
        <section className="lg:col-span-2 bg-white border border-slate-200 rounded-lg p-5">
          <h2 className="text-sm font-medium text-slate-900 mb-4">
            Qué se movió esta semana ({movimientos.length})
          </h2>
          {movimientos.length === 0 ? (
            <p className="text-sm text-slate-400">
              Ningún negocio cambió de etapa esta semana. Si el embudo se ve igual que el lunes
              pasado, eso es lo que hay que mirar.
            </p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {movimientos.map((m) => (
                <li key={m.id}>
                  <button
                    onClick={() => setAbierto(m.contacto_id)}
                    className="w-full text-left py-2.5 px-2 -mx-2 rounded hover:bg-slate-50"
                  >
                    <div className="flex items-baseline gap-2 flex-wrap">
                      <span className="text-sm text-slate-900">{m.contacto?.nombre}</span>
                      <span className="text-xs text-slate-400">
                        {m.etapa?.nombre} → {m.destino?.nombre}
                      </span>
                      <span className={`text-[10px] uppercase tracking-wide font-semibold ml-auto ${
                        m.efecto === 'avanza' ? 'text-marca-700'
                        : m.efecto === 'perdido' ? 'text-red-700'
                        : m.efecto === 'ajuste' ? 'text-slate-400'
                        : 'text-azul-700'
                      }`}>
                        {m.efecto}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {m.respuesta_texto} · {fechaHora(m.creado_en)}
                    </p>
                  </button>
                </li>
              ))}
            </ul>
          )}
          <p className="text-xs text-slate-400 mt-3">
            «ajuste» es un movimiento hecho a mano, no una respuesta del cliente. No cuenta como
            conversión.
          </p>
        </section>

        {/* Lo más viejo en riesgo */}
        <section className="bg-white border border-slate-200 rounded-lg p-5">
          <h2 className="text-sm font-medium text-slate-900 mb-1">Los más viejos en riesgo</h2>
          <p className="text-xs text-slate-400 mb-4">Del más estancado al menos</p>
          {riesgo.length === 0 ? (
            <p className="text-sm text-slate-400">Nada pasado de plazo.</p>
          ) : (
            <ul className="space-y-2">
              {riesgo.map((n) => (
                <li key={n.id}>
                  <button
                    onClick={() => setAbierto(n.id)}
                    className="w-full text-left flex items-baseline gap-2 py-1.5 px-2 -mx-2 rounded hover:bg-slate-50"
                  >
                    <span className="text-sm text-slate-800 flex-1 truncate">{n.nombre}</span>
                    <span className="text-xs text-red-700 font-medium tabular-nums">
                      {diasTexto(n.dias_en_etapa)}
                    </span>
                  </button>
                  <p className="text-xs text-slate-400 px-2 -mt-0.5">{n.etapa_nombre}</p>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>

      {/* Cerrados de la semana */}
      {cerrados.length > 0 && (
        <section className="bg-white border border-slate-200 rounded-lg p-5">
          <h2 className="text-sm font-medium text-slate-900 mb-4">Cerrados esta semana</h2>
          <ul className="divide-y divide-slate-100">
            {cerrados.map((n) => (
              <li key={n.id}>
                <button
                  onClick={() => setAbierto(n.id)}
                  className="w-full text-left py-2.5 px-2 -mx-2 rounded hover:bg-slate-50 flex items-baseline gap-3 flex-wrap"
                >
                  <span className={`text-xs px-2 py-0.5 rounded ${
                    n.etapa_tipo === 'ganado' ? 'bg-emerald-50 text-emerald-700' : 'bg-red-50 text-red-700'
                  }`}>
                    {n.etapa_nombre}
                  </span>
                  <span className="text-sm text-slate-900 flex-1">{n.nombre}</span>
                  {n.motivo_perdida && (
                    <span className="text-xs text-slate-500">{n.motivo_perdida}</span>
                  )}
                  <span className="text-sm text-slate-700 tabular-nums">{pesos(n.valor)}</span>
                </button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {/* Embudo acumulado */}
      <section className="bg-white border border-slate-200 rounded-lg p-5">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="text-sm font-medium text-slate-900">Embudo acumulado</h2>
          <span className="text-xs text-slate-400">Las esperadas son estimadas, ninguna medida</span>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="text-slate-500">
              <tr>
                <th className="text-left font-medium py-2">Etapa</th>
                <th className="text-right font-medium py-2">Aquí ahora</th>
                <th className="text-right font-medium py-2">Entraron</th>
                <th className="text-right font-medium py-2">Siguieron</th>
                <th className="text-right font-medium py-2">Real</th>
                <th className="text-right font-medium py-2">Esperada</th>
                <th className="text-right font-medium py-2">Brecha</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {embudo.map((e) => {
                const real = e.conversion_real === null ? null : Number(e.conversion_real)
                const esperada = Number(e.conversion_esperada)
                const brecha = real === null ? null : real - esperada
                return (
                  <tr key={e.etapa_id}>
                    <td className="py-2 text-slate-800">{e.orden}. {e.nombre}</td>
                    <td className="py-2 text-right tabular-nums text-slate-700">{numero(e.aqui_ahora)}</td>
                    <td className="py-2 text-right tabular-nums text-slate-500">{numero(e.entraron)}</td>
                    <td className="py-2 text-right tabular-nums text-slate-500">{numero(e.avanzaron)}</td>
                    <td className="py-2 text-right tabular-nums text-slate-800">
                      {real === null ? '—' : porcentaje(real, 0)}
                    </td>
                    <td className="py-2 text-right tabular-nums text-slate-400">{porcentaje(esperada, 0)}</td>
                    <td className={`py-2 text-right tabular-nums font-medium ${
                      brecha === null ? 'text-slate-400' : brecha < -10 ? 'text-red-700' : 'text-slate-600'
                    }`}>
                      {brecha === null ? '—' : `${brecha > 0 ? '+' : ''}${brecha.toFixed(0)}%`}
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
        <p className="text-xs text-slate-400 mt-3">
          Donde la brecha sea más negativa, ahí está el problema del trimestre. Con pocos negocios
          estos porcentajes se mueven mucho: no saques conclusiones hasta tener volumen.
        </p>
      </section>

      {abierto && (
        <ModalNegocio negocioId={abierto} onCerrar={() => setAbierto(null)} onCambio={cargar} />
      )}
    </div>
  )
}

function Dato({ etiqueta, valor, pie, anterior, actual, alerta }) {
  const hayComparacion = anterior !== undefined && actual !== undefined
  const delta = hayComparacion ? actual - anterior : null
  return (
    <div className="bg-white border border-slate-200 rounded-lg p-4">
      <p className="text-xs text-slate-500">{etiqueta}</p>
      <div className="flex items-baseline gap-2 mt-1">
        <p className={`text-2xl font-semibold tabular-nums ${alerta ? 'text-red-700' : 'text-slate-900'}`}>
          {valor}
        </p>
        {delta !== null && delta !== 0 && (
          <span className={`text-xs font-medium ${delta > 0 ? 'text-emerald-700' : 'text-slate-400'}`}>
            {delta > 0 ? '+' : ''}{delta} vs semana pasada
          </span>
        )}
      </div>
      {pie && <p className="text-xs text-slate-400 mt-1">{pie}</p>}
    </div>
  )
}
