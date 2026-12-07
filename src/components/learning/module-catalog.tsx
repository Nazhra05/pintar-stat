import Link from "next/link";
import { SdiWorkflowRibbon } from "@/components/learning/sdi-workflow-ribbon";
import {
  moduleHrefFor,
  roleTierMetaFor,
  type DiagnosticPathwayMode,
  type RoleTierNumber,
} from "@/domain/assessment/diagnostic-router";
import { LEARNING_MODULES } from "@/domain/curriculum/registry";
import type { ModuleId, SDIStageTag } from "@/domain/curriculum/types";
import { STAGE_1_2_MODULES } from "@/domain/learning/modules-stage-1-2";
import { STAGE_3_4_MODULES } from "@/domain/learning/modules-stage-3-4";
import { STAGE_5_6_MODULES } from "@/domain/learning/modules-stage-5-6";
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

interface CatalogModuleItem {
  moduleId: ModuleId;
  codeNum: string;
  title: string;
  sdiStageTag: SDIStageTag;
  estJp: number;
  trackKind: TrackBadgeKind;
  trackLabel: string;
  progressKind: ProgressStateKind;
  progressLabel: string;
  href: string | null;
  isLive: boolean;
  toneClass: string;
}

const STAGE_LABELS: Record<SDIStageTag, string> = {
  Governance: "Fondasi & Tata Kelola",
  "Stage 1": "Tahap 1 SDI",
  "Stage 2": "Tahap 2 SDI",
  "Stage 3": "Tahap 3 SDI",
  "Stage 4": "Tahap 4 SDI",
  "Survey Branch": "Cabang Survei",
};

const TOTAL_UNITS_BY_MODULE: Partial<Record<ModuleId, number>> = {
  "MOD-01": STAGE_1_2_MODULES["MOD-01"]?.units.length,
  "MOD-02": STAGE_1_2_MODULES["MOD-02"]?.units.length,
  "MOD-03": STAGE_3_4_MODULES["MOD-03"]?.units.length,
  "MOD-04": STAGE_3_4_MODULES["MOD-04"]?.units.length,
  "MOD-05": STAGE_5_6_MODULES["MOD-05"]?.units.length,
  "MOD-06": STAGE_5_6_MODULES["MOD-06"]?.units.length,
};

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
        trackLabel: "Cabang Survei",
      };
    }
    return {
      trackKind: "reference",
      trackLabel: "Referensi Eksekutif",
    };
  }

  if (moduleId === "MOD-05") {
    return {
      trackKind: "survey",
      trackLabel: runsSurvey
        ? "Cabang Survei (Aktif)"
        : "Cabang Survei (Opsional)",
    };
  }

  if (pathwayMode === "bypass") {
    if (moduleId === "MOD-06") {
      return { trackKind: "recommended", trackLabel: "Rekomendasi" };
    }
    return { trackKind: "reference", trackLabel: "Referensi (Bypass)" };
  }

  if (pathwayMode === "intermediate") {
    if (moduleId === "MOD-00") {
      return { trackKind: "reference", trackLabel: "Referensi (Bypass)" };
    }
    if (moduleId === "MOD-06" && roleTier < 2) {
      return { trackKind: "reference", trackLabel: "Referensi (Bypass)" };
    }
    return { trackKind: "recommended", trackLabel: "Rekomendasi" };
  }

  if (moduleId === "MOD-06" && roleTier === 1) {
    return { trackKind: "reference", trackLabel: "Referensi (Bypass)" };
  }

  return { trackKind: "recommended", trackLabel: "Rekomendasi" };
}

function resolveProgressForModule(params: {
  moduleId: ModuleId;
  hasProfile: boolean;
  isExecutive: boolean;
  moduleProgress: readonly ModuleProgressRecord[];
}): { progressKind: ProgressStateKind; progressLabel: string } {
  const { moduleId, hasProfile, isExecutive, moduleProgress } = params;

  if (moduleId === "MOD-00") {
    if (isExecutive) {
      return { progressKind: "pending", progressLabel: "Opsional (Non-Kursus)" };
    }
    return hasProfile
      ? { progressKind: "done", progressLabel: "Selesai" }
      : { progressKind: "pending", progressLabel: "Belum Mulai" };
  }

  const rows = moduleProgress.filter((row) => row.moduleId === moduleId);
  const completedRows = rows.filter(
    (row) => row.status === "completed" || row.status === "done",
  );
  const totalUnits = TOTAL_UNITS_BY_MODULE[moduleId];

  if (totalUnits && totalUnits > 0) {
    if (completedRows.length >= totalUnits) {
      return {
        progressKind: "done",
        progressLabel: `Selesai (${totalUnits}/${totalUnits} unit)`,
      };
    }
    if (completedRows.length > 0 || rows.length > 0) {
      return {
        progressKind: "in_progress",
        progressLabel: `Sedang Jalan (${completedRows.length}/${totalUnits} unit)`,
      };
    }
    return {
      progressKind: "pending",
      progressLabel: `Belum Mulai (0/${totalUnits} unit)`,
    };
  }

  if (completedRows.length > 0) {
    return { progressKind: "done", progressLabel: "Selesai" };
  }
  if (rows.length > 0) {
    return { progressKind: "in_progress", progressLabel: "Sedang Jalan" };
  }
  return { progressKind: "pending", progressLabel: "Segera Hadir" };
}

export function ModuleCatalog({
  opdName,
  profile,
  moduleProgress,
  dueRetrievalCount,
}: ModuleCatalogProps) {
  const roleTier = toRoleTier(profile?.roleTier);
  const tierMeta = roleTierMetaFor(roleTier);
  const runsSurvey = profile?.runsSurvey ?? false;
  const pathwayMode = toPathwayMode(profile?.pathwayMode);
  const hasProfile = Boolean(profile);
  const isExecutive = roleTier === 5 || pathwayMode === "executive";

  const liveModuleIds = new Set<ModuleId>([
    "MOD-00",
    "MOD-01",
    "MOD-02",
    "MOD-03",
    "MOD-04",
    "MOD-05",
    "MOD-06",
  ]);

  const items: CatalogModuleItem[] = LEARNING_MODULES.map((mod, idx) => {
    const track = resolveTrackForModule({
      moduleId: mod.module_id,
      roleTier,
      pathwayMode,
      runsSurvey,
    });
    const progress = resolveProgressForModule({
      moduleId: mod.module_id,
      hasProfile,
      isExecutive,
      moduleProgress,
    });
    const isLive = liveModuleIds.has(mod.module_id);
    const toneClasses = ["tone-0", "tone-1", "tone-2", "tone-3"];

    return {
      moduleId: mod.module_id,
      codeNum: mod.module_id.replace("MOD-", ""),
      title: mod.title_id,
      sdiStageTag: mod.sdi_stage_tag,
      estJp: mod.est_jp,
      trackKind: track.trackKind,
      trackLabel: track.trackLabel,
      progressKind: progress.progressKind,
      progressLabel: progress.progressLabel,
      href: isLive ? moduleHrefFor(mod.module_id) : null,
      isLive,
      toneClass: toneClasses[idx % toneClasses.length] ?? "tone-0",
    };
  });

  const hideMod05ByDefault = roleTier === 1 && !runsSurvey && !isExecutive;
  const gridItems = hideMod05ByDefault
    ? items.filter((item) => item.moduleId !== "MOD-05")
    : items;
  const conditionalSurveyItem = hideMod05ByDefault
    ? (items.find((item) => item.moduleId === "MOD-05") ?? null)
    : null;

  const activeFocusItem = isExecutive
    ? null
    : (gridItems.find(
        (item) =>
          item.isLive &&
          item.trackKind === "recommended" &&
          item.progressKind !== "done",
      ) ?? gridItems[1]);

  const totalVisibleLiveCount = gridItems.filter((item) => item.isLive).length;
  const completedLiveCount = gridItems.filter(
    (item) => item.isLive && item.progressKind === "done",
  ).length;

  return (
    <div className="lui-catalog">
      <SdiWorkflowRibbon
        activeStage={
          isExecutive
            ? "Governance"
            : (activeFocusItem?.sdiStageTag ?? "Governance")
        }
        activeRail="both"
        activeSubtask={
          isExecutive
            ? undefined
            : activeFocusItem
              ? `Peta Kurikulum: ${activeFocusItem.moduleId} (${STAGE_LABELS[activeFocusItem.sdiStageTag]})`
              : undefined
        }
      />

      <section
        className="lui-catalog-stage"
        aria-label="Katalog Modul Pembelajaran Statistik Sektoral"
      >
        <div className="lui-catalog-header">
          <div className="lui-catalog-intro">
            <div className="lui-catalog-kicker-row">
              <span className="lui-module-badge">
                {profile ? `${tierMeta.shortTitle} Aktif` : "Diagnostik MOD-00 Belum Diisi"}
              </span>
              <span className="lui-meta-chip">
                {runsSurvey ? "Survei Sektor: Aktif" : "Jalur Kompromin Standar"}
              </span>
              <span className="lui-meta-chip">{opdName}</span>
            </div>
            <h1 className="lui-catalog-title">Katalog Modul MOD-00 sampai MOD-06</h1>
            <p className="lui-catalog-desc">
              Peta utuh pembelajaran 4 Tahap Satu Data Indonesia (Kompromin), Cabang Survei
              kondisional, dan Tata Kelola EPSS. Modul yang sudah Anda kuasai diberi penanda
              Referensi (Bypass) agar waktu belajar fokus pada celah prioritas peran Anda.
            </p>
          </div>

          <div className="lui-catalog-summary">
            <span className="lui-progress-pill">
              {isExecutive
                ? "Jalur Eksekutif JA-08 (Non-Kursus)"
                : `${completedLiveCount} dari ${totalVisibleLiveCount} modul aktif selesai`}
            </span>
            <div className="lui-catalog-shortcuts">
              <Link
                className={`lui-shortcut-pill${dueRetrievalCount > 0 ? " is-due" : ""}`}
                href="/belajar/penyegaran"
                prefetch={false}
              >
                <span>
                  {dueRetrievalCount > 0
                    ? `Penyegaran Hari +7/+21/+60 (${dueRetrievalCount} kartu siap)`
                    : "Penyegaran Hari +7/+21/+60 (Jadwal Tenang)"}
                </span>
              </Link>
              <Link
                className="lui-shortcut-pill"
                href="/belajar/kapston"
                prefetch={false}
              >
                <span>Audit Kapston Tier 3A</span>
              </Link>
              <Link className="lui-secondary-btn" href="/mulai">
                {profile ? "Sesuaikan Peran & Survei" : "Mulai Diagnostik MOD-00"}
              </Link>
            </div>
          </div>
        </div>

        {isExecutive ? (
          <div className="lui-return-loop" role="note">
            <div className="lui-return-loop-copy">
              <span className="lui-sim-kicker lui-sim-kicker--yellow">
                Ringkasan Eksekutif Tier 5
              </span>
              <p className="lui-return-loop-text">
                Peran Pimpinan Daerah berfokus pada keputusan kebijakan non-kursus di JA-08. Anda
                tetap dapat meninjau seluruh peta modul di bawah sebagai referensi pembinaan OPD.
              </p>
            </div>
            <Link className="lui-secondary-btn" href="/">
              Buka Ringkasan Eksekutif JA-08
            </Link>
          </div>
        ) : null}

        <div className="lui-catalog-grid">
          {gridItems.map((item) => (
            <article
              key={item.moduleId}
              className={`lui-cat-card ${item.toneClass} track-${item.trackKind} progress-${item.progressKind}${
                !item.isLive ? " is-upcoming" : ""
              }`}
            >
              <div className="lui-cat-card-top">
                <span className={`lui-cat-num ${item.toneClass}`}>{item.codeNum}</span>
                <div className="lui-cat-badges">
                  <span className={`lui-track-pill is-${item.trackKind}`}>
                    {item.trackLabel}
                  </span>
                  <span className={`lui-state-pill is-${item.progressKind}`}>
                    {item.progressLabel}
                  </span>
                </div>
              </div>

              <div className="lui-cat-meta-row">
                <span className="lui-cat-stage">{STAGE_LABELS[item.sdiStageTag]}</span>
                <span className="lui-cat-jp">{item.estJp} JP</span>
              </div>

              <h2 className="lui-cat-title">{item.title}</h2>

              <div className="lui-cat-foot">
                {item.href ? (
                  <Link className="lui-primary-btn" href={item.href}>
                    {item.progressKind === "done"
                      ? `Tinjau ${item.moduleId}`
                      : item.progressKind === "in_progress"
                        ? `Lanjutkan ${item.moduleId}`
                        : `Buka ${item.moduleId}`}
                  </Link>
                ) : (
                  <span className="lui-upcoming-tag">
                    Disiapkan pada tahap L-05
                  </span>
                )}
              </div>
            </article>
          ))}
        </div>

        {conditionalSurveyItem ? (
          <details className="lui-conditional-details">
            <summary className="lui-conditional-summary">
              <span>
                Cabang Khusus Opsional: MOD-05 Survei &amp; Big Data (Disembunyikan pada jalur
                Kompromin Tier 1 sesuai DEC-009)
              </span>
              <span className="lui-track-pill is-survey">
                {conditionalSurveyItem.trackLabel}
              </span>
            </summary>
            <div className="lui-conditional-body">
              <p className="lui-return-loop-text">
                {conditionalSurveyItem.title} ({conditionalSurveyItem.estJp} JP). Modul ini
                tidak wajib bagi OPD yang 100% menjalankan Kompromin, namun dapat dibuka
                sewaktu-waktu atau diaktifkan melalui penanda survei di MOD-00.
              </p>
              <div className="lui-quick-actions">
                <Link
                  className="lui-secondary-btn"
                  href={conditionalSurveyItem.href ?? "/belajar/MOD-05"}
                >
                  Buka MOD-05 (Opsional)
                </Link>
                <Link className="lui-catalog-back" href="/mulai">
                  Aktifkan Jalur Survei di MOD-00
                </Link>
              </div>
            </div>
          </details>
        ) : null}

        <aside
          className="lui-return-loop"
          aria-label="Siklus Non-Linear Tahap 4 Kembali ke Tahap 2"
        >
          <div className="lui-return-loop-copy">
            <span className="lui-sim-kicker lui-sim-kicker--sky">
              Siklus Umpan Balik Non-Linear SDI (M-12)
            </span>
            <p className="lui-return-loop-text">
              Dari Tahap 4 (MOD-04), jika verifikasi rilis menemukan unit pelapor tertinggal atau
              anomali cakupan, alur memutar kembali ke Tahap 2 (MOD-02 Audit Kelengkapan 4.4)
              sebelum tabel resmi diterbitkan ke Portal SDI.
            </p>
          </div>
          <Link className="lui-secondary-btn" href="/belajar/MOD-02">
            Buka Tahap 2 (MOD-02)
          </Link>
        </aside>
      </section>
    </div>
  );
}
