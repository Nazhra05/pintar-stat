import { connection } from "next/server";
import { LandingPage } from "@/components/landing/landing-page";
import { db } from "@/infrastructure/db/client";
import { getDevAccount } from "@/infrastructure/db/dev-account";
import { getLearnerProfile } from "@/infrastructure/db/learning-repository";

export default async function HomePage() {
  await connection();
  const account = await getDevAccount();
  const profile = account ? await getLearnerProfile(db, account.id) : null;

  return (
    <LandingPage
      hasProfile={Boolean(profile)}
      fullName={account?.fullName}
      opdName={account?.opdName}
    />
  );
}
