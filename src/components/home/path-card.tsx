import Image from "next/image";
import Link from "next/link";
import { buildCurve, nodeY } from "@/domain/beranda/path-curve";
import type { LearnerPath } from "@/domain/learning/learner-path";

const NODE_ICON = {
  done: "/icons/state-done.svg",
  current: "/icons/state-current.svg",
  upcoming: "/icons/langkah-upcoming.svg",
} as const;

export function PathCard({ course }: { course: LearnerPath["course"] }) {
  if (!course) {
    return (
      <section className="card path-card">
        <p className="kicker">Kelas berikutnya</p>
        <h2 className="card-title">Kelas berikutnya sedang disiapkan.</h2>
        <p className="path-after">Kami kabari kamu begitu Kelas baru dibuka.</p>
      </section>
    );
  }

  const { steps } = course;
  const n = steps.length;
  const done = steps.filter((s) => s.status === "done").length;
  const currentIndex = steps.findIndex((s) => s.status === "current");
  const current = steps[currentIndex];
  const style = {
    "--inset": `calc(100% / ${2 * n})`,
    "--c": currentIndex / (n - 1),
  } as React.CSSProperties;

  return (
    <Link
      className="card path-card"
      href={`/belajar/kelas-${course.position}#langkah-${current.position}`}
    >
      <div className="path-head">
        <div>
          <p className="kicker">Kelas yang sedang berjalan</p>
          <h2 className="card-title">{course.name}</h2>
        </div>
        <div className="path-count">
          <span>{done === 0 ? `${n} Langkah` : `${done} dari ${n} Langkah selesai`}</span>
          <Image src="/icons/chevron-right.svg" alt="" width={24} height={24} unoptimized />
        </div>
      </div>
      <div className="path-area" style={style}>
        <svg viewBox="0 0 1000 104" preserveAspectRatio="none" aria-hidden="true">
          {buildCurve(n).map((seg) => (
            <path
              key={seg.index}
              d={seg.d}
              className={steps[seg.index + 1].status === "done" ? "is-done" : undefined}
            />
          ))}
        </svg>
        <ol className="path-nodes">
          {steps.map((s, i) => (
            <li
              key={s.position}
              className={`path-node path-node--${s.status}`}
              style={{ "--f": i / (n - 1), "--y": nodeY(i, n) } as React.CSSProperties}
            >
              <Image
                src={NODE_ICON[s.status]}
                alt=""
                width={48}
                height={48}
                unoptimized
              />
            </li>
          ))}
        </ol>
      </div>
      <div className="path-label">
        <p className="kicker">
          Langkah {current.position} dari {n}
        </p>
        <h3 className="card-title">{current.name}</h3>
        <span className="btn-primary">Lanjutkan</span>
      </div>
    </Link>
  );
}
