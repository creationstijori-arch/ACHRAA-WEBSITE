import { NextResponse } from "next/server";
import { membershipSyncSchema } from "@/lib/bulk/schemas";
import { normalizeEmail, updateBulkDb } from "@/lib/bulk/store";

/**
 * Syncs privilege membership into the server registry used for bulk eligibility.
 * Client-claimed membership on enquiry submit is ignored — only this registry counts.
 */
export async function POST(request: Request) {
  try {
    const body = membershipSyncSchema.parse(await request.json());
    const email = normalizeEmail(body.email);
    await updateBulkDb((db) => {
      db.memberships[email] = {
        email,
        status: body.status === "active" ? "active" : "none",
        tier: body.status === "active" ? body.tier : null,
        updatedAt: new Date().toISOString(),
      };
    });
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Invalid request" },
      { status: 400 },
    );
  }
}
