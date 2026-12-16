import Link from "next/link";
import { Logo } from "@/components/ui/Logo";
import { WhatsAppIcon } from "@/components/ui/WhatsAppIcon";
import { whatsappLink, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/whatsapp";

const navLink =
  "rounded-xl px-2 py-2 text-[13px] font-medium sm:text-sm text-white/90 transition-colors hover:bg-white/10 hover:text-white sm:px-3";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-brand-primary shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 px-3 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0">
          <Logo variant="light" />
        </Link>

        <nav className="flex items-center gap-0.5 sm:gap-2">
          <Link href="/produtos" className={navLink}>
            Produtos
          </Link>
          <Link href="/#atendimento" className={navLink}>
            Atendimento
          </Link>
          <a
            href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Fale conosco pelo WhatsApp"
            className="ml-1 flex h-10 w-10 items-center justify-center rounded-xl bg-white text-[#25D366] shadow-sm transition-colors hover:bg-slate-50 sm:w-auto sm:gap-2 sm:px-4 sm:text-brand-primary"
          >
            <WhatsAppIcon size={20} className="sm:text-[#25D366]" />
            <span className="hidden text-sm font-semibold sm:inline">WhatsApp</span>
          </a>
        </nav>
      </div>
    </header>
  );
}
