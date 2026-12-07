import { connection } from "next/server";
import { CapstoneExam } from "@/components/learning/capstone-exam";
import { BottomBar } from "@/components/shell/bottom-bar";
import { Navbar } from "@/components/shell/navbar";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import { listModuleProgress } from "@/infrastructure/db/learning-repository";

export default async function KapstonPage() {
  await connection();
  const account = await getDevAccount();
  if (!account) {
    throw new Error(
      "Dev account not found. Run npm run db:migrate and npm run db:seed.",
    );
  }

  const progressRows = await listModuleProgress(db, account.id);
  const capstoneRow = progressRows.find(
    (row) => row.moduleId === "TIER-3A" && row.unitId === "capstone-3a",
  );

  return (
    <div className="screen">
      <div className="app-frame">
        <Navbar fullName={account.fullName} opdName={account.opdName} />
        <main className="board-panel">
          <CapstoneExam
            initialPassed={capstoneRow?.status === "completed"}
            initialAttempts={capstoneRow?.attempts ?? 0}
            initialCompletedAtIso={
              capstoneRow?.completedAt
                ? capstoneRow.completedAt.toISOString()
                : null
            }
            opdName={account.opdName}
          />
        </main>
      </div>
      <BottomBar fullName={account.fullName} />
    </div>
  );
}
