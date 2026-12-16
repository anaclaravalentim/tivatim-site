import Link from "next/link";
import { AtSign, Mail, MapPin } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { categories } from "@/data/categories";
import { CNPJ, CITY, CONTACT_EMAIL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from "@/lib/whatsapp";


export function Footer() {
  return (
    <footer className="mt-auto bg-[#0a1f3d] text-slate-300">
      <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-14 sm:px-6 md:grid-cols-3 lg:px-8">
        <div className="col-span-2 md:col-span-1">
          <Logo variant="light" />
          <p className="mt-4 max-w-xs text-sm text-slate-400">
            Equipamentos e suprimentos de informática, áudio/vídeo e telefonia
            com a confiança que a sua empresa merece.
          </p>
          <div className="mt-5 flex flex-col gap-2 text-sm text-slate-400">
            <a
              href={`mailto:${CONTACT_EMAIL}`}
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <Mail size={14} /> {CONTACT_EMAIL}
            </a>
            <span className="flex items-center gap-2">
              <MapPin size={14} /> {CITY}
            </span>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 transition-colors hover:text-white"
            >
              <AtSign size={14} /> @{INSTAGRAM_HANDLE}
            </a>
          </div>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white">
            Categorias
          </h3>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            {categories.map((category) => (
              <li key={category.slug}>
                <Link href={`/categoria/${category.slug}`} className="transition-colors hover:text-white">
                  {category.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-bold uppercase tracking-wide text-white">
            Atendimento
          </h3>
          <ul className="mt-4 flex flex-col gap-2.5 text-sm">
            <li>
              <Link href="/#atendimento" className="transition-colors hover:text-white">
                Fale conosco
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10 px-4 py-5 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} TIVATIM TECNOLOGIA LTDA · CNPJ {CNPJ}
        <br className="sm:hidden" />
        <span className="hidden sm:inline"> · </span>
        Todos os direitos reservados.
      </div>
    </footer>
  );
}
