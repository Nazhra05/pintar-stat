import { connection } from "next/server";
import { Greeting } from "@/components/home/greeting";
import { OpdCard } from "@/components/home/opd-card";
import { PathCard } from "@/components/home/path-card";
import { BottomBar } from "@/components/shell/bottom-bar";
import { HeaderChip, Sidebar } from "@/components/shell/sidebar";
import { chooseGreeting } from "@/domain/beranda/greeting";
import { periodOf } from "@/domain/beranda/period";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import { getLearnerProgress } from "@/infrastructure/db/learner-progress";
import { getOpdRankThisMonth } from "@/infrastructure/db/opd-rank";

export default async function HomePage() {
  await connection();
  const account = await getDevAccount();
  if (!account) {
    throw new Error("Dev account not found. Run npm run db:migrate and npm run db:seed.");
  }
  const now = new Date();
  const progress = await getLearnerProgress(db, account.id);
  const { rank, total } = await getOpdRankThisMonth(db, account.opdId, now);
  const { monthName, daysLeft, daysInMonth } = periodOf(now);
  const { title } = progress;

  return (
    <div className="screen">
      <div className="frame">
        <Sidebar fullName={account.fullName} opdName={account.opdName} title={title} />
        <div className="shell-main">
          <HeaderChip />
          <main>
            <Greeting sentence={chooseGreeting(progress, account.fullName, now)} title={title} />
            <div className="beranda-grid">
              <PathCard course={progress.course} />
              <OpdCard
                opdName={account.opdName}
                monthName={monthName}
                rank={rank}
                total={total}
                daysLeft={daysLeft}
                daysInMonth={daysInMonth}
              />
            </div>
          </main>
        </div>
      </div>
      <BottomBar fullName={account.fullName} />
    </div>
  );
}
