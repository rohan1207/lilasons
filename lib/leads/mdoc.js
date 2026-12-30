/**
 * MDOC CRM PUSH API — website lead integration.
 * Docs: MDOC Lilasons PUSH API (form-urlencoded POST).
 */

const DEFAULT_MDOC_URL =
  "https://lilasons.mymdoc.io/MDocBoxAPI/MdocAddEnquiryORTeleCalling/";

/** Project slug / label → env key name (or shared default). */
const PROJECT_KEY_ENV = {
  "imperium-landmark": "MDOC_API_KEY_IMPERIUM",
  "the-crown": "MDOC_API_KEY_IMPERIUM",
  crown: "MDOC_API_KEY_IMPERIUM",
};

function resolveApiKey(projectKey = "") {
  const envName = PROJECT_KEY_ENV[String(projectKey).toLowerCase()];
  if (envName && process.env[envName]) return process.env[envName];
  return process.env.MDOC_API_KEY || process.env.MDOC_API_KEY_IMPERIUM || "";
}

/** Keep letters only for MDOC name fields (max 50). */
function lettersOnly(value, max = 50) {
  return String(value || "")
    .replace(/[^a-zA-Z\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function splitName(fullName) {
  const parts = lettersOnly(fullName).split(" ").filter(Boolean);
  const FirstName = parts[0] || "Guest";
  const LastName = parts.slice(1).join(" ").slice(0, 50);
  return { FirstName, LastName };
}

/** 10-digit Indian mobile for MDOC. */
export function normalizeMobile(phone) {
  const digits = String(phone || "").replace(/\D/g, "");
  if (digits.length >= 12 && digits.startsWith("91")) return digits.slice(-10);
  if (digits.length >= 10) return digits.slice(-10);
  return digits;
}

function todayYmd() {
  const d = new Date();
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

/**
 * Map free-text interest → MDOC Preferences value when possible.
 */
function mapPreferences(interest = "") {
  const s = String(interest).toLowerCase();
  if (s.includes("office") || s.includes("boutique")) return "Office";
  if (s.includes("shop") || s.includes("retail") || s.includes("showroom")) return "Shop";
  if (s.includes("plot") || s.includes("estate")) return "Plot";
  if (s.includes("1 bhk")) return "1 BHK";
  if (s.includes("2 bhk")) return "2 BHK";
  if (s.includes("3 bhk")) return "3 BHK";
  if (s.includes("4 bhk")) return "4 BHK";
  if (s.includes("5 bhk")) return "5 BHK";
  return "";
}

/**
 * Push a lead to MDOC.
 * @returns {{ ok: boolean, skipped?: boolean, id?: string, error?: string, raw?: unknown }}
 */
export async function pushMdocLead({
  name,
  email,
  phone,
  project = "Lilasons RR Realty",
  projectKey = "",
  interest = "",
  message = "",
  sourceForm = "Website",
}) {
  const ApiKey = resolveApiKey(projectKey);
  if (!ApiKey) {
    return { ok: false, skipped: true, error: "MDOC API key not configured" };
  }

  if (!lettersOnly(name)) {
    return { ok: false, error: "Valid first name required for MDOC" };
  }

  const { FirstName, LastName } = splitName(name);
  const MobileNo = normalizeMobile(phone);
  const Email = String(email || "").trim();
  if (!MobileNo || MobileNo.length !== 10) {
    return { ok: false, error: "Valid 10-digit mobile required for MDOC" };
  }
  if (!Email || !Email.includes("@")) {
    return { ok: false, error: "Valid email required for MDOC" };
  }

  const Preferences = mapPreferences(interest);
  const Remark = [
    project ? `Project: ${project}` : null,
    interest ? `Interest: ${interest}` : null,
    sourceForm ? `Form: ${sourceForm}` : null,
    message ? `Message: ${message}` : null,
    "Consent: DND/NDNC override authorised",
  ]
    .filter(Boolean)
    .join(" | ")
    .slice(0, 500);

  const payload = {
    DataFrom: "E",
    ApiKey,
    EnquiryDate: todayYmd(),
    Salutation: "",
    FirstName,
    MiddleName: "",
    LastName,
    DOB: "",
    AgeRange: "",
    PanNo: "",
    MobileNo,
    WhatsAppNo: "",
    AlternativeMobileNo: "",
    Email,
    Source: "Digitals",
    SourceDetail: "WebSite",
    SourceDescription: `${project} — ${sourceForm}`.slice(0, 255),
    Remark,
    Preferences,
    Budget: "",
    PossessionReq: "",
    BuyingPurpose: "",
    BookingPlanWithin: "",
    PreferredBankForLoan: "",
    PreferredLocation: "",
    CurrentLivingPlace: "",
    NativePlace: "",
    Industry: "",
    CompanyName: "",
    Country: "India",
    State: "Maharashtra",
    City: "",
    PinCode: "",
    DigitalAgencyName: "",
    Udf1: project,
    Udf2: sourceForm,
    Udf3: interest,
    Udf4: "",
    Udf5: "",
    Udf6: "",
    Udf7: "",
    Udf8: "",
    Udf9: "",
    Udf10: "",
    UtmCampaignSource: "",
    UtmCampaignName: "",
    UtmCampaignId: "",
    UtmCampaignAdId: "",
    UtmCampaignAdsetId: "",
    UtmCampaignMedium: "",
    UtmCampaignContent: "",
    UtmCampaignTerm: "",
    UtmCampaignCountry: "",
    UtmCampaignState: "",
    UtmCampaignCity: "",
    UtmCampaignPincode: "",
    UtmAdGroup: "",
    UtmProjectId: projectKey || "",
    UtmDevice: "",
    UtmDeviceModel: "",
    UtmExtensionId: "",
  };

  const url = process.env.MDOC_PUSH_URL || DEFAULT_MDOC_URL;
  const body = new URLSearchParams();
  Object.entries(payload).forEach(([k, v]) => body.append(k, v == null ? "" : String(v)));

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/x-www-form-urlencoded" },
      body,
    });

    const text = await res.text();
    let json;
    try {
      json = JSON.parse(text);
    } catch {
      json = { raw: text };
    }

    const code = Number(json?.code ?? res.status);
    const statusText = String(json?.status || "");
    const statusLower = statusText.toLowerCase();
    const messageText = String(json?.message || "");
    const ok = res.ok && (code === 200 || statusLower === "success");

    // MDOC often puts the real reason in `status`, with message only "failed..."
    const detail =
      (messageText && messageText.toLowerCase() !== "failed..."
        ? messageText
        : statusText) || `MDOC error (${code || res.status})`;

    // Duplicate mobile → lead already in CRM; treat as success for the website.
    const duplicate =
      !ok &&
      /already exists/i.test(detail) &&
      /mobile/i.test(detail);
    if (duplicate) {
      const match = detail.match(/Enquiry ID is:\s*(\d+)/i);
      return {
        ok: true,
        duplicate: true,
        id: match?.[1] || String(json?.id || ""),
        raw: json,
      };
    }

    if (!ok) {
      console.error("[mdoc] push failed", {
        code,
        status: statusText,
        message: messageText,
        text: text.slice(0, 500),
      });
      return {
        ok: false,
        error: detail,
        raw: json,
      };
    }

    return { ok: true, id: String(json?.id || ""), raw: json };
  } catch (err) {
    console.error("[mdoc] network error", err);
    return { ok: false, error: err?.message || "MDOC network error" };
  }
}
