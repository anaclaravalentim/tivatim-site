"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Search, User, Heart, ShoppingCart, Truck, LogOut } from "lucide-react";
import { Logo } from "@/components/ui/Logo";
import { categories } from "@/data/categories";
import { useStore } from "@/context/StoreContext";
import { cn } from "@/lib/utils";

export function Header() {
  const {
    cartCount,
    favoritesCount,
    isAuthenticated,
    openAuthModal,
    logout,
    openCart,
  } = useStore();
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState("all");
  const [query, setQuery] = useState("");
  const [isAccountMenuOpen, setIsAccountMenuOpen] = useState(false);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const params = new URLSearchParams();
    if (query.trim()) params.set("q", query.trim());
    if (activeCategory !== "all") params.set("categoria", activeCategory);
    router.push(`/busca?${params.toString()}`);
  };

  return (
    <header className="sticky top-0 z-50 bg-brand-primary shadow-sm">
      <div className="hidden sm:flex items-center justify-center gap-2 bg-brand-primary-dark px-4 py-1.5 text-xs font-medium text-blue-100">
        <Truck size={14} />
        <span>Frete rápido para todo o Brasil em compras acima de R$ 299</span>
      </div>

      <div className="mx-auto flex max-w-7xl flex-wrap items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6 lg:px-8">
        <Link href="/" className="shrink-0">
          <Logo variant="light" />
        </Link>

        <form
          onSubmit={handleSearch}
          className="order-3 w-full sm:order-2 sm:flex-1"
        >
          <div className="flex w-full overflow-hidden rounded-xl bg-white shadow-sm ring-1 ring-black/5">
            <select
              value={activeCategory}
              onChange={(e) => setActiveCategory(e.target.value)}
              className="hidden shrink-0 border-r border-slate-200 bg-slate-50 px-3 text-sm text-slate-600 outline-none md:block"
              aria-label="Filtrar por categoria"
            >
              <option value="all">Todas categorias</option>
              {categories.map((c) => (
                <option key={c.slug} value={c.slug}>
                  {c.label}
                </option>
              ))}
            </select>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Buscar produtos, marcas e muito mais..."
              className="w-full min-w-0 flex-1 px-4 py-2.5 text-sm text-foreground outline-none placeholder:text-slate-400"
            />
            <button
              type="submit"
              aria-label="Buscar"
              className="flex shrink-0 items-center justify-center bg-brand-accent px-4 text-white transition-colors hover:bg-brand-primary-dark"
            >
              <Search size={18} />
            </button>
          </div>
        </form>

        <div className="order-2 ml-auto flex items-center gap-1 sm:order-3 sm:ml-0">
          <div className="relative">
            <button
              type="button"
              onClick={() =>
                isAuthenticated ? setIsAccountMenuOpen((v) => !v) : openAuthModal()
              }
              className="flex items-center gap-2 rounded-xl px-2.5 py-2 text-white/90 transition-colors hover:bg-white/10 hover:text-white"
            >
              <User size={20} />
              <span className="hidden text-sm font-medium lg:inline">
                {isAuthenticated ? "Minha Conta" : "Entrar"}
              </span>
            </button>

            {isAuthenticated && isAccountMenuOpen && (
              <div className="absolute right-0 top-full mt-2 w-44 overflow-hidden rounded-xl bg-white py-1 shadow-lg ring-1 ring-black/5">
                <button
                  type="button"
                  onClick={() => {
                    logout();
                    setIsAccountMenuOpen(false);
                  }}
                  className="flex w-full items-center gap-2 px-4 py-2.5 text-left text-sm font-medium text-slate-600 hover:bg-slate-50"
                >
                  <LogOut size={15} />
                  Sair
                </button>
              </div>
            )}
          </div>

          <Link
            href="/favoritos"
            className="relative flex items-center gap-2 rounded-xl px-2.5 py-2 text-white/90 transition-colors hover:bg-white/10 hover:text-white"
          >
            <Heart size={20} />
            <span className="hidden text-sm font-medium lg:inline">Favoritos</span>
            {favoritesCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
                {favoritesCount}
              </span>
            )}
          </Link>

          <button
            type="button"
            onClick={openCart}
            className={cn(
              "relative flex items-center gap-2 rounded-xl px-2.5 py-2 text-white/90 transition-colors hover:bg-white/10 hover:text-white"
            )}
          >
            <ShoppingCart size={20} />
            <span className="hidden text-sm font-medium lg:inline">Carrinho</span>
            {cartCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-amber-400 text-[10px] font-bold text-brand-primary-dark">
                {cartCount}
              </span>
            )}
          </button>
        </div>
      </div>
    </header>
  );
}
