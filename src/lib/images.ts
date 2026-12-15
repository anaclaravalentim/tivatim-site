import type { CategorySlug } from "../types";

export function unsplash(id: string, width = 800, quality = 80) {
  return `https://images.unsplash.com/photo-${id}?w=${width}&q=${quality}&auto=format&fit=crop`;
}

export const categoryGalleryExtras: Record<CategorySlug, string[]> = {
  informatica: ["1590212151175-e58edd96185b", "1573332670237-33c90c00ea8d"],
  "audio-video": ["1583259034006-5ea8361109e7", "1520444451380-ebe0f7b9cfd5"],
  telefonia: ["1560209617-059c0bd661ba", "1560264280-88b68371db39"],
};

export const heroSlides = [
  {
    id: "ofertas-informatica",
    photoId: "1587318684001-b29074817e81",
    badge: "Ofertas em Informática",
    title: "Notebooks e periféricos para o seu setup",
    subtitle:
      "Equipe seu setup com o melhor da tecnologia: notebooks, monitores e acessórios. Fale com a nossa equipe.",
  },
  {
    id: "lancamentos-telefonia",
    photoId: "1602823284936-463177448097",
    badge: "Telefonia & Comunicação",
    title: "Conecte sua empresa com a tecnologia certa",
    subtitle:
      "Smartphones e soluções de comunicação para todo tipo de negócio.",
  },
  {
    id: "audio-video-premium",
    photoId: "1620783770629-122b7f187703",
    badge: "Áudio & Vídeo",
    title: "Som e imagem para o seu ambiente de trabalho",
    subtitle:
      "Caixas de som, projetores e soluções de áudio e vídeo para a sua empresa.",
  },
];

/** Só hospedagens liberadas no next.config passam pelo otimizador; as demais são exibidas como estão. */
export function isOptimizableImage(src: string) {
  return src.startsWith("/") || src.startsWith("https://images.unsplash.com/");
}
