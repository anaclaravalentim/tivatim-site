"use client";

import Link from "next/link";
import { Heart, ShoppingCart } from "lucide-react";
import type { Product } from "@/types";
import { ProductImage } from "@/components/ui/ProductImage";
import { ProductBadge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { Button } from "@/components/ui/Button";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";
import { currency } from "@/lib/format";
import { categoryLabel } from "@/lib/category";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleFavorite, isFavorite } = useStore();
  const favorite = isFavorite(product.id);
  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(100 - (product.price / product.oldPrice) * 100)
      : null;

  return (
    <div className="group flex flex-col overflow-hidden rounded-2xl border border-slate-100 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg">
      <div className="relative">
        <Link href={`/produto/${product.id}`} className="block">
          <ProductImage src={product.image} alt={product.title} className="h-44 w-full" />
        </Link>

        <div className="absolute left-3 top-3">
          <ProductBadge type={product.badge} />
        </div>

        <button
          type="button"
          onClick={() => toggleFavorite(product.id)}
          aria-label="Adicionar aos favoritos"
          aria-pressed={favorite}
          className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-white/90 text-slate-500 shadow-sm transition-colors hover:text-red-500"
        >
          <Heart size={16} className={cn(favorite && "fill-red-500 text-red-500")} />
        </button>

        {discount && (
          <span className="absolute bottom-3 right-3 rounded-lg bg-brand-primary-dark px-2 py-1 text-xs font-bold text-white shadow-sm">
            -{discount}%
          </span>
        )}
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

        <StarRating rating={product.rating} reviews={product.reviews} />

        <div className="mt-1">
          {product.oldPrice && (
            <p className="text-xs text-slate-400 line-through">
              {currency.format(product.oldPrice)}
            </p>
          )}
          <p className="text-xl font-extrabold text-foreground">
            {currency.format(product.price)}
          </p>
          {product.installments && (
            <p className="text-xs text-slate-500">
              ou {product.installments}x de{" "}
              {currency.format(product.price / product.installments)} sem juros
            </p>
          )}
        </div>

        <Button
          variant="primary"
          size="md"
          className="mt-3 w-full"
          onClick={() => addToCart(product.id)}
        >
          <ShoppingCart size={16} />
          Adicionar ao carrinho
        </Button>
      </div>
    </div>
  );
}
