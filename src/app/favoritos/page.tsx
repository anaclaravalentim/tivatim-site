"use client";

import Link from "next/link";
import Image from "next/image";
import { Heart, ShoppingCart, Trash2, ArrowLeft } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { products } from "@/data/products";
import { currency } from "@/lib/format";
import { StarRating } from "@/components/ui/StarRating";
import { Button } from "@/components/ui/Button";
import { categoryLabel } from "@/lib/category";

export default function FavoritosPage() {
  const { favorites, toggleFavorite, moveFavoriteToCart } = useStore();
  const favoriteProducts = products.filter((product) => favorites.has(product.id));

  return (
    <main className="mx-auto min-h-[60vh] max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-slate-500 transition-colors hover:text-brand-accent"
      >
        <ArrowLeft size={16} />
        Voltar para a loja
      </Link>

      <div className="mb-8 flex items-center gap-3">
        <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-brand-accent-light text-brand-primary">
          <Heart size={20} />
        </span>
        <div>
          <h1 className="text-2xl font-extrabold text-foreground sm:text-3xl">Meus Favoritos</h1>
          <p className="text-sm text-slate-500">
            {favoriteProducts.length === 0
              ? "Você ainda não salvou nenhum produto."
              : `${favoriteProducts.length} produto(s) salvo(s)`}
          </p>
        </div>
      </div>

      {favoriteProducts.length === 0 ? (
        <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-slate-200 py-20 text-center">
          <Heart size={40} className="text-slate-300" />
          <p className="text-base font-semibold text-foreground">
            Sua lista de favoritos está vazia
          </p>
          <p className="max-w-sm text-sm text-slate-500">
            Toque no coração dos produtos que você mais gostou para encontrá-los facilmente aqui.
          </p>
          <Link href="/">
            <Button variant="primary" size="md">
              Explorar produtos
            </Button>
          </Link>
        </div>
      ) : (
        <ul className="flex flex-col gap-4">
          {favoriteProducts.map((product) => (
            <li
              key={product.id}
              className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center"
            >
              <div className="relative h-28 w-full shrink-0 overflow-hidden rounded-xl bg-slate-100 sm:h-24 sm:w-24">
                <Image
                  src={product.image}
                  alt={product.title}
                  fill
                  sizes="(max-width: 640px) 100vw, 96px"
                  className="object-cover"
                />
              </div>

              <div className="flex-1">
                <p className="text-xs font-semibold uppercase tracking-wide text-brand-accent">
                  {categoryLabel[product.category]}
                </p>
                <h3 className="text-sm font-semibold text-foreground sm:text-base">
                  {product.title}
                </h3>
                <div className="mt-1">
                  <StarRating rating={product.rating} reviews={product.reviews} />
                </div>
                <p className="mt-1 text-lg font-extrabold text-foreground">
                  {currency.format(product.price)}
                </p>
              </div>

              <div className="flex shrink-0 items-center gap-2 sm:flex-col sm:items-stretch">
                <Button
                  variant="primary"
                  size="md"
                  className="flex-1 sm:flex-none"
                  onClick={() => moveFavoriteToCart(product.id)}
                >
                  <ShoppingCart size={16} />
                  Mover para o carrinho
                </Button>
                <button
                  type="button"
                  onClick={() => toggleFavorite(product.id)}
                  aria-label="Remover dos favoritos"
                  className="flex h-10 w-10 shrink-0 items-center justify-center self-center rounded-xl border border-slate-200 text-slate-400 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-500 sm:self-auto"
                >
                  <Trash2 size={16} />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
