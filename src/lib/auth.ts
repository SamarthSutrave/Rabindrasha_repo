import crypto from "crypto";
import { cookies } from "next/headers";

export const CMS_COOKIE_NAME = "rs_cms_session";

function getSecret(): string | null {
  return process.env.CMS_AUTH_SECRET || process.env.CMS_ADMIN_PASSWORD || null;
}

export function isCmsConfigured(): boolean {
  return Boolean(process.env.CMS_ADMIN_PASSWORD && process.env.CMS_ADMIN_PASSWORD.trim().length > 0);
}

export function verifyAdminPassword(candidate: string): boolean {
  const configured = process.env.CMS_ADMIN_PASSWORD;
  if (!configured || !candidate) return false;
  const a = Buffer.from(candidate);
  const b = Buffer.from(configured);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function createSessionToken(): string {
  const secret = getSecret();
  if (!secret) throw new Error("CMS_ADMIN_PASSWORD is not configured");
  const expires = Date.now() + 1000 * 60 * 60 * 12; // 12 hours
  const payload = `admin.${expires}`;
  const sig = crypto.createHmac("sha256", secret).update(payload).digest("hex");
  return `${payload}.${sig}`;
}

export function verifySessionToken(token?: string | null): boolean {
  if (!token) return false;
  const secret = getSecret();
  if (!secret) return false;
  const parts = token.split(".");
  if (parts.length !== 3) return false;
  const [role, expiresStr, sig] = parts;
  if (role !== "admin") return false;
  const expires = Number(expiresStr);
  if (!Number.isFinite(expires) || Date.now() > expires) return false;

  const expected = crypto
    .createHmac("sha256", secret)
    .update(`${role}.${expiresStr}`)
    .digest("hex");
  const a = Buffer.from(sig);
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return crypto.timingSafeEqual(a, b);
}

export function isRequestAuthenticated(): boolean {
  try {
    const cookieStore = cookies();
    const token = cookieStore.get(CMS_COOKIE_NAME)?.value;
    return verifySessionToken(token);
  } catch {
    return false;
  }
}
