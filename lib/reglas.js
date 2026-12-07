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

// De dónde vino el negocio (sql/10). 'Referido' exige referidor y la fecha y
// el medio de la autorización del cliente (auditoría A4, Ley 1581 de 2012).
export const FUENTES = ['Referido', 'Red propia', 'Llegó por su cuenta', 'Otro']

export const TIPOS_REFERIDOR = ['Contador', 'Revisor fiscal', 'Contador de FREISDOM', 'Otro']

export const ESTADOS_REFERIDOR = [
  'Por contactar', 'Contactado', 'Reunión agendada', 'Reunión hecha', 'Refirió', 'No interesado',
]

const vacio = (v) => v === null || v === undefined || v === ''

// Piso de la tarifa de arranque (hoja-maestra.md). La base lo exige con una
// restricción (sql/10), así que nunca se guarda un arranque menor.
export const PISO_ARRANQUE = 1000000

// Los errores de la base vienen en el idioma de Postgres cuando salta una
// restricción. Las reglas del plan (trigger de sql/10) ya vienen en español;
// las restricciones se traducen aquí.
export function mensajeBase(err) {
  const m = err?.message || ''
  if (m.includes('contactos_tarifa_arranque_piso')) {
    return 'La tarifa de arranque no puede quedar por debajo del piso de 1.000.000'
  }
  if (m.includes('contactos_referido_autorizado')) {
    return 'Un referido necesita quién lo refirió y la fecha y el medio de la autorización del cliente'
  }
  return m
}

// Lo que falta para que un negocio pueda quedar como referido. Lo mismo exige
// la base con una restricción; aquí se avisa antes de que falle.
export function faltaAutorizacion(n) {
  if (n.fuente !== 'Referido') return []
  const f = []
  if (!n.referidor_id) f.push('Quién lo refirió')
  if (vacio(n.autorizacion_fecha)) f.push('Fecha de la autorización del cliente')
  if (!String(n.autorizacion_medio ?? '').trim()) f.push('Cómo dio la autorización')
  return f
}

// Qué datos exige cada etapa para poder ENTRAR en ella, por la clave de la
// etapa (sql/10) y no por su número: así sobrevive a que se reordenen desde
// Configuración. Es la misma regla que aplica el trigger de la base
// (tg_contacto_reglas_plan) a todo movimiento hacia adelante, con la pregunta
// o con «Solo muévelo». La A6 (referidor que cobra comisión) no se revisa
// aquí porque la pantalla puede no ver al referidor: si falta, la base lo dice.
const EXIGENCIAS = {
  reunion: [
    { campo: 'fuente', etiqueta: 'De dónde vino (fuente)', falta: (n) => !n.fuente },
  ],
  propuesta: [
    { campo: 'cantidad_activos', etiqueta: 'Cuántos activos tiene',
      falta: (n) => vacio(n.cantidad_activos) },
    { campo: 'tarifa_arranque',  etiqueta: 'Tarifa de arranque',
      falta: (n) => vacio(n.tarifa_arranque) },
    { campo: 'tarifa_arranque',  etiqueta: 'Tarifa de arranque de al menos 1.000.000 (el piso)',
      falta: (n) => !vacio(n.tarifa_arranque) && Number(n.tarifa_arranque) < PISO_ARRANQUE },
    { campo: 'mensualidad',      etiqueta: 'Mensualidad',
      falta: (n) => vacio(n.mensualidad) },
  ],
}

// Devuelve las etiquetas de lo que falta para que el negocio pueda estar en la
// etapa destino. Lista vacía = puede avanzar. Se revisan todas las etapas
// hasta la de destino, no solo esa: si alguien salta de Contacto a Piloto
// pagado, los datos de la propuesta siguen haciendo falta.
export function camposFaltantes(negocio, destino, etapas) {
  // Perder un negocio nunca exige datos.
  if (!destino || destino.tipo === 'perdido') return []
  const acumulado = []
  for (const clave of Object.keys(EXIGENCIAS)) {
    const etapa = etapas.find((e) => e.clave === clave)
    if (!etapa || etapa.orden > destino.orden) continue
    for (const regla of EXIGENCIAS[clave]) {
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
    .filter((e) => e.tipo === 'activa' && e.activa !== false && e.orden > etapaActual.orden)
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
