import { TitlePill } from "@/components/shell/title-pill";

export function Greeting({
  dateLabel,
  sentence,
  title,
  rank,
  total,
}: {
  dateLabel: string;
  sentence: string;
  title: string | null;
  rank: number;
  total: number;
}) {
  return (
    <div className="greeting">
      <p className="greeting-date">{dateLabel}</p>
      <h1>{sentence}</h1>
      {title ? <TitlePill title={title} tone="card" /> : null}
      <p className="greeting-live">
        <span className="live-dot" aria-hidden="true" />
        OPD-mu di peringkat {rank} dari {total} bulan ini
      </p>
    </div>
  );
}
