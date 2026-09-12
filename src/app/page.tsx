import { Hero } from "@/components/home/Hero";
import { BenefitsGrid } from "@/components/home/BenefitsGrid";
import { ProductsSection } from "@/components/home/ProductsSection";
import { CorporateSection } from "@/components/home/CorporateSection";

export default function Home() {
  return (
    <main className="flex-1">
      <Hero />
      <BenefitsGrid />
      <ProductsSection />
      <CorporateSection />
    </main>
  );
}
