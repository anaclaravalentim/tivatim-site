"use client";

import { useActionState } from "react";
import Link from "next/link";
import { Loader2 } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { categories } from "@/data/categories";
import { saveProduct, type AdminState } from "@/app/admin/actions";
import type { AdminProduct } from "@/lib/products-admin";

const input =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm outline-none focus:border-brand-accent";
const label = "mb-1.5 block text-sm font-semibold";

export function ProductForm({
  product,
  defaultPosition,
}: {
  product?: AdminProduct;
  defaultPosition: number;
}) {
  const [state, action, pending] = useActionState<AdminState, FormData>(
    saveProduct.bind(null, product?.id ?? null),
    {}
  );

  return (
    <form action={action} className="grid gap-5 rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
      <div>
        <label className={label} htmlFor="title">Título *</label>
        <input id="title" name="title" required maxLength={160} defaultValue={product?.title} className={input} />
      </div>

      <div className="grid gap-5 sm:grid-cols-3">
        <div>
          <label className={label} htmlFor="category">Categoria *</label>
          <select id="category" name="category" required defaultValue={product?.category ?? ""} className={input}>
            <option value="" disabled>Escolha…</option>
            {categories.map((c) => (
              <option key={c.slug} value={c.slug}>{c.label}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={label} htmlFor="badge">Selo</label>
          <select id="badge" name="badge" defaultValue={product?.badge ?? ""} className={input}>
            <option value="">Nenhum</option>
            <option value="destaque">Destaque</option>
            <option value="pronta-entrega">Pronta entrega</option>
            <option value="novo">Novo</option>
          </select>
        </div>
        <div>
          <label className={label} htmlFor="position">Posição</label>
          <input id="position" name="position" type="number" min={0} defaultValue={product?.position ?? defaultPosition} className={input} />
          <p className="mt-1 text-xs text-slate-500">Menor número aparece primeiro. Os 12 primeiros vão para a página inicial.</p>
        </div>
      </div>

      <div>
        <label className={label} htmlFor="image">Imagem principal (endereço da imagem) *</label>
        <input id="image" name="image" required defaultValue={product?.image} className={input} placeholder="https://..." />
      </div>

      <div>
        <label className={label} htmlFor="gallery">Outras imagens (uma por linha)</label>
        <textarea id="gallery" name="gallery" rows={3} defaultValue={product?.gallery.filter((g) => g !== product.image).join("\n")} className={input} />
      </div>

      <div>
        <label className={label} htmlFor="description">Descrição</label>
        <textarea id="description" name="description" rows={4} defaultValue={product?.description} className={input} />
      </div>

      <div>
        <label className={label} htmlFor="specs">Especificações técnicas (uma por linha, no formato Nome: valor)</label>
        <textarea
          id="specs"
          name="specs"
          rows={6}
          defaultValue={product?.specs.map((s) => `${s.label}: ${s.value}`).join("\n")}
          className={input}
          placeholder={"Capacidade: 512GB\nInterface: NVMe"}
        />
      </div>

      <div>
        <label className={label} htmlFor="tags">Palavras-chave (separadas por vírgula)</label>
        <input id="tags" name="tags" defaultValue={product?.tags.join(", ")} className={input} />
      </div>

      <label className="flex items-center gap-2 text-sm font-medium">
        <input type="checkbox" name="active" defaultChecked={product?.active ?? true} className="h-4 w-4" />
        Visível no site
      </label>

      {state.error && <p role="alert" className="text-sm font-medium text-red-600">{state.error}</p>}

      <div className="flex gap-3">
        <Button type="submit" variant="secondary" size="lg" disabled={pending}>
          {pending && <Loader2 size={18} className="animate-spin" />}
          Salvar
        </Button>
        <Link href="/admin/produtos" className="inline-flex h-12 items-center rounded-xl border border-slate-200 px-6 font-semibold hover:border-brand-accent">
          Cancelar
        </Link>
      </div>
    </form>
  );
}
