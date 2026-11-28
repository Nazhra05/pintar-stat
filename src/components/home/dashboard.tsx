import { Fragment, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import "./dashboard.css";
import { BoardsScroller } from "@/components/home/boards-scroller";
import {
  ArrowRight,
  ArrowUpRight,
  Building,
  CalendarIcon,
  Check,
  ChevronLeft,
  ChevronRight,
  Flag,
  Medal,
  Play,
  Stairs,
  Up,
} from "@/components/home/dv-icons";
import { hasLangkahArt, LangkahArt } from "@/components/home/langkah-art";
import { StepDeck } from "@/components/home/step-deck";
import { Tally } from "@/components/home/tally";
import { NumberTicker } from "@/components/magicui/number-ticker";
import { initialsOf } from "@/components/shell/nav-items";
import { emblemFor, titleForKelas } from "@/components/shell/title-pill";
import type { LearnerPath } from "@/domain/learning/learner-path";
import type { OpdStanding } from "@/infrastructure/db/opd-rank";

const TZ = "Asia/Jakarta";
const SUFFIX = / Kabupaten Solok Selatan$/;
const WEEKDAYS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"];

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

function dayParts(date: Date) {
  const parts = new Intl.DateTimeFormat("id-ID", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: TZ,
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  return { weekday: get("weekday"), day: get("day"), month: get("month"), year: get("year") };
}

const dayLabel = (date: Date) => {
  const p = dayParts(date);
  return `${p.weekday}, ${p.day} ${p.month}`;
};

// Calendar date in Jakarta as a UTC midnight, so day arithmetic stays exact.
function jakartaDay(date: Date) {
  const [y, m, d] = new Intl.DateTimeFormat("en-CA", { timeZone: TZ }).format(date).split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
}

function Ring({
  value,
  color,
  size = 66,
  children,
}: {
  value: number;
  color: string;
  size?: number;
  children: ReactNode;
}) {
  const r = size / 2 - 4;
  const c = 2 * Math.PI * r;
  return (
    <div className="dv-ring" style={{ width: size, height: size }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`} aria-hidden="true">
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="var(--soft-2)" strokeWidth={8} />
        <circle
          className="dv-ring-arc"
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke={color}
          strokeWidth={8}
          strokeLinecap="round"
          strokeDasharray={c}
          strokeDashoffset={c * (1 - Math.min(1, Math.max(0, value)))}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
          style={v({ "--c": c })}
        />
      </svg>
      <div className="dv-ring-body">{children}</div>
    </div>
  );
}

function Kpi({
  d,
  color,
  icon,
  label,
  value,
  foot,
  graph,
}: {
  d: number;
  color: string;
  icon: ReactNode;
  label: string;
  value: ReactNode;
  foot: ReactNode;
  graph: ReactNode;
}) {
  return (
    <section className="dv-card dv-kpi" style={v({ "--d": `${d}ms`, "--kc": color })}>
      <div className="dv-kpi-main">
        <span className="dv-kpi-label dv-rv" style={v({ "--i": 0 })}>
          <span className="dv-kpi-ic">{icon}</span>
          {label}
        </span>
        <strong className="dv-kpi-val dv-rv" style={v({ "--i": 1 })}>
          {value}
        </strong>
        <span className="dv-kpi-foot dv-rv" style={v({ "--i": 2 })}>
          {foot}
        </span>
      </div>
      <div className="dv-kpi-graph">{graph}</div>
    </section>
  );
}

function Minibars({ bars }: { bars: { height: number; lit: boolean }[] }) {
  return (
    <span className="dv-minibars" aria-hidden="true">
      {bars.map((b, i) => (
        <i key={i} style={v({ height: `${b.height}%`, "--i": i, ...(b.lit ? { background: "var(--kc)" } : {}) })} />
      ))}
    </span>
  );
}

export function Dashboard({
  now,
  fullName,
  opdId,
  greeting,
  path,
  ranking,
  monthName,
  daysLeft,
  daysInMonth,
}: {
  now: Date;
  fullName: string;
  opdId: string;
  greeting: string;
  path: LearnerPath;
  ranking: OpdStanding[];
  monthName: string;
  daysLeft: number;
  daysInMonth: number;
}) {
  const { course, title } = path;
  const steps = course?.steps ?? [];
  const n = steps.length;
  const done = steps.filter((s) => s.status === "done").length;
  const currentIndex = steps.findIndex((s) => s.status === "current");
  const current = currentIndex >= 0 ? steps[currentIndex] : null;
  const lastDone = [...steps].reverse().find((s) => s.status === "done") ?? null;
  const nextTitle = course ? titleForKelas(course.position) : null;
  const kelasHref = (step: number) => `/belajar/kelas-${course?.position}#langkah-${step}`;

  const mine = ranking.find((o) => o.id === opdId);
  const rank = mine?.rank ?? 0;
  const topScore = Math.max(...ranking.map((o) => o.score), 0);
  const shortName = (o: OpdStanding) => o.name.replace(SUFFIX, "");
  const shown =
    rank > 3 && mine ? [...ranking.slice(0, 2), mine] : ranking.slice(0, 3);

  const firstName = fullName.trim().split(/\s+/)[0];
  const question = current ? `Siap ${done === 0 ? "mulai" : "lanjut"} Langkah ${current.position}?` : "";
  const sub = course && current
    ? `Langkah ${current.position} dari ${n} di Kelas ${course.name}: ${current.name}.`
    : "Semua Kelas yang tersedia sudah kamu selesaikan.";

  // Calendar: the Monday-to-Sunday week around today.
  const today = jakartaDay(now);
  const monday = new Date(today.getTime() - ((today.getUTCDay() + 6) % 7) * 86_400_000);
  const week = WEEKDAYS.map((label, j) => {
    const date = new Date(monday.getTime() + j * 86_400_000);
    return { label, date, day: date.getUTCDate() };
  });
  const lastDoneDay = path.lastCompletedAt ? jakartaDay(path.lastCompletedAt) : null;
  const todayParts = dayParts(now);
  const monthEnd = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth() + 1, 0));

  const agenda = [
    lastDone && path.lastCompletedAt
      ? {
          time: dayLabel(path.lastCompletedAt),
          tone: "var(--green)",
          icon: <Check />,
          title: `Selesai: ${lastDone.name}`,
          meta: `Langkah ${lastDone.position}`,
          tag: "Selesai",
        }
      : null,
    current
      ? {
          time: "Hari ini",
          tone: "var(--accent)",
          icon: <Play size={16} />,
          title: `Langkah ${current.position}: ${current.name}`,
          meta: `Kelas ${course?.position}`,
          tag: "Sekarang",
        }
      : null,
    {
      time: dayLabel(new Date(monthEnd.getTime() + 12 * 3_600_000)),
      tone: "var(--red)",
      icon: <Flag />,
      title: `Peringkat ${monthName} ditutup`,
      meta: `Sisa ${daysLeft} hari`,
      tag: "Peringkat OPD",
    },
  ].filter((a) => a !== null);

  const words = [...greeting.split(" "), ...(question ? question.split(" ") : [])];
  const greetingWords = greeting.split(" ").length;

  return (
    <div className="dv">
      <div className="dv-top">
        <section className="dv-hero">
          <span className="dv-hero-date dv-rv" style={v({ "--i": 0 })}>
            {dayLabel(now)}
          </span>
          <h1 className="dv-hero-title" aria-label={`${greeting} ${question}`.trim()}>
            <span aria-hidden="true">
              {words.map((w, i) => (
                <Fragment key={i}>
                  <span className="dv-word" style={v({ "--i": i })}>
                    {w}
                  </span>
                  {i === greetingWords - 1 ? (
                    <span className="dv-hero-bubbles">
                      {nextTitle ?? title ? (
                        <span className="dv-hero-bubble">
                          <Image src={emblemFor((nextTitle ?? title)!)} alt="" width={26} height={26} unoptimized />
                        </span>
                      ) : null}
                      <span className="dv-hero-bubble dv-hero-bubble--orbit">
                        <i />
                      </span>
                    </span>
                  ) : null}
                </Fragment>
              ))}
            </span>
          </h1>
          <p className="dv-hero-sub dv-rv" style={v({ "--i": 6 })}>
            {sub}
          </p>
          <div className="dv-hero-live dv-rv" style={v({ "--i": 7 })}>
            <span className="dv-live-dot" />
            <span>
              OPD-mu di peringkat <NumberTicker className="dv-count" value={rank} /> dari {ranking.length} bulan ini
            </span>
          </div>
        </section>

        <BoardsScroller>
          {current ? (
            <Link
              className="dv-card dv-board dv-board--add"
              href={kelasHref(current.position)}
              aria-label={`Lanjutkan Langkah ${current.position}`}
              style={v({ "--d": "60ms" })}
            >
              <span className="dv-board-plus">
                <Play />
              </span>
              <span className="dv-board-add-txt">Lanjutkan</span>
            </Link>
          ) : null}
          {steps.map((s, k) => (
            <Link
              key={s.position}
              className={`dv-card dv-board dv-board--${s.status}`}
              href={kelasHref(s.position)}
              style={v({ "--d": `${140 + k * 90}ms` })}
            >
              <div className="dv-board-art dv-rv" style={v({ "--i": 0 })} aria-hidden="true">
                {hasLangkahArt(course!.position, s.position) ? (
                  <LangkahArt step={s.position} />
                ) : (
                  <>
                    <span className="dv-board-track" />
                    <span className="dv-board-token">
                      <Tally count={s.position} />
                    </span>
                  </>
                )}
              </div>
              {s.status === "done" ? (
                <span className="dv-board-badge" aria-hidden="true">
                  <Check size={14} width={2.6} />
                </span>
              ) : null}
              <h4 className="dv-rv" style={v({ "--i": 1 })}>
                {s.name}
              </h4>
              <p className="dv-rv" style={v({ "--i": 2 })}>
                Langkah {s.position} · {s.status === "done" ? "Selesai" : s.status === "current" ? "Sekarang" : "Nanti"}
              </p>
              <span className="dv-board-go" aria-hidden="true">
                <ArrowUpRight />
              </span>
            </Link>
          ))}
        </BoardsScroller>
      </div>

      <div className="dv-kpis">
        <Kpi
          d={260}
          color="var(--accent)"
          icon={<Stairs />}
          label="Langkah selesai"
          value={
            <>
              <NumberTicker className="dv-count" value={done} />
              <span className="dv-kpi-unit">/ {n}</span>
            </>
          }
          foot={
            <>
              <span className="dv-delta">{n === 0 ? 0 : Math.round((done / n) * 100)}%</span>
              <small>dari Kelas ini</small>
            </>
          }
          graph={
            <Minibars
              bars={steps.map((s) => ({
                height: s.status === "done" ? 100 : s.status === "current" ? 62 : 34,
                lit: s.status === "done",
              }))}
            />
          }
        />
        <Kpi
          d={330}
          color="var(--green)"
          icon={<Building />}
          label="Peringkat OPD"
          value={
            <>
              #<NumberTicker className="dv-count" value={rank} />
            </>
          }
          foot={
            <>
              <span className="dv-delta dv-delta--up">
                <Up />
                {ranking.length - rank}
              </span>
              <small>OPD di bawahmu</small>
            </>
          }
          graph={
            <Minibars
              bars={[...ranking].reverse().map((o) => ({
                height: topScore === 0 ? 8 : Math.max(8, (o.score / topScore) * 100),
                lit: o.id === opdId,
              }))}
            />
          }
        />
        <Kpi
          d={400}
          color="var(--amber)"
          icon={<CalendarIcon />}
          label={`Sisa ${monthName}`}
          value={
            <>
              <NumberTicker className="dv-count" value={daysLeft} />
              <span className="dv-kpi-unit">hari</span>
            </>
          }
          foot={<small>dari {daysInMonth} hari bulan ini</small>}
          graph={
            <Ring value={(daysInMonth - daysLeft) / daysInMonth} color="var(--amber)">
              <span style={{ color: "var(--amber)" }}>
                <CalendarIcon size={20} width={1.8} />
              </span>
            </Ring>
          }
        />
        <Kpi
          d={470}
          color="var(--pink)"
          icon={<Medal />}
          label={nextTitle ? "Gelar berikutnya" : "Gelar kamu"}
          value={<span className="dv-kpi-text">{nextTitle ?? title}</span>}
          foot={<small>{course ? `Selesaikan Kelas ${course.position}` : "Semua Kelas selesai"}</small>}
          graph={
            <Ring value={n === 0 ? 1 : done / n} color="var(--pink)">
              {nextTitle ?? title ? (
                <Image
                  className={nextTitle ? "dv-emblem is-locked" : "dv-emblem"}
                  src={emblemFor((nextTitle ?? title)!)}
                  alt=""
                  width={30}
                  height={30}
                  unoptimized
                />
              ) : null}
            </Ring>
          }
        />
      </div>

      <div className="dv-row">
        <section className="dv-card dv-notes" style={v({ "--d": "520ms" })}>
          <header className="dv-card-head dv-rv" style={v({ "--i": 0 })}>
            <h3>Peringkat OPD</h3>
            <Link className="dv-link-btn" href="/peringkat">
              Lihat semua
              <ArrowRight />
            </Link>
          </header>
          <ul className="dv-nt-list">
            {shown.map((o, i) => (
              <li key={o.id} className="dv-nt" style={v({ "--i": i })}>
                <div className="dv-nt-card">
                  <div className="dv-nt-top">
                    <strong title={o.name}>
                      {shortName(o)}
                      {o.id === opdId ? <i className="dv-nt-dot" /> : null}
                    </strong>
                    <span className="dv-nt-rank">#{o.rank}</span>
                  </div>
                  <p className="dv-nt-sub">
                    {o.id === opdId ? "OPD-mu · " : ""}
                    rata-rata {o.score.toLocaleString("id-ID", { maximumFractionDigits: 1 })} Langkah per agen
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <p className="dv-nt-more dv-rv" style={v({ "--i": 4 })}>
            +{ranking.length - shown.length} OPD lain di Peringkat
          </p>
        </section>

        <section className="dv-card dv-assign" style={v({ "--d": "600ms" })}>
          <header className="dv-card-head dv-rv" style={v({ "--i": 0 })}>
            <h3>Langkah</h3>
            {course ? (
              <Link className="dv-link-btn" href={`/belajar/kelas-${course.position}`}>
                Kelas {course.position}
                <ArrowRight />
              </Link>
            ) : null}
          </header>
          {course ? (
            <>
              <StepDeck
                kelas={course.position}
                steps={steps}
                startIndex={currentIndex >= 0 ? currentIndex : n - 1}
                firstName={firstName}
                initials={initialsOf(fullName)}
              />
              <div className="dv-as-sum dv-rv" style={v({ "--i": 3 })}>
                <div className="dv-as-sum-top">
                  <span>Progres Kelas</span>
                  <span>
                    <b>{done}</b> dari {n} selesai
                  </span>
                </div>
                <span className="dv-progress">
                  <i style={{ transform: `scaleX(${n === 0 ? 0 : done / n})` }} />
                </span>
                {done > 0 ? (
                  <span className="dv-stack">
                    {steps
                      .filter((s) => s.status === "done")
                      .map((s, i) => (
                        <span key={s.position} className="dv-stack-item" style={v({ "--i": i })}>
                          {s.position}
                        </span>
                      ))}
                  </span>
                ) : null}
              </div>
              {current ? (
                <Link className="dv-dashed-add dv-rv" href={kelasHref(current.position)} style={v({ "--i": 4 })}>
                  <span>
                    <Play size={14} />
                  </span>
                  Lanjutkan Langkah {current.position}
                </Link>
              ) : null}
            </>
          ) : (
            <p className="dv-nt-more">Kelas berikutnya sedang disiapkan.</p>
          )}
        </section>

        <section className="dv-card dv-cal" style={v({ "--d": "680ms" })}>
          <header className="dv-card-head dv-rv" style={v({ "--i": 0 })}>
            <h3>
              {todayParts.month} {todayParts.year}
            </h3>
            <span className="dv-card-actions" aria-hidden="true">
              <span className="dv-cal-arrow">
                <ChevronLeft size={15} width={2.2} />
              </span>
              <span className="dv-cal-arrow">
                <ChevronRight size={15} width={2.2} />
              </span>
            </span>
          </header>
          <div className="dv-week dv-rv" style={v({ "--i": 1 })}>
            {week.map((w) => {
              const isToday = w.date.getTime() === today.getTime();
              const hasDot = isToday || (lastDoneDay !== null && w.date.getTime() === lastDoneDay.getTime());
              return (
                <span
                  key={w.label}
                  className={isToday ? "dv-wd is-on" : "dv-wd"}
                  aria-current={isToday ? "date" : undefined}
                >
                  <small>{w.label}</small>
                  <strong>{w.day}</strong>
                  {hasDot ? <i /> : null}
                </span>
              );
            })}
          </div>
          <div className="dv-agenda">
            {agenda.map((a, i) => (
              <div key={a.title} className="dv-ag" style={v({ "--i": i })}>
                <div className="dv-ag-time">
                  <span>{a.time}</span>
                  <i />
                </div>
                <div className="dv-ag-row" style={v({ "--tc": a.tone })}>
                  <span className="dv-ag-ic">{a.icon}</span>
                  <span className="dv-ag-txt">
                    <strong>{a.title}</strong>
                    <small>
                      {a.meta} <i style={{ background: a.tone }} /> {a.tag}
                    </small>
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
