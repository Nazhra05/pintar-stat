import Image from "next/image";
import Link from "next/link";
import { initialsOf, NAV_ITEMS, SAYA_HREF } from "./nav-items";
import { TitlePill } from "./title-pill";

function Brand({ logo }: { logo: number }) {
  return (
    <Link className="brand-row" href="/">
      <Image
        src="/brand/logo-bps.png"
        alt="Badan Pusat Statistik"
        width={logo}
        height={logo}
        priority
        unoptimized
      />
      <span className="brand-word">PINTAR-STAT</span>
    </Link>
  );
}

export function HeaderChip() {
  return (
    <header className="header-chip">
      <Brand logo={24} />
    </header>
  );
}

export function Sidebar({
  fullName,
  opdName,
  title,
}: {
  fullName: string;
  opdName: string;
  title: string | null;
}) {
  return (
    <aside className="sidebar" aria-label="Menu utama">
      <Brand logo={32} />
      <nav className="side-menu">
        {NAV_ITEMS.map((item) => {
          const active = item.key === "beranda";
          return (
            <Link
              key={item.key}
              className="nav-item"
              href={item.href}
              aria-current={active ? "page" : undefined}
            >
              <Image
                src={`/icons/nav-${item.key}${active ? "-active" : ""}.svg`}
                alt=""
                width={24}
                height={24}
                unoptimized
              />
              {item.label}
            </Link>
          );
        })}
      </nav>
      <Link className="profile" href={SAYA_HREF}>
        <span className="avatar" aria-hidden="true">{initialsOf(fullName)}</span>
        <span className="profile-text">
          <span className="profile-name">{fullName}</span>
          {title ? (
            <TitlePill title={title} tone="card" />
          ) : (
            <span className="profile-opd" title={opdName}>{opdName}</span>
          )}
        </span>
        <Image src="/icons/chevron-right.svg" alt="" width={24} height={24} unoptimized />
      </Link>
    </aside>
  );
}
