# 🫧 Burbuja · red social con usuarios de verdad

Burbuja es una red social estilo WhatsApp + Instagram con estética Frutiger Aero.
Esta versión funciona **entre personas reales**: cada uno entra con su correo y
puede chatear, llamar, publicar y seguir a los demás desde el móvil o el ordenador.

Todo es gratis:

- **GitHub Pages** guarda la página web.
- **Supabase** guarda los usuarios, los mensajes, las publicaciones y las fotos.

---

## Qué funciona entre usuarios

| Función | ¿Entre personas reales? |
|---|---|
| Entrar con el correo y un código de 6 cifras | ✅ |
| Perfil, personaje, foto, portada, estado y nota | ✅ (los demás ven tus cambios al momento) |
| Buscar personas por nombre o @usuario y seguirlas | ✅ |
| Chats y grupos en tiempo real, «escribiendo…» y ticks de leído | ✅ |
| Fotos, vídeos, notas de voz, stickers y emojis propios en el chat | ✅ |
| Reacciones, borrar y editar mensajes | ✅ |
| Tres en raya y piedra, papel o tijera entre dos personas | ✅ |
| Zumbidos, regalos y mensajes con efecto | ✅ |
| Llamadas y videollamadas 1 a 1 (con los personajes) | ✅ (ver «Llamadas») |
| Publicaciones, encuestas, me gusta y comentarios | ✅ |
| Historias de 24 horas | ✅ |
| Notificaciones (me gusta, comentarios, nuevos seguidores) | ✅ |
| Galería de la comunidad de stickers y emojis | ✅ |
| Amigos bot (Lucía, Iker…) | Opcional, en **Ajustes → Amigos**. Solo chatean y llaman: no publican, no dan me gusta y no comentan. |

Las perlas, los logros, los temas y la decoración se guardan en cada dispositivo.

---

## Paso 1 · Crear el proyecto en Supabase (10 minutos)

1. Entra en <https://supabase.com>, crea una cuenta gratis y pulsa **New project**.
   - Nombre: `burbuja`.
   - Inventa una contraseña de base de datos y guárdala.
   - Región: la más cercana, por ejemplo *West EU*.
2. Cuando termine de crearse, ve a **SQL Editor → New query**.
3. Abre el archivo `supabase.sql`, copia **todo** su contenido, pégalo y pulsa **Run**.
   Debe salir *Success*. Esto crea las tablas, las reglas de seguridad, el tiempo real
   y el espacio para fotos y vídeos.

## Paso 2 · Activar el código por correo

1. Ve a **Authentication → Sign In / Providers → Email** y comprueba que está activado.
2. Ve a **Authentication → Emails → Templates**. En las plantillas **Magic Link** y
   **Confirm signup**, cambia el texto por algo así (lo importante es `{{ .Token }}`):

   ```html
   <h2>Tu código de Burbuja</h2>
   <p>Escribe este código en la app:</p>
   <h1>{{ .Token }}</h1>
   ```

3. Si en los ajustes del correo aparece **Email OTP Length**, ponlo en **6**.

> ⚠️ El servidor de correo gratuito de Supabase solo envía unos pocos correos por hora.
> Para probar con 2 o 3 personas sobra. Para una clase entera, configura tu propio SMTP
> en **Authentication → Emails → SMTP Settings**. Brevo o Resend tienen planes gratis.

## Paso 3 · Poner tus datos en `config.js`

1. En Supabase ve a **Project Settings → API** (o **Data API**).
2. Copia la **Project URL** y la clave **anon public**.
3. Abre `config.js` y sustituye `https://TU-PROYECTO.supabase.co` y
   `PEGA-AQUI-TU-CLAVE-ANON-PUBLICA` por tus datos. Guarda el archivo.

## Paso 4 · Publicarlo con GitHub Pages

1. Crea una cuenta en <https://github.com> si no tienes y pulsa **New repository**.
   - Nombre: `burbuja`.
   - Público.
   - Pulsa **Create repository**.
2. Pulsa **uploading an existing file** y arrastra **todos** los archivos de esta carpeta:
   `index.html`, `config.js`, `sw.js`, `manifest.webmanifest`, los 4 iconos `.png`,
   `supabase.sql` y `README.md`. Pulsa **Commit changes**.
3. Ve a **Settings → Pages**. En *Source* elige **Deploy from a branch**, rama `main`,
   carpeta `/ (root)` y pulsa **Save**.
4. Espera 1 o 2 minutos. Tu app estará en `https://TU-USUARIO.github.io/burbuja/`.
5. Vuelve a Supabase, a **Authentication → URL Configuration**, y pon esa dirección en
   **Site URL**.

## Paso 5 · Instalarla como app

- **Android (Chrome):** abre la dirección, pulsa el menú ⋮ y luego **Instalar app** o **Añadir a pantalla de inicio**.
- **iPhone (Safari):** botón **Compartir** y luego **Añadir a pantalla de inicio**.
  Ábrela siempre desde ese icono para que lleguen las notificaciones.
- **Ordenador (Chrome o Edge):** pulsa el icono de instalar en la barra de direcciones.

Después, en **Ajustes → Notificaciones**, activa los avisos.

---

## Llamadas

Las llamadas van directamente de un dispositivo a otro (WebRTC).

- Funcionan en la mayoría de redes de casa y wifi.
- En algunas redes muy cerradas, como las de algunos institutos o datos móviles, puede
  que no conecten. Para eso hacen falta servidores **TURN**: se ponen en `config.js`.
  Hay opciones gratuitas con límite, como Metered u OpenRelay.
- Por ahora las llamadas son de 1 a 1. Las de grupo funcionan solo con los bots.

## Límites del plan gratis de Supabase

- 500 MB de base de datos y 1 GB de fotos y vídeos. Cada archivo puede ocupar hasta
  45 MB en la app.
- Si nadie usa el proyecto en una semana, Supabase lo pausa. Se reactiva desde el panel.

## Probarlo en tu ordenador sin GitHub

No abras `index.html` con doble clic: los inicios de sesión necesitan un servidor.
Desde esta carpeta, ejecuta en una terminal:

```
python -m http.server 8000
```

Y abre <http://localhost:8000>.

## Si algo falla

- **«No se pudo enviar el código»:** revisa el paso 2 o espera un rato (límite de correos).
- **El código no llega:** mira en la carpeta de spam.
- **«Código incorrecto»:** usa el último código que te llegó; cada código nuevo invalida el anterior.
- **No se ven los mensajes de otros al momento:** vuelve a ejecutar `supabase.sql`
  (activa el tiempo real) y recarga.
- **Sigue apareciendo la versión de prueba sin usuarios reales:** `config.js` todavía
  tiene los textos de ejemplo.

## Llamadas desde lejos (servidor TURN)
Para llamar entre redes distintas (datos móviles, otra casa) hace falta un servidor TURN:
- Fácil: cuenta gratis en metered.ca → Open Relay → copia la dirección de credenciales y pégala en `turnUrl` dentro de `config.js`.
- Alternativa: Cloudflare (1000 GB gratis) con la función `supabase-funcion-turn.ts` (función "turn" con los secretos CF_TURN_KEY_ID y CF_TURN_API_TOKEN).
