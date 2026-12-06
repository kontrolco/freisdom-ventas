# Lanzamiento de FREISDOM

> Fechas propuestas desde hoy, 6 de diciembre de 2026. Ajústalas a tu calendario real. Dueños: **F** = fundador, **V** = vendedor, **T** = persona técnica.

## 1. La prueba antes de gastar: 3 pilotos pagados

Antes de contratar a nadie más o gastar la inversión inicial completa, vender **3 pilotos a empresas externas con el precio publicado**.

- **La línea de éxito, escrita antes de empezar:** de **20 prospectos** del grupo «apagando incendios» contactados con la tabla de precios, **al menos 3 aceptan el piloto** y **al menos 1 paga** al día 15, entre el 18 de enero y el 31 de marzo de 2027.
- **Comparación con el panel:** el panel simulado dio 15 % con la oferta nueva (3 de 20). Si los reales quedan muy por debajo (0 o 1 piloto de 20), **creerle a los reales** y volver a `/founder-offer` o `/founder-pricing` antes de seguir.
- **Qué se mide en cada piloto:** horas reales de carga de datos, si alguien entra cada semana y si paga al día 15. Esos tres números reemplazan los estimados de `numbers.json`.

## 2. La cuenta regresiva

| semana | tarea | dueño | fecha límite | ruta crítica |
|---|---|---|---|:-:|
| 7–11 dic | Confirmar marca «FREISDOM» en el SIPI de la SIC, dominio y redes (`brand.md`) | F | 11 dic | |
| 7–18 dic | Política de tratamiento de datos y contrato de servicio con garantía (`ops.md`) | F + abogado | 18 dic | **Sí** |
| 7–18 dic | Revisar RUT, facturación electrónica e IVA del software con el contador | F | 18 dic | **Sí** |
| 14 dic–8 ene | Importador de Excel en el producto (o plantilla y carga manual mientras tanto) | T | 8 ene | **Sí** |
| 14 dic–8 ene | Tabla de precios en el producto y en la web | T | 8 ene | **Sí** |
| 11–15 ene | Probar la carga con un Excel real de prueba y medir el tiempo | T | 15 ene | **Sí** |
| 11–15 ene | Número de WhatsApp de soporte y respuesta en < 4 h hábiles probada una semana | T | 15 ene | |
| 11–15 ene | Elegir 2 sectores de entrada y armar la lista de 20 prospectos «apagando incendios» | V | 15 ene | |
| 18 ene | Arranca la campaña de −14 días (`marketing.md`) | V | 18 ene | |
| 25–29 ene | **Ensayo:** carga y piloto completo con una empresa amiga o el piloto interno | F + T | 29 ene | **Sí** |
| **1 feb** | **Lanzamiento: abren los 5 cupos fundadores** | Todos | 1 feb | |

**La ruta crítica** es el importador de Excel y el contrato con la garantía: si se atrasan, se atrasa el lanzamiento, porque la oferta entera se basa en «sin digitar» y «no pagas si no lo usan».

## 3. El día del lanzamiento (lunes 1 de febrero de 2027)

| hora | quién | qué |
|---|---|---|
| 8:00 | T | Revisar que la web, el formulario y el WhatsApp funcionen |
| 8:30 | F | Publicación en LinkedIn: «Hoy abrimos 5 cupos fundadores» |
| 9:00–12:00 | V | Llamadas y WhatsApp a los 20 prospectos de la lista, con la tabla de precios |
| 9:00–18:00 | T | Responder el WhatsApp de soporte en menos de 1 hora ese día |
| 14:00 | F + V | Llamar a los 10 contadores contactados en enero |
| 17:30 | Todos | Revisión de 15 minutos: solicitudes, demos agendadas, problemas |

**Si algo se rompe** (riesgos en `ops.md`): si se cae la web, mandar la tabla de precios en PDF por WhatsApp; si llega más de un Excel el mismo día, decir la fecha real de carga en vez de prometer 48 horas.

## 4. Los primeros 30 días

| número | de dónde sale | nivel que exige cambiar algo |
|---|---|---|
| Solicitudes de piloto por semana | CRM | < 2 por semana dos semanas seguidas |
| Horas de carga por cliente | Registro de la persona técnica | > 8 horas: simplificar la plantilla |
| Pilotos con uso semanal al día 7 | El sistema | < 50 % |
| Pilotos que pagan al día 15 | Facturación | < 1 de cada 3 |
| Clientes activos contra el equilibrio | CFO: 18 clientes a 900.000 | Muy por debajo de la rampa supuesta en `numbers.json` |

**Revisiones:**
- **Día 7 (8 feb):** ¿llegan solicitudes? ¿El mensaje del precio publicado funciona en las llamadas?
- **Día 14 (15 feb):** ¿cuántas horas toma de verdad cargar un Excel? ¿Alguien entra cada semana?
- **Día 30 (3 mar):** ¿pagó alguien? Actualizar `numbers.json` con los datos reales, volver a correr `/founder-cfo` y `/founder-plan`, y decidir si se sigue, se cambia el precio o se cambia el sector.
