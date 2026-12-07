"use client";

import Link from "next/link";
import { PLAIN_UI_COPY } from "@/domain/curriculum/display-copy";
import "./dashboard.css";

export interface ExecutiveJa08ViewProps {
  opdName?: string;
  onSwitchRole?: () => void;
}

const LEADERSHIP_DECISIONS = [
  {
    num: "01",
    pillTone: "ps-pill--lime",
    pillLabel: "01 PERKADA & SK TIM DATA",
    title: "Perkada & SK Tim Data",
    problem:
      "Mengatasi ego sektoral dan memperkuat kewenangan Diskominfo sebagai Walidata saat mengembalikan tabel OPD yang belum sesuai standar.",
    evidence:
      "Perkada Satu Data Daerah, SK Forum Satu Data, SK Tim Penjaminan Kualitas, SK Walidata Pendukung, dan SK pengelola data tiap OPD.",
    techRef: "Rujukan: Perpres 39/2019 Pasal 18-24, indikator EPSS 4.1.3.",
  },
  {
    num: "02",
    pillTone: "ps-pill--yellow",
    pillLabel: "02 ANGGARAN STATISTIK APBD",
    title: "Anggaran Statistik APBD",
    problem:
      "Menghapus ketergantungan pada sisa anggaran sekretariat yang menghambat pemeriksaan data, survei layanan, dan audit keamanan.",
    evidence:
      "Sub-kegiatan APBD untuk verifikasi Diskominfo, Bappeda, dan OPD prioritas, survei kepuasan pengguna, audit keamanan TI, serta reviu tahunan minimal 1 kali setahun.",
    techRef: "Rujukan: Indikator EPSS 4.1.2, 4.1.4, dan evaluasi tahunan Domain 2.",
  },
  {
    num: "03",
    pillTone: "ps-pill--sky",
    pillLabel: "03 USULAN FORMASI JF STATISTISI",
    title: "Usulan Formasi JF Statistisi",
    problem:
      "Menutup kelangkaan tenaga ahli statistik tetap di Pemerintah Daerah dan Diskominfo agar pembinaan data berjalan berkesinambungan.",
    evidence:
      "Dokumen analisis jabatan dan analisis beban kerja (Anjab dan ABK) Jabatan Fungsional Statistisi yang disusun bersama BPS selaku Instansi Pembina.",
    techRef: "Rujukan: PermenPANRB 12/2022 dan indikator EPSS 4.2.1.",
  },
  {
    num: "04",
    pillTone: "ps-pill--magenta",
    pillLabel: "04 ATURAN SERAH TERIMA MUTASI",
    title: "Aturan Serah Terima Mutasi",
    problem:
      "Mencegah hilangnya catatan definisi, rumus tabel, dan akses folder kerja setiap kali staf pengelola data mengalami rotasi atau mutasi.",
    evidence:
      "Klausul wajib serah terima di nota dinas atau SK mutasi agar petugas mengisi Kartu Serah Terima 10 Menit, memperbarui metadata, dan mengikuti Klinik Data BPS.",
    techRef: "Rujukan: Pengembangan kompetensi 20 JP PerLAN 6/2023.",
  },
] as const;

function buildExecutiveMarkdownBundle(opdLabel: string): string {
  return [
    "# RINGKASAN KEBIJAKAN STRATEGIS PIMPINAN DAERAH",
    `Instansi: ${opdLabel}`,
    "Rujukan: Perpres 39/2019, PermenPANRB 3/2023 & 9/2023 (Reformasi Birokrasi General), Permendagri 5/2024 (SIPD-RI e-Walidata), PerLAN 6/2023",
    "",
    "## 1. Mengapa IPS Berpengaruh pada Reformasi Birokrasi Daerah",
    "- Indeks Pembangunan Statistik (IPS 1.00 sampai 5.00) dari BPS merupakan komponen penilaian Reformasi Birokrasi General bersama SAKIP, SPIP, dan SPBE.",
    "- Data sektoral OPD yang rapi dan terstandar menopang keabsahan perencanaan pembangunan daerah di SIPD-RI e-Walidata.",
    "- Rata-rata IPS Pemerintah Kabupaten masih tertahan di predikat Cukup (2.25 pada 2024, naik dari 1.66 pada 2023) karena celah bukti kelembagaan dan tata kelola produksi data.",
    "",
    "## 2. Empat Keputusan Strategis Pimpinan Daerah",
    "1. Terbitkan dan tegakkan Perkada Satu Data Daerah serta SK Tim Data (Forum Satu Data, Tim Penjaminan Kualitas, Walidata Pendukung, dan pengelola data OPD).",
    "2. Sediakan sub-kegiatan anggaran statistik sektoral di APBD untuk verifikasi data, survei kepuasan layanan, audit keamanan TI, dan rapat reviu minimal 1 kali setahun.",
    "3. Susun usulan Anjab dan ABK Jabatan Fungsional Statistisi (PermenPANRB 12/2022) bersama BPS selaku Instansi Pembina.",
    "4. Tetapkan klausul wajib serah terima sebelum mutasi staf data berlaku (Kartu Serah Terima 10 Menit, pembaruan metadata, dan penugasan Klinik Data BPS).",
    "",
    `## 3. ${PLAIN_UI_COPY.structuralNoticeShortTitle}`,
    PLAIN_UI_COPY.structuralNoticeBody,
    "",
    "---",
    "## 4. Draf Ringkas Kerangka Dokumen Struktural (Siap Diadaptasi Bagian Hukum / Sekretariat)",
    "",
    "### A. Draf Pokok Perkada Satu Data Daerah / SK Tim Penyelenggara Data",
    "- Menimbang: Pasal 18-24 Perpres 39/2019 dan Permendagri 5/2024.",
    "- Menetapkan Diskominfo sebagai Walidata Daerah berwenang memeriksa dan mengembalikan data yang belum memenuhi Standar Data, Metadata, Interoperabilitas, dan Kode Referensi.",
    "- Menetapkan Bappeda sebagai koordinator Forum Satu Data serta Tim Penilai Internal EPSS.",
    "- Menetapkan Sekretaris OPD / Subbag Program & Data sebagai Walidata Pendukung dan staf pengelola data bidang sebagai Produsen Data OPD.",
    "- Menetapkan Tim Penjaminan Kualitas dengan mandat evaluasi minimal 1 (satu) kali dalam setahun.",
    "",
    "### B. Draf Klausul Serah Terima Mutasi Data OPD (Lampiran SK / Nota Dinas)",
    "- Setiap pejabat atau pelaksana yang membidangi pengelolaan data statistik sektoral yang mengalami rotasi atau mutasi wajib menyelesaikan Kartu Serah Terima 10 Menit, memperbarui 3 jenis metadata, dan menyerahkan folder bukti aktif kepada pengganti dan Walidata Pendukung sebelum bertugas di unit baru.",
    "",
    "### C. Draf Ringkas Usulan ABK Jabatan Fungsional Statistisi",
    "- Unit Kerja Pengusul: Diskominfo / Bappeda / OPD Penghasil Data Prioritas.",
    "- Dasar Hukum: PermenPANRB Nomor 12 Tahun 2022 tentang Jabatan Fungsional Statistisi.",
    "- Kebutuhan Beban Kerja: Pengelolaan Daftar Data, Standar Data & Metadata (INDAH), pemeriksaan kualitas tabel, pengendalian kerahasiaan data warga, serta evaluasi tahunan EPSS.",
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
    const content = buildExecutiveMarkdownBundle(opdName);
    const blob = new Blob([content], { type: "text/markdown;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement("a");
    anchor.href = url;
    anchor.download = "ringkasan-kebijakan-pimpinan-dan-draf-perkada-abk.md";
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  }

  return (
    <div className="ps-exec-shell">
      <section
        className="ps-stage exec-stage"
        aria-label="Ringkasan Kebijakan Strategis Pimpinan Daerah"
      >
        <div className="exec-header">
          <div className="beranda-meta-row">
            <span className="ps-pill ps-pill--sky">PIMPINAN DAERAH</span>
            <span className="beranda-opd-pill">{opdName}</span>
          </div>

          <h1 className="exec-h1">KEPUTUSAN STRATEGIS PIMPINAN DAERAH</h1>

          <p className="exec-lead">
            Nilai <strong>Indeks Pembangunan Statistik (IPS 1.00 sampai 5.00)</strong> merupakan
            komponen penilaian{" "}
            <strong>Reformasi Birokrasi General (PermenPANRB 3/2023 dan 9/2023)</strong>{" "}
            sekaligus menopang keabsahan perencanaan daerah pada{" "}
            <strong>SIPD-RI e-Walidata (Permendagri 5/2024)</strong>. Pelatihan staf memperkuat
            kecakapan teknis harian, sementara kenaikan skor daerah secara menyeluruh memerlukan
            empat keputusan strategis pimpinan berikut.
          </p>

          <div className="beranda-hero-actions no-print">
            <button type="button" className="ps-btn" onClick={handlePrint}>
              <span>Cetak / Simpan PDF</span>
              <span className="ps-btn-arrow" aria-hidden="true">
                ↗
              </span>
            </button>

            <button
              type="button"
              className="ps-btn ps-btn--secondary"
              onClick={handleDownloadBundle}
            >
              Unduh Draf Perkada &amp; SK (.md)
            </button>

            {onSwitchRole ? (
              <button
                type="button"
                className="ps-btn ps-btn--secondary"
                onClick={onSwitchRole}
              >
                Ubah Peran
              </button>
            ) : (
              <Link className="ps-btn ps-btn--secondary" href="/mulai">
                Ubah Peran
              </Link>
            )}
          </div>
        </div>

        <div className="exec-grid" aria-label="Empat keputusan strategis pimpinan daerah">
          {LEADERSHIP_DECISIONS.map((item) => (
            <article key={item.num} className="ps-step-card exec-decision-card">
              <span className={`ps-pill ${item.pillTone}`}>{item.pillLabel}</span>
              <h2 className="exec-card-title">{item.title}</h2>
              <p className="exec-card-body">{item.problem}</p>
              <p className="exec-card-evidence">
                <strong>Bukti dukung yang disiapkan:</strong> {item.evidence}
              </p>
              <details className="ps-tech-ref exec-card-ref">
                <summary>{PLAIN_UI_COPY.techRefSummary}</summary>
                <p>{item.techRef}</p>
              </details>
            </article>
          ))}
        </div>

        {/* Permanent non-dismissible structural accountability notice */}
        <aside
          className="ps-notice-box exec-notice"
          aria-label={PLAIN_UI_COPY.structuralNoticeShortTitle}
        >
          <h2 className="exec-notice-title">{PLAIN_UI_COPY.structuralNoticeShortTitle}</h2>
          <p className="exec-notice-text">{PLAIN_UI_COPY.structuralNoticeBody}</p>
        </aside>
      </section>
    </div>
  );
}
