"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, Check, Heart, Minus, Plus, ShoppingCart } from "lucide-react";
import { products } from "@/data/products";
import { categoryLabel } from "@/lib/category";
import { currency } from "@/lib/format";
import { getProductReviews } from "@/lib/reviews";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";
import { ProductBadge } from "@/components/ui/Badge";
import { StarRating } from "@/components/ui/StarRating";
import { Button } from "@/components/ui/Button";
import { ProductGallery } from "@/components/product/ProductGallery";
import { ShippingCalculator } from "@/components/product/ShippingCalculator";
import { ProductTabs } from "@/components/product/ProductTabs";

export default function ProdutoPage() {
  const params = useParams<{ id: string }>();
  const product = products.find((p) => p.id === params.id);

  const { addToCart, toggleFavorite, isFavorite, openCart } = useStore();
  const [quantity, setQuantity] = useState(1);
  const [justAdded, setJustAdded] = useState(false);

  const reviews = useMemo(
    () => (product ? getProductReviews(product.id, product.title, product.rating) : []),
    [product]
  );

  if (!product) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-xl font-bold text-foreground">Produto não encontrado</p>
        <p className="text-sm text-slate-500">
          O produto que você procura não existe ou não está mais disponível.
        </p>
        <Link href="/">
          <Button variant="primary" size="md">
            Voltar para a loja
          </Button>
        </Link>
      </main>
    );
  }

  const favorite = isFavorite(product.id);
  const discount =
    product.oldPrice && product.oldPrice > product.price
      ? Math.round(100 - (product.price / product.oldPrice) * 100)
      : null;

  const handleAddToCart = () => {
    addToCart(product.id, quantity);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 2000);
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <nav className="mb-6 flex items-center gap-1.5 text-sm text-slate-500">
        <Link href="/" className="flex items-center gap-1.5 transition-colors hover:text-brand-accent">
          <ArrowLeft size={15} />
          Início
        </Link>
        <span>/</span>
        <span>{categoryLabel[product.category]}</span>
        <span>/</span>
        <span className="line-clamp-1 font-medium text-foreground">{product.title}</span>
      </nav>

      <div className="grid gap-10 lg:grid-cols-2">
        <ProductGallery images={product.gallery} alt={product.title} />

        <div>
          <p className="text-xs font-semibold uppercase tracking-wide text-brand-accent">
            {categoryLabel[product.category]}
          </p>
          <h1 className="mt-2 text-2xl font-extrabold text-foreground sm:text-3xl">
            {product.title}
          </h1>

          <div className="mt-3 flex items-center gap-3">
            <StarRating rating={product.rating} reviews={product.reviews} />
            {product.badge && <ProductBadge type={product.badge} />}
          </div>

          <div className="mt-5 rounded-2xl bg-surface p-4">
            {product.oldPrice && (
              <div className="flex items-center gap-2">
                <p className="text-sm text-slate-400 line-through">
                  {currency.format(product.oldPrice)}
                </p>
                {discount && (
                  <span className="rounded-md bg-red-100 px-1.5 py-0.5 text-xs font-bold text-red-600">
                    -{discount}%
                  </span>
                )}
              </div>
            )}
            <p className="text-3xl font-extrabold text-foreground sm:text-4xl">
              {currency.format(product.price)}
            </p>
            {product.installments && (
              <p className="mt-1 text-sm text-slate-500">
                ou {product.installments}x de{" "}
                {currency.format(product.price / product.installments)} sem juros
              </p>
            )}
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <div className="flex items-center rounded-xl border border-slate-200">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Diminuir quantidade"
                className="flex h-12 w-12 items-center justify-center text-slate-500 hover:text-brand-accent"
              >
                <Minus size={16} />
              </button>
              <span className="w-10 text-center text-base font-semibold text-foreground">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Aumentar quantidade"
                className="flex h-12 w-12 items-center justify-center text-slate-500 hover:text-brand-accent"
              >
                <Plus size={16} />
              </button>
            </div>

            <Button
              variant="primary"
              size="lg"
              className={cn(
                "flex-1 sm:flex-none sm:min-w-[220px]",
                justAdded && "!bg-emerald-600 hover:!bg-emerald-600"
              )}
              onClick={handleAddToCart}
            >
              {justAdded ? (
                <>
                  <Check size={18} />
                  Adicionado ao carrinho!
                </>
              ) : (
                <>
                  <ShoppingCart size={18} />
                  Adicionar ao carrinho
                </>
              )}
            </Button>

            <button
              type="button"
              onClick={() => toggleFavorite(product.id)}
              aria-label="Adicionar aos favoritos"
              aria-pressed={favorite}
              className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-slate-200 text-slate-500 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-500"
            >
              <Heart size={20} className={cn(favorite && "fill-red-500 text-red-500")} />
            </button>
          </div>

          {justAdded && (
            <button
              type="button"
              onClick={openCart}
              className="mt-3 text-sm font-semibold text-brand-accent hover:underline"
            >
              Ver carrinho
            </button>
          )}

          <div className="mt-6">
            <ShippingCalculator price={product.price} />
          </div>
        </div>
      </div>

      <ProductTabs
        description={product.description}
        specs={product.specs}
        reviews={reviews}
        rating={product.rating}
        reviewCount={product.reviews}
      />
    </main>
  );
}
