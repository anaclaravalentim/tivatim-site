"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { X, Minus, Plus, Trash2, ShoppingBag, CheckCircle2 } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { products } from "@/data/products";
import { currency } from "@/lib/format";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

const FREE_SHIPPING_THRESHOLD = 299;
const SHIPPING_COST = 29.9;

export function CartDrawer() {
  const { isCartOpen, closeCart, cart, updateQuantity, removeFromCart, clearCart } = useStore();
  const [isCheckingOut, setIsCheckingOut] = useState(false);

  useEffect(() => {
    if (!isCartOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeCart();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isCartOpen, closeCart]);

  const items = cart
    .map((item) => ({
      ...item,
      product: products.find((p) => p.id === item.productId),
    }))
    .filter((item): item is typeof item & { product: NonNullable<typeof item.product> } =>
      Boolean(item.product)
    );

  const subtotal = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);
  const shipping = subtotal === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_COST;
  const total = subtotal + shipping;

  const handleCheckout = () => {
    setIsCheckingOut(true);
    setTimeout(() => {
      clearCart();
      closeCart();
      setIsCheckingOut(false);
    }, 1800);
  };

  return (
    <>
      <div
        className={cn(
          "fixed inset-0 z-[70] bg-slate-900/60 transition-opacity duration-300",
          isCartOpen ? "opacity-100" : "pointer-events-none opacity-0"
        )}
        onClick={closeCart}
        aria-hidden="true"
      />

      <aside
        className={cn(
          "fixed right-0 top-0 z-[80] flex h-full w-full max-w-md flex-col bg-white shadow-2xl transition-transform duration-300 ease-in-out",
          isCartOpen ? "translate-x-0" : "translate-x-full"
        )}
        role="dialog"
        aria-label="Meu carrinho"
        aria-hidden={!isCartOpen}
      >
        <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
          <h2 className="flex items-center gap-2 text-lg font-bold text-foreground">
            <ShoppingBag size={20} className="text-brand-primary" />
            Meu Carrinho
          </h2>
          <button
            type="button"
            onClick={closeCart}
            aria-label="Fechar carrinho"
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-colors hover:bg-slate-100 hover:text-slate-600"
          >
            <X size={18} />
          </button>
        </div>

        {isCheckingOut ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <CheckCircle2 size={48} className="text-emerald-500" />
            <p className="text-lg font-bold text-foreground">Pedido confirmado!</p>
            <p className="text-sm text-slate-500">
              Obrigado por comprar na Tivatim. Você receberá os detalhes por e-mail.
            </p>
          </div>
        ) : items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center gap-3 px-6 text-center">
            <ShoppingBag size={40} className="text-slate-300" />
            <p className="text-base font-semibold text-foreground">Seu carrinho está vazio</p>
            <p className="text-sm text-slate-500">
              Adicione produtos para vê-los aqui.
            </p>
            <Button variant="primary" size="md" onClick={closeCart} className="mt-2">
              Continuar comprando
            </Button>
          </div>
        ) : (
          <>
            <div className="flex-1 overflow-y-auto px-5 py-4">
              <ul className="flex flex-col gap-4">
                {items.map(({ product, quantity }) => (
                  <li key={product.id} className="flex gap-3">
                    <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                      <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        sizes="80px"
                        className="object-cover"
                      />
                    </div>

                    <div className="flex flex-1 flex-col">
                      <p className="line-clamp-2 text-sm font-semibold text-foreground">
                        {product.title}
                      </p>
                      <p className="mt-0.5 text-sm font-bold text-brand-primary">
                        {currency.format(product.price)}
                      </p>

                      <div className="mt-auto flex items-center justify-between pt-2">
                        <div className="flex items-center rounded-lg border border-slate-200">
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity - 1)}
                            aria-label="Diminuir quantidade"
                            className="flex h-7 w-7 items-center justify-center text-slate-500 hover:text-brand-accent"
                          >
                            <Minus size={13} />
                          </button>
                          <span className="w-6 text-center text-sm font-semibold text-foreground">
                            {quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateQuantity(product.id, quantity + 1)}
                            aria-label="Aumentar quantidade"
                            className="flex h-7 w-7 items-center justify-center text-slate-500 hover:text-brand-accent"
                          >
                            <Plus size={13} />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromCart(product.id)}
                          aria-label="Remover item"
                          className="flex h-7 w-7 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-red-50 hover:text-red-500"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-t border-slate-100 px-5 py-4">
              <div className="flex flex-col gap-1.5 text-sm">
                <div className="flex justify-between text-slate-600">
                  <span>Subtotal</span>
                  <span className="font-medium text-foreground">
                    {currency.format(subtotal)}
                  </span>
                </div>
                <div className="flex justify-between text-slate-600">
                  <span>Frete estimado</span>
                  <span className="font-medium text-foreground">
                    {shipping === 0 ? "Grátis" : currency.format(shipping)}
                  </span>
                </div>
                <div className="mt-1 flex justify-between border-t border-slate-100 pt-2 text-base font-bold text-foreground">
                  <span>Total</span>
                  <span>{currency.format(total)}</span>
                </div>
              </div>

              <Button
                variant="primary"
                size="lg"
                className="mt-4 w-full"
                onClick={handleCheckout}
              >
                Finalizar Compra
              </Button>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
