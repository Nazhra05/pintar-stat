"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import "./dashboard.css";
import { ArrowUpRight } from "@/components/home/dv-icons";
import { JourneyScroller } from "@/components/home/journey-scroller";
import { LangkahArt } from "@/components/home/langkah-art";
import { PanduRiveStage } from "@/components/home/pandu-rive";
import { Tally } from "@/components/home/tally";
import { shortOpdName } from "@/components/shell/nav-items";
import { targetTitleForKelas, titleInfoFor } from "@/components/shell/title-pill";
import type { LearnerPath, PathStepStatus } from "@/domain/learning/learner-path";

type Step = { position: number; name: string; status: PathStepStatus };

export type OpdOverview = {
  name: string;
  rank: number;
  total: number;
  monthName: string;
  daysLeft: number;
};

const STATUS_WORD: Record<PathStepStatus, string> = {
  done: "Selesai",
  current: "Sekarang",
  upcoming: "Nanti",
};

function stepHref(kelas: number, step: number): string {
  return kelas === 0 && step === 1 ? "/belajar/kelas-0/langkah-1" : `/belajar/kelas-${kelas}#langkah-${step}`;
}

function hasLangkahArt(kelasPos: number, stepPos: number): boolean {
  return kelasPos === 0 && stepPos >= 1 && stepPos <= 7;
}

export function Dashboard({
  path,
  hasPanduRiv,
  opd,
}: {
  path: LearnerPath;
  hasPanduRiv: boolean;
  opd: OpdOverview;
}) {
  const { course } = path;
  const steps: Step[] = course?.steps ?? [];
  const done = steps.filter((s) => s.status === "done").length;
  const target = course ? targetTitleForKelas(course.position) : titleInfoFor(path.title);
  const targetTitle = course ? (course.title ?? target.title) : target.title;
  const opdShortName = shortOpdName(opd.name);

  const [hoveredStep, setHoveredStep] = useState<Step | null>(null);

  return (
    <div className="ps-home">
      {/* Shared SVG clipPath for the signature top-center scalloped card notch */}
      <svg className="ps-defs" width="0" height="0" aria-hidden="true">
        <defs>
          <clipPath id="ps-notch-card" clipPathUnits="objectBoundingBox">
            <path d="M 0,0.088 C 0,0.036 0.045,0 0.12,0 L 0.255,0 C 0.355,0 0.4,0.056 0.5,0.056 C 0.6,0.056 0.645,0 0.745,0 L 0.88,0 C 0.955,0 1,0.036 1,0.088 L 1,0.912 C 1,0.964 0.955,1 0.88,1 L 0.12,1 C 0.045,1 0,0.964 0,0.912 Z" />
          </clipPath>
        </defs>
      </svg>

      {/* Main 2-Column Workspace: Left (Kelas Deck + 2 Calm Overview Widgets) | Right (Official Pandu Rive on Glacier Canvas) */}
      <div className="workspace-grid">
        <div className="left-col">
          <section className="deck-section" aria-label={course ? `Langkah di ${course.name}` : "Daftar Kelas"}>
            <div className="deck-head">
              <h1 className="deck-title">{course ? course.name : "Semua Kelas selesai"}</h1>
              {course ? (
                <div className="deck-progress-row" aria-label={`Progres ${done} dari ${steps.length} langkah selesai`}>
                  <div className="deck-seg-track" aria-hidden="true">
                    {steps.map((step) => (
                      <span key={step.position} className={`deck-seg is-${step.status}`} />
                    ))}
                  </div>
                  <span className="deck-progress-pill">
                    {done} / {steps.length} selesai
                  </span>
                </div>
              ) : null}
            </div>

            {course ? (
              <JourneyScroller>
                {steps.map((step) => (
                  <div
                    key={step.position}
                    className={`dv-pt deck-slot is-${step.status}${step.status === "current" ? " is-focus" : ""}`}
                    onMouseEnter={() => setHoveredStep(step)}
                    onMouseLeave={() => setHoveredStep(null)}
                  >
                    <Link
                      className="deck-card-btn"
                      href={stepHref(course.position, step.position)}
                      aria-label={`Langkah ${step.position}: ${step.name} (${STATUS_WORD[step.status]})`}
                      onFocus={() => setHoveredStep(step)}
                      onBlur={() => setHoveredStep(null)}
                    >
                      <span className="deck-card-frame">
                        <span className="deck-card-body">
                          <span className="deck-card-top">
                            <span className="deck-step-label">Langkah {step.position}</span>
                            <span className={`deck-pill-state is-${step.status}`}>
                              {STATUS_WORD[step.status]}
                            </span>
                          </span>

                          <span className="deck-art-wrap" aria-hidden="true">
                            {hasLangkahArt(course.position, step.position) ? (
                              <LangkahArt step={step.position} />
                            ) : (
                              <Tally count={step.position} />
                            )}
                          </span>

                          <span className="deck-card-title">{step.name}</span>
                        </span>
                      </span>
                    </Link>
                  </div>
                ))}
              </JourneyScroller>
            ) : (
              <div className="deck-empty">
                <p>Semua Kelas yang tersedia sudah kamu selesaikan. Kelas berikutnya sedang disiapkan.</p>
                <Link className="deck-reset" href="/belajar">
                  Buka halaman Belajar
                </Link>
              </div>
            )}
          </section>

          <div className="overview-row">
            <section className="overview-card overview-title-card" aria-label={course ? "Target Gelar" : "Gelar Aktif"}>
              <span className="overview-emblem-tile" aria-hidden="true">
                <Image src={target.emblem} alt="" width={38} height={38} unoptimized />
              </span>
              <div className="overview-copy">
                <span className="overview-eyebrow">{course ? "Target Gelar" : "Gelar Aktif"}</span>
                <strong className="overview-heading">{targetTitle}</strong>
                <p className="overview-desc">{target.description}</p>
              </div>
            </section>

            <Link
              className="overview-card overview-opd-card"
              href="/peringkat"
              aria-label={`Peringkat OPD ${opdShortName} bulan ${opd.monthName}: posisi ${opd.rank} dari ${opd.total} OPD, sisa ${opd.daysLeft} hari. Buka halaman Peringkat`}
            >
              <span className="overview-rank-badge" aria-hidden="true">
                <strong className="overview-rank-num">#{opd.rank}</strong>
                <span className="overview-rank-of">dari {opd.total}</span>
              </span>
              <div className="overview-copy">
                <strong className="overview-heading overview-opd-name">{opdShortName}</strong>
                <p className="overview-meta">
                  Sisa {opd.daysLeft} hari di {opd.monthName}
                </p>
              </div>
              <span className="overview-arrow" aria-hidden="true">
                <ArrowUpRight size={16} />
              </span>
            </Link>
          </div>
        </div>

        {/* Right Column: Official Pandu Rive standing directly on the clean Glacier Blue canvas */}
        <aside className="right-col" aria-label="Karakter Pandu">
          <div className="pandu-showcase">
            <PanduRiveStage
              hasRiv={hasPanduRiv}
              activeStep={course?.position === 0 ? (hoveredStep?.position ?? 0) : 0}
              celebrate={!course}
            />
          </div>
        </aside>
      </div>
    </div>
  );
}
