import Image from "next/image";
import Link from "next/link";

export function TopBar() {
  return (
    <header className="topbar wrap">
      <Link className="brand" href="/">
        <span className="logo-chip">
          <Image
            src="/brand/logo-bps-horizontal.png"
            alt="Badan Pusat Statistik"
            width={272}
            height={61}
            priority
            unoptimized
          />
        </span>
        <span className="wordmark">PINTAR-STAT</span>
      </Link>
      <nav className="nav" aria-label="Menu utama">
        <Link className="is-active" href="/" aria-current="page">
          Belajar
        </Link>
      </nav>
    </header>
  );
}
