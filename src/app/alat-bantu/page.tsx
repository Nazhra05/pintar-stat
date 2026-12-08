import { connection } from "next/server";
import type { SavedWorkplacePortfolioSummary } from "@/app/alat-bantu/actions";
import { JobAidCompanion } from "@/components/job-aids/job-aid-companion";
import { BottomBar } from "@/components/shell/bottom-bar";
import { Navbar } from "@/components/shell/navbar";
import type { JobAidId } from "@/domain/job-aids/job-aids";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import {
  getLearnerProfile,
  listModuleProgress,
  listWorkplacePortfolios,
} from "@/infrastructure/db/learning-repository";

const VALID_ALAT_VALUES = new Set<string>([
  "JA-01",
  "JA-02",
  "JA-03",
  "JA-04",
  "JA-05",
  "JA-06",
  "JA-07",
  "JA-08",
  "portfolio",
]);

function resolveInitialTool(raw?: string): JobAidId | "portfolio" | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (VALID_ALAT_VALUES.has(trimmed)) {
    return trimmed as JobAidId | "portfolio";
  }
  return undefined;
}

export default async function AlatBantuPage({
  searchParams,
}: {
  searchParams: Promise<{ alat?: string }>;
}) {
  await connection();
  const resolvedParams = await searchParams;
  const initialTool = resolveInitialTool(resolvedParams?.alat);
  const account = await getDevAccount();
  if (!account) {
    throw new Error(
      "Dev account not found. Run npm run db:migrate and npm run db:seed.",
    );
  }

  const [profile, portfolioRows, progressRows] = await Promise.all([
    getLearnerProfile(db, account.id),
    listWorkplacePortfolios(db, account.id),
    listModuleProgress(db, account.id),
  ]);

  const tier3aPassed = progressRows.some(
    (row) =>
      row.moduleId === "TIER-3A" &&
      row.unitId === "capstone-3a" &&
      row.status === "completed",
  );

  const initialPortfolios: SavedWorkplacePortfolioSummary[] = portfolioRows.map(
    (row) => ({
      id: row.id,
      roleTier: row.roleTier,
      opdAnonymizedUnit: row.opdAnonymizedUnit,
      artifactChecklistScores: row.artifactChecklistScores,
      privacyFailGatePassed: row.privacyFailGatePassed,
      coachingClinicVerdict: row.coachingClinicVerdict,
      jpCreditEligible: row.jpCreditEligible,
      createdAtIso: row.createdAt.toISOString(),
    }),
  );

  return (
    <div className="screen">
      <div className="app-frame">
        <Navbar
          fullName={account.fullName}
          opdName={account.opdName}
          roleTier={profile?.roleTier}
        />
        <main className="board-panel">
          <JobAidCompanion
            opdName={account.opdName}
            tier3aPassed={tier3aPassed}
            initialPortfolios={initialPortfolios}
            initialRoleTier={profile?.roleTier}
            initialTool={initialTool}
          />
        </main>
      </div>
      <BottomBar fullName={account.fullName} roleTier={profile?.roleTier} />
    </div>
  );
}
