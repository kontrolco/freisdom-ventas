# Brief de la junta, sesión 4 (14 de diciembre de 2026)

## La pregunta
Han pasado 7 días desde la junta 3 (`founder/junta-3.md`). ¿Qué cambió, qué condiciones de la junta 3 se cumplieron, qué sigue faltando para el piloto 1 (3 feb 2027) y el Fondo Emprender (31 mar 2027), y qué hacer con las herramientas nuevas (Croma, Firecrawl, hackathon GovTech de Croma)? Cada miembro: puntaje, voto, qué cambió para bien o para mal, lo más grave hoy, y las 3 cosas de esta semana.

## Lo nuevo desde la junta 3 (hechos)
- **El fundador es contador público.** Lleva él RUT, IVA, factura y la revisión NIIF/tributaria del módulo; no puede ser revisor fiscal de FREISDOM ni de un cliente (por verificar, Ley 43 de 1990). Ver `hoja-maestra.md`.
- **Decisiones del accionista:** factura como persona natural hasta la SAS (después del 1 ene 2027; ojo: algunas convocatorias del Fondo podrían pedir no tener empresa constituida, por verificar, `plan-sena.md`). Gastos antes del fondo: los paga él, sin salarios ni desarrollador pagado (opción a). Sigue sin decidirse **quién construye el módulo** (C1–C8 antes del 1 feb).
- **Hecho:** CANVAS de la tesis corregido («piloto interno de validación, sin pago»); borradores legales (contrato SaaS con garantía, encargo de datos, política de datos, contrato del desarrollador y cesión del código) en `legal/`; `plan-contadores.md` (30 contactos del 14 al 18 dic, mensajes listos); `plan-sena.md`; `plan-producto.md` con plan B manual y 5 plantillas de Excel + informe de ejemplo (`plantillas/`).
- **CRM unido al plan y publicado** (PR #2 unido a main el 7 dic): etapas del proceso aprobado, precios, Referidores, meta «3 pilotos pagados», pestaña Plan solo para el administrador. Revisado por los agentes auditor y seguridad; hallazgos corregidos y probados en base local. **No se ha confirmado que el fundador corrió `sql/10_plan_cuadre15.sql` en Supabase.**
- **Talento humano** (`talento-humano.md`): de 8 agentes, ninguno se había usado; se retiró influencer, director pasó al CEO, 4 actualizados, auditor y seguridad se mantienen.
- **Croma** (`croma.md`): API de datos de gobierno. Prueba: 553 constructoras de Bogotá con ingresos ≥ 5.000 M en 2025 (Supersociedades) con NIT y estados financieros; **la marca «FREISDOM» no tiene registro ni solicitud en la SIC**; 37 documentos de doctrina DIAN sobre faltantes de inventario. Cobra por consulta (por verificar).
- **Hackathon GovTech de Croma:** perks para participantes inscritos: plan Hobby de Croma, créditos de Claude, USD 400 ClickHouse, MotherDuck, TypeSafe, Firecrawl. Fechas y condiciones de propiedad intelectual no verificadas.
- **Firecrawl:** el fundador ya lo activó. Uso propuesto: enriquecer la lista de constructoras con datos de empresa de sus sitios web; vigilar precios de competidores; con cuidado de Ley 1581 para datos personales.

## Lo que sigue igual
- Ningún cliente externo ha pagado. Cero contadores contactados al 13 dic (el plan empieza hoy, 14 dic).
- Veredicto calculado del plan: «Todavía no». Equilibrio 27 clientes; año 1 −83,5 M; ~43 M antes del desembolso sin fuente.
- El código del producto (freisdom.com / app.freisdom.com, proyecto Vercel `freisdom-aa57`) no está en el repositorio revisado; no se ha hecho el inventario de qué hace.

Leer para detalle: `junta-3.md`, `ceo.md`, `hoja-maestra.md`, `croma.md`, `plan-contadores.md`, `plan-producto.md`, `talento-humano.md`, `crm-plan.md`, `legal/README.md`.
