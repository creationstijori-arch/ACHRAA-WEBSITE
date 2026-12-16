import { NextResponse } from "next/server";
import { z } from "zod";
import { setAdminSession, verifyAdminPassword } from "@/lib/bulk/admin-auth";

const schema = z.object({
  password: z.string().min(4),
});

export async function POST(request: Request) {
  try {
    const { password } = schema.parse(await request.json());
    if (!verifyAdminPassword(password)) {
      return NextResponse.json({ ok: false, error: "Invalid credentials" }, { status: 401 });
    }
    await setAdminSession();
    return NextResponse.json({ ok: true });
  } catch (error) {
    return NextResponse.json(
      { ok: false, error: error instanceof Error ? error.message : "Login failed" },
      { status: 400 },
    );
  }
}
