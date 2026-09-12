export interface Review {
  author: string;
  rating: number;
  comment: string;
  date: string;
}

const REVIEWER_NAMES = [
  "Carlos Eduardo",
  "Mariana Souza",
  "Rafael Lima",
  "Juliana Alves",
  "Bruno Costa",
  "Fernanda Rocha",
  "Diego Martins",
  "Patrícia Gomes",
];

const COMMENT_TEMPLATES = [
  (title: string) => `Comprei o ${title} e superou minhas expectativas. Chegou rápido e bem embalado.`,
  (title: string) => `Ótimo custo-benefício. O ${title} funciona perfeitamente e a qualidade é excelente.`,
  (title: string) => `Recomendo bastante. Já é meu segundo produto da Tivatim e o ${title} não decepcionou.`,
  (title: string) => `Muito satisfeito com a compra do ${title}. Atendeu exatamente o que eu precisava.`,
  (title: string) => `Produto de qualidade, entrega dentro do prazo. O ${title} vale cada centavo.`,
];

const DATES = ["há 3 dias", "há 1 semana", "há 2 semanas", "há 1 mês", "há 2 meses"];

function hashString(value: string) {
  let hash = 0;
  for (let i = 0; i < value.length; i++) {
    hash = (hash * 31 + value.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export function getProductReviews(productId: string, title: string, baseRating: number): Review[] {
  const seed = hashString(productId);
  const count = 3;

  return Array.from({ length: count }).map((_, i) => {
    const nameIndex = (seed + i * 7) % REVIEWER_NAMES.length;
    const commentIndex = (seed + i * 3) % COMMENT_TEMPLATES.length;
    const dateIndex = (seed + i * 5) % DATES.length;
    const ratingVariation = i === 2 ? -1 : 0;

    return {
      author: REVIEWER_NAMES[nameIndex],
      rating: Math.max(3, Math.min(5, Math.round(baseRating) + ratingVariation)),
      comment: COMMENT_TEMPLATES[commentIndex](title),
      date: DATES[dateIndex],
    };
  });
}
