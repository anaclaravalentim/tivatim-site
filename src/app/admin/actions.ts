"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import {
  checkPassword,
  endAdminSession,
  isAdmin,
  startAdminSession,
} from "@/lib/admin-auth";
import {
  createProduct,
  deleteProduct,
  moveProduct,
  updateProduct,
  type ProductInput,
} from "@/lib/products-admin";
import { categories } from "@/data/categories";

export type AdminState = { error?: string };

// --- limite de tentativas de login (por IP) ---
const attempts = new Map<string, number[]>();
function blocked(ip: string) {
  const now = Date.now();
  const recent = (attempts.get(ip) ?? []).filter((t) => now - t < 15 * 60_000);
  attempts.set(ip, recent);
  return recent.length >= 5;
}

export async function login(_prev: AdminState, formData: FormData): Promise<AdminState> {
  const ip = (await headers()).get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
  if (blocked(ip)) return { error: "Muitas tentativas. Aguarde 15 minutos." };
  if (!checkPassword(String(formData.get("password") ?? ""))) {
    attempts.set(ip, [...(attempts.get(ip) ?? []), Date.now()]);
    return { error: "Senha incorreta." };
  }
  await startAdminSession();
  redirect("/admin/produtos");
}

export async function logout() {
  await endAdminSession();
  redirect("/admin");
}

function lines(v: FormDataEntryValue | null) {
  return String(v ?? "").split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
}

function parseProduct(formData: FormData): ProductInput | { error: string } {
  const title = String(formData.get("title") ?? "").trim().slice(0, 160);
  const category = String(formData.get("category") ?? "");
  const badge = String(formData.get("badge") ?? "");
  const image = String(formData.get("image") ?? "").trim();
  const gallery = lines(formData.get("gallery"));
  const urls = [image, ...gallery];

  if (!title) return { error: "Informe o título." };
  if (!categories.some((c) => c.slug === category)) return { error: "Escolha a categoria." };
  if (!image) return { error: "Informe o endereço (URL) da imagem principal." };
  if (urls.some((u) => !/^https?:\/\//i.test(u))) {
    return { error: "As imagens precisam começar com http:// ou https://." };
  }

  const specs = lines(formData.get("specs")).map((l) => {
    const i = l.indexOf(":");
    return i === -1
      ? { label: l, value: "" }
      : { label: l.slice(0, i).trim(), value: l.slice(i + 1).trim() };
  });

  return {
    title,
    category: category as ProductInput["category"],
    badge: (["destaque", "pronta-entrega", "novo"].includes(badge)
      ? badge
      : null) as ProductInput["badge"],
    image,
    gallery: gallery.length ? gallery : [image],
    tags: String(formData.get("tags") ?? "").split(",").map((t) => t.trim()).filter(Boolean),
    description: String(formData.get("description") ?? "").trim().slice(0, 4000),
    specs,
    active: formData.get("active") === "on",
    position: Math.max(0, Math.floor(Number(formData.get("position")) || 0)),
  };
}

function refresh() {
  revalidatePath("/", "layout");
}

export async function saveProduct(
  id: string | null,
  _prev: AdminState,
  formData: FormData
): Promise<AdminState> {
  if (!(await isAdmin())) redirect("/admin");
  const input = parseProduct(formData);
  if ("error" in input) return input;
  try {
    if (id) await updateProduct(id, input);
    else await createProduct(input);
  } catch (err) {
    console.error("[admin] falha ao salvar produto:", err);
    return { error: "Não foi possível salvar. Tente novamente." };
  }
  refresh();
  redirect("/admin/produtos");
}

export async function removeProduct(id: string) {
  if (!(await isAdmin())) redirect("/admin");
  await deleteProduct(id);
  refresh();
  redirect("/admin/produtos");
}

export async function reorderProduct(id: string, direction: "up" | "down") {
  if (!(await isAdmin())) redirect("/admin");
  await moveProduct(id, direction);
  refresh();
  redirect("/admin/produtos");
}
