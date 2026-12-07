'use client'

import { useCallback, useEffect, useState } from 'react'
import Link from 'next/link'
import Marco from '../components/Marco'
import ModalNegocio from '../components/ModalNegocio'
import { supabase } from '../../lib/supabaseClient'
import { pesos, numero, porcentaje, diasTexto, fecha } from '../../lib/formato'

export default function TableroPage() {
  return (
    <Marco titulo="Tablero">
      <Tablero />
    </Marco>
  )
}

function Tablero() {
  const [resumen, setResumen] = useState(null)
  const [embudo, setEmbudo] = useState([])
  const [porVendedor, setPorVendedor] = useState([])
  const [riesgo, setRiesgo] = useState([])
  const [meta, setMeta] = useState(null)
  const [pilotos, setPilotos] = useState(null)
  const [abierto, setAbierto] = useState(null)

  const cargar = useCallback(() => {
    // Cuatro llamadas y ninguna trae filas de negocios sin necesidad: las
    // cuentas vienen hechas de la base. Esto no cambia de costo cuando haya
    // cincuenta mil negocios.
    return Promise.all([
      supabase.rpc('tablero'),
      supabase.rpc('embudo'),
      supabase.rpc('actividad_por_vendedor', { p_dias: 1 }),
      supabase.from('v_negocios').select('*').eq('en_riesgo', true)
        .order('dias_en_etapa', { ascending: false }).limit(25),
      supabase.from('metas').select('*').eq('ambito', 'global').maybeSingle(),
      supabase.rpc('avance_pilotos'),
    ]).then(([r1, r2, r3, r4, r5, r6]) => {
      setResumen(r1.data?.[0] || null)
      setEmbudo(r2.data || [])
      setPorVendedor(r3.data || [])
      setRiesgo(r4.data || [])
      setMeta(r5.data || null)
      // Si sql/10 no se ha corrido, la función no existe y la tarjeta no sale.
      setPilotos(r6.error ? null : r6.data?.[0] || null)
    })
  }, [])

  useEffect(() => { cargar() }, [cargar])

  const metaCierres = meta?.cierres_mes ?? 10
  const maxEmbudo = Math.max(1, ...embudo.map((e) => Number(e.aqui_ahora)))

  return (
    <div className="space-y-6">

      {/* El proceso, a un clic desde la primera pantalla: sin él, los números de
          abajo son cifras sueltas que nadie sabe cómo mover. */}
      <Link
        href="/proceso"
        className="flex items-center gap-3 bg-white border border-slate-200 rounded-lg px-4 py-3 hover:border-marca-500"
      >
        <span className="text-sm font-medium text-marca-700">El proceso</span>
        <span className="text-sm text-slate-500 flex-1">
          Las etapas, sus plazos y qué hacer con cada respuesta del cliente
        </span>
        <span className="text-slate-400" aria-hidden="true">→</span>
      </Link>

      {/* La meta del plan (sql/10): sin un piloto pagado y entregado a esa fecha
          no se radica en el fondo (hoja-maestra.md). */}
      {pilotos?.meta != null && (
        <section className="grid gap-4 sm:grid-cols-2">
          <Dato
            etiqueta={`Pilotos pagados · meta al ${fecha(pilotos.fecha_limite)}`}
            valor={`${numero(pilotos.pagados)} / ${numero(pilotos.meta)}`}
            pie={`${numero(pilotos.entregados)} con el día 15 entregado · ${
              pilotos.dias_restantes >= 0 ? `quedan ${diasTexto(pilotos.dias_restantes)}` : 'fecha vencida'}`}
            alerta={Number(pilotos.pagados) < Number(pilotos.meta)}
          />
        </section>
      )}

      {/* Metas del mes y actividad del día */}
      <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Dato
          etiqueta="Cierres del mes"
          valor={`${numero(resumen?.cierres_mes ?? 0)} / ${metaCierres}`}
          pie={pesos(resumen?.valor_ganado_mes)}
          alerta={(resumen?.cierres_mes ?? 0) < metaCierres}
        />
        <Dato
          etiqueta="Contactos nuevos hoy"
          valor={numero(resumen?.contactos_nuevos_hoy ?? 0)}
          pie={`${numero(resumen?.contactos_nuevos_mes ?? 0)} en el mes`}
        />
        <Dato
          etiqueta="Actividades hoy"
          valor={numero(resumen?.actividades_hoy ?? 0)}
          pie={`${numero(resumen?.negocios_abiertos ?? 0)} negocios abiertos`}
        />
        <Dato
          etiqueta="Adopción"
          valor={porcentaje(resumen?.adopcion, 0)}
          pie="con actividad en 2 días"
          // Regla de higiene del proceso: por debajo de 70% los informes ya no
          // sirven para decidir.
          alerta={resumen?.adopcion !== null && Number(resumen?.adopcion) < 70}
        />
      </section>

      {/* Embudo */}
      <section className="bg-white border border-slate-200 rounded-lg p-5">
        <div className="flex items-baseline justify-between mb-4">
          <h2 className="text-sm font-medium text-slate-900">Embudo · conversión real contra esperada</h2>
          <span className="text-xs text-slate-400">Las esperadas son estimadas, ninguna medida</span>
        </div>

        <div className="space-y-3">
          {embudo.map((e) => {
            const real = e.conversion_real === null ? null : Number(e.conversion_real)
            const esperada = Number(e.conversion_esperada)
            const brecha = real === null ? null : real - esperada
            return (
              <div key={e.etapa_id} className="grid grid-cols-12 items-center gap-3">
                <div className="col-span-12 sm:col-span-3">
                  <p className="text-sm text-slate-800">{e.orden}. {e.nombre}</p>
                  <p className="text-xs text-slate-400">plazo {diasTexto(e.sla_dias)}</p>
                </div>
                <div className="col-span-8 sm:col-span-5">
                  <div className="h-6 bg-slate-100 rounded">
                    <div
                      className="h-6 bg-marca-600 rounded"
                      style={{ width: `${(Number(e.aqui_ahora) / maxEmbudo) * 100}%` }}
                    />
                  </div>
                </div>
                <div className="col-span-4 sm:col-span-1 text-sm text-slate-700">
                  {numero(e.aqui_ahora)}
                </div>
                <div className="col-span-12 sm:col-span-3 text-xs">
                  <span className="text-slate-500">Real </span>
                  <span className={brecha === null ? 'text-slate-400'
                    : brecha < -10 ? 'text-red-700 font-medium' : 'text-slate-800'}>
                    {real === null ? 'sin datos' : porcentaje(real, 0)}
                  </span>
                  <span className="text-slate-400"> · esperada {porcentaje(esperada, 0)}</span>
                  <p className="text-slate-400">
                    {numero(e.entraron)} entraron · {numero(e.avanzaron)} siguieron
                  </p>
                </div>
              </div>
            )
          })}
          {embudo.length === 0 && (
            <p className="text-sm text-slate-400">Sin etapas configuradas.</p>
          )}
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-3">

        {/* En riesgo */}
        <section className="lg:col-span-2 bg-white border border-slate-200 rounded-lg p-5">
          <h2 className="text-sm font-medium text-slate-900 mb-4">
            En riesgo · pasaron el plazo de su etapa ({riesgo.length})
          </h2>
          {riesgo.length === 0 ? (
            <p className="text-sm text-slate-400">Ningún negocio pasado de plazo.</p>
          ) : (
            <ul className="divide-y divide-slate-100">
              {riesgo.map((n) => (
                <li key={n.id}>
                  <button
                    onClick={() => setAbierto(n.id)}
                    className="w-full text-left py-2.5 flex items-center gap-3 hover:bg-slate-50 px-2 -mx-2 rounded"
                  >
                    <span className="flex-1 text-sm text-slate-800">{n.nombre}</span>
                    <span className="text-xs text-slate-500 hidden sm:inline">{n.etapa_nombre}</span>
                    <span className="text-xs text-slate-500 hidden md:inline">{n.vendedor_nombre}</span>
                    <span className="text-xs text-red-700 font-medium w-20 text-right">
                      {diasTexto(n.dias_en_etapa)}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </section>

        {/* Actividad por vendedor contra la meta diaria */}
        <section className="bg-white border border-slate-200 rounded-lg p-5">
          <h2 className="text-sm font-medium text-slate-900 mb-4">Hoy, por vendedor</h2>
          <ul className="space-y-3">
            {porVendedor.map((v) => {
              const cumple = Number(v.contactos_nuevos) >= Number(v.meta_contactos)
              return (
                <li key={v.vendedor_id}>
                  <div className="flex justify-between text-sm">
                    <span className="text-slate-800">{v.vendedor_nombre}</span>
                    <span className={cumple ? 'text-emerald-700' : 'text-slate-600'}>
                      {numero(v.contactos_nuevos)} / {numero(v.meta_contactos)}
                    </span>
                  </div>
                  <div className="h-1.5 bg-slate-100 rounded mt-1.5">
                    <div
                      className={`h-1.5 rounded ${cumple ? 'bg-emerald-600' : 'bg-azul-700'}`}
                      style={{
                        width: `${Math.min(100,
                          (Number(v.contactos_nuevos) / Math.max(1, Number(v.meta_contactos))) * 100)}%`,
                      }}
                    />
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">
                    {numero(v.actividades)} actividades{v.equipo ? ` · ${v.equipo}` : ''}
                  </p>
                </li>
              )
            })}
            {porVendedor.length === 0 && (
              <li className="text-sm text-slate-400">Sin vendedores activos.</li>
            )}
          </ul>
        </section>
      </div>

      {abierto && (
        <ModalNegocio
          negocioId={abierto}
          onCerrar={() => setAbierto(null)}
          onCambio={cargar}
        />
      )}
    </div>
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
