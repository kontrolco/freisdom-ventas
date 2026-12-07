# El contrato y la cesión del código, explicado sin lenguaje de abogado

*7 de diciembre de 2026. Responde a «No entiendo» sobre la acción A7 (hallazgo H5 de `founder/auditoria-interna.md`). No es asesoría legal: un abogado debe revisar los borradores antes de firmar.*

## El problema, en una frase
**Quien escribe el código es, por ley, su autor.** Si el desarrollador escribe el software de FREISDOM y no hay un papel firmado que diga «este código es de FREISDOM», el código puede ser legalmente de él, no tuyo.

¿Por qué importa? Porque el Fondo Emprender, un comprador o un inversionista van a preguntar: **«¿de quién es el software?»**. Si la respuesta es «del desarrollador, pero somos amigos», el producto vale poco. Y si el desarrollador se va, se puede llevar el código y las claves.

La ley colombiana (Ley 23 de 1982 y Decisión Andina 351 de 1993) protege el software como obra. Para obras hechas por encargo (contrato de servicios o de trabajo), la Ley 1450 de 2011, art. 28, que modificó el art. 20 de la Ley 23, **presume** que los derechos económicos pasan a quien encargó, pero solo en la medida necesaria para su actividad habitual y, según el texto que circula, si el contrato consta por escrito (redacción exacta vigente: artículo por verificar). Una presunción se puede discutir. Un papel firmado con cesión expresa, no. Por eso se firma.

## Qué arregla el contrato
1. **El código queda a tu nombre** (y después a nombre de la SAS): cesión total de los derechos económicos.
2. **Las claves y cuentas** (repositorio, Supabase o nube, dominio) quedan a nombre de FREISDOM; el desarrollador solo tiene acceso de invitado.
3. **Confidencialidad:** no puede contar ni reutilizar lo que ve (datos de clientes, el método).
4. **Se paga por entregables, no por horas ni por horario.** Eso reduce el riesgo de que la relación se vuelva un contrato de trabajo disfrazado (con salario, prestaciones y aportes que tú deberías).

## Quién firma si todavía no hay SAS
**Tú, como persona natural**, con una cláusula que dice: «cuando se constituya la SAS, el contrato y todos los derechos pasan a ella, y el desarrollador acepta desde hoy». Cuando la SAS exista (después del 1 de enero de 2027), firmas un documento corto en el que le cedes a la SAS el código y el contrato.

## ¿Y si no tengo plata para pagarle ya?
El contrato puede decir cuándo y cómo se paga. Opciones (escoge una con él, por escrito):
- **A. Pago contra arranques de los pilotos.** Una parte de cada tarifa de arranque (1.000.000 a 1.500.000) se le paga al desarrollador. Ojo: es poco frente a 4 M al mes y la tarifa se devuelve si falla la garantía del día 15.
- **B. Pago diferido al desembolso del fondo.** Se fija el precio hoy y se paga cuando llegue la plata del Fondo Emprender, con una fecha límite. Si el fondo no llega, hay que decir qué pasa (por ejemplo, pago en cuotas o se paga solo lo entregado).
- **C. Mezcla:** un anticipo pequeño ahora + el resto contra arranques o fondo.
- **D. Tú construyes partes.** Por ejemplo, las plantillas de Excel o el informe; el desarrollador hace lo difícil (conteo sin señal, conciliación). Menos costo, más horas tuyas.

Si nadie acepta ninguna, la junta dijo: el piloto 1 se corre de fecha (`junta-3.md`).

Importante: **aunque el pago sea después, el contrato y la cesión se firman ANTES de que siga escribiendo código.** Y el código que ya escribió se cubre con `cesion-codigo-existente.md`.

## Qué hacer esta semana, paso a paso
1. **Hoy:** habla con el desarrollador. Pregúntale: ¿qué código ya escribiste y dónde está? ¿Aceptas pago diferido (opción A, B, C)?
2. **Mañana:** crea (o pásale a tu nombre) la cuenta de GitHub, de Supabase y del dominio. Invita al desarrollador como colaborador. Cambia las claves.
3. **Llena los espacios en blanco** de `contrato-desarrollador.md` y `cesion-codigo-existente.md` (nombres, cédulas, precio, forma de pago, lista de repositorios).
4. **Pide revisión de abogado** (laboral y propiedad intelectual). Pregunta sobre todo: Ley 2466 de 2025 y el riesgo de contrato realidad; el plazo de no competencia; si el registro ante la DNDA está a tu nombre.
5. **Firmen los dos documentos** (en papel o con firma electrónica que deje registro) **antes del 18 de diciembre**.
6. **Cada mes, antes de pagar:** pídele la planilla de seguridad social pagada (salud y pensión) y una cuenta de cobro o factura.
7. **Guarda** los firmados en una carpeta del fundador; los pedirá el Fondo Emprender.
