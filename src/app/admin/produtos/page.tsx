import type { Metadata } from "next";
import Link from "next/link";
import { ChevronDown, ChevronUp } from "lucide-react";
import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/admin-auth";
import { listAllProducts } from "@/lib/products-admin";
import { getPool } from "@/lib/db";
import { categoryLabel } from "@/lib/category";
import { buttonClassName } from "@/components/ui/Button";
import { logout, removeProduct, reorderProduct } from "@/app/admin/actions";

export const metadata: Metadata = { robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AdminProdutosPage() {
  if (!(await isAdmin())) redirect("/admin");

  if (!getPool()) {
    return (
      <main className="mx-auto max-w-xl px-4 py-20 text-center">
        <h1 className="text-2xl font-extrabold text-brand-primary">Banco não configurado</h1>
        <p className="mt-3 text-slate-600">Defina DATABASE_URL para cadastrar produtos.</p>
      </main>
    );
  }

  const products = await listAllProducts();

  return (
    <main className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold text-brand-primary">Produtos</h1>
        <div className="flex gap-2">
          <Link href="/admin/produtos/novo" className={buttonClassName({ variant: "secondary", size: "md" })}>
            Novo produto
          </Link>
          <form action={logout}>
            <button className={buttonClassName({ variant: "outline", size: "md" })}>Sair</button>
          </form>
        </div>
      </div>
      <p className="mt-2 text-sm text-slate-500">
        {products.length} produtos. Os 12 primeiros (menor posição) aparecem na página inicial.
      </p>

      <ul className="mt-6 divide-y divide-slate-100 rounded-2xl border border-slate-100 bg-white shadow-sm">
        {products.map((p, i) => (
          <li key={p.id} className="flex flex-wrap items-center gap-3 px-4 py-3">
            <div className="flex flex-col">
              <form action={reorderProduct.bind(null, p.id, "up")}>
                <button
                  disabled={i === 0}
                  aria-label="Mover para cima"
                  title="Mover para cima"
                  className="flex h-6 w-8 items-center justify-center rounded text-slate-500 hover:bg-slate-100 disabled:opacity-25 disabled:hover:bg-transparent"
                >
                  <ChevronUp size={18} />
                </button>
              </form>
              <form action={reorderProduct.bind(null, p.id, "down")}>
                <button
                  disabled={i === products.length - 1}
                  aria-label="Mover para baixo"
                  title="Mover para baixo"
                  className="flex h-6 w-8 items-center justify-center rounded text-slate-500 hover:bg-slate-100 disabled:opacity-25 disabled:hover:bg-transparent"
                >
                  <ChevronDown size={18} />
                </button>
              </form>
            </div>
            <span className="w-6 text-center text-sm font-bold text-slate-400">{i + 1}</span>
            <div className="min-w-0 flex-1">
              <p className="truncate font-semibold">{p.title}</p>
              <p className="text-xs text-slate-500">
                {categoryLabel[p.category]}
                {!p.active && " · oculto"}
                {i < 12 && p.active && " · página inicial"}
              </p>
            </div>
            <Link href={`/admin/produtos/${p.id}`} className={buttonClassName({ variant: "outline", size: "sm" })}>
              Editar
            </Link>
            <form action={removeProduct.bind(null, p.id)}>
              <button className={buttonClassName({ variant: "ghost", size: "sm", className: "text-red-600" })}>
                Excluir
              </button>
            </form>
          </li>
        ))}
        {products.length === 0 && (
          <li className="px-4 py-10 text-center text-slate-500">Nenhum produto ainda.</li>
        )}
      </ul>
    </main>
  );
}
