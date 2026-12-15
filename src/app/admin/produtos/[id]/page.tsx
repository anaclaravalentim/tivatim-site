import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import { getAdminProduct } from "@/lib/products-admin";
import { ProductForm } from "@/components/admin/ProductForm";

export const metadata: Metadata = { robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function EditarProdutoPage({ params }: PageProps<"/admin/produtos/[id]">) {
  if (!(await isAdmin())) redirect("/admin");
  const { id } = await params;
  const product = await getAdminProduct(id);
  if (!product) notFound();
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="mb-6 text-3xl font-extrabold text-brand-primary">Editar produto</h1>
      <ProductForm product={product} defaultPosition={product.position} />
    </main>
  );
}
