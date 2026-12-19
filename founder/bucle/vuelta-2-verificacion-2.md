# Vuelta 2 · intento 2 · 19 de diciembre de 2026

**Pendiente de aprobación y de verificación en una base de prueba.** No se publicó.

- K1. Sin fecha, el paso 2 impide continuar. El Excel y la pantalla distinguen corte y lectura del libro en Bogotá. La hora proviene del dispositivo. No se reconstruye un libro histórico.
- K2. Las cuentas 1592, 1597 y 1599, incluidas subcuentas, y los saldos negativos aparecen con motivo de exclusión sin alterar los totales comparados. Las partidas incompletas impiden el mensaje de cuadre total.
- Ejecutar `node --test tests/cuadre.test.mjs` desde freisdom-copia. Pasaron las dos pruebas de fecha, diferencia y exclusiones.
- Prueba local en Chromium, 820 × 1180, con el componente y respuestas de datos simuladas. Con el catálogo del ejemplo 2 y el archivo 4 se detectaron las filas 4 a 8. Con el archivo 3, corte 2026-11-30, el archivo descargado mostró la cuenta 1528, libro 3.850.000, balance 4.000.000 y diferencia 150.000.
- Compilación local con configuración de prueba y fuentes de la rama, 96 páginas generadas. ESLint pasó en los archivos modificados. El análisis global sigue fallando en otros archivos.
- Revisión estática de SQL 70. La consulta comprueba el administrador y la empresa. Sin cambios en permisos ni escrituras. Falta comprobar roles y separación entre dos empresas en Supabase de prueba.
- Antes de cerrar, verificar con el esquema 63 a 70 en pruebas, resolver el control global de lint y obtener aprobación del fundador. No avanzar a la vuelta 3 automáticamente.

[Commit de producto](https://github.com/kontrolco/freisdom/commit/179afd4f2e2a1a64f1886ebf83f811f82cdc88eb)
