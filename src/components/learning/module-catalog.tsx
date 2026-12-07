import Link from "next/link";
import {
  moduleHrefFor,
  type DiagnosticPathwayMode,
  type RoleTierNumber,
} from "@/domain/assessment/diagnostic-router";
import {
  getModuleDisplay,
  getRoleTierDisplay,
  type AccentTone,
} from "@/domain/curriculum/display-copy";
import type { ModuleId } from "@/domain/curriculum/types";
import {
  computeModuleCompletionSummary,
  type ModuleCompletionSummary,
} from "@/domain/learning/progress-parity";
import type {
  LearnerProfileRecord,
  ModuleProgressRecord,
} from "@/infrastructure/db/learning-repository";
import "./learning-ui.css";

export interface ModuleCatalogProps {
  opdName: string;
  profile: LearnerProfileRecord | null;
  moduleProgress: ModuleProgressRecord[];
  dueRetrievalCount: number;
}

type TrackBadgeKind = "recommended" | "reference" | "survey";
type ProgressStateKind = "done" | "in_progress" | "pending";

interface CatalogTopicItem {
  moduleId: ModuleId;
  title: string;
  shortTitle: string;
  pillLabel: string;
  accent: AccentTone;
  durationLabel: string;
  unitCount: number | null;
  summary: string;
  trackKind: TrackBadgeKind;
  trackLabel: string;
  progressKind: ProgressStateKind;
  progressLabel: string;
  href: string;
}

const CORE_ORDER: readonly ModuleId[] = ["MOD-01", "MOD-02", "MOD-03", "MOD-04"];

function toRoleTier(value: number | undefined): RoleTierNumber {
  if (value === 2 || value === 3 || value === 4 || value === 5) {
    return value;
  }
  return 1;
}

function toPathwayMode(value: string | undefined): DiagnosticPathwayMode {
  if (
    value === "executive" ||
    value === "novice" ||
    value === "intermediate" ||
    value === "bypass"
  ) {
    return value;
  }
  return "novice";
}

export function resolveTrackForModule(params: {
  moduleId: ModuleId;
  roleTier: RoleTierNumber;
  pathwayMode: DiagnosticPathwayMode;
  runsSurvey: boolean;
}): { trackKind: TrackBadgeKind; trackLabel: string } {
  const { moduleId, roleTier, pathwayMode, runsSurvey } = params;

  if (roleTier === 5 || pathwayMode === "executive") {
    if (moduleId === "MOD-05") {
      return {
        trackKind: "survey",
        trackLabel: "Topik Tambahan",
      };
    }
    return {
      trackKind: "reference",
      trackLabel: "Referensi Pimpinan",
    };
  }

  if (moduleId === "MOD-05") {
    return {
      trackKind: "survey",
      trackLabel: runsSurvey
        ? "Topik Survei (Aktif)"
        : "Topik Tambahan",
    };
  }

  if (pathwayMode === "bypass") {
    if (moduleId === "MOD-06") {
      return { trackKind: "recommended", trackLabel: "Jalur Utama" };
    }
    return { trackKind: "reference", trackLabel: "Referensi Opsional" };
  }

  if (pathwayMode === "intermediate") {
    if (moduleId === "MOD-00") {
      return { trackKind: "reference", trackLabel: "Referensi Opsional" };
    }
    if (moduleId === "MOD-06" && roleTier < 2) {
      return { trackKind: "reference", trackLabel: "Referensi Opsional" };
    }
    return { trackKind: "recommended", trackLabel: "Jalur Utama" };
  }

  if (moduleId === "MOD-06" && roleTier === 1) {
    return { trackKind: "reference", trackLabel: "Referensi Opsional" };
  }

  return { trackKind: "recommended", trackLabel: "Jalur Utama" };
}

export function resolveProgressForModule(params: {
  moduleId: ModuleId;
  hasProfile: boolean;
  isExecutive: boolean;
  moduleProgress: readonly Pick<ModuleProgressRecord, "moduleId" | "unitId" | "status">[];
  completionSummary?: ModuleCompletionSummary;
}): { progressKind: ProgressStateKind; progressLabel: string } {
  const { moduleId, hasProfile, isExecutive, moduleProgress } = params;

  if (moduleId === "MOD-00") {
    if (isExecutive) {
      return { progressKind: "pending", progressLabel: "Opsional" };
    }
    return hasProfile
      ? { progressKind: "done", progressLabel: "Selesai" }
      : { progressKind: "pending", progressLabel: "Belum Mulai" };
  }

  const summary =
    params.completionSummary ?? computeModuleCompletionSummary(moduleProgress);
  const entry = summary.byModule[moduleId];
  const hasStartedRow = moduleProgress.some(
    (row) => row.moduleId === moduleId && row.status !== "not_started",
  );

  if (entry.isComplete) {
    return {
      progressKind: "done",
      progressLabel: "Selesai",
    };
  }
  if (entry.completedUnits > 0 || hasStartedRow) {
    return {
      progressKind: "in_progress",
      progressLabel:
        entry.totalUnits > 0
          ? `Sedang Dipelajari ${entry.completedUnits}/${entry.totalUnits}`
          : "Sedang Dipelajari",
    };
  }
  return {
    progressKind: "pending",
    progressLabel: "Belum Mulai",
  };
}

function buildTopicItem(params: {
  moduleId: ModuleId;
  roleTier: RoleTierNumber;
  pathwayMode: DiagnosticPathwayMode;
  runsSurvey: boolean;
  hasProfile: boolean;
  isExecutive: boolean;
  moduleProgress: readonly ModuleProgressRecord[];
  completionSummary: ModuleCompletionSummary;
}): CatalogTopicItem {
  const display = getModuleDisplay(params.moduleId);
  const track = resolveTrackForModule(params);
  const progress = resolveProgressForModule(params);
  const totalUnits = params.completionSummary.byModule[params.moduleId]?.totalUnits ?? 0;
  const unitCount = totalUnits > 0 ? totalUnits : null;

  return {
    moduleId: params.moduleId,
    title: display.title,
    shortTitle: display.shortTitle,
    pillLabel: display.pillLabel,
    accent: display.accent,
    durationLabel: display.durationLabel,
    unitCount,
    summary: display.summary,
    trackKind: track.trackKind,
    trackLabel: track.trackLabel,
    progressKind: progress.progressKind,
    progressLabel: progress.progressLabel,
    href: moduleHrefFor(params.moduleId),
  };
}

function renderTopicCard(item: CatalogTopicItem, subtle = false) {
  const actionLabel =
    item.progressKind === "done"
      ? "Buka Kembali"
      : item.progressKind === "in_progress"
        ? "Lanjutkan"
        : "Mulai Topik";

  return (
    <article
      key={item.moduleId}
      className={`ps-step-card ps-cat-card${subtle ? " is-subtle" : ""}${
        item.progressKind === "done" ? " is-done" : ""
      }`}
    >
      <div className="ps-cat-card-top">
        <span className={`ps-pill ps-pill--${item.accent}`}>
          {item.pillLabel}
        </span>
        <span className={`ps-cat-status is-${item.progressKind}`}>
          {item.progressLabel}
        </span>
      </div>

      <div className="ps-cat-card-body">
        <h3 className="ps-cat-card-title">{item.title}</h3>
        <p className="ps-cat-card-desc">{item.summary}</p>
      </div>

      <div className="ps-cat-card-foot">
        <span className="ps-cat-duration">
          {item.unitCount
            ? `${item.durationLabel} (${item.unitCount} unit singkat)`
            : item.durationLabel}
        </span>
        <Link
          className={`ps-btn ps-btn--sm${
            item.progressKind === "done" || subtle ? " ps-btn--secondary" : ""
          }`}
          href={item.href}
        >
          <span>{actionLabel}</span>
          <span className="ps-btn-arrow" aria-hidden="true">
            ↗
          </span>
        </Link>
      </div>
    </article>
  );
}

export function ModuleCatalog({
  opdName,
  profile,
  moduleProgress,
  dueRetrievalCount,
}: ModuleCatalogProps) {
  const roleTier = toRoleTier(profile?.roleTier);
  const roleDisplay = getRoleTierDisplay(roleTier);
  const runsSurvey = profile?.runsSurvey ?? false;
  const pathwayMode = toPathwayMode(profile?.pathwayMode);
  const hasProfile = Boolean(profile);
  const isExecutive = roleTier === 5 || pathwayMode === "executive";
  const completionSummary = computeModuleCompletionSummary(moduleProgress);

  const makeItem = (moduleId: ModuleId) =>
    buildTopicItem({
      moduleId,
      roleTier,
      pathwayMode,
      runsSurvey,
      hasProfile,
      isExecutive,
      moduleProgress,
      completionSummary,
    });

  const coreItems = CORE_ORDER.map(makeItem);
  const governanceItem = makeItem("MOD-06");
  const surveyItem = makeItem("MOD-05");
  const onboardingItem = makeItem("MOD-00");

  // Group 1: Jalur Utama Anda (1..4 ordered, plus Tata Kelola for Tier 2..4; or Tata Kelola for fast-track bypass)
  let primaryItems: CatalogTopicItem[];
  let optionalCardItems: CatalogTopicItem[];

  if (pathwayMode === "bypass" && !isExecutive) {
    primaryItems = [governanceItem];
    optionalCardItems = [...coreItems];
  } else if (!isExecutive && roleTier >= 2) {
    primaryItems = [...coreItems, governanceItem];
    optionalCardItems = [];
  } else {
    primaryItems = [...coreItems];
    optionalCardItems = [governanceItem];
  }

  if (runsSurvey) {
    optionalCardItems = [surveyItem, ...optionalCardItems];
  }

  const completedPrimaryCount = primaryItems.filter(
    (item) => item.progressKind === "done",
  ).length;

  return (
    <div className="ps-catalog">
      {/* Compact Header Banner */}
      <section
        className="ps-stage ps-cat-header"
        aria-label="Peta Topik Belajar Statistik Sektoral"
      >
        <div className="ps-cat-header-copy">
          <div className="ps-cat-meta-row">
            <span className="ps-pill ps-pill--soft">
              {profile ? roleDisplay.label : "Peran Belum Diatur"}
            </span>
            <span className="ps-pill ps-pill--soft">{opdName}</span>
          </div>
          <h1 className="ps-cat-h1">PETA TOPIK BELAJAR</h1>
          <p className="ps-cat-sub">
            Pilih topik sesuai kebutuhan kerja Anda. Setiap unit selesai dalam 5
            sampai 10 menit dan dapat dilanjutkan kapan saja.
          </p>
        </div>

        <div className="ps-cat-header-side">
          <span className="ps-pill ps-pill--lime">
            {isExecutive
              ? "Ringkasan Kebijakan Pimpinan"
              : `${completedPrimaryCount} dari ${primaryItems.length} topik utama selesai`}
          </span>
          <div className="ps-cat-header-actions">
            {isExecutive ? (
              <Link className="ps-btn ps-btn--sm" href="/beranda">
                <span>Buka Ringkasan Pimpinan</span>
                <span className="ps-btn-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            ) : null}
            <Link className="ps-btn ps-btn--secondary ps-btn--sm" href="/mulai">
              <span>Atur Peran Saya</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Section 1: Jalur Utama Anda */}
      <section className="ps-cat-section" aria-labelledby="cat-primary-heading">
        <div className="ps-cat-section-head">
          <div>
            <h2 id="cat-primary-heading" className="ps-cat-h2">
              Jalur Utama Anda
            </h2>
            <p className="ps-cat-section-sub">
              {isExecutive
                ? "Seluruh topik di bawah terbuka sebagai bahan rujukan pembinaan OPD."
                : "Ikuti urutan topik utama ini untuk menguasai alur data sektoral dari perencanaan hingga rilis."}
            </p>
          </div>
        </div>

        <div className="ps-cat-grid">
          {primaryItems.map((item) => renderTopicCard(item, false))}
        </div>
      </section>

      {/* Section 2: Topik Tambahan (Opsional) */}
      <section
        className="ps-stage ps-cat-optional"
        aria-labelledby="cat-optional-heading"
      >
        <div className="ps-cat-section-head">
          <div>
            <h2 id="cat-optional-heading" className="ps-cat-h2">
              Topik Tambahan (Opsional)
            </h2>
            <p className="ps-cat-section-sub">
              Materi pendalaman dan referensi yang dapat dibuka kapan saja sesuai
              kebutuhan OPD Anda.
            </p>
          </div>
        </div>

        <div className="ps-cat-grid">
          {optionalCardItems.map((item) => renderTopicCard(item, true))}
          {renderTopicCard(onboardingItem, true)}
        </div>

        {!runsSurvey ? (
          <details className="ps-tech-ref ps-cat-survey-accordion">
            <summary>
              <span>
                {surveyItem.title} ({surveyItem.durationLabel})
              </span>
              <span className="ps-pill ps-pill--orange">Opsional</span>
            </summary>
            <div className="ps-cat-survey-body">
              <p>{surveyItem.summary}</p>
              <div className="ps-cat-survey-actions">
                <Link
                  className="ps-btn ps-btn--secondary ps-btn--sm"
                  href={surveyItem.href}
                >
                  <span>Buka Topik Survei &amp; Big Data</span>
                  <span className="ps-btn-arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
                <Link className="ps-btn ps-btn--ghost ps-btn--sm" href="/mulai">
                  <span>Aktifkan di Pengaturan Peran</span>
                </Link>
              </div>
            </div>
          </details>
        ) : null}
      </section>

      {/* Section 3: Latihan & Evaluasi */}
      <section className="ps-cat-section" aria-labelledby="cat-eval-heading">
        <div className="ps-cat-section-head">
          <div>
            <h2 id="cat-eval-heading" className="ps-cat-h2">
              Latihan &amp; Evaluasi
            </h2>
            <p className="ps-cat-section-sub">
              Perkuat pemahaman lewat latihan singkat atau uji ketelitian Anda
              pada simulasi berkas OPD.
            </p>
          </div>
        </div>

        <div className="ps-cat-grid">
          <article className="ps-step-card ps-cat-eval-card">
            <div className="ps-cat-card-top">
              <span className="ps-pill ps-pill--sky">Latihan 2 Menit</span>
              {dueRetrievalCount > 0 ? (
                <span className="ps-pill ps-pill--yellow">
                  {dueRetrievalCount} kartu siap
                </span>
              ) : (
                <span className="ps-cat-status is-pending">Tanpa batas waktu</span>
              )}
            </div>
            <div className="ps-cat-card-body">
              <h3 className="ps-cat-card-title">Latihan Pengingat 2 Menit</h3>
              <p className="ps-cat-card-desc">
                Jawab kartu kasus singkat agar materi tetap melekat tanpa
                tekanan waktu atau pengurangan progres.
              </p>
            </div>
            <div className="ps-cat-card-foot">
              <Link
                className="ps-btn ps-btn--sm"
                href="/belajar/penyegaran"
                prefetch={false}
              >
                <span>Buka Latihan Pengingat</span>
                <span className="ps-btn-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            </div>
          </article>

          <article className="ps-step-card ps-cat-eval-card">
            <div className="ps-cat-card-top">
              <span className="ps-pill ps-pill--magenta">Evaluasi Mandiri</span>
              <span className="ps-cat-status is-pending">Syarat 20 JP</span>
            </div>
            <div className="ps-cat-card-body">
              <h3 className="ps-cat-card-title">Ujian Studi Kasus</h3>
              <p className="ps-cat-card-desc">
                Periksa 10 temuan pada contoh berkas simulasi OPD sebagai salah
                satu syarat kelulusan 20 JP.
              </p>
            </div>
            <div className="ps-cat-card-foot">
              <Link
                className="ps-btn ps-btn--sm"
                href="/belajar/kapston"
                prefetch={false}
              >
                <span>Buka Ujian Studi Kasus</span>
                <span className="ps-btn-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
