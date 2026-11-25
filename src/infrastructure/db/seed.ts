import "dotenv/config";
import { closeDb, db } from "@/infrastructure/db/client";
import { seedCoreData } from "@/infrastructure/db/seed-data";

async function main() {
  try {
    const summary = await seedCoreData(db);
    console.log("Solok Selatan core seed completed:", JSON.stringify(summary));
  } finally {
    await closeDb();
  }
}

main().catch((error) => {
  console.error("Failed to seed core database:", error);
  process.exit(1);
});
