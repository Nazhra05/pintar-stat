import Link from "next/link";
import "./dashboard.css";
import { ArrowRight, CheckIcon } from "@/components/home/dv-icons";
import { ExecutiveJa08View } from "@/components/home/executive-ja08-view";
import { JourneyScroller } from "@/components/home/journey-scroller";
import { ModuleArt } from "@/components/home/langkah-art";
import { SdiWorkflowRibbon } from "@/components/learning/sdi-workflow-ribbon";
import {
  buildBerandaModules,
  roleTierMetaFor,
  type BerandaModuleStatus,
  type DiagnosticPathwayMode,
  type RoleTierNumber,
} from "@/domain/assessment/diagnostic-router";
import type { SDIStageTag } from "@/domain/curriculum/types";
import type {
  LearnerProfileRecord,
  ModuleProgressRecord,
} from "@/infrastructure/db/learning-repository";

export interface DashboardProps {
  opdName: string;
  profile: LearnerProfileRecord | null;
  moduleProgress: ModuleProgressRecord[];
  dueRetrievalCount: number;
}

const STATUS_ARIA: Record<BerandaModuleStatus, string> = {
  done: "Selesai",
  current: "Fokus Sekarang",
  recommended: "Jalur Utama",
  reference: "Referensi Opsional",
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

function moduleNumOf(moduleId: string): string {
  return moduleId.replace("MOD-", "");
}

function headlineForPathway(
  hasProfile: boolean,
  mode: DiagnosticPathwayMode,
): string {
  if (!hasProfile) {
    return "Peta Jalur Statistik Sektoral";
  }
  if (mode === "bypass") {
    return "Jalur Akselerasi Tata Kelola";
  }
  if (mode === "intermediate") {
    return "Jalur Pelengkapan Praktisi";
  }
  return "Alur Kerja Kompromin Terpandu";
}

function descriptionForPathway(
  hasProfile: boolean,
  mode: DiagnosticPathwayMode,
  roleLabel: string,
): string {
  if (!hasProfile) {
    return "Mulai diagnostik singkat MOD-00 (maksimal 10 menit) untuk menyesuaikan modul sesuai peran OPD Anda tanpa mengulang materi yang sudah dikuasai.";
  }
  if (mode === "bypass") {
    return `Hasil diagnostik ${roleLabel} membuka jalur langsung menuju audit eviden EPSS di MOD-06 dan Alat Bantu JA-01 sampai JA-07. Modul dasar tetap tersedia sebagai referensi opsional.`;
  }
  if (mode === "intermediate") {
    return `Jalur ${roleLabel} melewati definisi dasar dan berfokus pada tugas pelengkapan tabel rapi, kelengkapan unit 4.4, dan kontrol privasi 6.4.`;
  }
  return `Jalur penuh ${roleLabel} memandu langkah demi langkah dari perencanaan SDS hingga publikasi dan reviu tahunan berbasis contoh OPD nyata.`;
}

function activeStageForFocus(stage: SDIStageTag | undefined): SDIStageTag {
  return stage ?? "Governance";
}

export function Dashboard({
  opdName,
  profile,
  moduleProgress,
  dueRetrievalCount,
}: DashboardProps) {
  const roleTier = toRoleTier(profile?.roleTier);

  if (roleTier === 5) {
    return <ExecutiveJa08View opdName={opdName} />;
  }

  const runsSurvey = profile?.runsSurvey ?? false;
  const pathwayMode = toPathwayMode(profile?.pathwayMode);
  const tierMeta = roleTierMetaFor(roleTier);

  const completedModuleIds = new Set(
    moduleProgress
      .filter((row) => row.status === "done" || row.status === "completed")
      .map((row) => row.moduleId),
  );

  const cards = buildBerandaModules({
    roleTier,
    runsSurvey,
    pathwayMode,
    completedModuleIds,
    diagnosticCompleted: Boolean(profile),
  });

  const primaryCards = cards.filter((c) => c.status !== "reference");
  const doneCount = primaryCards.filter((c) => c.status === "done").length;
  const focusCard =
    cards.find((c) => c.isFocus) ?? primaryCards[0] ?? cards[0] ?? null;
  const activeStage = activeStageForFocus(focusCard?.sdiStageTag);

  return (
    <div className="ps-home">
      <section className="stage-panel" aria-label="Beranda Jalur Belajar PINTAR-STAT">
        <div className="hero-col">
          <div className="hero-meta-row">
            <span className="hero-inst-tag">BPS Kabupaten Solok Selatan</span>
            <span className="hero-kelas-badge">
              {profile ? `${tierMeta.shortTitle} Aktif` : "Belum Triage MOD-00"}
            </span>
          </div>

          <h1 className="hero-title">
            {headlineForPathway(Boolean(profile), pathwayMode)}
          </h1>

          <p className="hero-desc">
            {descriptionForPathway(Boolean(profile), pathwayMode, tierMeta.label)}
          </p>

          <div
            className="hero-progress"
            aria-label={`Progres ${doneCount} dari ${primaryCards.length} modul selesai`}
          >
            <div className="hero-seg-track" aria-hidden="true">
              {primaryCards.map((card) => (
                <span
                  key={card.moduleId}
                  className={`hero-seg is-${card.status === "done" ? "done" : card.isFocus ? "current" : "upcoming"}`}
                />
              ))}
            </div>
            <span className="hero-progress-text">
              {doneCount} dari {primaryCards.length} modul jalur utama selesai
            </span>
          </div>

          {dueRetrievalCount > 0 ? (
            <Link className="hero-retrieval-pill" href="/saya">
              <span>Penyegaran Tertunda: {dueRetrievalCount} kartu (2 menit)</span>
              <ArrowRight size={14} />
            </Link>
          ) : (
            <div className="hero-retrieval-pill is-calm">
              <span>Jadwal Penyegaran Terjarak: Tidak ada antrean tertunda</span>
            </div>
          )}

          <div className="hero-actions">
            {!profile ? (
              <Link className="hero-btn hero-btn--primary" href="/mulai">
                <span>Mulai Diagnostik MOD-00</span>
                <ArrowRight size={15} />
              </Link>
            ) : focusCard ? (
              <Link className="hero-btn hero-btn--primary" href={focusCard.href}>
                <span>
                  {focusCard.moduleId === "MOD-00"
                    ? "Buka Diagnostik MOD-00"
                    : `Lanjut ${focusCard.moduleId}`}
                </span>
                <ArrowRight size={15} />
              </Link>
            ) : null}

            <Link className="hero-btn hero-btn--secondary" href="/alat-bantu">
              <span>Alat Bantu (JA-01..08)</span>
            </Link>

            {profile ? (
              <Link className="hero-btn hero-btn--secondary" href="/mulai">
                <span>Ubah Peran</span>
              </Link>
            ) : null}
          </div>
        </div>

        <div className="cards-col">
          <SdiWorkflowRibbon
            activeStage={activeStage}
            activeRail="both"
            activeSubtask={focusCard ? `${focusCard.moduleId} ${focusCard.shortTitle}` : undefined}
            compact
            className="beranda-ribbon"
          />

          <JourneyScroller>
            <div className="step-grid">
              {cards.map((card, idx) => {
                const tone = idx % 4;
                const cardStateClass =
                  card.status === "done"
                    ? "is-done"
                    : card.status === "current"
                      ? "is-current"
                      : card.status === "reference"
                        ? "is-reference"
                        : "is-recommended";

                const badgeLabel =
                  card.status === "done"
                    ? "Selesai"
                    : card.status === "reference"
                      ? "Referensi"
                      : "Modul";

                const ariaLabel = `${card.moduleId}: ${card.shortTitle} (${STATUS_ARIA[card.status]})`;

                return (
                  <div
                    key={card.moduleId}
                    className={`dv-pt step-slot ${cardStateClass}${card.isFocus ? " is-focus" : ""}`}
                  >
                    <Link
                      className={`step-card ${cardStateClass} tone-${tone}`}
                      href={card.href}
                      aria-label={ariaLabel}
                    >
                      <div className="step-card-art" aria-hidden="true">
                        <ModuleArt moduleId={card.moduleId} />
                      </div>

                      <div className="step-card-foot">
                        <span
                          className={`step-badge ${cardStateClass}${card.status === "current" || card.status === "recommended" ? ` tone-${tone}` : ""}`}
                          aria-hidden="true"
                        >
                          <span className="step-badge-label">
                            {card.status === "done" ? (
                              <span className="step-badge-done-row">
                                <CheckIcon size={10} width={3} />
                                <span>{badgeLabel}</span>
                              </span>
                            ) : (
                              badgeLabel
                            )}
                          </span>
                          <span className="step-badge-num">
                            {moduleNumOf(card.moduleId)}
                          </span>
                        </span>
                        <h2 className="step-card-title">{card.shortTitle}</h2>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </JourneyScroller>
        </div>
      </section>
    </div>
  );
}
