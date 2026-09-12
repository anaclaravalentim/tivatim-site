import { ShieldCheck, Lock, Mail, Phone, MapPin } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { categories } from "@/data/categories";
import { whatsappLink, WHATSAPP_DEFAULT_MESSAGE, CONTACT_EMAIL } from "@/lib/whatsapp";

const institutional = [
  "Sobre a Tivatim",
  "Trabalhe conosco",
  "Política de privacidade",
  "Termos de uso",
];

const support = [
  { label: "Central de ajuda", href: "#" },
  { label: "Trocas e devoluções", href: "#" },
  { label: "Rastrear pedido", href: "#" },
  {
    label: "Fale conosco",
    href: whatsappLink(WHATSAPP_DEFAULT_MESSAGE),
    external: true,
  },
];

const paymentMethods = ["Pix", "Visa", "Mastercard", "Elo", "Boleto"];

export function Footer() {
  return (
    <footer className="mt-auto bg-[#0a1f3d] text-slate-300">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-14 sm:px-6 md:grid-cols-4 lg:px-8">
        <div className="col-span-2 md:col-span-1">
          <Logo variant="light" />
          <p className="mt-4 max-w-xs text-sm text-slate-400">
            Equipamentos e suprimentos de informática, áudio/vídeo e telefonia
            com a confiança que sua empresa e sua casa merecem.
          </p>
          <div className="mt-5 flex flex-col gap-2 text-sm text-slate-400">
            <a
              href="tel:08001234567"
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <Phone size={14} /> 0800 123 4567
            </a>
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <Mail size={14} /> {CONTACT_EMAIL}
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={14} /> Atendimento em todo o Brasil
            </span>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white">
            Categorias
          </h3>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {categories.map((category) => (
              <li key={category.slug}>
                <a href="#produtos" className="transition-colors hover:text-white">
                  {category.label}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white">
            Institucional
          </h3>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {institutional.map((item) => (
              <li key={item}>
                <a href="#" className="transition-colors hover:text-white">
                  {item}
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white">
            Atendimento
          </h3>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {support.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={item.external ? "_blank" : undefined}
                  rel={item.external ? "noopener noreferrer" : undefined}
                  className="transition-colors hover:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2">
            {paymentMethods.map((method) => (
              <span
                key={method}
                className="rounded-lg border border-white/15 bg-white/5 px-3 py-1.5 text-xs font-semibold text-slate-200"
              >
                {method}
              </span>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4 text-xs text-slate-400">
            <span className="flex items-center gap-1.5">
              <ShieldCheck size={14} className="text-emerald-400" />
              Site seguro
            </span>
            <span className="flex items-center gap-1.5">
              <Lock size={14} className="text-emerald-400" />
              Dados criptografados
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} Tivatim Comércio de Equipamentos Ltda. Todos os
        direitos reservados.
      </div>
    </footer>
  );
}
