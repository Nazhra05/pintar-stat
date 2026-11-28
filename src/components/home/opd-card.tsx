import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { AnimatedCircularProgressBar } from "@/components/magicui/animated-circular-progress-bar";
import { NumberTicker } from "@/components/magicui/number-ticker";

// One segment per OPD, rank 1 on the left. Decorative: the rank number and phrase carry the meaning.
function RankStrip({ rank, total }: { rank: number; total: number }) {
  return (
    <div className="rank-strip" aria-hidden="true">
      {Array.from({ length: total }, (_, i) => {
        const position = i + 1;
        const state = position === rank ? "me" : position < rank ? "ahead" : "behind";
        return (
          <span
            key={position}
            className={`rank-seg rank-seg--${state}`}
            style={{ "--i": i } as CSSProperties}
          />
        );
      })}
    </div>
  );
}

export function OpdCard({
  opdName,
  monthName,
  rank,
  total,
  daysLeft,
  daysInMonth,
}: {
  opdName: string;
  monthName: string;
  rank: number;
  total: number;
  daysLeft: number;
  daysInMonth: number;
}) {
  return (
    <section className="card opd-card" aria-label="OPD kamu">
      <div className="opd-head">
        <div className="opd-tile">
          <Image src="/icons/opd-emblem.svg" alt="" width={48} height={48} unoptimized />
        </div>
        <h2 className="opd-name">{opdName}</h2>
      </div>
      <div className="opd-standing">
        <NumberTicker className="opd-rank" value={rank} />
        <span className="opd-of">dari {total} OPD</span>
      </div>
      <RankStrip rank={rank} total={total} />
      <div className="opd-days">
        <AnimatedCircularProgressBar
          className="opd-ring"
          value={daysLeft}
          max={daysInMonth}
          gaugePrimaryColor="var(--orange)"
          gaugeSecondaryColor="var(--orange-soft)"
        >
          <span className="opd-ring-num">{daysLeft}</span>
        </AnimatedCircularProgressBar>
        <p className="opd-days-text">
          Sisa {daysLeft} hari di bulan {monthName}
        </p>
      </div>
      <Link className="opd-link" href="/peringkat">
        Lihat Peringkat
        <Image src="/icons/chevron-right.svg" alt="" width={24} height={24} unoptimized />
      </Link>
    </section>
  );
}
