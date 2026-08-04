/**
 * ============================================================
 *  RSVP Boda — Backend con Google Apps Script + Google Sheets
 * ============================================================
 *
 * INSTRUCCIONES DE INSTALACIÓN:
 *
 * 1. Crea una hoja de cálculo nueva en Google Sheets.
 * 2. En la primera fila (fila 1), agrega estos encabezados, EXACTAMENTE
 *    en este orden:
 *
 *    Fecha | Nombre Completo | Teléfono | Correo | ¿Asistirá? | Cantidad de Invitados | Restricciones Alimenticias | Mensaje
 *
 * 3. Ve a Extensiones > Apps Script.
 * 4. Borra el contenido por defecto y pega TODO este archivo.
 * 5. Guarda el proyecto (Ctrl+S / Cmd+S). Ponle un nombre, ej: "RSVP Boda".
 * 6. Haz clic en "Implementar" (Deploy) > "Nueva implementación".
 *    - Tipo: Aplicación web (Web app)
 *    - Ejecutar como: Yo (tu cuenta)
 *    - Quién tiene acceso: Cualquier usuario (Anyone)
 * 7. Autoriza los permisos que Google solicite.
 * 8. Copia la URL del Web App que se genera (termina en /exec).
 * 9. Pega esa URL en index.html, dentro de CONFIG.googleScriptUrl:
 *
 *      const CONFIG = {
 *        ...
 *        googleScriptUrl: 'TU_URL_AQUI/exec',
 *      };
 *
 * 10. Cada vez que actualices el código de este script, debes crear una
 *     NUEVA implementación (o gestionar implementaciones) para que los
 *     cambios se apliquen a la URL activa.
 *
 * NOTA SOBRE 'no-cors':
 * El formulario del frontend envía la petición con mode: 'no-cors',
 * lo cual es normal y necesario para Web Apps de Apps Script llamadas
 * desde otro dominio. Esto significa que el navegador no podrá LEER
 * la respuesta de este script (por eso el frontend no valida el body
 * de la respuesta), pero la fila SÍ se registrará correctamente en la
 * hoja si el despliegue está bien configurado. Por eso, en el frontend,
 * el mensaje de éxito se muestra automáticamente al no haber errores de
 * red, no leyendo el contenido de la respuesta.
 */

function doPost(e) {
  try {
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var sheet = ss.getSheets()[0];

    var data = JSON.parse(e.postData.contents);

    var fecha = data.fecha ? new Date(data.fecha) : new Date();
    var nombreCompleto = data.nombreCompleto || '';
    var telefono = data.telefono || '';
    var correo = data.correo || '';
    var asistira = data.asistira || '';
    var cantidadInvitados = data.cantidadInvitados || 1;
    var restricciones = data.restricciones || 'Ninguna';
    var mensaje = data.mensaje || '';

    sheet.appendRow([
      fecha,
      nombreCompleto,
      telefono,
      correo,
      asistira,
      cantidadInvitados,
      restricciones,
      mensaje
    ]);

    return ContentService
      .createTextOutput(JSON.stringify({ result: 'success' }))
      .setMimeType(ContentService.MimeType.JSON);

  } catch (error) {
    return ContentService
      .createTextOutput(JSON.stringify({ result: 'error', message: error.toString() }))
      .setMimeType(ContentService.MimeType.JSON);
  }
}

/**
 * Función de prueba opcional: ejecútala manualmente desde el editor de
 * Apps Script (▶ Ejecutar) para verificar que se agregue una fila de prueba.
 */
function testDoPost() {
  var fakeEvent = {
    postData: {
      contents: JSON.stringify({
        fecha: new Date().toISOString(),
        nombreCompleto: 'Prueba Invitado',
        telefono: '987654321',
        correo: 'prueba@example.com',
        asistira: 'Sí',
        cantidadInvitados: 2,
        restricciones: 'Ninguna',
        mensaje: 'Este es un registro de prueba.'
      })
    }
  };
  doPost(fakeEvent);
}
