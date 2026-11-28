import Image from "next/image";
import Link from "next/link";
import { Tally } from "@/components/home/tally";
import { emblemFor } from "@/components/shell/title-pill";
import type { LearnerPath } from "@/domain/learning/learner-path";

// The one thing to do next: the current Langkah, with a tactile "Lanjutkan" (FR-10).
export function NextStepCard({ path }: { path: LearnerPath }) {
  const { course, title } = path;

  if (!course) {
    return (
      <section className="panel next-card next-card--done">
        {title ? (
          <Image src={emblemFor(title)} alt="" width={72} height={72} unoptimized />
        ) : null}
        <div className="next-body">
          <p className="next-meta">Semua Kelas selesai</p>
          <h2 className="next-title">{title}</h2>
        </div>
      </section>
    );
  }

  const n = course.steps.length;
  const current = course.steps.find((s) => s.status === "current") ?? course.steps[n - 1];

  return (
    <Link
      className="panel next-card"
      href={`/belajar/kelas-${course.position}#langkah-${current.position}`}
    >
      <div className="next-art" aria-hidden="true">
        <span className="token token--current token--xl">
          <Tally count={current.position} />
        </span>
        <span className="next-trail">
          {course.steps
            .filter((s) => s.position > current.position)
            .slice(0, 3)
            .map((s) => (
              <span key={s.position} className="token token--upcoming token--xs" />
            ))}
        </span>
      </div>
      <div className="next-body">
        <p className="next-meta">
          Langkah {current.position} dari {n} · {course.name}
        </p>
        <h2 className="next-title">{current.name}</h2>
        <span className="btn-3d">Lanjutkan</span>
      </div>
    </Link>
  );
}
