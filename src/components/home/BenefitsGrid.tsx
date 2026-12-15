import { SlidersHorizontal, ShieldCheck, Headset, Building2 } from "lucide-react";

const benefits = [
  {
    icon: SlidersHorizontal,
    title: "Solução personalizada",
    description: "Equipamentos e condições alinhados aos objetivos e ao fluxo da sua empresa.",
  },
  {
    icon: ShieldCheck,
    title: "Garantia",
    description: "Produtos com garantia e suporte pós-venda.",
  },
  {
    icon: Headset,
    title: "Suporte Técnico",
    description: "Equipe especializada para tirar todas as suas dúvidas.",
  },
  {
    icon: Building2,
    title: "Atendimento a empresas",
    description: "Condições comerciais para empresas e lojistas.",
  },
];

export function BenefitsGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {benefits.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition-shadow hover:shadow-md sm:p-5"
          >
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-accent-light text-brand-primary">
              <Icon size={20} />
            </div>
            <div>
              <p className="text-sm font-bold text-foreground">{title}</p>
              <p className="mt-0.5 text-xs leading-snug text-slate-500">
                {description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
