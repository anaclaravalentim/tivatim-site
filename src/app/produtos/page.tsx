import type { Metadata } from "next";
import { Catalog } from "@/components/home/Catalog";
import { getProducts } from "@/lib/products";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Todos os produtos",
  description:
    "Catálogo completo da Tivatim: informática, áudio/vídeo e telefonia com garantia e suporte técnico em Joinville - SC.",
  alternates: { canonical: "/produtos" },
};

export default async function ProdutosPage() {
  return <Catalog products={await getProducts()} active={null} />;
}
