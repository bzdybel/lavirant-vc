import path from "path";
import { drizzle } from "drizzle-orm/node-postgres";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import type { PgDatabase, PgQueryResultHKT } from "drizzle-orm/pg-core";
import pg from "pg";
import * as schema from "./schema";

/** Wspólny typ dla node-postgres (produkcja) i PGlite (testy). */
export type Database = PgDatabase<PgQueryResultHKT, typeof schema>;

// W dev: server/db/migrations; w bundlu: dist/migrations (kopiowane przez `npm run build`).
export const MIGRATIONS_FOLDER = path.resolve(import.meta.dirname, "migrations");

export async function connectDatabase(url: string) {
  const pool = new pg.Pool({ connectionString: url });
  const db = drizzle(pool, { schema });
  await migrate(db, { migrationsFolder: MIGRATIONS_FOLDER });
  return { db: db as Database, close: () => pool.end() };
}
