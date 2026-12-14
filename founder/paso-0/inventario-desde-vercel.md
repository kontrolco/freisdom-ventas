# Paso 0 · Lo que se ve de freisdom.com desde Vercel (14 dic 2026)

**Cómo se sacó:** se leyó, sin cambiar nada, la lista de archivos del despliegue de producción del proyecto Vercel `freisdom-aa57` (dominios app.freisdom.com, freisdom.com). Despliegue `dpl_GCKazfLr3YjG9sbrkdFT8DmV5JYx`, estado READY.

**Límites:** Vercel devolvió 426 de 1.030 archivos. Las carpetas `src/app` y `src/sql` (55 archivos) vinieron incompletas, así que **no se ha visto el código de las pantallas ni el esquema completo**. Esto dice qué pantallas existen, no si funcionan. La lista de comprobación de `plan-producto.md` §a.1 sigue pendiente de probar a mano.

## Lo que hay
- Aplicación Next.js con Node 24, con versión para celular (`twa-manifest.json`, pantallas `mobile` y `moviles`).
- Conexión con Alegra (`lib/alegraSync.js`), alertas, auditoría (`lib/auditoria.js`) y respaldos (`docs/RESPALDOS.md`).
- Archivos SQL vistos: `01_mantenimiento_predictivo`, `02_geolocalizacion`, `03_seguridad_industrial`, `04_firma_digital` (y unos 55 más sin listar).

## Pantallas (unas 60)
**Las que tocan el piloto «Cuadre en 15»:** `activos`, `activos-fijos`, `inventario`, `inventarios`, `kardex`, `moviles`, `mobile`, `contabilidad`, `auditoria`, `reportes`, `trazabilidad`, `portal-cliente`.

**El resto:** admin, bi, caja (admin, menor, usuario), calidad, colaboración, comercial, comisiones, contratos, costeo, crm, dashboard, equipos (admin, usuario), facturación, finanzas, firma digital, flotas, integraciones, legal, legalizaciones (admin, usuario), logística, mantenimiento predictivo, mapa, módulos, nómina, OTs, perfil, precios, presupuestos, producción (admin, usuario), proyectos, registro, residuos, RR. HH., seguridad, soporte, super-admin, turnos, unirse.

## Lo que significa
1. freisdom.com es un ERP amplio para constructoras, no solo un módulo de inventarios. El piloto necesita 3 funciones (importador y cuadre, conteo ciego sin señal, informe de 6 puntos). Lo primero es probar si `activos-fijos`, `inventario`, `kardex` y `moviles` ya hacen parte de eso.
2. El código de producción no está en ningún repositorio de GitHub conectado. Para mejorar el producto con orden hace falta un repositorio privado de la empresa (`plan-producto.md` §a.3) y trabajar sobre una copia, no sobre producción. En Vercel ya existe el proyecto `freisdom-copia`.
