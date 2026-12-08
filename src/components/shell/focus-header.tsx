"use client";

import Link from "next/link";
import { type ReactNode, useEffect, useId, useRef, useState } from "react";
import {
  getSdiStageDisplay,
  SDI_CONTINUOUS_THREADS,
  SDI_CORE_STAGES_DISPLAY,
} from "@/domain/curriculum/display-copy";
import type { SDIStageTag } from "@/domain/curriculum/types";

export type SdiRailMode = "quality" | "metadata" | "both";

export interface SdiContextChipProps {
  activeStage: SDIStageTag;
  activeRail?: SdiRailMode;
}

export function SdiContextChip({
  activeStage,
  activeRail = "both",
}: SdiContextChipProps) {
  const [open, setOpen] = useState(false);
  const popoverId = useId();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const activeCopy = getSdiStageDisplay(activeStage);

  useEffect(() => {
    if (!open) return;

    function handlePointerDown(event: MouseEvent) {
      if (wrapperRef.current && !wrapperRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
      }
    }

    document.addEventListener("mousedown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const qualityActive = activeRail === "quality" || activeRail === "both";
  const metadataActive = activeRail === "metadata" || activeRail === "both";
  const isSpecialStage = activeStage === "Survey Branch" || activeStage === "Governance";

  return (
    <div className="ps-focus-sdi-wrap" ref={wrapperRef}>
      <button
        type="button"
        className="ps-focus-sdi-btn"
        aria-expanded={open}
        aria-controls={popoverId}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{activeCopy.pillLabel}</span>
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path
            d={open ? "m6 15 6-6 6 6" : "m6 9 6 6 6-6"}
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </button>

      {open ? (
        <div
          id={popoverId}
          className="ps-focus-sdi-popover"
          role="region"
          aria-label="Posisi tahap Satu Data Indonesia"
        >
          <div className="ps-focus-sdi-head">
            <p className="ps-focus-sdi-title">Alur Kerja Satu Data Indonesia</p>
            {isSpecialStage ? (
              <span className={`ps-pill ps-pill--${activeCopy.accent}`}>
                {activeCopy.title}
              </span>
            ) : null}
          </div>

          <ol className="ps-focus-sdi-list">
            {SDI_CORE_STAGES_DISPLAY.map((stage) => {
              const isCurrent = stage.tag === activeStage;
              return (
                <li
                  key={stage.tag}
                  className={`ps-focus-sdi-item${isCurrent ? " ps-focus-sdi-item--active" : ""}`}
                  aria-current={isCurrent ? "step" : undefined}
                >
                  <span className="ps-focus-sdi-num" aria-hidden="true">
                    {stage.stepNumber}
                  </span>
                  <div>
                    <strong>{stage.title}</strong>
                    <div style={{ color: "var(--ink-secondary)", fontSize: "12px" }}>
                      {stage.summary}
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>

          <div className="ps-focus-sdi-threads" aria-label="Proses pendamping berkelanjutan">
            {SDI_CONTINUOUS_THREADS.map((thread) => {
              const isThreadActive =
                thread.key === "quality" ? qualityActive : metadataActive;
              return (
                <div
                  key={thread.key}
                  className={`ps-focus-sdi-thread${isThreadActive ? " ps-focus-sdi-thread--active" : ""}`}
                >
                  <strong>{thread.title}</strong>
                  <div style={{ color: "var(--ink-secondary)", marginTop: "2px" }}>
                    {thread.summary}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}

export interface FocusHeaderProps {
  backHref?: string;
  backLabel?: string;
  compactBackLabel?: string;
  currentStep: number;
  totalSteps: number;
  stepLabel?: string;
  compactStepLabel?: string;
  isCompleted?: boolean;
  sdiStage?: SDIStageTag;
  sdiRail?: SdiRailMode;
  rightSlot?: ReactNode;
}

// Mode C: Distraction-Free Focus Top Bar for /mulai, /belajar/[moduleId], /belajar/penyegaran, and /belajar/kapston.
export function FocusHeader({
  backHref = "/beranda",
  backLabel = "Keluar",
  compactBackLabel,
  currentStep,
  totalSteps,
  stepLabel,
  compactStepLabel,
  isCompleted = false,
  sdiStage,
  sdiRail = "both",
  rightSlot,
}: FocusHeaderProps) {
  const safeTotal = Math.max(1, totalSteps);
  const clampedStep = Math.min(Math.max(1, currentStep), safeTotal);
  const displayLabel = stepLabel ?? `Langkah ${clampedStep} dari ${safeTotal}`;
  const mobileLabel = compactStepLabel ?? `Langkah ${clampedStep}/${safeTotal}`;

  return (
    <header className="ps-focus-bar" aria-label="Bilah fokus pembelajaran">
      <div className="ps-focus-inner">
        <Link className="ps-focus-back" href={backHref} aria-label={backLabel}>
          <span aria-hidden="true">←</span>
          {compactBackLabel ? (
            <>
              <span className="ps-focus-back-full">{backLabel}</span>
              <span className="ps-focus-back-short">{compactBackLabel}</span>
            </>
          ) : (
            <span>{backLabel}</span>
          )}
        </Link>

        <div className="ps-focus-center">
          <span className="ps-focus-step-label">
            <span className="ps-focus-step-full">{displayLabel}</span>
            <span className="ps-focus-step-compact">{mobileLabel}</span>
          </span>
          <div
            className="ps-focus-track"
            role="progressbar"
            aria-label={displayLabel}
            aria-valuemin={1}
            aria-valuemax={safeTotal}
            aria-valuenow={isCompleted ? safeTotal : clampedStep}
          >
            {Array.from({ length: safeTotal }, (_, index) => {
              const stepNum = index + 1;
              const segState = isCompleted
                ? "ps-focus-seg--done"
                : stepNum < clampedStep
                  ? "ps-focus-seg--done"
                  : stepNum === clampedStep
                    ? "ps-focus-seg--current"
                    : "";
              return (
                <span
                  key={stepNum}
                  className={`ps-focus-seg${segState ? ` ${segState}` : ""}`}
                />
              );
            })}
          </div>
        </div>

        <div className="ps-focus-right">
          {sdiStage ? <SdiContextChip activeStage={sdiStage} activeRail={sdiRail} /> : null}
          {rightSlot ?? null}
        </div>
      </div>
    </header>
  );
}
