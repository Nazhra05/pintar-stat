import Link from "next/link";
import { initialsOf, NAV_ITEMS, SAYA_HREF } from "./nav-items";
import { RailIcon } from "./navbar";

export function BottomBar({ fullName }: { fullName: string }) {
  return (
    <nav className="bottom-bar" aria-label="Menu bawah">
      {NAV_ITEMS.map((item) => {
        const active = item.key === "beranda";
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
      <Link className="tab" href={SAYA_HREF}>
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
