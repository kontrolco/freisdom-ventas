import { supabase } from './supabaseClient'

// La sesión es una sola cosa: una cuenta de Supabase Auth CON fila activa en
// perfiles. Tener contraseña no alcanza; si el super no te dio perfil, no
// entras. Es lo que mantiene la herramienta privada.
export async function obtenerSesion() {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  // Sin cruce con equipos a propósito: perfiles y equipos se apuntan con dos
  // llaves foráneas (perfiles.equipo_id y equipos.jefe_id), así que pedir
  // "equipos" sin decir cuál es ambiguo y PostgREST rechaza la consulta entera.
  // Ninguna pantalla necesitaba el nombre del equipo aquí.
  const { data: perfil, error } = await supabase
    .from('perfiles')
    .select('*')
    .eq('id', user.id)
    .eq('activo', true)
    .maybeSingle()

  // El error se devuelve en vez de tragárselo: "no tienes perfil" y "la
  // consulta falló" son problemas distintos y se arreglan en sitios distintos.
  if (!perfil) {
    return { user, perfil: null, esSuper: false, esJefe: false, error: error?.message || null }
  }

  return {
    user,
    perfil,
    esSuper: perfil.rol === 'super',
    esJefe: perfil.rol === 'jefe',
  }
}

export async function cerrarSesion() {
  await supabase.auth.signOut()
}

export { supabase }
