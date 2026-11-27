import "dotenv/config";
import { closeDb, db } from "@/infrastructure/db/client";
import { seedCoreData } from "@/infrastructure/db/seed-data";

async function main() {
  try {
    const summary = await seedCoreData(db);
    console.log("Seed completed (1 OPD, 1 dev user):", JSON.stringify(summary));
  } finally {
    await closeDb();
  }
}

main().catch((error) => {
  console.error("Failed to seed core database:", error);
  process.exit(1);
});
