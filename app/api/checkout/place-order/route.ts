import { NextResponse } from "next/server";
import { z } from "zod";
import { placeRetailOrder } from "@/lib/commerce/retail-orders";
import type { RegionCode } from "@/types/commerce";

const schema = z.object({
  regionCode: z.string(),
  paymentMethod: z.string().min(1),
  vipFreeDeliveryEligible: z.boolean().optional(),
  clientMerchandiseSubtotalINR: z.number().optional(),
  clientGrandTotalINR: z.number().optional(),
  customer: z.object({
    fullName: z.string().min(2),
    email: z.string().email(),
    mobile: z.string().min(7),
    address: z.string().min(8),
    city: z.string().min(2),
    state: z.string().min(2),
    pincode: z.string().min(3),
  }),
  lines: z
    .array(
      z.object({
        productId: z.string().min(1),
        color: z.string().min(1),
        quantity: z.number().int().positive(),
      }),
    )
    .min(1),
});

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = schema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Invalid order payload", details: parsed.error.flatten() },
      { status: 400 },
    );
  }

  const result = await placeRetailOrder({
    ...parsed.data,
    regionCode: parsed.data.regionCode as RegionCode,
  });

  if (!result.ok) {
    return NextResponse.json(
      { ok: false, error: result.error },
      { status: result.status },
    );
  }

  return NextResponse.json({ ok: true, order: result.order });
}
