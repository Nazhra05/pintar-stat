import "dotenv/config";
import { eq, getTableColumns, sql } from "drizzle-orm";
import { afterAll, describe, expect, it } from "vitest";
import { closeDb, db } from "@/infrastructure/db/client";
import {
  getLearnerProfile,
  listDueSpacedRetrievalItems,
  listModuleProgress,
  listTransferEvidenceLogs,
  listWorkplacePortfolios,
  recordTransferEvidenceLog,
  saveWorkplacePortfolio,
  upsertLearnerProfile,
  upsertModuleProgress,
  upsertSpacedRetrievalItem,
} from "@/infrastructure/db/learning-repository";
import * as schema from "@/infrastructure/db/schema";
import {
  learnerProfiles,
  moduleProgress,
  opds,
  spacedRetrievalItems,
  transferEvidenceLogs,
  users,
  workplacePortfolios,
} from "@/infrastructure/db/schema";

const BANNED_COLUMN_TOKENS = ["streak", "xp", "nik", "citizen_microdata", "microdata"];

function uniqueTag(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

async function createIsolatedOpdAndUser() {
  const tag = uniqueTag();
  const [opd] = await db
    .insert(opds)
    .values({ slug: `test-b06-${tag}`, name: `OPD Test B06 ${tag}` })
    .returning({ id: opds.id, slug: opds.slug });

  const [user] = await db
    .insert(users)
    .values({
      opdId: opd.id,
      fullName: `Learner B06 ${tag}`,
      email: `b06-${tag}@pintar-stat.local`,
    })
    .returning({ id: users.id, email: users.email });

  return { opd, user };
}

async function cleanupIsolatedData(opdId: string, userId: string) {
  await db.delete(workplacePortfolios).where(eq(workplacePortfolios.userId, userId));
  await db.delete(spacedRetrievalItems).where(eq(spacedRetrievalItems.userId, userId));
  await db.delete(moduleProgress).where(eq(moduleProgress.userId, userId));
  await db.delete(learnerProfiles).where(eq(learnerProfiles.userId, userId));
  await db.delete(transferEvidenceLogs).where(eq(transferEvidenceLogs.opdId, opdId));
  await db.delete(users).where(eq(users.id, userId));
  await db.delete(opds).where(eq(opds.id, opdId));
}

describe("learning repository and schema extension (B-06)", () => {
  afterAll(async () => {
    await closeDb();
  });

  it("exposes all 5 new tables and contains zero banned streak, xp, nik, or microdata columns", async () => {
    const tablesResult = await db.execute(
      sql`select table_name from information_schema.tables where table_schema = 'public'`,
    );
    const dbTableNames = tablesResult.rows.map((r) => String(r.table_name));
    expect(dbTableNames).toEqual(
      expect.arrayContaining([
        "learner_profiles",
        "module_progress",
        "spaced_retrieval_items",
        "workplace_portfolios",
        "transfer_evidence_logs",
      ]),
    );

    const columnsResult = await db.execute(
      sql`select table_name, column_name from information_schema.columns where table_schema = 'public'`,
    );
    for (const row of columnsResult.rows) {
      const col = String(row.column_name).toLowerCase();
      for (const banned of BANNED_COLUMN_TOKENS) {
        expect(col, `Found banned token "${banned}" in DB column ${row.table_name}.${col}`).not.toContain(
          banned,
        );
      }
    }

    const schemaTables = [
      schema.opds,
      schema.users,
      schema.courses,
      schema.courseSteps,
      schema.stepCompletions,
      learnerProfiles,
      moduleProgress,
      spacedRetrievalItems,
      workplacePortfolios,
      transferEvidenceLogs,
    ];
    for (const table of schemaTables) {
      const cols = getTableColumns(table);
      for (const [propKey, colDef] of Object.entries(cols)) {
        const namesToCheck = [propKey.toLowerCase(), colDef.name.toLowerCase()];
        for (const name of namesToCheck) {
          for (const banned of BANNED_COLUMN_TOKENS) {
            expect(name, `Found banned token "${banned}" in Drizzle schema field ${name}`).not.toContain(
              banned,
            );
          }
        }
      }
    }
  });

  it("upserts and retrieves learner diagnostic profiles idempotently by userId", async () => {
    const { opd, user } = await createIsolatedOpdAndUser();
    try {
      expect(await getLearnerProfile(db, user.id)).toBeNull();

      await upsertLearnerProfile(db, {
        userId: user.id,
        roleTier: 2,
        runsSurvey: true,
        isPostMutasi: false,
        diagnosticScore: 68,
        pathwayMode: "Survey-Branch",
        flaggedMisconceptions: ["M-02", "M-08"],
      });

      const initial = await getLearnerProfile(db, user.id);
      expect(initial).toMatchObject({
        userId: user.id,
        roleTier: 2,
        runsSurvey: true,
        isPostMutasi: false,
        diagnosticScore: 68,
        pathwayMode: "Survey-Branch",
        flaggedMisconceptions: ["M-02", "M-08"],
      });

      await upsertLearnerProfile(db, {
        userId: user.id,
        roleTier: 3,
        runsSurvey: false,
        isPostMutasi: true,
        diagnosticScore: 86,
        pathwayMode: "Bypass-Target",
        flaggedMisconceptions: ["M-13"],
      });

      const updated = await getLearnerProfile(db, user.id);
      expect(updated).toMatchObject({
        userId: user.id,
        roleTier: 3,
        runsSurvey: false,
        isPostMutasi: true,
        diagnosticScore: 86,
        pathwayMode: "Bypass-Target",
        flaggedMisconceptions: ["M-13"],
      });

      const rows = await db
        .select()
        .from(learnerProfiles)
        .where(eq(learnerProfiles.userId, user.id));
      expect(rows).toHaveLength(1);
    } finally {
      await cleanupIsolatedData(opd.id, user.id);
    }
  });

  it("upserts module progress uniquely on (userId, moduleId, unitId) and lists per user", async () => {
    const { opd, user } = await createIsolatedOpdAndUser();
    try {
      const completedAt = new Date("2026-12-07T01:30:00.000Z");

      await upsertModuleProgress(db, {
        userId: user.id,
        moduleId: "MOD-00",
        unitId: "unit-diag",
        status: "in_progress",
        attempts: 1,
        completedAt: null,
      });

      await upsertModuleProgress(db, {
        userId: user.id,
        moduleId: "MOD-02",
        unitId: "unit-gate-1",
        status: "completed",
        attempts: 1,
        completedAt,
      });

      await upsertModuleProgress(db, {
        userId: user.id,
        moduleId: "MOD-00",
        unitId: "unit-diag",
        status: "completed",
        attempts: 2,
        completedAt,
      });

      const items = await listModuleProgress(db, user.id);
      expect(items).toHaveLength(2);

      const mod0 = items.find((i) => i.moduleId === "MOD-00" && i.unitId === "unit-diag");
      expect(mod0).toMatchObject({
        userId: user.id,
        moduleId: "MOD-00",
        unitId: "unit-diag",
        status: "completed",
        attempts: 2,
      });
      expect(mod0?.completedAt?.toISOString()).toBe(completedAt.toISOString());
    } finally {
      await cleanupIsolatedData(opd.id, user.id);
    }
  });

  it("upserts spaced retrieval items across H0/H7/H21/H60 waves and filters due items by asOf", async () => {
    const { opd, user } = await createIsolatedOpdAndUser();
    try {
      const remediatedAt = new Date("2026-12-06T09:00:00.000Z");

      await upsertSpacedRetrievalItem(db, {
        userId: user.id,
        itemId: "H0-01",
        wave: "H0",
        dueAt: new Date("2026-12-01T00:00:00.000Z"),
        lastResult: "missed",
        remediatedAt: null,
        requeueCount: 1,
      });

      await upsertSpacedRetrievalItem(db, {
        userId: user.id,
        itemId: "H7-01",
        wave: "H7",
        dueAt: new Date("2026-12-07T00:00:00.000Z"),
        lastResult: "correct",
        remediatedAt,
        requeueCount: 0,
      });

      await upsertSpacedRetrievalItem(db, {
        userId: user.id,
        itemId: "H21-01",
        wave: "H21",
        dueAt: new Date("2026-12-28T00:00:00.000Z"),
        lastResult: null,
        remediatedAt: null,
        requeueCount: 0,
      });

      await upsertSpacedRetrievalItem(db, {
        userId: user.id,
        itemId: "H0-01",
        wave: "H0",
        dueAt: new Date("2026-12-06T08:00:00.000Z"),
        lastResult: "correct",
        remediatedAt,
        requeueCount: 1,
      });

      const due = await listDueSpacedRetrievalItems(
        db,
        user.id,
        new Date("2026-12-07T12:00:00.000Z"),
      );
      expect(due.map((d) => d.itemId).sort()).toEqual(["H0-01", "H7-01"]);

      const h0 = due.find((d) => d.itemId === "H0-01");
      expect(h0).toMatchObject({
        wave: "H0",
        lastResult: "correct",
        requeueCount: 1,
      });
      expect(h0?.remediatedAt?.toISOString()).toBe(remediatedAt.toISOString());
    } finally {
      await cleanupIsolatedData(opd.id, user.id);
    }
  });

  it("saves and lists Tier 3B workplace portfolio metadata without citizen microdata", async () => {
    const { opd, user } = await createIsolatedOpdAndUser();
    try {
      await saveWorkplacePortfolio(db, {
        userId: user.id,
        roleTier: 3,
        opdAnonymizedUnit: "Bidang Statistik Sektoral",
        artifactChecklistScores: [4, 3, 4, 3, 4],
        privacyFailGatePassed: true,
        coachingClinicVerdict: "Memenuhi Syarat 20 JP",
        jpCreditEligible: true,
      });

      await saveWorkplacePortfolio(db, {
        userId: user.id,
        roleTier: 2,
        opdAnonymizedUnit: "Subbagian Program",
        artifactChecklistScores: [3, 3, 3, 1, 3],
        privacyFailGatePassed: false,
        coachingClinicVerdict: "Perlu Perbaikan Kontrol Privasi",
        jpCreditEligible: false,
      });

      const portfolios = await listWorkplacePortfolios(db, user.id);
      expect(portfolios).toHaveLength(2);
      expect(portfolios).toEqual(
        expect.arrayContaining([
          expect.objectContaining({
            userId: user.id,
            roleTier: 3,
            opdAnonymizedUnit: "Bidang Statistik Sektoral",
            artifactChecklistScores: [4, 3, 4, 3, 4],
            privacyFailGatePassed: true,
            coachingClinicVerdict: "Memenuhi Syarat 20 JP",
            jpCreditEligible: true,
          }),
          expect.objectContaining({
            userId: user.id,
            roleTier: 2,
            privacyFailGatePassed: false,
            jpCreditEligible: false,
          }),
        ]),
      );
    } finally {
      await cleanupIsolatedData(opd.id, user.id);
    }
  });

  it("records and lists Tier 4 non-ranked OPD transfer evidence logs", async () => {
    const { opd, user } = await createIsolatedOpdAndUser();
    try {
      const annualReviewDate = new Date("2026-11-20T00:00:00.000Z");

      await recordTransferEvidenceLog(db, {
        opdId: opd.id,
        measurementWindow: "60-180d",
        firstPassWalidataRate: 85,
        log44Complete: true,
        arcPublished: true,
        romanticStatus: "approved",
        annualReviewMinutesDate: annualReviewDate,
        mutasiHandoverExecuted: true,
        sourceType: "Walidata_System_Record",
      });

      const logs = await listTransferEvidenceLogs(db, opd.id);
      expect(logs).toHaveLength(1);
      expect(logs[0]).toMatchObject({
        opdId: opd.id,
        measurementWindow: "60-180d",
        firstPassWalidataRate: 85,
        log44Complete: true,
        arcPublished: true,
        romanticStatus: "approved",
        mutasiHandoverExecuted: true,
        sourceType: "Walidata_System_Record",
      });
      expect(logs[0].annualReviewMinutesDate?.toISOString()).toBe(annualReviewDate.toISOString());
    } finally {
      await cleanupIsolatedData(opd.id, user.id);
    }
  });
});
