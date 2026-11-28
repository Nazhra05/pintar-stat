import { Tally } from "@/components/home/tally";
import type { LearnerPath } from "@/domain/learning/learner-path";

const STATUS_TEXT = { done: "Selesai", current: "Sekarang", upcoming: "" } as const;

// Every Langkah of the current Kelas, each marked with its tally token.
export function KelasPanel({ course }: { course: NonNullable<LearnerPath["course"]> }) {
  const n = course.steps.length;
  const done = course.steps.filter((s) => s.status === "done").length;

  return (
    <section className="panel kelas-panel">
      <header className="panel-head">
        <h2 className="panel-title">{course.name}</h2>
        <span className="panel-aside">{done === 0 ? `${n} Langkah` : `${done} dari ${n} selesai`}</span>
      </header>
      <ol className="langkah-list">
        {course.steps.map((s) => (
          <li key={s.position} className={`langkah-row langkah-row--${s.status}`}>
            <span className={`token token--${s.status} token--sm`} aria-hidden="true">
              <Tally count={s.position} />
            </span>
            <span className="langkah-name">{s.name}</span>
            {STATUS_TEXT[s.status] ? (
              <span className={`chip chip--${s.status}`}>{STATUS_TEXT[s.status]}</span>
            ) : null}
          </li>
        ))}
      </ol>
    </section>
  );
}
