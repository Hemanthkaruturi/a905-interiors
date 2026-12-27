/* Saves the A-905 app's entries in this Google Sheet.
   1. Change the passcode below (12 or more characters). Keep it private.
   2. Deploy > New deployment > Web app. Execute as: Me. Who has access: Anyone.
   Anyone with the link can read the entries. Only someone with the passcode can change them. */
const PASSCODE = "change-me";
const SHEET_ID = ""; // only needed if this script was not opened from the Sheet's own Extensions menu

const HEAD = ["What", "Vendor", "Your entry", "Updated", "Key (do not edit)", "App data (do not edit)"];

function doGet() { return reply({ ok: true, entries: read(sheet()) }); }

function doPost(e) {
  let b;
  try { b = JSON.parse(e.postData.contents); } catch (x) { return reply({ ok: false, error: "bad request" }); }
  if (PASSCODE === "change-me") return reply({ ok: false, error: "passcode not set" });
  if (!b || b.passcode !== PASSCODE) return reply({ ok: false, error: "wrong passcode" });
  const changes = Array.isArray(b.changes) ? b.changes : [];
  const bad = c => !c || typeof c.k !== "string" || !c.k || c.k.length > 1000 || (c.v !== null && String(c.v).length > 5000);
  if (changes.length > 2000 || changes.some(bad)) return reply({ ok: false, error: "bad request" });

  const lock = LockService.getScriptLock();
  lock.waitLock(20000);
  try {
    const sh = sheet();
    for (const c of changes) {
      const keys = sh.getLastRow() > 1 ? sh.getRange(2, 5, sh.getLastRow() - 1, 1).getValues().map(r => String(r[0])) : [];
      const at = keys.indexOf(c.k);
      if (c.v === null) { if (at >= 0) sh.deleteRow(at + 2); continue; }
      const row = [text(c.what), text(c.vendor), text(c.entry), new Date(), text(c.k), text(c.v)];
      sh.getRange(at >= 0 ? at + 2 : sh.getLastRow() + 1, 1, 1, HEAD.length).setValues([row]);
    }
    SpreadsheetApp.flush();
    return reply({ ok: true, entries: read(sh) });
  } finally { lock.releaseLock(); }
}

function sheet() {
  const ss = SHEET_ID ? SpreadsheetApp.openById(SHEET_ID) : SpreadsheetApp.getActiveSpreadsheet();
  let sh = ss.getSheetByName("Entries");
  if (!sh) { sh = ss.insertSheet("Entries"); sh.appendRow(HEAD); sh.setFrozenRows(1); }
  return sh;
}

function read(sh) {
  const out = {};
  if (sh.getLastRow() > 1) for (const r of sh.getRange(2, 5, sh.getLastRow() - 1, 2).getValues()) if (r[0]) out[String(r[0])] = String(r[1]);
  return out;
}

// The leading apostrophe makes Sheets keep the value as plain text, never as a formula
function text(x) { return "'" + String(x === undefined || x === null ? "" : x); }

function reply(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
