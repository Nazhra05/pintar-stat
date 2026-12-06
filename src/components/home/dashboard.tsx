import Link from "next/link";
import "./dashboard.css";
import { ArrowRight, CheckIcon, LockIcon } from "@/components/home/dv-icons";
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
  if (kelas === 0 && step >= 1 && step <= 6) {
    return `/belajar/kelas-0/langkah-${step}`;
  }
  return `/belajar/kelas-${kelas}#langkah-${step}`;
}

function formatStepNumber(position: number): string {
  return String(position).padStart(2, "0");
}

export function Dashboard({ path }: { path: LearnerPath }) {
  const { course, completedCourse } = path;
  const displayCourse = course ?? completedCourse ?? null;
  const isAllComplete = !course && Boolean(completedCourse);
  const steps: Step[] = displayCourse?.steps ?? [];
  const done = steps.filter((s) => s.status === "done").length;
  const activeStep = steps.find((s) => s.status === "current") ?? steps[0] ?? null;
  const target = course ? targetTitleForKelas(course.position) : titleInfoFor(path.title);

  return (
    <div className="ps-home">
      <section
        className="stage-panel"
        aria-label={displayCourse ? `Langkah di ${displayCourse.name}` : "Daftar Kelas"}
      >
        <div className="hero-col">
          <div className="hero-meta-row">
            <span className="hero-inst-tag">BPS Kabupaten Solok Selatan</span>
            {displayCourse ? (
              <span className="hero-kelas-badge">
                {isAllComplete ? `Kelas ${displayCourse.position} Tuntas` : `Kelas ${displayCourse.position}`}
              </span>
            ) : null}
          </div>

          <h1 className="hero-title">
            {course
              ? course.name
              : isAllComplete
                ? `Gelar ${target.title} Aktif`
                : "Semua Kelas Sudah Selesai"}
          </h1>

          <p className="hero-desc">
            {course
              ? target.description
              : isAllComplete
                ? `Seluruh 6 Langkah Kelas ${displayCourse?.position ?? 0} sudah tuntas. Kamu tetap bisa membuka ulang tiap Langkah di daftar ini kapan saja.`
                : "Semua Kelas yang tersedia sudah kamu selesaikan. Kelas berikutnya sedang disiapkan."}
          </p>

          {displayCourse ? (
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
                {course ? " (sekitar 15 menit total)" : ""}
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
                <ArrowRight size={15} />
              </Link>
            ) : isAllComplete && displayCourse ? (
              <Link
                className="hero-btn hero-btn--primary"
                href={stepHref(displayCourse.position, 1)}
              >
                <span>Ulangi dari Langkah 1</span>
                <ArrowRight size={15} />
              </Link>
            ) : null}
            <Link
              className={displayCourse ? "hero-btn hero-btn--secondary" : "hero-btn hero-btn--primary"}
              href="/belajar"
            >
              <span>{displayCourse ? "Semua Kelas" : "Buka halaman Belajar"}</span>
              <ArrowRight size={15} />
            </Link>
          </div>
        </div>

        <div className="cards-col">
          {displayCourse ? (
            <JourneyScroller>
              <div className="step-grid">
                {steps.map((step) => {
                  const tone = (step.position - 1) % 4;
                  const ariaLabel = `Langkah ${step.position}: ${step.name} (${STEP_ARIA_STATUS[step.status]})`;
                  const cardBody = (
                    <>
                      <div className="step-card-art" aria-hidden="true">
                        {hasLangkahArt(displayCourse.position, step.position) ? (
                          <LangkahArt step={step.position} />
                        ) : (
                          <Tally count={step.position} className="step-art-tally" />
                        )}
                      </div>

                      <div className="step-card-foot">
                        <span
                          className={`step-badge is-${step.status}${step.status === "current" ? ` tone-${tone}` : ""}`}
                          aria-hidden="true"
                        >
                          <span className="step-badge-label">
                            {step.status === "done" ? (
                              <span className="step-badge-done-row">
                                <CheckIcon size={10} width={3} />
                                <span>Selesai</span>
                              </span>
                            ) : step.status === "upcoming" ? (
                              <span className="step-badge-done-row">
                                <LockIcon size={10} width={2.4} />
                                <span>Terkunci</span>
                              </span>
                            ) : (
                              "Langkah"
                            )}
                          </span>
                          <span className="step-badge-num">{formatStepNumber(step.position)}</span>
                        </span>
                        <h2 className="step-card-title">{step.name}</h2>
                      </div>
                    </>
                  );

                  return (
                    <div
                      key={step.position}
                      className={`dv-pt step-slot is-${step.status}${step.status === "current" ? " is-focus" : ""}`}
                    >
                      {step.status === "upcoming" ? (
                        <article
                          className={`step-card is-upcoming tone-${tone}`}
                          aria-label={ariaLabel}
                        >
                          {cardBody}
                        </article>
                      ) : (
                        <Link
                          className={`step-card is-${step.status} tone-${tone}`}
                          href={stepHref(displayCourse.position, step.position)}
                          aria-label={ariaLabel}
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
