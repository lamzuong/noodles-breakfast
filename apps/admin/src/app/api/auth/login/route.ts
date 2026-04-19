import { cookies } from "next/headers";
import { NextResponse } from "next/server";
import { ADMIN_COOKIE } from "@/lib/auth";

const API_URL = process.env.API_URL ?? "http://localhost:4000";

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const password = body?.password;
  if (typeof password !== "string") {
    return NextResponse.json({ error: "invalid_body" }, { status: 400 });
  }

  const res = await fetch(`${API_URL}/api/auth/login`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ password }),
  });

  if (res.status === 401) {
    return NextResponse.json({ error: "invalid_password" }, { status: 401 });
  }
  if (!res.ok) {
    return NextResponse.json({ error: "api_error" }, { status: 502 });
  }

  const { token } = (await res.json()) as { token: string };

  const jar = await cookies();
  jar.set(ADMIN_COOKIE, token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 days
  });

  return NextResponse.json({ ok: true });
}
