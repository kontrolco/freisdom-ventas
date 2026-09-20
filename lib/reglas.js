// Las reglas del proceso que las pantallas comparten.
//
// Están aquí y no dentro de cada pantalla porque la misma regla se aplica desde
// tres sitios distintos (el diálogo de avance, la ficha del negocio y el
// formulario de alta) y con tres copias siempre termina una desactualizada.

export const MODULOS = [
  'caja menor',
  'legalizaciones',
  'produccion',
  'proyectos',
  'equipos',
  'moviles',
]

export const CONTROL_ACTUAL = ['Excel', 'Papel', 'Otro software', 'Nada']

export const TIPOS_ACTIVIDAD = ['Llamada', 'Correo', 'WhatsApp', 'Reunión', 'Demo', 'Visita']

// Qué datos exige cada etapa para poder ENTRAR en ella.
// No es burocracia: la etapa 2 se define como "ya nos dijo qué necesita
// controlar, de qué tamaño y con qué módulos". Un negocio en etapa 2 sin esos
// datos es un negocio mal clasificado, y ensucia el embudo entero.
const EXIGENCIAS = {
  2: [
    { campo: 'modulos',          etiqueta: 'Módulos que pidió',
      falta: (n) => !n.modulos || n.modulos.length === 0 },
    { campo: 'cantidad_activos', etiqueta: 'Cuántos activos/items tiene',
      falta: (n) => n.cantidad_activos === null || n.cantidad_activos === undefined || n.cantidad_activos === '' },
    { campo: 'control_actual',   etiqueta: 'Cómo controlan hoy',
      falta: (n) => !n.control_actual },
  ],
  5: [
    { campo: 'valor',            etiqueta: 'Valor del negocio',
      falta: (n) => n.valor === null || n.valor === undefined || n.valor === '' },
  ],
}

// Devuelve las etiquetas de lo que falta para que el negocio pueda estar en esa
// etapa. Lista vacía = puede avanzar.
export function camposFaltantes(negocio, ordenDestino) {
  const acumulado = []
  // Se revisan todas las etapas hasta la de destino, no solo la de destino: si
  // alguien salta de la 1 a la 4, los datos de la 2 siguen haciendo falta.
  for (const orden of Object.keys(EXIGENCIAS)) {
    if (Number(orden) > ordenDestino) continue
    for (const regla of EXIGENCIAS[orden]) {
      if (regla.falta(negocio)) acumulado.push(regla.etiqueta)
    }
  }
  return acumulado
}

// A dónde lleva una respuesta de avance.
// etapas viene ordenada por orden; se devuelve el id de la etapa destino.
export function etapaDestino(respuesta, etapaActual, etapas) {
  if (respuesta.efecto === 'perdido') {
    return etapas.find((e) => e.tipo === 'perdido') || null
  }
  if (respuesta.efecto === 'se_queda') {
    return etapaActual
  }
  // 'avanza': la siguiente etapa activa; si no hay más, es Ganado.
  const siguiente = etapas
    .filter((e) => e.tipo === 'activa' && e.orden > etapaActual.orden)
    .sort((a, b) => a.orden - b.orden)[0]
  return siguiente || etapas.find((e) => e.tipo === 'ganado') || null
}

export function sumaDias(dias) {
  const d = new Date()
  d.setDate(d.getDate() + Number(dias || 0))
  return d.toISOString().slice(0, 10)
}

// La cadena de conversión y la cuenta de contactos que hay que meter arriba
// para sacar los cierres de abajo. Se recalcula en Configuración cada vez que
// se toca un porcentaje o el número de vendedores.
export function calcularMeta({ etapas, cierresMes, diasHabiles, vendedores }) {
  const activas = etapas.filter((e) => e.tipo === 'activa' && e.activa)
  const cadena = activas.reduce((acc, e) => acc * (Number(e.conversion_esperada) / 100), 1)
  const contactosMes = cadena > 0 ? Math.ceil(Number(cierresMes) / cadena) : null
  const contactosDia = contactosMes && diasHabiles && vendedores
    ? Math.round((contactosMes / diasHabiles / vendedores) * 10) / 10
    : null
  return { cadena, contactosMes, contactosDia }
}
