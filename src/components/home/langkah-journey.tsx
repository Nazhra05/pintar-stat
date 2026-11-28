import type { CSSProperties } from "react";
import Link from "next/link";
import { hasLangkahArt, LangkahArt } from "@/components/home/langkah-art";
import { Tally } from "@/components/home/tally";
import type { PathStepStatus } from "@/domain/learning/learner-path";

const PER_ROW = 4;

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

type Point = { x: number; y: number; row: number; col: number };

// Order from the top left: run along the row, drop to the next row and come back; the last stop is the finish.
function stopsFor(total: number): Point[] {
  const rows = Math.ceil(total / PER_ROW);
  return Array.from({ length: total }, (_, i) => {
    const row = Math.floor(i / PER_ROW);
    const k = i % PER_ROW;
    const col = row % 2 === 0 ? k : PER_ROW - 1 - k;
    return { x: ((col + 0.5) / PER_ROW) * 100, y: ((row + 0.5) / rows) * 100, row, col };
  });
}

// Line from tile to tile; a row change loops out past the side.
function route(points: Point[], from: number, to: number) {
  let d = `M${points[from].x} ${points[from].y}`;
  for (let i = from + 1; i <= to; i++) {
    const a = points[i - 1];
    const b = points[i];
    if (a.row === b.row) {
      d += ` L${b.x} ${b.y}`;
    } else {
      const out = a.col === PER_ROW - 1 ? 11 : -11;
      d += ` C${a.x + out} ${a.y} ${b.x + out} ${b.y} ${b.x} ${b.y}`;
    }
  }
  return d;
}

const STATUS_WORD: Record<PathStepStatus, string> = { done: "Selesai", current: "Sekarang", upcoming: "Nanti" };

function Flag() {
  return (
    <svg viewBox="0 0 24 24" width={24} height={24} fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5.5 21V4" />
      <path d="M5.5 4.5h12.8l-2.6 4.3 2.6 4.3H5.5" fill="currentColor" fillOpacity={0.18} />
    </svg>
  );
}

// The Langkah of one Kelas in order from the top: glass tiles joined by a line, ending at the finish.
// The part already walked is a glowing blue line; the rest is dashed.
export function LangkahJourney({
  kelas,
  steps,
}: {
  kelas: number;
  steps: { position: number; name: string; status: PathStepStatus }[];
}) {
  const total = steps.length + 1;
  const points = stopsFor(total);
  const rows = Math.ceil(total / PER_ROW);
  const finished = steps.every((s) => s.status === "done");
  const reached = finished ? total - 1 : Math.max(steps.findIndex((s) => s.status === "current"), 0);
  const href = (step: number) => `/belajar/kelas-${kelas}#langkah-${step}`;
  const finish = points[total - 1];

  return (
    <div className="dv-chart" style={v({ "--rows": rows })}>
      <div className="dv-plot">
        <svg className="dv-plot-svg" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path className="dv-plot-ahead" d={route(points, reached, total - 1)} pathLength={1} />
          {reached > 0 ? <path className="dv-plot-line" d={route(points, 0, reached)} pathLength={1} /> : null}
        </svg>

        <ol className="dv-pts">
          {steps.map((s, i) => (
            <li
              key={s.position}
              className={`dv-pt is-${s.status}`}
              style={v({ "--x": `${points[i].x}%`, "--y": `${points[i].y}%`, "--i": i })}
            >
              <Link className="dv-pt-link" href={href(s.position)}>
                <span className="dv-tile">
                  <span className="dv-tile-art" aria-hidden="true">
                    {hasLangkahArt(kelas, s.position) ? <LangkahArt step={s.position} /> : <Tally count={s.position} />}
                  </span>
                  <strong>{s.name}</strong>
                  <small>
                    Langkah {s.position}
                    <em>{STATUS_WORD[s.status]}</em>
                  </small>
                  {s.status === "done" ? (
                    <svg className="dv-tile-check" viewBox="0 0 24 24" aria-hidden="true">
                      <path d="m6 12.6 4 4 8-8.6" />
                    </svg>
                  ) : null}
                </span>
              </Link>
            </li>
          ))}
          <li
            className={`dv-pt dv-pt--finish${finished ? " is-done" : ""}`}
            style={v({ "--x": `${finish.x}%`, "--y": `${finish.y}%`, "--i": steps.length })}
          >
            <span className="dv-pt-dot">
              <Flag />
            </span>
            <span className="dv-pt-label">Kelas {kelas} selesai</span>
          </li>
        </ol>
      </div>
    </div>
  );
}
