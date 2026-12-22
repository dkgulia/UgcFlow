/**
 * UGCFlow waitlist receiver for Google Sheets.
 *
 * Setup
 * 1. Create a Google Sheet, for example "UGCFlow waitlist".
 * 2. Open Extensions > Apps Script and paste this file into Code.gs.
 * 3. In Project Settings, set the time zone to Asia/Kolkata.
 * 4. Run the `setup` function once and approve the permissions.
 * 5. Deploy > New deployment > Web app.
 *    Execute as: Me
 *    Who has access: Anyone
 * 6. Copy the Web app URL (it ends in /exec) into WAITLIST_WEBHOOK_URL.
 *
 * Optional hardening: set SHARED_SECRET to a long random string and set the
 * same value as WAITLIST_WEBHOOK_TOKEN in the app environment.
 */

const SHEET_NAME = "Signups";
const SUMMARY_NAME = "Summary";
const SPREADSHEET_ID = ""; // Leave blank when this script is bound to the sheet.
const SHARED_SECRET = ""; // Leave blank to accept requests without a token.

const HEADERS = [
  "First joined",
  "Last submitted",
  "Name",
  "Email",
  "Brand",
  "Store URL",
  "Source",
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/i;

function doPost(e) {
  const lock = LockService.getScriptLock();
  let locked = false;

  try {
    lock.waitLock(10000);
    locked = true;

    if (!e || !e.postData || !e.postData.contents) {
      return json_({ ok: false, error: "Missing request body." });
    }

    let data;
    try {
      data = JSON.parse(e.postData.contents);
    } catch (error) {
      return json_({ ok: false, error: "Invalid JSON." });
    }

    if (SHARED_SECRET && data.token !== SHARED_SECRET) {
      return json_({ ok: false, error: "Unauthorized." });
    }

    const name = text_(data.name, 80);
    const email = text_(data.email, 254).toLowerCase();
    const brand = text_(data.brand, 100);
    const storeUrl = text_(data.storeUrl, 254);
    const source = text_(data.source, 80) || "ugcflow-marketing";

    if (!name || !email || !brand || !storeUrl) {
      return json_({ ok: false, error: "Missing required fields." });
    }

    if (!EMAIL_PATTERN.test(email)) {
      return json_({ ok: false, error: "Invalid email address." });
    }

    const spreadsheet = spreadsheet_();
    const sheet = signupsSheet_(spreadsheet);
    const now = new Date();
    const row = [now, now, name, email, brand, storeUrl, source];

    const lastRow = sheet.getLastRow();
    let updated = false;

    if (lastRow > 1) {
      const emails = sheet.getRange(2, 4, lastRow - 1, 1).getValues();
      for (let index = 0; index < emails.length; index += 1) {
        const existing = String(emails[index][0]).trim().toLowerCase();
        if (existing === email) {
          const rowNumber = index + 2;
          // Keep the original first-joined timestamp, refresh the rest.
          sheet.getRange(rowNumber, 2, 1, 6).setValues([row.slice(1)]);
          updated = true;
          break;
        }
      }
    }

    if (!updated) {
      sheet.appendRow(row);
    }

    summarySheet_(spreadsheet);

    return json_({ ok: true, updated: updated });
  } catch (error) {
    console.error(error);
    return json_({ ok: false, error: "Could not save the signup." });
  } finally {
    if (locked) {
      lock.releaseLock();
    }
  }
}

function doGet() {
  return json_({ ok: true, service: "ugcflow-waitlist" });
}

function setup() {
  const spreadsheet = spreadsheet_();
  signupsSheet_(spreadsheet);
  summarySheet_(spreadsheet);
}

function spreadsheet_() {
  if (SPREADSHEET_ID) {
    return SpreadsheetApp.openById(SPREADSHEET_ID);
  }

  const active = SpreadsheetApp.getActiveSpreadsheet();
  if (!active) {
    throw new Error(
      "Open this script from the Google Sheet, or set SPREADSHEET_ID.",
    );
  }
  return active;
}

function signupsSheet_(spreadsheet) {
  let sheet = spreadsheet.getSheetByName(SHEET_NAME);
  if (!sheet) {
    sheet = spreadsheet.insertSheet(SHEET_NAME);
  }

  if (sheet.getLastRow() === 0) {
    sheet.getRange(1, 1, 1, HEADERS.length).setValues([HEADERS]);
    sheet.setFrozenRows(1);
    sheet
      .getRange(1, 1, 1, HEADERS.length)
      .setFontWeight("bold")
      .setBackground("#e8ece2");
    sheet.setColumnWidths(1, HEADERS.length, 150);
    sheet.setColumnWidth(3, 170);
    sheet.setColumnWidth(4, 230);
    sheet.setColumnWidth(6, 230);
  }

  sheet.getRange("A2:B").setNumberFormat("yyyy-mm-dd hh:mm:ss");
  return sheet;
}

function summarySheet_(spreadsheet) {
  let sheet = spreadsheet.getSheetByName(SUMMARY_NAME);
  if (sheet) {
    return sheet;
  }

  sheet = spreadsheet.insertSheet(SUMMARY_NAME);
  const ref = `'${SHEET_NAME.replace(/'/g, "''")}'`;

  sheet
    .getRange("A1")
    .setValue("UGCFlow waitlist")
    .setFontSize(16)
    .setFontWeight("bold");

  sheet.getRange("A2:B6").setValues([
    ["Total people", ""],
    ["New today", ""],
    ["New in last 7 days", ""],
    ["First signup", ""],
    ["Latest activity", ""],
  ]);
  sheet.getRange("A2:A6").setFontWeight("bold");

  sheet.getRange("B2").setFormula(`=COUNTA(${ref}!D2:D10000)`);
  sheet
    .getRange("B3")
    .setFormula(`=SUMPRODUCT(--(INT(${ref}!A2:A10000)=TODAY()))`);
  sheet
    .getRange("B4")
    .setFormula(`=SUMPRODUCT(--(INT(${ref}!A2:A10000)>=TODAY()-6))`);
  sheet
    .getRange("B5")
    .setFormula(
      `=IF(COUNTA(${ref}!A2:A10000)=0,"None yet",MIN(${ref}!A2:A10000))`,
    );
  sheet
    .getRange("B6")
    .setFormula(
      `=IF(COUNTA(${ref}!B2:B10000)=0,"None yet",MAX(${ref}!B2:B10000))`,
    );

  sheet.getRange("B5:B6").setNumberFormat("yyyy-mm-dd hh:mm:ss");
  sheet
    .getRange("A8")
    .setValue(
      "This tab updates automatically. Do not rename the Signups sheet.",
    )
    .setFontColor("#69665f")
    .setFontStyle("italic");

  sheet.setColumnWidth(1, 190);
  sheet.setColumnWidth(2, 180);
  return sheet;
}

function text_(value, maxLength) {
  if (typeof value !== "string") {
    return "";
  }

  return value
    .replace(/[\u0000-\u001f\u007f]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLength);
}

function json_(body) {
  return ContentService.createTextOutput(JSON.stringify(body)).setMimeType(
    ContentService.MimeType.JSON,
  );
}
