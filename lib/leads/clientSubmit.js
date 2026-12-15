/**
 * Browser helper — POST a lead to /api/lead.
 */
export async function submitLeadClient(payload) {
  const res = await fetch("/api/lead", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  const data = await res.json().catch(() => ({}));
  if (!res.ok || !data?.ok) {
    throw new Error(data?.error || "Could not submit. Please try again.");
  }
  return data;
}
