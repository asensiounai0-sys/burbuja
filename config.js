// =====================================================================
//  Configuración de Burbuja online (ya rellenada con tu proyecto)
//  La clave "publishable" se puede poner aquí sin problema: la seguridad
//  la dan las reglas del archivo supabase.sql.
// =====================================================================
window.BURBUJA_CONFIG = {
  supabaseUrl: 'https://bkwdltvhouqmfautxblk.supabase.co',
  supabaseKey: 'sb_publishable_d9YJmlQyJadqZwFf1Kbcqw_m5Xoqyom',

  // Llamadas desde lejos (datos móviles, otra casa…): hace falta un servidor TURN.
  // OPCIÓN FÁCIL (gratis, 20 GB al mes): crea una cuenta en metered.ca, entra en
  // "TURN Server" → "Open Relay" y copia la dirección de credenciales. Quita las //
  // de la línea de abajo y pega la dirección entre las comillas:
  turnUrl: 'https://burbuja_ja.metered.live/api/v1/turn/credentials?apiKey=0aff10f439feae26ca5e64befdd5d42c1370',

  // Burbu-Clips: vídeos libres de Pixabay. Crea una cuenta gratis en pixabay.com,
  // entra en pixabay.com/api/docs y copia tu clave. Quita las // y pégala aquí:
  // pixabayKey: 'TU_CLAVE_DE_PIXABAY',

  // Otra opción: servidores TURN fijos
  // turn: [{ urls: 'turn:tu-servidor:3478', username: 'usuario', credential: 'clave' }]
};
