"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { initialsOf, NAV_ITEMS, SAYA_HREF } from "./nav-items";
import { isNavHrefActive, RailIcon } from "./navbar";

export interface BottomBarProps {
  fullName: string;
  /** @deprecated Legacy compat prop retained until U-24 updates callers. */
  title?: string | null;
}

export function BottomBar({ fullName }: BottomBarProps) {
  const pathname = usePathname();
  const sayaActive = isNavHrefActive(pathname, SAYA_HREF);

  return (
    <nav className="bottom-bar" aria-label="Menu bawah">
      {NAV_ITEMS.map((item) => {
        const active = isNavHrefActive(pathname, item.href);
        return (
          <Link
            key={item.key}
            className="tab"
            href={item.href}
            aria-current={active ? "page" : undefined}
          >
            <span className="tab-indicator">
              <RailIcon kind={item.key} active={active} />
            </span>
            {item.label}
          </Link>
        );
      })}
      <Link
        className="tab"
        href={SAYA_HREF}
        aria-current={sayaActive ? "page" : undefined}
      >
        <span className="tab-indicator">
          <span className="avatar--small" aria-hidden="true">
            {initialsOf(fullName)}
          </span>
        </span>
        Saya
      </Link>
    </nav>
  );
}
