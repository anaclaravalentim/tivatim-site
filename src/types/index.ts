export type CategorySlug = "informatica" | "audio-video" | "telefonia";

export interface Category {
  slug: CategorySlug;
  label: string;
  icon: string;
}

export type ProductBadge = "destaque" | "pronta-entrega" | "novo";

export interface Product {
  id: string;
  title: string;
  category: CategorySlug;
  badge?: ProductBadge;
  image: string;
  gallery: string[];
  tags: string[];
  description: string;
  specs: { label: string; value: string }[];
}
