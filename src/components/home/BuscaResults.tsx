"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { SearchX, ArrowLeft } from "lucide-react";
import { products } from "@/data/products";
import { categories } from "@/data/categories";
import { categoryLabel } from "@/lib/category";
import { searchProducts } from "@/lib/search";
import { ProductCard } from "@/components/home/ProductCard";
import { Button } from "@/components/ui/Button";
import type { CategorySlug } from "@/types";

export function BuscaResults() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q")?.trim() ?? "";
  const categoriaParam = searchParams.get("categoria");
  const category = categories.some((c) => c.slug === categoriaParam)
    ? (categoriaParam as CategorySlug)
    : null;

  const results = searchProducts(products, query, category);

  return (
    <main className="mx-auto min-h-[60vh] max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-brand-accent"
      >
        <ArrowLeft size={16} />
        Voltar para a loja
      </Link>

      <div className="mb-8">
        <h1 className="text-2xl font-extrabold text-foreground sm:text-3xl">
          {query ? (
            <>
              Resultados para <span className="text-brand-primary">&quot;{query}&quot;</span>
            </>
          ) : category ? (
            `Resultados em ${categoryLabel[category]}`
          ) : (
            "Todos os produtos"
          )}
        </h1>
        <p className="mt-1 text-sm text-slate-500">
          {results.length === 0
            ? "Nenhum resultado encontrado"
            : `${results.length} produto(s) encontrado(s)`}
          {category && query ? ` em ${categoryLabel[category]}` : ""}
        </p>
      </div>

      {results.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-200 py-20 text-center">
          <SearchX size={40} className="text-slate-300" />
          <p className="text-base font-semibold text-foreground">
            {query
              ? `Nenhum produto encontrado para "${query}".`
              : "Nenhum produto encontrado."}
          </p>
          <p className="max-w-sm text-sm text-slate-500">
            Tente buscar por outro termo, marca ou categoria, como
            &quot;notebook&quot;, &quot;smartphone&quot; ou &quot;fone&quot;.
          </p>
          <Link href="/">
            <Button variant="primary" size="md">
              Ver todos os produtos
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-2 gap-4 sm:gap-5 md:grid-cols-3 lg:grid-cols-4">
          {results.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </main>
  );
}
