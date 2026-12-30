import { NextResponse } from "next/server";
import { submitLead } from "@/lib/leads/submitLead";

/**
 * Floor-plan download lead — MDOC + Resend email.
 * Google Apps Script / sheet is on hold.
 */
export async function POST(request) {
  let payload;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const result = await submitLead({
    name: payload?.name,
    email: payload?.email,
    phone: payload?.phone,
    project:
      payload?.project || "The Crown of Chhatrapati Sambhaji Nagar",
    projectKey: payload?.projectKey || "imperium-landmark",
    interest: payload?.interest || "Floor plan download",
    message: payload?.message || "Requested floor plan download",
    sourceForm: "Floor plan download",
    type: "enquiry",
    consent: payload?.consent,
  });

  if (!result.ok) {
    const status =
      result.error?.includes("required") ||
      result.error?.includes("valid") ||
      result.error?.includes("authorise")
        ? 400
        : 502;
    return NextResponse.json(
      { ok: false, error: result.error, mail: result.mail, mdoc: result.mdoc },
      { status },
    );
  }

  return NextResponse.json({
    ok: true,
    downloadUrl: "/floor-plans.pdf",
    mail: result.mail,
    mdoc: result.mdoc,
  });
}
