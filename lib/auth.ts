// lib/auth.ts
import { kv } from "@vercel/kv";
import bcrypt from "bcryptjs";
import { SignJWT, jwtVerify } from "jose";
import { cookies } from "next/headers";

const COOKIE = "bbb_session";
const ALG = "HS256";

function secret() {
  const s = process.env.AUTH_SECRET;
  if (!s) throw new Error("AUTH_SECRET is not set");
  return new TextEncoder().encode(s);
}

export type SessionUser = { id: string; email: string };

/** Hash password (bcrypt) */
export async function hashPassword(pw: string): Promise<string> {
  return bcrypt.hash(pw, 10);
}

/** Verify password */
export async function verifyPassword(pw: string, hash: string): Promise<boolean> {
  return bcrypt.compare(pw, hash);
}

/** Create a JWT and set as HTTP-only cookie */
export async function createSession(user: SessionUser) {
  const token = await new SignJWT({ ...user })
    .setProtectedHeader({ alg: ALG })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(secret());

  cookies().set(COOKIE, token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 30
  });
}

/** Read current session user from cookie */
export async function getSession(): Promise<SessionUser | null> {
  const token = cookies().get(COOKIE)?.value;
  if (!token) return null;
  try {
    const { payload } = await jwtVerify(token, secret());
    return { id: String(payload.id), email: String(payload.email) };
  } catch {
    return null;
  }
}

/** Clear session */
export function clearSession() {
  cookies().set(COOKIE, "", { path: "/", maxAge: 0 });
}

/** User CRUD against Vercel KV */
type StoredUser = { id: string; email: string; hash: string; createdAt: number };

export async function findUserByEmail(email: string): Promise<StoredUser | null> {
  return kv.get<StoredUser>(`user:${email.toLowerCase()}`);
}

export async function createUser(email: string, password: string): Promise<SessionUser> {
  const lower = email.toLowerCase();
  const existing = await findUserByEmail(lower);
  if (existing) throw new Error("Email is already registered.");
  const id = crypto.randomUUID();
  const hash = await hashPassword(password);
  const user: StoredUser = { id, email: lower, hash, createdAt: Date.now() };
  await kv.set(`user:${lower}`, user);
  return { id, email: lower };
}
