/**
 * Lead notification email via Resend → sales inbox.
 */

import { Resend } from "resend";

function getResend() {
  const key = process.env.RESEND_API_KEY;
  if (!key) return null;
  return new Resend(key);
}

/**
 * @returns {{ ok: boolean, skipped?: boolean, id?: string, error?: string }}
 */
export async function sendLeadEmail({
  name,
  email,
  phone,
  project = "Lilasons RR Realty",
  interest = "",
  message = "",
  sourceForm = "Website",
  type = "enquiry",
  consent = false,
}) {
  const resend = getResend();
  if (!resend) {
    return { ok: false, skipped: true, error: "RESEND_API_KEY not configured" };
  }

  const to = process.env.LEAD_TO_EMAIL || "sales@lilasonsrrrealty.com";
  const from =
    process.env.LEAD_FROM_EMAIL ||
    "Lilasons RR Realty <noreply@lilasonsrrrealty.com>";

  const subject =
    type === "subscribe"
      ? `Website subscribe — ${email}`
      : `Website lead — ${project}${interest ? ` — ${interest}` : ""} — ${name || email}`;

  const lines = [
    type === "subscribe" ? "New website subscription" : "New website lead",
    "",
    `Type: ${type}`,
    `Form: ${sourceForm}`,
    `Project: ${project}`,
    name ? `Name: ${name}` : null,
    email ? `Email: ${email}` : null,
    phone ? `Phone: ${phone}` : null,
    interest ? `Interest: ${interest}` : null,
    message ? `Message: ${message}` : null,
    consent
      ? "Consent: Authorised contact via Email/SMS/WhatsApp/Call. This overrides DND/NDNC."
      : null,
    "",
    `Received: ${new Date().toISOString()}`,
  ].filter(Boolean);

  try {
    const { data, error } = await resend.emails.send({
      from,
      to: [to],
      replyTo: email || undefined,
      subject,
      text: lines.join("\n"),
    });

    if (error) {
      console.error("[resend] send failed", error);
      return { ok: false, error: error.message || "Resend send failed" };
    }

    return { ok: true, id: data?.id };
  } catch (err) {
    console.error("[resend] error", err);
    return { ok: false, error: err?.message || "Resend network error" };
  }
}
