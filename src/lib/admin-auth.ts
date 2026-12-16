import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";

const COOKIE = "tivatim_admin";
const MAX_AGE = 60 * 60 * 8; // 8 horas

function secret() {
  const s = process.env.SESSION_SECRET;
  if (s && s.length >= 16) return s;
  // Sem SESSION_SECRET, a chave é derivada da senha do admin.
  const pw = process.env.ADMIN_PASSWORD;
  if (!pw) throw new Error("Defina ADMIN_PASSWORD.");
  return createHmac("sha256", "tivatim-session").update(pw).digest("hex");
}

const sign = (payload: string) =>
  createHmac("sha256", secret()).update(payload).digest("hex");

function safeEqual(a: string, b: string) {
  const ba = Buffer.from(a);
  const bb = Buffer.from(b);
  return ba.length === bb.length && timingSafeEqual(ba, bb);
}

export function adminConfigured() {
  return Boolean(process.env.ADMIN_PASSWORD);
}

export function checkPassword(input: string) {
  const expected = process.env.ADMIN_PASSWORD;
  if (!expected) return false;
  // compara hashes para não vazar o tamanho da senha
  const h = (v: string) => createHmac("sha256", "cmp").update(v).digest("hex");
  return safeEqual(h(input), h(expected));
}

export async function startAdminSession() {
  const exp = Date.now() + MAX_AGE * 1000;
  const payload = `admin.${exp}`;
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function endAdminSession() {
  (await cookies()).delete(COOKIE);
}

export async function isAdmin() {
  if (!adminConfigured()) return false;
  const value = (await cookies()).get(COOKIE)?.value;
  if (!value) return false;
  const [role, exp, sig] = value.split(".");
  if (role !== "admin" || !exp || !sig) return false;
  if (!safeEqual(sig, sign(`${role}.${exp}`))) return false;
  return Number(exp) > Date.now();
}
