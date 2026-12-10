# TFA Solutions contact form — launch setup

The contact form on `index.html` follows the same Apps Script pattern as the
TFA Performance assessment form. It is **not wired yet**: until the steps
below are done, `CONTACT_FORM_ENDPOINT` in `assets/js/main.js` holds a
placeholder and the form deliberately shows its error panel instead of
pretending to send.

## Steps (commit/launch session)

1. **Create the tracking sheet.** New Google Sheet, e.g. "TFA Solutions —
   Contact Messages", with header row:
   `Timestamp | Name | Email | Message | Status | Notes`.
   File it in Control Center HQ. Copy its spreadsheet ID.
2. **Paste the ID** into `SPREADSHEET_ID` in `contact-form/Code.gs`.
3. **Deploy the script.** In the sheet: Extensions → Apps Script, replace the
   default file with `contact-form/Code.gs`, then Deploy → New deployment →
   Web app → Execute as: Me → Who has access: Anyone. Copy the web app URL.
4. **Wire the page.** Paste that URL into `CONTACT_FORM_ENDPOINT` at the top
   of `assets/js/main.js` (replacing `PASTE_APPS_SCRIPT_WEB_APP_URL_HERE`).
5. **Test.** Submit the form on the live page: a row should appear in the
   sheet with Status "New", and a notification email should arrive at
   admin@tutorforafrica.com.

## Troubleshooting

- Opening the web app URL in a browser should show "TFA Solutions contact
  form script is running." If it does not, the deployment is not live.
- Apps Script web apps answer a static page with no readable CORS response,
  so the page uses `no-cors`: the sheet row and the notification email are
  the confirmation of record, not the fetch response.
