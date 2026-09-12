export type CategorySlug = "informatica" | "audio-video" | "telefonia";

export interface Category {
  slug: CategorySlug;
  label: string;
  icon: string;
}

export interface Product {
  id: string;
  title: string;
  category: CategorySlug;
  price: number;
  oldPrice?: number;
  rating: number;
  reviews: number;
  badge?: "oferta" | "pronta-entrega" | "novo";
  installments?: number;
  image: string;
  gallery: string[];
  tags: string[];
  description: string;
  specs: { label: string; value: string }[];
}

export interface CartItem {
  productId: string;
  quantity: number;
}
