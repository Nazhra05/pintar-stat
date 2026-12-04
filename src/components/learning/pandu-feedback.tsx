"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

export type PanduMood = "pointing" | "thinking" | "stop";
export type FeedbackTone = "success" | "insight" | "alert";

const PANDU_SRC: Record<PanduMood, string> = {
  pointing: "/pandu/pointing.webp",
  thinking: "/pandu/thinking.webp",
  stop: "/pandu/stop.webp",
};

type PanduFeedbackProps = {
  mood: PanduMood;
  tone: FeedbackTone;
  message: ReactNode;
  actionLabel?: string;
  actionDisabled?: boolean;
  onAction?: () => void;
  secondaryActionLabel?: string;
  onSecondaryAction?: () => void;
};

/**
 * Compact inline Pandu avatar beside 1-sentence micro-feedback (D-31).
 */
export function PanduFeedback({
  mood,
  tone,
  message,
  actionLabel,
  actionDisabled = false,
  onAction,
  secondaryActionLabel,
  onSecondaryAction,
}: PanduFeedbackProps) {
  return (
    <motion.div
      className={`pandu-bar is-${tone}`}
      role="status"
      aria-live="polite"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: 6 }}
      transition={{ duration: 0.2 }}
    >
      <div className="pandu-bar-body">
        <span className="pandu-avatar" aria-hidden="true">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={PANDU_SRC[mood]} alt="" width={46} height={46} />
        </span>
        <p className="pandu-msg">{message}</p>
      </div>

      {actionLabel && onAction ? (
        <div className="pandu-actions">
          {secondaryActionLabel && onSecondaryAction ? (
            <button
              type="button"
              className="lesson-cta-secondary"
              disabled={actionDisabled}
              onClick={onSecondaryAction}
            >
              {secondaryActionLabel}
            </button>
          ) : null}
          <button
            type="button"
            className="lesson-cta"
            disabled={actionDisabled}
            onClick={onAction}
          >
            {actionLabel}
          </button>
        </div>
      ) : null}
    </motion.div>
  );
}
