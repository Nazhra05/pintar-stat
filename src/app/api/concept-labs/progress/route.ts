import { NextResponse } from "next/server";
import {
  LabValidationError,
  loadParticipantLabSnapshot,
  recordLabCompletion,
} from "@/application/concept-lab/record-lab-completion";
import {
  DEMO_PARTICIPANT_EMAIL,
  DrizzleConceptLabRepository,
} from "@/infrastructure/db/concept-lab-repository";

export const dynamic = "force-dynamic";

const NO_STORE_HEADERS = {
  "Cache-Control": "no-store",
} as const;

/** Returns the persisted Concept Lab snapshot for the active demo participant. */
export async function GET() {
  try {
    const repository = new DrizzleConceptLabRepository();
    const snapshot = await loadParticipantLabSnapshot(
      repository,
      DEMO_PARTICIPANT_EMAIL,
    );
    return NextResponse.json(snapshot, {
      status: 200,
      headers: NO_STORE_HEADERS,
    });
  } catch {
    return NextResponse.json(
      { error: "Gagal memuat progres Concept Lab." },
      { status: 500, headers: NO_STORE_HEADERS },
    );
  }
}

/** Validates and persists a Concept Lab completion for the active demo participant. */
export async function POST(request: Request) {
  let rawBody: unknown;
  try {
    rawBody = await request.json();
  } catch {
    return NextResponse.json(
      { error: "Body JSON tidak valid." },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  if (!rawBody || typeof rawBody !== "object" || Array.isArray(rawBody)) {
    return NextResponse.json(
      { error: "Payload harus berupa objek JSON." },
      { status: 400, headers: NO_STORE_HEADERS },
    );
  }

  const body = rawBody as Record<string, unknown>;

  try {
    const repository = new DrizzleConceptLabRepository();
    const snapshot = await recordLabCompletion(repository, {
      userEmail: DEMO_PARTICIPANT_EMAIL,
      slug: body.slug as string,
      score: body.score as number,
      minutesSpent: body.minutesSpent as number | undefined,
    });

    return NextResponse.json(
      { ...snapshot, saved: true },
      { status: 200, headers: NO_STORE_HEADERS },
    );
  } catch (error) {
    if (error instanceof LabValidationError) {
      return NextResponse.json(
        { error: error.message },
        { status: 400, headers: NO_STORE_HEADERS },
      );
    }

    return NextResponse.json(
      { error: "Gagal menyimpan progres Concept Lab." },
      { status: 500, headers: NO_STORE_HEADERS },
    );
  }
}
