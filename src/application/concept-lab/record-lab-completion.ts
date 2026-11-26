import { getPilotLabBySlug } from "@/domain/concept-lab";

export type ConceptLabProgressStatus = "not_started" | "in_progress" | "completed";

export interface ConceptLabProgressEntry {
  readonly status: ConceptLabProgressStatus;
  readonly bestScore: number;
  readonly attemptCount: number;
  readonly completedAt: string | null;
}

export interface ParticipantLabSnapshot {
  readonly progressBySlug: Readonly<Record<string, ConceptLabProgressEntry>>;
  readonly activeDaysCount: number;
  readonly completedSlugs: readonly string[];
}

export interface RecordLabCompletionInput {
  readonly userEmail: string;
  readonly slug: string;
  readonly score: number;
  readonly minutesSpent?: number;
}

export interface ValidatedLabCompletion {
  readonly userEmail: string;
  readonly slug: string;
  readonly score: number;
  readonly minutesSpent: number;
}

export interface ConceptLabProgressRepository {
  recordCompletion(input: ValidatedLabCompletion): Promise<ParticipantLabSnapshot>;
  getSnapshot(userEmail: string): Promise<ParticipantLabSnapshot>;
}

/** Domain validation error thrown when Concept Lab completion inputs are invalid. */
export class LabValidationError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "LabValidationError";
  }
}

const DEFAULT_MINUTES_SPENT = 4;

function normalizeEmail(userEmail: string): string {
  if (typeof userEmail !== "string" || userEmail.trim().length === 0) {
    throw new LabValidationError("Email peserta wajib diisi.");
  }
  return userEmail.trim();
}

/** Validates and persists a Concept Lab completion, returning the updated participant snapshot. */
export async function recordLabCompletion(
  repository: ConceptLabProgressRepository,
  input: RecordLabCompletionInput,
): Promise<ParticipantLabSnapshot> {
  const userEmail = normalizeEmail(input.userEmail);

  const slug = typeof input.slug === "string" ? input.slug.trim() : "";
  if (!slug || !getPilotLabBySlug(slug)) {
    throw new LabValidationError("Slug Concept Lab tidak terdaftar.");
  }

  if (
    typeof input.score !== "number" ||
    !Number.isFinite(input.score) ||
    !Number.isInteger(input.score) ||
    input.score < 0 ||
    input.score > 100
  ) {
    throw new LabValidationError("Skor harus berupa bilangan bulat antara 0 hingga 100.");
  }

  const minutesSpent =
    input.minutesSpent === undefined ? DEFAULT_MINUTES_SPENT : input.minutesSpent;
  if (
    typeof minutesSpent !== "number" ||
    !Number.isFinite(minutesSpent) ||
    !Number.isInteger(minutesSpent) ||
    minutesSpent < 1 ||
    minutesSpent > 30
  ) {
    throw new LabValidationError(
      "Durasi belajar (minutesSpent) harus berupa bilangan bulat antara 1 hingga 30.",
    );
  }

  return repository.recordCompletion({
    userEmail,
    slug,
    score: input.score,
    minutesSpent,
  });
}

/** Loads the persisted Concept Lab progress snapshot for a participant email. */
export async function loadParticipantLabSnapshot(
  repository: ConceptLabProgressRepository,
  userEmail: string,
): Promise<ParticipantLabSnapshot> {
  const normalizedEmail = normalizeEmail(userEmail);
  return repository.getSnapshot(normalizedEmail);
}
