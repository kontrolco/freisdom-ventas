import { createClient } from '@supabase/supabase-js';

// Todas las tablas de la herramienta viven en el esquema "ventas", no en
// "public". Así puede compartir base de datos con FREISDOM sin que un nombre
// como "contactos" o "perfiles" choque con una tabla del producto.
//
// Para que esto funcione hay que exponer el esquema una vez en el panel:
// Supabase > Project Settings > API > Exposed schemas > agregar "ventas".
export const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL,
  process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
  { db: { schema: 'ventas' } }
);
