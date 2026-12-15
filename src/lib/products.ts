import { getPool } from "@/lib/db";
import { ensureSchema } from "@/lib/products-admin";
import { products as staticProducts } from "@/data/products";
import type { Product } from "@/types";

interface ProductRow {
  id: string;
  title: string;
  category: Product["category"];
  badge: Product["badge"] | null;
  image: string;
  gallery: string[];
  tags: string[];
  description: string;
  specs: Product["specs"];
}

function fromRow(row: ProductRow): Product {
  return { ...row, badge: row.badge ?? undefined };
}

/**
 * Lê os produtos do Postgres (DATABASE_URL). Sem a variável configurada,
 * usa os produtos de exemplo em src/data/products.ts.
 */
export async function getProducts(): Promise<Product[]> {
  try {
    return await readProducts();
  } catch (err) {
    console.error("[produtos] falha ao ler o banco; usando produtos de exemplo:", err);
    return staticProducts;
  }
}

async function readProducts(): Promise<Product[]> {
  const pool = getPool();
  if (!pool) return staticProducts;
  await ensureSchema();
  const { rows } = await pool.query<ProductRow>(
    `SELECT id, title, category, badge, image, gallery, tags, description, specs
       FROM products WHERE active ORDER BY position, created_at`
  );
  return rows.map(fromRow);
}

export async function getProduct(id: string): Promise<Product | null> {
  try {
    return await readProduct(id);
  } catch (err) {
    console.error("[produtos] falha ao ler o banco; usando produtos de exemplo:", err);
    return staticProducts.find((p) => p.id === id) ?? null;
  }
}

async function readProduct(id: string): Promise<Product | null> {
  const pool = getPool();
  if (!pool) return staticProducts.find((p) => p.id === id) ?? null;
  await ensureSchema();
  const { rows } = await pool.query<ProductRow>(
    `SELECT id, title, category, badge, image, gallery, tags, description, specs
       FROM products WHERE active AND id = $1`,
    [id]
  );
  return rows[0] ? fromRow(rows[0]) : null;
}
