import "dotenv/config";
import path from "node:path";
import { migrate } from "drizzle-orm/node-postgres/migrator";
import { closeDb, db } from "@/infrastructure/db/client";

async function main() {
  const migrationsFolder = path.resolve(process.cwd(), "drizzle");
  try {
    await migrate(db, { migrationsFolder });
    console.log("Database migrations applied successfully.");
  } finally {
    await closeDb();
  }
}

main().catch((error) => {
  console.error("Failed to apply database migrations:", error);
  process.exit(1);
});
