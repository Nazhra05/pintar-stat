import { drizzle, type NodePgDatabase } from "drizzle-orm/node-postgres";
import { Pool } from "pg";
import * as schema from "@/infrastructure/db/schema";

const databaseUrl = process.env.DATABASE_URL;
if (!databaseUrl) {
  throw new Error("DATABASE_URL environment variable is not set.");
}

const globalForDb = globalThis as typeof globalThis & {
  __pintarStatPool?: Pool;
};

export const pool =
  globalForDb.__pintarStatPool ??
  new Pool({
    connectionString: databaseUrl,
  });

if (process.env.NODE_ENV !== "production") {
  globalForDb.__pintarStatPool = pool;
}

export const db: NodePgDatabase<typeof schema> = drizzle(pool, { schema });

export type Database = typeof db;

/** Closes the underlying PostgreSQL connection pool cleanly. */
export async function closeDb(): Promise<void> {
  if (globalForDb.__pintarStatPool) {
    delete globalForDb.__pintarStatPool;
  }
  await pool.end();
}
