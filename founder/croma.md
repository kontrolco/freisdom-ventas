# Croma (api.croma.run): ¿le sirve a FREISDOM?
12 de diciembre de 2026. Probado con el conector de Croma ya instalado en Claude (la página api.croma.run no abrió desde aquí: el dominio no resolvió).

**Qué es:** una API de datos públicos de gobierno (Colombia y otros países): RUES, Supersociedades, DIAN, SIC, Junta Central de Contadores, SECOP, Rama Judicial, listas de sanciones, entre otros. Cobra por consulta (precio por verificar en croma.run).

## Veredicto: sí sirve, en 4 frentes

| Uso | Herramienta de Croma | Prueba hecha (12 dic) | Para qué en el plan |
|---|---|---|---|
| **Lista de prospectos** | `supersociedades_companies_search` (macrosector construcción, Bogotá, ingresos mínimos) | **553** constructoras de Bogotá con ingresos ≥ 5.000 M en 2025, con NIT, dirección, activos, pasivos y flujo de caja | Elegir las pymes medianas a las que los 30 contadores pueden presentar FREISDOM; ver tamaño de activos antes de la reunión |
| **Marca** | `sic_ip_trademarks_search` | **«FREISDOM» no tiene registro ni solicitud en la SIC** | Riesgo: cualquiera puede registrarla. Orden a `/founder-brand`: radicar la marca (clase 42 software, 35 y 36 por verificar) |
| **Revisión tributaria del módulo** | `dian_doctrina_search`, `dian_doctrina_document` | 37 documentos sobre faltantes de inventario, incluida una sentencia del Consejo de Estado (2005) sobre si son deducibles las pérdidas de mercancías con inventario permanente | Cerrar los 3 «por verificar» del contador (art. 62, IVA en faltantes y bajas, tope del 3 %) con la norma y la doctrina |
| **Debida diligencia** | `jcc_accountant`, `jcc_sanctions_search`, `rues_entity_by_nit`, `procuraduria_disciplinary_records`, listas de sanciones | No probado aún | Verificar que los contadores referidores no estén sancionados; confirmar NIT y estado de cada cliente antes del contrato |

## Más adelante (no antes de los pilotos)
- `dian_facturacion_*`: con autorización del cliente, leer sus facturas electrónicas recibidas para detectar compras de activos que no están en el auxiliar. Sería una función del producto, con tratamiento de datos y encargo (`legal/encargo-tratamiento.md`).
- `secop_*`: saber qué constructoras tienen contratos públicos activos (señal de obras y de interventoría exigente).

## Cuidados
- Cada consulta puede tener costo: usarlo para la lista corta, no para barrer todo.
- Datos personales (contadores, representantes legales): tratarlos según `legal/politica-datos.md`.
- No usar Croma para conectarse a cuentas bancarias o a la DIAN del cliente sin contrato y autorización escrita.
