# Contact form → Google Sheets (free)

Every enquiry from the site's contact form is appended as a row in a Google Sheet.
No database, no Cloud project, no OAuth, no billing — just Google Apps Script,
which is free on a normal Google account (consumer quota is far beyond a contact
form: 20k URL-fetch calls/day, 90 min script runtime/day, 100 emails/day).

```
Browser form → POST /api/contact → validate (Zod) → rate limit → honeypot
             → Apps Script webhook → Google Sheet row (+ optional email alert)
```

If the sheet is unreachable the API falls back to `RESEND_API_KEY` (if set) and
then to `.data/contact-submissions.jsonl`, so a Google outage never loses a lead
on a persistent-disk host.

---

## 1. Create the sheet

1. Go to <https://sheets.new> and name it something like **Sankalp — Enquiries**.
2. Open **Extensions → Apps Script**.
3. Delete the stub `myFunction` and paste the script below.

```js
/**
 * Sankalp Global Technologies — contact form receiver.
 * Deploy: Deploy → New deployment → Web app
 *   Execute as: Me
 *   Who has access: Anyone
 * Then copy the URL ending in /exec.
 */

const SECRET = "CHANGE_ME_TO_A_LONG_RANDOM_STRING"; // must match GOOGLE_SHEET_WEBHOOK_SECRET
const SHEET_NAME = "Enquiries";
const NOTIFY_EMAIL = ""; // optional: "sankalpglobaltechnologies@gmail.com"

const HEADERS = [
  "Received at (UTC)",
  "Reference",
  "Name",
  "Email",
  "Phone",
  "Company",
  "Service",
  "Budget",
  "Message",
];

// Formula-injection guard: never let a submission start with = + - @
function safe(value) {
  const text = value == null ? "" : String(value);
  return /^[=+\-@]/.test(text) ? "'" + text : text;
}

function reply(payload) {
  return ContentService.createTextOutput(JSON.stringify(payload)).setMimeType(
    ContentService.MimeType.JSON
  );
}

function doGet() {
  return reply({ ok: true, service: "sankalp-contact-sheet" });
}

function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(20000);

    if (!e || !e.postData || !e.postData.contents) {
      return reply({ ok: false, error: "empty body" });
    }

    const data = JSON.parse(e.postData.contents);

    if (SECRET && data.secret !== SECRET) {
      return reply({ ok: false, error: "unauthorised" });
    }

    const book = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = book.getSheetByName(SHEET_NAME);

    if (!sheet) {
      sheet = book.insertSheet(SHEET_NAME);
    }

    if (sheet.getLastRow() === 0) {
      sheet.appendRow(HEADERS);
      sheet.getRange(1, 1, 1, HEADERS.length).setFontWeight("bold");
      sheet.setFrozenRows(1);
    }

    sheet.appendRow([
      safe(data.receivedAt || new Date().toISOString()),
      safe(data.reference),
      safe(data.name),
      safe(data.email),
      safe(data.phone),
      safe(data.company),
      safe(data.service),
      safe(data.budget),
      safe(data.message),
    ]);

    if (NOTIFY_EMAIL) {
      MailApp.sendEmail({
        to: NOTIFY_EMAIL,
        subject: "New enquiry — " + data.service + " (" + data.reference + ")",
        body:
          "Name: " + data.name +
          "\nEmail: " + data.email +
          "\nPhone: " + (data.phone || "—") +
          "\nCompany: " + (data.company || "—") +
          "\nBudget: " + (data.budget || "—") +
          "\n\n" + data.message +
          "\n\nReference: " + data.reference,
      });
    }

    return reply({ ok: true, reference: data.reference });
  } catch (error) {
    console.error(error);
    return reply({ ok: false, error: String(error) });
  } finally {
    try {
      lock.releaseLock();
    } catch (error) {
      /* ignore */
    }
  }
}
```

4. Replace `SECRET` with a long random string (e.g. `openssl rand -hex 32`).
5. Optionally set `NOTIFY_EMAIL` to get an email alert per enquiry.

## 2. Deploy it

1. **Deploy → New deployment**.
2. Select type **Web app**.
3. Description: `contact form`.
4. **Execute as: Me**.
5. **Who has access: Anyone** (required — the website calls it server-to-server
   without a Google session; the shared secret is what protects it).
6. **Deploy**, authorise the script when prompted, and copy the **Web app URL**
   (ends in `/exec`).

> After any script edit you must publish a new version:
> **Deploy → Manage deployments → pencil icon → Version: New version → Deploy.**
> The URL stays the same.

## 3. Point the site at it

Add to `.env.local` (and to your host's environment variables):

```bash
GOOGLE_SHEET_WEBHOOK_URL="https://script.google.com/macros/s/AKfy.../exec"
GOOGLE_SHEET_WEBHOOK_SECRET="the-same-long-random-string"
```

Restart the server (or redeploy) so the values are picked up.

## 4. Verify

Open the `/exec` URL in a browser — you should see
`{"ok":true,"service":"sankalp-contact-sheet"}`.

Then submit the form on the site, or from a terminal:

```bash
curl -i -X POST "$GOOGLE_SHEET_WEBHOOK_URL" \
  -H 'Content-Type: application/json' \
  -d '{"secret":"'"$GOOGLE_SHEET_WEBHOOK_SECRET"'","reference":"TEST-001","name":"Test","email":"test@example.com","service":"UI/UX Design","message":"Webhook smoke test","receivedAt":"2026-01-01T00:00:00.000Z"}'
```

A row should appear in the **Enquiries** tab. Expect a `302` from `curl` — Apps
Script runs the script and then redirects to its output URL, which is why the API
treats `2xx` **and** `3xx` as success (`redirect: "manual"` in `fetch`).

## Transport order

| Priority | Channel | Requires |
| --- | --- | --- |
| 1 | Google Sheet | `GOOGLE_SHEET_WEBHOOK_URL` (+ secret) |
| 2 | Email via Resend | `RESEND_API_KEY` |
| 3 | Local JSONL file | writable disk — dev / VPS only |

The route logs which channel delivered: `[contact] New enquiry { …, channel }`.

## Troubleshooting

| Symptom | Cause / fix |
| --- | --- |
| `401`/`403` in logs | Deployment access is not **Anyone**, or the script was not re-deployed after editing. |
| No row, but a `200` | Wrong sheet tab name (`SHEET_NAME`) — the script creates it if missing. |
| `unauthorised` response | `GOOGLE_SHEET_WEBHOOK_SECRET` ≠ `SECRET` in the script. |
| Form returns `502` | Webhook + email both unavailable and the disk is not writable (typical serverless). Set the sheet env vars. |
| Rows appear twice | A retry after a timeout — `reference` is unique, so de-duplicate on it if needed. |

## Privacy note

The webhook URL is public by design (Apps Script cannot authenticate callers),
so it is protected by the shared secret, the site's honeypot and its per-IP rate
limit. Treat the Sheet as the system of record for leads and restrict its sharing
to the team.
