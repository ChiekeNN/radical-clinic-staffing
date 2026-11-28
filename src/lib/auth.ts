import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

export const SESSION_COOKIE = "rcs_admin";
const MAX_AGE = 60 * 60 * 8; // 8 hours

const secret = () =>
  process.env.AUTH_SECRET ?? "radical-clinic-staffing-dev-secret-change-me";

export const adminEmail = () =>
  process.env.ADMIN_EMAIL ?? "admin@radicalclinicstaffing.com";

const adminPassword = () => process.env.ADMIN_PASSWORD ?? "radical-molecule";

function sign(payload: string) {
  return createHmac("sha256", secret()).update(payload).digest("base64url");
}

function safeEqual(a: string, b: string) {
  const bufA = Buffer.from(a);
  const bufB = Buffer.from(b);
  if (bufA.length !== bufB.length) return false;
  return timingSafeEqual(bufA, bufB);
}

export function createSessionToken(email: string) {
  const payload = `${email}.${Date.now() + MAX_AGE * 1000}`;
  return `${Buffer.from(payload).toString("base64url")}.${sign(payload)}`;
}

export function verifySessionToken(token: string | undefined): string | null {
  if (!token) return null;
  const [encoded, signature] = token.split(".");
  if (!encoded || !signature) return null;
  let payload: string;
  try {
    payload = Buffer.from(encoded, "base64url").toString("utf8");
  } catch {
    return null;
  }
  if (!safeEqual(signature, sign(payload))) return null;
  const [email, expiry] = payload.split(".");
  if (!email || !expiry || Number(expiry) < Date.now()) return null;
  return email;
}

export function checkCredentials(email: string, password: string) {
  const emailOk = safeEqual(
    email.trim().toLowerCase(),
    adminEmail().trim().toLowerCase(),
  );
  const passOk = safeEqual(password, adminPassword());
  return emailOk && passOk;
}

export async function getSessionEmail(): Promise<string | null> {
  const store = await cookies();
  return verifySessionToken(store.get(SESSION_COOKIE)?.value);
}

export async function requireSession(): Promise<string | null> {
  return getSessionEmail();
}

export const sessionCookieOptions = {
  httpOnly: true as const,
  sameSite: "lax" as const,
  secure: process.env.NODE_ENV === "production",
  path: "/",
  maxAge: MAX_AGE,
};