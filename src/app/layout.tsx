import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Quicksand } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import { Header } from "@/components/layout/Header";
import { CategoryNav } from "@/components/layout/CategoryNav";
import { Footer } from "@/components/layout/Footer";
import { WhatsAppFloatingButton } from "@/components/layout/WhatsAppFloatingButton";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const quicksand = Quicksand({
  variable: "--font-quicksand",
  subsets: ["latin"],
  weight: ["700"],
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Tivatim Tecnologia",
  openGraph: {
    title: "Tivatim Tecnologia",
    description:
      "Equipamentos e suprimentos de informática, áudio/vídeo e telefonia em Joinville - SC.",
    url: SITE_URL,
    siteName: "Tivatim Tecnologia",
    locale: "pt_BR",
    type: "website",
  },
  description:
    "Tivatim — equipamentos e suprimentos de informática, áudio/vídeo e telefonia com garantia e suporte técnico especializado. Atendimento em Joinville - SC.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${jakarta.variable} ${quicksand.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <Header />
        <CategoryNav />
        {children}
        <Footer />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
