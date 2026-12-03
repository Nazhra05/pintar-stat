import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "@/components/home/dv-icons";
import { shortOpdName } from "@/components/shell/nav-items";
import type { OpdStanding } from "@/infrastructure/db/opd-rank";

// One finished Langkah is one level; an OPD's level is its average per agent.
const formatLevel = (score: number) =>
  score.toLocaleString("id-ID", { maximumFractionDigits: 1 });

function OpdBadge({ size }: { size: number }) {
  return (
    <span className="lbq-badge" style={{ width: size, height: size }} aria-hidden="true">
      <Image src="/brand/logo-solsel.png" alt="" width={size} height={size} unoptimized />
    </span>
  );
}

// Quiet companion OPD standing card (Hierarchy #2): visible without overshadowing Kelas progress.
export function OpdLeaderboard({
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
  const mineIndex = ranking.findIndex((o) => o.id === opdId);
  const mine = mineIndex >= 0 ? ranking[mineIndex] : null;
  const above = mineIndex > 0 ? ranking[mineIndex - 1] : null;

  const gapText = (() => {
    if (!mine) return null;
    if (!above) return "Memimpin peringkat bulan ini.";
    const diff = Math.max(0.1, Math.round((above.score - mine.score) * 10) / 10);
    return `Butuh ${formatLevel(diff)} lvl lagi untuk menyalip ${shortOpdName(above.name)} di peringkat ${above.rank}.`;
  })();

  // Calm 3-row snapshot: Top 3 if already inside top 3, otherwise #1 leader + target above + own OPD.
  const contextRows: OpdStanding[] = (() => {
    if (!mine || mine.rank <= 3) return ranking.slice(0, 3);
    const picked = [ranking[0], above, mine].filter(
      (o, idx, arr): o is OpdStanding =>
        Boolean(o) && arr.findIndex((item) => item?.id === o?.id) === idx,
    );
    return picked;
  })();

  return (
    <section className="lbq-card" aria-label={`Peringkat OPD bulan ${monthName}`}>
      <header className="lbq-head">
        <div>
          <h2 className="lbq-title">Peringkat OPD</h2>
          <p className="lbq-sub">Bulan {monthName}</p>
        </div>
        <span className="lbq-days">Sisa {daysLeft} hari</span>
      </header>

      {mine ? (
        <div className="lbq-mine">
          <div className="lbq-mine-top">
            <div className="lbq-mine-rank">
              <strong className="lbq-rank-num">#{mine.rank}</strong>
              <span className="lbq-rank-of">dari {ranking.length} OPD</span>
            </div>
            <span className="lbq-mine-score">
              {formatLevel(mine.score)} <small>lvl</small>
            </span>
          </div>

          <div className="lbq-mine-org">
            <OpdBadge size={26} />
            <span title={mine.name}>{mine.name}</span>
          </div>

          {gapText ? <p className="lbq-gap">{gapText}</p> : null}
        </div>
      ) : null}

      <div className="lbq-slice">
        <span className="lbq-slice-label">Cuplikan bulan ini</span>
        <ol className="lbq-list">
          {contextRows.map((o) => {
            const isMe = o.id === opdId;
            return (
              <li key={o.id} value={o.rank} className={`lbq-row${isMe ? " is-me" : ""}`}>
                <span className={`lbq-row-rank${o.rank === 1 ? " is-first" : ""}`}>
                  #{o.rank}
                </span>
                <OpdBadge size={22} />
                <span className="lbq-row-name" title={o.name}>
                  {shortOpdName(o.name)}
                </span>
                <span className="lbq-row-score">{formatLevel(o.score)} lvl</span>
              </li>
            );
          })}
        </ol>
      </div>

      <Link className="lbq-more" href="/peringkat">
        <span>Lihat podium dan peringkat</span>
        <ArrowUpRight size={14} />
      </Link>
    </section>
  );
}
