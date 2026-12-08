import { NextResponse } from "next/server";
import { timingSafeEqual } from "crypto";
import { ADMIN_COOKIE, adminCookieOptions, createAdminToken } from "@/lib/auth";

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

export async function POST(req: Request) {
  const { email, password } = (await req.json().catch(() => ({}))) as { email?: string; password?: string };
  const adminEmail = process.env.ADMIN_EMAIL;
  const adminPassword = process.env.ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    return NextResponse.json({ error: "Admin login is not configured. Set ADMIN_EMAIL and ADMIN_PASSWORD." }, { status: 500 });
  }
  if (
    typeof email !== "string" ||
    typeof password !== "string" ||
    !safeEqual(email.trim().toLowerCase(), adminEmail.toLowerCase()) ||
    !safeEqual(password, adminPassword)
  ) {
    return NextResponse.json({ error: "Wrong email or password." }, { status: 401 });
  }

  const token = await createAdminToken(adminEmail);
  const res = NextResponse.json({ ok: true });
  res.cookies.set(ADMIN_COOKIE, token, adminCookieOptions);
  return res;
}
