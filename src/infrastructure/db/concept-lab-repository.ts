import { and, asc, eq, gte, lte, sql } from "drizzle-orm";
import type {
  ConceptLabProgressEntry,
  ConceptLabProgressRepository,
  ParticipantLabSnapshot,
  ValidatedLabCompletion,
} from "@/application/concept-lab/record-lab-completion";
import { db, type Database } from "@/infrastructure/db/client";
import { activityDays, concepts, progress, users } from "@/infrastructure/db/schema";

export const DEMO_PARTICIPANT_EMAIL = "walidata.diskominfo@solsel.local";

type DbTransaction = Parameters<Parameters<Database["transaction"]>[0]>[0];
type DbExecutor = Database | DbTransaction;

function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

async function fetchSnapshotForUser(
  executor: DbExecutor,
  userId: string,
  now: Date,
): Promise<ParticipantLabSnapshot> {
  const progressRows = await executor
    .select({
      slug: concepts.slug,
      status: progress.status,
      bestScore: progress.bestScore,
      attemptCount: progress.attemptCount,
      completedAt: progress.completedAt,
    })
    .from(progress)
    .innerJoin(concepts, eq(progress.conceptId, concepts.id))
    .where(eq(progress.userId, userId))
    .orderBy(asc(concepts.orderIndex));

  const progressBySlug: Record<string, ConceptLabProgressEntry> = {};
  const completedSlugs: string[] = [];

  for (const row of progressRows) {
    progressBySlug[row.slug] = {
      status: row.status,
      bestScore: row.bestScore,
      attemptCount: row.attemptCount,
      completedAt: row.completedAt ? row.completedAt.toISOString() : null,
    };
    if (row.status === "completed") {
      completedSlugs.push(row.slug);
    }
  }

  const today = formatLocalDate(now);
  const sevenDaysStart = formatLocalDate(
    new Date(now.getFullYear(), now.getMonth(), now.getDate() - 6),
  );

  const [activitySummary] = await executor
    .select({ count: sql<number>`count(*)::int` })
    .from(activityDays)
    .where(
      and(
        eq(activityDays.userId, userId),
        gte(activityDays.activityDate, sevenDaysStart),
        lte(activityDays.activityDate, today),
      ),
    );

  return {
    progressBySlug,
    activeDaysCount: activitySummary?.count ?? 0,
    completedSlugs,
  };
}

/** PostgreSQL-backed repository for Concept Lab completion and participant progress snapshots. */
export class DrizzleConceptLabRepository implements ConceptLabProgressRepository {
  constructor(private readonly database: Database = db) {}

  async recordCompletion(input: ValidatedLabCompletion): Promise<ParticipantLabSnapshot> {
    const now = new Date();
    const today = formatLocalDate(now);
    const nowIso = now.toISOString();

    return this.database.transaction(async (tx) => {
      const [user] = await tx
        .select({ id: users.id })
        .from(users)
        .where(eq(users.email, input.userEmail))
        .limit(1);
      if (!user) {
        throw new Error(`Peserta dengan email "${input.userEmail}" tidak ditemukan.`);
      }

      const [concept] = await tx
        .select({ id: concepts.id })
        .from(concepts)
        .where(eq(concepts.slug, input.slug))
        .limit(1);
      if (!concept) {
        throw new Error(`Konsep dengan slug "${input.slug}" tidak ditemukan.`);
      }

      await tx
        .insert(progress)
        .values({
          userId: user.id,
          conceptId: concept.id,
          status: "completed",
          bestScore: input.score,
          attemptCount: 1,
          completedAt: now,
          updatedAt: now,
        })
        .onConflictDoUpdate({
          target: [progress.userId, progress.conceptId],
          set: {
            status: "completed",
            bestScore: sql<number>`GREATEST(${progress.bestScore}, ${input.score})`,
            attemptCount: sql<number>`${progress.attemptCount} + 1`,
            completedAt: sql<Date>`COALESCE(${progress.completedAt}, ${nowIso}::timestamptz)`,
            updatedAt: now,
          },
        });

      await tx
        .insert(activityDays)
        .values({
          userId: user.id,
          activityDate: today,
          completedConcepts: 1,
          minutesSpent: input.minutesSpent,
        })
        .onConflictDoUpdate({
          target: [activityDays.userId, activityDays.activityDate],
          set: {
            completedConcepts: sql<number>`${activityDays.completedConcepts} + 1`,
            minutesSpent: sql<number>`${activityDays.minutesSpent} + ${input.minutesSpent}`,
          },
        });

      await tx
        .update(users)
        .set({ lastActiveAt: now, updatedAt: now })
        .where(eq(users.id, user.id));

      return fetchSnapshotForUser(tx, user.id, now);
    });
  }

  async getSnapshot(userEmail: string): Promise<ParticipantLabSnapshot> {
    const [user] = await this.database
      .select({ id: users.id })
      .from(users)
      .where(eq(users.email, userEmail))
      .limit(1);
    if (!user) {
      throw new Error(`Peserta dengan email "${userEmail}" tidak ditemukan.`);
    }

    return fetchSnapshotForUser(this.database, user.id, new Date());
  }
}
