// app/api/auth/route.ts
import { NextRequest, NextResponse } from "next/server";
import {
  createSession,
  createUser,
  findUserByEmail,
  getSession,
  clearSession,
  verifyPassword
} from "@/lib/auth";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  const { action, email, password } = await req.json();

  if (action === "signup") {
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }
    if (password.length < 6) {
      return NextResponse.json({ error: "Password must be at least 6 characters." }, { status: 400 });
    }
    try {
      const user = await createUser(email, password);
      await createSession(user);
      return NextResponse.json({ user });
    } catch (e: any) {
      return NextResponse.json({ error: e.message ?? "Sign-up failed." }, { status: 400 });
    }
  }

  if (action === "login") {
    if (!email || !password) {
      return NextResponse.json({ error: "Email and password are required." }, { status: 400 });
    }
    const stored = await findUserByEmail(email);
    if (!stored) {
      return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
    }
    const ok = await verifyPassword(password, stored.hash);
    if (!ok) {
      return NextResponse.json({ error: "Invalid credentials." }, { status: 401 });
    }
    await createSession({ id: stored.id, email: stored.email });
    return NextResponse.json({ user: { id: stored.id, email: stored.email } });
  }

  if (action === "logout") {
    clearSession();
    return NextResponse.json({ ok: true });
  }

  if (action === "me") {
    const user = await getSession();
    return NextResponse.json({ user });
  }

  return NextResponse.json({ error: "Unknown action" }, { status: 400 });
}

export async function GET() {
  const user = await getSession();
  return NextResponse.json({ user });
}
