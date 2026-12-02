"use client";

import { useState } from "react";
import Link from "next/link";
import "./dashboard.css";
import { ArrowUpRight } from "@/components/home/dv-icons";
import { JourneyScroller } from "@/components/home/journey-scroller";
import { LangkahArt } from "@/components/home/langkah-art";
import { PanduRiveStage } from "@/components/home/pandu-rive";
import { Tally } from "@/components/home/tally";
import { targetTitleForKelas } from "@/components/shell/title-pill";
import type { LearnerPath, PathStepStatus } from "@/domain/learning/learner-path";

type Step = { position: number; name: string; status: PathStepStatus };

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
}: {
  path: LearnerPath;
  hasPanduRiv: boolean;
}) {
  const { course } = path;
  const steps: Step[] = course?.steps ?? [];
  const done = steps.filter((s) => s.status === "done").length;
  const targetTitle = course ? (course.title ?? targetTitleForKelas(course.position).title) : path.title;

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

      {/* Main 2-Column Workspace: Left (Editorial Kelas Header + 3-Visible Tactile Cards) | Right (Tangerine Sun Disc + Official Pandu Rive) */}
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
        </div>

        {/* Right Column: Flat Editorial Tangerine Sun Disc + Official Pandu Rive Showcase */}
        <aside className="right-col" aria-label="Karakter Pandu">
          <div className="pandu-showcase">
            <svg className="pandu-sun-disc" viewBox="0 0 360 360" aria-hidden="true">
              <defs>
                <clipPath id="ps-sun-clip">
                  <circle cx="180" cy="180" r="168" />
                </clipPath>
              </defs>
              <g clipPath="url(#ps-sun-clip)">
                <circle className="sun-fill" cx="180" cy="180" r="168" />
                <rect className="sun-cut" x="0" y="232" width="360" height="8" />
                <rect className="sun-cut" x="0" y="256" width="360" height="11" />
                <rect className="sun-cut" x="0" y="284" width="360" height="14" />
                <rect className="sun-cut" x="0" y="316" width="360" height="18" />
              </g>
            </svg>
            <PanduRiveStage hasRiv={hasPanduRiv} engaged={hoveredStep !== null} celebrate={!course} />
          </div>
        </aside>
      </div>

      {/* Grounded Editorial Navy Wave Footer Band (strictly 3 solid colors, zero gradients) */}
      <footer className="home-wave-band" aria-label="Ringkasan target Kelas">
        <svg className="home-wave-crest" viewBox="0 0 1200 48" preserveAspectRatio="none" aria-hidden="true">
          <path
            className="wave-fill"
            d="M0,28 C160,4 340,46 560,22 C760,2 980,44 1200,18 L1200,48 L0,48 Z"
          />
          <path
            className="wave-dash"
            d="M24,36 C180,14 350,50 560,30 C770,12 970,48 1176,26"
            fill="none"
          />
        </svg>
        <div className="home-wave-body">
          <div className="wave-meta">
            <span className="wave-eyebrow">{course ? "Target Gelar Kelas Ini" : "Gelar Aktif"}</span>
            <strong className="wave-title">{targetTitle ?? "Melek Data"}</strong>
          </div>

          <div className="wave-actions">
            {course ? (
              <span className="wave-stat-badge">
                {steps.length - done} Langkah tersisa
              </span>
            ) : null}
            <Link className="wave-link" href="/belajar">
              <span>Lihat semua Kelas</span>
              <ArrowUpRight size={14} />
            </Link>
          </div>
        </div>
      </footer>
    </div>
  );
}
