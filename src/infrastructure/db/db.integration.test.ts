import "dotenv/config";
import { eq, sql } from "drizzle-orm";
import { afterAll, describe, expect, it } from "vitest";
import { closeDb, db } from "@/infrastructure/db/client";
import { seedCoreData } from "@/infrastructure/db/seed-data";
import { opds, users } from "@/infrastructure/db/schema";

describe("account data foundation", () => {
  afterAll(async () => {
    await closeDb();
  });

  it("has exactly the tables opds and users in the public schema", async () => {
    const result = await db.execute(
      sql`select table_name from information_schema.tables where table_schema = 'public' order by table_name`,
    );
    expect(result.rows.map((row) => row.table_name)).toEqual(["opds", "users"]);
  });

  it("seeds idempotently: one OPD, one user Pandu linked to it", async () => {
    await seedCoreData(db);
    await seedCoreData(db);

    const opdRows = await db.select().from(opds);
    const userRows = await db.select().from(users);
    expect(opdRows).toHaveLength(1);
    expect(userRows).toHaveLength(1);
    expect(userRows[0].fullName).toBe("Pandu");
    expect(userRows[0].opdId).toBe(opdRows[0].id);
    expect(opdRows[0].slug).toBe("diskominfo-solsel");
  });

  it("rejects a user whose opd_id does not exist", async () => {
    const email = "orphan@pintar-stat.local";
    try {
      await expect(
        db.insert(users).values({
          opdId: "00000000-0000-0000-0000-000000000000",
          fullName: "Orphan",
          email,
        }),
      ).rejects.toThrow();
    } finally {
      await db.delete(users).where(eq(users.email, email));
    }
  });
});
