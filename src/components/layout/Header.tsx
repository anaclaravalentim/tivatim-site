import Link from "next/link";
import { MessageCircle } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { buttonClassName } from "@/components/ui/Button";
import { whatsappLink, WHATSAPP_DEFAULT_MESSAGE } from "@/lib/whatsapp";

export function Header() {
  return (
    <header className="sticky top-0 z-50 bg-brand-primary shadow-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0">
          <Logo variant="light" />
        </Link>

        <nav className="flex items-center gap-1 sm:gap-2">
          <Link
            href="/produtos"
            className="rounded-xl px-3 py-2 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
          >
            Produtos
          </Link>
          <Link
            href="/#atendimento"
            className="rounded-xl px-3 py-2 text-sm font-medium text-white/90 transition-colors hover:bg-white/10 hover:text-white"
          >
            Atendimento
          </Link>
          <a
            href={whatsappLink(WHATSAPP_DEFAULT_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClassName({ variant: "white", size: "md", className: "hidden sm:inline-flex" })}
          >
            <MessageCircle size={16} />
            WhatsApp
          </a>
        </nav>
      </div>
    </header>
  );
}
