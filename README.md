# FREISDOM · Herramienta de seguimiento comercial

Aplicación **interna**. No es parte del producto que se le vende al cliente:
código aparte, despliegue aparte y sin enlace desde ninguna pantalla de
FREISDOM. Un cliente no tiene por dónde llegar aquí, y si llegara a la URL, sin
perfil activo no ve nada.

Puede compartir el proyecto de Supabase con FREISDOM, porque **todo vive en el
esquema `ventas`**, no en `public`. `ventas.contactos` y `public.contactos` son
tablas distintas: no hay forma de que una pise a la otra.

## Puesta en marcha

1. Elige el proyecto de Supabase: uno nuevo, o el mismo de FREISDOM. Las dos
   opciones funcionan.
2. Copia `.env.local.example` a `.env.local` y pon la URL y la llave anónima de
   ese proyecto. **Solo esas dos variables** — la herramienta no usa la service
   role key, y no conviene tenerla aquí.
3. Expón el esquema: Supabase > Project Settings > API > **Exposed schemas** >
   agrega `ventas`. Sin este paso la aplicación no ve ninguna tabla y el login
   falla diciendo que no encuentra `perfiles`.
4. Crea tu cuenta: Supabase > Authentication > Users > Add user, con tu correo y
   la contraseña que elijas. Marca *Auto Confirm User*.
5. En Supabase > SQL Editor, corre los archivos de `sql/` **en orden**:

   | archivo | qué hace |
   |---|---|
   | `01_esquema.sql` | tablas, índices y automatismos |
   | `02_seguridad.sql` | RLS: quién ve qué |
   | `03_consultas.sql` | vista de negocios, embudo, tablero |
   | `04_configuracion.sql` | tu perfil de super, etapas, respuestas, motivos, meta |
   | `06_acciones.sql` | mover de etapa, marcar perdido, alta de vendedores |
   | `07_mover.sql` | mover un negocio a mano, sin la pregunta de avance |
   | `09_arreglos_seguridad.sql` | arreglos de la revisión de seguridad (nadie borra la medición) |
   | `10_plan_cuadre15.sql` | etapas, motivos, precio, meta de pilotos y referidores del plan «Cuadre en 15» (ver `founder/crm-plan.md`) |
   | `11_prospectos.sql` | tabla de empresas candidatas **sin contactar** (no cuentan en el embudo; solo el administrador). Los datos van aparte, en el repositorio privado del producto (ver `founder/crm-prospectos.md`) |
   | `05_ejemplos.sql` | *opcional* — 15 negocios de ejemplo, nombres inventados |

   Cada archivo empieza con `set search_path = ventas, public`, así que hay que
   correrlo **entero**, no por pedazos sueltos: si ejecutas solo un `create
   table` seleccionándolo, se crearía en `public`, que es justo lo que queremos
   evitar.

   El paso 4 va antes que el 04: ese archivo busca tu correo en `auth.users`
   para darte el perfil de super, y si no lo encuentra se detiene avisando.

   Después del 10 no vuelvas a correr el 04 ni el 06: devuelven las etapas y
   las reglas del proceso anterior. Si pasa, corre el 10 otra vez.

   El 05 va de último y solo si quieres datos de prueba. Está escrito con las
   etapas viejas: si ya corriste el 10, sus negocios quedan en etapas apagadas;
   vuelve a correr el 10 y los pasa a las nuevas. Para borrarlos:
   `delete from ventas.contactos where notas like 'EJEMPLO%';`

6. `npm install` y `npm run dev`.

## Cómo crece

Hoy hay un vendedor. El día que sean mil, no hay que migrar nada:

- **Cuentas.** Cada vendedor entra con su propio usuario. En Configuración >
  Vendedores se da de alta por correo (la cuenta se crea antes en Supabase >
  Authentication).
- **Quién ve qué.** Sale del rol, no del código: `vendedor` ve lo suyo, `jefe`
  ve su equipo, `super` ve todo. Está en las políticas de `02_seguridad.sql`.
- **Los números.** El tablero y el embudo se calculan en la base y devuelven
  filas ya sumadas. Ninguna pantalla se trae la tabla entera para contarla en el
  navegador, así que el costo no crece con el número de negocios.
- **Las listas.** Kanban y tabla piden páginas, no todo.
- **La meta diaria.** Se recalcula sola: los contactos que hacen falta al mes se
  reparten entre los vendedores activos.

## Lo que está sin resolver

Estas cosas vienen del documento del proceso y siguen pendientes. La herramienta
las deja editables justamente porque van a cambiar:

- **Precio ya definido** (`sql/10_plan_cuadre15.sql`, tabla `productos`):
  600.000 al mes y 1.500.000 de arranque (piso 1.000.000). Falta probarlo con
  los 3 pilotos pagados.
- **Ninguna conversión está medida.** Las cinco están en 60% porque se aplicó el
  mismo número a todos los pasos. El embudo ya muestra la real contra la
  esperada: donde más se separen, ahí está el problema.
- **Los plazos (2, 3, 5, 15 y 7 días) son propuestos**, no medidos.
- **No hay valor promedio de un negocio.**
- **Todo el proceso salió de un solo caso**, un piloto interno. Falta validarlo
  con un cliente externo.
- **Falta el hex exacto de la marca.** Hoy: morado `#6C2BD9`, azul `#1E40AF`,
  en `app/globals.css`.
