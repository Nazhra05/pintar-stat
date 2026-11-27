import "dotenv/config";
import { afterAll, describe, expect, it } from "vitest";
import { closeDb, db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import { seedCoreData } from "@/infrastructure/db/seed-data";

describe("getDevAccount", () => {
  afterAll(async () => {
    await closeDb();
  });

  it("returns the seeded dev user with the OPD name", async () => {
    await seedCoreData(db);
    expect(await getDevAccount()).toEqual({
      id: expect.any(String),
      opdId: expect.any(String),
      fullName: "Rahmi",
      opdName: "Dinas Komunikasi dan Informatika Kabupaten Solok Selatan",
    });
  });
});
