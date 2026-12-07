# Plantillas de «Cuadre en 15»

7 de diciembre de 2026. Sirven para la app y para el plan B manual de `founder/plan-producto.md` (sección d). Cada archivo trae una hoja «Instrucciones». Los encabezados azules son obligatorios y los grises opcionales. Las listas desplegables y las fórmulas ya vienen puestas.

| Archivo | Quién lo llena | Para qué | Hojas |
|---|---|---|---|
| `activos-fijos.xlsx` | El cliente exporta y FREISDOM carga | Listado de activos a la fecha de corte (grupo 15). El valor neto se calcula como costo menos depreciación y se compara con el libro. Trae columnas opcionales de vida útil y base fiscal (C10) | Instrucciones, Activos, Responsables, Ubicaciones, Cuadre |
| `inventario.xlsx` | El cliente exporta y FREISDOM carga | Auxiliar de inventarios por bodega u obra (grupo 14). El costo total se calcula como cantidad por costo. Guarda la fórmula de costo como dato (C11) | Instrucciones, Inventario, Ubicaciones, Cuadre |
| `movimientos-post-corte.xlsx` | El almacenista | Entradas y salidas entre la fecha de corte y el conteo, con su soporte, o la decisión escrita de congelar (C1) | Instrucciones, Movimientos, Decisión |
| `conteo.xlsx` | La pareja de conteo | Conteo ciego, sin la cantidad del libro. Estado bueno, dañado, obsoleto o sin uso (C4), foto y hora. Cierre de ubicación con huella SHA-256 (C8). Trae una hoja para imprimir si no hay celular ni señal | Instrucciones, Conteo, Cierre, Impresa |
| `informe-ejemplo.xlsx` | FREISDOM (muestra) | Informe del día 15 con los 6 puntos y **datos ficticios** de «Constructora Ejemplo S.A.S.». Muestra C1, C2, C3, C5, C6, C7, C8 y los indicios de deterioro (C4) en una hoja aparte. Sirve de molde para el plan B y para mostrarlo a revisores fiscales | Instrucciones, 1 Resumen, 2 Diferencias, 3 Activos por responsable, 4 Borrador de ajustes, 5 Registro de conteos, 6 Base, Indicios de deterioro |

## Reglas que llevan las plantillas
- **Cuadre libro-balance:** las hojas «Cuadre» suman el listado por cuenta y lo restan del saldo del balance de prueba. Si hay diferencia, se reporta aparte.
- **Reglas de valor (C2):** el inventario se valora al costo del libro, el activo al valor neto en libros y el sobrante va **sin valor** hasta que lo asigne el contador del cliente.
- **Leyenda (C7):** el informe no es comprobante contable, ni dictamen, ni documento tributario. Va en cada hoja del informe.
- **Datos personales:** la cédula solo se pide si el cliente la exige para el acta. Nada se manda por WhatsApp.

## Cómo se regeneran
Se hicieron con Python y openpyxl. El script no está en el repositorio. Si se cambian las columnas, hay que cambiar también `ops.md` §2 y la lista de comprobación del Paso 0 en `plan-producto.md`.

*El informe de ejemplo usa una empresa, unas personas, unas obras, unos documentos y unas cifras inventados. No es asesoría contable ni tributaria.*
