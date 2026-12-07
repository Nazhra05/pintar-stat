import { connection } from "next/server";
import { Dashboard } from "@/components/home/dashboard";
import { BottomBar } from "@/components/shell/bottom-bar";
import { Navbar } from "@/components/shell/navbar";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import {
  getLearnerProfile,
  listDueSpacedRetrievalItems,
  listModuleProgress,
} from "@/infrastructure/db/learning-repository";

export default async function BerandaPage() {
  await connection();
  const account = await getDevAccount();
  if (!account) {
    throw new Error("Dev account not found. Run npm run db:migrate and npm run db:seed.");
  }

  const [profile, moduleProgress, dueItems] = await Promise.all([
    getLearnerProfile(db, account.id),
    listModuleProgress(db, account.id),
    listDueSpacedRetrievalItems(db, account.id),
  ]);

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
          <Dashboard
            opdName={account.opdName}
            profile={profile}
            moduleProgress={moduleProgress}
            dueRetrievalCount={dueItems.length}
          />
        </main>
      </div>
      <BottomBar fullName={account.fullName} roleTier={roleTier} />
    </div>
  );
}
