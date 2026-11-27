import { connection } from "next/server";
import { Journey } from "@/components/home/journey";
import { PanduCard } from "@/components/home/pandu-card";
import { Hero } from "@/components/shell/hero";
import { TopBar } from "@/components/shell/top-bar";
import { getDevAccount } from "@/infrastructure/db/dev-account";

export default async function HomePage() {
  await connection();
  const account = await getDevAccount();
  if (!account) {
    throw new Error("Dev account not found. Run npm run db:migrate and npm run db:seed.");
  }

  return (
    <div className="screen">
      <TopBar />
      <main>
        <Hero fullName={account.fullName} opdName={account.opdName} />
        <div className="home-grid wrap">
          <PanduCard />
          <Journey />
        </div>
      </main>
    </div>
  );
}
