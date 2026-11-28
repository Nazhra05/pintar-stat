import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { hasLangkahArt, LangkahArt } from "@/components/home/langkah-art";
import { Tally } from "@/components/home/tally";
import type { PathStepStatus } from "@/domain/learning/learner-path";

const PER_ROW = 4;

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

type Point = { x: number; y: number; row: number; col: number };

// Planning-board order: start top left, run along the row, drop to the next row and come back (the last stop is the finish).
// A small fixed jitter keeps the notes from looking machine-aligned.
const JITTER = [
  [0.6, -2.5],
  [-0.8, 2],
  [0.4, -1],
  [-0.5, 2.5],
  [0.7, -2],
  [-0.6, 1.5],
  [0.5, -1.5],
  [-0.4, 1],
];

function stopsFor(total: number): Point[] {
  const rows = Math.ceil(total / PER_ROW);
  return Array.from({ length: total }, (_, i) => {
    const row = Math.floor(i / PER_ROW);
    const k = i % PER_ROW;
    const col = row % 2 === 0 ? k : PER_ROW - 1 - k;
    const [jx, jy] = JITTER[i % JITTER.length];
    return { x: ((col + 0.5) / PER_ROW) * 100 + jx, y: ((row + 0.5) / rows) * 100 + jy, row, col };
  });
}

// Marker line from note to note; a row change loops out past the side of the board.
function route(points: Point[], from: number, to: number) {
  let d = `M${points[from].x} ${points[from].y}`;
  for (let i = from + 1; i <= to; i++) {
    const a = points[i - 1];
    const b = points[i];
    if (a.row === b.row) {
      const mx = (a.x + b.x) / 2;
      d += ` C${mx} ${a.y} ${mx} ${b.y} ${b.x} ${b.y}`;
    } else {
      const out = a.col === PER_ROW - 1 ? 11 : -11;
      d += ` C${a.x + out} ${a.y} ${b.x + out} ${b.y} ${b.x} ${b.y}`;
    }
  }
  return d;
}

// Sticky-note paper colours and tilts, cycled by Langkah.
const NOTE_COLORS = ["#fff0a0", "#ffd3e2", "#cfe5ff", "#d6f2cf", "#ffdfbd", "#e4d8ff", "#cdf0ea"];
const NOTE_TILTS = [-3, 2.5, -1.5, 3.2, -2.4, 1.6, -2];

type Fastener = "tape" | "pin" | "paperclip" | "washi" | "magnet" | "corners" | "binder";
const FASTENERS: Fastener[] = ["tape", "pin", "paperclip", "washi", "magnet", "corners", "binder"];

function FastenerFor({ kind }: { kind: Fastener }): ReactNode {
  switch (kind) {
    case "tape":
      return <span className="dv-fx dv-fx-tape" />;
    case "washi":
      return <span className="dv-fx dv-fx-washi" />;
    case "corners":
      return (
        <>
          <span className="dv-fx dv-fx-corner dv-fx-corner--l" />
          <span className="dv-fx dv-fx-corner dv-fx-corner--r" />
        </>
      );
    case "pin":
      return (
        <span className="dv-fx dv-fx-pin">
          <i />
        </span>
      );
    case "magnet":
      return <span className="dv-fx dv-fx-magnet" />;
    case "paperclip":
      return (
        <svg className="dv-fx dv-fx-paperclip" viewBox="0 0 20 52" aria-hidden="true">
          <path
            d="M14.5 15V40a5.5 5.5 0 0 1-11 0V9a3.8 3.8 0 0 1 7.6 0v28.5a2 2 0 0 1-4 0V15"
            fill="none"
            stroke="url(#dv-steel)"
            strokeWidth={2.3}
            strokeLinecap="round"
          />
        </svg>
      );
    case "binder":
      return (
        <svg className="dv-fx dv-fx-binder" viewBox="0 0 44 34" aria-hidden="true">
          <path
            d="M12 16 9 3.5a3 3 0 0 1 5.8-1.4L18 16M32 16l3-12.5a3 3 0 0 0-5.8-1.4L26 16"
            fill="none"
            stroke="url(#dv-steel)"
            strokeWidth={2.2}
            strokeLinecap="round"
          />
          <path d="M4 15h36l-3 17H7Z" fill="#23262b" />
          <path d="M6 17h32" stroke="rgba(255,255,255,0.25)" strokeWidth={1.4} />
        </svg>
      );
  }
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

// The Langkah of one Kelas as a planning board: sticky notes pinned in order from the top, joined by a marker line.
// The part already walked is a solid blue line; the rest is a dashed pencil line.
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
      <svg className="dv-defs" aria-hidden="true">
        <defs>
          <linearGradient id="dv-steel" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#eef1f4" />
            <stop offset="0.5" stopColor="#8b939c" />
            <stop offset="1" stopColor="#c9cfd6" />
          </linearGradient>
        </defs>
      </svg>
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
              style={v({
                "--x": `${points[i].x}%`,
                "--y": `${points[i].y}%`,
                "--i": i,
                "--note": NOTE_COLORS[i % NOTE_COLORS.length],
                "--tilt": `${NOTE_TILTS[i % NOTE_TILTS.length]}deg`,
              })}
            >
              <Link className="dv-pt-link" href={href(s.position)}>
                <span className="dv-note">
                  <FastenerFor kind={FASTENERS[i % FASTENERS.length]} />
                  <span className="dv-note-art" aria-hidden="true">
                    {hasLangkahArt(kelas, s.position) ? <LangkahArt step={s.position} /> : <Tally count={s.position} />}
                  </span>
                  <strong>{s.name}</strong>
                  <small>
                    Langkah {s.position}
                    <em>{STATUS_WORD[s.status]}</em>
                  </small>
                  {s.status === "done" ? (
                    <svg className="dv-note-check" viewBox="0 0 32 28" aria-hidden="true">
                      <path d="M4 15.5c3 2.4 5.2 5 7 8.2C15.6 14 21 7.4 28.5 3.5" pathLength={1} />
                    </svg>
                  ) : null}
                  {s.status === "current" ? (
                    <svg className="dv-note-ring" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                      <path d="M52 3C24 2 4 18 4 50s20 47 47 47 46-17 46-46S76 2 44 6" pathLength={1} />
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
