import Image from "next/image";
import { AnimatedCircularProgressBar } from "@/components/magicui/animated-circular-progress-bar";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { emblemFor, titleForKelas } from "@/components/shell/title-pill";
import type { LearnerPath } from "@/domain/learning/learner-path";

// Three small cards under the greeting: where the agent is, how long the month runs, which title is next.
export function StatCards({
  path,
  monthName,
  daysLeft,
  daysInMonth,
}: {
  path: LearnerPath;
  monthName: string;
  daysLeft: number;
  daysInMonth: number;
}) {
  const { course, title } = path;
  const n = course?.steps.length ?? 0;
  const currentIndex = course ? course.steps.findIndex((s) => s.status === "current") : -1;
  const nextTitle = course ? titleForKelas(course.position) : null;

  return (
    <div className="stats">
      {course ? (
        <section className="panel stat">
          <p className="stat-label">Langkah</p>
          <p className="stat-value">
            <NumberTicker value={currentIndex + 1} />
            <span className="stat-unit">/ {n}</span>
          </p>
          <div className="stat-bars" aria-hidden="true">
            {course.steps.map((s) => (
              <span key={s.position} className={`stat-bar stat-bar--${s.status}`} />
            ))}
          </div>
        </section>
      ) : null}

      <section className="panel stat stat--ring">
        <div>
          <p className="stat-label">Sisa {monthName}</p>
          <p className="stat-value">
            <NumberTicker value={daysLeft} />
            <span className="stat-unit">hari</span>
          </p>
        </div>
        <AnimatedCircularProgressBar
          className="stat-ring"
          value={daysInMonth - daysLeft}
          max={daysInMonth}
          gaugePrimaryColor="var(--orange)"
          gaugeSecondaryColor="var(--orange-soft)"
        >
          <span />
        </AnimatedCircularProgressBar>
      </section>

      <section className="panel stat stat--title">
        <Image
          className={nextTitle ? "stat-emblem is-locked" : "stat-emblem"}
          src={emblemFor(nextTitle ?? title!)}
          alt=""
          width={48}
          height={48}
          unoptimized
        />
        <div>
          <p className="stat-label">{nextTitle ? "Gelar berikutnya" : "Gelar kamu"}</p>
          <p className="stat-title">{nextTitle ?? title}</p>
        </div>
      </section>
    </div>
  );
}
