> Esta versión (6 dic 2026) reemplaza la v1, hecha para el foco anterior (caja menor, vehículos, varios canales). La v1 queda en el historial de git (commit f15ffcc).

# Marketing de FREISDOM, versión 2: un módulo, un canal

Orden 8 del CEO (`founder/ceo.md`): un solo canal y su costo por cliente.

**Foco aprobado:** toma física y conciliación libro-físico de **inventarios y activos fijos**.
**Cliente:** pyme mediana de Bogotá con un faltante, un hallazgo del revisor fiscal o un cierre doloroso reciente. Construcción primero.
**Promesa:** «En 15 días sabes qué tienes, dónde está y quién lo tiene, cuadrado con tu contabilidad, sin digitar».
**Precio:** 600.000 al mes + tarifa de arranque (lista 1.500.000; el presupuesto usa 1.000.000). Garantía del día 15.
**Canal único:** contadores y revisores fiscales. Pauta: 0.

Fuentes: `ceo.md`, `competitors-v2.md`, `ops.md`, `cfo.md` (v2), `customer.json` y `panel-v2/results.md`.

Advertencias:
- **El panel es simulado y del foco viejo** (caja menor, vehículos). Sirve para leer objeciones, no para medir demanda. Ningún comprador real del foco nuevo ha hablado todavía.
- Las frases del panel son investigación. **Nunca se usan como testimonios.**
- **SUPUESTO** = estimado, no medido. Se mide en febrero y marzo de 2027.
- Este documento no contacta a nadie ni publica nada. Todo contacto lo hace el fundador, a mano.

---

## 1. Lo que dice la evidencia

- **La objeción principal es la confianza** (9 de 17 que no compraron en el panel v2): «nadie conocido lo usa», «ya me quemé con un software». Casi todo lo que los haría cambiar de opinión es **hablar con alguien parecido que ya lo use**.
- **El único grupo que compró fue «apagando incendios»** (3 de 3, muestra delgada): acababa de tener un faltante y la junta pedía control. Es el cliente que eligió la asamblea.
- **La segunda objeción es el trabajo:** «no tengo gente para cargar». La promesa «sin digitar» la responde, y `ops.md` la sostiene: el cliente solo exporta lo que ya tiene.
- **Por qué contadores y revisores fiscales:** ellos ven el problema primero (el auxiliar no cuadra, el hallazgo del revisor), y el gerente ya les cree. Prestan la confianza que FREISDOM todavía no tiene. Ningún anuncio hace eso.
- **El momento:** febrero y marzo son temporada de cierre de 2026, dictamen del revisor fiscal y asamblea ordinaria (hasta el 31 de marzo). Es cuando salen las diferencias libro-físico.

---

## 2. Posicionamiento

Contra quién se mide (de `competitors-v2.md`):
- **Giitic:** software de activos fijos dentro de su ERP. La carga y el conteo los hace el cliente. Precio no publicado.
- **SmartAssets:** software + servicio de inventario. Desde USD 187 al mes + USD 499 de set-up (unos 748.000 COP + 2 M, con un cambio supuesto de 4.000). Solo activos fijos.
- **Consultoras de toma física** (PwC, Crowe, RCM, INFIS, Proinventarios): cuentan y concilian una vez, por cotización, y se van. Al año el faltante vuelve.

Tres versiones:

1. **(Recomendada)** *Para la pyme mediana de construcción en Bogotá a la que el revisor fiscal le encontró diferencias entre libros y bodega, FREISDOM deja el inventario de obra y los activos fijos contados, etiquetados y cuadrados con su contabilidad en 15 días, sin que nadie digite y sin cambiar de ERP, y los mantiene cuadrados por 600.000 al mes. A diferencia de Giitic, no te toca a ti contar ni cargar. A diferencia de SmartAssets, cubre también los materiales de obra y cuesta menos. A diferencia de una consultora, no es una foto de una vez: el cuadre sigue cada mes.*
   Evidencia: el hueco del mapa (`competitors-v2.md` §2 y §4); las compras simuladas citan un faltante reciente y la carga hecha por otro.
2. *Para el contador que cada cierre cuadra inventarios y activos a mano, FREISDOM le entrega el informe de diferencias libro-físico listo en 15 días.*
   Evidencia: el canal elegido. Pero vende al contador, no al que paga.
3. *La toma física que no se repite cada año: tu gente cuenta una vez con nuestra app y te mantenemos cuadrado.*
   Evidencia: la debilidad de las consultoras. Pero no habla del dolor de hoy (el hallazgo).

**Línea corta para hablar:** «Las consultoras te cuentan una vez y se van. Giitic te da el software y te toca contar a ti. Nosotros contamos contigo, cuadramos con tu contabilidad en 15 días y te mantenemos cuadrado cada mes.»

**Lo que no se dice:** que el revisor fiscal acepta el informe (no está probado; `ops.md` riesgo 9), que FREISDOM deprecia o hace asientos (no lo hace), ni cifras de clientes (no hay).

---

## 3. El canal único: contadores y revisores fiscales

**Qué no se hace y por qué:**
- Pauta en LinkedIn, Google o redes: 0. Sin casos, la pauta compra clics, no confianza (`aval-fondo.md`).
- Ferias y gremios, Instagram, correos masivos, bases compradas: no. Un solo canal hasta tener 3 casos.
- Nada automatizado: ni secuencias, ni bots, ni envíos masivos.

**De dónde salen los primeros contadores y revisores:** la red propia del fundador (compañeros de carrera y posgrado, profesores, colegas, el contador externo de FREISDOM). Lista armada a mano. Sin bases compradas ni datos extraídos de internet.

### Programa de referidos

**Qué recibe el contador (en plata):**
- **10 % del primer año de mensualidades** del cliente que refiere: 60.000 al mes, hasta 12 meses. Máximo 720.000 por cliente (`cfo.md`).
- Se paga cada mes, después de que el cliente paga su mensualidad. Si el cliente se va, la comisión para.
- **No incluye la tarifa de arranque** (así está modelado en `cfo.md`; cambiarlo exige volver a correr el CFO).
- Se paga contra cuenta de cobro o factura del contador. Confirmar retenciones con el contador externo.

**Qué recibe de FREISDOM (sin plata):**
- Un kit de una página: qué hace, para quién, precio publicado, garantía, qué entrega el día 15. Más un informe de ejemplo con datos inventados y marcado «EJEMPLO».
- El informe del día 15 de su cliente: diferencias clasificadas y explicadas, registro de conteos, borrador de ajustes. Le ahorra trabajo en el cierre. Él decide qué usa.
- Acceso de solo lectura al sistema de su cliente, si el cliente lo autoriza.
- Invitación a los webinars trimestrales.
- Prioridad en los cupos. Solo caben 2 arranques al mes (`ops.md`).
- Si el cliente lo permite, aparece como el contador que acompañó el caso de éxito.

**Regla para revisores fiscales (importante):**
- El revisor fiscal debe ser independiente de la empresa que audita. Recibir una comisión por venderle algo a esa empresa puede chocar con esa independencia (Ley 43 de 1990 y el código de ética del Decreto 2420 de 2015).
- Mientras `/auditoria-interna` y un abogado no lo confirmen: **al revisor fiscal de la empresa referida no se le paga comisión.** Recibe solo lo no monetario.
- Puede recibir comisión por una empresa que **no** audita, con aviso escrito a esa empresa.
- La comisión del contador externo también se le dice al cliente, por escrito, antes de que pague. Sin comisiones ocultas.
- No es asesoría legal.

**Cómo funciona un referido (todo lo hace el fundador, a mano):**
1. El contador ve la señal en un cliente: un faltante, un hallazgo del revisor o un cierre que no cuadra.
2. **Le pide permiso al cliente** para pasar su nombre y teléfono (Ley 1581 de 2012). Sin permiso, no se pasa.
3. Le escribe al fundador por WhatsApp o correo: empresa, contacto, señal. El fundador lo anota en su hoja de seguimiento, con fecha. Esa fecha define de quién es el referido.
4. El fundador llama al cliente en máximo 2 días hábiles. El contador puede estar en la llamada.
5. Diagnóstico de 45 minutos con el gerente y el contador: qué cuentas, cuántas sedes u obras, cuántos activos y referencias. Se dice el precio en la primera llamada.
6. Propuesta escrita: alcance del arranque, fecha del día 15, garantía, comisión del contador a la vista.
7. El cliente paga el arranque. Ese es el día 0 (`ops.md`).
8. Con la primera mensualidad pagada (día 30) empieza la comisión.
9. Validez: 90 días desde la fecha del paso 3. Si dos contadores refieren la misma empresa, cuenta el primero anotado.

### Términos del programa de referidos (A6)

14 de diciembre de 2026. Orden 14 de `ceo.md` (H4 / A6). Texto completo, en borrador para el abogado: `legal/terminos-referidos.md`. **Si algo de esta sección 3 dice distinto, mandan estos términos** (en particular, la «prioridad en los cupos» y el caso de éxito ya no se le dan al revisor fiscal de la empresa referida).

- **Cuándo rige:** para los 3 pilotos no hay comisión, solo el trato simple de presentación (`junta-3.md`, `plan-contadores.md` §5.7). Rige desde que el fundador lo active por escrito, tras revisión del abogado y del contador externo, y con el ajuste del CRM de abajo.
- **Quién puede referir:** contadores públicos con tarjeta vigente; revisores fiscales solo por empresas que **no** auditan; otros, con las mismas reglas.
- **Nunca cobra:** el revisor fiscal de la empresa referida (principal, suplente, quien lo fue en los últimos 12 meses, o la firma que ejerce la revisoría y su equipo); socios, administradores, empleados o parientes de la empresa; el contador externo de FREISDOM; el fundador. Al revisor de la empresa referida: **nada de valor**, ni plata, ni descuentos, ni prioridad en cupos, ni caso de éxito sin aceptación escrita de la empresa.
- **Qué cuenta como referido:** empresa nueva (sin negocio abierto ni contacto en 12 meses), presentada con su permiso anotado (Ley 1581), registrada primero en el CRM, que paga el arranque en 90 días y la primera mensualidad.
- **Comisión:** 10 % de cada mensualidad pagada, antes de IVA, los primeros 12 meses: **60.000 al mes, máximo 720.000** a precio de lista. Sin arranque ni IVA.
- **Cuándo se paga:** mes a mes, dentro de los 10 días hábiles (propuesta) siguientes al mes en que la empresa paga, contra cuenta de cobro o factura, con retenciones por verificar con el contador externo. Para si la empresa se va, no paga, se activa la garantía o el referidor pasa a ser su revisor.
- **Declaración firmada del referidor, una por empresa, antes del arranque:** no es su revisor fiscal (ni lo fue en 12 meses), no es socio, administrador, empleado ni pariente, no tiene otro vínculo que le impida recibirla, dice si es el contador de la empresa y avisa si algo cambia. Si es falsa, devuelve lo recibido.
- **Revelación a la empresa:** firmada antes del arranque, con el nombre del referidor, el monto y, si es su contador, el aviso de que revisará el borrador de ajustes.
- **Norma:** Ley 43 de 1990 arts. 48, 49 (no aceptar comisiones que comprometan la independencia) y 50 (vínculos económicos), leídos en el texto publicado; su alcance vigente, el código de ética del Decreto 2420 de 2015 y el art. 205 del Código de Comercio: **por verificar** con el abogado.
- **CRM (pantalla Referidores, `sql/10`):** `cobra_comision` solo con los términos aceptados (por defecto no; el contador de FREISDOM, nunca); en cada negocio, fuente Referido, referidor, permiso, `referidor_no_es_revisor` con la declaración guardada y `comision_revelada_fecha`; el trigger frena el Piloto pagado si faltan. **Falta antes de activar:** (1) un `comision_aplica` por negocio, porque hoy, si quien cobra comisión es el revisor de esa empresa, el trigger frena la venta y no solo la comisión; (2) un registro de pagos de comisión con soporte (A6 punto 5); mientras tanto, una hoja. Hasta (1), nadie se marca `cobra_comision`.

---

## 4. Plan de 30 días: febrero de 2027

**Meta:** 3 pilotos pagados (arranque cobrado y fecha del día 15 escrita), todos por el canal.

**Restricción de capacidad:** 2 arranques al mes, uno por quincena (`ops.md`). Entonces:
> **Calendario corregido por el CEO (6 dic 2026):** las fechas las fija `launch.md`, que empieza a contactar al canal en diciembre y cierra el piloto 1 en enero. El plan de febrero de abajo sirve para cerrar los pilotos 2 y 3 y llenar la lista de espera.
- **Piloto 1:** se cierra en enero. Arranca el **miércoles 3 de febrero**. Día 15: 18 de febrero.
- **Piloto 2:** se cierra a más tardar el 12 de febrero. Arranca el **miércoles 17 de febrero**. Día 15: 4 de marzo.
- **Piloto 3:** se cierra a más tardar el 26 de febrero. Arranca el **miércoles 3 de marzo**. Día 15: 18 de marzo.
- Un cuarto interesado va a lista de espera, con fecha de abril escrita. Es urgencia real, no inventada.

**Horas del fundador en febrero (SUPUESTO, unas 86 h):**

| Bloque | Horas |
|---|---:|
| Contactos al canal (40 × ~10 min, con seguimiento) | 7 |
| Reuniones con contadores y revisores (16 × ~1,25 h con traslado) | 20 |
| Diagnósticos con empresas (6 × 2 h con preparación) | 12 |
| Propuestas escritas (4 × 1 h) | 4 |
| Webinar 1 (preparar y dar) | 6 |
| Piloto 1, días 0 a 13 (1,5 veces lo normal) | 20 |
| Administración y contador | 8 |
| **Total** | **77** |
| Margen | 9 |

**Números por semana (SUPUESTO):**

| Semana | Contactos nuevos al canal | Reuniones con el canal | Diagnósticos | Pilotos pagados (acumulado) |
|---|---:|---:|---:|---:|
| 1–5 feb | 10 | 4 | 0 | 1 |
| 8–12 feb | 10 | 4 | 2 | 2 |
| 15–19 feb | 10 | 4 | 2 | 2 |
| 22–26 feb | 10 | 4 | 2 | 3 |
| **Total** | **40** | **16** | **6** | **3** |

**Antes del 1 de febrero (preparación, sin contactar a nadie todavía):**
- Lista de 60 contadores y revisores de la red propia, en una hoja: nombre, cómo lo conoce, a qué sector atiende. Primero los que atienden constructoras.
- Kit de una página e informe de ejemplo (datos inventados, marcado «EJEMPLO»).
- Términos del programa de referidos por escrito (borrador listo: `legal/terminos-referidos.md`), revisados por el abogado y `/auditoria-interna`.
- Hoja de seguimiento del embudo (sección 6).
- Condición de `ops.md`: el software «Piloto 1» listo y probado en una obra.

**Calendario:**

| Fecha | Qué hace el fundador | Mensaje (sección 5) |
|---|---|---|
| Lun 1 feb | 10 llamadas o WhatsApp personales a contadores que atienden constructoras. Pedir 30 minutos | Gancho 1 |
| Mar 2 – vie 5 feb | Piloto 1: día 0 (mié 3 feb) y reunión de arranque (jue 4 feb). 4 reuniones con el canal (café o videollamada). Mostrar el informe de ejemplo. Preguntar: «¿qué cliente tuyo tiene hoy diferencias libro-físico?» | Ganchos 1, 2, 3 |
| Jue 4 feb | Invitación personal al webinar del 25 de febrero a los contactados | Gancho 9 |
| Vie 5 feb | Revisión semanal: contactos, reuniones, referidos | — |
| Lun 8 feb | Piloto 1, día 5: acompañamiento en sitio del primer conteo. 10 contactos nuevos. Seguimiento a los de la semana 1 | Gancho 1 |
| Mar 9 – jue 11 feb | 4 reuniones con el canal. 2 diagnósticos con las primeras empresas referidas | Ganchos 4, 5, 6 |
| **Vie 12 feb** | **Fecha límite para cobrar el arranque del piloto 2**, con fecha 17 de febrero escrita. Revisión semanal | Gancho 10 |
| Lun 15 feb | 10 contactos nuevos. (El piloto 1 va por su día 12; entrega el 18 de febrero) | Gancho 2 |
| Mar 16 – jue 18 feb | Piloto 1: borrador (mié 17 feb) y entrega del día 15 (jue 18 feb). Piloto 2: día 0 (mié 17 feb) y reunión de arranque (jue 18 feb). 4 reuniones con el canal. 2 diagnósticos | Ganchos 5, 7, 8 |
| Vie 19 feb | Propuestas escritas a los diagnósticos. Revisión semanal | Gancho 10 |
| Lun 22 feb | Piloto 2, día 5: acompañamiento en sitio del primer conteo. 10 contactos nuevos. Seguimiento a las propuestas | Gancho 3 |
| Mar 23 – mié 24 feb | 4 reuniones con el canal. 2 diagnósticos | Ganchos 6, 7 |
| **Jue 25 feb** | **Webinar 1** para contadores y revisores: «Toma física y conciliación libro-físico en el cierre de 2026: qué revisar antes de la asamblea». Contenido técnico, sin venta dura, sin casos (no hay) | Gancho 9 |
| **Vie 26 feb** | **Fecha límite para cobrar el arranque del piloto 3**, con fecha 3 de marzo escrita. Revisión del mes | Gancho 10 |
| Sáb 27 – dom 28 feb | Agradecer a cada contador que refirió (llamada personal). Anotar cada «no» y por qué | — |

**Cuando no haya nada nuevo que decir:** volver con los contadores a mostrar el proceso real. Cómo se ve el cuadre del libro contra el balance. Cómo es un conteo ciego. Con datos de ejemplo, marcados.

**Si a la mitad del mes va mal** (menos de 3 referidos al 15 de febrero): subir a 15 contactos por semana y quitar el webinar. No abrir otro canal.

---

## 5. Los primeros 10 ganchos

Cada uno responde una objeción. «Al canal» = lo dice el fundador al contador o revisor. «A la empresa» = lo dice el fundador al gerente que el contador presentó. Nada se publica.

| # | Objeción que responde | Para quién | Gancho |
|---|---|---|---|
| 1 | «¿Y yo qué gano recomendándolos?» (canal) | Al canal | «¿Cuántos clientes tuyos cierran 2026 con el inventario sin cuadrar? Te los dejamos contados y cuadrados en 15 días. Tú no cuentas nada.» |
| 2 | «No tengo gente para cargar cientos de activos» | A la empresa | «No digitas nada. Mandas el auxiliar y el listado que ya exporta tu sistema. Nosotros cargamos.» |
| 3 | «Nadie conocido lo usa» (la principal del panel) | A la empresa | «Somos nuevos. Por eso solo tomamos 3 empresas en febrero y tu contador está en cada reunión.» |
| 4 | «Ya tengo Excel y mi ERP» | A la empresa | «No cambias de sistema. Entra Excel, sale Excel. Tu ERP sigue igual.» |
| 5 | «Ya pagué una toma física y al año volvió el faltante» | A la empresa | «Una consultora cuenta una vez y se va. Tu gente cuenta con nuestra app, nosotros conciliamos y te mantenemos cuadrado cada mes.» |
| 6 | «Giitic o SmartAssets ya hacen eso» | A la empresa | «Con un software, contar y cargar te toca a ti. Aquí lo hacemos contigo, y también los materiales de obra.» |
| 7 | «Mi gente no es de sistemas» / «en obra no hay señal» | A la empresa | «Se cuenta con el celular de tu almacenista. No se instala nada. Funciona sin señal.» (Decirlo solo si se probó en obra antes, como pide `ops.md`.) |
| 8 | «¿Y si no cumplen?» (miedo al software abandonado) | A la empresa | «Si el día 15 no tienes el informe, te devolvemos el arranque.» |
| 9 | «El revisor no va a confiar en eso» | Al canal | «Ven al conteo. Cada ítem queda con quién lo contó, cuándo, y un reconteo hecho por otra pareja. Tú decides qué usas.» |
| 10 | «600.000 al mes es caro» / «precio escondido» | A la empresa | «600.000 al mes, mes a mes, más el arranque. Te lo decimos en la primera llamada. ¿Cuánto vale el faltante que te encontró el revisor?» |

---

## 6. Presupuesto

Ajustado a `cfo.md` (v2). Sin pauta.

| Línea | Monto | Cuándo | En `cfo.md` |
|---|---:|---|---|
| Canal: traslados, cafés y desayunos con contadores, impresión del kit | 500.000 al mes | Cada mes | Sí: 500.000 al mes |
| Webinars | 300.000 cada uno | El primero el 25 feb 2027 | Sí: 75.000 al mes (0,9 M al año) |
| Casos de éxito (texto, fotos y video corto con permiso del cliente) | 1.500.000 una vez | Abril y mayo de 2027, después de los pilotos | Sí: 125.000 al mes |
| Comisión de referido | 60.000 al mes por cliente referido, hasta 12 meses | Desde el día 30 de cada cliente | Sí: costo variable |
| Pauta (LinkedIn, Google, redes) | 0 | — | Sí: 0 |

- **Febrero 2027:** 500.000 (canal) + 300.000 (webinar 1) = **800.000**. Comisiones de febrero: 0 (ningún cliente llega al día 30 en febrero).
- **Año 1:** 6,0 M (canal) + 0,9 M (webinars) + 1,5 M (casos) = **8,4 M**, igual a `cfo.md`.
- **Ojo:** «trimestral» son 4 webinars (1,2 M). `cfo.md` reservó 0,9 M, o sea 3. Con 4 faltan 300.000. O se hacen 3 en el año 1 (feb, jun, oct) o `/founder-cfo` sube la línea.

---

## 7. Embudo y costo por cliente

### Los números del embudo (se anotan a mano cada viernes)

| # | Número | Meta de febrero (SUPUESTO) | Nivel que obliga a cambiar algo |
|---|---|---:|---|
| 1 | Contadores y revisores contactados | 40 (10 por semana) | Menos de 8 en una semana: falta tiempo, revisar la agenda |
| 2 | Reuniones con el canal | 16 (40 % de 1) | Menos del 25 %: cambiar el gancho 1 |
| 3 | Contadores que refieren al menos una empresa | 8 (50 % de 2) | Menos del 25 %: el kit o el incentivo no sirven. Preguntar por qué |
| 4 | Empresas referidas | 10 | Menos de 3 al 15 de febrero: subir a 15 contactos por semana |
| 5 | Llamadas en máximo 2 días hábiles | 100 % | Una tarde es una falla. Se corrige esa semana |
| 6 | Diagnósticos | 6 (60 % de 4) | Menos del 40 %: los referidos no tienen la señal. Afinar a quién piden |
| 7 | Propuestas escritas | 4 | — |
| 8 | Pilotos pagados (arranque cobrado) | 3 (50 % de 6) | Menos de 1 al 12 de febrero: revisar precio y garantía con `/founder-offer` |
| 9 | Pagaron la tarifa de lista (1,5 M) o menos | Anotar cada caso | Si nadie paga 1,0 M o más: avisar a `/founder-cfo` |
| 10 | Día 15 entregado a tiempo | 100 % | Uno tarde: parar ventas nuevas hasta entender por qué |
| 11 | Renuevan el día 30 | Anotar (marzo) | Menos de 2 de 3: el cliente solo quería la foto (`ops.md` riesgo 10) |

**Los tres que se miran primero cada viernes:** contadores que refieren (3), empresas referidas (4) y pilotos pagados (8).

### Costo por cliente (todo SUPUESTO)

**En febrero (3 pilotos):**

| Componente | Cálculo | Por cliente |
|---|---|---:|
| Gasto del canal y webinar | 800.000 ÷ 3 | 267.000 |
| Horas del fundador en venta y canal | 43 h ÷ 3 ≈ 14 h × ~58.000/h (4.980.600 ÷ 86 h) | ~830.000 |
| Comisión al contador | 60.000 × 12 meses, si el cliente se queda el año | hasta 720.000 |
| **Total** | | **~1,8 M** |

- La plata que sale de verdad en febrero es la del canal: unos **267.000 por cliente**. Las horas del fundador ya están en su salario. La comisión sale mes a mes, solo si el cliente paga.
- El arranque (1,0 a 1,5 M) cubre el gasto del canal desde el día 0.

**En el año 1 (rampa del CFO, 19 clientes nuevos):**
- Gasto de marketing: 8,4 M ÷ 19 ≈ **442.000 por cliente**.
- Más la comisión: hasta 720.000 por cliente, ya descontada en la contribución de 382.000 al mes de `cfo.md`.

**Lo máximo que se puede pagar por un cliente:**
- Cada cliente deja 382.000 al mes de contribución, ya con la comisión descontada (`cfo.md`).
- Si se queda 12 meses (SUPUESTO, no medido): 382.000 × 12 = **4,58 M**.
- Pagar hasta un tercio para conseguirlo: **~1,5 M**. El gasto de marketing estimado (267.000 a 442.000) cabe con holgura.
- Si se queda 6 meses: 382.000 × 6 = 2,29 M; un tercio ≈ 760.000. Todavía cabe.
- El límite real no es la plata. Es el tiempo del fundador y los 2 arranques al mes.

---

## 8. Reglas

- Nada de testimonios, logos, cifras de clientes ni «casos» inventados. Hasta que haya clientes reales, se dice «somos nuevos».
- El informe de ejemplo lleva datos inventados y dice «EJEMPLO».
- Los casos de éxito solo con permiso escrito del cliente y con cifras que el cliente apruebe.
- Comisiones a la vista del cliente. Sin comisión al revisor fiscal de la empresa que audita (sección 3).
- Datos personales solo con permiso (Ley 1581 de 2012).
- No es asesoría legal ni tributaria.

## Pendientes para otros

- `/auditoria-interna` y un abogado: la comisión a revisores fiscales y contadores (independencia, aviso al cliente, retenciones).
- `/founder-cfo`: 3 o 4 webinars en el año 1 (diferencia de 300.000).
- `/founder-offer`: condiciones escritas de la garantía del día 15.
- Fundador: confirmar si cierra un piloto en enero (cambia el calendario de la sección 4).

Siguiente: `/founder-launch` (orden 9), con este calendario de febrero.
