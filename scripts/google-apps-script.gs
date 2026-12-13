const SHEET_ID = '1GKaY-qcnqxP3svY_Iw4jqKkY-uAgIKWZ5OyaXsIdbF4';
const TAB = 'Pesan';

function doPost(e) {
  const lock = LockService.getScriptLock();
  lock.waitLock(10000);
  try {
    const p = e.parameter;
    if (!p.name || !p.email || !p.message) return reply(false);
    const ss = SpreadsheetApp.openById(SHEET_ID);
    let sheet = ss.getSheetByName(TAB);
    if (!sheet) {
      sheet = ss.insertSheet(TAB);
      sheet.appendRow(['Waktu', 'Nama', 'Email', 'Pesan']);
    }
    // cegah isian dibaca sebagai rumus
    const safe = v => /^[=+\-@]/.test(v) ? "'" + v : v;
    sheet.appendRow([new Date(), safe(p.name), safe(p.email), safe(p.message)]);
    return reply(true);
  } finally {
    lock.releaseLock();
  }
}

function reply(ok) {
  return ContentService.createTextOutput(JSON.stringify({ ok: ok }))
    .setMimeType(ContentService.MimeType.JSON);
}
