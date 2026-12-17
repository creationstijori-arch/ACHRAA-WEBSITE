import { NextResponse } from "next/server";
import { z } from "zod";
import {
  MAX_INTERNATIONAL_PRICE_MULTIPLIER,
  MIN_INTERNATIONAL_PRICE_MULTIPLIER,
} from "@/data/pricing";
import { isAdminAuthenticated, requireAdmin } from "@/lib/bulk/admin-auth";
import {
  readPricingSettings,
  writePricingSettings,
} from "@/lib/commerce/pricing-settings";

const updateSchema = z.object({
  internationalMultiplier: z
    .number()
    .min(MIN_INTERNATIONAL_PRICE_MULTIPLIER)
    .max(MAX_INTERNATIONAL_PRICE_MULTIPLIER),
});

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const settings = await readPricingSettings();
  return NextResponse.json({ ok: true, settings });
}

export async function PUT(request: Request) {
  try {
    await requireAdmin();
  } catch {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = updateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid multiplier", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const settings = await writePricingSettings({
    internationalMultiplier: parsed.data.internationalMultiplier,
  });
  return NextResponse.json({ ok: true, settings });
}
