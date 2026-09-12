"use client";

import { createContext, useContext, useMemo, useState, ReactNode } from "react";
import type { CartItem } from "@/types";

interface StoreContextValue {
  cart: CartItem[];
  cartCount: number;
  favorites: Set<string>;
  favoritesCount: number;
  isAuthenticated: boolean;
  isAuthModalOpen: boolean;
  isCartOpen: boolean;

  addToCart: (productId: string, quantity?: number) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;

  toggleFavorite: (productId: string) => void;
  isFavorite: (productId: string) => boolean;
  moveFavoriteToCart: (productId: string) => void;

  openCart: () => void;
  closeCart: () => void;

  openAuthModal: () => void;
  closeAuthModal: () => void;
  login: () => void;
  logout: () => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [favorites, setFavorites] = useState<Set<string>>(new Set());
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isCartOpen, setIsCartOpen] = useState(false);

  const addToCart = (productId: string, quantity = 1) => {
    setCart((current) => {
      const existing = current.find((item) => item.productId === productId);
      if (existing) {
        return current.map((item) =>
          item.productId === productId
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...current, { productId, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart((current) => current.filter((item) => item.productId !== productId));
  };

  const updateQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(productId);
      return;
    }
    setCart((current) =>
      current.map((item) => (item.productId === productId ? { ...item, quantity } : item))
    );
  };

  const clearCart = () => setCart([]);

  const toggleFavorite = (productId: string) => {
    setFavorites((prev) => {
      const next = new Set(prev);
      if (next.has(productId)) {
        next.delete(productId);
      } else {
        next.add(productId);
      }
      return next;
    });
  };

  const moveFavoriteToCart = (productId: string) => {
    addToCart(productId, 1);
    setFavorites((prev) => {
      const next = new Set(prev);
      next.delete(productId);
      return next;
    });
  };

  const login = () => {
    setIsAuthenticated(true);
    setIsAuthModalOpen(false);
  };

  const logout = () => setIsAuthenticated(false);

  const cartCount = useMemo(
    () => cart.reduce((total, item) => total + item.quantity, 0),
    [cart]
  );

  const value: StoreContextValue = {
    cart,
    cartCount,
    favorites,
    favoritesCount: favorites.size,
    isAuthenticated,
    isAuthModalOpen,
    isCartOpen,

    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,

    toggleFavorite,
    isFavorite: (productId: string) => favorites.has(productId),
    moveFavoriteToCart,

    openCart: () => setIsCartOpen(true),
    closeCart: () => setIsCartOpen(false),

    openAuthModal: () => setIsAuthModalOpen(true),
    closeAuthModal: () => setIsAuthModalOpen(false),
    login,
    logout,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within a StoreProvider");
  return ctx;
}
