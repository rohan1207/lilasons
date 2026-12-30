import { pushMdocLead, normalizeMobile } from "@/lib/leads/mdoc";
import { sendLeadEmail } from "@/lib/leads/resendMail";

/**
 * Central lead pipeline:
 * 1) Always email sales via Resend
 * 2) Push to MDOC when name + phone + email are present (Google Sheet on hold)
 */
export async function submitLead({
  name = "",
  email = "",
  phone = "",
  project = "Lilasons RR Realty",
  projectKey = "",
  interest = "",
  message = "",
  sourceForm = "Website",
  type = "enquiry",
  consent = false,
}) {
  const clean = {
    name: String(name || "").trim(),
    email: String(email || "").trim(),
    phone: String(phone || "").trim(),
    project: String(project || "Lilasons RR Realty").trim(),
    projectKey: String(projectKey || "").trim(),
    interest: String(interest || "").trim(),
    message: String(message || "").trim(),
    sourceForm: String(sourceForm || "Website").trim(),
    type: type === "subscribe" ? "subscribe" : "enquiry",
    consent: consent === true || consent === "true" || consent === "on",
  };

  if (!clean.consent) {
    return {
      ok: false,
      error: "Please authorise contact so we can respond to your enquiry",
    };
  }

  if (clean.type === "subscribe") {
    if (!clean.email) {
      return { ok: false, error: "Email is required" };
    }
  } else {
    if (!clean.name || !clean.email || !clean.phone) {
      return { ok: false, error: "Name, email and phone are required" };
    }
    const mobile = normalizeMobile(clean.phone);
    if (mobile.length !== 10) {
      return { ok: false, error: "Enter a valid 10-digit mobile number" };
    }
  }

  const mail = await sendLeadEmail(clean);

  let mdoc = { ok: false, skipped: true };
  if (clean.type !== "subscribe") {
    mdoc = await pushMdocLead(clean);
  }

  // Prefer delivering at least one channel successfully.
  if (mail.ok || mdoc.ok) {
    return {
      ok: true,
      mail: { ok: mail.ok, skipped: mail.skipped, error: mail.error, id: mail.id },
      mdoc: {
        ok: mdoc.ok,
        skipped: mdoc.skipped,
        error: mdoc.error,
        id: mdoc.id,
        duplicate: mdoc.duplicate,
      },
    };
  }

  return {
    ok: false,
    error: mail.error || mdoc.error || "Failed to submit lead",
    mail,
    mdoc,
  };
}
