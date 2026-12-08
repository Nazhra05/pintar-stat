import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { ModuleRunner } from "@/components/learning/module-runner";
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

export interface BelajarUnitPageProps {
  params: Promise<{ moduleId: string; unitId: string }>;
}

export default async function BelajarUnitPage({
  params,
}: BelajarUnitPageProps) {
  await connection();
  const { moduleId, unitId } = await params;
  const normalizedModuleId = moduleId.toUpperCase();

  if (normalizedModuleId === "MOD-00") {
    redirect("/mulai");
  }

  const moduleDef =
    getStage12Module(normalizedModuleId) ??
    getStage34Module(normalizedModuleId) ??
    getStage56Module(normalizedModuleId);
  if (!moduleDef) {
    notFound();
  }

  const normalizedUnitId = unitId.toUpperCase();
  const matchedUnit = moduleDef.units.find(
    (item) => item.unitId.toUpperCase() === normalizedUnitId,
  );
  if (!matchedUnit) {
    notFound();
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
  const initialCompletedUnitIds =
    completionSummary.byModule[moduleDef.moduleId]?.completedUnitIds ?? [];
  const pathwayMode = profile?.pathwayMode ?? "novice";

  return (
    <div className="screen">
      <ModuleRunner
        key={matchedUnit.unitId}
        moduleDef={moduleDef}
        pathwayMode={pathwayMode}
        initialCompletedUnitIds={initialCompletedUnitIds}
        focusedUnitId={matchedUnit.unitId}
        backHref={`/belajar/${moduleDef.moduleId}`}
        backLabel="Kembali ke Peta Langkah"
      />
    </div>
  );
}
