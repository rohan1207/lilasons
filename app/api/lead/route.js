import { NextResponse } from "next/server";
import { submitLead } from "@/lib/leads/submitLead";

/**
 * Unified website lead endpoint.
 * Body JSON: { name, email, phone, project?, projectKey?, interest?, message?, sourceForm?, type? }
 * type: "enquiry" (default) | "subscribe"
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
    project: payload?.project,
    projectKey: payload?.projectKey,
    interest: payload?.interest,
    message: payload?.message,
    sourceForm: payload?.sourceForm,
    type: payload?.type,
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
    mail: result.mail,
    mdoc: {
      ok: result.mdoc?.ok,
      skipped: result.mdoc?.skipped,
      error: result.mdoc?.error,
      id: result.mdoc?.id,
      duplicate: result.mdoc?.duplicate,
    },
  });
}
