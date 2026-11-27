import Image from "next/image";
import Link from "next/link";

export function OpdCard({
  opdName,
  monthName,
  rank,
  daysLeft,
}: {
  opdName: string;
  monthName: string;
  rank: number;
  daysLeft: number;
}) {
  return (
    <section className="card opd-card" aria-label="OPD kamu">
      <div className="opd-head">
        <div className="opd-tile">
          <Image src="/icons/opd-emblem.svg" alt="" width={48} height={48} unoptimized />
        </div>
        <div>
          <p className="kicker">OPD kamu · {monthName}</p>
          <h2 className="opd-name">{opdName}</h2>
        </div>
      </div>
      <div className="opd-stats">
        <div className="opd-stat">
          <div className="stat-label">Peringkat</div>
          <div className="stat-value">{rank}</div>
        </div>
        <div className="opd-stat">
          <div className="stat-label">Sisa periode</div>
          <div className="stat-value">
            {daysLeft}
            <span className="stat-unit">hari</span>
          </div>
        </div>
      </div>
      <Link className="opd-link" href="/peringkat">
        Lihat Peringkat
        <Image src="/icons/chevron-right.svg" alt="" width={24} height={24} unoptimized />
      </Link>
    </section>
  );
}
