import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Catalog } from "@/components/home/Catalog";
import { categories } from "@/data/categories";
import { getProducts } from "@/lib/products";

export const revalidate = 60;

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: PageProps<"/categoria/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) return {};
  return {
    title: category.label,
    description: `${category.label}: confira os produtos da Tivatim com garantia e suporte técnico em Joinville - SC. Peça seu orçamento pelo WhatsApp.`,
    alternates: { canonical: `/categoria/${category.slug}` },
  };
}

export default async function CategoriaPage({ params }: PageProps<"/categoria/[slug]">) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();
  return <Catalog products={await getProducts()} active={category.slug} />;
}
