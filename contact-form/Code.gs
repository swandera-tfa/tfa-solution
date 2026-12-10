/**
 * TFA Solutions — mother site contact form handler.
 *
 * Receives POSTs from the contact form on tfasolution.org (index.html,
 * assets/js/main.js), appends each message as a row in a tracking sheet,
 * and emails a notification to the admin inbox so the team can follow up.
 *
 * Deployment: see SETUP.md in this folder.
 * (Extensions → Apps Script in the sheet → paste this file → Deploy →
 *  Web app → Execute as: Me → Who has access: Anyone. Then paste the web
 *  app URL into CONTACT_FORM_ENDPOINT at the top of assets/js/main.js.)
 */

// ── Configuration ──────────────────────────────────────────────────────────
// TODO (launch step): create the tracking sheet (see SETUP.md) and paste
// its ID here in place of the placeholder.
const SPREADSHEET_ID = "1ACb5iryofmqScIQwDC6kTfnr2F0kZgbv4P6U1r16-gA";
const NOTIFY_EMAIL = "admin@tutorforafrica.com";

/**
 * Handles a form submission.
 * Expected POST parameters (sent by the contact form):
 *   name, email, message
 * Row written to the sheet, in the sheet's header order:
 *   Timestamp | Name | Email | Message | Status | Notes
 */
function doPost(e) {
  var params = (e && e.parameter) || {};

  var name = clean(params.name);
  var email = clean(params.email);
  var message = clean(params.message);

  var sheet = SpreadsheetApp.openById(SPREADSHEET_ID).getSheets()[0];
  sheet.appendRow([
    new Date(), // Timestamp
    name,       // Name
    email,      // Email
    message,    // Message
    "New",      // Status
    ""          // Notes
  ]);

  var subject = "New contact message — " + (name || "tfasolution.org");
  var body = [
    "A new contact message came in from tfasolution.org.",
    "It has been logged in the TFA Solutions contact tracking sheet.",
    "",
    "Name:  " + (name || "—"),
    "Email: " + (email || "—"),
    "",
    "Message:",
    message || "—"
  ].join("\n");

  MailApp.sendEmail(NOTIFY_EMAIL, subject, body);

  return ContentService
    .createTextOutput(JSON.stringify({ result: "success" }))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * Opening the web app URL in a browser shows this line — a quick way to
 * confirm the deployment is live (see SETUP.md, troubleshooting).
 */
function doGet() {
  return ContentService.createTextOutput("TFA Solutions contact form script is running.");
}

/** Trims a submitted value; returns "" for anything missing. */
function clean(value) {
  return value == null ? "" : String(value).trim();
}
