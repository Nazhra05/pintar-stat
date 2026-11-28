import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import type { OpdStanding } from "@/infrastructure/db/opd-rank";

const SUFFIX = / Kabupaten Solok Selatan$/;

// The OPD ranking this month, the agent's OPD highlighted (right column of Beranda).
export function OpdRanking({
  ranking,
  opdId,
  monthName,
  daysLeft,
}: {
  ranking: OpdStanding[];
  opdId: string;
  monthName: string;
  daysLeft: number;
}) {
  const top = Math.max(...ranking.map((o) => o.score), 0);

  return (
    <section className="panel rank-card" aria-label="Peringkat OPD">
      <header className="panel-head">
        <h2 className="panel-title">Peringkat OPD</h2>
        <span className="chip chip--month">
          {monthName} · sisa {daysLeft} hari
        </span>
      </header>
      <ol className="rank-list">
        {ranking.map((o) => {
          const mine = o.id === opdId;
          return (
            <li
              key={o.id}
              className={mine ? "rank-row is-mine" : "rank-row"}
              aria-current={mine ? "true" : undefined}
              style={{ "--i": o.rank - 1 } as CSSProperties}
            >
              <span className={`rank-no rank-no--${Math.min(o.rank, 4)}`}>{o.rank}</span>
              <span className="rank-name" title={o.name}>
                {o.name.replace(SUFFIX, "")}
              </span>
              <span className="rank-bar" aria-hidden="true">
                <span style={{ width: `${top === 0 ? 0 : (o.score / top) * 100}%` }} />
              </span>
            </li>
          );
        })}
      </ol>
      <Link className="panel-link" href="/peringkat">
        Lihat Peringkat
        <Image src="/icons/chevron-right.svg" alt="" width={24} height={24} unoptimized />
      </Link>
    </section>
  );
}
