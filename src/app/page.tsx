import { Hero } from "@/components/home/Hero";
import { BenefitsGrid } from "@/components/home/BenefitsGrid";
import { ProductsSection } from "@/components/home/ProductsSection";
import { ContactSection } from "@/components/home/ContactSection";
import { getProducts } from "@/lib/products";

export const revalidate = 60;

/** A página inicial mostra sempre os N primeiros (menor posição). */
const HOME_PRODUCT_LIMIT = 12;

export default async function Home() {
  const products = await getProducts();
  return (
    <main className="flex-1">
      <Hero />
      <BenefitsGrid />
      <ProductsSection products={products.slice(0, HOME_PRODUCT_LIMIT)} />
      <ContactSection />
    </main>
  );
}
