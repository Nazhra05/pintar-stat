"use client";

import Link from "next/link";
import { ArrowRight } from "@/components/home/dv-icons";
import "./dashboard.css";

export interface ExecutiveJa08ViewProps {
  opdName?: string;
  onSwitchRole?: () => void;
}

const STRUCTURAL_DECISIONS = [
  {
    num: "01",
    tone: "tone-0",
    title: "Perkada SDI dan SK Penunjukan Peran",
    problem:
      "Mengatasi ego sektoral dan lemahnya otoritas Diskominfo Walidata saat mengembalikan tabel rusak antar-instansi sejajar.",
    evidence:
      "Perkada Satu Data Daerah, SK Forum SDI, SK Tim Penjaminan Kualitas (4.1.3), SK Walidata Pendukung, dan SK Agen Statistik OPD.",
  },
  {
    num: "02",
    tone: "tone-1",
    title: "Sub-Kegiatan Anggaran Statistik di APBD",
    problem:
      "Menghapus ketergantungan pada anggaran sekretariat sisa yang menghambat verifikasi data dan audit keamanan.",
    evidence:
      "Alokasi APBD untuk verifikasi Diskominfo/Bappeda/OPD prioritas, survei kepuasan pengguna (4.1.2), audit TI (4.1.4), dan rapat reviu minimal 1 (satu) kali dalam setahun.",
  },
  {
    num: "03",
    tone: "tone-2",
    title: "Formasi ABK JF Statistisi (PermenPANRB 12/2022)",
    problem:
      "Menutup kelangkaan tenaga ahli statistik tetap di Pemerintah Daerah dan Diskominfo.",
    evidence:
      "Dokumen Anjab dan ABK Jabatan Fungsional Statistisi bersama BPS sebagai Instansi Pembina untuk mendongkrak indikator EPSS 4.2.1.",
  },
  {
    num: "04",
    tone: "tone-3",
    title: "Protokol Wajib Serah Terima Mutasi (JA-01)",
    problem:
      "Mencegah hilangnya pengetahuan kerja saat staf pengelola data mengalami mutasi mendadak.",
    evidence:
      "Klausul SK mutasi yang mewajibkan pengisian Kartu Serah Terima JA-01 dan Metadata JA-03 serta penugasan Coaching Clinic BPS (PerLAN 6/2023).",
  },
] as const;

function buildJa08MarkdownBundle(opdLabel: string): string {
  return [
    "# JA-08: RINGKASAN EKSEKUTIF PIMPINAN DAERAH (TIER 5)",
    `Instansi: ${opdLabel}`,
    "Rujukan: Perpres 39/2019, PermenPANRB 3/2023 & 9/2023 (RB General), Permendagri 5/2024 (SIPD-RI e-Walidata), PerLAN 6/2023",
    "",
    "## 1. Mengapa IPS Mempengaruhi Reformasi Birokrasi (RB General)",
    "- Indeks Pembangunan Statistik (IPS 1.00 - 5.00) dari BPS adalah komponen evaluasi RB General bersama SAKIP, SPIP, dan SPBE.",
    "- Data sektoral OPD yang terstandar menopang keabsahan perencanaan pembangunan daerah pada SIPD-RI e-Walidata.",
    "- Rata-rata IPS Pemerintah Kabupaten masih tertahan di predikat Cukup (2.25 pada 2024, naik dari 1.66 pada 2023) akibat celah bukti kelembagaan (Domain 4: 17%) dan tata kelola produksi data (Domain 1-3: 71%).",
    "",
    "## 2. Empat Keputusan Struktural Pimpinan (Di Luar Jangkauan Pelatihan Staf)",
    "1. Terbitkan dan tegakkan Perkada SDI serta SK Penunjukan Peran (Forum SDI, Tim QA 4.1.3, Walidata Pendukung, Agen Statistik OPD).",
    "2. Sediakan sub-kegiatan anggaran statistik sektoral di APBD (verifikasi, SKM layanan 4.1.2, audit keamanan TI 4.1.4, reviu tahunan minimal 1 (satu) kali dalam setahun).",
    "3. Susun Anjab dan ABK JF Statistisi (PermenPANRB 12/2022) bersama BPS selaku Instansi Pembina (EPSS 4.2.1).",
    "4. Tetapkan klausul wajib serah terima JA-01 dan Metadata JA-03 sebelum mutasi staf data berlaku, dipadukan Coaching Clinic BPS (PerLAN 6/2023).",
    "",
    "## 3. Pemberitahuan Akuntabilitas Struktural (DEC-008)",
    "Kesiapan modul dan bukti dukung teknis di platform ini mengukur peningkatan kapabilitas staf serta kerapian dokumen kerja OPD (Kirkpatrick Level 2-3). Kenaikan skor Indeks Pembangunan Statistik (IPS) Daerah secara menyeluruh (Level 4) tetap mensyaratkan keputusan struktural di luar jangkauan diklat: penegakan Perkada SDI / SK Tim, perlindungan anggaran APBD, pemenuhan formasi JF Statistisi, kendali serah terima saat mutasi (JA-01), dan keselarasan sistem pusat (INDAH <-> SIPD-RI e-Walidata).",
    "",
    "---",
    "## 4. Draf Ringkas Kerangka Dokumen Struktural (Siap Diadaptasi Bagian Hukum / Sekretariat)",
    "",
    "### A. Draf Pokok Perkada SDI / SK Tim Penyelenggara Data Daerah",
    "- Menimbang: Pasal 18-24 Perpres 39/2019 dan Permendagri 5/2024.",
    "- Menetapkan Diskominfo sebagai Walidata Daerah berwenang memeriksa dan mengembalikan data yang belum memenuhi Standar Data, Metadata, Interoperabilitas, dan Kode Referensi.",
    "- Menetapkan Bappeda sebagai koordinator Forum SDI / Sekretariat SDI serta TPI EPSS.",
    "- Menetapkan Sekretaris OPD / Subbag Program & Data sebagai Walidata Pendukung dan staf pengelola data bidang sebagai Produsen Data OPD.",
    "- Menetapkan Tim Penjaminan Kualitas (4.1.3) dengan mandat evaluasi minimal 1 (satu) kali dalam setahun.",
    "",
    "### B. Draf Klausul Serah Terima Mutasi Data OPD (Lampiran SK / Nota Dinas)",
    "- Setiap pejabat atau pelaksana yang membidangi pengelolaan data statistik sektoral yang mengalami rotasi atau mutasi wajib menyelesaikan Kartu Serah Terima JA-01 (10 menit), memperbarui MS-Keg/Var/Ind (JA-03), dan menyerahkan folder eviden aktif kepada pengganti dan Walidata Pendukung sebelum melaksanakan tugas di unit baru.",
    "",
    "### C. Draf Ringkas Usulan ABK Jabatan Fungsional Statistisi",
    "- Unit Kerja Pengusul: Diskominfo / Bappeda / OPD Penghasil Data Prioritas.",
    "- Dasar Hukum: PermenPANRB Nomor 12 Tahun 2022 tentang Jabatan Fungsional Statistisi.",
    "- Kebutuhan Beban Kerja: Pengelolaan Daftar Data, Standar Data & Metadata (INDAH), pemeriksaan Quality Gate 1-3, pengendalian kerahasiaan (6.4), serta evaluasi tahunan EPSS.",
  ].join("\n");
}

export function ExecutiveJa08View({
  opdName = "Pemerintah Kabupaten Solok Selatan",
  onSwitchRole,
}: ExecutiveJa08ViewProps) {
  function handlePrint() {
    window.print();
  }

  function handleDownloadBundle() {
    const content = buildJa08MarkdownBundle(opdName);
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "JA-08-ringkasan-eksekutif-dan-draf-perkada-abk.md";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="ps-exec-shell">
      <section
        className="stage-panel stage-panel--exec"
        aria-label="Ringkasan Eksekutif Pimpinan Daerah JA-08"
      >
        <div className="exec-header">
          <div className="hero-meta-row">
            <span className="hero-inst-tag">BPS Kabupaten Solok Selatan</span>
            <span className="hero-kelas-badge">Tier 5 Eksekutif JA-08</span>
          </div>

          <h1 className="hero-title exec-title">
            Keputusan Struktural Pimpinan Daerah
          </h1>

          <p className="exec-lead">
            Nilai <strong>Indeks Pembangunan Statistik (IPS 1.00 sampai 5.00)</strong> merupakan
            komponen penilaian <strong>Reformasi Birokrasi General (PermenPANRB 3/2023 dan 9/2023)</strong>{" "}
            sekaligus menopang keabsahan perencanaan daerah di{" "}
            <strong>SIPD-RI e-Walidata (Permendagri 5/2024)</strong>. Pelatihan staf
            hanya menutup kecakapan teknis; lonjakan skor daerah dari level rata-rata
            nasional Cukup (2.25 pada 2024) membutuhkan empat keputusan struktural pimpinan.
          </p>

          <div className="hero-actions no-print">
            <button
              type="button"
              className="hero-btn hero-btn--primary"
              onClick={handlePrint}
            >
              <span>Cetak atau Simpan PDF (JA-08)</span>
              <ArrowRight size={15} />
            </button>
            <button
              type="button"
              className="hero-btn hero-btn--secondary"
              onClick={handleDownloadBundle}
            >
              <span>Unduh Draf Perkada, SK, dan ABK (.md)</span>
            </button>
            {onSwitchRole ? (
              <button
                type="button"
                className="hero-btn hero-btn--secondary"
                onClick={onSwitchRole}
              >
                <span>Ubah Peran</span>
              </button>
            ) : (
              <Link className="hero-btn hero-btn--secondary" href="/mulai">
                <span>Ubah Peran</span>
              </Link>
            )}
          </div>
        </div>

        <div className="exec-grid" aria-label="Empat keputusan struktural non-pelatihan">
          {STRUCTURAL_DECISIONS.map((item) => (
            <article key={item.num} className={`exec-card ${item.tone}`}>
              <div className="exec-card-head">
                <span className={`exec-num-pill ${item.tone}`}>{item.num}</span>
                <h2 className="exec-card-title">{item.title}</h2>
              </div>
              <p className="exec-card-body">{item.problem}</p>
              <p className="exec-card-evidence">
                <strong>Bukti dukung EPSS:</strong> {item.evidence}
              </p>
            </article>
          ))}
        </div>

        <aside
          className="dec008-banner"
          aria-label="Pemberitahuan Akuntabilitas Struktural DEC-008"
        >
          <span className="dec008-kicker">Batas Akuntabilitas Struktural (DEC-008)</span>
          <p className="dec008-text">
            &ldquo;Kesiapan modul dan bukti dukung teknis di platform ini mengukur
            peningkatan kapabilitas staf serta kerapian dokumen kerja OPD (Kirkpatrick
            Level 2-3). Kenaikan skor <strong>Indeks Pembangunan Statistik (IPS)</strong>{" "}
            Daerah secara menyeluruh (Level 4) tetap mensyaratkan keputusan struktural di
            luar jangkauan diklat: penegakan Perkada SDI / SK Tim, perlindungan anggaran
            APBD, pemenuhan formasi JF Statistisi, kendali serah terima saat mutasi
            (JA-01), dan keselarasan sistem pusat (INDAH &lt;-&gt; SIPD-RI e-Walidata).&rdquo;
          </p>
        </aside>
      </section>
    </div>
  );
}
