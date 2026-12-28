import { join } from "node:path";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { db } from "@/db";

/** Applies the SQL files in /drizzle, so a brand-new database needs no setup command. */
export async function prepareDatabase(): Promise<void> {
  await migrate(db, { migrationsFolder: join(process.cwd(), "drizzle") });
}
