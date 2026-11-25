import "dotenv/config";
import { afterAll, describe, expect, it } from "vitest";
import { eq, inArray, like, sql } from "drizzle-orm";
import { closeDb, db } from "@/infrastructure/db/client";
import {
  activityDays,
  concepts,
  credentials,
  opds,
  progress,
  users,
} from "@/infrastructure/db/schema";
import { seedCoreData } from "@/infrastructure/db/seed-data";

const EXPECTED_TABLES = [
  "opds",
  "users",
  "concepts",
  "progress",
  "activity_days",
  "credentials",
] as const;

const EXPECTED_SOLSEL_OPD_SLUGS = [
  "bps-solsel",
  "diskominfo-solsel",
  "bappeda-solsel",
  "dinkes-solsel",
  "disdik-solsel",
  "disparbud-solsel",
] as const;

async function getPgErrorCode(promise: Promise<unknown>): Promise<string | undefined> {
  try {
    await promise;
    return undefined;
  } catch (error) {
    if (error && typeof error === "object") {
      if ("code" in error && typeof error.code === "string") {
        return error.code;
      }
      if (
        "cause" in error &&
        error.cause &&
        typeof error.cause === "object" &&
        "code" in error.cause &&
        typeof error.cause.code === "string"
      ) {
        return error.cause.code;
      }
    }
    throw error;
  }
}

async function getTableCounts() {
  const [opdCount] = await db.select({ count: sql<number>`count(*)::int` }).from(opds);
  const [userCount] = await db.select({ count: sql<number>`count(*)::int` }).from(users);
  const [conceptCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(concepts);
  const [progressCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(progress);
  const [activityCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(activityDays);
  const [credentialCount] = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(credentials);

  return {
    opds: opdCount.count,
    users: userCount.count,
    concepts: conceptCount.count,
    progress: progressCount.count,
    activityDays: activityCount.count,
    credentials: credentialCount.count,
  };
}

describe("PostgreSQL Drizzle integration", () => {
  afterAll(async () => {
    await closeDb();
  }, 20_000);

  it(
    "connects to PostgreSQL and has all 6 core domain tables migrated",
    async () => {
    const result = await db.execute<{ table_name: string }>(sql`
      SELECT table_name
      FROM information_schema.tables
      WHERE table_schema = 'public'
      ORDER BY table_name
    `);

    const existingTables = new Set(result.rows.map((row) => row.table_name));
    for (const table of EXPECTED_TABLES) {
      expect(existingTables.has(table)).toBe(true);
    }
  }, 20_000);

  it(
    "seeds Kabupaten Solok Selatan data idempotently across two consecutive runs",
    async () => {
    await seedCoreData(db);
    const countsAfterFirst = await getTableCounts();

    await seedCoreData(db);
    const countsAfterSecond = await getTableCounts();

    expect(countsAfterSecond).toEqual(countsAfterFirst);
    expect(countsAfterSecond.opds).toBeGreaterThanOrEqual(6);
    expect(countsAfterSecond.concepts).toBeGreaterThanOrEqual(7);
    expect(countsAfterSecond.users).toBeGreaterThanOrEqual(4);
    expect(countsAfterSecond.credentials).toBeGreaterThanOrEqual(1);

    const seededOpds = await db
      .select({ slug: opds.slug })
      .from(opds)
      .where(inArray(opds.slug, [...EXPECTED_SOLSEL_OPD_SLUGS]));
    expect(seededOpds).toHaveLength(6);

    const seededConcepts = await db
      .select({
        slug: concepts.slug,
        domainId: concepts.domainId,
        archetype: concepts.archetype,
      })
      .from(concepts);
    const coveredDomains = new Set(seededConcepts.map((c) => c.domainId));
    expect(coveredDomains).toEqual(
      new Set([
        "sdi",
        "kualitas-data",
        "proses-bisnis",
        "kelembagaan",
        "statistik-nasional",
      ]),
    );
    expect(seededConcepts).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ slug: "metadata-statistik", archetype: "reveal" }),
        expect.objectContaining({
          slug: "dokumentasi-proses-data",
          archetype: "diagnose",
        }),
      ]),
    );

    const demoUsers = await db
      .select({
        email: users.email,
        role: users.role,
        lastActiveAt: users.lastActiveAt,
      })
      .from(users)
      .where(like(users.email, "%@solsel.local"));
    expect(demoUsers).toHaveLength(4);
    expect(demoUsers.filter((u) => u.role === "coach")).toHaveLength(1);
    expect(demoUsers.filter((u) => u.role === "participant")).toHaveLength(3);

    const sevenDaysAgo = new Date(Date.now() - 7 * 24 * 60 * 60 * 1000);
    const passiveUsers = demoUsers.filter(
      (u) => u.lastActiveAt !== null && u.lastActiveAt < sevenDaysAgo,
    );
    expect(passiveUsers.length).toBeGreaterThanOrEqual(1);

    const [credential] = await db
      .select({ code: credentials.code })
      .from(credentials)
      .where(eq(credentials.code, "sdi-metadata-practitioner"));
    expect(credential).toBeDefined();
  }, 20_000);

  it(
    "enforces unique constraints on slugs, emails, progress, activity_days, and credentials",
    async () => {
    const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    const opdSlug = `test-a03-opd-${suffix}`;
    const userEmail = `test-a03-user-${suffix}@solsel.local`;
    const conceptSlug = `test-a03-concept-${suffix}`;

    let opdId: string | undefined;
    let userId: string | undefined;
    let conceptId: string | undefined;

    try {
      const [createdOpd] = await db
        .insert(opds)
        .values({
          slug: opdSlug,
          name: "OPD Uji Unik",
          shortName: "OPD-UJI",
        })
        .returning({ id: opds.id });
      opdId = createdOpd.id;

      const dupOpdCode = await getPgErrorCode(
        db.insert(opds).values({
          slug: opdSlug,
          name: "OPD Duplikat",
          shortName: "OPD-DUP",
        }),
      );
      expect(dupOpdCode).toBe("23505");

      const [createdUser] = await db
        .insert(users)
        .values({
          opdId,
          fullName: "ASN Uji Unik",
          email: userEmail,
          role: "participant",
        })
        .returning({ id: users.id });
      userId = createdUser.id;

      const dupEmailCode = await getPgErrorCode(
        db.insert(users).values({
          opdId,
          fullName: "ASN Duplikat",
          email: userEmail,
          role: "participant",
        }),
      );
      expect(dupEmailCode).toBe("23505");

      const [createdConcept] = await db
        .insert(concepts)
        .values({
          slug: conceptSlug,
          domainId: "sdi",
          title: "Konsep Uji Unik",
          summary: "Ringkasan uji constraint unik.",
          archetype: "reveal",
          orderIndex: 99,
        })
        .returning({ id: concepts.id });
      conceptId = createdConcept.id;

      await db.insert(progress).values({
        userId,
        conceptId,
        status: "in_progress",
        bestScore: 80,
        attemptCount: 1,
      });

      const dupProgressCode = await getPgErrorCode(
        db.insert(progress).values({
          userId,
          conceptId,
          status: "completed",
          bestScore: 95,
          attemptCount: 2,
        }),
      );
      expect(dupProgressCode).toBe("23505");

      await db.insert(activityDays).values({
        userId,
        activityDate: "2026-11-25",
        completedConcepts: 1,
        minutesSpent: 4,
      });

      const dupActivityCode = await getPgErrorCode(
        db.insert(activityDays).values({
          userId,
          activityDate: "2026-11-25",
          completedConcepts: 2,
          minutesSpent: 8,
        }),
      );
      expect(dupActivityCode).toBe("23505");

      await db.insert(credentials).values({
        userId,
        code: `test-a03-cred-${suffix}`,
        title: "Kredensial Uji",
        skillDescription: "Deskripsi skill uji.",
        domainId: "sdi",
      });

      const dupCredCode = await getPgErrorCode(
        db.insert(credentials).values({
          userId,
          code: `test-a03-cred-${suffix}`,
          title: "Kredensial Uji Duplikat",
          skillDescription: "Deskripsi duplikat.",
          domainId: "sdi",
        }),
      );
      expect(dupCredCode).toBe("23505");
    } finally {
      if (userId) {
        await db.delete(users).where(eq(users.id, userId));
      }
      if (conceptId) {
        await db.delete(concepts).where(eq(concepts.id, conceptId));
      }
      if (opdId) {
        await db.delete(opds).where(eq(opds.id, opdId));
      }
    }
  }, 20_000);

  it(
    "sets user opd_id to null on OPD delete and cascades child rows on user delete",
    async () => {
    const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    let opdId: string | undefined;
    let userId: string | undefined;
    let conceptId: string | undefined;

    try {
      const [createdOpd] = await db
        .insert(opds)
        .values({
          slug: `test-a03-cascade-opd-${suffix}`,
          name: "OPD Uji Cascade",
          shortName: "OPD-CAS",
        })
        .returning({ id: opds.id });
      opdId = createdOpd.id;

      const [createdUser] = await db
        .insert(users)
        .values({
          opdId,
          fullName: "ASN Uji Cascade",
          email: `test-a03-cascade-${suffix}@solsel.local`,
          role: "participant",
        })
        .returning({ id: users.id });
      userId = createdUser.id;

      const [createdConcept] = await db
        .insert(concepts)
        .values({
          slug: `test-a03-cascade-concept-${suffix}`,
          domainId: "kualitas-data",
          title: "Konsep Uji Cascade",
          summary: "Ringkasan uji cascade.",
          archetype: "diagnose",
          orderIndex: 100,
        })
        .returning({ id: concepts.id });
      conceptId = createdConcept.id;

      await db.insert(progress).values({
        userId,
        conceptId,
        status: "completed",
        bestScore: 100,
        attemptCount: 1,
        completedAt: new Date(),
      });
      await db.insert(activityDays).values({
        userId,
        activityDate: "2026-11-24",
        completedConcepts: 1,
        minutesSpent: 5,
      });
      await db.insert(credentials).values({
        userId,
        code: `test-a03-cascade-cred-${suffix}`,
        title: "Kredensial Cascade",
        skillDescription: "Deskripsi uji cascade.",
        domainId: "kualitas-data",
      });

      await db.delete(opds).where(eq(opds.id, opdId));
      opdId = undefined;

      const [userAfterOpdDelete] = await db
        .select({ opdId: users.opdId })
        .from(users)
        .where(eq(users.id, userId));
      expect(userAfterOpdDelete?.opdId).toBeNull();

      await db.delete(users).where(eq(users.id, userId));
      const deletedUserId = userId;
      userId = undefined;

      const remainingProgress = await db
        .select({ id: progress.id })
        .from(progress)
        .where(eq(progress.userId, deletedUserId));
      const remainingActivity = await db
        .select({ id: activityDays.id })
        .from(activityDays)
        .where(eq(activityDays.userId, deletedUserId));
      const remainingCredentials = await db
        .select({ id: credentials.id })
        .from(credentials)
        .where(eq(credentials.userId, deletedUserId));

      expect(remainingProgress).toHaveLength(0);
      expect(remainingActivity).toHaveLength(0);
      expect(remainingCredentials).toHaveLength(0);
    } finally {
      if (userId) {
        await db.delete(users).where(eq(users.id, userId));
      }
      if (conceptId) {
        await db.delete(concepts).where(eq(concepts.id, conceptId));
      }
      if (opdId) {
        await db.delete(opds).where(eq(opds.id, opdId));
      }
    }
  }, 20_000);
});
