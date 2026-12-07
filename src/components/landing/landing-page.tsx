"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { LandingFooter } from "@/components/shell/landing-footer";
import { LandingNavbar } from "@/components/shell/navbar";
import { shortOpdName } from "@/components/shell/nav-items";
import "./landing.css";

export interface LandingPageProps {
  hasProfile?: boolean;
  fullName?: string;
  opdName?: string;
}

type FaqCategory = "semua" | "belajar" | "offline";

interface FaqItem {
  id: string;
  category: Exclude<FaqCategory, "semua">;
  question: string;
  answer: string;
}

const LEARNING_STEPS = [
  {
    pill: "LANGKAH 01",
    pillTone: "ps-pill--lime",
    meta: "3 Menit",
    title: "Atur Peran Anda",
    desc: "Pilih tugas harian Anda di OPD agar jalur belajar langsung menyesuaikan kebutuhan tanpa mengulang materi yang sudah dikuasai.",
    isDarkMeta: false,
  },
  {
    pill: "LANGKAH 02",
    pillTone: "ps-pill--yellow",
    meta: "5-10 Menit",
    title: "Belajar 5 sampai 10 Menit",
    desc: "Selesaikan satu unit praktis per sesi berisi situasi nyata, contoh kerja, latihan deteksi kesalahan, dan daftar cek meja kerja.",
    isDarkMeta: false,
  },
  {
    pill: "LANGKAH 03",
    pillTone: "ps-pill--sky",
    meta: "Siap Cetak",
    title: "Pakai Alat Kerja Siap Cetak",
    desc: "Gunakan formulir standar data, lembar kerja metadata, dan kartu serah terima yang dapat diekspor langsung ke CSV dan PDF.",
    isDarkMeta: false,
  },
  {
    pill: "LANGKAH 04",
    pillTone: "ps-pill--magenta",
    meta: "Bisa Offline",
    title: "Siapkan Bukti 20 JP",
    desc: "Gabungkan ujian audit kasus, dua sesi Klinik Data bersama Walidata dan BPS, serta dokumen kerja nyata OPD bebas NIK.",
    isDarkMeta: true,
  },
] as const;

const AUDIENCE_CARDS = [
  {
    id: "pengelola",
    tone: "ps-target-card--sky",
    heading: "PENGELOLA DATA OPD",
    image: "/karakter/pandu-laptop.webp",
    imageAlt: "Pandu menggunakan laptop untuk pendampingan Pengelola Data OPD",
    prompt: "Sering pusing rapikan Excel dari bidang atau puskesmas?",
    benefit:
      "Pelajari cara cepat membuat tabel rapi, metadata, dan cek privasi tanpa teori rumit.",
    ctaLabel: "Lihat Topik Belajar",
    ctaHref: "/belajar",
  },
  {
    id: "walidata",
    tone: "ps-target-card--orange",
    heading: "WALIDATA & PEMERIKSA",
    image: "/karakter/susi-buku.webp",
    imageAlt: "Susi membawa buku statistik untuk pendampingan Walidata dan Pemeriksa Data",
    prompt: "Berkas OPD sering dikembalikan atau kurang bukti saat evaluasi?",
    benefit:
      "Gunakan panduan pemeriksaan mutu, referensi 38 indikator EPSS, dan agenda Klinik Data.",
    ctaLabel: "Buka Kesiapan Tim",
    ctaHref: "/kesiapan",
  },
  {
    id: "mutasi",
    tone: "ps-target-card--lime",
    heading: "STAF BARU & MUTASI",
    image: "/karakter/jojo-tablet.webp",
    imageAlt: "Jojo memegang tablet untuk pendampingan staf baru dan pasca mutasi",
    prompt: "Baru pindah tugas mengurus data tanpa catatan dari petugas lama?",
    benefit:
      "Pakai Kartu Serah Terima 10 Menit dan simpan seluruh progres langsung di perangkat Anda.",
    ctaLabel: "Buka Alat Kerja",
    ctaHref: "/alat-bantu",
  },
] as const;

const DESK_TOOL_HIGHLIGHTS = [
  {
    num: "01",
    title: "Latihan Deteksi Cacat Excel Nyata",
    desc: "Kenali gabungan sel, kode wilayah yang tidak seragam, dan angka bercampur satuan lewat simulasi tabel OPD.",
  },
  {
    num: "02",
    title: "Template Luring & Penjaga Privasi NIK",
    desc: "Formulir standar data dan metadata tetap dapat diisi saat sinyal lemah dengan pemeriksaan otomatis 16 digit NIK.",
  },
  {
    num: "03",
    title: "Fokus Kerja Nyata Menuju 20 JP",
    desc: "Tanpa papan peringkat publik, tanpa poin semu, dan tanpa hukuman jika Anda sibuk karena rangkap tugas.",
  },
] as const;

const FAQ_FILTERS: readonly { key: FaqCategory; label: string }[] = [
  { key: "semua", label: "Semua" },
  { key: "belajar", label: "Cara Belajar" },
  { key: "offline", label: "Offline & 20 JP" },
];

const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "offline",
    category: "offline",
    question: "Apakah aplikasi ini bisa dipakai saat internet kantor lambat atau mati?",
    answer:
      "Ya. Setelah dibuka sekali, materi microlearning dan alat kerja tersimpan di perangkat Anda. Anda juga dapat mengunduh berkas cadangan progres dalam format JSON kapan saja untuk dipindahkan ke perangkat lain.",
  },
  {
    id: "durasi",
    category: "belajar",
    question: "Berapa lama waktu belajar yang dibutuhkan dalam satu sesi?",
    answer:
      "Setiap unit dirancang selesai dalam 5 sampai 10 menit sehingga mudah dikerjakan di sela kesibukan tugas harian. Progres Anda tersimpan otomatis dan dapat dilanjutkan kapan saja tanpa batas waktu.",
  },
  {
    id: "pengalaman",
    category: "belajar",
    question: "Apakah saya wajib ikut pelatihan jika sudah berpengalaman mengolah data?",
    answer:
      "Tidak. Pada cek awal 3 menit, sistem akan mengenali pengalaman Anda dan langsung membuka jalur cepat menuju tata kelola serta audit bukti EPSS. Materi dasar tetap tersedia sebagai referensi jika dibutuhkan.",
  },
  {
    id: "privasi-nik",
    category: "offline",
    question: "Apakah saya boleh mengunggah data penduduk berisi NIK ke aplikasi ini?",
    answer:
      "Dilarang. Aplikasi ini khusus untuk latihan simulasi dan penyusunan standar data serta metadata agregat. Penjaga privasi otomatis akan memblokir penyimpanan atau ekspor jika terdeteksi 16 digit NIK atau nomor telepon pribadi.",
  },
  {
    id: "pengakuan-20jp",
    category: "offline",
    question: "Bagaimana cara mendapatkan pengakuan 20 JP dari pembelajaran ini?",
    answer:
      "Pengakuan 20 JP mengikuti pola pengembangan kompetensi kerja nyata: menyelesaikan ujian audit kasus secara mandiri, mengikuti 2 kali sesi Klinik Data bersama Walidata dan BPS, serta melengkapi dokumen kerja nyata OPD yang bebas NIK.",
  },
  {
    id: "pimpinan",
    category: "belajar",
    question: "Apa yang disediakan khusus untuk Kepala OPD atau Pimpinan Daerah?",
    answer:
      "Pimpinan Daerah tidak perlu mengikuti kuis atau materi teknis. Saat memilih peran Pimpinan Daerah, aplikasi langsung menampilkan Ringkasan Kebijakan 1 Halaman berisi empat keputusan strategis serta draf Perkada, SK Tim Data, dan usulan formasi siap unduh.",
  },
];

export function LandingPage({
  hasProfile = false,
  fullName,
  opdName,
}: LandingPageProps) {
  const [faqFilter, setFaqFilter] = useState<FaqCategory>("semua");
  const [openFaqId, setOpenFaqId] = useState<string | null>(FAQ_ITEMS[0]?.id ?? null);

  const visibleFaqs =
    faqFilter === "semua"
      ? FAQ_ITEMS
      : FAQ_ITEMS.filter((item) => item.category === faqFilter);

  const primaryCtaHref = hasProfile ? "/beranda" : "/mulai";
  const primaryCtaLabel = hasProfile
    ? "Lanjutkan di Beranda"
    : "Mulai Cek Awal (3 Menit)";
  const secondaryCtaHref = hasProfile ? "#cara-kerja" : "/beranda";
  const secondaryCtaLabel = hasProfile ? "Pelajari Cara Kerja" : "Masuk ke Beranda";
  const shortOpd = opdName ? shortOpdName(opdName) : null;

  return (
    <div className="screen ps-landing-screen">
      <LandingNavbar hasProfile={hasProfile} />

      <main className="ps-landing-main">
        {/* Section 1: Hero Stage */}
        <section className="ps-landing-container" aria-label="Pengenalan PINTAR-STAT">
          <div className="ps-landing-hero-stage">
            <div className="ps-hero-copy">
              <div className="ps-hero-meta">
                <span className="ps-pill ps-pill--lime">BPS Kabupaten Solok Selatan</span>
                {hasProfile && shortOpd ? (
                  <span className="ps-pill ps-pill--soft">{shortOpd}</span>
                ) : null}
              </div>

              <h1 className="ps-hero-h1">BELAJAR DATA SEKTORAL LEBIH RINGKAS</h1>

              <p className="ps-hero-subtitle">
                Panduan microlearning dan alat kerja siap pakai bagi staf OPD untuk menyiapkan
                data rapi, metadata lengkap, dan bukti dukung EPSS di sela kesibukan tugas
                harian.
              </p>

              {hasProfile && fullName ? (
                <p className="ps-hero-user-note">
                  Profil aktif tersimpan untuk {fullName}. Anda dapat langsung melanjutkan di
                  Beranda.
                </p>
              ) : null}

              <div className="ps-hero-cta-row">
                <Link className="ps-btn" href={primaryCtaHref}>
                  <span>{primaryCtaLabel}</span>
                  <span className="ps-btn-arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
                {secondaryCtaHref.startsWith("#") ? (
                  <a className="ps-btn ps-btn--secondary" href={secondaryCtaHref}>
                    {secondaryCtaLabel}
                  </a>
                ) : (
                  <Link className="ps-btn ps-btn--secondary" href={secondaryCtaHref}>
                    {secondaryCtaLabel}
                  </Link>
                )}
              </div>

              <ul className="ps-hero-trust-strip" aria-label="Keunggulan utama aplikasi">
                <li className="ps-hero-trust-chip">
                  <span className="ps-hero-trust-dot ps-hero-trust-dot--lime" aria-hidden="true" />
                  <span>Gratis &amp; Offline</span>
                </li>
                <li className="ps-hero-trust-chip">
                  <span
                    className="ps-hero-trust-dot ps-hero-trust-dot--yellow"
                    aria-hidden="true"
                  />
                  <span>5-10 Menit per Sesi</span>
                </li>
                <li className="ps-hero-trust-chip">
                  <span className="ps-hero-trust-dot ps-hero-trust-dot--sky" aria-hidden="true" />
                  <span>Siap 20 JP</span>
                </li>
              </ul>
            </div>

            <div className="ps-hero-visual">
              <div className="ps-hero-pod">
                <Image
                  src="/karakter/pandu-sambut.webp"
                  alt="Pandu, pemandu belajar statistik sektoral BPS Kabupaten Solok Selatan"
                  width={340}
                  height={425}
                  priority
                  unoptimized
                  className="ps-hero-pod-img"
                />
              </div>

              <div className="ps-hero-float-row" aria-label="Contoh hasil kerja praktis">
                <div className="ps-hero-float-card">
                  <span
                    className="ps-hero-float-badge ps-hero-float-badge--lime"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <span>Tabel Rapi Tanpa Merge Cells</span>
                </div>
                <div className="ps-hero-float-card">
                  <span
                    className="ps-hero-float-badge ps-hero-float-badge--yellow"
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <span>Privasi NIK Terjaga</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: 4-Step Learning Flow */}
        <section id="cara-kerja" className="ps-landing-container" aria-labelledby="cara-kerja-title">
          <div className="ps-stage ps-steps-stage">
            <div className="ps-steps-left">
              <span className="ps-pill ps-pill--sky">CARA KERJA</span>
              <h2 id="cara-kerja-title" className="ps-section-h2">
                CARA KERJA DALAM EMPAT LANGKAH
              </h2>
              <p className="ps-section-intro">
                Dirancang khusus untuk staf OPD dengan rangkap tugas. Tidak perlu menghafal teori
                panjang.
              </p>
              <Link className="ps-btn" href={primaryCtaHref}>
                <span>{primaryCtaLabel}</span>
                <span className="ps-btn-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
            </div>

            <div className="ps-steps-grid">
              {LEARNING_STEPS.map((step) => (
                <article key={step.pill} className="ps-step-card">
                  <div className="ps-step-card-head">
                    <span className={`ps-pill ${step.pillTone}`}>{step.pill}</span>
                    {step.isDarkMeta ? (
                      <span className="ps-pill ps-pill--dark">{step.meta}</span>
                    ) : (
                      <span className="ps-step-card-meta">{step.meta}</span>
                    )}
                  </div>
                  <h3 className="ps-step-card-title">{step.title}</h3>
                  <p className="ps-step-card-desc">{step.desc}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* Section 3: Who Is This For (Pandu, Susi, Jojo/Tani) */}
        <section
          id="untuk-siapa"
          className="ps-landing-container"
          aria-labelledby="untuk-siapa-title"
        >
          <div className="ps-section-head ps-section-head--center">
            <span className="ps-pill ps-pill--yellow">UNTUK SIAPA</span>
            <h2 id="untuk-siapa-title" className="ps-section-h2">
              UNTUK SIAPA PINTAR-STAT?
            </h2>
            <p className="ps-section-intro">
              Setiap peran di ekosistem Satu Data Daerah mendapatkan panduan yang langsung sesuai
              pekerjaan hariannya.
            </p>
          </div>

          <div className="ps-target-grid">
            {AUDIENCE_CARDS.map((card) => (
              <article key={card.id} className={`ps-target-card ${card.tone}`}>
                <h3 className="ps-target-head">{card.heading}</h3>

                <div className="ps-target-art">
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    width={240}
                    height={300}
                    unoptimized
                    className="ps-target-img"
                  />
                </div>

                <div className="ps-target-inner">
                  <div>
                    <p className="ps-target-prompt">{card.prompt}</p>
                    <p className="ps-target-benefit">{card.benefit}</p>
                  </div>

                  <Link className="ps-target-link" href={card.ctaHref}>
                    <span>{card.ctaLabel}</span>
                    <span aria-hidden="true">↗</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Section 4: Interactive Learning & Desk Tools Showcase */}
        <section
          className="ps-landing-container"
          aria-labelledby="alat-kerja-showcase-title"
        >
          <div className="ps-callout">
            <div className="ps-callout-body">
              <span className="ps-pill ps-pill--orange">ALAT KERJA &amp; PRAKTIK NYATA</span>
              <h2 id="alat-kerja-showcase-title" className="ps-callout-h2">
                ALAT KERJA SIAP PAKAI DAN OFFLINE
              </h2>
              <p className="ps-callout-text">
                Berlatih langsung memeriksa kesalahan umum berkas Excel OPD, menyusun standar data,
                dan menyaring kebocoran NIK sebelum publikasi.
              </p>

              <ul className="ps-callout-features">
                {DESK_TOOL_HIGHLIGHTS.map((item) => (
                  <li key={item.num} className="ps-callout-feature">
                    <span className="ps-callout-feature-num" aria-hidden="true">
                      {item.num}
                    </span>
                    <span>
                      <strong className="ps-callout-feature-title">{item.title}</strong>
                      <span className="ps-callout-feature-desc">{item.desc}</span>
                    </span>
                  </li>
                ))}
              </ul>

              <div className="ps-hero-cta-row">
                <Link className="ps-btn" href="/alat-bantu">
                  <span>Buka Alat Kerja</span>
                  <span className="ps-btn-arrow" aria-hidden="true">
                    ↗
                  </span>
                </Link>
                <Link className="ps-btn ps-btn--secondary" href="/mulai">
                  Mulai Cek Awal
                </Link>
              </div>
            </div>

            <div className="ps-callout-art">
              <div className="ps-callout-pills">
                <span className="ps-pill ps-pill--dark">Ekspor CSV &amp; PDF</span>
                <span className="ps-pill">Penjaga Privasi NIK</span>
                <span className="ps-pill ps-pill--lime">Ringan &lt;= 5 MB</span>
              </div>

              <Image
                src="/karakter/susi-buku.webp"
                alt="Susi membawa buku statistik untuk pendampingan alat kerja OPD"
                width={320}
                height={400}
                unoptimized
                className="ps-callout-img"
              />
            </div>
          </div>
        </section>

        {/* Section 5: Interactive Filterable FAQ */}
        <section
          id="tanya-jawab"
          className="ps-landing-container"
          aria-labelledby="tanya-jawab-title"
        >
          <div className="ps-section-head ps-section-head--center">
            <span className="ps-pill ps-pill--magenta">TANYA JAWAB</span>
            <h2 id="tanya-jawab-title" className="ps-section-h2">
              PERTANYAAN UMUM
            </h2>
            <p className="ps-section-intro">
              Jawaban ringkas untuk pertanyaan yang paling sering diajukan staf OPD dan pimpinan
              unit.
            </p>
          </div>

          <div className="ps-faq-wrap">
            <div className="ps-faq-filter-row">
              <div className="ps-seg-tabs" role="tablist" aria-label="Filter pertanyaan umum">
                {FAQ_FILTERS.map((tab) => {
                  const selected = faqFilter === tab.key;
                  return (
                    <button
                      key={tab.key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      className={`ps-seg-tab${selected ? " is-active" : ""}`}
                      onClick={() => {
                        setFaqFilter(tab.key);
                        const nextList =
                          tab.key === "semua"
                            ? FAQ_ITEMS
                            : FAQ_ITEMS.filter((item) => item.category === tab.key);
                        if (nextList.length > 0 && !nextList.some((i) => i.id === openFaqId)) {
                          setOpenFaqId(nextList[0].id);
                        }
                      }}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="ps-faq-list">
              {visibleFaqs.map((item) => {
                const isOpen = openFaqId === item.id;
                const answerId = `faq-answer-${item.id}`;
                return (
                  <div key={item.id} className={`ps-faq-item${isOpen ? " is-open" : ""}`}>
                    <button
                      type="button"
                      className="ps-faq-trigger"
                      aria-expanded={isOpen}
                      aria-controls={answerId}
                      onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                    >
                      <span>{item.question}</span>
                      <span className="ps-faq-chevron" aria-hidden="true">
                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                          <path
                            d="m6 9 6 6 6-6"
                            stroke="currentColor"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      </span>
                    </button>
                    {isOpen ? (
                      <div id={answerId} className="ps-faq-answer">
                        <p>{item.answer}</p>
                      </div>
                    ) : null}
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Section 6: Final Callout Banner */}
        <section className="ps-landing-container" aria-labelledby="final-cta-title">
          <div className="ps-final-cta">
            <div className="ps-final-cta-copy">
              <h2 id="final-cta-title" className="ps-final-cta-title">
                SIAP MERAPIKAN DATA OPD ANDA?
              </h2>
              <p className="ps-final-cta-desc">
                Mulai dari cek awal 3 menit untuk menyesuaikan peran Anda, atau langsung masuk ke
                Beranda dan Alat Kerja siap pakai.
              </p>
            </div>

            <div className="ps-final-cta-actions">
              <Link className="ps-btn" href="/mulai">
                <span>Mulai Cek Awal (3 Menit)</span>
                <span className="ps-btn-arrow" aria-hidden="true">
                  ↗
                </span>
              </Link>
              <Link className="ps-btn ps-btn--secondary" href="/beranda">
                Masuk ke Beranda
              </Link>
            </div>
          </div>
        </section>
      </main>

      <LandingFooter />
    </div>
  );
}
