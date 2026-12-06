"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { initialsOf, NAV_ITEMS, SAYA_HREF, shortOpdName } from "./nav-items";
import { emblemFor } from "./title-pill";

type NavKey = (typeof NAV_ITEMS)[number]["key"];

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
  if (kind === "belajar") {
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
  if (kind === "pustaka") {
    return (
      <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M6.8 4.8h10.4a1.6 1.6 0 0 1 1.6 1.6v13.2l-6.8-3.8-6.8 3.8V6.4a1.6 1.6 0 0 1 1.6-1.6Z"
          stroke="currentColor"
          strokeWidth={1.9}
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M5 19.2V12.5m7 6.7V5.5m7 13.7V9.4"
        stroke="currentColor"
        strokeWidth={2.2}
        strokeLinecap="round"
      />
    </svg>
  );
}

// Floating top navbar adapted from the Stormlikes reference; brand left, 4 main areas center, period bell and Saya right.
export function Navbar({
  fullName,
  opdName,
  title,
  monthName,
  daysLeft,
}: {
  fullName: string;
  opdName: string;
  title: string | null;
  monthName: string;
  daysLeft: number;
}) {
  const [infoOpen, setInfoOpen] = useState(false);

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
            const active = item.key === "beranda";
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
          <div className="topbar-bell-wrap">
            <button
              type="button"
              className="topbar-bell"
              aria-expanded={infoOpen}
              aria-label={`Periode peringkat ${monthName}, sisa ${daysLeft} hari`}
              title={`Sisa ${daysLeft} hari di bulan ${monthName}`}
              onClick={() => setInfoOpen((prev) => !prev)}
            >
              <svg width={20} height={20} viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <rect
                  x="3.5"
                  y="5"
                  width="17"
                  height="15.5"
                  rx="3"
                  stroke="currentColor"
                  strokeWidth={1.9}
                />
                <path
                  d="M8 3.2v3.2M16 3.2v3.2M3.5 9.8h17"
                  stroke="currentColor"
                  strokeWidth={1.9}
                  strokeLinecap="round"
                />
                <circle cx="15.5" cy="15.2" r="3.2" fill="var(--bg-card)" stroke="currentColor" strokeWidth={1.7} />
                <path
                  d="M15.5 13.8v1.5l1 .7"
                  stroke="currentColor"
                  strokeWidth={1.6}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>

            {infoOpen ? (
              <div className="topbar-popover" role="status">
                <strong>Periode {monthName}</strong>
                <p>
                  Sisa {daysLeft} hari sebelum peringkat bulanan diarsipkan.
                  {title ? ` Gelarmu saat ini: ${title}.` : ""}
                </p>
              </div>
            ) : null}
          </div>

          <Link
            className="topbar-avatar"
            href={SAYA_HREF}
            aria-label={`Saya: ${fullName}`}
            title={`${fullName} (${title ?? shortOpdName(opdName)})`}
          >
            <span aria-hidden="true">{initialsOf(fullName)}</span>
            {title ? (
              <span className="topbar-avatar-badge" aria-hidden="true">
                <Image src={emblemFor(title)} alt="" width={13} height={13} unoptimized />
              </span>
            ) : null}
          </Link>
        </div>
      </div>
    </header>
  );
}
