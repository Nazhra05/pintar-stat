import { asc, eq } from "drizzle-orm";
import { connection } from "next/server";
import { PersonalProfile } from "@/components/readiness/personal-profile";
import { BottomBar } from "@/components/shell/bottom-bar";
import { Navbar } from "@/components/shell/navbar";
import type { RoleTierNumber } from "@/domain/assessment/diagnostic-router";
import { LEARNING_MODULES } from "@/domain/curriculum/registry";
import { computeModuleCompletionSummary } from "@/domain/learning/progress-parity";
import {
  computePersonalMasterySummary,
  type PersonalModuleProgressInput,
} from "@/domain/readiness/readiness-telemetry";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import {
  getLearnerProfile,
  listModuleProgress,
  listWorkplacePortfolios,
} from "@/infrastructure/db/learning-repository";
import { spacedRetrievalItems, opds } from "@/infrastructure/db/schema";
import type { OfflineLearningState } from "@/infrastructure/offline/local-store";

function toRoleTier(value: number | undefined): RoleTierNumber {
  if (value === 2 || value === 3 || value === 4 || value === 5) {
    return value;
  }
  return 1;
}

function clinicSessionsFromVerdict(verdict: string): number {
  if (verdict === "LULUS_VERIFIKASI_KLINIK") return 2;
  if (verdict === "PERLU_REVISI") return 1;
  return 0;
}

export default async function SayaPage() {
  await connection();
  const account = await getDevAccount();
  if (!account) {
    throw new Error(
      "Dev account not found. Run npm run db:migrate and npm run db:seed.",
    );
  }

  const [profile, moduleProgressRows, spacedRows, portfolioRows, opdRows] =
    await Promise.all([
      getLearnerProfile(db, account.id),
      listModuleProgress(db, account.id),
      db
        .select()
        .from(spacedRetrievalItems)
        .where(eq(spacedRetrievalItems.userId, account.id))
        .orderBy(
          asc(spacedRetrievalItems.dueAt),
          asc(spacedRetrievalItems.itemId),
        ),
      listWorkplacePortfolios(db, account.id),
      db
        .select({ id: opds.id, name: opds.name })
        .from(opds)
        .orderBy(asc(opds.name)),
    ]);

  const roleTier = toRoleTier(profile?.roleTier);
  const runsSurvey = profile?.runsSurvey ?? false;
  const isPostMutasi = profile?.isPostMutasi ?? false;
  const pathwayMode = profile?.pathwayMode ?? "novice";
  const diagnosticScore = profile?.diagnosticScore ?? 0;
  const flaggedMisconceptions = profile?.flaggedMisconceptions ?? [];

  const completionSummary = computeModuleCompletionSummary(moduleProgressRows);

  const diagnosticDone =
    profile !== null &&
    (profile.diagnosticScore > 0 ||
      profile.pathwayMode === "novice" ||
      profile.pathwayMode === "intermediate" ||
      profile.pathwayMode === "bypass" ||
      profile.pathwayMode === "executive");

  const moduleInputs: PersonalModuleProgressInput[] = LEARNING_MODULES.map(
    (mod) => {
      if (mod.module_id === "MOD-00") {
        return {
          moduleId: "MOD-00",
          status: diagnosticDone ? "completed" : "not_started",
        };
      }

      const entry = completionSummary.byModule[mod.module_id];
      const hasStartedRow = moduleProgressRows.some(
        (u) => u.moduleId === mod.module_id && u.status !== "not_started",
      );

      if (entry.isComplete) {
        return { moduleId: mod.module_id, status: "completed" };
      }
      if (entry.completedUnits > 0 || hasStartedRow) {
        return { moduleId: mod.module_id, status: "in_progress" };
      }
      return { moduleId: mod.module_id, status: "not_started" };
    },
  );

  const capstoneRow = moduleProgressRows.find(
    (row) => row.moduleId === "TIER-3A" && row.unitId === "capstone-3a",
  );
  const tier3AScore =
    capstoneRow?.status === "completed"
      ? 80
      : capstoneRow?.status === "in_progress"
        ? 60
        : null;

  const latestPortfolio =
    portfolioRows.length > 0
      ? portfolioRows[portfolioRows.length - 1]
      : undefined;
  const tier3BScore = latestPortfolio
    ? latestPortfolio.artifactChecklistScores.reduce((acc, v) => acc + v, 0)
    : null;
  const rawPrivacyScore = latestPortfolio
    ? (latestPortfolio.artifactChecklistScores[3] ?? 0)
    : null;
  const tier3BPrivacyScore =
    latestPortfolio && rawPrivacyScore !== null
      ? latestPortfolio.privacyFailGatePassed
        ? rawPrivacyScore
        : Math.min(1, rawPrivacyScore)
      : null;
  const coachingClinicSessionsAttended = latestPortfolio
    ? clinicSessionsFromVerdict(latestPortfolio.coachingClinicVerdict)
    : 0;

  const summary = computePersonalMasterySummary({
    pathwayMode,
    runsSurvey,
    moduleProgress: moduleInputs,
    flaggedMisconceptions,
    tier3AScore,
    tier3BScore,
    tier3BPrivacyScore,
    coachingClinicSessionsAttended,
  });

  const serverOfflineState: OfflineLearningState = {
    profile: profile
      ? {
          userId: account.id,
          roleTier,
          runsSurvey,
          isPostMutasi,
          diagnosticScore,
          pathwayMode: summary.pathwayMode,
          flaggedMisconceptions,
        }
      : null,
    moduleProgress: moduleProgressRows.map((row) => ({
      moduleId: row.moduleId,
      unitId: row.unitId,
      status: row.status,
      attempts: row.attempts,
      completedAt: row.completedAt ? row.completedAt.toISOString() : null,
    })),
    spacedRetrievalQueue: spacedRows.map((row) => ({
      itemId: row.itemId,
      wave: row.wave,
      dueAt: row.dueAt.toISOString(),
      lastResult: row.lastResult,
      remediatedAt: row.remediatedAt ? row.remediatedAt.toISOString() : null,
      requeueCount: row.requeueCount,
    })),
    jobAidDrafts: {},
  };

  return (
    <div className="screen">
      <div className="app-frame">
        <Navbar
          fullName={account.fullName}
          opdName={account.opdName}
          roleTier={roleTier}
        />
        <main className="board-panel">
          <PersonalProfile
            userId={account.id}
            fullName={account.fullName}
            opdId={account.opdId}
            opdName={account.opdName}
            opdOptions={opdRows}
            hasSubmittedPortfolio={Boolean(latestPortfolio)}
            initialRoleTier={roleTier}
            initialRunsSurvey={runsSurvey}
            initialIsPostMutasi={isPostMutasi}
            diagnosticScore={diagnosticScore}
            summary={summary}
            serverOfflineState={serverOfflineState}
          />
        </main>
      </div>
      <BottomBar fullName={account.fullName} roleTier={roleTier} />
    </div>
  );
}
