import { Fragment, type CSSProperties } from "react";
import Link from "next/link";
import "./dashboard.css";
import { ArrowUpRight, ChevronRight } from "@/components/home/dv-icons";
import { LangkahJourney } from "@/components/home/langkah-journey";
import { OpdLeaderboard } from "@/components/home/opd-leaderboard";
import type { LearnerPath } from "@/domain/learning/learner-path";
import type { OpdStanding } from "@/infrastructure/db/opd-rank";

const TZ = "Asia/Jakarta";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

export function Dashboard({
  now,
  opdId,
  path,
  ranking,
  monthName,
}: {
  now: Date;
  opdId: string;
  path: LearnerPath;
  ranking: OpdStanding[];
  monthName: string;
}) {
  const { course } = path;
  const steps = course?.steps ?? [];
  const n = steps.length;
  const current = steps.find((s) => s.status === "current") ?? null;
  const kelasPage = course ? `/belajar/kelas-${course.position}` : "/belajar";
  const kelasHref = (step: number) => `${kelasPage}#langkah-${step}`;

  const date = new Intl.DateTimeFormat("id-ID", { weekday: "long", day: "numeric", month: "long", timeZone: TZ }).format(now);

  return (
    <div className="dv">
      <header className="dv-head">
        <h2 className="dv-title">
          {date.split(" ").map((word, i) => (
            <Fragment key={i}>
              {i > 0 ? " " : null}
              <span className="word" style={v({ "--i": i + 2 })}>
                {word}
              </span>
            </Fragment>
          ))}
          <svg className="dv-title-mark" viewBox="0 0 200 12" preserveAspectRatio="none" aria-hidden="true">
            <path d="M3 8C40 3 82 4 120 6s58 2 77-2" pathLength={1} />
          </svg>
        </h2>
        <p className="dv-crumb dv-rv" style={v({ "--i": 1 })}>
          {course ? (
            <>
              <Link href={kelasPage}>Kelas {course.position}</Link>
              <ChevronRight size={13} width={2} />
              {current ? (
                <Link href={kelasHref(current.position)}>
                  Langkah {current.position} dari {n}
                </Link>
              ) : (
                <span>{n} Langkah</span>
              )}
            </>
          ) : (
            <span>Semua Kelas selesai</span>
          )}
        </p>
      </header>

      <div className="dv-body">
        <div className="dv-main">
          <section className="dv-course" style={v({ "--d": "60ms" })}>
            <header className="dv-card-head dv-rv">
              <h3>{course ? `Langkah Kelas ${course.position}` : "Langkah"}</h3>
              <Link className="btn-hand" href={kelasPage}>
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
        </div>
        <OpdLeaderboard ranking={ranking} opdId={opdId} monthName={monthName} />
      </div>
    </div>
  );
}
