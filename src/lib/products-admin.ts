import { getPool } from "@/lib/db";
import { products as exampleProducts } from "@/data/products";
import type { CategorySlug, Product } from "@/types";

export interface ProductInput {
  title: string;
  category: CategorySlug;
  badge: Product["badge"] | null;
  image: string;
  gallery: string[];
  tags: string[];
  description: string;
  specs: Product["specs"];
  active: boolean;
  position: number;
}

export interface AdminProduct extends Product {
  active: boolean;
  position: number;
}

function pool() {
  const p = getPool();
  if (!p) throw new Error("DATABASE_URL não configurada.");
  return p;
}

export async function ensureSchema() {
  const { rows: found } = await pool().query("SELECT to_regclass('public.products') AS t");
  const isNew = !found[0].t;
  await pool().query(`
    CREATE TABLE IF NOT EXISTS products (
      id TEXT PRIMARY KEY,
      title TEXT NOT NULL,
      category TEXT NOT NULL CHECK (category IN ('informatica','audio-video','telefonia')),
      badge TEXT CHECK (badge IN ('destaque','pronta-entrega','novo')),
      image TEXT NOT NULL,
      gallery TEXT[] NOT NULL DEFAULT '{}',
      tags TEXT[] NOT NULL DEFAULT '{}',
      description TEXT NOT NULL DEFAULT '',
      specs JSONB NOT NULL DEFAULT '[]',
      active BOOLEAN NOT NULL DEFAULT TRUE,
      position INTEGER NOT NULL DEFAULT 0,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
      updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )`);

  // Banco novo: carrega os produtos de exemplo uma única vez.
  if (isNew) {
    for (const [i, p] of exampleProducts.entries()) {
      await pool().query(
        `INSERT INTO products (id, title, category, badge, image, gallery, tags, description, specs, position)
         VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10) ON CONFLICT (id) DO NOTHING`,
        [p.id, p.title, p.category, p.badge ?? null, p.image, p.gallery, p.tags,
         p.description, JSON.stringify(p.specs), i]
      );
    }
  }
}

export async function listAllProducts(): Promise<AdminProduct[]> {
  await ensureSchema();
  const { rows } = await pool().query(
    `SELECT id, title, category, badge, image, gallery, tags, description, specs, active, position
       FROM products ORDER BY position, created_at`
  );
  return rows.map((r) => ({ ...r, badge: r.badge ?? undefined }));
}

export async function getAdminProduct(id: string): Promise<AdminProduct | null> {
  await ensureSchema();
  const { rows } = await pool().query(
    `SELECT id, title, category, badge, image, gallery, tags, description, specs, active, position
       FROM products WHERE id = $1`,
    [id]
  );
  return rows[0] ? { ...rows[0], badge: rows[0].badge ?? undefined } : null;
}

function slugify(s: string) {
  return (
    s
      .normalize("NFD")
      .replace(/[̀-ͯ]/g, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "produto"
  );
}

export async function createProduct(input: ProductInput): Promise<string> {
  await ensureSchema();
  const base = slugify(input.title);
  let id = base;
  for (let n = 2; ; n++) {
    const { rowCount } = await pool().query("SELECT 1 FROM products WHERE id = $1", [id]);
    if (!rowCount) break;
    id = `${base}-${n}`;
  }
  await pool().query(
    `INSERT INTO products (id, title, category, badge, image, gallery, tags, description, specs, active, position)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10,$11)`,
    [id, input.title, input.category, input.badge, input.image, input.gallery, input.tags,
     input.description, JSON.stringify(input.specs), input.active, input.position]
  );
  return id;
}

export async function updateProduct(id: string, input: ProductInput) {
  await ensureSchema();
  await pool().query(
    `UPDATE products SET title=$2, category=$3, badge=$4, image=$5, gallery=$6, tags=$7,
       description=$8, specs=$9, active=$10, position=$11, updated_at=now() WHERE id=$1`,
    [id, input.title, input.category, input.badge, input.image, input.gallery, input.tags,
     input.description, JSON.stringify(input.specs), input.active, input.position]
  );
}

export async function deleteProduct(id: string) {
  await ensureSchema();
  await pool().query("DELETE FROM products WHERE id = $1", [id]);
}

export async function nextPosition() {
  await ensureSchema();
  const { rows } = await pool().query("SELECT COALESCE(MAX(position), -1) + 1 AS n FROM products");
  return Number(rows[0].n);
}

/** Move um produto uma casa para cima ou para baixo e renumera as posições (0, 1, 2…). */
export async function moveProduct(id: string, direction: "up" | "down") {
  await ensureSchema();
  const { rows } = await pool().query("SELECT id FROM products ORDER BY position, created_at, id");
  const ids: string[] = rows.map((r: { id: string }) => r.id);
  const i = ids.indexOf(id);
  const j = direction === "up" ? i - 1 : i + 1;
  if (i === -1 || j < 0 || j >= ids.length) return;
  [ids[i], ids[j]] = [ids[j], ids[i]];
  await pool().query(
    `UPDATE products p SET position = o.n - 1, updated_at = now()
       FROM unnest($1::text[]) WITH ORDINALITY AS o(id, n) WHERE p.id = o.id`,
    [ids]
  );
}
