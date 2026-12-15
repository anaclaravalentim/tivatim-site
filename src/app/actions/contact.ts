"use server";

import { headers } from "next/headers";

export type ContactState = { status: "idle" | "success" | "error"; message?: string };

const RATE_LIMIT = 5; // envios por hora por IP
const hits = new Map<string, number[]>();

function tooMany(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < 3_600_000);
  recent.push(now);
  hits.set(ip, recent);
  return recent.length > RATE_LIMIT;
}

const clean = (v: FormDataEntryValue | null, max: number) =>
  String(v ?? "").replace(/[\r\n]+/g, " ").trim().slice(0, max);

const escapeHtml = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function sendContact(
  _prev: ContactState,
  formData: FormData
): Promise<ContactState> {
  // Campo-isca: robôs preenchem, pessoas não veem.
  if (clean(formData.get("website"), 100)) return { status: "success" };

  const name = clean(formData.get("name"), 120);
  const phone = clean(formData.get("phone"), 20);
  const email = clean(formData.get("email"), 160);
  const message = String(formData.get("message") ?? "").trim().slice(0, 2000);

  if (!name || phone.replace(/\D/g, "").length < 10) {
    return { status: "error", message: "Informe seu nome e um telefone válido, com DDD." };
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: "error", message: "O e-mail informado não parece válido." };
  }

  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (tooMany(ip)) {
    return { status: "error", message: "Muitas solicitações. Tente novamente mais tarde." };
  }

  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    if (process.env.NODE_ENV !== "production") {
      console.log("[contato] RESEND_API_KEY ausente; e-mail não enviado:", { name, phone, email, message });
      return { status: "success" };
    }
    console.error("[contato] RESEND_API_KEY não configurada.");
    return { status: "error", message: "Não foi possível enviar agora. Fale conosco pelo WhatsApp." };
  }

  const html = `<h2>Nova solicitação pelo site</h2>
<p><b>Nome:</b> ${escapeHtml(name)}</p>
<p><b>Telefone:</b> ${escapeHtml(phone)}</p>
<p><b>E-mail:</b> ${escapeHtml(email) || "não informado"}</p>
<p><b>Mensagem:</b><br>${escapeHtml(message).replace(/\n/g, "<br>") || "—"}</p>`;

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: process.env.CONTACT_FROM ?? "Site Tivatim <onboarding@resend.dev>",
        to: [process.env.CONTACT_TO ?? "tivatim@outlook.com"],
        reply_to: email || undefined,
        subject: `Novo contato pelo site: ${name}`,
        html,
      }),
    });
    if (!res.ok) throw new Error(`Resend ${res.status}: ${await res.text()}`);
    return { status: "success" };
  } catch (err) {
    console.error("[contato] falha no envio:", err);
    return { status: "error", message: "Não foi possível enviar agora. Fale conosco pelo WhatsApp." };
  }
}
