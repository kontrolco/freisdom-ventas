# Operaciones de FREISDOM

> Cómo se corre FREISDOM en el día a día con **un vendedor y una persona técnica** (lo que supone `numbers.json`). Los costos aquí repiten los estimados del CFO; donde una cifra solo sale de una cotización, está en «Preguntas abiertas». No es asesoría legal.

## 1. El ciclo de cada semana

Un negocio de software no tiene «apertura y cierre» de tienda: tiene un ciclo por cliente. Los pasos que **el cliente ve** van marcados con 👁.

1. Prospección: 6 contactos nuevos al día (meta actual del CRM, `docs/proceso.html`).
2. 👁 Primera llamada: decir el precio y preguntar qué duele más.
3. 👁 Demo con sus datos (si mandó Excel) o con datos de ejemplo de su sector.
4. 👁 Recibir su Excel → **carga hecha por FREISDOM en 48 horas** (nuevo en la oferta).
5. 👁 Piloto de 15 días con un módulo: revisión de uso los días 3, 7 y 12.
6. 👁 Informe del día 15 y decisión (paga o no paga, según la garantía).
7. 👁 Cliente activo: soporte por WhatsApp, revisión mensual de uso, factura electrónica.
8. Cada viernes: actualizar el CRM, revisar conversiones por etapa y clientes con poco uso.

## 2. Proveedores y herramientas

| necesidad | opciones | precio | nota |
|---|---|---|---|
| Base de datos y autenticación | [Supabase](https://supabase.com/pricing) (ya en uso) | Plan Pro publicado desde US$25/mes más uso | Confirmar en la página de precios y con la factura real |
| Alojamiento de la app | [Vercel](https://vercel.com/pricing) | Plan Pro publicado desde US$20 por miembro/mes | Confirmar en la página de precios |
| WhatsApp para soporte | [WhatsApp Business](https://business.whatsapp.com/) (app gratuita) o su API (cobro por conversación) | La app es gratis; la API cobra según país y tipo | Empezar con la app y un número de soporte |
| Facturación electrónica DIAN | Siigo, Alegra o el facturador gratuito de la [DIAN](https://www.dian.gov.co/) | Ver `competitors.md` para Siigo y Alegra | Pedir cotización |
| Recaudo | Pasarelas colombianas (por ejemplo Wompi, PayU, Mercado Pago) | Comisión por transacción publicada por cada una | Cotizar; en `numbers.json` va un estimado de ~3 % |

Si alguna tarifa real difiere de `numbers.json`, cámbiala y vuelve a correr `/founder-cfo`.

## 3. Personas

| rol | quién | horas | carga en el arranque (1 a 10 clientes) |
|---|---|---|---|
| Ventas | Vendedor (hoy uno) | Lunes a viernes | Prospección, demos, seguimiento del piloto |
| Carga de datos y soporte | Persona técnica | Lunes a viernes, WhatsApp de 8 a. m. a 6 p. m. | Cargar cada Excel (estimado: 4 a 8 horas por cliente; **medirlo**), responder en menos de 4 horas hábiles |
| Desarrollo | La misma persona técnica | El tiempo que sobre | Importador de Excel, tabla de precios, arreglos |

**El cuello de botella es la persona técnica:** carga datos, da soporte y desarrolla. Con más de ~5 pilotos al mismo tiempo no alcanza. Los costos de nómina más allá del salario (prestaciones, seguridad social) los confirma el contador.

## 4. Rutinas (una página cada una)

**A. Carga de datos del piloto (48 horas)**
1. Recibir el Excel del cliente por correo o WhatsApp y confirmar recibido en menos de 1 hora.
2. Revisar columnas: nombre del activo, tipo, ubicación, responsable, valor. Si falta algo, preguntar una sola vez, con la lista completa.
3. Cargar con el importador (o a mano mientras no exista) y registrar cuánto se tardó.
4. Revisar 10 registros al azar contra el Excel.
5. Enviar al cliente: usuario, enlace, «tus 10 primeros activos se ven así» (captura) y la fecha de la primera revisión.

**B. Revisión de uso del piloto (días 3, 7 y 12)**
1. Mirar en el sistema quién entró y qué registró.
2. Si nadie entró: llamar ese día al usuario real (no al gerente) y hacer una sesión de 20 minutos.
3. Anotar en el CRM la respuesta a «¿hay alguien entrando cada semana?».

**C. Queja o falla**
1. Responder en menos de 4 horas hábiles con nombre propio.
2. Decir qué pasó, qué se hace y para cuándo.
3. Si es una falla del sistema: arreglar o dar una salida temporal ese mismo día.
4. Registrar la queja y su causa; revisarlas los viernes.

**D. Cierre del piloto (día 15)**
1. Enviar el informe: quién entró, qué se registró, qué se encontró.
2. Preguntar: «¿Seguimos?». Si el equipo no está entrando cada semana, aplicar la garantía sin discutir.
3. Si sigue: contrato mes a mes, factura y fecha de la revisión mensual.

## 5. Licencias, permisos y obligaciones (para confirmar con un profesional)

- **Registro de la empresa y RUT:** [Cámara de Comercio](https://www.ccb.org.co/) y [DIAN](https://www.dian.gov.co/).
- **Facturación electrónica:** obligatoria para la mayoría de empresas; ver [DIAN](https://www.dian.gov.co/).
- **Protección de datos personales (Ley 1581 de 2012):** FREISDOM guarda datos de empleados de sus clientes (responsables de activos, quienes legalizan gastos). Hace falta política de tratamiento de datos, autorización y, según el tamaño, registro de bases de datos ante la [SIC](https://www.sic.gov.co/). **Es el punto legal más importante para un software así.**
- **Contrato de servicio:** términos de uso, nivel de soporte prometido (las 4 horas), qué pasa con los datos al terminar (exportación en Excel) y la garantía del piloto.
- **IVA del software:** confirmar con el contador si el servicio lleva IVA del 19 %.

Las reglas cambian y dependen del caso: confírmalas con la autoridad o un abogado.

## 6. Registro de riesgos

| riesgo | probabilidad | gravedad | plan |
|---|---|---|---|
| La persona técnica se enferma o se va | Media | Muy alta | Documentar la carga de datos y el despliegue; tener un contratista de respaldo |
| Más pilotos de los que se pueden cargar en 48 h | Media | Alta | Máximo 5 pilotos al tiempo (coincide con los cupos fundadores) |
| El cliente no usa el sistema en el piloto | Alta | Alta | Revisiones de los días 3, 7 y 12 con el usuario real |
| Se cae Supabase o Vercel | Baja | Alta | Copias de seguridad diarias; aviso al cliente en menos de 1 hora |
| Fuga de datos de un cliente | Baja | Muy alta | Revisar las políticas RLS (ya existen en el CRM); auditoría antes del primer cliente |
| El soporte no cumple las 4 horas | Media | Alta | Medirlo desde el primer cliente; no prometer menos tiempo del que se cumple |
| Precio demasiado alto para pymes pequeñas | Alta | Media | El panel lo dice: entrar por pymes medianas primero |
| Siigo o Alegra lanzan algo parecido | Baja | Alta | Ganar por la carga de datos y el soporte, no por funciones |
| El vendedor no llega a 6 contactos diarios | Media | Alta | Revisar la meta del CRM cada semana |
| Un cliente pide su plata después de la garantía | Baja | Media | Contrato claro: la garantía solo aplica al día 15 |

## Preguntas abiertas (solo tú o un proveedor las responden)

- ¿Cuánto tarda de verdad cargar el Excel de un cliente? (cambia la capacidad y el costo)
- ¿Cuál es la factura real de Supabase y Vercel hoy?
- ¿Quiénes son hoy el vendedor y la persona técnica, y cuánto ganan?
- ¿La empresa ya tiene RUT, facturación electrónica y política de datos?
