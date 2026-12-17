import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";
import { jsonLdString } from "@/lib/jsonld";
import { ArrowLeft, MessageCircle } from "lucide-react";
import { getProduct } from "@/lib/products";
import { categoryLabel } from "@/lib/category";
import { whatsappLink } from "@/lib/whatsapp";
import { ProductBadge } from "@/components/ui/Badge";
import { buttonClassName } from "@/components/ui/Button";
import { ProductGallery } from "@/components/product/ProductGallery";

export const revalidate = 60;

export async function generateMetadata({ params }: PageProps<"/produto/[id]">): Promise<Metadata> {
  const { id } = await params;
  const product = await getProduct(id);
  if (!product) return { title: "Produto não encontrado", robots: { index: false } };
  const description = product.description.slice(0, 160);
  return {
    title: product.title,
    description,
    alternates: { canonical: `/produto/${product.id}` },
    openGraph: { title: product.title, description, images: [product.image] },
  };
}

export default async function ProdutoPage({ params }: PageProps<"/produto/[id]">) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product) {
    return (
      <main className="mx-auto flex min-h-[60vh] max-w-3xl flex-col items-center justify-center gap-4 px-4 text-center">
        <p className="text-xl font-bold text-foreground">Produto não encontrado</p>
        <p className="text-sm text-slate-500">
          O produto que você procura não existe ou não está mais disponível.
        </p>
        <Link href="/" className={buttonClassName({ variant: "primary", size: "md" })}>
          Voltar ao início
        </Link>
      </main>
    );
  }

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.title,
    description: product.description,
    image: [product.image, ...product.gallery],
    category: categoryLabel[product.category],
    brand: { "@type": "Brand", name: "Tivatim" },
    url: `${SITE_URL}/produto/${product.id}`,
  };

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: jsonLdString(jsonLd) }}
      />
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
          {product.badge && (
            <div className="mt-3">
              <ProductBadge type={product.badge} />
            </div>
          )}

          <p className="mt-6 text-sm leading-relaxed text-slate-600 sm:text-base">
            {product.description}
          </p>

          {product.specs.length > 0 && (
            <div className="mt-6">
              <h2 className="text-base font-bold text-foreground">Especificações técnicas</h2>
              <dl className="mt-3">
                {product.specs.map((spec) => (
                  <div
                    key={spec.label}
                    className="flex items-center justify-between gap-4 border-b border-slate-100 py-2.5 text-sm"
                  >
                    <dt className="text-slate-500">{spec.label}</dt>
                    <dd className="text-right font-semibold text-foreground">{spec.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={whatsappLink(`Olá! Gostaria de informações sobre: ${product.title}`)}
              target="_blank"
              rel="noopener noreferrer"
              className={buttonClassName({ variant: "primary", size: "lg" })}
            >
              <MessageCircle size={18} />
              Solicitar informações
            </a>
            <Link href="/#atendimento" className={buttonClassName({ variant: "outline", size: "lg" })}>
              Falar com a equipe
            </Link>
          </div>
        </div>
      </div>

    </main>
  );
}
