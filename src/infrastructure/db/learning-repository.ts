import { and, asc, eq, lte } from "drizzle-orm";
import type { Database } from "@/infrastructure/db/client";
import {
  learnerProfiles,
  moduleProgress,
  spacedRetrievalItems,
  transferEvidenceLogs,
  workplacePortfolios,
} from "@/infrastructure/db/schema";

export type LearnerProfileRecord = typeof learnerProfiles.$inferSelect;
export type ModuleProgressRecord = typeof moduleProgress.$inferSelect;
export type SpacedRetrievalItemRecord = typeof spacedRetrievalItems.$inferSelect;
export type WorkplacePortfolioRecord = typeof workplacePortfolios.$inferSelect;
export type TransferEvidenceLogRecord = typeof transferEvidenceLogs.$inferSelect;

export interface UpsertLearnerProfileInput {
  userId: string;
  roleTier: number;
  runsSurvey: boolean;
  isPostMutasi: boolean;
  diagnosticScore: number;
  pathwayMode: string;
  flaggedMisconceptions: string[];
}

export interface UpsertModuleProgressInput {
  userId: string;
  moduleId: string;
  unitId: string;
  status: string;
  attempts: number;
  completedAt: Date | null;
}

export interface UpsertSpacedRetrievalItemInput {
  userId: string;
  itemId: string;
  wave: string;
  dueAt: Date;
  lastResult: string | null;
  remediatedAt: Date | null;
  requeueCount: number;
}

export interface SaveWorkplacePortfolioInput {
  userId: string;
  roleTier: number;
  opdAnonymizedUnit: string;
  artifactChecklistScores: number[];
  privacyFailGatePassed: boolean;
  coachingClinicVerdict: string;
  jpCreditEligible: boolean;
}

export interface RecordTransferEvidenceLogInput {
  opdId: string;
  measurementWindow: string;
  firstPassWalidataRate: number;
  log44Complete: boolean;
  arcPublished: boolean;
  romanticStatus: string;
  annualReviewMinutesDate: Date | null;
  mutasiHandoverExecuted: boolean;
  sourceType: string;
}

/** Retrieves the diagnostic learner profile for a user, or null if not initialized. */
export async function getLearnerProfile(
  db: Database,
  userId: string,
): Promise<LearnerProfileRecord | null> {
  const [row] = await db
    .select()
    .from(learnerProfiles)
    .where(eq(learnerProfiles.userId, userId))
    .limit(1);
  return row ?? null;
}

/** Idempotently creates or updates a learner diagnostic profile keyed by userId. */
export async function upsertLearnerProfile(
  db: Database,
  input: UpsertLearnerProfileInput,
): Promise<LearnerProfileRecord> {
  const [row] = await db
    .insert(learnerProfiles)
    .values({
      userId: input.userId,
      roleTier: input.roleTier,
      runsSurvey: input.runsSurvey,
      isPostMutasi: input.isPostMutasi,
      diagnosticScore: input.diagnosticScore,
      pathwayMode: input.pathwayMode,
      flaggedMisconceptions: input.flaggedMisconceptions,
    })
    .onConflictDoUpdate({
      target: learnerProfiles.userId,
      set: {
        roleTier: input.roleTier,
        runsSurvey: input.runsSurvey,
        isPostMutasi: input.isPostMutasi,
        diagnosticScore: input.diagnosticScore,
        pathwayMode: input.pathwayMode,
        flaggedMisconceptions: input.flaggedMisconceptions,
        updatedAt: new Date(),
      },
    })
    .returning();
  return row;
}

/** Idempotently upserts progress for a (userId, moduleId, unitId) learning unit. */
export async function upsertModuleProgress(
  db: Database,
  input: UpsertModuleProgressInput,
): Promise<ModuleProgressRecord> {
  const [row] = await db
    .insert(moduleProgress)
    .values({
      userId: input.userId,
      moduleId: input.moduleId,
      unitId: input.unitId,
      status: input.status,
      attempts: input.attempts,
      completedAt: input.completedAt,
    })
    .onConflictDoUpdate({
      target: [moduleProgress.userId, moduleProgress.moduleId, moduleProgress.unitId],
      set: {
        status: input.status,
        attempts: input.attempts,
        completedAt: input.completedAt,
        updatedAt: new Date(),
      },
    })
    .returning();
  return row;
}

/** Lists all module progress records belonging to a user. */
export async function listModuleProgress(
  db: Database,
  userId: string,
): Promise<ModuleProgressRecord[]> {
  return db
    .select()
    .from(moduleProgress)
    .where(eq(moduleProgress.userId, userId))
    .orderBy(asc(moduleProgress.moduleId), asc(moduleProgress.unitId));
}

/** Idempotently upserts a spaced retrieval schedule/remediation record by (userId, itemId). */
export async function upsertSpacedRetrievalItem(
  db: Database,
  input: UpsertSpacedRetrievalItemInput,
): Promise<SpacedRetrievalItemRecord> {
  const [row] = await db
    .insert(spacedRetrievalItems)
    .values({
      userId: input.userId,
      itemId: input.itemId,
      wave: input.wave,
      dueAt: input.dueAt,
      lastResult: input.lastResult,
      remediatedAt: input.remediatedAt,
      requeueCount: input.requeueCount,
    })
    .onConflictDoUpdate({
      target: [spacedRetrievalItems.userId, spacedRetrievalItems.itemId],
      set: {
        wave: input.wave,
        dueAt: input.dueAt,
        lastResult: input.lastResult,
        remediatedAt: input.remediatedAt,
        requeueCount: input.requeueCount,
        updatedAt: new Date(),
      },
    })
    .returning();
  return row;
}

/** Lists spaced retrieval items due on or before `asOf` for a user. */
export async function listDueSpacedRetrievalItems(
  db: Database,
  userId: string,
  asOf: Date = new Date(),
): Promise<SpacedRetrievalItemRecord[]> {
  return db
    .select()
    .from(spacedRetrievalItems)
    .where(
      and(
        eq(spacedRetrievalItems.userId, userId),
        lte(spacedRetrievalItems.dueAt, asOf),
      ),
    )
    .orderBy(asc(spacedRetrievalItems.dueAt), asc(spacedRetrievalItems.itemId));
}

/** Saves a Tier 3B anonymized workplace portfolio evaluation record (zero citizen microdata). */
export async function saveWorkplacePortfolio(
  db: Database,
  input: SaveWorkplacePortfolioInput,
): Promise<WorkplacePortfolioRecord> {
  const [row] = await db
    .insert(workplacePortfolios)
    .values({
      userId: input.userId,
      roleTier: input.roleTier,
      opdAnonymizedUnit: input.opdAnonymizedUnit,
      artifactChecklistScores: input.artifactChecklistScores,
      privacyFailGatePassed: input.privacyFailGatePassed,
      coachingClinicVerdict: input.coachingClinicVerdict,
      jpCreditEligible: input.jpCreditEligible,
    })
    .returning();
  return row;
}

/** Lists Tier 3B workplace portfolio records for a user. */
export async function listWorkplacePortfolios(
  db: Database,
  userId: string,
): Promise<WorkplacePortfolioRecord[]> {
  return db
    .select()
    .from(workplacePortfolios)
    .where(eq(workplacePortfolios.userId, userId))
    .orderBy(asc(workplacePortfolios.createdAt));
}

/** Records a Tier 4 non-ranked OPD transfer evidence log entry. */
export async function recordTransferEvidenceLog(
  db: Database,
  input: RecordTransferEvidenceLogInput,
): Promise<TransferEvidenceLogRecord> {
  const [row] = await db
    .insert(transferEvidenceLogs)
    .values({
      opdId: input.opdId,
      measurementWindow: input.measurementWindow,
      firstPassWalidataRate: input.firstPassWalidataRate,
      log44Complete: input.log44Complete,
      arcPublished: input.arcPublished,
      romanticStatus: input.romanticStatus,
      annualReviewMinutesDate: input.annualReviewMinutesDate,
      mutasiHandoverExecuted: input.mutasiHandoverExecuted,
      sourceType: input.sourceType,
    })
    .returning();
  return row;
}

/** Lists Tier 4 transfer evidence logs for an OPD. */
export async function listTransferEvidenceLogs(
  db: Database,
  opdId: string,
): Promise<TransferEvidenceLogRecord[]> {
  return db
    .select()
    .from(transferEvidenceLogs)
    .where(eq(transferEvidenceLogs.opdId, opdId))
    .orderBy(asc(transferEvidenceLogs.createdAt));
}
