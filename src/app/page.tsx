import { connection } from "next/server";
import { Dashboard } from "@/components/home/dashboard";
import { BottomBar } from "@/components/shell/bottom-bar";
import { Navbar } from "@/components/shell/navbar";
import { chooseGreeting } from "@/domain/beranda/greeting";
import { periodOf } from "@/domain/beranda/period";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import { getLearnerProgress } from "@/infrastructure/db/learner-progress";
import { getOpdRankingThisMonth } from "@/infrastructure/db/opd-rank";

export default async function HomePage() {
  await connection();
  const account = await getDevAccount();
  if (!account) {
    throw new Error("Dev account not found. Run npm run db:migrate and npm run db:seed.");
  }
  const now = new Date();
  const progress = await getLearnerProgress(db, account.id);
  const ranking = await getOpdRankingThisMonth(db, now);
  const { monthName } = periodOf(now);

  return (
    <div className="screen">
      <div className="shell">
        <Navbar fullName={account.fullName} opdName={account.opdName} title={progress.title} />
        <main className="board-panel">
          <Dashboard
            greeting={chooseGreeting(progress, account.fullName, now)}
            opdId={account.opdId}
            path={progress}
            ranking={ranking}
            monthName={monthName}
          />
        </main>
      </div>
      <BottomBar fullName={account.fullName} />
    </div>
  );
}
