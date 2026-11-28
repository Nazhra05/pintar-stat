"use client";

import { useState, type CSSProperties } from "react";
import { ChevronLeft, ChevronRight } from "@/components/home/dv-icons";
import type { PathStepStatus } from "@/domain/learning/learner-path";

type Step = { position: number; name: string; status: PathStepStatus };

const STATUS = {
  done: { text: "Selesai", tone: "green" },
  current: { text: "Sekarang", tone: "accent" },
  upcoming: { text: "Nanti", tone: "muted" },
} as const;

// One Langkah card at a time on a small deck; the arrows move through the Kelas.
export function StepDeck({
  kelas,
  steps,
  startIndex,
  firstName,
  initials,
}: {
  kelas: number;
  steps: Step[];
  startIndex: number;
  firstName: string;
  initials: string;
}) {
  const [index, setIndex] = useState(startIndex);
  const [dir, setDir] = useState<"r" | "l">("r");
  const step = steps[index];
  const status = STATUS[step.status];
  const go = (d: 1 | -1) => {
    setDir(d === 1 ? "r" : "l");
    setIndex((i) => (i + d + steps.length) % steps.length);
  };

  return (
    <>
      <div className="dv-deck dv-rv" style={{ "--i": 1 } as CSSProperties}>
        <i className="dv-deck-shadow dv-deck-shadow--two" />
        <i className="dv-deck-shadow" />
        <article key={index} className={`dv-as dv-as--in-${dir}`}>
          <div className="dv-as-top">
            <span className="dv-as-tags">
              <span className="dv-hl">Kelas {kelas}</span>
              <span>{steps.length} Langkah</span>
            </span>
          </div>
          <div className="dv-as-mid">
            <h4>{step.name}</h4>
            <span className={`dv-chip dv-chip--${status.tone}`}>{status.text}</span>
          </div>
          <div className="dv-as-foot">
            <span className="dv-chip dv-chip--soft">
              Langkah {step.position} dari {steps.length}
            </span>
            <span className="dv-as-who">
              {firstName}
              <span className="dv-avatar" style={{ "--h": 250 } as CSSProperties}>
                {initials}
              </span>
            </span>
          </div>
        </article>
      </div>
      <div className="dv-deck-nav dv-rv" style={{ "--i": 2 } as CSSProperties}>
        <button type="button" className="dv-icon-btn" aria-label="Langkah sebelumnya" onClick={() => go(-1)}>
          <ChevronLeft />
        </button>
        <span className="dv-deck-dots" aria-hidden="true">
          {steps.map((s, i) => (
            <i key={s.position} className={i === index ? "is-on" : undefined} />
          ))}
        </span>
        <button type="button" className="dv-icon-btn" aria-label="Langkah berikutnya" onClick={() => go(1)}>
          <ChevronRight />
        </button>
      </div>
    </>
  );
}
