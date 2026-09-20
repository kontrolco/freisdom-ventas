// Pesos colombianos, sin decimales: nadie cotiza en centavos.
export function pesos(valor) {
  if (valor === null || valor === undefined || valor === '') return '—'
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    maximumFractionDigits: 0,
  }).format(Number(valor))
}

export function numero(valor) {
  if (valor === null || valor === undefined || valor === '') return '—'
  return new Intl.NumberFormat('es-CO').format(Number(valor))
}

export function fecha(valor) {
  if (!valor) return '—'
  return new Date(valor).toLocaleDateString('es-CO', {
    day: '2-digit', month: 'short', year: 'numeric',
  })
}

export function fechaHora(valor) {
  if (!valor) return '—'
  return new Date(valor).toLocaleString('es-CO', {
    day: '2-digit', month: 'short', hour: '2-digit', minute: '2-digit',
  })
}

export function diasTexto(dias) {
  if (dias === null || dias === undefined) return '—'
  if (dias === 0) return 'hoy'
  if (dias === 1) return '1 día'
  return `${dias} días`
}

export function porcentaje(valor, decimales = 0) {
  if (valor === null || valor === undefined) return '—'
  return `${Number(valor).toFixed(decimales)}%`
}
