import Image from "next/image";
import Link from "next/link";
import { initialsOf, NAV_ITEMS, SAYA_HREF, shortOpdName } from "./nav-items";
import { emblemFor } from "./title-pill";

// Top navigation: brand, the menu, and the learner's profile; on mobile the menu moves to the bottom bar.
export function Navbar({ fullName, opdName, title }: { fullName: string; opdName: string; title: string | null }) {
  return (
    <header className="top">
      <Link className="brand-row" href="/">
        <Image src="/brand/logo-bps.png" alt="Badan Pusat Statistik" width={30} height={30} priority unoptimized />
        <span className="brand-word">PINTAR-STAT</span>
      </Link>
      <nav className="top-menu" aria-label="Menu utama">
        {NAV_ITEMS.map((item) => {
          const active = item.key === "beranda";
          return (
            <Link key={item.key} className="nav-item" href={item.href} aria-current={active ? "page" : undefined}>
              <span className="nav-item-ic">
                <Image
                  src={`/icons/nav-${item.key}${active ? "-active" : ""}.svg`}
                  alt=""
                  width={20}
                  height={20}
                  unoptimized
                />
              </span>
              {item.label}
            </Link>
          );
        })}
      </nav>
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
