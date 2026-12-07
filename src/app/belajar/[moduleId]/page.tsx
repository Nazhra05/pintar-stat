import { notFound, redirect } from "next/navigation";
import { connection } from "next/server";
import { ModuleRunner } from "@/components/learning/module-runner";
import { BottomBar } from "@/components/shell/bottom-bar";
import { Navbar } from "@/components/shell/navbar";
import { getStage12Module } from "@/domain/learning/modules-stage-1-2";
import { getStage34Module } from "@/domain/learning/modules-stage-3-4";
import { getStage56Module } from "@/domain/learning/modules-stage-5-6";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import {
  getLearnerProfile,
  listModuleProgress,
} from "@/infrastructure/db/learning-repository";

export interface BelajarModulePageProps {
  params: Promise<{ moduleId: string }>;
}

export default async function BelajarModulePage({
  params,
}: BelajarModulePageProps) {
  await connection();
  const { moduleId } = await params;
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

  const initialCompletedUnitIds = progressRows
    .filter(
      (row) => row.moduleId === moduleDef.moduleId && row.status === "completed",
    )
    .map((row) => row.unitId);

  const pathwayMode = profile?.pathwayMode ?? "novice";

  return (
    <div className="screen">
      <div className="app-frame">
        <Navbar fullName={account.fullName} opdName={account.opdName} />
        <main className="board-panel">
          <ModuleRunner
            moduleDef={moduleDef}
            pathwayMode={pathwayMode}
            initialCompletedUnitIds={initialCompletedUnitIds}
          />
        </main>
      </div>
      <BottomBar fullName={account.fullName} />
    </div>
  );
}
