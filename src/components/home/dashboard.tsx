import Link from "next/link";
import "./dashboard.css";
import { ArrowUpRight } from "@/components/home/dv-icons";
import { JourneyScroller } from "@/components/home/journey-scroller";
import { targetTitleForKelas, titleInfoFor } from "@/components/shell/title-pill";
import type { LearnerPath, PathStepStatus } from "@/domain/learning/learner-path";

type Step = { position: number; name: string; status: PathStepStatus };

const STEP_SUBTITLE: Record<PathStepStatus, string> = {
  done: "Sudah selesai",
  current: "Buka materi langkah ini",
  upcoming: "Langkah berikutnya",
};

const STEP_ARIA_STATUS: Record<PathStepStatus, string> = {
  done: "Selesai",
  current: "Sekarang",
  upcoming: "Nanti",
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
          <h1 className="hero-title">
            {course ? (
              <>
                <span className="hero-title-main">{course.name}</span>
                <span className="hero-title-highlight">
                  {steps.length} Langkah di Kelas {course.position}
                </span>
              </>
            ) : (
              <>
                <span className="hero-title-main">Semua Kelas</span>
                <span className="hero-title-highlight">Sudah Selesai</span>
              </>
            )}
          </h1>

          <p className="hero-desc">
            {course
              ? target.description
              : "Semua Kelas yang tersedia sudah kamu selesaikan. Kelas berikutnya sedang disiapkan."}
          </p>

          {course ? (
            <div
              className="hero-progress"
              aria-label={`Progres ${done} dari ${steps.length} langkah selesai`}
            >
              <div className="hero-seg-track" aria-hidden="true">
                {steps.map((step) => (
                  <span key={step.position} className={`hero-seg is-${step.status}`} />
                ))}
              </div>
              <span className="hero-progress-text">
                {done} dari {steps.length} langkah selesai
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
                  return (
                    <div
                      key={step.position}
                      className={`dv-pt step-slot is-${step.status}${step.status === "current" ? " is-focus" : ""}`}
                    >
                      <Link
                        className={`step-card is-${step.status}`}
                        href={stepHref(course.position, step.position)}
                        aria-label={`Langkah ${step.position}: ${step.name} (${STEP_ARIA_STATUS[step.status]})`}
                      >
                        <div className="step-card-top">
                          <span className={`step-pill tone-${tone}`}>
                            Langkah {formatStepNumber(step.position)}
                          </span>
                        </div>

                        <div className="step-card-foot">
                          {step.status === "current" ? (
                            <span className="step-active-tag">
                              {done > 0 ? "Lanjutkan" : "Mulai sekarang"}
                            </span>
                          ) : null}
                          <h2 className="step-card-title">{step.name}</h2>
                          <p className="step-card-sub">{STEP_SUBTITLE[step.status]}</p>
                        </div>
                      </Link>
                    </div>
                  );
                })}
              </div>
            </JourneyScroller>
          ) : (
            <div className="step-empty">
              <span className="step-pill tone-0">Selesai</span>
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
