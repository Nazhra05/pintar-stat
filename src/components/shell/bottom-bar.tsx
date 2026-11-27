import Image from "next/image";
import Link from "next/link";
import { initialsOf, NAV_ITEMS, SAYA_HREF } from "./nav-items";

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
              <Image
                src={`/icons/nav-${item.key}${active ? "-active" : ""}.svg`}
                alt=""
                width={24}
                height={24}
                unoptimized
              />
            </span>
            {item.label}
          </Link>
        );
      })}
      <Link className="tab" href={SAYA_HREF}>
        <span className="tab-indicator">
          <span className="avatar avatar--small" aria-hidden="true">{initialsOf(fullName)}</span>
        </span>
        Saya
      </Link>
    </nav>
  );
}
