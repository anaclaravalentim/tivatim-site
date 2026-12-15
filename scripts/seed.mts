// Cria a tabela e carrega os produtos de exemplo: npm run db:seed
import { readFileSync } from "node:fs";
import pg from "pg";
import { products } from "../src/data/products.ts";

const url = process.env.DATABASE_URL;
if (!url) throw new Error("Defina DATABASE_URL (veja .env.example).");

const client = new pg.Client({ connectionString: url });
await client.connect();
await client.query(readFileSync("db/schema.sql", "utf8"));

for (const [i, p] of products.entries()) {
  await client.query(
    `INSERT INTO products (id, title, category, badge, image, gallery, tags, description, specs, position)
     VALUES ($1,$2,$3,$4,$5,$6,$7,$8,$9,$10)
     ON CONFLICT (id) DO UPDATE SET title=$2, category=$3, badge=$4, image=$5, gallery=$6,
       tags=$7, description=$8, specs=$9, position=$10, updated_at=now()`,
    [p.id, p.title, p.category, p.badge ?? null, p.image, p.gallery, p.tags,
     p.description, JSON.stringify(p.specs), i]
  );
}
console.log(`${products.length} produtos carregados.`);
await client.end();
