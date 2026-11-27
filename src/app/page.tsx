import { connection } from "next/server";
import { Journey } from "@/components/home/journey";
import { PanduCard } from "@/components/home/pandu-card";
import { BottomBar } from "@/components/shell/bottom-bar";
import { Hero } from "@/components/shell/hero";
import { HeaderChip, Sidebar } from "@/components/shell/sidebar";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import { getLearnerProgress } from "@/infrastructure/db/learner-progress";

export default async function HomePage() {
  await connection();
  const account = await getDevAccount();
  if (!account) {
    throw new Error("Dev account not found. Run npm run db:migrate and npm run db:seed.");
  }
  const { title } = await getLearnerProgress(db, account.id);

  return (
    <div className="screen">
      <div className="frame">
        <Sidebar fullName={account.fullName} opdName={account.opdName} title={title} />
        <div className="shell-main">
          <HeaderChip />
          <main>
            <Hero fullName={account.fullName} opdName={account.opdName} />
            <div className="home-grid wrap">
              <PanduCard />
              <Journey />
            </div>
          </main>
        </div>
      </div>
      <BottomBar fullName={account.fullName} />
    </div>
  );
}
