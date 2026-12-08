"use client";

import { useState } from "react";
import {
  getJobAidDisplay,
  PLAIN_UI_COPY,
} from "@/domain/curriculum/display-copy";
import {
  exportJa01MutasiMarkdown,
  exportJa02SdsCsv,
  exportJa03MetadataMarkdown,
  JA05_QUALITY_GATES,
  JOB_AIDS,
  type Ja01MutasiInput,
  type Ja02SdsInput,
  type Ja03MetadataInput,
  type JobAidId,
} from "@/domain/job-aids/job-aids";
import { scanCitizenMicrodata } from "@/domain/job-aids/privacy-guard";

export interface JobAidBuildersProps {
  selectedJa: JobAidId;
  onSelectJa: (jaId: JobAidId) => void;
  ja01Draft: Ja01MutasiInput;
  onChangeJa01: (next: Ja01MutasiInput) => void;
  ja02Draft: Ja02SdsInput;
  onChangeJa02: (next: Ja02SdsInput) => void;
  ja03Draft: Ja03MetadataInput;
  onChangeJa03: (next: Ja03MetadataInput) => void;
  checkedIds: Readonly<Record<string, boolean>>;
  onToggleCheck: (itemId: string) => void;
  onJumpToMatrix: () => void;
}

const STANDAR_METADATA_GROUP: readonly JobAidId[] = ["JA-02", "JA-03"];
const CHECKLIST_GROUP: readonly JobAidId[] = ["JA-04", "JA-05", "JA-06", "JA-08"];

function downloadTextFile(filename: string, content: string, mimeType: string): void {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function JobAidBuilders({
  selectedJa,
  onSelectJa,
  ja01Draft,
  onChangeJa01,
  ja02Draft,
  onChangeJa02,
  ja03Draft,
  onChangeJa03,
  checkedIds,
  onToggleCheck,
  onJumpToMatrix,
}: JobAidBuildersProps) {
  const [sopDraft, setSopDraft] = useState({
    version: "v1.1",
    date: "2026-12-10",
    indicator: "Cakupan Imunisasi Dasar Lengkap",
    delta: "82.4% menjadi 84.1%",
    reason: "Susulan laporan 2 Puskesmas sesuai catatan kelengkapan unit",
  });
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const activeTemplate =
    JOB_AIDS.find((item) => item.jaId === selectedJa) ?? JOB_AIDS[0]!;
  const activeCopy = getJobAidDisplay(activeTemplate.jaId);

  const draftScan = scanCitizenMicrodata(
    selectedJa === "JA-01"
      ? ja01Draft
      : selectedJa === "JA-02"
        ? ja02Draft
        : selectedJa === "JA-03"
          ? ja03Draft
          : {},
  );

  function handleExportJa01() {
    if (!draftScan.clean) {
      setExportNotice(
        "Ekspor ditahan oleh Penjaga Privasi Data: hapus NIK atau nomor ponsel terlebih dahulu.",
      );
      return;
    }
    const md = exportJa01MutasiMarkdown(ja01Draft);
    downloadTextFile("kartu-serah-terima-mutasi.md", md, "text/markdown;charset=utf-8");
    setExportNotice("Berkas kartu-serah-terima-mutasi.md berhasil diunduh.");
  }

  function handleExportJa02() {
    if (!draftScan.clean) {
      setExportNotice(
        "Ekspor ditahan oleh Penjaga Privasi Data: hapus NIK atau nomor ponsel terlebih dahulu.",
      );
      return;
    }
    const csv = exportJa02SdsCsv(ja02Draft);
    downloadTextFile("formulir-standar-data.csv", csv, "text/csv;charset=utf-8");
    setExportNotice("Berkas formulir-standar-data.csv berhasil diunduh.");
  }

  function handleExportJa03() {
    if (!draftScan.clean) {
      setExportNotice(
        "Ekspor ditahan oleh Penjaga Privasi Data: hapus NIK atau nomor ponsel terlebih dahulu.",
      );
      return;
    }
    const md = exportJa03MetadataMarkdown(ja03Draft);
    downloadTextFile("lembar-kerja-metadata.md", md, "text/markdown;charset=utf-8");
    setExportNotice("Berkas lembar-kerja-metadata.md berhasil diunduh.");
  }

  const showStandarMetadataSwitch = STANDAR_METADATA_GROUP.includes(selectedJa);
  const showChecklistSwitch = CHECKLIST_GROUP.includes(selectedJa);

  return (
    <div className="ps-stage ja-panel">
      <div className="ja-section-head">
        <div>
          <span className={`ps-pill ps-pill--${activeCopy.accent}`}>
            {activeCopy.pillLabel}
          </span>
          <h2 className="ja-section-title" style={{ marginTop: "8px" }}>
            {activeCopy.title}
          </h2>
          <p className="ja-subtitle">{activeCopy.summary}</p>
        </div>

        <button
          type="button"
          className="ps-btn ps-btn--secondary ps-btn--sm ja-no-print"
          onClick={() => window.print()}
        >
          Cetak / Simpan PDF
        </button>
      </div>

      {showStandarMetadataSwitch ? (
        <div
          className="ps-seg-tabs ja-no-print"
          role="tablist"
          aria-label="Pilih formulir Standar Data atau Metadata"
        >
          {STANDAR_METADATA_GROUP.map((jaId) => {
            const copy = getJobAidDisplay(jaId);
            return (
              <button
                key={jaId}
                type="button"
                role="tab"
                aria-selected={selectedJa === jaId}
                className="ps-seg-tab"
                onClick={() => {
                  setExportNotice(null);
                  onSelectJa(jaId);
                }}
              >
                {copy.title}
              </button>
            );
          })}
        </div>
      ) : null}

      {showChecklistSwitch ? (
        <div
          className="ja-domain-chips ja-no-print"
          role="tablist"
          aria-label="Pilih daftar cek meja kerja"
        >
          {CHECKLIST_GROUP.map((jaId) => {
            const copy = getJobAidDisplay(jaId);
            return (
              <button
                key={jaId}
                type="button"
                role="tab"
                aria-selected={selectedJa === jaId}
                className="ja-chip-btn"
                onClick={() => {
                  setExportNotice(null);
                  onSelectJa(jaId);
                }}
              >
                {copy.shortTitle}
              </button>
            );
          })}
        </div>
      ) : null}

      {!draftScan.clean ? (
        <div className="ja-guard-status is-blocked" role="alert">
          <strong>Peringatan Penjaga Privasi Data Warga:</strong>
          {draftScan.violations.map((v, idx) => (
            <span key={`${v.code}-${idx}`}>{v.message}</span>
          ))}
        </div>
      ) : null}

      {exportNotice ? (
        <div className="ja-guard-status is-clean" role="status">
          <span>{exportNotice}</span>
        </div>
      ) : null}

      {selectedJa === "JA-01" ? (
        <section className="ja-card" aria-label="Formulir Kartu Serah Terima Tugas">
          <div className="ja-section-head">
            <h3 className="ja-sub-heading">
              Isian Kartu Serah Terima (10 Menit)
            </h3>
            <button
              type="button"
              className="ps-btn ps-btn--sm ja-no-print"
              disabled={!draftScan.clean}
              onClick={handleExportJa01}
            >
              Unduh Markdown (.md)
            </button>
          </div>
          <div className="ja-form-grid">
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja01-dataset">
                Nama Dataset atau Indikator
              </label>
              <input
                id="ja01-dataset"
                className="ja-input"
                value={ja01Draft.datasetTitle}
                onChange={(e) =>
                  onChangeJa01({ ...ja01Draft, datasetTitle: e.target.value })
                }
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja01-opd">
                OPD Produsen Data
              </label>
              <input
                id="ja01-opd"
                className="ja-input"
                value={ja01Draft.opdName}
                onChange={(e) =>
                  onChangeJa01({ ...ja01Draft, opdName: e.target.value })
                }
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja01-walidata">
                Pemeriksa Data OPD (Sekretariat / Subbag Program)
              </label>
              <input
                id="ja01-walidata"
                className="ja-input"
                value={ja01Draft.walidataPendukung}
                onChange={(e) =>
                  onChangeJa01({ ...ja01Draft, walidataPendukung: e.target.value })
                }
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja01-pic">
                Kontak Resmi Dinas (Gunakan Jabatan/Ekstensi, bukan No HP Pribadi)
              </label>
              <input
                id="ja01-pic"
                className="ja-input"
                value={ja01Draft.contactPerson}
                onChange={(e) =>
                  onChangeJa01({ ...ja01Draft, contactPerson: e.target.value })
                }
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja01-method">
                Cara Pengumpulan Data
              </label>
              <select
                id="ja01-method"
                className="ja-select"
                value={ja01Draft.collectionMethod}
                onChange={(e) =>
                  onChangeJa01({ ...ja01Draft, collectionMethod: e.target.value })
                }
              >
                <option value="Kompromin (Kompilasi Produk Administrasi)">
                  Kompilasi Data Administrasi Rutin (Kompromin)
                </option>
                <option value="Survei (Wajib ROMANTIK PP 51/1999 Ps. 26)">
                  Survei Sampel Responden (Wajib Rekomendasi ROMANTIK)
                </option>
                <option value="Cara Lain (API / Big Data)">
                  Cara Lain (API / Big Data)
                </option>
              </select>
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja01-romantic">
                Status Rekomendasi ROMANTIK &amp; Rujukan BPS
              </label>
              <input
                id="ja01-romantic"
                className="ja-input"
                value={ja01Draft.romanticStatus}
                onChange={(e) =>
                  onChangeJa01({ ...ja01Draft, romanticStatus: e.target.value })
                }
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja01-folder">
                Tautan Folder Bersama Dinas (Berisi Draf Metadata &amp; Tabel)
              </label>
              <input
                id="ja01-folder"
                className="ja-input"
                value={ja01Draft.folderUrl}
                onChange={(e) =>
                  onChangeJa01({ ...ja01Draft, folderUrl: e.target.value })
                }
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja01-arc">
                Jadwal Rilis Berikutnya
              </label>
              <input
                id="ja01-arc"
                type="date"
                className="ja-input"
                value={ja01Draft.arcReleaseDate}
                onChange={(e) =>
                  onChangeJa01({ ...ja01Draft, arcReleaseDate: e.target.value })
                }
              />
            </div>
            <div className="ja-field ja-field--full">
              <label className="ja-label" htmlFor="ja01-late">
                Daftar Unit Penyedia (UPTD/Kecamatan) yang Sering Terlambat Melapor
              </label>
              <input
                id="ja01-late"
                className="ja-input"
                value={ja01Draft.lateUnits}
                onChange={(e) =>
                  onChangeJa01({ ...ja01Draft, lateUnits: e.target.value })
                }
              />
            </div>
          </div>
          <div className="ja-annual-highlight">
            <strong>Aturan Rekomendasi ROMANTIK:</strong> Kegiatan survei lapangan wajib
            mengajukan rekomendasi ROMANTIK ke BPS Kab. Solok Selatan sebelum turun lapangan.
            Kegiatan kompilasi data administrasi strategis juga sangat dianjurkan didaftarkan.
          </div>
        </section>
      ) : null}

      {selectedJa === "JA-02" ? (
        <section className="ja-card" aria-label="Formulir 5 Komponen Standar Data">
          <div className="ja-section-head">
            <h3 className="ja-sub-heading">
              5 Komponen Standar Data Statistik Siap Ekspor CSV
            </h3>
            <button
              type="button"
              className="ps-btn ps-btn--sm ja-no-print"
              disabled={!draftScan.clean}
              onClick={handleExportJa02}
            >
              Unduh CSV (.csv)
            </button>
          </div>
          <div className="ja-form-grid">
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja02-ind">
                Nama Indikator
              </label>
              <input
                id="ja02-ind"
                className="ja-input"
                value={ja02Draft.indicatorName}
                onChange={(e) =>
                  onChangeJa02({ ...ja02Draft, indicatorName: e.target.value })
                }
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja02-sdsn">
                Kode Rujukan Standar Data Nasional (INDAH)
              </label>
              <input
                id="ja02-sdsn"
                className="ja-input"
                value={ja02Draft.sdsnReference ?? ""}
                onChange={(e) =>
                  onChangeJa02({ ...ja02Draft, sdsnReference: e.target.value })
                }
              />
            </div>
            <div className="ja-field ja-field--full">
              <label className="ja-label" htmlFor="ja02-konsep">
                1. Konsep (Gagasan Pokok Objek)
              </label>
              <input
                id="ja02-konsep"
                className="ja-input"
                value={ja02Draft.konsep}
                onChange={(e) =>
                  onChangeJa02({ ...ja02Draft, konsep: e.target.value })
                }
              />
            </div>
            <div className="ja-field ja-field--full">
              <label className="ja-label" htmlFor="ja02-def">
                2. Definisi Tegas (Batasan Arti dan Cakupan)
              </label>
              <textarea
                id="ja02-def"
                className="ja-textarea"
                value={ja02Draft.definisi}
                onChange={(e) =>
                  onChangeJa02({ ...ja02Draft, definisi: e.target.value })
                }
              />
            </div>
            <div className="ja-field ja-field--full">
              <label className="ja-label" htmlFor="ja02-klas">
                3. Klasifikasi Baku
              </label>
              <input
                id="ja02-klas"
                className="ja-input"
                value={ja02Draft.klasifikasi}
                onChange={(e) =>
                  onChangeJa02({ ...ja02Draft, klasifikasi: e.target.value })
                }
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja02-ukuran">
                4. Ukuran (Contoh: Jumlah, Persentase, Rasio)
              </label>
              <input
                id="ja02-ukuran"
                className="ja-input"
                value={ja02Draft.ukuran}
                onChange={(e) =>
                  onChangeJa02({ ...ja02Draft, ukuran: e.target.value })
                }
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja02-satuan">
                5. Satuan (Contoh: Orang, Persen (%), Unit)
              </label>
              <input
                id="ja02-satuan"
                className="ja-input"
                value={ja02Draft.satuan}
                onChange={(e) =>
                  onChangeJa02({ ...ja02Draft, satuan: e.target.value })
                }
              />
            </div>
          </div>
        </section>
      ) : null}

      {selectedJa === "JA-03" ? (
        <section className="ja-card" aria-label="Lembar Kerja 3 Jenis Metadata">
          <div className="ja-section-head">
            <h3 className="ja-sub-heading">
              Metadata Kegiatan, Variabel, dan Indikator
            </h3>
            <button
              type="button"
              className="ps-btn ps-btn--sm ja-no-print"
              disabled={!draftScan.clean}
              onClick={handleExportJa03}
            >
              Unduh Markdown (.md)
            </button>
          </div>
          <div className="ja-form-grid">
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja03-keg">
                Metadata Kegiatan: Nama Kegiatan Statistik
              </label>
              <input
                id="ja03-keg"
                className="ja-input"
                value={ja03Draft.msKeg.namaKegiatan}
                onChange={(e) =>
                  onChangeJa03({
                    ...ja03Draft,
                    msKeg: { ...ja03Draft.msKeg, namaKegiatan: e.target.value },
                  })
                }
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja03-penyelenggara">
                Metadata Kegiatan: Penyelenggara (OPD/Bidang)
              </label>
              <input
                id="ja03-penyelenggara"
                className="ja-input"
                value={ja03Draft.msKeg.penyelenggara}
                onChange={(e) =>
                  onChangeJa03({
                    ...ja03Draft,
                    msKeg: { ...ja03Draft.msKeg, penyelenggara: e.target.value },
                  })
                }
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja03-periode">
                Metadata Kegiatan: Periode Pelaksanaan
              </label>
              <input
                id="ja03-periode"
                className="ja-input"
                value={ja03Draft.msKeg.periode}
                onChange={(e) =>
                  onChangeJa03({
                    ...ja03Draft,
                    msKeg: { ...ja03Draft.msKeg, periode: e.target.value },
                  })
                }
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja03-level">
                Metadata Kegiatan: Tingkat Wilayah Penyajian
              </label>
              <input
                id="ja03-level"
                className="ja-input"
                value={ja03Draft.msKeg.levelEstimasi}
                onChange={(e) =>
                  onChangeJa03({
                    ...ja03Draft,
                    msKeg: { ...ja03Draft.msKeg, levelEstimasi: e.target.value },
                  })
                }
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja03-var">
                Metadata Variabel: Nama Variabel Utama
              </label>
              <input
                id="ja03-var"
                className="ja-input"
                value={ja03Draft.msVar.namaVariabel}
                onChange={(e) =>
                  onChangeJa03({
                    ...ja03Draft,
                    msVar: { ...ja03Draft.msVar, namaVariabel: e.target.value },
                  })
                }
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja03-alias">
                Metadata Variabel: Nama Kolom (snake_case)
              </label>
              <input
                id="ja03-alias"
                className="ja-input"
                value={ja03Draft.msVar.alias}
                onChange={(e) =>
                  onChangeJa03({
                    ...ja03Draft,
                    msVar: { ...ja03Draft.msVar, alias: e.target.value },
                  })
                }
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja03-ind">
                Metadata Indikator: Nama Indikator
              </label>
              <input
                id="ja03-ind"
                className="ja-input"
                value={ja03Draft.msInd.namaIndikator}
                onChange={(e) =>
                  onChangeJa03({
                    ...ja03Draft,
                    msInd: { ...ja03Draft.msInd, namaIndikator: e.target.value },
                  })
                }
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja03-rumus">
                Metadata Indikator: Rumus Penghitungan
              </label>
              <input
                id="ja03-rumus"
                className="ja-input"
                value={ja03Draft.msInd.metodePenghitungan}
                onChange={(e) =>
                  onChangeJa03({
                    ...ja03Draft,
                    msInd: {
                      ...ja03Draft.msInd,
                      metodePenghitungan: e.target.value,
                    },
                  })
                }
              />
            </div>
            <div className="ja-field ja-field--full">
              <label className="ja-label" htmlFor="ja03-note">
                Catatan Serah Terima (Lokasi Skrip/Excel dan Cara Sinkronisasi)
              </label>
              <input
                id="ja03-note"
                className="ja-input"
                value={ja03Draft.turnoverContinuityNote}
                onChange={(e) =>
                  onChangeJa03({
                    ...ja03Draft,
                    turnoverContinuityNote: e.target.value,
                  })
                }
              />
            </div>
          </div>
          <pre className="ja-pre-preview">{exportJa03MetadataMarkdown(ja03Draft)}</pre>
        </section>
      ) : null}

      {selectedJa === "JA-05" ? (
        <section className="ja-card" aria-label="Panduan Kendali Mutu dan SOP Revisi Data">
          <h3 className="ja-sub-heading">
            3 Titik Kendali Mutu dan Format Catatan Revisi Data
          </h3>
          <div className="ja-table-wrap">
            <table className="ja-table">
              <thead>
                <tr>
                  <th>Tahap Periksa</th>
                  <th>Ukuran</th>
                  <th>Hijau (Lolos)</th>
                  <th>Kuning (Catatan)</th>
                  <th>Merah (Tahan &amp; Perbaiki)</th>
                  <th>Persetujuan</th>
                </tr>
              </thead>
              <tbody>
                {JA05_QUALITY_GATES.map((row) => (
                  <tr key={row.gate}>
                    <td>
                      <strong>{row.gate}</strong>
                      <div>{row.timing}</div>
                    </td>
                    <td>{row.metric}</td>
                    <td>{row.green}</td>
                    <td>{row.yellow}</td>
                    <td>{row.red}</td>
                    <td>{row.signOff}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="ja-form-grid">
            <div className="ja-field">
              <label className="ja-label" htmlFor="sop-ver">
                Nomor Versi Revisi
              </label>
              <input
                id="sop-ver"
                className="ja-input"
                value={sopDraft.version}
                onChange={(e) => setSopDraft({ ...sopDraft, version: e.target.value })}
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="sop-date">
                Tanggal Revisi
              </label>
              <input
                id="sop-date"
                type="date"
                className="ja-input"
                value={sopDraft.date}
                onChange={(e) => setSopDraft({ ...sopDraft, date: e.target.value })}
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="sop-delta">
                Perubahan Angka Lama ke Baru
              </label>
              <input
                id="sop-delta"
                className="ja-input"
                value={sopDraft.delta}
                onChange={(e) => setSopDraft({ ...sopDraft, delta: e.target.value })}
              />
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="sop-reason">
                Alasan Revisi atau Perubahan Definisi
              </label>
              <input
                id="sop-reason"
                className="ja-input"
                value={sopDraft.reason}
                onChange={(e) => setSopDraft({ ...sopDraft, reason: e.target.value })}
              />
            </div>
          </div>
          <div className="ja-annual-highlight">
            <strong>Contoh Catatan Revisi Terbuka:</strong> [{sopDraft.version}] Direvisi
            tanggal {sopDraft.date} untuk {sopDraft.indicator} ({sopDraft.delta}). Alasan:{" "}
            {sopDraft.reason}. Hindari menimpa angka terbit secara diam-diam.
          </div>
        </section>
      ) : null}

      {selectedJa === "JA-07" ? (
        <section className="ja-card">
          <div className="ja-section-head">
            <h3 className="ja-sub-heading">
              Referensi 38 Indikator EPSS &amp; Reviu Tahunan
            </h3>
            <button
              type="button"
              className="ps-btn ps-btn--sm ja-no-print"
              onClick={onJumpToMatrix}
            >
              Buka Tab Referensi 38 Indikator EPSS
            </button>
          </div>
          <p className="ja-subtitle">
            Gunakan tab Referensi 38 Indikator EPSS untuk memeriksa bobot IPS efektif, syarat bukti
            dukung, dan kewajiban reviu tahunan pada Domain 2.
          </p>
        </section>
      ) : null}

      <section className="ja-card ja-card--muted" aria-label="Daftar periksa interaktif">
        <div className="ja-section-head">
          <h3 className="ja-sub-heading">Daftar Periksa Meja Kerja</h3>
          <span className="ps-pill ps-pill--lime">
            Tercentang:{" "}
            {
              activeTemplate.checklistItems.filter((item) => checkedIds[item.id])
                .length
            }{" "}
            / {activeTemplate.checklistItems.length}
          </span>
        </div>
        <ul className="ja-checklist">
          {activeTemplate.checklistItems.map((item) => {
            const isChecked = Boolean(checkedIds[item.id]);
            return (
              <li
                key={item.id}
                className={`ja-check-item ${isChecked ? "is-checked" : ""}`}
              >
                <label htmlFor={`chk-${item.id}`} className="ja-check-label">
                  <input
                    id={`chk-${item.id}`}
                    type="checkbox"
                    className="ja-check-input"
                    checked={isChecked}
                    onChange={() => onToggleCheck(item.id)}
                  />
                  <span style={{ flex: 1 }}>
                    <span style={{ display: "block" }}>{item.label}</span>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </section>

      <details className="ps-tech-ref ja-no-print">
        <summary>{PLAIN_UI_COPY.techRefSummary}</summary>
        <div className="ja-tech-ref-body">
          <p>
            <strong>Kode Dokumen:</strong> {activeTemplate.jaId} (Versi{" "}
            {activeTemplate.contentVersion})
          </p>
          <p>
            <strong>Format Ekspor:</strong> {activeTemplate.exportFormats.join(", ")}
          </p>
          <p>
            <strong>Catatan Pembaruan:</strong> {activeTemplate.changelog.join(" ")}
          </p>
        </div>
      </details>
    </div>
  );
}
