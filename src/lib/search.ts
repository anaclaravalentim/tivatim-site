import type { CategorySlug, Product } from "@/types";
import { categoryLabel } from "@/lib/category";

const DIACRITICS_REGEX = new RegExp(String.fromCharCode(0x5b, 0x5c, 0x75, 0x30, 0x33, 0x30, 0x30, 0x2d, 0x5c, 0x75, 0x30, 0x33, 0x36, 0x66, 0x5d), "g");

export function normalize(value: string) {
  return value
    .normalize("NFD")
    .replace(DIACRITICS_REGEX, "")
    .toLowerCase()
    .trim();
}

export function searchProducts(
  products: Product[],
  query: string,
  category?: CategorySlug | null
) {
  const normalizedQuery = normalize(query);

  return products.filter((product) => {
    if (category && product.category !== category) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      product.title,
      categoryLabel[product.category],
      ...product.tags,
    ]
      .map(normalize)
      .join(" | ");

    return haystack.includes(normalizedQuery);
  });
}
