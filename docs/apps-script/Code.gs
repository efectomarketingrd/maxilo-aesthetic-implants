/**
 * Maxilo Aesthetic Implants · Agenda de la web → Google Calendar + correo + hoja de pacientes
 *
 * Se pega en script.google.com con la cuenta de Google del centro y se publica como "Aplicación web".
 * Cada solicitud de la web:
 *   - crea un evento "Por confirmar" (amarillo) en el calendario principal, con avisos el día anterior
 *     y temprano el mismo día, y envía un correo al centro (igual que antes);
 *   - guarda una fila en la hoja «Maxilo · Pacientes de la web» (pestaña Solicitudes) — desde el 9 dic 2026;
 *   - si el paciente marcó la casilla de promociones (y no es menor de edad), lo añade a la pestaña Marketing.
 * La ficha «Antes de su consulta» (página Mi cita) completa la misma fila (ciudad, salud, nacimiento).
 * Los datos de salud quedan SOLO en la pestaña Solicitudes: nunca en el calendario, el correo ni Marketing.
 *
 * Propiedades del script (Configuración del proyecto → Propiedades del script):
 *   TOKEN       Clave privada (la misma que BOOKING_HOOK_TOKEN en Vercel). Obligatoria.
 *   AVISO_HORA  Hora del aviso del mismo día (0–23). Opcional, por defecto 7 (7:00 a. m.).
 *   CORREO      Correo que recibe el aviso. Opcional, por defecto el de esta cuenta.
 *   SHEET_ID    La pone el propio script al crear la hoja (no hace falta tocarla).
 *
 * Zona horaria del proyecto: (GMT-04:00) Santo Domingo.
 */

var HOJA_NOMBRE = 'Maxilo · Pacientes de la web';
var COLS = ['Registrada', 'Código', 'Tipo', 'Nombre', 'Teléfono', 'Correo', 'Fecha de nacimiento', 'Edad', 'País', 'Idioma',
  'Servicio', 'Lugar', 'Fecha de la cita', 'Hora', 'Motivo', 'Acepta promociones', 'Ciudad / sector', 'Condición de salud',
  'Detalle de salud', 'Ficha recibida'];
var COLS_MKT = ['Alta', 'Nombre', 'Correo', 'Teléfono', 'Fecha de nacimiento', 'Idioma', 'Origen', 'Baja (marcar si pide no recibir más)'];
var IDIOMAS = { es: 'Español', en: 'Inglés', fr: 'Francés', it: 'Italiano', de: 'Alemán' };

function doPost(e) {
  var out = function (o) {
    return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON);
  };
  try {
    var props = PropertiesService.getScriptProperties();
    var d = JSON.parse(e.postData.contents);
    if (!d.token || d.token !== props.getProperty('TOKEN')) return out({ ok: false, error: 'token' });

    // Ficha «Antes de su consulta» (Mi cita): solo hoja, sin calendario
    if (d.action === 'ficha') {
      guardarFicha_(d);
      return out({ ok: true });
    }

    var correo = props.getProperty('CORREO') || Session.getEffectiveUser().getEmail();

    // Urgencia: evento rojo para hoy, desde ahora, con aviso inmediato
    if (d.urgent) {
      var now = new Date();
      var us = new Date(Math.ceil((now.getTime() + 5 * 60000) / (15 * 60000)) * (15 * 60000));
      var ue = CalendarApp.getDefaultCalendar().createEvent(
        'URGENCIA · ' + d.name + ' · ' + String(d.service || '').replace(/^URGEN(CIA|T)\s*—\s*/, ''),
        us, new Date(us.getTime() + 60 * 60000),
        { location: d.place || '', description: (d.referred ? 'Referido por: ' + d.referred + '\n\n' : '') + (d.message || '') }
      );
      ue.setColor(CalendarApp.EventColor.RED);
      ue.removeAllReminders();
      ue.addPopupReminder(0);
      MailApp.sendEmail({
        to: correo,
        subject: 'URGENCIA HOY · ' + d.name + ' · ' + (d.phone || ''),
        body: (d.message || '') + '\n\n— Guardada en Google Calendar como URGENCIA (rojo). Confirme la hora con el paciente.',
      });
      intentar_(function () { guardarSolicitud_(d, 'Urgencia'); });
      return out({ ok: true });
    }

    var p = String(d.date).split('-').map(Number);
    var hasTime = /^\d{1,2}:\d{2}$/.test(d.time || '');
    var hm = hasTime ? d.time.split(':').map(Number) : [9, 0];
    var start = new Date(p[0], p[1] - 1, p[2], hm[0], hm[1]);
    var end = new Date(start.getTime() + (Number(d.minutes) || 30) * 60000);

    var title = 'Por confirmar · ' + d.name + ' · ' + d.service + (hasTime ? '' : ' (hora a confirmar)');
    var ev = CalendarApp.getDefaultCalendar().createEvent(title, start, end, {
      location: d.place || '',
      description: d.message || '',
    });
    ev.setColor(CalendarApp.EventColor.YELLOW);
    ev.removeAllReminders();
    ev.addPopupReminder(24 * 60); // el día anterior
    var morning = new Date(p[0], p[1] - 1, p[2], Number(props.getProperty('AVISO_HORA') || 7), 0);
    var mins = Math.round((start.getTime() - morning.getTime()) / 60000);
    if (mins > 0) ev.addPopupReminder(mins); // temprano el mismo día

    var mail = {
      to: correo,
      subject: 'Nueva solicitud de cita · ' + d.name + ' · ' + (d.dateLabel || d.date),
      body: (d.message || '') + '\n\n— Guardada en Google Calendar como "Por confirmar" y en la hoja «' + HOJA_NOMBRE + '».',
    };
    if (d.email) mail.replyTo = d.email;
    MailApp.sendEmail(mail);

    intentar_(function () { guardarSolicitud_(d, 'Cita'); });
    return out({ ok: true });
  } catch (err) {
    return out({ ok: false, error: String(err) });
  }
}

/* ───────── Hoja de pacientes ───────── */

// Abre la hoja (o la crea la primera vez, con sus pestañas y encabezados)
function hoja_() {
  var props = PropertiesService.getScriptProperties();
  var id = props.getProperty('SHEET_ID');
  if (id) {
    try {
      return SpreadsheetApp.openById(id);
    } catch (e) {}
  }
  var ss = SpreadsheetApp.create(HOJA_NOMBRE);
  var sol = ss.getSheets()[0];
  sol.setName('Solicitudes');
  encabezados_(sol, COLS);
  encabezados_(ss.insertSheet('Marketing'), COLS_MKT);
  props.setProperty('SHEET_ID', ss.getId());
  return ss;
}

function encabezados_(sh, cols) {
  sh.getRange(1, 1, 1, cols.length).setValues([cols]).setFontWeight('bold').setBackground('#253035').setFontColor('#f8f6f2');
  sh.setFrozenRows(1);
  sh.getRange('A:A').setNumberFormat('dd/mm/yyyy hh:mm');
}

// Evita que un texto empiece como fórmula y conserva los teléfonos como texto
function limpio_(v) {
  var s = v == null ? '' : String(v);
  return /^[=+\-@]/.test(s) ? "'" + s : s;
}

function fechaLegible_(ymd) {
  return /^\d{4}-\d{2}-\d{2}$/.test(ymd || '') ? ymd.split('-').reverse().join('/') : '';
}

function edad_(ymd) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(ymd || '')) return '';
  var p = ymd.split('-').map(Number);
  var now = new Date();
  var a = now.getFullYear() - p[0];
  if (now.getMonth() + 1 < p[1] || (now.getMonth() + 1 === p[1] && now.getDate() < p[2])) a--;
  return a >= 0 && a < 120 ? a : '';
}

function guardarSolicitud_(d, tipo) {
  var ss = hoja_();
  var sh = ss.getSheetByName('Solicitudes');
  var age = edad_(d.birth);
  var promo = d.marketing === true && !(age !== '' && age < 18);
  sh.appendRow([
    new Date(), limpio_(d.id), tipo, limpio_(d.name), "'" + String(d.phone || ''), limpio_(d.email),
    fechaLegible_(d.birth), age, limpio_(d.country), IDIOMAS[d.lang] || '', limpio_(d.service), limpio_(d.place),
    fechaLegible_(d.date), limpio_(d.time), limpio_(d.notes), promo ? 'Sí' : 'No', '', '', '', '',
  ]);
  if (promo) altaMarketing_(ss, { name: d.name, email: d.email, phone: d.phone, birth: d.birth, lang: d.lang, origin: 'Agenda (' + tipo + ')' });
}

function guardarFicha_(d) {
  var ss = hoja_();
  var sh = ss.getSheetByName('Solicitudes');
  var age = edad_(d.birth);
  var minor = age !== '' && age < 18;
  var salud = d.health === 'si' ? 'Sí' : d.health === 'no' ? 'No' : '';
  var cell = d.id ? sh.getRange('B:B').createTextFinder(String(d.id)).matchEntireCell(true).findNext() : null;
  var row;
  if (cell) {
    row = cell.getRow();
    var r = sh.getRange(row, 1, 1, COLS.length).getValues()[0];
    if (d.birth && !r[6]) sh.getRange(row, 7, 1, 2).setValues([[fechaLegible_(d.birth), age]]);
    sh.getRange(row, 17, 1, 4).setValues([[limpio_(d.address), salud, limpio_(d.healthDetail), new Date()]]);
    if (d.marketing === true && !minor && !(r[7] !== '' && r[7] < 18)) {
      sh.getRange(row, 16).setValue('Sí');
      altaMarketing_(ss, { name: r[3], email: r[5], phone: String(r[4]).replace(/^'/, ''), birth: d.birth, lang: d.lang, origin: 'Ficha antes de la consulta' });
    }
  } else {
    // Sin solicitud previa (enlace antiguo o solicitud no registrada): se guarda igual
    sh.appendRow([new Date(), limpio_(d.id), 'Ficha (sin solicitud)', limpio_(d.name), '', '', fechaLegible_(d.birth), age, '',
      IDIOMAS[d.lang] || '', '', '', '', '', '', d.marketing === true && !minor ? 'Sí (sin contacto)' : 'No', limpio_(d.address), salud,
      limpio_(d.healthDetail), new Date()]);
    row = sh.getLastRow();
  }
  // Aviso al centro SIN datos de salud: solo que llegó la ficha y dónde verla
  intentar_(function () {
    var props = PropertiesService.getScriptProperties();
    MailApp.sendEmail({
      to: props.getProperty('CORREO') || Session.getEffectiveUser().getEmail(),
      subject: 'Ficha antes de la consulta · ' + (d.name || ''),
      body: 'Llegó la ficha «Antes de su consulta» de ' + (d.name || 'un paciente') + '.\n\nVéala en la hoja (fila ' + row + '):\n' + ss.getUrl(),
    });
  });
}

// Lista de marketing: una fila por persona (no se repite si ya está por correo o teléfono)
function altaMarketing_(ss, p) {
  var email = String(p.email || '').trim().toLowerCase();
  var phone = String(p.phone || '').replace(/\D/g, '');
  if (!email && !phone) return;
  var sh = ss.getSheetByName('Marketing');
  var last = sh.getLastRow();
  if (last > 1) {
    var vals = sh.getRange(2, 3, last - 1, 2).getValues();
    for (var i = 0; i < vals.length; i++) {
      var e = String(vals[i][0]).trim().toLowerCase();
      var t = String(vals[i][1]).replace(/\D/g, '');
      if ((email && e === email) || (phone && t && t === phone)) return;
    }
  }
  sh.appendRow([new Date(), limpio_(p.name), limpio_(p.email), "'" + String(p.phone || ''), fechaLegible_(p.birth), IDIOMAS[p.lang] || '', p.origin, '']);
}

function intentar_(fn) {
  try {
    fn();
  } catch (e) {
    Logger.log('Hoja: ' + e);
  }
}

/* ───────── Pruebas desde el editor ───────── */

/** Crea la hoja (si no existe) y muestra su enlace en el registro. Ejecutar una vez después de pegar el código. */
function crearHoja() {
  Logger.log(hoja_().getUrl());
}

/** Prueba manual: crea un evento de ejemplo para mañana a las 11:30 y una fila de prueba en la hoja. */
function prueba() {
  var t = new Date(Date.now() + 864e5);
  var date = Utilities.formatDate(t, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  var res = doPost({ postData: { contents: JSON.stringify({
    token: PropertiesService.getScriptProperties().getProperty('TOKEN'),
    id: 'prueba1', name: 'Paciente de prueba', phone: '+1 809 000 0000', email: '', birth: '1990-05-20', country: 'República Dominicana',
    lang: 'es', notes: 'Solicitud de prueba desde el editor.', marketing: false,
    service: 'Implantes dentales', place: 'Maxilo Aesthetic Implants, Las Terrenas',
    date: date, time: '11:30', minutes: 30, dateLabel: date, message: 'Solicitud de prueba desde el editor.',
  }) } });
  Logger.log(res.getContent());
}
