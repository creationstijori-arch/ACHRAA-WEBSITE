import { createHmac, timingSafeEqual } from "crypto";
import { cookies } from "next/headers";

const COOKIE = "achraa_bulk_admin";
const MAX_AGE = 60 * 60 * 12; // 12 hours

function adminSecret() {
  return process.env.ACHRAA_ADMIN_SECRET || "achraa-atelier-admin";
}

function adminPassword() {
  return process.env.ACHRAA_ADMIN_PASSWORD || "achraa-admin";
}

function sign(value: string) {
  return createHmac("sha256", adminSecret()).update(value).digest("hex");
}

export function verifyAdminPassword(password: string) {
  const expected = adminPassword();
  const a = Buffer.from(password);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function setAdminSession() {
  const issued = Date.now().toString();
  const token = `${issued}.${sign(issued)}`;
  const jar = await cookies();
  jar.set(COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
    secure: process.env.NODE_ENV === "production",
  });
}

export async function clearAdminSession() {
  const jar = await cookies();
  jar.delete(COOKIE);
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return false;
  const [issued, signature] = token.split(".");
  if (!issued || !signature) return false;
  const expected = sign(issued);
  try {
    const ok = timingSafeEqual(Buffer.from(signature), Buffer.from(expected));
    if (!ok) return false;
  } catch {
    return false;
  }
  const age = Date.now() - Number(issued);
  return Number.isFinite(age) && age >= 0 && age < MAX_AGE * 1000;
}

export async function requireAdmin() {
  const ok = await isAdminAuthenticated();
  if (!ok) {
    throw new Error("UNAUTHORIZED_ADMIN");
  }
}
