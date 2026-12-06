# De dónde sale cada número de `numbers.json`

Ningún costo de este archivo viene de una factura, una cotización o la nómina real de FREISDOM: **todos son estimados** para que el modelo corra. Reemplázalos en este orden.

| número | valor | fuente | qué hacer |
|---|---:|---|---|
| Precio | 900.000 COP/mes | `pricing.md`: punto de indiferencia del panel simulado (~893.000) | Probarlo con compradores reales (ver `launch.md`) |
| Servidores por cliente | 40.000 | Estimado: base de datos y hosting compartidos entre clientes | Mirar la factura real de Supabase y del hosting y dividir por clientes |
| Soporte | 100.000 | Estimado: 2 h/mes por cliente a 50.000 COP/h | Medir horas reales en los primeros clientes |
| Comisión de venta | 90.000 | Estimado: 10 % del precio | Usar el esquema real de comisión |
| Recaudo y facturación | 27.000 | Estimado: ~3 % por pasarela y factura electrónica | Pedir tarifas a la pasarela y al proveedor de factura electrónica |
| Vendedor | 4.000.000/mes | Estimado, con carga prestacional | Nómina real |
| Desarrollo y soporte | 6.000.000/mes | Estimado, una persona | Nómina o contrato real |
| Herramientas | 500.000/mes | Estimado | Sumar suscripciones reales |
| Contador | 800.000/mes | Estimado | Cotización del contador |
| Inversión inicial | 17.500.000 | Estimado: importador de Excel, web con precios, abogado, carga de datos de 5 pilotos | Cotizar cada pieza |
| Rampa de clientes | 0 → 19 en 12 meses | Supuesto; **más optimista que el panel** | Reemplazar con los cierres reales del CRM |
| Capacidad | 60 clientes | Supuesto: lo que una persona de soporte puede atender | Ajustar cuando se mida el soporte real |
