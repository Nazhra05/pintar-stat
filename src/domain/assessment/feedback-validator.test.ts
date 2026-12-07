import { describe, expect, it } from "vitest";
import type { FeedbackPayload } from "@/domain/curriculum/types";
import {
  assertValidFeedbackPayload,
  validateFeedbackPayload,
  validateGate1Advisory,
} from "@/domain/assessment/feedback-validator";

const VALID_FEEDBACK: FeedbackPayload = {
  correctness_state: "incorrect",
  task_correction_ft:
    "Keliru: mengisi angka 0 pada Puskesmas yang belum melapor mencampuradukkan nol riil dengan non-respons pada GSBPM 4.4 dan melanggar EPSS 2.2.1 serta 2.5.1.",
  process_guidance_fp:
    "Jalankan langkah Gate 2 pada JA-05: pisahkan kolom status_laporan_unit = BELUM_LAPOR dari nilai numerik sebelum menjumlahkan rekapitulasi.",
  self_regulation_fr:
    "Periksa berkas rekapitulasi Excel terbaru di unit kerja Anda: kolom status mana yang mencegah sel kosong berubah menjadi angka nol?",
  validator_flag: "NO_FS_PRAISE",
};

describe("IP-05 Deterministic FT + FP + FR Feedback Validator", () => {
  it("accepts a complete FT + FP + FR feedback payload without FS praise or peer ranking", () => {
    expect(validateFeedbackPayload(VALID_FEEDBACK)).toEqual({
      ok: true,
      errors: [],
    });
    expect(() => assertValidFeedbackPayload(VALID_FEEDBACK)).not.toThrow();
  });

  it("rejects empty or whitespace-only FT, FP, or FR fields", () => {
    const emptyCases: Array<[keyof FeedbackPayload, string]> = [
      ["task_correction_ft", ""],
      ["task_correction_ft", "   \t\n "],
      ["process_guidance_fp", ""],
      ["process_guidance_fp", "   "],
      ["self_regulation_fr", ""],
      ["self_regulation_fr", "\n  "],
    ];

    for (const [field, blankValue] of emptyCases) {
      const broken: FeedbackPayload = {
        ...VALID_FEEDBACK,
        [field]: blankValue,
      };
      const result = validateFeedbackPayload(broken);
      expect(result.ok).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
      expect(() => assertValidFeedbackPayload(broken)).toThrow();
    }
  });

  it("rejects all banned FS ego-praise strings case-insensitively across FT, FP, and FR", () => {
    const bannedTokens = [
      "Hebat!",
      "JENIUS sekali",
      "Anda Juara",
      "Superstar data",
      "Masuk TOP 10%",
      "Kamu Pintar dalam hal ini",
      "Luar Biasa!",
      "Peringkat Teratas minggu ini",
    ];

    for (const token of bannedTokens) {
      const payloadWithPraise: FeedbackPayload = {
        ...VALID_FEEDBACK,
        task_correction_ft: `${token} ${VALID_FEEDBACK.task_correction_ft}`,
      };
      const result = validateFeedbackPayload(payloadWithPraise);
      expect(result.ok).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
      expect(() => assertValidFeedbackPayload(payloadWithPraise)).toThrow();

      const praiseInProcess: FeedbackPayload = {
        ...VALID_FEEDBACK,
        process_guidance_fp: `${VALID_FEEDBACK.process_guidance_fp} (${token})`,
      };
      expect(validateFeedbackPayload(praiseInProcess).ok).toBe(false);

      const praiseInReflection: FeedbackPayload = {
        ...VALID_FEEDBACK,
        self_regulation_fr: `${VALID_FEEDBACK.self_regulation_fr} - ${token}`,
      };
      expect(validateFeedbackPayload(praiseInReflection).ok).toBe(false);
    }
  });

  it("rejects comparative peer-ranking wording", () => {
    const peerRankingStatements = [
      "Skor Anda lebih baik dari OPD lain pada evaluasi ini.",
      "Hasil Anda berada di peringkat ke-1 dibanding peserta lain.",
      "Anda mengalahkan sebagian besar pegawai OPD lainnya.",
    ];

    for (const phrase of peerRankingStatements) {
      const payload: FeedbackPayload = {
        ...VALID_FEEDBACK,
        task_correction_ft: `${VALID_FEEDBACK.task_correction_ft} ${phrase}`,
      };
      const result = validateFeedbackPayload(payload);
      expect(result.ok).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
      expect(() => assertValidFeedbackPayload(payload)).toThrow();
    }
  });

  it("rejects invalid validator_flag and invalid correctness_state at runtime", () => {
    const validCorrect: FeedbackPayload = {
      ...VALID_FEEDBACK,
      correctness_state: "correct",
    };
    const validPartial: FeedbackPayload = {
      ...VALID_FEEDBACK,
      correctness_state: "partial",
    };
    expect(validateFeedbackPayload(validCorrect)).toEqual({ ok: true, errors: [] });
    expect(validateFeedbackPayload(validPartial)).toEqual({ ok: true, errors: [] });

    const invalidFlag = {
      ...VALID_FEEDBACK,
      validator_flag: "ALLOW_PRAISE",
    } as unknown as FeedbackPayload;
    const flagResult = validateFeedbackPayload(invalidFlag);
    expect(flagResult.ok).toBe(false);
    expect(flagResult.errors.length).toBeGreaterThan(0);
    expect(() => assertValidFeedbackPayload(invalidFlag)).toThrow();

    const invalidState = {
      ...VALID_FEEDBACK,
      correctness_state: "unknown",
    } as unknown as FeedbackPayload;
    const stateResult = validateFeedbackPayload(invalidState);
    expect(stateResult.ok).toBe(false);
    expect(stateResult.errors.length).toBeGreaterThan(0);
    expect(() => assertValidFeedbackPayload(invalidState)).toThrow();
  });

  it("rejects whitespace, hyphenated, affixed, and subtle FS ego-praise variants", () => {
    const bypassPraiseTokens = [
      "Top 10 %",
      "top 10 persen",
      "top 5%",
      "10% terbaik",
      "luar-biasa",
      "terhebat",
      "terpintar",
      "kejeniusan",
      "kerja bagus",
      "cerdas",
      "brilian",
      "keren",
      "smart",
      "champion",
    ];

    for (const token of bypassPraiseTokens) {
      const payload: FeedbackPayload = {
        ...VALID_FEEDBACK,
        process_guidance_fp: `${VALID_FEEDBACK.process_guidance_fp} ${token}`,
      };
      const result = validateFeedbackPayload(payload);
      expect(result.ok).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
      expect(() => assertValidFeedbackPayload(payload)).toThrow();
    }
  });

  it("rejects expanded peer-ranking bypass variants", () => {
    const expandedPeerRankingPhrases = [
      "Anda meraih peringkat 1 hari ini.",
      "Masuk peringkat 3 besar di antara peserta.",
      "Menjadi peringkat pertama pada sesi ini.",
      "Mencapai ranking 1 pada modul ini.",
      "Lihat posisi Anda di papan peringkat.",
      "Lebih tinggi dibandingkan dengan peserta lain.",
      "Skor lebih tinggi dari peserta lain.",
      "Capaian lebih unggul daripada OPD lain.",
      "Hasil Anda lebih tinggi dari rekan lain.",
      "Performa lebih unggul dari unit lain.",
      "Nilai Anda berada di atas rata-rata.",
    ];

    for (const phrase of expandedPeerRankingPhrases) {
      const payload: FeedbackPayload = {
        ...VALID_FEEDBACK,
        self_regulation_fr: `${VALID_FEEDBACK.self_regulation_fr} ${phrase}`,
      };
      const result = validateFeedbackPayload(payload);
      expect(result.ok).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
      expect(() => assertValidFeedbackPayload(payload)).toThrow();
    }
  });

  it("rejects middot characters and informal 'OPD-mu' copy in feedback strings", () => {
    const hygieneViolations = [
      "Periksa kolom status · verifikasi ulang.",
      "Periksa kolom status • verifikasi ulang.",
      "Sesuaikan format di OPD-mu sebelum unggah.",
    ];

    for (const violation of hygieneViolations) {
      const payload: FeedbackPayload = {
        ...VALID_FEEDBACK,
        task_correction_ft: `${VALID_FEEDBACK.task_correction_ft} ${violation}`,
      };
      const result = validateFeedbackPayload(payload);
      expect(result.ok).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
      expect(() => assertValidFeedbackPayload(payload)).toThrow();
    }
  });
});

describe("Modul 2 Gate 1 Lampu Merah erratum quarantine validator", () => {
  it("rejects unquarantined Modul 2 L507 erratum wording", () => {
    const erratumTexts = [
      "Lampu Merah: Aplikasi berjalan dengan baik, tidak ada error selama uji coba.",
      "Gate 1 Lampu Merah - Berjalan dengan baik, tidak ada error.",
      "",
    ];

    for (const text of erratumTexts) {
      const result = validateGate1Advisory(text);
      expect(result.ok).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    }
  });

  it("rejects Gate 1 Lampu Merah advisory missing stop-and-escalate Sign-off Person action", () => {
    const incompleteAdvisory =
      "Lampu Merah: Ditemukan error rumus pada templat, lanjutkan pengumpulan sambil diperbaiki nanti.";
    const result = validateGate1Advisory(incompleteAdvisory);
    expect(result.ok).toBe(false);
    expect(result.errors.length).toBeGreaterThan(0);
  });

  it("accepts corrected Gate 1 Lampu Merah stop-and-escalate Sign-off Person wording", () => {
    const correctedAdvisory =
      "Lampu Merah: Toleransi terlampaui karena ditemukan error rumus dan kolom tidak sesuai SDSN. Tahan pengumpulan, jalankan aksi perbaikan instrumen, dan lakukan eskalasi ke Sign-off Person sebelum diedarkan.";
    expect(validateGate1Advisory(correctedAdvisory)).toEqual({
      ok: true,
      errors: [],
    });
  });

  it("rejects second verbatim Modul 2 L507 erratum clauses ('tanpa error' and 'fitur lengkap dan sesuai dengan kuesioner')", () => {
    const erratumClauses = [
      "Lampu Merah: Tahan pengumpulan, fitur lengkap dan sesuai dengan kuesioner, eskalasi ke Sign-off Person.",
      "Lampu Merah: Hentikan pengumpulan, aplikasi tanpa error, eskalasi ke Sign-off Person.",
    ];

    for (const text of erratumClauses) {
      const result = validateGate1Advisory(text);
      expect(result.ok).toBe(false);
      expect(result.errors.length).toBeGreaterThan(0);
    }
  });

  it("enforces each Gate 1 guard independently without false-positiving on negated continuation instructions", () => {
    const missingOnlyHaltVerb =
      "Lampu Merah: Ditemukan error rumus pada instrumen. Lakukan eskalasi ke Sign-off Person sebelum diedarkan.";
    const haltResult = validateGate1Advisory(missingOnlyHaltVerb);
    expect(haltResult.ok).toBe(false);
    expect(haltResult.errors.length).toBe(1);

    const missingOnlySignOffPerson =
      "Lampu Merah: Ditemukan error rumus pada instrumen. Tahan pengumpulan dan lakukan eskalasi segera.";
    const signOffResult = validateGate1Advisory(missingOnlySignOffPerson);
    expect(signOffResult.ok).toBe(false);
    expect(signOffResult.errors.length).toBe(1);

    const unnegatedContinueVariants = [
      "Lampu Merah: Hentikan modul lama, namun lanjutkan pendataan sebelum eskalasi ke Sign-off Person.",
      "Lampu Merah: Tahan modul ini sambil melanjutkan pengumpulan dan lakukan eskalasi ke Sign-off Person.",
      "Lampu Merah: Tahan modul ini sambil melanjutkan pendataan dan tunggu persetujuan Sign-off Person.",
    ];
    for (const text of unnegatedContinueVariants) {
      const res = validateGate1Advisory(text);
      expect(res.ok).toBe(false);
      expect(res.errors.length).toBe(1);
    }

    const validNegatedJangan =
      "Lampu Merah: Ditemukan error rumus pada instrumen. Tahan dan jangan lanjutkan pengumpulan, lakukan eskalasi ke Sign-off Person.";
    expect(validateGate1Advisory(validNegatedJangan)).toEqual({
      ok: true,
      errors: [],
    });

    const validNegatedTidakBoleh =
      "Lampu Merah: Ditemukan error rumus pada instrumen. Hentikan proses dan tidak boleh melanjutkan pengumpulan sebelum persetujuan Sign-off Person.";
    expect(validateGate1Advisory(validNegatedTidakBoleh)).toEqual({
      ok: true,
      errors: [],
    });

    const gate1HygieneViolation =
      "Lampu Merah: Tahan pengumpulan · eskalasi ke Sign-off Person di OPD-mu.";
    const hygieneResult = validateGate1Advisory(gate1HygieneViolation);
    expect(hygieneResult.ok).toBe(false);
    expect(hygieneResult.errors.length).toBeGreaterThanOrEqual(2);
  });
});
