import { connection } from "next/server";
import { DiagnosticTriage } from "@/components/home/diagnostic-triage";
import { BottomBar } from "@/components/shell/bottom-bar";
import { Navbar } from "@/components/shell/navbar";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import { getLearnerProfile } from "@/infrastructure/db/learning-repository";

export default async function MulaiPage() {
  await connection();
  const account = await getDevAccount();
  if (!account) {
    throw new Error(
      "Dev account not found. Run npm run db:migrate and npm run db:seed.",
    );
  }

  const profile = await getLearnerProfile(db, account.id);

  return (
    <div className="screen">
      <div className="app-frame">
        <Navbar fullName={account.fullName} opdName={account.opdName} />
        <main className="board-panel">
          <DiagnosticTriage
            initialProfile={profile}
            userId={account.id}
            opdName={account.opdName}
          />
        </main>
      </div>
      <BottomBar fullName={account.fullName} />
    </div>
  );
}
