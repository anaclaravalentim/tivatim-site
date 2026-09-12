import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { Header } from "@/components/layout/Header";
import { CategoryNav } from "@/components/layout/CategoryNav";
import { Footer } from "@/components/layout/Footer";
import { CartDrawer } from "@/components/layout/CartDrawer";
import { AuthModal } from "@/components/layout/AuthModal";
import { WhatsAppFloatingButton } from "@/components/layout/WhatsAppFloatingButton";

const jakarta = Plus_Jakarta_Sans({
  variable: "--font-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Tivatim | Informática, Áudio & Vídeo e Telefonia",
  description:
    "Tivatim — equipamentos e suprimentos de informática, áudio/vídeo e telefonia com os melhores preços, garantia e suporte técnico especializado.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${jakarta.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <StoreProvider>
          <Header />
          <CategoryNav />
          {children}
          <Footer />
          <CartDrawer />
          <AuthModal />
          <WhatsAppFloatingButton />
        </StoreProvider>
      </body>
    </html>
  );
}
