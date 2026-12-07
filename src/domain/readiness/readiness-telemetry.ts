import {
  LEARNING_MODULES,
  LEARNING_OBJECTIVES,
  MISCONCEPTIONS,
} from "@/domain/curriculum/registry";
import type { ModuleId } from "@/domain/curriculum/types";

export const MIN_COHORT_PRIVACY_THRESHOLD = 3;

export const DEC_008_STRUCTURAL_NOTICE =
  "Kesiapan modul dan bukti dukung teknis di platform ini mengukur peningkatan kapabilitas staf serta kerapian dokumen kerja OPD (Kirkpatrick Level 2-3). Kenaikan skor Indeks Pembangunan Statistik (IPS) Daerah secara menyeluruh (Level 4) tetap mensyaratkan keputusan struktural di luar jangkauan diklat: penegakan Perkada SDI / SK Tim, perlindungan anggaran APBD, pemenuhan formasi JF Statistisi, kendali serah terima saat mutasi (JA-01), dan keselarasan sistem pusat (INDAH <-> SIPD-RI e-Walidata).";

export type CohortPathwayMode = "novice" | "intermediate" | "bypass" | "executive";
export type TelemetrySpacedWave = "H7" | "H21" | "H60";

export interface SpacedItemTelemetry {
  wave: TelemetrySpacedWave | "H0" | string;
  firstAttemptCorrect: boolean;
  remediated: boolean;
}

export interface Portfolio3BTelemetry {
  totalScore: number;
  privacyCriteriaScore: number;
  privacyFailGatePassed: boolean;
  coachingClinicSessionsAttended: number;
}

export interface CohortLearnerTelemetryRecord {
  learnerKey: string;
  pathwayMode: CohortPathwayMode | string;
  flaggedMisconceptions: readonly string[];
  spacedItems: readonly SpacedItemTelemetry[];
  capstone3AScore: number | null;
  portfolio3B: Portfolio3BTelemetry | null;
}

export interface Tier4TransferLogRecord {
  opdSlug: string;
  measurementWindow: string;
  firstPassWalidataRate: number;
  log44Complete: boolean;
  arcPublished: boolean;
  annualReviewMinutesDate: string | null;
  mutasiHandoverExecuted: boolean;
}

export interface CohortReadinessInput {
  cohortId: string;
  opdLabel: string;
  learners: readonly CohortLearnerTelemetryRecord[];
  transferLogs: readonly Tier4TransferLogRecord[];
}

export interface MisconceptionHotspot {
  misconceptionId: string;
  claimSummary: string;
  correctionSummary: string;
  affectedCount: number;
  prevalenceRate: number;
}

export interface WaveRetentionSummary {
  wave: TelemetrySpacedWave;
  label: string;
  totalAttempts: number;
  firstAttemptCorrectCount: number;
  remediatedCount: number;
  firstAttemptAccuracyRate: number;
  remediationRate: number;
}

export interface StructuralAttributionNotice {
  code: "DEC-008";
  text: string;
  dismissible: false;
}

export interface CohortReadinessSnapshot {
  cohortId: string;
  opdLabel: string;
  distinctLearnerCount: number;
  minPrivacyThreshold: number;
  cohortMetricsSuppressed: boolean;
  hotspotsSuppressed: boolean;
  privacyExplanation: string;
  structuralNotice: StructuralAttributionNotice;
  tier1: {
    totalAssessed: number;
    pathwaySplit: Record<CohortPathwayMode, number> | null;
    misconceptionHotspots: MisconceptionHotspot[];
    suppressedSmallCellCount: number;
  };
  tier2: {
    waves: WaveRetentionSummary[];
    overallRemediationRatePercent: number | null;
  };
  tier3: {
    capstone3APassedCount: number | null;
    portfolio3BPassedCount: number | null;
    privacyGateFailedCount: number | null;
    coachingClinicCompletedCount: number | null;
    jp20EligibleCount: number | null;
  };
  tier4: {
    measurementWindowLabel: string;
    totalOpdRecords: number;
    firstPassWalidataRate: number;
    log44CompleteRate: number;
    arcPublishedRate: number;
    annualReviewMinutesRate: number;
    mutasiHandoverRate: number;
  };
}

export interface CoachingClinicSegment {
  minuteRange: string;
  durationMinutes: number;
  title: string;
  facilitatorAction: string;
  linkedJobAids: readonly string[];
  targetMisconceptions: readonly string[];
}

export interface CoachingClinicAgenda {
  formatCode: "Format C";
  title: string;
  opdLabel: string;
  totalDurationMinutes: 90;
  usesHotspots: boolean;
  privacyNote: string;
  segments: readonly CoachingClinicSegment[];
  structuralNotice: StructuralAttributionNotice;
}

export type PersonalModuleStatusLabel =
  | "Selesai"
  | "Perlu Tinjau"
  | "Dilewati via Bypass"
  | "Belum Mulai";

export interface PersonalModuleProgressInput {
  moduleId: string;
  status: string;
}

export interface PersonalMasteryInput {
  pathwayMode: string;
  runsSurvey: boolean;
  moduleProgress: readonly PersonalModuleProgressInput[];
  flaggedMisconceptions: readonly string[];
  tier3AScore: number | null;
  tier3BScore: number | null;
  tier3BPrivacyScore: number | null;
  coachingClinicSessionsAttended: number;
}

export interface PersonalModuleChecklistItem {
  moduleId: ModuleId;
  title: string;
  estJp: number;
  status: PersonalModuleStatusLabel;
  isSurveyBranch: boolean;
  linkedMisconceptions: readonly string[];
}

export interface PersonalJpBreakdown {
  formal10PercentJp: number;
  social20PercentJp: number;
  workplace70PercentJp: number;
  totalJpEarned: number;
  targetTotalJp: 20;
}

export interface PersonalMasterySummary {
  pathwayMode: CohortPathwayMode;
  runsSurvey: boolean;
  modules: readonly PersonalModuleChecklistItem[];
  tier3APassed: boolean;
  tier3BPassed: boolean;
  privacyGatePassed: boolean;
  coachingClinicPassed: boolean;
  jp20Eligible: boolean;
  jpBreakdown: PersonalJpBreakdown;
  missingRequirements: readonly string[];
}

const CAPSTONE_PASS_THRESHOLD = 75;
const PORTFOLIO_PASS_THRESHOLD = 15;
const PORTFOLIO_PRIVACY_MIN_SCORE = 2;
const CLINIC_MIN_SESSIONS = 2;

const WAVE_LABELS: Record<TelemetrySpacedWave, string> = {
  H7: "Hari +7",
  H21: "Hari +21",
  H60: "Hari +60",
};

const MISCONCEPTION_MAP = new Map(
  MISCONCEPTIONS.map((item) => [item.misconception_id, item]),
);

const MODULE_MISCONCEPTIONS_MAP: ReadonlyMap<ModuleId, readonly string[]> = (() => {
  const map = new Map<ModuleId, Set<string>>();
  for (const mod of LEARNING_MODULES) {
    map.set(mod.module_id, new Set<string>());
  }
  for (const lo of LEARNING_OBJECTIVES) {
    if (lo.module_id === "JA-08") continue;
    const bucket = map.get(lo.module_id);
    if (!bucket) continue;
    for (const mId of lo.mapped_misconceptions) {
      bucket.add(mId);
    }
  }
  const result = new Map<ModuleId, readonly string[]>();
  for (const [modId, set] of map.entries()) {
    result.set(modId, Array.from(set).sort());
  }
  return result;
})();

function normalizePathwayMode(raw: string): CohortPathwayMode {
  if (raw === "executive" || raw === "intermediate" || raw === "bypass") {
    return raw;
  }
  if (raw === "Bypass-Target") {
    return "bypass";
  }
  return "novice";
}

function roundRate(numerator: number, denominator: number): number {
  if (denominator <= 0) return 0;
  return Number((numerator / denominator).toFixed(4));
}

function isTelemetryWave(wave: string): wave is TelemetrySpacedWave {
  return wave === "H7" || wave === "H21" || wave === "H60";
}

function deduplicateLearners(
  learners: readonly CohortLearnerTelemetryRecord[],
): Omit<CohortLearnerTelemetryRecord, "learnerKey">[] {
  const byKey = new Map<
    string,
    {
      pathwayMode: CohortPathwayMode;
      misconceptions: Set<string>;
      spacedItems: SpacedItemTelemetry[];
      capstone3AScore: number | null;
      portfolio3B: Portfolio3BTelemetry | null;
    }
  >();

  for (const raw of learners) {
    const key = typeof raw.learnerKey === "string" ? raw.learnerKey.trim() : "";
    if (!key) continue;

    const existing = byKey.get(key);
    const pathway = normalizePathwayMode(raw.pathwayMode);
    const sanitizedSpaced: SpacedItemTelemetry[] = (raw.spacedItems ?? []).map(
      (item) => ({
        wave: String(item.wave),
        firstAttemptCorrect: Boolean(item.firstAttemptCorrect),
        remediated: Boolean(item.remediated),
      }),
    );
    const sanitizedPortfolio: Portfolio3BTelemetry | null = raw.portfolio3B
      ? {
          totalScore: Number(raw.portfolio3B.totalScore) || 0,
          privacyCriteriaScore: Number(raw.portfolio3B.privacyCriteriaScore) || 0,
          privacyFailGatePassed: Boolean(raw.portfolio3B.privacyFailGatePassed),
          coachingClinicSessionsAttended:
            Number(raw.portfolio3B.coachingClinicSessionsAttended) || 0,
        }
      : null;

    if (!existing) {
      const misconceptions = new Set<string>();
      for (const m of raw.flaggedMisconceptions ?? []) {
        if (typeof m === "string" && m.trim().length > 0) {
          misconceptions.add(m.trim());
        }
      }
      byKey.set(key, {
        pathwayMode: pathway,
        misconceptions,
        spacedItems: sanitizedSpaced,
        capstone3AScore:
          typeof raw.capstone3AScore === "number" ? raw.capstone3AScore : null,
        portfolio3B: sanitizedPortfolio,
      });
    } else {
      existing.pathwayMode = pathway;
      for (const m of raw.flaggedMisconceptions ?? []) {
        if (typeof m === "string" && m.trim().length > 0) {
          existing.misconceptions.add(m.trim());
        }
      }
      if (sanitizedSpaced.length > 0) {
        existing.spacedItems = sanitizedSpaced;
      }
      if (typeof raw.capstone3AScore === "number") {
        existing.capstone3AScore =
          existing.capstone3AScore === null
            ? raw.capstone3AScore
            : Math.max(existing.capstone3AScore, raw.capstone3AScore);
      }
      if (sanitizedPortfolio) {
        existing.portfolio3B = sanitizedPortfolio;
      }
    }
  }

  return Array.from(byKey.values()).map((entry) => ({
    pathwayMode: entry.pathwayMode,
    flaggedMisconceptions: Array.from(entry.misconceptions),
    spacedItems: entry.spacedItems,
    capstone3AScore: entry.capstone3AScore,
    portfolio3B: entry.portfolio3B,
  }));
}

export function aggregateCohortReadiness(
  input: CohortReadinessInput,
): CohortReadinessSnapshot {
  const distinctLearners = deduplicateLearners(input.learners);
  const distinctCount = distinctLearners.length;
  const cohortMetricsSuppressed = distinctCount < MIN_COHORT_PRIVACY_THRESHOLD;
  const hotspotsSuppressed = cohortMetricsSuppressed;

  const pathwaySplit: Record<CohortPathwayMode, number> = {
    novice: 0,
    intermediate: 0,
    bypass: 0,
    executive: 0,
  };

  const misconceptionCounts = new Map<string, number>();

  const waveBuckets: Record<
    TelemetrySpacedWave,
    { total: number; firstCorrect: number; remediated: number }
  > = {
    H7: { total: 0, firstCorrect: 0, remediated: 0 },
    H21: { total: 0, firstCorrect: 0, remediated: 0 },
    H60: { total: 0, firstCorrect: 0, remediated: 0 },
  };

  let capstone3APassedCount = 0;
  let portfolio3BPassedCount = 0;
  let privacyGateFailedCount = 0;
  let coachingClinicCompletedCount = 0;
  let jp20EligibleCount = 0;

  for (const learner of distinctLearners) {
    const mode = normalizePathwayMode(learner.pathwayMode);
    pathwaySplit[mode] += 1;

    const seenMisconceptions = new Set<string>(learner.flaggedMisconceptions);
    for (const mId of seenMisconceptions) {
      misconceptionCounts.set(mId, (misconceptionCounts.get(mId) ?? 0) + 1);
    }

    for (const item of learner.spacedItems) {
      if (!isTelemetryWave(item.wave)) continue;
      const bucket = waveBuckets[item.wave];
      bucket.total += 1;
      if (item.firstAttemptCorrect) {
        bucket.firstCorrect += 1;
      }
      if (item.remediated) {
        bucket.remediated += 1;
      }
    }

    const passed3A =
      learner.capstone3AScore !== null &&
      learner.capstone3AScore >= CAPSTONE_PASS_THRESHOLD;
    if (passed3A) {
      capstone3APassedCount += 1;
    }

    const p3b = learner.portfolio3B;
    let passedPrivacyGate = false;
    let passed3B = false;
    let passedClinic = false;

    if (p3b !== null) {
      passedPrivacyGate =
        p3b.privacyFailGatePassed &&
        p3b.privacyCriteriaScore >= PORTFOLIO_PRIVACY_MIN_SCORE;
      if (!passedPrivacyGate) {
        privacyGateFailedCount += 1;
      }

      passed3B =
        p3b.totalScore >= PORTFOLIO_PASS_THRESHOLD && passedPrivacyGate;
      if (passed3B) {
        portfolio3BPassedCount += 1;
      }

      passedClinic = p3b.coachingClinicSessionsAttended >= CLINIC_MIN_SESSIONS;
      if (passedClinic) {
        coachingClinicCompletedCount += 1;
      }
    }

    if (passed3A && passed3B && passedClinic) {
      jp20EligibleCount += 1;
    }
  }

  let suppressedSmallCellCount = 0;
  const misconceptionHotspots: MisconceptionHotspot[] = [];

  if (!cohortMetricsSuppressed) {
    for (const [mId, affectedCount] of misconceptionCounts.entries()) {
      if (affectedCount < MIN_COHORT_PRIVACY_THRESHOLD) {
        suppressedSmallCellCount += 1;
        continue;
      }
      const ref = MISCONCEPTION_MAP.get(mId);
      misconceptionHotspots.push({
        misconceptionId: mId,
        claimSummary:
          ref?.misconception_claim_id ?? `Miskonsepsi ${mId} pada alur SDI.`,
        correctionSummary:
          ref?.authoritative_correction_id ??
          "Tinjau ulang aturan baku di Job Aid terkait.",
        affectedCount,
        prevalenceRate: roundRate(affectedCount, distinctCount),
      });
    }

    misconceptionHotspots.sort((a, b) => {
      if (b.affectedCount !== a.affectedCount) {
        return b.affectedCount - a.affectedCount;
      }
      return a.misconceptionId.localeCompare(b.misconceptionId);
    });
  }

  const waves: WaveRetentionSummary[] = cohortMetricsSuppressed
    ? []
    : (["H7", "H21", "H60"] as const).map((waveKey) => ({
        wave: waveKey,
        label: WAVE_LABELS[waveKey],
        totalAttempts: waveBuckets[waveKey].total,
        firstAttemptCorrectCount: waveBuckets[waveKey].firstCorrect,
        remediatedCount: waveBuckets[waveKey].remediated,
        firstAttemptAccuracyRate: roundRate(
          waveBuckets[waveKey].firstCorrect,
          waveBuckets[waveKey].total,
        ),
        remediationRate: roundRate(
          waveBuckets[waveKey].remediated,
          waveBuckets[waveKey].total,
        ),
      }));

  const totalWaveAttempts =
    waveBuckets.H7.total + waveBuckets.H21.total + waveBuckets.H60.total;
  const totalWaveRemediated =
    waveBuckets.H7.remediated +
    waveBuckets.H21.remediated +
    waveBuckets.H60.remediated;
  const overallRemediationRatePercent = cohortMetricsSuppressed
    ? null
    : totalWaveAttempts > 0
      ? Math.round((totalWaveRemediated / totalWaveAttempts) * 100)
      : 0;

  const transferLogs = input.transferLogs ?? [];
  const totalOpdRecords = transferLogs.length;
  let walidataSum = 0;
  let log44Count = 0;
  let arcCount = 0;
  let annualReviewCount = 0;
  let mutasiCount = 0;

  for (const log of transferLogs) {
    walidataSum += Number(log.firstPassWalidataRate) || 0;
    if (log.log44Complete) log44Count += 1;
    if (log.arcPublished) arcCount += 1;
    if (
      typeof log.annualReviewMinutesDate === "string" &&
      log.annualReviewMinutesDate.trim().length > 0
    ) {
      annualReviewCount += 1;
    }
    if (log.mutasiHandoverExecuted) mutasiCount += 1;
  }

  const firstPassWalidataRate =
    totalOpdRecords > 0
      ? Number((walidataSum / totalOpdRecords).toFixed(2))
      : 0;

  const privacyExplanation = cohortMetricsSuppressed
    ? `Sebaran jalur, retensi, kompetensi Tier 3, dan hotspot miskonsepsi disembunyikan demi privasi karena jumlah staf terdata (n = ${distinctCount}) masih di bawah ambang anonim minimal n >= ${MIN_COHORT_PRIVACY_THRESHOLD}.`
    : `Seluruh indikator ditampilkan dalam agregat anonim OPD (n = ${distinctCount} >= ${MIN_COHORT_PRIVACY_THRESHOLD}); sel kecil dengan jumlah staf < ${MIN_COHORT_PRIVACY_THRESHOLD} tetap disembunyikan.`;

  return {
    cohortId: input.cohortId,
    opdLabel: input.opdLabel,
    distinctLearnerCount: distinctCount,
    minPrivacyThreshold: MIN_COHORT_PRIVACY_THRESHOLD,
    cohortMetricsSuppressed,
    hotspotsSuppressed,
    privacyExplanation,
    structuralNotice: {
      code: "DEC-008",
      text: DEC_008_STRUCTURAL_NOTICE,
      dismissible: false,
    },
    tier1: {
      totalAssessed: distinctCount,
      pathwaySplit: cohortMetricsSuppressed ? null : pathwaySplit,
      misconceptionHotspots,
      suppressedSmallCellCount,
    },
    tier2: {
      waves,
      overallRemediationRatePercent,
    },
    tier3: cohortMetricsSuppressed
      ? {
          capstone3APassedCount: null,
          portfolio3BPassedCount: null,
          privacyGateFailedCount: null,
          coachingClinicCompletedCount: null,
          jp20EligibleCount: null,
        }
      : {
          capstone3APassedCount,
          portfolio3BPassedCount,
          privacyGateFailedCount,
          coachingClinicCompletedCount,
          jp20EligibleCount,
        },
    tier4: {
      measurementWindowLabel: "60-180 hari (Transfer Tempat Kerja)",
      totalOpdRecords,
      firstPassWalidataRate,
      log44CompleteRate: roundRate(log44Count, totalOpdRecords),
      arcPublishedRate: roundRate(arcCount, totalOpdRecords),
      annualReviewMinutesRate: roundRate(annualReviewCount, totalOpdRecords),
      mutasiHandoverRate: roundRate(mutasiCount, totalOpdRecords),
    },
  };
}

export function buildCoachingClinicAgenda(
  snapshot: CohortReadinessSnapshot,
): CoachingClinicAgenda {
  const activeHotspots = snapshot.hotspotsSuppressed
    ? []
    : snapshot.tier1.misconceptionHotspots;
  const usesHotspots = activeHotspots.length > 0;

  const allTargets = usesHotspots
    ? activeHotspots.slice(0, 4).map((h) => h.misconceptionId)
    : [];
  const stage12Targets = allTargets.slice(0, 2);
  const stage34Targets = allTargets.slice(2, 4);

  const segments: CoachingClinicSegment[] = [
    {
      minuteRange: "Menit 00-10",
      durationMinutes: 10,
      title: "Tinjauan Diagnostik Cepat",
      facilitatorAction:
        "Setiap OPD menunjukkan 1 dataset atau file bermasalah beserta catatan pengembalian Walidata terakhir, diawali pembacaan batas akuntabilitas struktural DEC-008.",
      linkedJobAids: ["JA-01"],
      targetMisconceptions: [],
    },
    {
      minuteRange: "Menit 10-35",
      durationMinutes: 25,
      title: usesHotspots
        ? "Worked Example Bersama Berbasis Hotspot OPD"
        : "Worked Example Bersama Standar Data & Tabel Rapi",
      facilitatorAction: usesHotspots
        ? `Bedah langsung 1 berkas kerja OPD pada layar bersama menggunakan JA-02, JA-03, dan JA-04 dengan penekanan pada miskonsepsi dominan (${stage12Targets.join(", ") || allTargets.join(", ")}).`
        : "Bedah langsung struktur tabel rapi (JA-04), 5 komponen Standar Data (JA-02), dan Metadata MS-Var (JA-03) pada 1 kasus baseline OPD.",
      linkedJobAids: ["JA-02", "JA-03", "JA-04"],
      targetMisconceptions: usesHotspots
        ? stage12Targets.length > 0
          ? stage12Targets
          : allTargets
        : [],
    },
    {
      minuteRange: "Menit 35-65",
      durationMinutes: 30,
      title: "Kerja Pasangan Audit Kelengkapan 4.4 & Privasi 6.4",
      facilitatorAction: usesHotspots
        ? `OPD saling mengaudit berkas memakai JA-05 (kelengkapan unit 4.4) dan JA-06 (kontrol privasi 6.4), sementara pembina BPS dan Walidata memberi koreksi terarah FT + FP + FR${stage34Targets.length > 0 ? ` untuk hotspot ${stage34Targets.join(", ")}` : ""}.`
        : "OPD saling mengaudit berkas memakai JA-05 (kelengkapan unit 4.4) dan JA-06 (kontrol privasi 6.4) sementara pembina BPS dan Walidata memberi koreksi FT + FP + FR.",
      linkedJobAids: ["JA-05", "JA-06"],
      targetMisconceptions: usesHotspots
        ? stage34Targets.length > 0
          ? stage34Targets
          : allTargets
        : [],
    },
    {
      minuteRange: "Menit 65-80",
      durationMinutes: 15,
      title: "Penyelarasan Bukti N-2 & Komitmen ARC",
      facilitatorAction:
        "Selaraskan daftar eviden JA-07 untuk 2 kegiatan N-2 serta tetapkan tanggal komitmen rilis ARC dan berita acara rapat reviu tahunan minimal 1 kali setahun.",
      linkedJobAids: ["JA-07"],
      targetMisconceptions: [],
    },
    {
      minuteRange: "Menit 80-90",
      durationMinutes: 10,
      title: "Penutup & Kontinuitas Serah Terima Mutasi",
      facilitatorAction:
        "Konfirmasi pengisian Kartu Serah Terima JA-01 (anti-amnesia mutasi) dan sepakati langkah perbaikan yang langsung dikerjakan di meja kerja keesokan harinya.",
      linkedJobAids: ["JA-01"],
      targetMisconceptions: [],
    },
  ];

  const privacyNote = usesHotspots
    ? `Agenda dipersonalisasi dari hotspot anonim kohort (n = ${snapshot.distinctLearnerCount} >= ${MIN_COHORT_PRIVACY_THRESHOLD}).`
    : `Mode baseline SDI/EPSS aktif karena jumlah staf kohort terdata (n = ${snapshot.distinctLearnerCount}) di bawah ambang privasi n >= ${MIN_COHORT_PRIVACY_THRESHOLD} atau belum ada hotspot dominan.`;

  return {
    formatCode: "Format C",
    title: "Agenda Coaching Clinic 90 Menit (GUIDE-08 Format C)",
    opdLabel: snapshot.opdLabel,
    totalDurationMinutes: 90,
    usesHotspots,
    privacyNote,
    segments,
    structuralNotice: snapshot.structuralNotice,
  };
}

export function exportCoachingClinicAgendaMarkdown(
  agenda: CoachingClinicAgenda,
): string {
  const lines: string[] = [
    `# ${agenda.title}`,
    `Instansi / Kohort: ${agenda.opdLabel}`,
    `Format: ${agenda.formatCode} (${agenda.totalDurationMinutes} Menit)`,
    `Catatan Privasi: ${agenda.privacyNote}`,
    "",
    "## Rangkaian Sesi (Total 90 Menit)",
  ];

  for (const seg of agenda.segments) {
    const jobAidText =
      seg.linkedJobAids.length > 0 ? seg.linkedJobAids.join(", ") : "-";
    const hotspotText =
      agenda.usesHotspots && seg.targetMisconceptions.length > 0
        ? ` | Target Miskonsepsi: ${seg.targetMisconceptions.join(", ")}`
        : "";
    lines.push(
      `- **${seg.minuteRange} (${seg.durationMinutes} menit) - ${seg.title}** [Alat Bantu: ${jobAidText}${hotspotText}]`,
    );
    lines.push(`  ${seg.facilitatorAction}`);
  }

  lines.push("");
  lines.push("## Pemberitahuan Akuntabilitas Struktural (DEC-008)");
  lines.push(agenda.structuralNotice.text);

  return lines.join("\n").replace(/\u00B7/g, "-");
}

export function computePersonalMasterySummary(
  input: PersonalMasteryInput,
): PersonalMasterySummary {
  const pathwayMode = normalizePathwayMode(input.pathwayMode);
  const progressByModule = new Map<string, string>();
  for (const entry of input.moduleProgress) {
    progressByModule.set(entry.moduleId, entry.status);
  }
  const flaggedSet = new Set(input.flaggedMisconceptions);

  const modules: PersonalModuleChecklistItem[] = LEARNING_MODULES.map((mod) => {
    const modId = mod.module_id;
    const rawStatus = progressByModule.get(modId);
    const modMisconceptions = MODULE_MISCONCEPTIONS_MAP.get(modId) ?? [];
    const hasFlaggedMisconception = modMisconceptions.some((m) =>
      flaggedSet.has(m),
    );

    let status: PersonalModuleStatusLabel;
    if (rawStatus === "completed" || rawStatus === "done") {
      status = "Selesai";
    } else if (rawStatus === "bypassed") {
      status = "Dilewati via Bypass";
    } else if (rawStatus === "needs_review" || hasFlaggedMisconception) {
      status = "Perlu Tinjau";
    } else if (rawStatus === "in_progress") {
      status = "Perlu Tinjau";
    } else if (
      pathwayMode === "bypass" &&
      (modId === "MOD-01" ||
        modId === "MOD-02" ||
        modId === "MOD-03" ||
        modId === "MOD-04")
    ) {
      status = "Dilewati via Bypass";
    } else {
      status = "Belum Mulai";
    }

    return {
      moduleId: modId,
      title: mod.title_id,
      estJp: mod.est_jp,
      status,
      isSurveyBranch: modId === "MOD-05",
      linkedMisconceptions: modMisconceptions,
    };
  });

  const tier3APassed =
    input.tier3AScore !== null &&
    input.tier3AScore >= CAPSTONE_PASS_THRESHOLD;
  const privacyGatePassed =
    input.tier3BPrivacyScore !== null &&
    input.tier3BPrivacyScore >= PORTFOLIO_PRIVACY_MIN_SCORE;
  const tier3BPassed =
    input.tier3BScore !== null &&
    input.tier3BScore >= PORTFOLIO_PASS_THRESHOLD &&
    privacyGatePassed;
  const coachingClinicPassed =
    input.coachingClinicSessionsAttended >= CLINIC_MIN_SESSIONS;

  const mod06Status = modules.find((m) => m.moduleId === "MOD-06")?.status;
  const formal10PercentJp = tier3APassed
    ? mod06Status === "Selesai"
      ? 6
      : 5
    : 0;
  const social20PercentJp = coachingClinicPassed
    ? 4
    : Math.min(2, Math.max(0, input.coachingClinicSessionsAttended) * 2);
  const workplace70PercentJp = tier3BPassed && privacyGatePassed ? 10 : 0;
  const totalJpEarned =
    formal10PercentJp + social20PercentJp + workplace70PercentJp;

  const jp20Eligible =
    tier3APassed &&
    tier3BPassed &&
    privacyGatePassed &&
    coachingClinicPassed &&
    totalJpEarned >= 20;

  const missingRequirements: string[] = [];
  if (!tier3APassed) {
    missingRequirements.push(
      "Ujian Kapston Tier 3A belum mencapai skor kelulusan minimal 75/100.",
    );
  }
  if (!privacyGatePassed) {
    missingRequirements.push(
      "Kriteria 4 Kontrol Kerahasiaan (JA-06) pada Tier 3B wajib minimal 2/4 tanpa kebocoran NIK atau sel kecil.",
    );
  }
  if (!tier3BPassed && privacyGatePassed) {
    missingRequirements.push(
      "Portofolio Karya Nyata OPD (Tier 3B) belum mencapai skor minimal 15/20.",
    );
  }
  if (!coachingClinicPassed) {
    missingRequirements.push(
      `Kehadiran Coaching Clinic (Format C) baru ${input.coachingClinicSessionsAttended}/2 sesi.`,
    );
  }
  if (mod06Status !== "Selesai") {
    missingRequirements.push(
      "Modul wajib penutup MOD-06 (Integritas, Privasi, dan Budaya Anti-Amnesia) belum berstatus Selesai (minimal 20 JP).",
    );
  }

  return {
    pathwayMode,
    runsSurvey: Boolean(input.runsSurvey),
    modules,
    tier3APassed,
    tier3BPassed,
    privacyGatePassed,
    coachingClinicPassed,
    jp20Eligible,
    jpBreakdown: {
      formal10PercentJp,
      social20PercentJp,
      workplace70PercentJp,
      totalJpEarned,
      targetTotalJp: 20,
    },
    missingRequirements,
  };
}
