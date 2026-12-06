> Esta versión (6 dic 2026) reemplaza la versión 1, hecha para el foco amplio. La v1 queda en el historial de git (commit f15ffcc).

# Lanzamiento de FREISDOM, versión 2: pilotos, regla de salida y Fondo Emprender

Orden 9 del CEO (`founder/ceo.md`). Foco aprobado: **un módulo**, toma física y conciliación libro-físico de **inventarios y activos fijos**. Cliente: pyme mediana de Bogotá con un faltante o un hallazgo del revisor fiscal reciente. Construcción primero.

Promesa: **«En 15 días sabes qué tienes, dónde está y quién lo tiene, cuadrado con tu contabilidad, sin digitar».**

Precio publicado: **600.000 al mes** desde el día 30. **Tarifa de arranque de 1.500.000** (lista; el presupuesto usa 1.000.000). Garantía: si los 6 puntos del informe no se entregan el día 15, se devuelve la tarifa de arranque.

Convenciones:
- **Dueños:** Fundador, Desarrollador, Contador externo o una skill (`/founder-cfo`, etc.).
- **Todo contacto con clientes, contadores y revisores fiscales lo hace el Fundador.** El Desarrollador y el Contador externo no hablan con clientes.
- **Por verificar** = dato del Fondo Emprender o de una norma que no se ha confirmado en la fuente oficial.
- **SUPUESTO** = estimado, no medido. **SIMULADO** = salió de compradores simulados.
- Días del piloto: calendario. El día 0 es el pago de la tarifa de arranque (`founder/ops.md`).

## Resumen de fechas

| Hito | Fecha |
|---|---|
| Preparación | 7 dic 2026 – 29 ene 2027 |
| Software «Piloto 1» listo y ensayado | 29 ene 2027 |
| **Piloto 1: día 0** | **miércoles 3 feb 2027** (día 15: jueves 18 feb) |
| **Piloto 2: día 0** | **miércoles 17 feb 2027** (día 15: jueves 4 mar) |
| **Piloto 3: día 0** | **miércoles 3 mar 2027** (día 15: jueves 18 mar) |
| Posible apertura de la convocatoria 2027 del fondo | marzo 2027 (por verificar) |
| **Go/no-go para radicar en el Fondo Emprender** | **miércoles 31 mar 2027** |
| Primeros 30 días después de los pilotos | 1 – 30 abr 2027 |

---

## 1. Preparación: diciembre 2026 y enero 2027

Fechas festivas a tener en cuenta: 8 dic, 25 dic, 1 ene y 11 ene (Reyes). Entre el 21 dic y el 8 ene pocos contadores y gerentes contestan. Por eso la lista del canal se arma y se toca **antes** del 18 dic, y las reuniones se agendan para enero.

### Semana a semana

| Semana | Tarea | Dueño | Fecha límite | Ruta crítica |
|---|---|---|---|:-:|
| 7–11 dic | **Corregir el CANVAS de la tesis:** quitar «piloto ejecutado». Dejar «diagnóstico; 3 pilotos pagados programados feb–mar 2027». Revisar que el capítulo 8.1, el repositorio y el material de venta digan lo mismo | Fundador | 11 dic | Sí |
| 7–11 dic | Decidir quién factura en los pilotos: persona natural o SAS (constitución en el presupuesto: 1,5 M). Confirmar RUT y responsabilidad de IVA del servicio | Contador externo (decide) · Fundador (ejecuta) | 11 dic | Sí |
| 7–18 dic | **Lista de contadores y revisores fiscales:** al menos 30 nombres, con a qué pymes de construcción atienden. Fuentes: red propia, compañeros de la universidad, colegas de SAP B1 | Fundador | 18 dic | Sí |
| 14–18 dic | Primer contacto con los 30 (llamada o mensaje). Pedir una reunión de 20 minutos en enero. No se vende nada todavía | Fundador | 18 dic | |
| 7–18 dic | **Cotizaciones de Giitic y SmartAssets como comprador:** pedir precio con el perfil del cliente tipo (constructora pyme de Bogotá, ~300 activos, una bodega de obra). Si preguntan para qué es, decir la verdad. Confirmar en la demo si Giitic importa y exporta Excel | Fundador | 18 dic | |
| 7–18 dic | Cotizar con al menos dos proveedores: nube para un módulo, etiquetas QR de obra, impresión, pólizas (RC profesional, ciberriesgo, RC extracontractual), ARL para entrar a obra (`ops.md` sección 4) | Fundador | 18 dic | |
| 7–18 dic | Terminar la **ruta emprendedora del SENA**. Pedir a la universidad el certificado de créditos aprobados (perfil: 80 % de créditos o últimos semestres, por verificar en los términos 2027) | Fundador | 18 dic (ruta) · 15 ene (certificado) | Sí |
| 7 dic–8 ene | **Plantillas de Excel** (hojas «Inventario», «Activos», «Responsables», «Ubicaciones», «Cuadre») con las columnas de `ops.md` sección 2 y sus validaciones | Desarrollador (arma) · Fundador (revisa) | 18 dic | Sí |
| 7 dic–8 ene | Software: empresas y roles, enlace seguro de carga, **importador de Excel con validaciones, cuadre libro contra balance** | Desarrollador | 8 ene | Sí |
| 14 dic–15 ene | **Política de tratamiento de datos** (Ley 1581 de 2012). FREISDOM es encargado; el cliente es responsable | Fundador (borrador) · `/auditoria-interna` (revisión) | 15 ene | Sí |
| 14 dic–22 ene | **Contrato SaaS** con: alcance del arranque (hasta 500 activos fijos y el inventario de 1 bodega u obra en Bogotá; más de 3.000 referencias se cotiza aparte), **cláusula de encargo del tratamiento**, **garantía del día 15** (se activa si al día 15 no se entregan los 6 puntos del informe; el reloj corre con archivos completos y acceso, y si los archivos, el acceso o el conteo del cliente llegan tarde el día 15 se corre los mismos días, por escrito; devolución de la tarifa de arranque), datos del cliente entregados en Excel, mes a mes desde el día 30. Revisión de abogado: por cotizar (1,5 M en el presupuesto) | Fundador · `/founder-offer` (condiciones de la garantía) · `/auditoria-interna` (revisión) | 22 ene | Sí |
| 4–15 ene | **Factura electrónica** habilitada (facturador gratuito de la DIAN o proveedor). Factura de prueba emitida | Contador externo | 15 ene | Sí |
| 4–15 ene | Software: generador de etiquetas QR, **conteo desde el celular** (QR y código de barras, conteo ciego, foto, «no está en el libro»), **funciona sin señal** | Desarrollador | 15 ene | Sí |
| 12–22 ene | Reuniones de 20 minutos con los contadores y revisores. Mostrar un informe de diferencias de ejemplo y preguntar si lo aceptarían como evidencia (`ops.md` riesgo 9). Pedir que presenten a un cliente con un faltante reciente | Fundador | 22 ene | Sí |
| 11–22 ene | Software: tablero de avance, reconteo por otra pareja, **motor de conciliación**, explicación por diferencia, informe PDF y Excel, registro de auditoría | Desarrollador | 22 ene | Sí |
| 11–22 ene | Presupuesto v2 con el SMMLV 2027 y las cotizaciones reales; políticas NIIF de la tarifa de arranque y la suscripción | `/founder-cfo` · `/contador` | 22 ene | |
| 18–29 ene | Demos con los prospectos referidos. **Cerrar el piloto 1:** contrato firmado y tarifa pagada antes del 3 feb | Fundador | 29 ene | Sí |
| 25–29 ene | **Ensayo completo** con un Excel real y un conteo de prueba en una obra real (prueba sin señal). Medir horas con cronómetro | Fundador (consigue la obra y hace el ensayo) · Desarrollador (soporte técnico) | 29 ene | Sí |

**Ruta crítica:** importador y cuadre → conteo sin señal → conciliación e informe → ensayo en obra. Y en paralelo: contrato con encargo y garantía, y factura electrónica. Si cualquiera se atrasa, el piloto 1 se corre, y con él todo el calendario. **El 3 de febrero no se mueve sin mover también los pilotos 2 y 3.**

### Funciones que se construyen después del 1 de febrero
| Función | Dueño | Fecha límite | Por qué |
|---|---|---|---|
| Traslados y asignaciones con acta | Desarrollador | 4 mar | Día 30 del piloto 1 (5 mar) |
| Volver a importar el auxiliar del mes y conciliar | Desarrollador | 4 mar | Día 30 del piloto 1 |

---

## 2. La prueba real: 3 pilotos pagados, 1 feb – 31 mar 2027

### La línea de éxito, escrita antes de empezar
- **3 empresas pagan la tarifa de arranque a precio publicado** (1.500.000 de lista; piso 1.000.000) y firman la mensualidad de 600.000 desde el día 30.
- **Los 3 reciben su informe el día 15**, a tiempo.
- **Al menos 2 de 3 renuevan el día 30** y dan permiso para un caso documentado con referencia.
- Embudo SUPUESTO: unas 20 empresas referidas por contadores y revisores para lograr 3 pagos (15 %, la tasa del panel SIMULADO de la v1).
- **Si los reales quedan muy por debajo del panel** (0 o 1 pago de 20), se le cree a los reales: se vuelve a `/founder-offer` y `/founder-pricing` antes de seguir.

### El calendario (capacidad: 2 arranques al mes, uno por quincena)

Un solo conteo en sitio a la vez. Febrero lleva 2 arranques y marzo 1. Todos los pilotos empiezan un **miércoles**, para que el día 5 (conteo en sitio, lunes) y el día 15 (entrega, jueves) caigan en días hábiles.

| | Piloto 1 | Piloto 2 | Piloto 3 |
|---|---|---|---|
| Cierre de venta (contrato y pago) | 29 ene | 12 feb | 26 feb |
| **Día 0:** pago y bienvenida | **mié 3 feb** | **mié 17 feb** | **mié 3 mar** |
| Día 1: reunión de arranque y archivos | jue 4 feb | jue 18 feb | jue 4 mar |
| Días 1–2: revisión, cuadre, carga, etiquetas | jue 4 – vie 5 feb | jue 18 – vie 19 feb | jue 4 – vie 5 mar |
| Día 5: capacitación y primer conteo en sitio | lun 8 feb | lun 22 feb | lun 8 mar |
| Día 7: punto de control (≥ 50 % contado) | mié 10 feb | mié 24 feb | mié 10 mar |
| Días 5–9: conteo | 8–12 feb | 22–26 feb | 8–12 mar |
| Día 12: reconteo | lun 15 feb | lun 1 mar | lun 15 mar |
| Días 12–13: conciliación | 15–16 feb | 1–2 mar | 15–16 mar |
| Día 14: borrador con el contador | mié 17 feb | mié 3 mar | mié 17 mar |
| **Día 15: entrega** | **jue 18 feb** | **jue 4 mar** | **jue 18 mar** |
| Día 30: renovación | vie 5 mar | vie 19 mar | vie 2 abr |
| Margen hasta el 31 mar si el cliente se demora | 41 días | 27 días | 13 días |

- Los días 3–4 y 10–11 caen en fin de semana. Por eso la carga se aprieta a jueves y viernes, la capacitación pasa al lunes antes del conteo y el reconteo pasa al lunes del día 12. Ajuste respecto a `ops.md`, que usa días corridos.
- El día 15 se corre solo por demoras del cliente, por escrito (`ops.md`).
- **El piloto 3 no puede arrancar después del 3 de marzo.** Entre el 22 y el 28 de marzo están el festivo de San José y Semana Santa (por verificar el calendario de festivos 2027). Un arranque más tarde deja el día 15 encima del 31 de marzo.
- Si el piloto 2 no se cierra a tiempo, el piloto 3 puede tomar su cupo del 17 de febrero. **Nunca dos arranques en la misma quincena.**
- Horas SUPUESTAS: unas 30 h del Fundador por piloto (1,5 veces las 20 h de la tesis). Tres pilotos caben en las 84 h libres de febrero y marzo, pero justo (`ops.md`).

### El día 0 de cada piloto (hoja de ruta)
| Cuándo | Quién | Qué |
|---|---|---|
| Antes del pago | Fundador | Contrato y acuerdo de encargo firmados. Alcance escrito |
| Pago recibido | Contador externo | Factura electrónica de la tarifa de arranque |
| Minuto 0–5 | Fundador | Correo y WhatsApp: «Yo llevo tu arranque», **fecha del día 15 escrita**, plantillas, enlace seguro, lista de una página, tres horarios para el día 1 |
| Mismo día | Desarrollador | Crear la empresa y los usuarios. Probar el enlace de carga |
| Mismo día | Fundador | Invitar al revisor fiscal a la reunión del día 1 |
| Al cierre del día | Fundador | Anotar las horas del día en el registro del piloto |

**Si algo se rompe** (`ops.md`, riesgos):
- El cliente manda los archivos tarde: se corre el día 15 los mismos días, por escrito, ese mismo día.
- El libro no cuadra con el balance: se reporta aparte el día 2. No se esconde.
- No hay señal en la obra: conteo sin conexión; se sincroniza al salir.
- El conteo va por debajo del 50 % el día 7: el Fundador avisa al gerente ese día.
- Se incumple el día 15 por culpa de FREISDOM: se devuelve la tarifa de arranque. Se anota la causa.

### Qué se mide en cada piloto
Lo anota el Fundador en un registro por piloto, el mismo día:
- Horas reales por paso (Fundador y Desarrollador), con cronómetro.
- Horas del cliente: exportar, contar (activos y referencias por hora por pareja).
- Si aceptó 600.000 al mes sin pedir descuento.
- Si pagó la tarifa de arranque, y a cuánto (1.500.000 o 1.000.000).
- Si se entregó el día 15 a tiempo.
- Si renovó el día 30. Si no, por qué, en sus palabras.
- Costos reales: etiquetas, impresión, desplazamientos, nube.
- Si el revisor fiscal usó el informe.

---

## 3. La regla de salida: miércoles 31 de marzo de 2027

**La regla (aprobada por los tres en la junta):** si al 31 de marzo de 2027 no hay **al menos un piloto pagado y entregado en 15 días**, no se radica en la convocatoria 2027 del Fondo Emprender y se replantea la oferta.

| Resultado al 31 mar | Qué pasa |
|---|---|
| 0 pilotos pagados y entregados | **No se radica.** Se vuelve a `/founder-offer` y `/founder-pricing`. Se evalúa la opción de servicio (toma física con software incluido) que propuso Offers. Se espera la siguiente convocatoria |
| 1 piloto pagado y entregado | Cumple la regla mínima. Se radica solo si el resto del go/no-go (sección 4) da sí. La solicitud cuenta lo que pasó, sin inflar |
| 2 o 3 pagados y entregados | Cumple también la exigencia de Monopoly (2 de 3). Se radica si el resto del go/no-go da sí |

**Ningún piloto «casi entregado» cuenta.** Pagado significa tarifa de arranque recibida. Entregado significa informe completo el día 15 (corrido solo por demoras del cliente).

---

## 4. El Fondo Emprender, en paralelo

Lo que se sabe (todo **por verificar** en los términos oficiales): las convocatorias de 2026 abrieron en marzo y cerraron en abril (la 155 cerró hacia el 9 de abril de 2026). Las de 2027 no están publicadas. Si se repite el calendario, abrirían en marzo de 2027. El tope de 2026 fue 42 SMMLV con 1 empleo.

### Lo que debe estar listo antes de que abra la convocatoria (meta: 26 feb 2027)

| Pieza | Dueño | Fecha límite | Estado |
|---|---|---|---|
| Ruta emprendedora del SENA terminada | Fundador | 18 dic | Pendiente |
| Certificado de la universidad (créditos aprobados o semestre) | Fundador | 15 ene | Pendiente |
| CANVAS y tesis con una sola verdad sobre el piloto | Fundador | 11 dic | Pendiente |
| Revisar cada semana si salió la convocatoria 2027 y leer sus términos: perfil, rubros y topes, escala de SMMLV, autoempleo, si cabe un SaaS, fecha de desembolso | Fundador | Cada lunes desde el 11 ene | Pendiente |
| Presupuesto v2 con el SMMLV 2027, contingencia y reserva de 3 arranques | `/founder-cfo` · `/contador` | 22 ene | Pendiente |
| Estados proyectados, TIR, VPN y payback (capítulo 11 de la tesis) | `/contador` | 12 feb | Pendiente |
| Indicadores a comprometer: 1 empleo; unos 10 clientes al mes 12; 80 % en el nicho; visitas al canal por mes; 3 casos documentados | `/founder-plan` | 12 feb | Pendiente |
| Plan de negocio en el formato del fondo, con un hueco marcado para los datos de los pilotos | `/founder-plan` | 26 feb | Pendiente |
| Certificados de antecedentes y declaración de dedicación (sacarlos cerca de la fecha de radicar; vigencia por verificar) | Fundador | La semana en que se radica | Pendiente |
| Revisión de procesos y regulación (datos, factura, contrato) | `/auditoria-interna` | 26 feb | Pendiente |

### Después de los pilotos, antes de radicar
| Pieza | Dueño | Fecha límite |
|---|---|---|
| Rehacer el presupuesto con las horas, los costos y la tarifa de arranque reales. Debe cerrar con el fondo más los ingresos de los pilotos, **sin plata propia**. Si no cierra, se recorta alcance; no se infla la proyección | `/founder-cfo` · `/contador` | 2 abr |
| Casos documentados de los pilotos entregados, con permiso del cliente | Fundador | 2 abr |
| Plan de negocio final con los datos reales | `/founder-plan` | 5 abr |

### Go/no-go para radicar: miércoles 31 de marzo de 2027
**Se radica (go) solo si se cumplen las cinco:**
1. Al menos 1 piloto pagado y entregado en 15 días (regla de salida).
2. El Fundador cumple el perfil de la convocatoria 2027 y terminó la ruta del SENA.
3. La convocatoria acepta un proyecto de software o SaaS (por verificar en los términos).
4. El presupuesto cierra sin plata propia con los datos reales.
5. El CANVAS y la tesis dicen lo mismo que la solicitud.

**Si falla cualquiera: no se radica (no-go).** Se anota la causa y se prepara la siguiente convocatoria.

**Si la convocatoria cierra antes del 31 de marzo** (por verificar): el go/no-go se adelanta al día hábil anterior al cierre, con el mismo criterio. El piloto 1 se entrega el 18 de febrero, así que la regla mínima puede cumplirse desde esa fecha.

**Si la convocatoria no abre en marzo o abril:** los pilotos siguen igual. No dependen del fondo.

---

## 5. Los primeros 30 días después de los pilotos: 1 – 30 abril 2027

En abril caben 2 arranques nuevos (capacidad de `ops.md`). Los números de los pilotos y de esos arranques deciden qué cambia.

| Número | Meta | De dónde sale | Si pasa esto | Qué cambia |
|---|---|---|---|---|
| **Horas del Fundador por arranque** | ≤ 30 h en los pilotos; ≤ 15,5 h desde el arranque 4 | Registro del piloto | Más de 30 h | Capacidad baja a **1 arranque al mes**. Se simplifica la plantilla o se baja el alcance (sedes, activos). `/founder-cfo` recalcula. El analista o contratista por arranque se adelanta (`ops.md`) |
| | | | Menos de 15,5 h | Se mantienen 2 al mes. Se puede subir el alcance del arranque |
| **Aceptación del precio de 600.000** | 3 de 3 sin descuento | Registro de ventas | 2 o más piden descuento o se caen por precio | No se baja a 450.000 (el CFO dice que no da). Se vuelve a `/founder-pricing` y `/founder-offer`: revisar qué incluye la mensualidad o probar el servicio |
| **Aceptación de la tarifa de arranque** | 1.500.000 en al menos 2 de 3 | Facturación | Pagan, pero solo 1.000.000 | Se publica 1.000.000. El presupuesto ya usa esa cifra: no cambia |
| | | | Nadie paga tarifa de arranque | El presupuesto aprobado se cae (sin arranque, la caja necesaria sube a unos 94 M, `cfo.md`). No se radica ese presupuesto: se recorta alcance o se reabre la oferta |
| **Día 15 a tiempo** | 3 de 3 | Fecha de entrega contra contrato | 1 tarde por culpa de FREISDOM | Se devuelve el arranque. Se corrige el paso que falló antes del siguiente arranque |
| | | | 2 o más tarde | Máximo 1 arranque al mes hasta cumplir dos seguidos a tiempo. Disparador de contratación por arranque (`ops.md`) |
| **Renovación el día 30** | ≥ 2 de 3 | Facturación de la mensualidad | 0 o 1 renuevan | El cliente quería la foto, no el control (`ops.md` riesgo 10). Se prueba la opción de servicio: toma física periódica con software incluido. `/founder-offer` la arma |
| | | | 2 o 3 renuevan | Se piden casos y referencias. El Fundador le pide a cada contador que presente a otro cliente |

**Revisiones:**
- **7 abr:** ¿qué dijeron los 3 pilotos en el día 30? ¿Cuántas horas tomó cada paso de verdad? `/founder-cfo` recibe las horas y los costos.
- **14 abr:** ¿cuántas empresas referidas hay en la fila para abril y mayo? ¿Algún contador refirió a más de una? ¿Se radicó en el fondo (si fue go)?
- **30 abr:** ¿se mantiene precio, arranque y alcance? `/founder-plan` recalcula el veredicto con los datos reales. El CEO actualiza `ceo.md`.

---

## Lo que nadie sabe todavía
- Fechas, perfil, montos y rubros de la convocatoria 2027 del Fondo Emprender.
- Cómo se pagan el Desarrollador, el abogado, las etiquetas y los desplazamientos entre diciembre y marzo, sin presupuesto propio y antes del fondo. Los 3 pilotos aportan como máximo 4,5 M en tarifas de arranque. **El Fundador debe resolverlo antes del 18 dic.**
- Si alguna empresa externa paga.
- Cuántas horas toma un arranque de verdad.
- El precio de Giitic.
- Si los revisores fiscales aceptan el informe como evidencia.

---
*Fechas propuestas desde el 6 de diciembre de 2026. Compradores SIMULADOS y costos SUPUESTOS donde se indica. Datos del Fondo Emprender por verificar en los términos oficiales. No es asesoría legal, tributaria ni financiera.*
