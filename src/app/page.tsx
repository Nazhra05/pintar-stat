import { connection } from "next/server";
import { Greeting } from "@/components/home/greeting";
import { KelasPanel } from "@/components/home/kelas-panel";
import { NextStepCard } from "@/components/home/next-step-card";
import { OpdRanking } from "@/components/home/opd-ranking";
import { StatCards } from "@/components/home/stat-cards";
import { BottomBar } from "@/components/shell/bottom-bar";
import { HeaderChip, Sidebar } from "@/components/shell/sidebar";
import { chooseGreeting } from "@/domain/beranda/greeting";
import { periodOf } from "@/domain/beranda/period";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import { getLearnerProgress } from "@/infrastructure/db/learner-progress";
import { getOpdRankingThisMonth } from "@/infrastructure/db/opd-rank";

const DATE_LABEL = new Intl.DateTimeFormat("id-ID", {
  weekday: "long",
  day: "numeric",
  month: "long",
  timeZone: "Asia/Jakarta",
});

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
  const { title } = progress;
  const mine = ranking.find((o) => o.id === account.opdId);

  return (
    <div className="screen">
      <div className="frame">
        <Sidebar fullName={account.fullName} opdName={account.opdName} title={title} />
        <div className="shell-main">
          <HeaderChip />
          <main className="beranda">
            <div className="beranda-hero">
              <Greeting
                dateLabel={DATE_LABEL.format(now)}
                sentence={chooseGreeting(progress, account.fullName, now)}
                title={title}
                rank={mine?.rank ?? 0}
                total={ranking.length}
              />
              <NextStepCard path={progress} />
            </div>
            <StatCards
              path={progress}
              monthName={monthName}
              daysLeft={daysLeft}
              daysInMonth={daysInMonth}
            />
            {progress.course ? <KelasPanel course={progress.course} /> : null}
            <OpdRanking
              ranking={ranking}
              opdId={account.opdId}
              monthName={monthName}
              daysLeft={daysLeft}
            />
          </main>
        </div>
      </div>
      <BottomBar fullName={account.fullName} />
    </div>
  );
}
