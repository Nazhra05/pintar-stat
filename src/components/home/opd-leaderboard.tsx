import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/home/dv-icons";
import { shortOpdName } from "@/components/shell/nav-items";
import type { OpdStanding } from "@/infrastructure/db/opd-rank";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

// One finished Langkah is one level; an OPD's level is its average per agent.
const level = (o: OpdStanding) => o.score.toLocaleString("id-ID", { maximumFractionDigits: 1 });

const MEDAL = { 1: "gold", 2: "silver", 3: "bronze" } as const;

// OPDs of Solok Selatan carry the regency emblem as their logo (references/assets/SOURCES.md).
function OpdBadge({ size }: { size: number }) {
  return (
    <span className="lb-badge" style={v({ "--s": `${size}px` })} aria-hidden="true">
      <Image src="/brand/logo-solsel.png" alt="" width={292} height={320} unoptimized />
    </span>
  );
}

// Two branches of leaves around the rank number, drawn in ink on the bar.
function Laurel() {
  const cx = 40;
  const cy = 34;
  const r = 24;
  const leaves = [118, 140, 162, 184, 206, 228].flatMap((deg, k) => {
    const a = (deg * Math.PI) / 180;
    return [
      { x: cx + (r + 3.5) * Math.cos(a), y: cy + (r + 3.5) * Math.sin(a), rot: deg + 90 - 32, s: 1 - k * 0.06 },
      { x: cx + (r - 3.5) * Math.cos(a), y: cy + (r - 3.5) * Math.sin(a), rot: deg + 90 + 32, s: 0.86 - k * 0.06 },
    ];
  });
  const branch = (
    <g>
      <path
        d={`M${cx - 6} ${cy + r + 2} A ${r} ${r} 0 0 1 ${cx - r * 0.62} ${cy - r * 0.78}`}
        fill="none"
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
      />
      {leaves.map((l, i) => (
        <ellipse
          key={i}
          cx={l.x}
          cy={l.y}
          rx={6.2 * l.s}
          ry={2.7 * l.s}
          transform={`rotate(${l.rot} ${l.x} ${l.y})`}
          fill="currentColor"
        />
      ))}
    </g>
  );
  return (
    <svg className="lb-laurel" viewBox="0 0 80 64" aria-hidden="true">
      {branch}
      <g transform="translate(80 0) scale(-1 1)">{branch}</g>
    </svg>
  );
}

// OPD ranking of the month as a sheet taped to the board: a hand-drawn bar chart for the top three
// (bar height follows the level), then a written list with the learner's OPD marked by a highlighter.
export function OpdLeaderboard({
  ranking,
  opdId,
  monthName,
}: {
  ranking: OpdStanding[];
  opdId: string;
  monthName: string;
}) {
  const podium = [1, 0, 2].map((i) => ranking[i]).filter((o): o is OpdStanding => o !== undefined);
  const rest = ranking.slice(3);
  const top = Math.max(...podium.map((o) => o.score), 0);

  return (
    <section className="lb" aria-label={`Peringkat OPD bulan ${monthName}`}>
      <span className="lb-tape lb-tape--l" aria-hidden="true" />
      <span className="lb-tape lb-tape--r" aria-hidden="true" />
      <header className="lb-head dv-rv">
        <div>
          <h3>Peringkat OPD</h3>
          <p>Rata-rata lvl per agen bulan {monthName}</p>
        </div>
        <Link className="btn-hand btn-hand--icon" href="/peringkat" aria-label="Lihat Peringkat">
          <ArrowUpRight />
        </Link>
      </header>

      <ol className="lb-podium">
        {podium.map((o) => (
          <li
            key={o.id}
            value={o.rank}
            className={`lb-place is-${MEDAL[o.rank as 1 | 2 | 3]}${o.id === opdId ? " is-me" : ""}`}
            style={v({
              "--i": o.rank === 1 ? 1 : o.rank === 2 ? 0 : 2,
              "--bar": `${44 + (top === 0 ? 0 : (o.score / top) * 60)}px`,
            })}
          >
            <OpdBadge size={o.rank === 1 ? 50 : 42} />
            <span className="lb-place-name" title={o.name}>
              {shortOpdName(o.name)}
            </span>
            <span className="lb-level">{level(o)} lvl</span>
            <span className="lb-bar">
              <span className="lb-medal">
                <Laurel />
                <b>{o.rank}</b>
              </span>
            </span>
          </li>
        ))}
      </ol>

      {rest.length > 0 ? (
        <ol className="lb-list">
          {rest.map((o, k) => (
            <li key={o.id} value={o.rank} className={o.id === opdId ? "lb-row is-me" : "lb-row"} style={v({ "--i": k })}>
              <span className="lb-rank">{o.rank}</span>
              <OpdBadge size={30} />
              <span className="lb-name" title={o.name}>
                {shortOpdName(o.name)}
              </span>
              <strong className="lb-score">
                {level(o)}
                <small>lvl</small>
              </strong>
            </li>
          ))}
        </ol>
      ) : null}
    </section>
  );
}
