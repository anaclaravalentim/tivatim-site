import { Building2, Check, Percent, FileText, Truck, MessageCircle } from "lucide-react";
import { buttonClassName } from "@/components/ui/Button";
import { whatsappLink, WHATSAPP_DEFAULT_MESSAGE, WHATSAPP_CNPJ_MESSAGE } from "@/lib/whatsapp";

const bullets = [
  "Preços diferenciados por volume de compra",
  "Emissão de nota fiscal e condições B2B",
  "Prazo de entrega prioritário para revenda",
  "Consultor dedicado para sua empresa",
];

export function CorporateSection() {
  return (
    <section className="bg-surface">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full bg-brand-accent-light px-4 py-1.5 text-xs font-bold uppercase tracking-wide text-brand-primary">
            <Building2 size={14} />
            Atendimento corporativo
          </span>
          <h2 className="mt-5 text-2xl font-extrabold text-foreground sm:text-3xl">
            Soluções para empresas e lojistas independentes
          </h2>
          <p className="mt-4 text-sm text-slate-600 sm:text-base">
            Compre em maior escala com condições comerciais exclusivas. A
            Tivatim atende revendedores, corporações e prestadores de serviço
            com um atendimento consultivo de ponta a ponta.
          </p>

          <ul className="mt-6 flex flex-col gap-3">
            {bullets.map((bullet) => (
              <li key={bullet} className="flex items-center gap-3 text-sm text-foreground">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-primary/10 text-brand-primary">
                  <Check size={14} />
                </span>
                {bullet}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClassName({ variant: "secondary", size: "lg" })}
            >
              <MessageCircle size={18} />
              Fale com um especialista
            </a>
            <a
              href={whatsappLink(WHATSAPP_CNPJ_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClassName({ variant: "outline", size: "lg" })}
            >
              Cotação para CNPJ
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className="col-span-2 rounded-2xl bg-brand-primary p-6 text-white shadow-sm">
            <p className="text-3xl font-extrabold">+2.500</p>
            <p className="mt-1 text-sm text-blue-100">
              empresas e lojistas atendidos em todo o Brasil
            </p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <Percent className="text-brand-primary" size={22} />
            <p className="mt-3 text-sm font-bold text-foreground">
              Descontos progressivos
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Quanto maior o volume, melhor o preço.
            </p>
          </div>
          <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <Truck className="text-brand-primary" size={22} />
            <p className="mt-3 text-sm font-bold text-foreground">
              Logística dedicada
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Entregas programadas para revenda.
            </p>
          </div>
          <div className="col-span-2 rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
            <FileText className="text-brand-primary" size={22} />
            <p className="mt-3 text-sm font-bold text-foreground">
              Nota fiscal e condições B2B
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Compras formalizadas para sua empresa crescer com segurança.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
