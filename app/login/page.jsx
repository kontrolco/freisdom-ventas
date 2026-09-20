'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '../../lib/supabaseClient'

export default function LoginPage() {
  const router = useRouter()
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [cargando, setCargando] = useState(false)
  const [error, setError] = useState('')

  async function entrar(e) {
    e.preventDefault()
    setError('')
    if (!email || !password) { setError('Ingresa tu correo y contraseña'); return }
    setCargando(true)
    try {
      const { data, error: authError } = await supabase.auth.signInWithPassword({
        email: email.trim(), password,
      })
      if (authError || !data.user) {
        // Un problema de configuración no puede disfrazarse de contraseña mala:
        // manda a revisar el archivo equivocado durante media hora.
        setError(
          authError && authError.code !== 'invalid_credentials'
            ? `No se pudo hablar con Supabase (${authError.message}). Revisa NEXT_PUBLIC_SUPABASE_URL y la llave en .env.local.`
            : 'Correo o contraseña incorrectos'
        )
        return
      }

      // Tener contraseña no es tener acceso: hace falta perfil activo.
      const { data: perfil, error: perfilError } = await supabase
        .from('perfiles').select('id').eq('id', data.user.id).eq('activo', true).maybeSingle()

      if (perfilError || !perfil) {
        await supabase.auth.signOut()
        // "No tienes acceso" y "la tabla no existe" son problemas distintos y
        // se arreglan en sitios distintos. Confundirlos cuesta media tarde.
        setError(
          perfilError
            ? `La base no respondió por la tabla de perfiles (${perfilError.message}). ¿Corriste los archivos de sql/ en este proyecto de Supabase?`
            : 'Esta cuenta no tiene acceso a la herramienta de ventas.'
        )
        return
      }
      router.push('/tablero')
      router.refresh()
    } catch (_) {
      setError('No se pudo iniciar sesión. Revisa tu conexión.')
    } finally {
      setCargando(false)
    }
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
      <form onSubmit={entrar} className="w-full max-w-sm bg-white border border-slate-200 rounded-lg p-8">
        <div className="mb-8">
          <h1 className="text-xl font-semibold tracking-tight text-marca-700">FREISDOM</h1>
          <p className="text-sm text-slate-500 mt-1">Seguimiento comercial</p>
        </div>

        <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="email">Correo</label>
        <input
          id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)}
          autoComplete="username"
          className="w-full border border-slate-300 rounded-md px-3 py-2 mb-4 text-sm focus:border-marca-600 outline-none"
        />

        <label className="block text-sm font-medium text-slate-700 mb-1" htmlFor="password">Contraseña</label>
        <input
          id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)}
          autoComplete="current-password"
          className="w-full border border-slate-300 rounded-md px-3 py-2 mb-6 text-sm focus:border-marca-600 outline-none"
        />

        {error && (
          <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-md px-3 py-2 mb-4">{error}</p>
        )}

        <button
          type="submit" disabled={cargando}
          className="w-full bg-marca-600 hover:bg-marca-700 disabled:opacity-50 text-white text-sm font-medium rounded-md py-2.5"
        >
          {cargando ? 'Entrando…' : 'Entrar'}
        </button>

        <p className="text-xs text-slate-400 mt-6 text-center">
          Uso interno. Las cuentas las crea el administrador.
        </p>
      </form>
    </main>
  )
}
