import { NextResponse } from "next/server";
import { isAdminAuthenticated } from "@/lib/bulk/admin-auth";

export async function GET() {
  const ok = await isAdminAuthenticated();
  return NextResponse.json({ ok, authenticated: ok });
}
