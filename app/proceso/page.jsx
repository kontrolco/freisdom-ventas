'use client'

import { useCallback, useEffect, useState } from 'react'
import Marco from '../components/Marco'
import { supabase } from '../../lib/supabaseClient'
import { calcularMeta, etapaDestino } from '../../lib/reglas'
import { diasTexto, numero, porcentaje } from '../../lib/formato'

export default function ProcesoPage() {
  return (
    <Marco>
      <Proceso />
    </Marco>
  )
}

// El mapa del proceso, armado con lo que hay en la base y no con una copia
// escrita a mano. Si alguien cambia un plazo o una respuesta en Configuración,
// esta pantalla lo refleja: un mapa que puede quedar desactualizado respecto al
// sistema que describe es peor que no tener mapa.
function Proceso() {
  const [etapas, setEtapas] = useState([])
  const [respuestas, setRespuestas] = useState([])
  const [motivos, setMotivos] = useState([])
  const [meta, setMeta] = useState(null)
  const [vendedores, setVendedores] = useState(1)

  const cargar = useCallback(() => {
    return Promise.all([
      supabase.from('etapas').select('*').eq('activa', true).order('orden'),
      supabase.from('respuestas_etapa').select('*, motivo:motivos_perdida(texto)').order('orden'),
      supabase.from('motivos_perdida').select('*').eq('activo', true).order('orden'),
      supabase.from('metas').select('*').eq('ambito', 'global').maybeSingle(),
      supabase.from('perfiles').select('id', { count: 'exact', head: true }).eq('activo', true),
    ]).then(([e, r, m, mt, p]) => {
      setEtapas(e.data || [])
      setRespuestas(r.data || [])
      setMotivos(m.data || [])
      setMeta(mt.data || null)
      setVendedores(p.count || 1)
    })
  }, [])

  useEffect(() => { cargar() }, [cargar])

  const activas = etapas.filter((e) => e.tipo === 'activa')
  const ganado = etapas.find((e) => e.tipo === 'ganado')
  const perdido = etapas.find((e) => e.tipo === 'perdido')

  const cuenta = calcularMeta({
    etapas,
    cierresMes: meta?.cierres_mes ?? 10,
    diasHabiles: meta?.dias_habiles ?? 22,
    vendedores,
  })

  return (
    <div className="space-y-8">

      <div>
        <h1 className="text-xl font-semibold text-slate-900">El proceso</h1>
        <p className="text-sm text-slate-500 mt-1 max-w-2xl">
          Cinco etapas y dos finales. Un negocio vive en una sola etapa a la vez, y avanza
          cuando cambia el estado del cliente, no cuando el vendedor hizo algo.
        </p>
      </div>

      {/* La cuenta */}
      <section className="grid gap-px bg-slate-200 border border-slate-200 rounded-lg overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
        <Cifra etiqueta="Meta de resultado" valor={numero(meta?.cierres_mes ?? 10)} pie="cierres al mes" />
        <Cifra etiqueta="Cadena completa" valor={porcentaje(cuenta.cadena * 100, 1)} pie="de punta a punta" />
        <Cifra etiqueta="Hacen falta arriba" valor={numero(cuenta.contactosMes)} pie="contactos nuevos al mes" />
        <Cifra etiqueta="Meta de gestión" valor={cuenta.contactosDia ?? '—'} pie={`por día, entre ${vendedores} vendedor${vendedores === 1 ? '' : 'es'}`} />
      </section>

      <p className="text-sm text-slate-500 -mt-4">
        {numero(cuenta.contactosMes)} contactos ÷ {meta?.dias_habiles ?? 22} días hábiles
        ÷ {vendedores} vendedor{vendedores === 1 ? '' : 'es'} = {cuenta.contactosDia ?? '—'} al día.{' '}
        <span className="text-slate-700">Ese número se reparte, no se multiplica:</span> con más
        vendedores la meta por persona baja.
      </p>

      {/* Las etapas */}
      <section className="space-y-4">
        {activas.map((e) => {
          const suyas = respuestas.filter((r) => r.etapa_id === e.id)
          return (
            <article key={e.id} className="bg-white border border-slate-200 rounded-lg overflow-hidden">
              <div className="flex items-start gap-4 p-5">
                <span className="shrink-0 w-9 h-9 rounded-full border-2 border-marca-600 bg-marca-50 text-marca-700 flex items-center justify-center text-sm font-semibold">
                  {e.orden}
                </span>
                <div className="flex-1 min-w-0">
                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h2 className="text-lg font-semibold text-slate-900">{e.nombre}</h2>
                    <span className="text-xs font-medium px-2 py-0.5 rounded bg-amber-50 text-amber-800">
                      plazo {diasTexto(e.sla_dias)}
                    </span>
                    <span className="text-xs text-slate-400">
                      conversión esperada {porcentaje(e.conversion_esperada, 0)}
                    </span>
                  </div>
                  {e.descripcion && (
                    <p className="text-sm text-slate-500 mt-1.5">{e.descripcion}</p>
                  )}
                  {e.accion_obligatoria && (
                    <div className="mt-3 border-l-2 border-marca-600 bg-slate-50 px-3 py-2">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                        Acción obligatoria
                      </p>
                      <p className="text-sm text-slate-800 mt-0.5">{e.accion_obligatoria}</p>
                    </div>
                  )}
                </div>
              </div>

              {e.pregunta && (
                <div className="border-t border-slate-100 px-5 py-4">
                  <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">
                    Pregunta de avance
                  </p>
                  <p className="text-base font-medium text-slate-900 mt-1 mb-3">{e.pregunta}</p>

                  <ul className="space-y-2">
                    {suyas.map((r) => {
                      const destino = etapaDestino(r, e, etapas)
                      return (
                        <li
                          key={r.id}
                          className={`grid sm:grid-cols-[minmax(0,15rem)_1fr] gap-x-4 gap-y-1 px-3 py-2.5 rounded-md border ${
                            r.efecto === 'avanza' ? 'border-marca-600 bg-marca-50'
                            : r.efecto === 'perdido' ? 'border-red-300 bg-red-50'
                            : 'border-slate-200 bg-slate-50'
                          }`}
                        >
                          <span className="text-sm font-medium text-slate-900">{r.texto}</span>
                          <span className="text-sm text-slate-500">
                            {r.efecto === 'avanza' && (
                              <>
                                <b className="text-marca-700 uppercase text-xs tracking-wide">Avanza</b>
                                {' '}a {destino?.nombre || 'la siguiente etapa'}
                              </>
                            )}
                            {r.efecto === 'se_queda' && (
                              <>
                                <b className="text-azul-700 uppercase text-xs tracking-wide">Se queda</b>
                                {r.accion_sugerida ? ` · ${r.accion_sugerida}` : ''}
                                {r.revisar_en_dias ? ` · revisar en ${diasTexto(r.revisar_en_dias)}` : ''}
                              </>
                            )}
                            {r.efecto === 'perdido' && (
                              <>
                                <b className="text-red-700 uppercase text-xs tracking-wide">Perdido</b>
                                {r.motivo?.texto ? ` · ${r.motivo.texto}` : ''}
                              </>
                            )}
                          </span>
                        </li>
                      )
                    })}
                    {suyas.length === 0 && (
                      <li className="text-sm text-slate-400">
                        Esta etapa no tiene respuestas configuradas todavía.
                      </li>
                    )}
                  </ul>
                </div>
              )}
            </article>
          )
        })}

        {activas.length === 0 && (
          <p className="text-sm text-slate-400">
            No hay etapas configuradas. Corre <code>sql/04_configuracion.sql</code> o créalas
            desde Configuración.
          </p>
        )}
      </section>

      {/* Los finales */}
      <section className="grid gap-4 sm:grid-cols-2">
        <div className="bg-white border border-slate-200 border-t-2 border-t-emerald-600 rounded-lg p-5">
          <h2 className="text-base font-semibold text-emerald-700">{ganado?.nombre || 'Ganado'}</h2>
          <p className="text-sm text-slate-500 mt-1">
            {ganado?.descripcion || 'Aceptó las condiciones y hay acuerdo de pago.'}
          </p>
        </div>
        <div className="bg-white border border-slate-200 border-t-2 border-t-red-600 rounded-lg p-5">
          <h2 className="text-base font-semibold text-red-700">{perdido?.nombre || 'Perdido'}</h2>
          <p className="text-sm text-slate-500 mt-1">
            {perdido?.descripcion || 'No compra en este ciclo, con motivo registrado.'} El motivo
            sale de una lista cerrada, sin opción «Otro»: un cajón con el 40% de las pérdidas
            adentro no dice nada y no se puede corregir.
          </p>
          <ol className="mt-3 divide-y divide-slate-100">
            {motivos.map((m, i) => (
              <li key={m.id} className="text-sm text-slate-700 py-1.5 flex gap-3">
                <span className="text-xs text-slate-400 tabular-nums w-3">{i + 1}</span>
                {m.texto}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Las reglas */}
      <section>
        <h2 className="text-sm font-medium text-slate-900 mb-3">
          Lo que el sistema hace cumplir solo
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {[
            ['Nada sin plazo', 'Si un negocio lleva más días en su etapa que el plazo de esa etapa, sale en rojo. O avanza, o se pierde, o el plazo estaba mal.'],
            ['No se mueve sin contestar', 'Al pasar de etapa, la pregunta de avance es obligatoria y la respuesta se guarda con su fecha. De ahí sale la conversión real.'],
            ['Perdido lleva motivo', 'Marcar perdido sin motivo es imposible: lo impide la base de datos, no solo la pantalla.'],
            ['El reloj se reinicia solo', 'Cambiar de etapa reinicia el conteo de días. Registrar una actividad actualiza la fecha del último contacto.'],
            ['Adopción sobre 70%', 'Negocios abiertos con actividad en los últimos 2 días. Si baja de 70%, los informes ya no sirven para decidir.'],
            ['Un dueño por negocio', 'Cada negocio tiene un vendedor. El vendedor ve lo suyo, el jefe ve su equipo, el super lo ve todo.'],
          ].map(([titulo, texto]) => (
            <div key={titulo} className="bg-white border border-slate-200 rounded-lg p-4">
              <h3 className="text-[10px] font-semibold uppercase tracking-wider text-marca-700">
                {titulo}
              </h3>
              <p className="text-sm text-slate-500 mt-1.5">{texto}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Lo pendiente */}
      <section className="bg-slate-100 border border-slate-200 rounded-lg p-5">
        <h2 className="text-sm font-medium text-slate-900 mb-3">Lo que todavía no está medido</h2>
        <ul className="space-y-2 text-sm text-slate-600 list-disc pl-5">
          <li>
            <b className="text-slate-900">No hay precio.</b> Es el pendiente número uno. La etapa
            Cotizado no se puede ejecutar de verdad hasta que exista.
          </li>
          <li>
            <b className="text-slate-900">Ninguna conversión está medida.</b> Las cinco llevan el
            mismo número porque se aplicó uno solo a todos los pasos. El embudo del tablero ya
            muestra la real al lado de la esperada: donde más se separen, ahí está el problema.
          </li>
          <li>
            <b className="text-slate-900">Los plazos son propuestos</b>, no salieron de un histórico.
          </li>
          <li>
            <b className="text-slate-900">No hay valor promedio de un negocio.</b>
          </li>
          <li>
            <b className="text-slate-900">Todo salió de un solo caso:</b> un piloto interno,
            presentado por quien lo vende. Falta validarlo con un cliente externo que haya pagado.
          </li>
        </ul>
      </section>

      <p className="text-xs text-slate-400">
        Todo lo de esta pantalla se lee de la base. Los nombres, plazos, preguntas, respuestas,
        rutas y conversiones se cambian en Configuración, y aquí se reflejan solos.
      </p>
    </div>
  )
}

function Cifra({ etiqueta, valor, pie }) {
  return (
    <div className="bg-white p-4">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">{etiqueta}</p>
      <p className="text-2xl font-semibold text-slate-900 mt-1 tabular-nums">{valor}</p>
      <p className="text-xs text-slate-400 mt-0.5">{pie}</p>
    </div>
  )
}
