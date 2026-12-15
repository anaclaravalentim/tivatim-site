"use client";

import { useActionState, useState } from "react";
import { AtSign, CheckCircle2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { sendContact, type ContactState } from "@/app/actions/contact";
import { CONTACT_EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/whatsapp";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-5 py-3.5 text-base text-foreground outline-none transition-colors placeholder:text-slate-400 focus:border-brand-accent";

function formatPhone(value: string) {
  const d = value.replace(/\D/g, "").slice(0, 11);
  if (d.length <= 2) return d;
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

function Info({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="border-t border-slate-200 py-6">
      <p className="text-sm text-slate-500">{label}</p>
      <div className="mt-2 text-lg font-semibold text-brand-primary">{children}</div>
    </div>
  );
}

export function ContactSection() {
  const [state, action, pending] = useActionState<ContactState, FormData>(sendContact, {
    status: "idle",
  });
  const [phone, setPhone] = useState("");

  return (
    <section id="atendimento" className="scroll-mt-20 bg-surface">
      <div className="mx-auto grid max-w-7xl gap-16 px-4 py-24 sm:px-6 lg:grid-cols-2 lg:gap-20 lg:px-8">
        <div>
          <h2 className="text-5xl font-extrabold leading-[1.05] tracking-tight text-brand-primary sm:text-6xl lg:text-7xl">
            A tecnologia certa para a sua empresa.
          </h2>
          <p className="mt-8 max-w-lg text-xl leading-relaxed text-slate-600 sm:text-2xl">
            Conte o que a sua empresa precisa e nossa equipe entra em contato com você.
          </p>

          <div className="mt-14">
            <Info label="E-mail">
              <a href={`mailto:${CONTACT_EMAIL}`} className="hover:text-brand-accent">
                {CONTACT_EMAIL}
              </a>
            </Info>
            <Info label="Instagram">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-brand-accent"
              >
                <AtSign size={16} />
                {INSTAGRAM_HANDLE}
              </a>
            </Info>
            <Info label="Onde estamos">Joinville · Santa Catarina</Info>
          </div>
        </div>

        {state.status === "success" ? (
          <div
            role="status"
            className="flex flex-col items-center justify-center gap-4 rounded-3xl border border-slate-100 bg-white p-12 text-center shadow-sm"
          >
            <span className="flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50 text-emerald-600">
              <CheckCircle2 size={44} />
            </span>
            <h3 className="text-2xl font-extrabold text-brand-primary">Obrigado por nos contatar!</h3>
            <p className="text-slate-600">Recebemos sua solicitação. Em breve, nosso time falará com você.</p>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-2 inline-flex items-center gap-2 font-semibold text-brand-primary hover:text-brand-accent"
            >
              <AtSign size={16} />
              Siga a Tivatim no Instagram
            </a>
          </div>
        ) : (
          <form
            action={action}
            className="flex flex-col gap-6 rounded-3xl border border-slate-100 bg-white p-8 shadow-lg sm:p-12"
          >
            <h3 className="text-3xl font-extrabold text-brand-primary">Solicite atendimento</h3>

            {/* Campo-isca contra robôs */}
            <input
              type="text"
              name="website"
              tabIndex={-1}
              autoComplete="off"
              aria-hidden="true"
              className="absolute left-[-9999px] h-0 w-0 opacity-0"
            />

            <div>
              <label htmlFor="contato-nome" className="mb-2 block text-sm font-semibold">Nome *</label>
              <input id="contato-nome" name="name" required maxLength={120} className={inputClass} placeholder="Seu nome ou da empresa" />
            </div>
            <div>
              <label htmlFor="contato-telefone" className="mb-2 block text-sm font-semibold">Telefone *</label>
              <input
                id="contato-telefone"
                name="phone"
                required
                type="tel"
                inputMode="tel"
                value={phone}
                onChange={(e) => setPhone(formatPhone(e.target.value))}
                className={inputClass}
                placeholder="(47) 90000-0000"
              />
            </div>
            <div>
              <label htmlFor="contato-email" className="mb-2 block text-sm font-semibold">E-mail</label>
              <input id="contato-email" name="email" type="email" maxLength={160} className={inputClass} placeholder="voce@empresa.com.br" />
            </div>
            <div>
              <label htmlFor="contato-mensagem" className="mb-2 block text-sm font-semibold">Mensagem</label>
              <textarea id="contato-mensagem" name="message" rows={5} maxLength={2000} className={inputClass} placeholder="Como podemos ajudar?" />
            </div>

            {state.status === "error" && (
              <p role="alert" className="text-sm font-medium text-red-600">{state.message}</p>
            )}

            <Button type="submit" variant="secondary" size="lg" disabled={pending} className="mt-2 h-14 text-lg">
              {pending && <Loader2 size={18} className="animate-spin" />}
              {pending ? "Enviando..." : "Enviar solicitação"}
            </Button>
          </form>
        )}
      </div>
    </section>
  );
}
