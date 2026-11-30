import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "lifeplus_events";
const SESSION_SECONDS = 30 * 60;

function token(secret: string) {
  return createHmac("sha256", secret).update("events-admin").digest("hex");
}

export function eventsAdminConfigured() {
  return Boolean(process.env.ADMIN_SECRET);
}

export async function isEventsAdmin() {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) return false;
  const jar = await cookies();
  const value = jar.get(COOKIE)?.value ?? "";
  const expected = token(secret);
  if (value.length !== expected.length) return false;
  return timingSafeEqual(Buffer.from(value), Buffer.from(expected));
}

export async function setEventsAdminCookie() {
  const secret = process.env.ADMIN_SECRET;
  if (!secret) return;
  const jar = await cookies();
  jar.set(COOKIE, token(secret), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: SESSION_SECONDS,
  });
}

export async function clearEventsAdminCookie() {
  const jar = await cookies();
  jar.delete(COOKIE);
}
