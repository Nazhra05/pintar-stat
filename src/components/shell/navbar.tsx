"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { initialsOf, NAV_ITEMS, type NavKey, SAYA_HREF, shortOpdName } from "./nav-items";

export function isNavHrefActive(pathname: string | null, href: string): boolean {
  if (!pathname) return false;
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function RailIcon({
  kind,
  active = false,
  size = 21,
}: {
  kind: NavKey;
  active?: boolean;
  size?: number;
}) {
  if (kind === "beranda") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 10.6 12 4l8 6.6V19a1.8 1.8 0 0 1-1.8 1.8h-3.7v-5.2a2.5 2.5 0 0 0-5 0v5.2H5.8A1.8 1.8 0 0 1 4 19v-8.4Z"
          fill={active ? "currentColor" : "none"}
          stroke="currentColor"
          strokeWidth={1.9}
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === "modul") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4.5 6.4c0-.9.7-1.6 1.6-1.6h3.2c1.5 0 2.7 1 2.7 2.4v11.6c0-1.1-1.1-1.9-2.4-1.9H6.1c-.9 0-1.6-.7-1.6-1.6V6.4Zm15 0c0-.9-.7-1.6-1.6-1.6h-3.2c-1.5 0-2.7 1-2.7 2.4v11.6c0-1.1 1.1-1.9 2.4-1.9h3.5c.9 0 1.6-.7 1.6-1.6V6.4Z"
          stroke="currentColor"
          strokeWidth={1.9}
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  if (kind === "alat-bantu") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect
          x="5.2"
          y="4.8"
          width="13.6"
          height="15.2"
          rx="2.2"
          stroke="currentColor"
          strokeWidth={1.9}
        />
        <path
          d="M9 4.8V3.8a1.2 1.2 0 0 1 1.2-1.2h3.6A1.2 1.2 0 0 1 15 3.8v1M8.8 10.2h6.4M8.8 14.4h4.4"
          stroke="currentColor"
          strokeWidth={1.9}
          strokeLinecap="round"
        />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M12 3.8 5.2 6.6v5.2c0 4.2 2.9 7.8 6.8 8.8 3.9-1 6.8-4.6 6.8-8.8V6.6L12 3.8Z"
        stroke="currentColor"
        strokeWidth={1.9}
        strokeLinejoin="round"
      />
      <path
        d="m9.2 12.2 2 2 3.8-4"
        stroke="currentColor"
        strokeWidth={2}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export interface NavbarProps {
  fullName: string;
  opdName?: string;
  /** @deprecated Legacy compat prop retained until U-24 updates callers. */
  title?: string | null;
  /** @deprecated Legacy compat prop retained until U-24 updates callers. */
  monthName?: string;
  /** @deprecated Legacy compat prop retained until U-24 updates callers. */
  daysLeft?: number;
}

// Floating top navbar adapted from the Stormlikes reference; brand left, 4 primary areas center, Saya right.
export function Navbar({ fullName, opdName }: NavbarProps) {
  const pathname = usePathname();
  const sayaActive = isNavHrefActive(pathname, SAYA_HREF);
  const avatarTitle = opdName ? `${fullName} (${shortOpdName(opdName)})` : fullName;

  return (
    <header className="topbar" aria-label="Navigasi utama">
      <div className="topbar-inner">
        <Link className="topbar-brand" href="/" aria-label="PINTAR-STAT BPS Kabupaten Solok Selatan">
          <span className="topbar-brand-tile" aria-hidden="true">
            <Image src="/brand/logo-bps.png" alt="" width={24} height={24} priority unoptimized />
          </span>
          <span className="topbar-brand-name">PINTAR-STAT</span>
        </Link>

        <nav className="topbar-nav" aria-label="Menu utama">
          {NAV_ITEMS.map((item) => {
            const active = isNavHrefActive(pathname, item.href);
            return (
              <Link
                key={item.key}
                className="topbar-link"
                href={item.href}
                aria-current={active ? "page" : undefined}
              >
                <RailIcon kind={item.key} active={active} size={16} />
                <span>{item.label}</span>
              </Link>
            );
          })}
        </nav>

        <div className="topbar-actions">
          <Link
            className="topbar-avatar"
            href={SAYA_HREF}
            aria-label={`Saya: ${fullName}`}
            aria-current={sayaActive ? "page" : undefined}
            title={avatarTitle}
          >
            <span aria-hidden="true">{initialsOf(fullName)}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
