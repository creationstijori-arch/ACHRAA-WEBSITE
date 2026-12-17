import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/bulk/admin-auth";
import { readRetailOrders } from "@/lib/commerce/retail-orders";

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json({ ok: false, error: "Unauthorized" }, { status: 401 });
  }
  const db = await readRetailOrders();
  return NextResponse.json({ ok: true, orders: db.orders });
}
