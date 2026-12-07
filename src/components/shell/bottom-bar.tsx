"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { CSSProperties } from "react";
import { getNavItemsForRole, initialsOf, SAYA_HREF } from "./nav-items";
import { isNavHrefActive, RailIcon } from "./navbar";

export interface BottomBarProps {
  fullName: string;
  roleTier?: number | null;
  /** @deprecated Legacy compat prop retained until remaining callers are updated. */
  title?: string | null;
}

export function BottomBar({ fullName, roleTier }: BottomBarProps) {
  const pathname = usePathname();
  const navItems = getNavItemsForRole(roleTier);
  const sayaActive = isNavHrefActive(pathname, SAYA_HREF);
  const tabCount = navItems.length + 1;

  return (
    <nav
      className="bottom-bar"
      aria-label="Menu bawah"
      style={{ "--tab-count": tabCount } as CSSProperties}
    >
      {navItems.map((item) => {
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
            {item.mobileLabel}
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
