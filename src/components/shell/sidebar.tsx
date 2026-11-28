import Image from "next/image";
import Link from "next/link";
import { Fragment, type CSSProperties } from "react";
import type { LearnerPath } from "@/domain/learning/learner-path";
import { initialsOf, NAV_ITEMS, SAYA_HREF, shortOpdName } from "./nav-items";
import { emblemFor } from "./title-pill";

const v = (vars: Record<string, string | number>) => vars as CSSProperties;

function Brand() {
  return (
    <Link className="brand-row" href="/">
      <Image src="/brand/logo-bps.png" alt="Badan Pusat Statistik" width={30} height={30} priority unoptimized />
      <span className="brand-word">PINTAR-STAT</span>
    </Link>
  );
}

export function Sidebar({ greeting, path }: { greeting: string; path: LearnerPath }) {
  const { course } = path;
  const steps = course?.steps ?? [];
  const done = steps.filter((s) => s.status === "done").length;
  const current = steps.find((s) => s.status === "current");
  const question = current
    ? `Siap ${done === 0 ? "mulai" : "lanjut"} Langkah ${current.position}?`
    : "Semua Kelas yang tersedia sudah kamu selesaikan.";

  return (
    <div className="side">
      <Brand />
      <div className="side-greet">
        <h1>
          {greeting.split(" ").map((word, i) => (
            <Fragment key={i}>
              {i > 0 ? " " : null}
              <span className="word" style={v({ "--i": i })}>
                {word}
              </span>
            </Fragment>
          ))}
        </h1>
        <p>{question}</p>
      </div>
      <nav className="side-menu" aria-label="Menu utama">
        {NAV_ITEMS.map((item) => {
          const active = item.key === "beranda";
          return (
            <Link key={item.key} className="nav-item" href={item.href} aria-current={active ? "page" : undefined}>
              <span className="nav-item-ic">
                <Image
                  src={`/icons/nav-${item.key}${active ? "-active" : ""}.svg`}
                  alt=""
                  width={22}
                  height={22}
                  unoptimized
                />
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>
    </div>
  );
}

export function TopBar({ fullName, opdName, title }: { fullName: string; opdName: string; title: string | null }) {
  return (
    <header className="top">
      <Brand />
      <Link className="who" href={SAYA_HREF} aria-label={`Saya: ${fullName}`}>
        <span className="avatar" aria-hidden="true">
          {initialsOf(fullName)}
        </span>
        <span className="who-text">
          <strong>{fullName}</strong>
          <span>
            {title ? (
              <>
                <Image src={emblemFor(title)} alt="" width={16} height={16} unoptimized />
                {title}
              </>
            ) : (
              shortOpdName(opdName)
            )}
          </span>
        </span>
      </Link>
    </header>
  );
}
