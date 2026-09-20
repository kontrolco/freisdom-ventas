import { redirect } from 'next/navigation'

// La raíz no muestra nada: lleva al tablero, y el tablero manda al login si no
// hay sesión. No hay página pública en esta aplicación.
export default function Inicio() {
  redirect('/tablero')
}
