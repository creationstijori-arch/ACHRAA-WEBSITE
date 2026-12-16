/** Best-effort sync of client membership into the server registry used for bulk eligibility. */
export async function syncMembershipToServer(input: {
  email: string | null | undefined;
  status: "active" | "none" | string;
  tier: "member" | "insider" | "vip" | null;
}) {
  if (!input.email) return;
  try {
    await fetch("/api/bulk/membership/sync", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        email: input.email,
        status: input.status === "active" ? "active" : "none",
        tier: input.status === "active" ? input.tier : null,
      }),
    });
  } catch {
    // Prototype: silent failure — eligibility falls back to non-member rules.
  }
}
