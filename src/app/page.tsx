import { connection } from "next/server";
import { Dashboard } from "@/components/home/dashboard";
import { BottomBar } from "@/components/shell/bottom-bar";
import { HeaderChip, Sidebar } from "@/components/shell/sidebar";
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
  const { monthName, daysLeft, daysInMonth } = periodOf(now);

  return (
    <div className="screen">
      <div className="frame">
        <Sidebar fullName={account.fullName} opdName={account.opdName} title={progress.title} />
        <div className="shell-main">
          <HeaderChip />
          <main>
            <Dashboard
              now={now}
              fullName={account.fullName}
              opdId={account.opdId}
              greeting={chooseGreeting(progress, account.fullName, now)}
              path={progress}
              ranking={ranking}
              monthName={monthName}
              daysLeft={daysLeft}
              daysInMonth={daysInMonth}
            />
          </main>
        </div>
      </div>
      <BottomBar fullName={account.fullName} />
    </div>
  );
}
