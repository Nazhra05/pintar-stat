import { assertValidFeedbackPayload } from "@/domain/assessment/feedback-validator";
import type { FeedbackPayload } from "@/domain/curriculum/types";

export type YamaneValidationErrorCode =
  | "INVALID_POPULATION"
  | "INVALID_MARGIN_OF_ERROR"
  | "INVALID_RESPONSE_RATE";

export interface YamaneCalculationInput {
  populationN: number;
  marginOfError: number;
  responseRate?: number;
}

export type YamaneCalculationResult =
  | {
      ok: false;
      errorCode: YamaneValidationErrorCode;
      error: string;
    }
  | {
      ok: true;
      populationN: number;
      marginOfError: number;
      responseRate: number;
      unroundedSampleSize: number;
      baseSampleSize: number;
      adjustedSampleSize: number;
      samplingFractionPercent: number;
      isHighMarginWarning: boolean;
      feedback: FeedbackPayload;
    };

export type RseReliabilityTier = "aman" | "hati_hati" | "tidak_andal";

export interface RseClassificationInput {
  estimate: number;
  standardError: number;
}

export type RseClassificationResult =
  | {
      ok: false;
      error: string;
    }
  | {
      ok: true;
      estimate: number;
      standardError: number;
      rsePercent: number;
      tier: RseReliabilityTier;
      tierLabel: string;
      ci95Lower: number;
      ci95Upper: number;
      feedback: FeedbackPayload;
    };

export type BigData533CriterionId =
  | "formal_policy"
  | "technical_sop"
  | "dedicated_team"
  | "quality_evaluation"
  | "public_output_review";

export interface BigData533CriterionMeta {
  id: BigData533CriterionId;
  order: 1 | 2 | 3 | 4 | 5;
  title: string;
  description: string;
}

export const BIG_DATA_533_CRITERIA: readonly BigData533CriterionMeta[] = [
  {
    id: "formal_policy",
    order: 1,
    title: "Kebijakan Resmi Pemanfaatan Big Data",
    description:
      "Tersedia kebijakan formal instansi/Pemda yang mengatur pengembangan dan pemanfaatan Big Data.",
  },
  {
    id: "technical_sop",
    order: 2,
    title: "SOP / Pedoman Teknis Metodologi",
    description:
      "Tersedia SOP baku pemrosesan, validasi, dan metodologi pengolahan sumber data modern.",
  },
  {
    id: "dedicated_team",
    order: 3,
    title: "Unit / Fungsi / Tim Khusus Pengelola",
    description:
      "Tersedia SK atau penugasan unit/tim khusus yang mengelola pengumpulan dan pengolahan Big Data.",
  },
  {
    id: "quality_evaluation",
    order: 4,
    title: "Laporan Evaluasi & Penjaminan Kualitas (QA)",
    description:
      "Tersedia laporan QA terdokumentasi termasuk antisipasi bias representasi pengguna platform.",
  },
  {
    id: "public_output_review",
    order: 5,
    title: "Produk Statistik Publik & Reviu Berkala",
    description:
      "Tersedia keluaran statistik Big Data untuk umum disertai bukti reviu berkala dan tindak lanjut.",
  },
];

export interface BigData533Input {
  hasFormalPolicy: boolean;
  hasTechnicalSop: boolean;
  hasDedicatedTeam: boolean;
  hasQualityEvaluation: boolean;
  hasPublicOutputAndReview: boolean;
}

export interface BigData533EvaluationResult {
  metCount: number;
  totalCriteria: 5;
  isEligibleLevel3Plus: boolean;
  maxRealisticLevel: 1 | 2 | 4;
  missingCriteria: readonly BigData533CriterionMeta[];
  feedback: FeedbackPayload;
}

export interface SurveyPrecisionPreset {
  presetId: string;
  label: string;
  populationN: number;
  marginOfError: number;
  responseRate: number;
  estimate: number;
  standardError: number;
}

export const SURVEY_PRECISION_PRESETS: readonly SurveyPrecisionPreset[] = [
  {
    presetId: "umkm-2400",
    label: "Survei Omzet UMKM (N=2.400, e=5%, r=90%)",
    populationN: 2400,
    marginOfError: 0.05,
    responseRate: 0.9,
    estimate: 18500000,
    standardError: 1950000,
  },
  {
    presetId: "distan-3800",
    label: "Survei GKP Distan (N=3.800, e=5%, r=90%)",
    populationN: 3800,
    marginOfError: 0.05,
    responseRate: 0.9,
    estimate: 5.4,
    standardError: 1.75,
  },
  {
    presetId: "kecamatan-kecil",
    label: "Sampel Terlalu Kecil (RSE > 50%)",
    populationN: 600,
    marginOfError: 0.15,
    responseRate: 0.85,
    estimate: 12.4,
    standardError: 7.2,
  },
];

function buildFeedback(payload: FeedbackPayload): FeedbackPayload {
  assertValidFeedbackPayload(payload);
  return payload;
}

/**
 * Computes verified Yamane (1967) sample size: n0 = ceil(N / (1 + N * e^2)),
 * optionally adjusted for expected response rate r in (0, 1].
 */
export function calculateYamaneSampleSize(
  input: YamaneCalculationInput,
): YamaneCalculationResult {
  const { populationN, marginOfError } = input;
  const responseRate = input.responseRate ?? 1;

  if (!Number.isFinite(populationN) || populationN <= 0) {
    return {
      ok: false,
      errorCode: "INVALID_POPULATION",
      error: "Populasi sasaran (N) harus berupa angka positif lebih dari 0.",
    };
  }

  if (!Number.isFinite(marginOfError) || marginOfError <= 0 || marginOfError >= 1) {
    return {
      ok: false,
      errorCode: "INVALID_MARGIN_OF_ERROR",
      error:
        "Batas toleransi kesalahan (e) harus berada di antara 0 dan 1 (misal 0.05 untuk 5%).",
    };
  }

  if (!Number.isFinite(responseRate) || responseRate <= 0 || responseRate > 1) {
    return {
      ok: false,
      errorCode: "INVALID_RESPONSE_RATE",
      error:
        "Perkiraan tingkat respons (r) harus lebih dari 0 dan maksimal 1.0 (100%).",
    };
  }

  const denominator = 1 + populationN * marginOfError * marginOfError;
  const unroundedSampleSize = populationN / denominator;
  const baseSampleSize = Math.ceil(unroundedSampleSize);
  const adjustedSampleSize = Math.ceil(baseSampleSize / responseRate);
  const samplingFractionPercent = Number(
    ((Math.min(adjustedSampleSize, populationN) / populationN) * 100).toFixed(2),
  );
  const isHighMarginWarning = marginOfError > 0.1;

  const feedback = buildFeedback(
    isHighMarginWarning
      ? {
          correctness_state: "partial",
          task_correction_ft: `Perhitungan Yamane menghasilkan n0 = ${baseSampleSize} (n akhir = ${adjustedSampleSize} pada tingkat respons ${Math.round(
            responseRate * 100,
          )}%), namun batas kesalahan e = ${(marginOfError * 100).toFixed(
            1,
          )}% melampaui rentang lazim 5% sampai 10% pada selang kepercayaan 95%.`,
          process_guidance_fp:
            "Uji kembali kompromi biaya dan presisi pada rancangan sampel di MS-Keg, pastikan kerangka sampel (List Frame) mutakhir, dan ajukan ke ROMANTIK sebelum pencacahan (5.2.1).",
          self_regulation_fr:
            "Apakah tingkat kesalahan di atas masih dapat diterima oleh pimpinan OPD untuk pengambilan keputusan kabupaten atau kecamatan?",
          validator_flag: "NO_FS_PRAISE",
        }
      : {
          correctness_state: "correct",
          task_correction_ft: `Tepat: rumus Yamane (1967) untuk N = ${populationN} dan e = ${(
            marginOfError * 100
          ).toFixed(1)}% menghasilkan n0 = ${baseSampleSize} responden, dan dengan antisipasi respons ${Math.round(
            responseRate * 100,
          )}% dibutuhkan ${adjustedSampleSize} unit sampel.`,
          process_guidance_fp:
            "Cantumkan ukuran sampel, kerangka daftar populasi, teknik sampling probabilistik (SRS/Systematic/PPS), dan nomor rekomendasi ROMANTIK pada MS-Keg sebelum pelatihan petugas (JA-01).",
          self_regulation_fr:
            "Periksa daftar populasi (List Frame) survei OPD Anda: apakah seluruh unit usaha atau responden masih aktif sehingga bebas dari coverage error?",
          validator_flag: "NO_FS_PRAISE",
        },
  );

  return {
    ok: true,
    populationN,
    marginOfError,
    responseRate,
    unroundedSampleSize: Number(unroundedSampleSize.toFixed(4)),
    baseSampleSize,
    adjustedSampleSize,
    samplingFractionPercent,
    isHighMarginWarning,
    feedback,
  };
}

/**
 * Classifies Relative Standard Error (RSE = (SE / estimate) * 100) into
 * Aman (<=25%), Hati-hati (25-50%), or Tidak Andal (>50%).
 */
export function classifyRseReliability(
  input: RseClassificationInput,
): RseClassificationResult {
  const { estimate, standardError } = input;

  if (!Number.isFinite(estimate) || estimate <= 0) {
    return {
      ok: false,
      error: "Nilai estimasi harus berupa angka positif lebih dari 0.",
    };
  }

  if (!Number.isFinite(standardError) || standardError < 0) {
    return {
      ok: false,
      error: "Standard Error (SE) tidak boleh negatif atau bukan angka.",
    };
  }

  const rsePercent = Number(((standardError / estimate) * 100).toFixed(2));
  const ci95Lower = Number((estimate - 1.96 * standardError).toFixed(4));
  const ci95Upper = Number((estimate + 1.96 * standardError).toFixed(4));

  if (rsePercent <= 25) {
    return {
      ok: true,
      estimate,
      standardError,
      rsePercent,
      tier: "aman",
      tierLabel: "Aman (Andal)",
      ci95Lower,
      ci95Upper,
      feedback: buildFeedback({
        correctness_state: "correct",
        task_correction_ft: `Aman: RSE sebesar ${rsePercent}% berada pada batas <= 25% sehingga estimasi cukup andal untuk dipublikasikan bersama catatan SE dan selang kepercayaan 95% (2.2.1).`,
        process_guidance_fp:
          "Sertakan nilai penimbang (weight), Standard Error, RSE, dan Confidence Interval 95% di metadata kegiatan MS-Keg pada INDAH dan Portal SDI (JA-03).",
        self_regulation_fr:
          "Apakah laporan survei OPD Anda selama ini sudah menampilkan ukuran presisi RSE dan batas bawah-atas selang kepercayaan 95%?",
        validator_flag: "NO_FS_PRAISE",
      }),
    };
  }

  if (rsePercent <= 50) {
    return {
      ok: true,
      estimate,
      standardError,
      rsePercent,
      tier: "hati_hati",
      tierLabel: "Hati-hati (Presisi Sedang)",
      ci95Lower,
      ci95Upper,
      feedback: buildFeedback({
        correctness_state: "partial",
        task_correction_ft: `Hati-hati: RSE sebesar ${rsePercent}% berada di rentang 25% < RSE <= 50%, menandakan variasi sampel cukup lebar sehingga wajib diberi catatan peringatan keterbatasan presisi (2.2.1).`,
        process_guidance_fp:
          "Tambahkan tanda peringatan pada tabel publikasi, pertimbangkan penggabungan kategori atau wilayah lebih luas, dan periksa kembali rancangan penimbang serta Design Effect (Deff).",
        self_regulation_fr:
          "Pada level kecamatan mana sampel survei Anda terlalu sedikit sehingga RSE menembus 25%?",
        validator_flag: "NO_FS_PRAISE",
      }),
    };
  }

  return {
    ok: true,
    estimate,
    standardError,
    rsePercent,
    tier: "tidak_andal",
    tierLabel: "Tidak Andal (Tahan Rilis)",
    ci95Lower,
    ci95Upper,
    feedback: buildFeedback({
      correctness_state: "incorrect",
      task_correction_ft: `Tidak Andal: RSE sebesar ${rsePercent}% melampaui 50%, sehingga angka estimasi tidak presisi dan berisiko menyesatkan bila dirilis pada level disagregasi ini (2.2.1).`,
      process_guidance_fp:
        "Tahan publikasi untuk rincian sel kecil tersebut, agregasikan ke tingkat kabupaten atau kelompok lebih besar, atau perbesar ukuran sampel pada siklus survei berikutnya.",
      self_regulation_fr:
        "Pernahkah OPD Anda memaksakan penyajian angka sampai tingkat desa dari ukuran sampel kecil tanpa memeriksa nilai RSE terlebih dahulu?",
      validator_flag: "NO_FS_PRAISE",
    }),
  };
}

/**
 * Evaluates the 5 cumulative EPSS 5.3.3 Big Data readiness criteria.
 */
export function evaluateBigDataReadiness533(
  input: BigData533Input,
): BigData533EvaluationResult {
  const statusByCriterion: Record<BigData533CriterionId, boolean> = {
    formal_policy: input.hasFormalPolicy,
    technical_sop: input.hasTechnicalSop,
    dedicated_team: input.hasDedicatedTeam,
    quality_evaluation: input.hasQualityEvaluation,
    public_output_review: input.hasPublicOutputAndReview,
  };

  const missingCriteria = BIG_DATA_533_CRITERIA.filter(
    (item) => !statusByCriterion[item.id],
  );
  const metCount = BIG_DATA_533_CRITERIA.length - missingCriteria.length;
  const isEligibleLevel3Plus = metCount === 5;
  const maxRealisticLevel: 1 | 2 | 4 =
    metCount === 5 ? 4 : metCount >= 2 ? 2 : 1;

  const feedback = buildFeedback(
    isEligibleLevel3Plus
      ? {
          correctness_state: "correct",
          task_correction_ft:
            "Memenuhi 5 syarat kumulatif 5.3.3: kebijakan resmi, SOP metodologi, tim pengelola khusus, laporan penjaminan kualitas (QA), dan produk statistik publik beserta reviu berkala telah lengkap.",
          process_guidance_fp:
            "Unggah kelima berkas dukung berantai tersebut di SIMBATIK melalui daftar periksa JA-07 dan arsipkan bukti evaluasi bias representasi platform.",
          self_regulation_fr:
            "Pastikan hasil reviu berkala tahunan mencantumkan tindak lanjut konkret agar klaim siap naik hingga Level 4 atau 5 saat verifikasi TPB.",
          validator_flag: "NO_FS_PRAISE",
        }
      : {
          correctness_state: metCount >= 2 ? "partial" : "incorrect",
          task_correction_ft: `Baru terpenuhi ${metCount} dari 5 syarat kumulatif Big Data (5.3.3); kekurangan pada ${missingCriteria
            .map((item) => item.title)
            .join(
              ", ",
            )} menahan skor maksimal di Level ${maxRealisticLevel} saat verifikasi TPB.`,
          process_guidance_fp:
            "Gunakan daftar periksa JA-07 untuk melengkapi seluruh 5 syarat kumulatif sebelum mengklaim Level 3 ke atas, atau fokuskan prioritas pembenahan pada 71% indikator inti Kompromin (Domain 1-3) terlebih dahulu.",
          self_regulation_fr:
            "Jika instansi Anda memiliki dasbor media sosial atau sensor, dokumen SOP dan laporan QA mana yang belum disahkan secara resmi?",
          validator_flag: "NO_FS_PRAISE",
        },
  );

  return {
    metCount,
    totalCriteria: 5,
    isEligibleLevel3Plus,
    maxRealisticLevel,
    missingCriteria,
    feedback,
  };
}
