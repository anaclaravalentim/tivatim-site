import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import { nextPosition } from "@/lib/products-admin";
import { ProductForm } from "@/components/admin/ProductForm";

export const metadata: Metadata = { robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function NovoProdutoPage() {
  if (!(await isAdmin())) redirect("/admin");
  return (
    <main className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <h1 className="mb-6 text-3xl font-extrabold text-brand-primary">Novo produto</h1>
      <ProductForm defaultPosition={await nextPosition()} />
    </main>
  );
}
