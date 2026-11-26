import "dotenv/config";
import { afterAll, afterEach, describe, expect, it } from "vitest";
import { and, eq, inArray } from "drizzle-orm";
import {
  LabValidationError,
  loadParticipantLabSnapshot,
  recordLabCompletion,
} from "@/application/concept-lab/record-lab-completion";
import { GET, POST } from "@/app/api/concept-labs/progress/route";
import { closeDb, db } from "@/infrastructure/db/client";
import {
  DEMO_PARTICIPANT_EMAIL,
  DrizzleConceptLabRepository,
} from "@/infrastructure/db/concept-lab-repository";
import { activityDays, concepts, progress, users } from "@/infrastructure/db/schema";

function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

describe("DrizzleConceptLabRepository integration", () => {
  const createdUserIds: string[] = [];
  const repo = new DrizzleConceptLabRepository(db);

  async function createIsolatedUser(): Promise<{ id: string; email: string }> {
    const suffix = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    const email = `test-lab-${suffix}@solokselatankab.go.id`;
    const [created] = await db
      .insert(users)
      .values({
        fullName: "Peserta Uji Concept Lab",
        email,
        role: "participant",
      })
      .returning({ id: users.id, email: users.email });
    createdUserIds.push(created.id);
    return created;
  }

  afterEach(async () => {
    if (createdUserIds.length > 0) {
      const ids = createdUserIds.splice(0, createdUserIds.length);
      await db.delete(users).where(inArray(users.id, ids));
    }
  }, 20_000);

  afterAll(async () => {
    await closeDb();
  }, 20_000);

  it(
    "records a new lab completion into progress, activity_days, and user lastActiveAt",
    async () => {
      const user = await createIsolatedUser();
      const today = formatLocalDate(new Date());

      const snapshot = await recordLabCompletion(repo, {
        userEmail: user.email,
        slug: "metadata-statistik",
        score: 90,
        minutesSpent: 5,
      });

      expect(snapshot.completedSlugs).toEqual(["metadata-statistik"]);
      expect(snapshot.activeDaysCount).toBe(1);
      expect(snapshot.progressBySlug["metadata-statistik"]).toMatchObject({
        status: "completed",
        bestScore: 90,
        attemptCount: 1,
      });
      expect(snapshot.progressBySlug["metadata-statistik"]?.completedAt).not.toBeNull();

      const [conceptRow] = await db
        .select({ id: concepts.id })
        .from(concepts)
        .where(eq(concepts.slug, "metadata-statistik"));
      expect(conceptRow).toBeDefined();

      const [progressRow] = await db
        .select()
        .from(progress)
        .where(
          and(eq(progress.userId, user.id), eq(progress.conceptId, conceptRow.id)),
        );
      expect(progressRow).toMatchObject({
        status: "completed",
        bestScore: 90,
        attemptCount: 1,
      });
      expect(progressRow.completedAt).toBeInstanceOf(Date);

      const [activityRow] = await db
        .select()
        .from(activityDays)
        .where(
          and(
            eq(activityDays.userId, user.id),
            eq(activityDays.activityDate, today),
          ),
        );
      expect(activityRow).toMatchObject({
        completedConcepts: 1,
        minutesSpent: 5,
      });

      const [userRow] = await db
        .select({ lastActiveAt: users.lastActiveAt })
        .from(users)
        .where(eq(users.id, user.id));
      expect(userRow?.lastActiveAt).toBeInstanceOf(Date);
    },
    20_000,
  );

  it(
    "keeps Math.max(existing, score) on lower replay, updates bestScore on higher replay, and accumulates activity_days",
    async () => {
      const user = await createIsolatedUser();
      const today = formatLocalDate(new Date());

      const firstSnapshot = await recordLabCompletion(repo, {
        userEmail: user.email,
        slug: "metadata-statistik",
        score: 85,
        minutesSpent: 4,
      });
      const firstCompletedAt =
        firstSnapshot.progressBySlug["metadata-statistik"]?.completedAt;
      expect(firstCompletedAt).toBeTruthy();

      const lowerReplay = await recordLabCompletion(repo, {
        userEmail: user.email,
        slug: "metadata-statistik",
        score: 60,
        minutesSpent: 3,
      });
      expect(lowerReplay.progressBySlug["metadata-statistik"]).toMatchObject({
        status: "completed",
        bestScore: 85,
        attemptCount: 2,
        completedAt: firstCompletedAt,
      });

      const [activityAfterSecond] = await db
        .select()
        .from(activityDays)
        .where(
          and(
            eq(activityDays.userId, user.id),
            eq(activityDays.activityDate, today),
          ),
        );
      expect(activityAfterSecond).toMatchObject({
        completedConcepts: 2,
        minutesSpent: 7,
      });

      const higherReplay = await recordLabCompletion(repo, {
        userEmail: user.email,
        slug: "metadata-statistik",
        score: 100,
      });
      expect(higherReplay.progressBySlug["metadata-statistik"]).toMatchObject({
        status: "completed",
        bestScore: 100,
        attemptCount: 3,
        completedAt: firstCompletedAt,
      });

      const [activityAfterThird] = await db
        .select()
        .from(activityDays)
        .where(
          and(
            eq(activityDays.userId, user.id),
            eq(activityDays.activityDate, today),
          ),
        );
      expect(activityAfterThird).toMatchObject({
        completedConcepts: 3,
        minutesSpent: 11,
      });
    },
    20_000,
  );

  it(
    "rejects invalid slug, out-of-range or non-integer score, invalid minutesSpent, and empty userEmail",
    async () => {
      const user = await createIsolatedUser();

      await expect(
        recordLabCompletion(repo, {
          userEmail: user.email,
          slug: "slug-tidak-terdaftar",
          score: 90,
        }),
      ).rejects.toThrow(LabValidationError);

      await expect(
        recordLabCompletion(repo, {
          userEmail: user.email,
          slug: "metadata-statistik",
          score: -1,
        }),
      ).rejects.toThrow(LabValidationError);

      await expect(
        recordLabCompletion(repo, {
          userEmail: user.email,
          slug: "metadata-statistik",
          score: 101,
        }),
      ).rejects.toThrow(LabValidationError);

      await expect(
        recordLabCompletion(repo, {
          userEmail: user.email,
          slug: "metadata-statistik",
          score: 88.5,
        }),
      ).rejects.toThrow(LabValidationError);

      await expect(
        recordLabCompletion(repo, {
          userEmail: user.email,
          slug: "metadata-statistik",
          score: 90,
          minutesSpent: 0,
        }),
      ).rejects.toThrow(LabValidationError);

      await expect(
        recordLabCompletion(repo, {
          userEmail: user.email,
          slug: "metadata-statistik",
          score: 90,
          minutesSpent: 31,
        }),
      ).rejects.toThrow(LabValidationError);

      await expect(
        recordLabCompletion(repo, {
          userEmail: "   ",
          slug: "metadata-statistik",
          score: 90,
        }),
      ).rejects.toThrow(LabValidationError);

      const snapshot = await loadParticipantLabSnapshot(repo, user.email);
      expect(snapshot.completedSlugs).toEqual([]);
      expect(snapshot.activeDaysCount).toBe(0);
    },
    20_000,
  );

  it(
    "loads accurate progressBySlug, completedSlugs, and 7-day activeDaysCount snapshot",
    async () => {
      const user = await createIsolatedUser();
      const now = new Date();
      const twoDaysAgo = formatLocalDate(
        new Date(now.getFullYear(), now.getMonth(), now.getDate() - 2),
      );
      const tenDaysAgo = formatLocalDate(
        new Date(now.getFullYear(), now.getMonth(), now.getDate() - 10),
      );

      await db.insert(activityDays).values([
        {
          userId: user.id,
          activityDate: twoDaysAgo,
          completedConcepts: 1,
          minutesSpent: 4,
        },
        {
          userId: user.id,
          activityDate: tenDaysAgo,
          completedConcepts: 1,
          minutesSpent: 4,
        },
      ]);

      await recordLabCompletion(repo, {
        userEmail: user.email,
        slug: "dokumentasi-proses-data",
        score: 95,
        minutesSpent: 4,
      });

      const snapshot = await loadParticipantLabSnapshot(repo, user.email);
      expect(snapshot.completedSlugs).toEqual(["dokumentasi-proses-data"]);
      expect(snapshot.activeDaysCount).toBe(2);
      expect(snapshot.progressBySlug["dokumentasi-proses-data"]).toMatchObject({
        status: "completed",
        bestScore: 95,
        attemptCount: 1,
      });
    },
    20_000,
  );

  it(
    "throws a clear error when userEmail is missing in PostgreSQL",
    async () => {
      await expect(
        loadParticipantLabSnapshot(repo, "missing-user@solokselatankab.go.id"),
      ).rejects.toThrow(/tidak ditemukan/i);
    },
    20_000,
  );

  it(
    "serves GET snapshot for DEMO_PARTICIPANT_EMAIL and rejects malformed POST payloads with 400",
    async () => {
      expect(DEMO_PARTICIPANT_EMAIL).toBe("walidata.diskominfo@solsel.local");

      const getRes = await GET();
      expect(getRes.status).toBe(200);
      expect(getRes.headers.get("cache-control")).toBe("no-store");
      const getJson = (await getRes.json()) as {
        progressBySlug: Record<string, unknown>;
        activeDaysCount: number;
        completedSlugs: string[];
      };
      expect(getJson.progressBySlug).toBeDefined();
      expect(typeof getJson.activeDaysCount).toBe("number");
      expect(Array.isArray(getJson.completedSlugs)).toBe(true);

      const badJsonRes = await POST(
        new Request("http://localhost/api/concept-labs/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: "{not-json",
        }),
      );
      expect(badJsonRes.status).toBe(400);

      const arrayPayloadRes = await POST(
        new Request("http://localhost/api/concept-labs/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: "[]",
        }),
      );
      expect(arrayPayloadRes.status).toBe(400);

      const badSlugRes = await POST(
        new Request("http://localhost/api/concept-labs/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ slug: "unknown-lab", score: 90 }),
        }),
      );
      expect(badSlugRes.status).toBe(400);
      const badSlugJson = (await badSlugRes.json()) as { error: string };
      expect(badSlugJson.error).toBeTruthy();

      const badScoreRes = await POST(
        new Request("http://localhost/api/concept-labs/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ slug: "metadata-statistik", score: 150 }),
        }),
      );
      expect(badScoreRes.status).toBe(400);
    },
    20_000,
  );
});
