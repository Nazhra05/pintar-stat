import type { FeedbackPayload, ValidationResult } from "@/domain/curriculum/types";

const VALID_CORRECTNESS_STATES: ReadonlySet<string> = new Set([
  "correct",
  "incorrect",
  "partial",
]);

const BANNED_FS_PRAISE_PATTERNS: ReadonlyArray<{ label: string; pattern: RegExp }> = [
  { label: "hebat", pattern: /\b(?:ter)?hebat\b/i },
  { label: "jenius", pattern: /\b(?:ke)?jenius(?:an)?\b/i },
  { label: "juara", pattern: /\bjuara\b/i },
  { label: "superstar", pattern: /\bsuperstar\b/i },
  { label: "top N%/persen", pattern: /\btop\s*\d+\s*(?:%|persen\b)/i },
  { label: "N% terbaik", pattern: /\b\d+\s*(?:%|persen)\s+terbaik\b/i },
  { label: "pintar", pattern: /\b(?:ter)?pintar\b/i },
  { label: "luar biasa", pattern: /\bluar[\s-]+biasa\b/i },
  { label: "peringkat teratas", pattern: /\bperingkat\s+teratas\b/i },
  { label: "kerja bagus", pattern: /\bkerja\s+bagus\b/i },
  { label: "cerdas", pattern: /\bcerdas\b/i },
  { label: "brilian", pattern: /\bbrilian\b/i },
  { label: "keren", pattern: /\bkeren\b/i },
  { label: "smart", pattern: /\bsmart\b/i },
  { label: "champion", pattern: /\bchampion\b/i },
];

const PEER_RANKING_PATTERNS: ReadonlyArray<{ label: string; pattern: RegExp }> = [
  {
    label: "comparative superior ranking",
    pattern:
      /\blebih\s+(?:baik|tinggi|unggul|cepat|hebat)\s+dari(?:pada)?\s+(?:opd|peserta|pegawai|staf|rekan|unit)\s+lain/i,
  },
  {
    label: "ordinal peer ranking",
    pattern:
      /\b(?:peringkat|ranking)\s+(?:(?:ke-?\s*)?\d+(?:\s+besar)?|pertama|kedua|ketiga|teratas|tertinggi)\b/i,
  },
  {
    label: "leaderboard mention",
    pattern: /\bpapan\s+peringkat\b/i,
  },
  {
    label: "above average comparison",
    pattern: /\bdi\s+atas\s+rata[\s-]+rata\b/i,
  },
  {
    label: "peer comparison phrasing",
    pattern:
      /\bdibanding(?:kan)?(?:\s+dengan)?\s+(?:peserta|opd|pegawai|staf|rekan|unit)\s+lain/i,
  },
  {
    label: "defeating peers phrasing",
    pattern: /\bmengalahkan\b.*\b(?:peserta|pegawai|opd|staf|rekan|unit)\b/i,
  },
];

const STANDING_COPY_HYGIENE: ReadonlyArray<{ label: string; pattern: RegExp }> = [
  { label: "disallowed middot character", pattern: /[\u00B7\u2022]/ },
  { label: "disallowed informal 'OPD-mu' phrasing", pattern: /opd-mu/i },
];

/**
 * Validates an IP-05 feedback payload for FT+FP+FR completeness, absence of
 * Self-level (FS) ego praise, absence of peer-ranking comparisons, and copy hygiene.
 */
export function validateFeedbackPayload(
  payload: FeedbackPayload,
): ValidationResult {
  const errors: string[] = [];

  if (
    typeof payload.correctness_state !== "string" ||
    !VALID_CORRECTNESS_STATES.has(payload.correctness_state)
  ) {
    errors.push(
      "correctness_state must be one of 'correct', 'incorrect', or 'partial'.",
    );
  }

  if (payload.validator_flag !== "NO_FS_PRAISE") {
    errors.push("validator_flag must be 'NO_FS_PRAISE'.");
  }

  const fields: Array<[keyof Pick<FeedbackPayload, "task_correction_ft" | "process_guidance_fp" | "self_regulation_fr">, string]> = [
    ["task_correction_ft", payload.task_correction_ft],
    ["process_guidance_fp", payload.process_guidance_fp],
    ["self_regulation_fr", payload.self_regulation_fr],
  ];

  for (const [fieldName, value] of fields) {
    if (typeof value !== "string" || value.trim().length === 0) {
      errors.push(`${fieldName} must not be empty or whitespace-only.`);
      continue;
    }

    for (const rule of BANNED_FS_PRAISE_PATTERNS) {
      if (rule.pattern.test(value)) {
        errors.push(`${fieldName} contains banned FS ego-praise token '${rule.label}'.`);
      }
    }

    for (const rule of PEER_RANKING_PATTERNS) {
      if (rule.pattern.test(value)) {
        errors.push(`${fieldName} contains banned comparative peer-ranking (${rule.label}).`);
      }
    }

    for (const rule of STANDING_COPY_HYGIENE) {
      if (rule.pattern.test(value)) {
        errors.push(`${fieldName} violates copy hygiene (${rule.label}).`);
      }
    }
  }

  return { ok: errors.length === 0, errors };
}

/**
 * Throws an Error when an IP-05 feedback payload fails deterministic validation.
 */
export function assertValidFeedbackPayload(payload: FeedbackPayload): void {
  const result = validateFeedbackPayload(payload);
  if (!result.ok) {
    throw new Error(`Invalid IP-05 FeedbackPayload: ${result.errors.join(" ")}`);
  }
}

const MODUL2_ERRATUM_PATTERNS: ReadonlyArray<{ label: string; pattern: RegExp }> = [
  { label: "berjalan dengan baik", pattern: /berjalan\s+(?:dengan\s+)?baik/i },
  { label: "tidak ada error", pattern: /tidak\s+ada\s+error/i },
  { label: "tanpa error", pattern: /\btanpa\s+error\b/i },
  {
    label: "fitur lengkap dan sesuai dengan kuesioner",
    pattern: /\bfitur\s+lengkap\s+dan\s+sesuai\s+(?:dengan\s+)?kuesioner\b/i,
  },
];

const UNNEGATED_CONTINUE_COLLECTION_PATTERN =
  /(?<!\b(?:jangan(?:lah)?|tidak\s+(?:boleh|dapat|diperbolehkan|diperkenankan)|belum\s+boleh|dilarang|hindari)\s+)\b(?:me)?lanjutkan\s+(?:pengumpulan|pendataan)\b/i;

/**
 * Validates Modul 2 Gate 1 Lampu Merah advisory copy to ensure the historical
 * Modul 2 L507 copy-paste erratum is quarantined and stop-and-escalate to
 * Sign-off Person is explicitly required.
 */
export function validateGate1Advisory(text: string): ValidationResult {
  const errors: string[] = [];

  if (typeof text !== "string" || text.trim().length === 0) {
    return {
      ok: false,
      errors: ["Gate 1 Lampu Merah advisory must not be empty."],
    };
  }

  for (const erratum of MODUL2_ERRATUM_PATTERNS) {
    if (erratum.pattern.test(text)) {
      errors.push(
        `Contains unquarantined Modul 2 L507 erratum wording ('${erratum.label}').`,
      );
    }
  }

  if (UNNEGATED_CONTINUE_COLLECTION_PATTERN.test(text)) {
    errors.push(
      "Gate 1 Lampu Merah must not allow continuing data collection.",
    );
  }

  if (!/\b(tahan|hentikan|stop)\b/i.test(text)) {
    errors.push(
      "Gate 1 Lampu Merah must explicitly require halting collection ('Tahan'/'Hentikan').",
    );
  }

  const hasSignOffPerson = /sign-?off\s+person/i.test(text);
  const hasEscalationOrApproval = /(eskalasi|persetujuan)/i.test(text);
  if (!hasSignOffPerson || !hasEscalationOrApproval) {
    errors.push(
      "Gate 1 Lampu Merah must require escalation or re-approval by the Sign-off Person.",
    );
  }

  for (const rule of STANDING_COPY_HYGIENE) {
    if (rule.pattern.test(text)) {
      errors.push(`Gate 1 advisory violates copy hygiene (${rule.label}).`);
    }
  }

  return { ok: errors.length === 0, errors };
}
