import { Fragment, type CSSProperties } from "react";
import Link from "next/link";
import "./dashboard.css";
import { ArrowUpRight } from "@/components/home/dv-icons";
import { LangkahJourney } from "@/components/home/langkah-journey";
import { OpdLeaderboard } from "@/components/home/opd-leaderboard";
import type { LearnerPath } from "@/domain/learning/learner-path";
import type { OpdStanding } from "@/infrastructure/db/opd-rank";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

// Beranda: one row of two panels whose height follows their content. The Kelas panel leads (D-22) and carries
// the greeting; the Peringkat panel sits beside it.
export function Dashboard({
  greeting,
  opdId,
  path,
  ranking,
  monthName,
}: {
  greeting: string;
  opdId: string;
  path: LearnerPath;
  ranking: OpdStanding[];
  monthName: string;
}) {
  const { course } = path;
  const steps = course?.steps ?? [];
  const done = steps.filter((s) => s.status === "done").length;
  const current = steps.find((s) => s.status === "current") ?? null;
  const kelasPage = course ? `/belajar/kelas-${course.position}` : "/belajar";
  const question = current
    ? `Siap ${done === 0 ? "mulai" : "lanjut"} Langkah ${current.position}?`
    : "Semua Kelas yang tersedia sudah kamu selesaikan.";

  return (
    <div className="dv">
      <section className="dv-course" style={v({ "--d": "60ms" })}>
        <header className="dv-course-head">
          <div>
            <h1 className="dv-greet">
              {greeting.split(" ").map((word, i) => (
                <Fragment key={i}>
                  {i > 0 ? " " : null}
                  <span className="word" style={v({ "--i": i })}>
                    {word}
                  </span>
                </Fragment>
              ))}
            </h1>
            <p className="dv-question dv-rv" style={v({ "--i": 2 })}>
              {question}
            </p>
          </div>
          <Link className="btn-line dv-rv" href={kelasPage} style={v({ "--i": 3 })}>
            {course ? `Buka Kelas ${course.position}` : "Belajar"}
            <ArrowUpRight size={14} />
          </Link>
        </header>
        {course ? (
          <LangkahJourney kelas={course.position} steps={steps} />
        ) : (
          <p className="dv-empty">Kelas berikutnya sedang disiapkan.</p>
        )}
      </section>
      <OpdLeaderboard ranking={ranking} opdId={opdId} monthName={monthName} />
    </div>
  );
}
