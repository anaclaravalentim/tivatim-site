import { Pool } from "pg";

const globalForPg = globalThis as unknown as { pgPool?: Pool };

export function getPool(): Pool | null {
  if (!process.env.DATABASE_URL) return null;
  globalForPg.pgPool ??= new Pool({
    connectionString: process.env.DATABASE_URL,
    max: 5,
  });
  return globalForPg.pgPool;
}
