import Link from "next/link";
import { assertValidFeedbackPayload } from "@/domain/assessment/feedback-validator";
import type { FeedbackPayload } from "@/domain/curriculum/types";
import "./learning-ui.css";

const STATE_LABELS: Record<FeedbackPayload["correctness_state"], string> = {
  correct: "Tepat",
  partial: "Perlu Dilengkapi",
  incorrect: "Belum Tepat",
};

export interface FtFpFrFeedbackCardProps {
  payload: FeedbackPayload;
  jobAidCode?: string;
  jobAidHref?: string;
  className?: string;
}

export function FtFpFrFeedbackCard({
  payload,
  jobAidCode,
  jobAidHref,
  className,
}: FtFpFrFeedbackCardProps) {
  let validationError: string | null = null;
  try {
    assertValidFeedbackPayload(payload);
  } catch (err) {
    validationError = err instanceof Error ? err.message : "Invalid FeedbackPayload";
  }

  if (validationError) {
    return (
      <section
        className={`lui-feedback lui-feedback--invalid${className ? ` ${className}` : ""}`}
        role="alert"
      >
        <p className="lui-feedback-guard">
          Umpan balik ditahan karena belum memenuhi standar validasi IP-05.
        </p>
      </section>
    );
  }

  const resolvedHref = jobAidHref ?? "/alat-bantu";
  const showJobAidLink = Boolean(jobAidCode || jobAidHref);
  const stateLabel = STATE_LABELS[payload.correctness_state];

  return (
    <section
      className={`lui-feedback is-${payload.correctness_state}${className ? ` ${className}` : ""}`}
      aria-label="Umpan balik pemeriksaan tugas"
    >
      <div className="lui-feedback-head">
        <span className={`lui-feedback-state is-${payload.correctness_state}`}>
          {stateLabel}
        </span>
      </div>

      <div className="lui-feedback-slots">
        <div className="lui-feedback-slot" data-slot="ft">
          <h3 className="lui-slot-title">Koreksi Tugas (FT)</h3>
          <p className="lui-slot-body">{payload.task_correction_ft}</p>
        </div>

        <div className="lui-feedback-slot" data-slot="fp">
          <h3 className="lui-slot-title">Panduan Proses (FP)</h3>
          <p className="lui-slot-body">{payload.process_guidance_fp}</p>
          {showJobAidLink ? (
            <div className="lui-slot-action">
              <Link className="lui-ja-link" href={resolvedHref}>
                <span>{jobAidCode ? `Buka ${jobAidCode} di Alat Bantu` : "Buka Alat Bantu"}</span>
                <svg width={15} height={15} viewBox="0 0 24 24" fill="none" aria-hidden="true">
                  <path
                    d="M7 17 17 7M9 7h8v8"
                    stroke="currentColor"
                    strokeWidth={2.1}
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          ) : null}
        </div>

        <div className="lui-feedback-slot" data-slot="fr">
          <h3 className="lui-slot-title">Cek Meja Kerja Anda (FR)</h3>
          <p className="lui-slot-body">{payload.self_regulation_fr}</p>
        </div>
      </div>
    </section>
  );
}
