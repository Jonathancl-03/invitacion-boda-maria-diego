# Invitación de Boda — Camila & Diego

Landing page de invitación de boda: premium, animada y 100% responsive. Un solo archivo (`index.html`), sin build tools, lista para subir a GitHub Pages, Netlify, Vercel o cualquier hosting estático.

## Archivos

- `index.html` — la página completa (HTML + CSS + JS embebidos).
- `google-apps-script.gs` — código para el backend del formulario RSVP (Google Sheets, sin base de datos).
- `manifest.json` — manifest para PWA / metadatos.
- `images/` — carpeta donde debes colocar tus fotos reales (ver lista abajo).

## 1. Personalizar los datos de la boda

Abre `index.html`, busca el bloque `CONFIG` cerca del final del archivo (dentro de `<script>`):

```js
const CONFIG = {
  brideName: 'Maria',
  groomName: 'Diego',
  weddingDateISO: '2026-12-12T17:00:00',
  googleScriptUrl: 'PEGAR_AQUI_LA_URL_DEL_WEB_APP',
};
```

- `weddingDateISO`: fecha y hora exacta de la boda (la cuenta regresiva se calcula desde aquí).
- `googleScriptUrl`: la URL de tu Web App de Google Apps Script (paso 3).

Los nombres, fechas y direcciones que aparecen en el Hero, Ceremonia, Recepción, Cronograma y Footer están escritos directamente en el HTML de cada sección — puedes buscarlos y reemplazarlos con `Ctrl+F` (por ejemplo "Camila", "Diego", "Parroquia Santa Rosa", "Jardines Villa Verde").

Los datos de Yape / Plin / cuenta bancaria están en la sección `#regalos` (busca `yapeNumber`, `plinNumber`, `bankAccount`).

## 2. Reemplazar las imágenes

La página está preparada para las siguientes imágenes (colócalas en una carpeta `images/` junto a `index.html`). Mientras no existan, se muestra automáticamente un placeholder elegante con el nombre del archivo, así el sitio nunca se ve roto:

```
images/hero.jpg
images/hero-video.mp4   (opcional, si quieres video de fondo en el Hero)
images/historia1.jpg
images/historia2.jpg
images/foto1.jpg ... images/foto12.jpg   (galería)
images/qr-regalos.png
music.mp3   (canción de fondo, en la raíz del proyecto)
```

Para activar el video de fondo del Hero en vez de la imagen, reemplaza la etiqueta `<img id="hero-media">` por un `<video autoplay muted loop playsinline>` apuntando a `images/hero-video.mp4` (déjame saber si quieres que te prepare esta variante).

## 3. Conectar el formulario RSVP a Google Sheets

1. Crea una hoja de cálculo nueva en Google Sheets.
2. En la fila 1 agrega los encabezados exactos:
   `Fecha | Nombre Completo | Teléfono | Correo | ¿Asistirá? | Cantidad de Invitados | Restricciones Alimenticias | Mensaje`
3. Ve a **Extensiones > Apps Script**, borra el contenido y pega todo el archivo `google-apps-script.gs`.
4. **Implementar > Nueva implementación > Aplicación web**:
   - Ejecutar como: **Yo**
   - Acceso: **Cualquier usuario**
5. Copia la URL que termina en `/exec` y pégala en `CONFIG.googleScriptUrl` dentro de `index.html`.

Mientras `googleScriptUrl` siga con el valor `PEGAR_AQUI_LA_URL_DEL_WEB_APP`, el formulario simula un envío exitoso (para que puedas probar el diseño), pero no guarda nada real.

## 4. Publicar

Puedes subir la carpeta completa a GitHub Pages (igual que tu proyecto `invitacion-boda`), Netlify o Vercel — no necesita servidor ni build, solo archivos estáticos.

## 5. Próximos pasos posibles

- Conectar el formulario a un backend Laravel + PostgreSQL más adelante (el JSON que se envía ya tiene una estructura limpia y lista para eso).
- Reemplazar los placeholders `.img-ph` por tus fotos reales.
- Ajustar la paleta de colores en las variables CSS `:root` al inicio de `index.html` si quieres otros tonos.
