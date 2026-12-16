import { Pool } from "pg";

const globalForPg = globalThis as unknown as { pgPool?: Pool };

export function getPool(): Pool | null {
  if (!process.env.DATABASE_URL) return null;
  globalForPg.pgPool ??= new Pool({
    connectionString: process.env.DATABASE_URL,
    // o banco local de teste (PGlite) aceita uma conexão por vez
    max: /localhost|127\.0\.0\.1/.test(process.env.DATABASE_URL) ? 1 : 5,
  });
  return globalForPg.pgPool;
}
