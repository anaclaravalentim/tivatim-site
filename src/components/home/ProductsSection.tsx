"use client";

import { useMemo, useState } from "react";
import { cn } from "@/lib/utils";
import { categories } from "@/data/categories";
import { ProductCard } from "@/components/home/ProductCard";
import type { CategorySlug, Product } from "@/types";

type FilterValue = CategorySlug | "todas";

export function ProductsSection({ products }: { products: Product[] }) {
  const [filter, setFilter] = useState<FilterValue>("todas");

  const filteredProducts = useMemo(() => {
    if (filter === "todas") return products;
    return products.filter((product) => product.category === filter);
  }, [filter, products]);

  return (
    <section id="produtos" className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2 className="text-2xl font-extrabold text-foreground sm:text-3xl">
            Os mais vendidos
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Conheça nossa linha e fale com a gente para pedir informações.
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setFilter("todas")}
            className={cn(
              "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
              filter === "todas"
                ? "bg-brand-primary text-white shadow-sm"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            )}
          >
            Todas
          </button>
          {categories.map((category) => (
            <button
              key={category.slug}
              type="button"
              onClick={() => setFilter(category.slug)}
              className={cn(
                "rounded-full px-4 py-2 text-sm font-semibold transition-colors",
                filter === category.slug
                  ? "bg-brand-primary text-white shadow-sm"
                  : "bg-slate-100 text-slate-600 hover:bg-slate-200"
              )}
            >
              {category.label}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  );
}
