import Link from "next/link";
import { MessageCircle } from "lucide-react";
import type { Product } from "@/types";
import { ProductImage } from "@/components/ui/ProductImage";
import { ProductBadge } from "@/components/ui/Badge";
import { buttonClassName } from "@/components/ui/Button";
import { categoryLabel } from "@/lib/category";
import { whatsappLink } from "@/lib/whatsapp";

export function ProductCard({ product }: { product: Product }) {
  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative">
        <Link href={`/produto/${product.id}`} className="block">
          <ProductImage src={product.image} alt={product.title} className="h-44 w-full" />
        </Link>
        <div className="absolute left-3 top-3">
          <ProductBadge type={product.badge} />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-2 p-4">
        <p className="text-xs font-semibold uppercase tracking-wide text-brand-accent">
          {categoryLabel[product.category]}
        </p>
        <Link href={`/produto/${product.id}`}>
          <h3 className="line-clamp-2 min-h-[2.5rem] text-sm font-semibold text-foreground transition-colors hover:text-brand-accent">
            {product.title}
          </h3>
        </Link>

        <div className="mt-auto flex flex-col gap-2 pt-3">
          <Link
            href={`/produto/${product.id}`}
            className={buttonClassName({ variant: "outline", size: "md", className: "w-full" })}
          >
            Ver detalhes
          </Link>
          <a
            href={whatsappLink(`Olá! Gostaria de informações sobre: ${product.title}`)}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonClassName({ variant: "primary", size: "md", className: "w-full" })}
          >
            <MessageCircle size={16} />
            Solicitar informações
          </a>
        </div>
      </div>
    </div>
  );
}
