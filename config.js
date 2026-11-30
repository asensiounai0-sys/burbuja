// =====================================================================
//  Configuración de Burbuja online
//  1. Cambia estas dos líneas por los datos de tu proyecto de Supabase
//     (Supabase → Project Settings → API).
//  2. Guarda el archivo y súbelo a GitHub junto con el resto.
//  La clave "anon public" se puede poner aquí sin problema: la seguridad
//  la dan las reglas del archivo supabase.sql.
// =====================================================================
window.BURBUJA_CONFIG = {
  supabaseUrl: 'https://TU-PROYECTO.supabase.co',
  supabaseKey: 'PEGA-AQUI-TU-CLAVE-ANON-PUBLICA',

  // Opcional: servidores TURN para que las llamadas funcionen en cualquier red
  // (por ejemplo en algunas redes de institutos o datos móviles).
  // turn: [{ urls: 'turn:tu-servidor:3478', username: 'usuario', credential: 'clave' }]
};
