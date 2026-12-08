import Image from "next/image";
import Link from "next/link";
import "./dashboard.css";
import { CheckIcon } from "@/components/home/dv-icons";
import { ExecutiveJa08View } from "@/components/home/executive-ja08-view";
import { ModuleArt } from "@/components/home/langkah-art";
import { shortOpdName } from "@/components/shell/nav-items";
import {
  buildBerandaModules,
  type BerandaModuleStatus,
  type DiagnosticPathwayMode,
  type RoleTierNumber,
} from "@/domain/assessment/diagnostic-router";
import {
  getJobAidDisplay,
  getModuleDisplay,
  getRoleTierDisplay,
  type AccentTone,
} from "@/domain/curriculum/display-copy";
import type { JobAidId } from "@/domain/job-aids/job-aids";
import { computeModuleCompletionSummary } from "@/domain/learning/progress-parity";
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

const SHORTCUT_TOOL_IDS: readonly JobAidId[] = ["JA-01", "JA-02", "JA-06"] as const;

const PILL_ACCENT_CLASS: Record<AccentTone, string> = {
  lime: "ps-pill--lime",
  yellow: "ps-pill--yellow",
  sky: "ps-pill--sky",
  magenta: "ps-pill--magenta",
  orange: "ps-pill--orange",
};

const ART_ACCENT_CLASS: Record<AccentTone, string> = {
  lime: "tone-lime",
  yellow: "tone-yellow",
  sky: "tone-sky",
  magenta: "tone-magenta",
  orange: "tone-orange",
};

const STATUS_LABEL: Record<BerandaModuleStatus, string> = {
  done: "Selesai",
  current: "Sedang Dipelajari",
  recommended: "Berikutnya",
  reference: "Referensi",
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

function padTwo(n: number): string {
  return String(n).padStart(2, "0");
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
  const roleDisplay = getRoleTierDisplay(roleTier);
  const shortOpd = shortOpdName(opdName);

  const { completedModuleIds } = computeModuleCompletionSummary(moduleProgress);

  const cards = buildBerandaModules({
    roleTier,
    runsSurvey,
    pathwayMode,
    completedModuleIds,
    diagnosticCompleted: Boolean(profile),
  });

  const primaryCards = cards.filter((c) => {
    if (c.status === "reference") return false;
    if (pathwayMode !== "novice" && c.moduleId === "MOD-00") return false;
    return true;
  });
  const journeyColCount =
    cards.length === 1
      ? 1
      : cards.length === 2
        ? 2
        : cards.length === 3 || cards.length === 6
          ? 3
          : 4;
  const doneCount = primaryCards.filter((c) => c.status === "done").length;
  const allPrimaryDone = Boolean(profile) && primaryCards.length > 0 && doneCount === primaryCards.length;
  const focusCard =
    cards.find((c) => c.isFocus) ?? primaryCards[0] ?? cards[0] ?? null;
  const focusDisplay = focusCard ? getModuleDisplay(focusCard.moduleId) : null;
  const progressPercent =
    primaryCards.length > 0 ? Math.round((doneCount / primaryCards.length) * 100) : 0;

  const heroHeadline = !profile
    ? "SIAPKAN JALUR BELAJAR ANDA"
    : allPrimaryDone
      ? "SEMUA TOPIK UTAMA SELESAI"
      : "LANJUTKAN BELAJAR HARI INI";

  const primaryCtaHref = !profile
    ? "/mulai"
    : allPrimaryDone
      ? "/belajar/kapston"
      : focusCard?.href ?? "/belajar";

  const primaryCtaText = !profile
    ? "Mulai Cek Awal (3 Menit)"
    : allPrimaryDone
      ? "Coba Ujian Audit Kasus"
      : focusDisplay
        ? `${doneCount > 0 ? "Lanjutkan" : "Mulai"}: ${focusDisplay.shortTitle}`
        : "Lihat Semua Topik";

  return (
    <div className="ps-beranda">
      {/* Section 1: Next-Action Hero Stage */}
      <section className="ps-stage beranda-hero" aria-label="Fokus belajar saat ini">
        <div className="beranda-hero-main">
          <div className="beranda-meta-row">
            <span className="beranda-role-pill">
              {profile ? roleDisplay.label : "Belum Atur Peran"}
            </span>
            <span className="beranda-opd-pill" title={opdName}>
              {shortOpd}
            </span>
          </div>

          <h1 className="beranda-h1">{heroHeadline}</h1>

          {!profile ? (
            <div className="beranda-focus-box">
              <div className="beranda-focus-top">
                <span className="ps-pill ps-pill--sky">CEK AWAL</span>
                <span className="beranda-duration">3 menit</span>
              </div>
              <h2 className="beranda-focus-title">Penyesuaian Peran &amp; Cek Awal</h2>
              <p className="beranda-focus-why">
                Pilih peran Anda di OPD dan jawab beberapa pertanyaan singkat agar materi belajar
                langsung relevan dengan pekerjaan harian Anda.
              </p>
            </div>
          ) : allPrimaryDone ? (
            <div className="beranda-focus-box">
              <div className="beranda-focus-top">
                <span className="ps-pill ps-pill--magenta">EVALUASI MANDIRI</span>
                <span className="beranda-duration">30 menit</span>
              </div>
              <h2 className="beranda-focus-title">Ujian Audit Kasus Data</h2>
              <p className="beranda-focus-why">
                Seluruh topik utama Anda telah tuntas. Uji ketelitian memeriksa 10 temuan pada
                contoh berkas OPD sebagai salah satu syarat 20 JP.
              </p>
            </div>
          ) : focusDisplay ? (
            <div className="beranda-focus-box">
              <div className="beranda-focus-top">
                <span className={`ps-pill ${PILL_ACCENT_CLASS[focusDisplay.accent]}`}>
                  {focusDisplay.pillLabel}
                </span>
                <span className="beranda-duration">{focusDisplay.durationLabel}</span>
              </div>
              <h2 className="beranda-focus-title">{focusDisplay.title}</h2>
              <p className="beranda-focus-why">{focusDisplay.summary}</p>
            </div>
          ) : null}

          {profile && primaryCards.length > 0 ? (
            <div
              className="beranda-progress"
              aria-label={`Progres ${doneCount} dari ${primaryCards.length} topik utama selesai`}
            >
              <div className="beranda-progress-track" aria-hidden="true">
                <span
                  className="beranda-progress-fill"
                  style={{ width: `${progressPercent}%` }}
                />
              </div>
              <span className="beranda-progress-label">
                {doneCount} dari {primaryCards.length} topik utama selesai
              </span>
            </div>
          ) : null}

          <div className="beranda-hero-actions">
            <Link className="ps-btn" href={primaryCtaHref}>
              <span>{primaryCtaText}</span>
              <span className="ps-btn-arrow" aria-hidden="true">
                ↗
              </span>
            </Link>
            <Link className="ps-btn ps-btn--secondary" href="/belajar">
              Lihat Semua Topik
            </Link>
          </div>
        </div>

        <aside className="beranda-hero-side" aria-label="Status penyimpanan progres">
          <div className="beranda-pandu-pod">
            <Image
              src="/karakter/pandu-sambut.webp"
              alt=""
              width={260}
              height={325}
              priority
              unoptimized
              className="beranda-pandu-img"
            />
          </div>
          <p className="beranda-pandu-caption">
            Progres tersimpan otomatis di perangkat ini.
          </p>
        </aside>
      </section>

      {/* Section 2: Conditional 2-Minute Refresher Banner (hidden when dueRetrievalCount === 0) */}
      {dueRetrievalCount > 0 ? (
        <section className="beranda-refresher" aria-label="Latihan singkat pengingat">
          <div className="beranda-refresher-left">
            <span className="ps-pill ps-pill--yellow">2 MENIT</span>
            <p className="beranda-refresher-text">
              Ada {dueRetrievalCount} pertanyaan pengingat siap dijawab tanpa batas waktu.
            </p>
          </div>
          <Link className="ps-btn ps-btn--sm" href="/belajar/penyegaran">
            <span>Buka Latihan</span>
            <span className="ps-btn-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </section>
      ) : null}

      {/* Section 3: Peta Perjalanan Belajar Anda */}
      <section className="beranda-section" aria-labelledby="beranda-journey-title">
        <div className="beranda-section-head">
          <div>
            <h2 id="beranda-journey-title" className="beranda-section-title">
              Jalur Belajar Anda
            </h2>
            <p className="beranda-section-sub">
              Pilih topik di bawah untuk mulai belajar singkat 5 sampai 10 menit per unit.
            </p>
          </div>
          <Link className="ps-btn ps-btn--secondary ps-btn--sm" href="/mulai">
            Ubah Peran
          </Link>
        </div>

        <div className={`beranda-journey-grid beranda-journey-grid--cols-${journeyColCount}`}>
          {cards.map((card, index) => {
            const display = getModuleDisplay(card.moduleId);
            const isReference =
              card.status === "reference" ||
              (pathwayMode !== "novice" && card.moduleId === "MOD-00");
            const isCurrent = card.status === "current";
            const isDone = card.status === "done";
            const stepLabel = isReference ? "OPSIONAL" : `TOPIK ${padTwo(index + 1)}`;
            const pillClass = isReference
              ? "ps-pill--soft"
              : PILL_ACCENT_CLASS[display.accent];
            const statusText = STATUS_LABEL[card.status];

            return (
              <Link
                key={card.moduleId}
                href={card.href}
                className={`ps-step-card beranda-journey-card is-${card.status} ${ART_ACCENT_CLASS[display.accent]}`}
                aria-label={`${display.shortTitle}, ${statusText}, ${display.durationLabel}`}
              >
                <div className="beranda-card-top">
                  <span className={`ps-pill ${pillClass}`}>{stepLabel}</span>
                  <span className={`beranda-status-tag is-${card.status}`}>
                    {isDone ? <CheckIcon size={12} width={2.6} /> : null}
                    <span>{statusText}</span>
                  </span>
                </div>

                <div className="beranda-card-art" aria-hidden="true">
                  <ModuleArt moduleId={card.moduleId} />
                </div>

                <div className="beranda-card-body">
                  <h3 className="beranda-card-title">{display.shortTitle}</h3>
                  <span className="beranda-card-duration">{display.durationLabel}</span>
                </div>

                <div className="beranda-card-foot">
                  <span className={isCurrent ? "beranda-card-cta is-current" : "beranda-card-cta"}>
                    {isCurrent
                      ? "Lanjutkan ↗"
                      : isDone
                        ? "Lihat Ulang ↗"
                        : "Buka Topik ↗"}
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Section 4: Pintasan Alat Kerja Cepat */}
      <section className="ps-stage beranda-shortcuts" aria-labelledby="beranda-shortcuts-title">
        <div className="beranda-section-head">
          <div>
            <h2 id="beranda-shortcuts-title" className="beranda-section-title">
              Alat Kerja Paling Sering Dipakai
            </h2>
            <p className="beranda-section-sub">
              Formulir dan daftar cek siap cetak yang dapat dipakai langsung di meja kerja OPD.
            </p>
          </div>
          <Link className="ps-btn ps-btn--secondary ps-btn--sm" href="/alat-bantu">
            <span>Buka Alat Kerja</span>
            <span className="ps-btn-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>

        <div className="beranda-shortcut-grid">
          {SHORTCUT_TOOL_IDS.map((toolId) => {
            const tool = getJobAidDisplay(toolId);
            return (
              <Link key={toolId} href="/alat-bantu" className="ps-step-card beranda-shortcut-card">
                <span className={`ps-pill ${PILL_ACCENT_CLASS[tool.accent]}`}>
                  {tool.pillLabel}
                </span>
                <h3 className="beranda-card-title">{tool.shortTitle}</h3>
                <p className="beranda-shortcut-desc">{tool.summary}</p>
                <span className="beranda-card-cta">Buka Formulir ↗</span>
              </Link>
            );
          })}
        </div>
      </section>
    </div>
  );
}
