'use client'

import { createContext, useContext, useEffect, useState } from 'react'
import { useRouter, usePathname } from 'next/navigation'
import Link from 'next/link'
import { obtenerSesion, cerrarSesion } from '../../lib/sesion'

const ContextoSesion = createContext(null)
export const useSesion = () => useContext(ContextoSesion)

const ENLACES = [
  { href: '/tablero',       texto: 'Tablero' },
  { href: '/informes',      texto: 'La semana' },
  { href: '/proceso',       texto: 'Proceso' },
  { href: '/pipeline',      texto: 'Pipeline' },
  { href: '/contactos',     texto: 'Contactos' },
  { href: '/referidores',   texto: 'Referidores' },
  { href: '/prospectos',    texto: 'Prospectos',    soloSuper: true },
  { href: '/plan',          texto: 'Plan',          soloSuper: true },
  { href: '/configuracion', texto: 'Configuración', soloSuper: true },
  { href: '/agentes',       texto: 'Agentes',       soloSuper: true },
]

// Envuelve todas las pantallas: resuelve la sesión una vez y de ahí sale tanto
// el portón (sin perfil no se entra) como el menú (Configuración solo la ve el
// super).
export default function Marco({ children, titulo }) {
  const router = useRouter()
  const ruta = usePathname()
  const [sesion, setSesion] = useState(null)
  const [estado, setEstado] = useState('cargando')

  useEffect(() => {
    let vivo = true
    obtenerSesion().then((s) => {
      if (!vivo) return
      if (!s) { router.replace('/login'); return }
      setSesion(s)
      setEstado(s.perfil ? 'ok' : 'sin-perfil')
    })
    return () => { vivo = false }
  }, [router])

  if (estado === 'cargando') {
    return <div className="min-h-screen bg-slate-50" />
  }

  if (estado === 'sin-perfil') {
    return (
      <main className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="max-w-sm text-center">
          <h1 className="text-lg font-semibold text-slate-900">Sin acceso</h1>
          <p className="text-sm text-slate-600 mt-2">
            Tu cuenta existe pero no tiene perfil en la herramienta de ventas.
            Pídele al administrador que te dé de alta.
          </p>
          {sesion?.error && (
            <p className="text-xs text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2 mt-4 text-left">
              La consulta falló: {sesion.error}
            </p>
          )}
          <button
            onClick={async () => { await cerrarSesion(); router.replace('/login') }}
            className="mt-6 text-sm text-marca-700 underline"
          >
            Salir
          </button>
        </div>
      </main>
    )
  }

  const enlaces = ENLACES.filter((e) => !e.soloSuper || sesion.esSuper)

  return (
    <ContextoSesion.Provider value={sesion}>
      <div className="min-h-screen flex flex-col bg-slate-50">
        <header className="bg-white border-b border-slate-200">
          <div className="max-w-7xl mx-auto px-4 flex items-center gap-6 h-14">
            <span className="font-semibold tracking-tight text-marca-700">FREISDOM</span>
            <nav className="flex gap-1 flex-1 min-w-0 overflow-x-auto whitespace-nowrap">
              {enlaces.map((e) => (
                <Link
                  key={e.href}
                  href={e.href}
                  className={`px-3 py-1.5 rounded-md text-sm ${
                    ruta === e.href
                      ? 'bg-marca-50 text-marca-700 font-medium'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                >
                  {e.texto}
                </Link>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-500 hidden sm:inline">{sesion.perfil.nombre}</span>
              <button
                onClick={async () => { await cerrarSesion(); router.replace('/login') }}
                className="text-sm text-slate-500 hover:text-slate-900"
              >
                Salir
              </button>
            </div>
          </div>
        </header>

        <main className="flex-1 max-w-7xl w-full mx-auto px-4 py-6">
          {titulo && <h1 className="text-xl font-semibold text-slate-900 mb-6">{titulo}</h1>}
          {children}
        </main>
      </div>
    </ContextoSesion.Provider>
  )
}
