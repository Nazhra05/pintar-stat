import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { JourneyScroller } from "@/components/home/journey-scroller";
import { hasLangkahArt, LangkahArt } from "@/components/home/langkah-art";
import { Tally } from "@/components/home/tally";
import { emblemFor } from "@/components/shell/title-pill";
import type { PathStepStatus } from "@/domain/learning/learner-path";

type Step = { position: number; name: string; status: PathStepStatus };
type Stop = { kind: "start" } | { kind: "step"; step: Step } | { kind: "finish" };

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

const STATUS_WORD: Record<PathStepStatus, string> = { done: "Selesai", current: "Sekarang", upcoming: "Nanti" };

function StartMark() {
  return (
    <svg viewBox="0 0 24 24" width={20} height={20} fill="currentColor" aria-hidden="true">
      <path d="M8.2 5.6c0-.8.9-1.3 1.6-.9l9.3 5.9c.7.4.7 1.4 0 1.8l-9.3 5.9c-.7.4-1.6-.1-1.6-.9V5.6Z" />
    </svg>
  );
}

// Gentle alternating vertical rhythm so the journey reads as a playful winding trail.
function offsetFor(index: number, total: number): number {
  if (index === 0 || index === total - 1) return 0;
  return index % 2 === 1 ? -14 : 14;
}

// All stops of a Kelas on one winding horizontal trail: start, each Langkah card-token, and the target Title emblem.
export function LangkahJourney({ kelas, title, steps }: { kelas: number; title?: string; steps: Step[] }) {
  const stops: Stop[] = [{ kind: "start" }, ...steps.map((step) => ({ kind: "step" as const, step })), { kind: "finish" }];
  const finished = steps.every((s) => s.status === "done");
  const focus = finished ? stops.length - 1 : steps.findIndex((s) => s.status === "current") + 1;

  const href = (step: number) =>
    kelas === 0 && step === 1 ? "/belajar/kelas-0/langkah-1" : `/belajar/kelas-${kelas}#langkah-${step}`;

  const total = stops.length;
  const coords = stops.map((_, k) => ({
    x: total > 1 ? (1000 * k) / (total - 1) : 0,
    y: 60 + offsetFor(k, total),
  }));

  const segments = coords.slice(0, -1).map((a, k) => {
    const b = coords[k + 1];
    const midX = (a.x + b.x) / 2;
    return {
      d: `M ${a.x.toFixed(1)} ${a.y.toFixed(1)} C ${midX.toFixed(1)} ${a.y.toFixed(1)}, ${midX.toFixed(1)} ${b.y.toFixed(1)}, ${b.x.toFixed(1)} ${b.y.toFixed(1)}`,
      walked: k < focus,
    };
  });

  return (
    <JourneyScroller>
      <ol className="dv-track" style={v({ "--stops": total, "--focus": focus })}>
        <li className="dv-route-layer" aria-hidden="true">
          <svg className="dv-route-svg" viewBox="0 0 1000 120" preserveAspectRatio="none">
            {segments.map((seg, i) => (
              <path
                key={i}
                d={seg.d}
                className={seg.walked ? "dv-seg is-walked" : "dv-seg is-ahead"}
                vectorEffect="non-scaling-stroke"
              />
            ))}
          </svg>
        </li>

        {stops.map((stop, k) => {
          const offset = offsetFor(k, total);
          const style = v({ "--i": k, "--y": `${offset}px` });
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
              <li key="finish" className={`dv-pt dv-pt--finish${finished ? " is-done" : ""}${focusClass}`} style={style}>
                <span className="dv-finish-stage">
                  {title ? (
                    <Image src={emblemFor(title)} alt="" width={46} height={46} unoptimized />
                  ) : (
                    <StartMark />
                  )}
                </span>
                <span className="dv-pt-label">{title ? `Gelar ${title}` : `Kelas ${kelas} selesai`}</span>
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
