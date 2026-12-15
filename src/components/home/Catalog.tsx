import Link from "next/link";
import { categories } from "@/data/categories";
import { categoryLabel } from "@/lib/category";
import { cn } from "@/lib/utils";
import { ProductCard } from "@/components/home/ProductCard";
import type { CategorySlug, Product } from "@/types";

export function Catalog({
  products,
  active,
}: {
  products: Product[];
  active: CategorySlug | null;
}) {
  const items = active ? products.filter((p) => p.category === active) : products;
  const chip = (isActive: boolean) =>
    cn(
      "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
      isActive
        ? "bg-brand-primary text-white shadow-sm"
        : "bg-slate-100 text-slate-600 hover:bg-slate-200"
    );

  return (
    <main className="mx-auto min-h-[60vh] max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <h1 className="text-3xl font-extrabold text-foreground sm:text-4xl">
        {active ? categoryLabel[active] : "Mais vendidos"}
      </h1>
      <p className="mt-2 text-sm text-slate-500">
        {items.length} {items.length === 1 ? "produto" : "produtos"}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        <Link href="/produtos" className={chip(active === null)}>
          Todas
        </Link>
        {categories.map((c) => (
          <Link key={c.slug} href={`/categoria/${c.slug}`} className={chip(active === c.slug)}>
            {c.label}
          </Link>
        ))}
      </div>

      {items.length === 0 ? (
        <p className="mt-12 text-center text-slate-500">
          Nenhum produto cadastrado nesta categoria ainda.
        </p>
      ) : (
        <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {items.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
