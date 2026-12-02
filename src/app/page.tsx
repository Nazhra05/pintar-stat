import { existsSync } from "node:fs";
import path from "node:path";
import { connection } from "next/server";
import { Dashboard } from "@/components/home/dashboard";
import { BottomBar } from "@/components/shell/bottom-bar";
import { Navbar } from "@/components/shell/navbar";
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
  const opdRank = await getOpdRankThisMonth(db, account.opdId, now);
  const { monthName, daysLeft } = periodOf(now);
  const hasPanduRiv = existsSync(path.join(process.cwd(), "public/pandu/pandu.riv"));

  return (
    <div className="screen">
      <div className="app-frame">
        <Navbar
          fullName={account.fullName}
          opdName={account.opdName}
          title={progress.title}
          monthName={monthName}
          daysLeft={daysLeft}
        />
        <main className="board-panel">
          <Dashboard
            path={progress}
            hasPanduRiv={hasPanduRiv}
            opd={{
              name: account.opdName,
              rank: opdRank.rank,
              total: opdRank.total,
              monthName,
              daysLeft,
            }}
          />
        </main>
      </div>
      <BottomBar fullName={account.fullName} />
    </div>
  );
}
