import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Quicksand } from "next/font/google";
import "./globals.css";
import { SITE_URL } from "@/lib/site";
import { jsonLdString } from "@/lib/jsonld";
import { CITY, CNPJ, CONTACT_EMAIL, INSTAGRAM_URL, WHATSAPP_NUMBER } from "@/lib/whatsapp";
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
  title: {
    default: "Tivatim Tecnologia | Informática, Áudio/Vídeo e Telefonia em Joinville - SC",
    template: "%s | Tivatim Tecnologia",
  },
  alternates: { canonical: "/" },
  openGraph: {
    title: "Tivatim Tecnologia",
    description:
      "Equipamentos e suprimentos de informática, áudio/vídeo e telefonia em Joinville - SC.",
    url: SITE_URL,
    siteName: "Tivatim Tecnologia",
    locale: "pt_BR",
    type: "website",
    images: ["/logo-azul.png"],
  },
  description:
    "Tivatim — equipamentos e suprimentos de informática, áudio/vídeo e telefonia com garantia e suporte técnico especializado. Atendimento em Joinville - SC.",
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Store",
  name: "Tivatim Tecnologia",
  legalName: "TIVATIM TECNOLOGIA LTDA",
  taxID: CNPJ,
  url: SITE_URL,
  logo: `${SITE_URL}/logo-azul.png`,
  image: `${SITE_URL}/logo-azul.png`,
  email: CONTACT_EMAIL,
  telephone: `+${WHATSAPP_NUMBER}`,
  address: {
    "@type": "PostalAddress",
    addressLocality: "Joinville",
    addressRegion: "SC",
    addressCountry: "BR",
  },
  areaServed: CITY,
  sameAs: [INSTAGRAM_URL],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="pt-BR" className={`${jakarta.variable} ${quicksand.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(organizationJsonLd) }}
        />
        <Header />
        <CategoryNav />
        {children}
        <Footer />
        <WhatsAppFloatingButton />
      </body>
    </html>
  );
}
