import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { StageStepMap } from "@/components/learning/stage-step-map";
import { BottomBar } from "@/components/shell/bottom-bar";
import { Navbar } from "@/components/shell/navbar";
import { getStage12Module } from "@/domain/learning/modules-stage-1-2";
import { getStage34Module } from "@/domain/learning/modules-stage-3-4";
import { getStage56Module } from "@/domain/learning/modules-stage-5-6";
import { computeModuleCompletionSummary } from "@/domain/learning/progress-parity";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import {
  getLearnerProfile,
  listModuleProgress,
} from "@/infrastructure/db/learning-repository";

export interface BelajarModulePageProps {
  params: Promise<{ moduleId: string }>;
  searchParams: Promise<{ unit?: string }>;
}

export default async function BelajarModulePage({
  params,
  searchParams,
}: BelajarModulePageProps) {
  await connection();
  const [{ moduleId }, { unit }] = await Promise.all([params, searchParams]);
  const normalizedId = moduleId.toUpperCase();

  if (normalizedId === "MOD-00") {
    redirect("/mulai");
  }

  const moduleDef =
    getStage12Module(normalizedId) ??
    getStage34Module(normalizedId) ??
    getStage56Module(normalizedId);
  if (!moduleDef) {
    notFound();
  }

  if (typeof unit === "string" && unit.trim().length > 0) {
    const requestedUnit = unit.trim().toUpperCase();
    const matchedUnit = moduleDef.units.find(
      (item) => item.unitId.toUpperCase() === requestedUnit,
    );
    if (matchedUnit) {
      redirect(`/belajar/${moduleDef.moduleId}/${matchedUnit.unitId}`);
    }
  }

  const account = await getDevAccount();
  if (!account) {
    throw new Error(
      "Dev account not found. Run npm run db:migrate and npm run db:seed.",
    );
  }

  const [profile, progressRows] = await Promise.all([
    getLearnerProfile(db, account.id),
    listModuleProgress(db, account.id),
  ]);

  const completionSummary = computeModuleCompletionSummary(progressRows);
  const completedUnitIds =
    completionSummary.byModule[moduleDef.moduleId]?.completedUnitIds ?? [];
  const roleTier = profile?.roleTier ?? 1;

  return (
    <div className="screen">
      <div className="app-frame">
        <Navbar
          fullName={account.fullName}
          opdName={account.opdName}
          roleTier={roleTier}
        />
        <main className="board-panel">
          <StageStepMap
            moduleDef={moduleDef}
            completedUnitIds={completedUnitIds}
          />
        </main>
      </div>
      <BottomBar fullName={account.fullName} roleTier={roleTier} />
    </div>
  );
}
