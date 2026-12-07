import { asc, eq, inArray } from "drizzle-orm";
import { connection } from "next/server";
import { ReadinessDashboard } from "@/components/readiness/readiness-dashboard";
import { BottomBar } from "@/components/shell/bottom-bar";
import { Navbar } from "@/components/shell/navbar";
import {
  aggregateCohortReadiness,
  buildCoachingClinicAgenda,
  type CohortLearnerTelemetryRecord,
  type Tier4TransferLogRecord,
} from "@/domain/readiness/readiness-telemetry";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import {
  learnerProfiles,
  moduleProgress,
  opds,
  spacedRetrievalItems,
  transferEvidenceLogs,
  users,
  workplacePortfolios,
} from "@/infrastructure/db/schema";

function clinicSessionsFromVerdict(verdict: string): number {
  if (verdict === "LULUS_VERIFIKASI_KLINIK") return 2;
  if (verdict === "PERLU_REVISI") return 1;
  return 0;
}

export default async function KesiapanPage() {
  await connection();
  const account = await getDevAccount();
  if (!account) {
    throw new Error(
      "Dev account not found. Run npm run db:migrate and npm run db:seed.",
    );
  }

  const [opdRow] = await db
    .select({ id: opds.id, slug: opds.slug, name: opds.name })
    .from(opds)
    .where(eq(opds.id, account.opdId))
    .limit(1);

  const profileRows = await db
    .select({
      userId: learnerProfiles.userId,
      roleTier: learnerProfiles.roleTier,
      pathwayMode: learnerProfiles.pathwayMode,
      flaggedMisconceptions: learnerProfiles.flaggedMisconceptions,
    })
    .from(learnerProfiles)
    .innerJoin(users, eq(learnerProfiles.userId, users.id))
    .where(eq(users.opdId, account.opdId));

  const currentUserRoleTier =
    profileRows.find((row) => row.userId === account.id)?.roleTier ?? null;

  const userIds = profileRows.map((row) => row.userId);

  const [progressRows, spacedRows, portfolioRows, transferRows] =
    await Promise.all([
      userIds.length > 0
        ? db
            .select({
              userId: moduleProgress.userId,
              moduleId: moduleProgress.moduleId,
              unitId: moduleProgress.unitId,
              status: moduleProgress.status,
            })
            .from(moduleProgress)
            .where(inArray(moduleProgress.userId, userIds))
        : Promise.resolve([]),
      userIds.length > 0
        ? db
            .select({
              userId: spacedRetrievalItems.userId,
              wave: spacedRetrievalItems.wave,
              lastResult: spacedRetrievalItems.lastResult,
              remediatedAt: spacedRetrievalItems.remediatedAt,
              requeueCount: spacedRetrievalItems.requeueCount,
            })
            .from(spacedRetrievalItems)
            .where(inArray(spacedRetrievalItems.userId, userIds))
        : Promise.resolve([]),
      userIds.length > 0
        ? db
            .select({
              userId: workplacePortfolios.userId,
              artifactChecklistScores:
                workplacePortfolios.artifactChecklistScores,
              privacyFailGatePassed: workplacePortfolios.privacyFailGatePassed,
              coachingClinicVerdict: workplacePortfolios.coachingClinicVerdict,
            })
            .from(workplacePortfolios)
            .where(inArray(workplacePortfolios.userId, userIds))
            .orderBy(
              asc(workplacePortfolios.createdAt),
              asc(workplacePortfolios.id),
            )
        : Promise.resolve([]),
      db
        .select({
          measurementWindow: transferEvidenceLogs.measurementWindow,
          firstPassWalidataRate: transferEvidenceLogs.firstPassWalidataRate,
          log44Complete: transferEvidenceLogs.log44Complete,
          arcPublished: transferEvidenceLogs.arcPublished,
          annualReviewMinutesDate:
            transferEvidenceLogs.annualReviewMinutesDate,
          mutasiHandoverExecuted: transferEvidenceLogs.mutasiHandoverExecuted,
        })
        .from(transferEvidenceLogs)
        .where(eq(transferEvidenceLogs.opdId, account.opdId)),
    ]);

  const progressByUser = new Map<string, typeof progressRows>();
  for (const row of progressRows) {
    const list = progressByUser.get(row.userId) ?? [];
    list.push(row);
    progressByUser.set(row.userId, list);
  }

  const spacedByUser = new Map<string, typeof spacedRows>();
  for (const row of spacedRows) {
    const list = spacedByUser.get(row.userId) ?? [];
    list.push(row);
    spacedByUser.set(row.userId, list);
  }

  const portfolioByUser = new Map<string, (typeof portfolioRows)[number]>();
  for (const row of portfolioRows) {
    portfolioByUser.set(row.userId, row);
  }

  const cohortLearners: CohortLearnerTelemetryRecord[] = profileRows.map(
    (profile) => {
      const userProgress = progressByUser.get(profile.userId) ?? [];
      const capstoneRow = userProgress.find(
        (p) => p.moduleId === "TIER-3A" && p.unitId === "capstone-3a",
      );
      const capstone3AScore =
        capstoneRow?.status === "completed"
          ? 80
          : capstoneRow?.status === "in_progress"
            ? 60
            : null;

      const userSpaced = (spacedByUser.get(profile.userId) ?? [])
        .filter((item) => item.lastResult !== null)
        .map((item) => ({
          wave: item.wave,
          firstAttemptCorrect:
            item.lastResult === "correct" && item.requeueCount === 0,
          remediated:
            item.lastResult === "correct" || item.remediatedAt !== null,
        }));

      const p3b = portfolioByUser.get(profile.userId);
      const portfolio3B = p3b
        ? {
            totalScore: p3b.artifactChecklistScores.reduce(
              (acc, val) => acc + val,
              0,
            ),
            privacyCriteriaScore: p3b.artifactChecklistScores[3] ?? 0,
            privacyFailGatePassed: p3b.privacyFailGatePassed,
            coachingClinicSessionsAttended: clinicSessionsFromVerdict(
              p3b.coachingClinicVerdict,
            ),
          }
        : null;

      return {
        learnerKey: profile.userId,
        pathwayMode: profile.pathwayMode,
        flaggedMisconceptions: profile.flaggedMisconceptions,
        spacedItems: userSpaced,
        capstone3AScore,
        portfolio3B,
      };
    },
  );

  const transferLogs: Tier4TransferLogRecord[] = transferRows.map((row) => ({
    opdSlug: opdRow?.slug ?? "opd",
    measurementWindow: row.measurementWindow,
    firstPassWalidataRate: row.firstPassWalidataRate,
    log44Complete: row.log44Complete,
    arcPublished: row.arcPublished,
    annualReviewMinutesDate: row.annualReviewMinutesDate
      ? row.annualReviewMinutesDate.toISOString()
      : null,
    mutasiHandoverExecuted: row.mutasiHandoverExecuted,
  }));

  const snapshot = aggregateCohortReadiness({
    cohortId: opdRow?.slug ?? "opd-kohort",
    opdLabel: account.opdName,
    learners: cohortLearners,
    transferLogs,
  });

  const agenda = buildCoachingClinicAgenda(snapshot);

  return (
    <div className="screen">
      <div className="app-frame">
        <Navbar
          fullName={account.fullName}
          opdName={account.opdName}
          roleTier={currentUserRoleTier}
        />
        <main className="board-panel">
          <ReadinessDashboard snapshot={snapshot} agenda={agenda} />
        </main>
      </div>
      <BottomBar fullName={account.fullName} roleTier={currentUserRoleTier} />
    </div>
  );
}
