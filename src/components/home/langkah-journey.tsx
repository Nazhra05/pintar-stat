import type { CSSProperties } from "react";
import Link from "next/link";
import { JourneyScroller } from "@/components/home/journey-scroller";
import { hasLangkahArt, LangkahArt } from "@/components/home/langkah-art";
import { Tally } from "@/components/home/tally";
import type { PathStepStatus } from "@/domain/learning/learner-path";

type Step = { position: number; name: string; status: PathStepStatus };
type Stop = { kind: "start" } | { kind: "step"; step: Step } | { kind: "finish" };

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

const STATUS_WORD: Record<PathStepStatus, string> = { done: "Selesai", current: "Sekarang", upcoming: "Nanti" };

function Flag() {
  return (
    <svg viewBox="0 0 24 24" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5.5 21V4" />
      <path d="M5.5 4.5h12.8l-2.6 4.3 2.6 4.3H5.5" fill="currentColor" fillOpacity={0.18} />
    </svg>
  );
}

function StartMark() {
  return (
    <svg viewBox="0 0 24 24" width={22} height={22} fill="currentColor" aria-hidden="true">
      <path d="M8.2 5.6c0-.8.9-1.3 1.6-.9l9.3 5.9c.7.4.7 1.4 0 1.8l-9.3 5.9c-.7.4-1.6-.1-1.6-.9V5.6Z" />
    </svg>
  );
}

// All stops of a Kelas on one horizontal strip, three in view: start, each Langkah, finish. It opens with the Langkah
// in progress in the centre; the route behind the stops is solid up to it and dashed after it.
export function LangkahJourney({ kelas, steps }: { kelas: number; steps: Step[] }) {
  const stops: Stop[] = [{ kind: "start" }, ...steps.map((step) => ({ kind: "step" as const, step })), { kind: "finish" }];
  const finished = steps.every((s) => s.status === "done");
  const focus = finished ? stops.length - 1 : steps.findIndex((s) => s.status === "current") + 1;
  // Kelas 0 Langkah 1 has its own scene; the other Langkah point at their place on the Kelas page
  const href = (step: number) =>
    kelas === 0 && step === 1 ? "/belajar/kelas-0/langkah-1" : `/belajar/kelas-${kelas}#langkah-${step}`;

  return (
    <JourneyScroller>
      <ol className="dv-track" style={v({ "--stops": stops.length, "--focus": focus })}>
        <li className="dv-route is-walked" aria-hidden="true" />
        <li className="dv-route" aria-hidden="true" />
        {stops.map((stop, k) => {
          const style = v({ "--i": k });
          const focusClass = k === focus ? " is-focus" : "";
          if (stop.kind === "start") {
            return (
              <li key="start" className={`dv-pt dv-pt--mark is-done${focusClass}`} style={style}>
                <span className="dv-pt-dot">
                  <StartMark />
                </span>
                <span className="dv-pt-label">Mulai Kelas {kelas}</span>
              </li>
            );
          }
          if (stop.kind === "finish") {
            return (
              <li key="finish" className={`dv-pt dv-pt--mark${finished ? " is-done" : ""}${focusClass}`} style={style}>
                <span className="dv-pt-dot">
                  <Flag />
                </span>
                <span className="dv-pt-label">Kelas {kelas} selesai</span>
              </li>
            );
          }
          const s = stop.step;
          return (
            <li key={s.position} className={`dv-pt is-${s.status}${focusClass}`} style={style}>
              <Link className="dv-pt-link" href={href(s.position)}>
                <span className="dv-tile">
                  <span className="dv-tile-art" aria-hidden="true">
                    {hasLangkahArt(kelas, s.position) ? <LangkahArt step={s.position} /> : <Tally count={s.position} />}
                  </span>
                  <span className="dv-tile-text">
                    <small>Langkah {s.position}</small>
                    <strong>{s.name}</strong>
                    <em>{STATUS_WORD[s.status]}</em>
                  </span>
                  {s.status === "done" ? (
                    <svg className="dv-tile-check" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m6 12.6 4 4 8-8.6" />
                    </svg>
                  ) : null}
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </JourneyScroller>
  );
}
