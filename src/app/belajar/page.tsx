import { connection } from "next/server";
import { ModuleCatalog } from "@/components/learning/module-catalog";
import { BottomBar } from "@/components/shell/bottom-bar";
import { Navbar } from "@/components/shell/navbar";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import {
  getLearnerProfile,
  listDueSpacedRetrievalItems,
  listModuleProgress,
} from "@/infrastructure/db/learning-repository";

export default async function BelajarCatalogPage() {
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

  return (
    <div className="screen">
      <div className="app-frame">
        <Navbar
          fullName={account.fullName}
          opdName={account.opdName}
          roleTier={profile?.roleTier}
        />
        <main className="board-panel">
          <ModuleCatalog
            opdName={account.opdName}
            profile={profile}
            moduleProgress={moduleProgress}
            dueRetrievalCount={dueItems.length}
          />
        </main>
      </div>
      <BottomBar fullName={account.fullName} roleTier={profile?.roleTier} />
    </div>
  );
}
