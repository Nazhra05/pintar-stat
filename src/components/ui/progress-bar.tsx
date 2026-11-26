"use client";

import { motion, useReducedMotion } from "motion/react";

export type ProgressBarTone = "accent" | "correct";

export interface ProgressBarProps {
  value: number;
  max?: number;
  tone?: ProgressBarTone;
  "aria-label": string;
  className?: string;
}

const TONE_CLASSES: Record<ProgressBarTone, string> = {
  accent: "bg-[var(--accent)]",
  correct: "bg-[var(--correct)]",
};

export function ProgressBar({
  value,
  max = 100,
  tone = "accent",
  "aria-label": ariaLabel,
  className = "",
}: ProgressBarProps) {
  const shouldReduceMotion = useReducedMotion();
  const safeMax = Number.isFinite(max) && max > 0 ? max : 100;
  const safeValue = Number.isFinite(value)
    ? Math.min(Math.max(value, 0), safeMax)
    : 0;
  const percent = Math.round((safeValue / safeMax) * 100);

  return (
    <div
      role="progressbar"
      aria-valuenow={safeValue}
      aria-valuemin={0}
      aria-valuemax={safeMax}
      aria-label={ariaLabel}
      className={[
        "h-3 w-full overflow-hidden rounded-[var(--radius-pill)] bg-[var(--surface-muted)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <motion.div
        initial={shouldReduceMotion ? false : { width: 0 }}
        animate={{ width: `${percent}%` }}
        transition={
          shouldReduceMotion
            ? { duration: 0 }
            : { duration: 0.4, ease: [0.22, 1, 0.36, 1] }
        }
        className={`h-full rounded-[var(--radius-pill)] ${TONE_CLASSES[tone]}`}
      />
    </div>
  );
}
