import { NextResponse } from "next/server";
import { readPricingSettings } from "@/lib/commerce/pricing-settings";

/** Public read of the international merchandise multiplier (customers cannot write). */
export async function GET() {
  const settings = await readPricingSettings();
  return NextResponse.json({ ok: true, settings });
}
