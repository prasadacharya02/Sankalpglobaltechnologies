import { NextResponse } from "next/server";
import { randomBytes } from "node:crypto";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { contactSchema, type ContactApiResponse, type ContactFieldName } from "@/lib/contact-schema";
import { site } from "@/lib/site";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/* -------------------------------------------------------------------------- */
/*  Simple in-memory rate limiting (per instance — swap for Redis in a cluster) */
/* -------------------------------------------------------------------------- */

const WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS = 5;
const buckets = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(key: string): boolean {
  const now = Date.now();
  const bucket = buckets.get(key);

  if (!bucket || bucket.resetAt < now) {
    buckets.set(key, { count: 1, resetAt: now + WINDOW_MS });
    return false;
  }

  bucket.count += 1;
  return bucket.count > MAX_REQUESTS;
}

/* -------------------------------------------------------------------------- */
/*  Delivery transports                                                       */
/* -------------------------------------------------------------------------- */

type Submission = {
  name: string;
  email: string;
  phone: string;
  company: string;
  service: string;
  budget: string;
  message: string;
  reference: string;
  receivedAt: string;
};

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/**
 * Appends the enquiry to a Google Sheet through a Google Apps Script web app.
 * Free, no OAuth and no Cloud project — see docs/google-sheets.md.
 *
 * `redirect: "manual"` matters: Apps Script answers the POST itself and then
 * 302s to its output URL, so a 2xx *or* 3xx means the row was appended.
 */
async function sendToSheet(submission: Submission): Promise<boolean> {
  const url = process.env.GOOGLE_SHEET_WEBHOOK_URL;
  if (!url) return false;

  const response = await fetch(url, {
    method: "POST",
    redirect: "manual",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      secret: process.env.GOOGLE_SHEET_WEBHOOK_SECRET ?? "",
      source: site.url,
      ...submission,
    }),
    signal: AbortSignal.timeout(10_000),
  });

  if (response.status >= 200 && response.status < 400) return true;

  const detail = await response.text().catch(() => "");
  console.error("[contact] Google Sheet webhook failed", response.status, detail.slice(0, 300));
  return false;
}

/**
 * Sends the enquiry by email when RESEND_API_KEY is configured.
 * Returns false when no transport is configured so the caller can fall back.
 */
async function sendByEmail(submission: Submission): Promise<boolean> {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return false;

  const to = process.env.CONTACT_TO_EMAIL ?? site.email;
  const from = process.env.CONTACT_FROM_EMAIL ?? "Sankalp Website <onboarding@resend.dev>";

  const rows: Array<[string, string]> = [
    ["Name", submission.name],
    ["Email", submission.email],
    ["Phone", submission.phone || "—"],
    ["Company", submission.company || "—"],
    ["Service", submission.service],
    ["Budget", submission.budget || "—"],
    ["Reference", submission.reference],
  ];

  const html = `
    <div style="font-family:ui-sans-serif,system-ui,sans-serif;color:#0b0d0a;line-height:1.6">
      <h2 style="margin:0 0 4px">New project enquiry</h2>
      <p style="margin:0 0 20px;color:#5a6157">${escapeHtml(submission.service)} · ${escapeHtml(submission.reference)}</p>
      <table style="border-collapse:collapse;margin-bottom:20px">
        ${rows
          .map(
            ([label, value]) =>
              `<tr><td style="padding:4px 16px 4px 0;color:#7a8176;font-size:12px;text-transform:uppercase;letter-spacing:.08em">${label}</td><td style="padding:4px 0;font-size:14px">${escapeHtml(value)}</td></tr>`,
          )
          .join("")}
      </table>
      <div style="border-left:3px solid #c9ff3d;padding-left:16px;white-space:pre-wrap;font-size:15px">${escapeHtml(
        submission.message,
      )}</div>
    </div>
  `;

  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: submission.email,
      subject: `New enquiry — ${submission.service} (${submission.reference})`,
      html,
    }),
  });

  if (!response.ok) {
    const detail = await response.text().catch(() => "");
    console.error("[contact] Resend delivery failed", response.status, detail);
    return false;
  }

  return true;
}

/**
 * Fallback persistence for local development / self-hosting without email keys.
 * Writes newline-delimited JSON to `.data/contact-submissions.jsonl`.
 */
async function persistLocally(submission: Submission): Promise<boolean> {
  try {
    const directory = path.join(process.cwd(), ".data");
    await mkdir(directory, { recursive: true });
    await appendFile(
      path.join(directory, "contact-submissions.jsonl"),
      `${JSON.stringify(submission)}\n`,
      "utf8",
    );
    return true;
  } catch (error) {
    console.error("[contact] Could not persist submission", error);
    return false;
  }
}

/* -------------------------------------------------------------------------- */
/*  Handler                                                                   */
/* -------------------------------------------------------------------------- */

export async function POST(request: Request): Promise<NextResponse<ContactApiResponse>> {
  const forwardedFor = request.headers.get("x-forwarded-for") ?? "";
  const clientKey = forwardedFor.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "anonymous";

  if (isRateLimited(clientKey)) {
    return NextResponse.json(
      { ok: false, message: "Too many submissions from this connection. Please try again shortly." },
      { status: 429 },
    );
  }

  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, message: "Invalid request body." }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(payload);

  if (!parsed.success) {
    const errors: Partial<Record<ContactFieldName, string[]>> = {};
    for (const issue of parsed.error.issues) {
      const key = issue.path[0];
      if (typeof key === "string" && !(key in errors)) {
        errors[key as ContactFieldName] = [issue.message];
      }
    }
    return NextResponse.json(
      { ok: false, message: "Please check the highlighted fields.", errors },
      { status: 422 },
    );
  }

  const data = parsed.data;

  // Honeypot trap: pretend everything is fine.
  if (data.website) {
    const reference = `SGT-${randomBytes(3).toString("hex").toUpperCase()}`;
    return NextResponse.json({
      ok: true,
      message: "Thanks — your message is in.",
      reference,
    });
  }

  const submission: Submission = {
    name: data.name,
    email: data.email,
    phone: data.phone ?? "",
    company: data.company ?? "",
    service: data.service,
    budget: data.budget ?? "",
    message: data.message,
    reference: `SGT-${randomBytes(3).toString("hex").toUpperCase()}`,
    receivedAt: new Date().toISOString(),
  };

  let delivered = false;
  let channel: "google-sheet" | "email" | "file" = "file";

  try {
    if (await sendToSheet(submission)) {
      delivered = true;
      channel = "google-sheet";
    }
  } catch (error) {
    console.error("[contact] Google Sheet transport error", error);
  }

  if (!delivered) {
    try {
      if (await sendByEmail(submission)) {
        delivered = true;
        channel = "email";
      }
    } catch (error) {
      console.error("[contact] Email transport error", error);
    }
  }

  if (!delivered) {
    delivered = await persistLocally(submission);
    channel = "file";
  }

  if (!delivered) {
    return NextResponse.json(
      {
        ok: false,
        message: `We could not deliver that message. Please email ${site.email} directly and we will pick it up.`,
      },
      { status: 502 },
    );
  }

  console.info("[contact] New enquiry", {
    reference: submission.reference,
    service: submission.service,
    channel,
    receivedAt: submission.receivedAt,
  });

  return NextResponse.json({
    ok: true,
    message: "Thanks — your brief is with us. We will reply within 1–2 business days.",
    reference: submission.reference,
  });
}

export async function GET() {
  return NextResponse.json(
    { ok: false, message: "Method not allowed. POST a project brief to this endpoint." },
    { status: 405, headers: { Allow: "POST" } },
  );
}
