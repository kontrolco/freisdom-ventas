# Talento humano: evaluación de skills y agentes
Fecha: 7 de diciembre de 2026

Alcance pedido: los 8 agentes de `.claude/agents/` en detalle, más una tabla breve de las 15 skills sin detalle por skill. No se borró, movió ni editó ningún agente ni skill.

## Resumen
De los 8 agentes, se mantienen 2 (auditor, seguridad), se reescriben 4 (investigador, analista-digital, creativo, tester), se fusiona 1 (director, con la skill founder-ceo) y se retira 1 (influencer). Ninguno tiene evidencia de uso: cero invocaciones en las transcripciones de este equipo y un solo commit, el que los creó el 20 de septiembre de 2026, antes de que existiera el plan aprobado. Todos describen el CRM de antes del 7 de diciembre (5 etapas, «no hay precio»), usan rutas de Windows y ninguno cubre lo más urgente del plan: construir y probar el módulo «Cuadre en 15».

## De dónde sale la evidencia
- **Git:** `git log --all` (48 commits). Los agentes entraron en `3052a31` (2026-09-20, «Commit inicial de freisdom-ventas») y no se han vuelto a tocar. `git log -S<nombre>` da 23 commits para «auditor», 12 para «seguridad» y 8 para «director», pero es ruido: son las palabras «auditoría», «seguridad» y «marketing director» en los documentos de `founder/`. Con un patrón preciso (`.claude/agents`, `subagent_type`, «agente <nombre>») solo aparece el commit de creación. Los otros cinco nombres aparecen únicamente en `3052a31`.
- **Transcripciones:** en `/root/.claude/projects/` hay 1 sesión principal y 70 transcripciones de subagentes. Solo cubren las sesiones guardadas en esta máquina, no las del equipo de Felipe en Windows. `grep -c '"subagent_type":"<agente>"'` da **0 para los 8**. Los únicos `subagent_type` que aparecen son `general-purpose` (138) y `web-fetch` (2). En esta sesión se trabajó desde `/home/user`, así que es probable (inferencia) que los agentes de `freisdom-ventas/.claude/agents` ni siquiera estuvieran registrados.
- **Archivos de salida:** ningún agente tiene salida en el repositorio. El único que dice escribir archivos (influencer, en `freisdom-ventas\contenido\`) apunta a una carpeta que no existe.
- **Panel `/agentes` del CRM:** `app/agentes/leerAgentes.js` lee estos mismos `.md` del disco en cada visita. Marca «escribe» a creativo, tester e influencer y «navega» a creativo y tester (porque tienen herramientas `mcp__`). El panel los muestra como equipo activo aunque no hay evidencia de que alguno haya trabajado.

## Nómina (agentes)
| Nombre | Tipo | Función | Permisos | Modelo | Uso (evidencia) | Nota | Recomendación |
|---|---|---|---|---|---|---|---|
| investigador | agente | Encuentra dónde vive algo en el código y cómo funciona hoy | Solo lee (Glob, Grep, Read, Bash) | sonnet | Sin evidencia de uso (0 en transcripciones; solo `3052a31`) | 3 | **Reescribir** |
| analista-digital | agente | Revisa consultas, índices y los números del tablero y el embudo | Solo lee (Glob, Grep, Read, Bash) | sonnet | Sin evidencia de uso (0; solo `3052a31`) | 2 | **Reescribir** |
| auditor | agente | Corrección y RLS del CRM antes de dar algo por terminado | Solo lee (Glob, Grep, Read, Bash) | opus | Sin evidencia de uso (0; solo `3052a31`) | 4 | **Mantener** |
| seguridad | agente | Seguridad informática: secretos, rol `anon`, funciones definer, dependencias | Solo lee (Glob, Grep, Read, Bash) | opus | Sin evidencia de uso (0; solo `3052a31`) | 4 | **Mantener** |
| director | agente | Prioriza y acota el alcance antes de tocar código | Solo lee (Glob, Grep, Read, Bash) | opus | Sin evidencia de uso (0; solo `3052a31`) | 2 | **Fusionar con founder-ceo** |
| creativo | agente | Construye pantallas y vigila cómo se ve la app; el único que modifica código | Escribe (Edit, Write, Bash) + navegador (`mcp__Claude_Browser__*`) | opus | Sin evidencia de uso (0; solo `3052a31`) | 3 | **Reescribir** |
| tester | agente | Usa la app en el navegador, reproduce fallos y escribe informes | Escribe (Write, Bash) + navegador (`mcp__Claude_Browser__*`) | opus | Sin evidencia de uso (0; solo `3052a31`) | 3 | **Reescribir** |
| influencer | agente | Tendencias del mercado y borradores para redes; nunca publica | Escribe (Write, Bash) + web (WebSearch, WebFetch) | opus | Sin evidencia de uso (0; solo `3052a31`; carpeta `contenido/` no existe) | 1 | **Retirar** |

## Nómina (skills, tabla breve)
Transcripciones: líneas que nombran `skills/<skill>/SKILL.md` (`grep -c`). Así se lanzaron las skills en esta sesión: un subagente `general-purpose` con la instrucción de seguir el SKILL.md. founder-board es la única invocada además con la herramienta Skill (3 líneas, como `freisdom-ventas:founder-board`). Sin detalle por skill, por pedido del accionista.

| Skill | Función | Salida y último commit | Transcripciones | Recomendación |
|---|---|---|---|---|
| founder-board | Junta de 3 lentes que vota la idea | `board.md`, `asamblea.md`, `aval-fondo.md`, `junta-3.md` (3a0d815, 7 dic) | 2 + 3 por la herramienta Skill; 12 subagentes | Mantener |
| founder-competitors | Mapa de competidores con fuentes | `competitors-v2.md` (9ea47ab) | 5 | Mantener |
| founder-consumer | Panel simulado de compradores | `panel-v2/` (f15ffcc) | 1 | Mantener (en pausa: `offer.md` dice que no se corre otro panel) |
| founder-pricing | Precio y escalera de precios | `pricing.md` (4 commits) | 5 | Mantener |
| founder-offer | Oferta «Cuadre en 15» | `offer.md`, `pitch.md` (3 commits) | 5 | Mantener |
| founder-cfo | Economía unitaria y caja | `cfo.md`, `numbers.json` (4 commits) | 2 | Mantener (orden 13 pendiente) |
| founder-marketing | Canal y campaña | `marketing.md` (4 commits) | 5 | Mantener (orden 14 pendiente) |
| founder-brand | Nombre, voz y apariencia | `brand.md` (1 commit, f15ffcc) | 1 | Mantener (A5 pide alinear `brand.md`) |
| founder-ops | Recorrido del día 0 al 15 | `ops.md` (3 commits) | 5 | Mantener |
| founder-launch | Pilotos y go/no-go | `launch.md` (3 commits) | 5 | Mantener |
| founder-plan | Plan con veredicto calculado | `business-plan.md`, `summary.md`, `one-pager.md` | 3 | Mantener |
| founder-ceo | Convierte lo de la junta en órdenes | `ceo.md` (8 commits, 6683dea) | 4 | Mantener |
| contador | NIIF y Estatuto Tributario del módulo y del negocio | `contador.md`, `contador-modulo.md` | 13 | Mantener |
| auditoria-interna | Procesos, regulación y control interno (COSO) | `auditoria-interna.md` | 7 | Mantener (se pisa con auditor y seguridad en la lectura del RLS del CRM, ver abajo) |
| talento-humano | Evalúa skills y agentes | este archivo | 5 (incluye esta corrida) | Mantener |

Las 15 skills tienen salida en `founder/` y commits; las de esta sesión (founder-*, contador, auditoria-interna, founder-ceo) aparecen en las transcripciones. Ninguna se recomienda retirar.

## Lo que comparten los 8 agentes
1. **Rutas de Windows.** Todos dicen que el proyecto está en `C:\Users\Felipe Pinilla\freisdom-ventas` y que producción está en `C:\Users\Felipe Pinilla\freisdom-copia`. En esta máquina el repositorio está en `/home/user/freisdom-ventas` y `freisdom-copia` no existe. En el equipo de Felipe pueden estar bien; desde aquí no se puede verificar.
2. **Escritos antes del plan.** Son del 20 de septiembre de 2026. El plan aprobado, la hoja maestra y `sql/10_plan_cuadre15.sql` son del 6 y 7 de diciembre. Ninguno lee `founder/hoja-maestra.md`.
3. **Solo cubren el CRM.** El plan vende un módulo de toma física y conciliación que, según `junta-3.md`, todavía no existe como código, y ese código no está en este repositorio. Ningún agente lo construye ni lo prueba.
4. **«La base es compartida con producción».** Lo dicen auditor, seguridad, analista-digital e investigador. `.env.local.example` dice lo contrario (proyecto propio), `README.md` dice que se puede compartir, y A4 de `ceo.md` pide separarlo y sigue pendiente. Mientras A4 no se cierre, la advertencia es prudente; cuando se cierre, hay que corregirla en los cuatro.

## Detalle por integrante

### investigador
- **Función:** encontrar dónde está algo y cómo funciona hoy. Responde con `archivo:línea` y no propone nada.
- **Evidencia de uso:** sin evidencia de uso. 0 como `subagent_type` en las transcripciones de este equipo; solo el commit `3052a31`.
- **Le sirve al plan:** sí, para tocar el CRM sin romperlo (A4, A12) y antes de aplicar `sql/10`.
- **Se pisa con:** poco. Comparte la lectura de SQL con analista-digital.
- **Está bien hecho:** las instrucciones son claras y los permisos mínimos. Pero el mapa del repositorio está viejo:
  - la lista de `app/` no incluye `agentes`, `informes` ni `referidores`;
  - no menciona `sql/10_plan_cuadre15.sql`, que hoy redefine `avanzar_negocio`, las etapas, `productos` y `referidores`;
  - dice que `sql/compacto/` son los mismos archivos, pero `compacto` no tiene el 10 y trae un `todo_lo_que_falta.sql` que no tiene equivalente.
- **Riesgos:** bajos, porque solo lee. Con el mapa viejo puede dar por buena la versión anterior de una regla.
- **Recomendación y por qué:** **Reescribir.** Actualizar el mapa (`app/agentes`, `app/informes`, `app/referidores`, `sql/09`, `sql/10`, la diferencia con `compacto`) y apuntar a `founder/crm-plan.md` como el estado del CRM.

### analista-digital
- **Función:** medir consultas, índices y los números del tablero y el embudo.
- **Evidencia de uso:** sin evidencia de uso (0 en transcripciones; solo `3052a31`).
- **Le sirve al plan:** a medias. Su foco es que el CRM escale a 50.000 filas, y el plan tiene un vendedor y 3 pilotos hasta el 31 de marzo de 2027. Lo que el plan sí necesita medir son el canal (30 contactados y 5 reuniones al 18 de diciembre) y los pilotos pagados (3 de 3) para el go/no-go. Eso hoy sale de `canal_resumen()` y `avance_pilotos()` en `sql/10`, que el agente no conoce.
- **Se pisa con:** investigador (lectura de SQL) y auditor (correctitud de consultas).
- **Está bien hecho:** el principio («las cuentas en la base», «nunca presentes supuestos como datos») es bueno. Lo concreto ya no corresponde:
  - «las cinco etapas llevan 60 %» y «plazos 2, 3, 5, 15, 7 días»: hoy son 7 etapas más «Mensualidad activa» y «Perdido», con conversiones supuestas sacadas de `marketing.md` §7;
  - `embudo()`, `tablero()` y `actividad_por_vendedor()` siguen existiendo (`sql/03_consultas.sql:73, 135, 177`), pero el tablero nuevo también lee `avance_pilotos()` y `canal_resumen()`.
- **Riesgos:** bajos, porque solo lee. Con datos viejos puede reportar como hallazgo algo que ya cambió.
- **Recomendación y por qué:** **Reescribir.** Que mida lo que decide el 31 de marzo: canal contra meta, pilotos pagados, horas reales por arranque (las que pide `contador.md`) y conversiones reales del embudo nuevo. Si no se reescribe, fusionarlo con investigador.

### auditor
- **Función:** corrección del código y del RLS del CRM: aislamiento del esquema `ventas`, funciones definer e invoker, reglas que la base debe garantizar.
- **Evidencia de uso:** sin evidencia de uso (0 en transcripciones; solo `3052a31`). Las coincidencias de `git log -S auditor` son la palabra «auditoría».
- **Le sirve al plan:** sí. A3 (probar el aislamiento por empresa) y A4 (confirmar que `07` y `09` están aplicados) son exactamente su oficio, y `sql/10` hay que revisarlo antes de correrlo en la base (el fundador debe correrlo antes del 14 de diciembre).
- **Se pisa con:**
  - seguridad, en el RLS; el propio archivo reparte el trabajo (él revisa hacia adentro, seguridad hacia afuera) y el reparto es razonable;
  - la skill auditoria-interna, que en H2 ya hizo una «lectura» del RLS del CRM (`auditoria-interna.md` línea 48). Son oficios distintos: auditoria-interna revisa procesos y normas, el auditor revisa código. Lo sano es que auditoria-interna cite al auditor en vez de leer el SQL ella misma.
- **Está bien hecho:**
  - instrucciones claras, permisos mínimos y criterio de gravedad honesto;
  - las funciones que nombra existen: `mi_rol`, `es_super`, `alcanza_vendedor` en `sql/02`; `avanzar_negocio` y `marcar_perdido` en `sql/06`; `mover_negocio` en `sql/07`;
  - `avanzar_negocio` se redefine en `sql/10:498`, sigue `security invoker` y con `search_path`, como el agente exige.
- **Riesgos:** bajos, porque solo lee. Lo único que no corresponde son las rutas de Windows y no mencionar `sql/10`.
- **Recomendación y por qué:** **Mantener.** Es el que más sirve hoy, para revisar `sql/10` antes de que el fundador lo corra. Cuando se toque, agregarle `sql/10` y la referencia a A3 y A4.

### seguridad
- **Función:** qué puede hacer alguien de afuera: secretos, lo que alcanza la llave `anon`, funciones definer, sesión, entradas, dependencias.
- **Evidencia de uso:** sin evidencia de uso (0 en transcripciones; solo `3052a31`). Las coincidencias de `git log -S seguridad` son la palabra común.
- **Le sirve al plan:** sí. Antes de cargar datos reales de un cliente (A2, A3) alguien tiene que mirar desde afuera.
- **Se pisa con:** auditor (reparto escrito y razonable) y auditoria-interna, en la misma lectura de H2.
- **Está bien hecho:** sí. Permisos mínimos, prohíbe atacar producción sin autorización y lo que nombra existe (`alta_vendedor` en `sql/06`, `mi_equipo` y `tiene_acceso` en `sql/02`, las variables `NEXT_PUBLIC_` en `lib/supabaseClient.js:10-11`).
- **Riesgos:** su archivo dice que la `SUPABASE_SERVICE_ROLE_KEY` de producción «quedó impresa en pantalla durante la instalación y no se ha rotado». **Eso no aparece en ninguna orden de `ceo.md` ni en `auditoria-interna.md`.** Desde aquí no se puede verificar si se rotó.
- **Recomendación y por qué:** **Mantener.** Y llevar al tablero del CEO la pregunta de la llave sin rotar (ver Huecos).

### director
- **Función:** decidir qué se hace y en qué orden antes de tocar código. Una decisión, no un menú.
- **Evidencia de uso:** sin evidencia de uso (0 en transcripciones; solo `3052a31`). Las coincidencias de `git log -S director` son «marketing director» en los documentos del paquete Founder.
- **Le sirve al plan:** hoy no. La prioridad la pone la skill founder-ceo en `ceo.md`, con órdenes, responsables y estado. Las premisas del director ya no corresponden:
  - «No hay precio, es el pendiente número uno»: ya hay precio (600.000 al mes y 1.500.000 de arranque, en la hoja maestra y en la tabla `productos` de `sql/10`);
  - «las cinco llevan 60 %»: ya no son cinco etapas.
  - Siguen siendo ciertas: ninguna conversión medida, ningún cliente externo que haya pagado.
- **Se pisa con:** founder-ceo, en decidir qué sigue y en qué orden. El director solo planea el código del CRM; el CEO planea el negocio entero, incluido el CRM (A4, A12).
- **Está bien hecho:** las reglas de decisión son buenas («lo reversible se hace, lo irreversible se pregunta», «lo que no se nombra se asume hecho»). Solo lee.
- **Riesgos:** dos tableros de prioridades que se contradicen. Con sus premisas viejas, el director pondría «falta el precio» por encima de lo que ordenó la junta.
- **Recomendación y por qué:** **Fusionar con founder-ceo.** Las reglas de decisión pasan a la skill del CEO para las órdenes técnicas, y el agente se retira. Se pierde un planificador de código de solo lectura, que hoy nadie usa.

### creativo
- **Función:** construir y rediseñar pantallas del CRM y vigilar cómo se ven. Es el único con permiso para modificar código.
- **Evidencia de uso:** sin evidencia de uso (0 en transcripciones; solo `3052a31`). Las pantallas nuevas (`app/referidores`, `app/agentes`, `app/informes`) se hicieron en la sesión principal, no con este agente.
- **Le sirve al plan:** sí para el CRM (A12 y lo que siga de `crm-plan.md`). No cubre el módulo que se vende.
- **Se pisa con:** founder-brand, solo en la marca: el creativo usa morado `#6C2BD9` y azul `#1E40AF` (`app/globals.css:11, 17`), que son los del CRM y no tienen por qué ser los de `brand.md`. No es un choque real.
- **Está bien hecho:**
  - las convenciones que describe existen: `lib/formato.js`, `lib/reglas.js`, los tokens de marca, `'use client'` y `Marco` en `app/tablero/page.jsx`, el selector «Mover a…» en `app/components/DialogoMover.jsx` y `ModalNegocio.jsx`, `npm run lint` y `npm run build` en `package.json`;
  - **herramientas que probablemente no existen:** `mcp__Claude_Browser__preview_start`, `navigate`, `computer`, `read_page`, `resize_window` y `read_console_messages` no están en esta sesión. El nombre `Claude_Browser` mezcla una herramienta de vista previa (`preview_start`, que usa `.claude/launch.json`) con herramientas de navegador. Si en el equipo de Felipe el servidor se llama distinto, el agente se queda sin navegador y sin avisar. No se pudo verificar en Windows;
  - el archivo dice «es el único del equipo que modifica archivos», pero tester e influencer también tienen Write.
- **Riesgos:** escribe código y corre Bash con modelo opus. Es el permiso correcto para su oficio, pero es el agente con más alcance.
- **Recomendación y por qué:** **Reescribir.** Corregir los nombres de las herramientas de navegador contra lo que de verdad está instalado, quitar la frase de «único que escribe», agregar las pantallas nuevas y `sql/10`, y decir si el módulo del producto le toca o no.

### tester
- **Función:** usar la app en el navegador para encontrar fallos y escribir informes con pasos para reproducirlos.
- **Evidencia de uso:** sin evidencia de uso (0 en transcripciones; solo `3052a31`). La prueba local del SQL 10 (`founder/crm-prueba-local.md`, commit `797e4a8`) se hizo en la sesión principal, no con este agente.
- **Le sirve al plan:** sí para el CRM antes del 14 de diciembre. Más le serviría al plan probar el módulo antes del piloto 1, que hoy no tiene probador.
- **Se pisa con:** auditor, en razonar si la base garantiza las reglas. Se puede tolerar.
- **Está bien hecho:** el método es bueno (estados vacíos, doble clic, dos pestañas, 375 px, consola y red). Los flujos ya no corresponden:
  - «al entrar a la etapa 2 exige módulos, cantidad de activos y cómo controlan hoy; a la 5 exige el valor»: hoy `lib/reglas.js:46-58` exige la fuente para entrar a «reunión» y activos, arranque y mensualidad para «propuesta»;
  - no conoce «Mensualidad activa» (antes «Ganado»), el piso del arranque, la pantalla Referidores ni la regla del referido con autorización;
  - mismas herramientas `mcp__Claude_Browser__*` que creativo, más `find`, `form_input` y `read_network_requests`, sin verificar.
- **Riesgos:** tiene Write aunque «nunca arregla el código» y no hay suite de pruebas donde escribir. Es más permiso del necesario, y el panel `/agentes` lo marca «escribe».
- **Recomendación y por qué:** **Reescribir.** Poner los flujos de `sql/10` (etapas 10 a 70, exigencias de propuesta, piso de 1.000.000, referido con autorización, Referidores), corregir las herramientas de navegador, quitar Write o limitarlo a una carpeta de informes, y agregar la prueba del módulo cuando exista.

### influencer
- **Función:** buscar tendencias en la web y escribir borradores para redes sociales. Nunca publica.
- **Evidencia de uso:** sin evidencia de uso (0 en transcripciones; solo `3052a31`). La carpeta donde dice guardar (`freisdom-ventas\contenido\`) no existe en el repositorio.
- **Le sirve al plan:** no, y lo contradice:
  - describe FREISDOM como «control de inventarios y activos fijos… con módulos que se activan cuando se necesitan —caja menor, legalizaciones, producción, proyectos, equipos, móviles—». La hoja maestra prohíbe decir «que FREISDOM… tiene otros módulos en el año 1» y `ceo.md` deja caja menor, legalizaciones y producción fuera del alcance;
  - su público son «dueños y administradores de pymes»; el canal aprobado son contadores y revisores fiscales, con contacto personal;
  - escribe para redes, y `marketing.md` pone la pauta en LinkedIn, Google y redes en 0;
  - dice «no existe lista de precios»: ya existe (600.000 y 1.500.000).
- **Se pisa con:** founder-marketing (ganchos, mensajes, calendario y el webinar del 25 de febrero en `marketing.md`) y founder-competitors (mirar el mercado con fuentes).
- **Está bien hecho:** la regla de no inventar cifras, testimonios ni casos es excelente, y la hoja maestra ya la recoge en «Lo que no se dice». El resto quedó desalineado.
- **Riesgos:** **el más alto de los 8.** Tiene Write y web, y si se usa produciría contenido que contradice la hoja maestra (otros módulos, público equivocado). Un texto así, mandado a un contador, es una promesa que después hay que sostener.
- **Recomendación y por qué:** **Retirar.** Se pierde un vigía de tendencias con búsqueda web y un redactor de borradores. founder-marketing ya cubre los mensajes del canal y founder-competitors el mercado. Si el accionista quiere un redactor (por ejemplo para los 30 mensajes a contadores o el material del webinar), conviene más reescribirlo desde cero con la hoja maestra como única fuente.

## Huecos
1. **Nadie construye ni prueba el módulo que se vende.** `junta-3.md` dice que el módulo no existe como código y nadie tiene pagado construirlo. Los cambios C1 a C8 de `contador-modulo.md` deben estar el 1 de febrero de 2027. Los 8 agentes solo conocen el CRM, y el código del módulo no está en este repositorio. Es el hueco más importante.
2. **La llave de servicio sin rotar.** Según `seguridad.md`, la `SUPABASE_SERVICE_ROLE_KEY` de producción quedó impresa durante la instalación y no se rotó. Ninguna orden de `ceo.md` lo recoge. No se pudo verificar desde aquí.
3. **Nadie revisa `sql/10` antes de correrlo en la base.** El fundador debe aplicarlo antes del 14 de diciembre. auditor y seguridad pueden hacerlo, pero nadie se lo ha encargado.
4. **Medición para el go/no-go del 31 de marzo:** canal contra meta, pilotos pagados, horas reales por arranque. Lo cubriría analista-digital reescrito.

## Decisiones que necesito del accionista
- ¿Retiras **influencer**? Contradice la hoja maestra y founder-marketing ya hace su trabajo.
- ¿Fusionas **director** con **founder-ceo**? Pasan sus reglas de decisión a la skill y se retira el agente.
- ¿Autorizas reescribir **investigador, analista-digital, creativo y tester** con el CRM de `sql/10`, las rutas reales y las herramientas de navegador verificadas en tu equipo?
- ¿Quién construye y prueba el módulo «Cuadre en 15»? Es el hueco 1 y la decisión 0 de `ceo.md`.
- ¿Ya se rotó la llave de servicio de Supabase? Si no, ¿la agregamos como orden?

## Aplicado el 7 dic 2026
- **influencer:** retirado (`.claude/agents/influencer.md` ya no está).
- **director:** fusionado en la skill founder-ceo; el agente ya no está.
- **Reescritos 4:** investigador, analista-digital, creativo y tester. Rutas relativas a la raíz del repositorio (sin Windows), el CRM después de `sql/10` (etapas por clave, `productos` con 600.000 y arranque 1.500.000 con piso 1.000.000, `referidores`, A4/A6, metas de 3 pilotos al 31 mar 2027 y canal 30/5 al 18 dic), pendientes actuales de la hoja maestra y `junta-3.md`, y la regla de que un agente nunca corre SQL contra producción. Creativo y tester usan Playwright, `npx eslint app lib` y `npm run build` si no hay herramientas de navegador, y miran los cambios en el preview de Vercel de la rama de trabajo. Tester escribe solo en `pruebas/`.
- **auditor y seguridad:** se mantienen sin cambios (siguen con las rutas de Windows y sin `sql/10`; se tocan aparte).
