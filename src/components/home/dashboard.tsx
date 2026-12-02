import Link from "next/link";
import "./dashboard.css";
import { ArrowUpRight, CheckIcon, LockIcon } from "@/components/home/dv-icons";
import { JourneyScroller } from "@/components/home/journey-scroller";
import { hasLangkahArt, LangkahArt } from "@/components/home/langkah-art";
import { Tally } from "@/components/home/tally";
import { targetTitleForKelas, titleInfoFor } from "@/components/shell/title-pill";
import type { LearnerPath, PathStepStatus } from "@/domain/learning/learner-path";

type Step = { position: number; name: string; status: PathStepStatus };

const STEP_ARIA_STATUS: Record<PathStepStatus, string> = {
  done: "Selesai",
  current: "Sekarang",
  upcoming: "Belum terbuka",
};

function stepHref(kelas: number, step: number): string {
  return kelas === 0 && step === 1 ? "/belajar/kelas-0/langkah-1" : `/belajar/kelas-${kelas}#langkah-${step}`;
}

function formatStepNumber(position: number): string {
  return String(position).padStart(2, "0");
}

export function Dashboard({ path }: { path: LearnerPath }) {
  const { course } = path;
  const steps: Step[] = course?.steps ?? [];
  const done = steps.filter((s) => s.status === "done").length;
  const activeStep = steps.find((s) => s.status === "current") ?? steps[0] ?? null;
  const target = course ? targetTitleForKelas(course.position) : titleInfoFor(path.title);

  return (
    <div className="ps-home">
      <section
        className="stage-panel"
        aria-label={course ? `Langkah di ${course.name}` : "Daftar Kelas"}
      >
        <div className="hero-col">
          {course ? <span className="hero-kelas-badge">Kelas {course.position}</span> : null}

          <h1 className="hero-title">
            {course ? course.name : "Semua Kelas Sudah Selesai"}
          </h1>

          <p className="hero-desc">
            {course
              ? target.description
              : "Semua Kelas yang tersedia sudah kamu selesaikan. Kelas berikutnya sedang disiapkan."}
          </p>

          {course ? (
            <div
              className="hero-progress"
              aria-label={`Progres ${done} dari ${steps.length} Langkah selesai`}
            >
              <div className="hero-seg-track" aria-hidden="true">
                {steps.map((step) => (
                  <span key={step.position} className={`hero-seg is-${step.status}`} />
                ))}
              </div>
              <span className="hero-progress-text">
                {done} dari {steps.length} Langkah selesai
              </span>
            </div>
          ) : null}

          <div className="hero-actions">
            {course && activeStep ? (
              <Link
                className="hero-btn hero-btn--primary"
                href={stepHref(course.position, activeStep.position)}
              >
                <span>
                  {done > 0 ? "Lanjut Langkah" : "Mulai Langkah"} {activeStep.position}
                </span>
                <ArrowUpRight size={15} />
              </Link>
            ) : null}
            <Link
              className={course ? "hero-btn hero-btn--secondary" : "hero-btn hero-btn--primary"}
              href="/belajar"
            >
              <span>{course ? "Semua Kelas" : "Buka halaman Belajar"}</span>
              <ArrowUpRight size={15} />
            </Link>
          </div>
        </div>

        <div className="cards-col">
          {course ? (
            <JourneyScroller>
              <div className="step-grid">
                {steps.map((step) => {
                  const tone = (step.position - 1) % 4;
                  const cardBody = (
                    <>
                      <div className="step-card-head">
                        <span
                          className={`step-pill is-${step.status}${step.status === "current" ? ` tone-${tone}` : ""}`}
                        >
                          {step.status === "done" ? <CheckIcon size={13} width={2.8} /> : null}
                          {step.status === "upcoming" ? <LockIcon size={12} width={2.2} /> : null}
                          <span>Langkah {formatStepNumber(step.position)}</span>
                        </span>

                        <span className="step-card-art" aria-hidden="true">
                          {hasLangkahArt(course.position, step.position) ? (
                            <LangkahArt step={step.position} />
                          ) : (
                            <Tally count={step.position} className="step-art-tally" />
                          )}
                        </span>
                      </div>

                      <div className="step-card-foot">
                        {step.status === "current" ? (
                          <span className="step-active-tag">
                            <span>{done > 0 ? "Lanjutkan" : "Mulai sekarang"}</span>
                            <ArrowUpRight size={13} width={2.4} />
                          </span>
                        ) : null}
                        <h2 className="step-card-title">{step.name}</h2>
                        {step.status === "done" ? (
                          <p className="step-card-sub">Sudah selesai</p>
                        ) : null}
                        {step.status === "upcoming" ? (
                          <p className="step-card-sub">Belum terbuka</p>
                        ) : null}
                      </div>
                    </>
                  );

                  return (
                    <div
                      key={step.position}
                      className={`dv-pt step-slot is-${step.status}${step.status === "current" ? " is-focus" : ""}`}
                    >
                      {step.status === "upcoming" ? (
                        <article className={`step-card is-upcoming tone-${tone}`}>
                          {cardBody}
                        </article>
                      ) : (
                        <Link
                          className={`step-card is-${step.status} tone-${tone}`}
                          href={stepHref(course.position, step.position)}
                          aria-label={`Langkah ${step.position}: ${step.name} (${STEP_ARIA_STATUS[step.status]})`}
                        >
                          {cardBody}
                        </Link>
                      )}
                    </div>
                  );
                })}
              </div>
            </JourneyScroller>
          ) : (
            <div className="step-empty">
              <span className="step-pill is-done">
                <CheckIcon size={13} width={2.8} />
                <span>Selesai</span>
              </span>
              <h2 className="step-card-title">Semua Kelas tuntas</h2>
              <p className="step-card-sub">
                Kamu sudah menyelesaikan seluruh materi yang tersedia saat ini.
              </p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
