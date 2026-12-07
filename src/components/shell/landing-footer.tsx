import Image from "next/image";
import Link from "next/link";

const LEARN_LINKS = [
  { label: "Beranda", href: "/beranda" },
  { label: "Cek Awal", href: "/mulai" },
  { label: "Semua Topik", href: "/belajar" },
  { label: "Alat Kerja", href: "/alat-bantu" },
] as const;

const INFO_LINKS = [
  { label: "Kesiapan Tim", href: "/kesiapan" },
  { label: "Profil & 20 JP", href: "/saya" },
  { label: "Mode Offline", href: "/saya#cadangan-offline" },
] as const;

// Mode A: Deep Ink Footer (#150621) for the public Landing Page.
export function LandingFooter() {
  return (
    <footer className="ps-footer" aria-label="Informasi dan navigasi bawah">
      <div className="ps-footer-inner">
        <div className="ps-footer-grid">
          <div>
            <p className="ps-footer-tagline">DATA RAPI. TANPA RIBET.</p>
            <div className="ps-footer-badge">
              <Image
                src="/brand/logo-bps.png"
                alt="Logo BPS Kabupaten Solok Selatan"
                width={28}
                height={28}
                unoptimized
              />
              <span>
                BPS Kabupaten Solok Selatan - Pembinaan Statistik Sektoral Daerah
              </span>
            </div>
          </div>

          <div className="ps-footer-cols">
            <div>
              <h2 className="ps-footer-col-title">Mulai Belajar</h2>
              <ul className="ps-footer-list">
                {LEARN_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link className="ps-footer-link" href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h2 className="ps-footer-col-title">Informasi</h2>
              <ul className="ps-footer-list">
                {INFO_LINKS.map((item) => (
                  <li key={item.href}>
                    <Link className="ps-footer-link" href={item.href}>
                      {item.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        <div className="ps-footer-bottom">
          <p className="ps-footer-wordmark" aria-hidden="true">
            PINTAR-STAT
          </p>
          <div className="ps-footer-meta">
            <span>BPS Kabupaten Solok Selatan</span>
            <span>Aplikasi Mandiri Microlearning Statistik Sektoral OPD</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
