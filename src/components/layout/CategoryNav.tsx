import Link from "next/link";
import { Laptop, Headphones, Smartphone, LayoutGrid } from "lucide-react";
import { categories } from "@/data/categories";
import type { CategorySlug } from "@/types";

const iconByCategory: Record<CategorySlug, typeof Laptop> = {
  informatica: Laptop,
  "audio-video": Headphones,
  telefonia: Smartphone,
};

export function CategoryNav() {
  return (
    <nav className="hidden border-b border-slate-100 bg-white sm:block">
      <div className="mx-auto flex max-w-7xl items-center gap-1 overflow-x-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/produtos"
          className="flex items-center gap-2 whitespace-nowrap px-4 py-3 text-sm font-semibold text-brand-primary transition-colors hover:text-brand-accent"
        >
          <LayoutGrid size={17} />
          Todas categorias
        </Link>
        {categories.map((category) => {
          const Icon = iconByCategory[category.slug];
          return (
            <Link
              key={category.slug}
              href={`/categoria/${category.slug}`}
              className="flex items-center gap-2 whitespace-nowrap px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:text-brand-accent"
            >
              <Icon size={17} />
              {category.label}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
