"use client";

import Link from "next/link";
import { useEffect } from "react";

function BackArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M10.5 3.5L5.5 8l5 4.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

type LessonTopbarProps = {
  stepNumber: number;
  screen: number;
  totalScreens: number;
  furthestScreen: number;
  onGoToScreen: (next: number) => void;
};

/**
 * Shared top navigation bar for all Kelas 0 Langkah screens.
 * Surfaces active step context, explicit previous-screen navigation, and clickable progress segments.
 */
export function LessonTopbar({
  stepNumber,
  screen,
  totalScreens,
  furthestScreen,
  onGoToScreen,
}: LessonTopbarProps) {
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [screen]);

  return (
    <header className="lesson-topbar">
      <div className="lesson-topbar-inner">
        <div className="lesson-topbar-left">
          <Link href="/" className="lesson-back-btn">
            <BackArrowIcon />
            <span>Beranda</span>
          </Link>
          <span className="lesson-step-tag" aria-label={`Langkah ${stepNumber}`}>
            <span className="lesson-step-full">Langkah {stepNumber}</span>
            <span className="lesson-step-short" aria-hidden="true">
              L{stepNumber}
            </span>
          </span>
        </div>

        <nav
          className="lesson-progress"
          style={{ gridTemplateColumns: `repeat(${totalScreens}, minmax(0, 1fr))` }}
          aria-label={`Progres layar Langkah ${stepNumber}`}
        >
          {Array.from({ length: totalScreens }, (_, i) => {
            const n = i + 1;
            const isDone = n < screen;
            const isCurrent = n === screen;
            const canJump = n <= furthestScreen && n !== screen;
            return (
              <button
                key={n}
                type="button"
                className={`lesson-seg${isDone ? " is-done" : ""}${isCurrent ? " is-current" : ""}`}
                disabled={!canJump}
                aria-label={`Layar ${n} dari ${totalScreens}`}
                aria-current={isCurrent ? "step" : undefined}
                onClick={() => canJump && onGoToScreen(n)}
              />
            );
          })}
        </nav>

        <div className="lesson-topbar-right">
          {screen > 1 ? (
            <button
              type="button"
              className="lesson-prev-btn"
              aria-label={`Kembali ke layar ${screen - 1}`}
              onClick={() => onGoToScreen(screen - 1)}
            >
              <BackArrowIcon />
              <span className="lesson-prev-label">Sebelumnya</span>
            </button>
          ) : null}
          <span className="lesson-counter" aria-live="polite">
            {screen} / {totalScreens}
          </span>
        </div>
      </div>
    </header>
  );
}
