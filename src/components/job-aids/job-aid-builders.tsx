"use client";

import { useState } from "react";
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
    reason: "Susulan laporan 2 Puskesmas sesuai catatan Gate 2 (4.4)",
  });
  const [exportNotice, setExportNotice] = useState<string | null>(null);

  const activeTemplate =
    JOB_AIDS.find((item) => item.jaId === selectedJa) ?? JOB_AIDS[0]!;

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
      setExportNotice("Ekspor ditahan oleh Guard Privasi JA-06: hapus NIK atau nomor ponsel terlebih dahulu.");
      return;
    }
    const md = exportJa01MutasiMarkdown(ja01Draft);
    downloadTextFile("JA-01-paspor-mutasi.md", md, "text/markdown;charset=utf-8");
    setExportNotice("Berkas JA-01-paspor-mutasi.md berhasil diunduh.");
  }

  function handleExportJa02() {
    if (!draftScan.clean) {
      setExportNotice("Ekspor ditahan oleh Guard Privasi JA-06: hapus NIK atau nomor ponsel terlebih dahulu.");
      return;
    }
    const csv = exportJa02SdsCsv(ja02Draft);
    downloadTextFile("JA-02-standar-data-sds.csv", csv, "text/csv;charset=utf-8");
    setExportNotice("Berkas JA-02-standar-data-sds.csv (RFC-4180 aman formula) berhasil diunduh.");
  }

  function handleExportJa03() {
    if (!draftScan.clean) {
      setExportNotice("Ekspor ditahan oleh Guard Privasi JA-06: hapus NIK atau nomor ponsel terlebih dahulu.");
      return;
    }
    const md = exportJa03MetadataMarkdown(ja03Draft);
    downloadTextFile("JA-03-metadata-ms.md", md, "text/markdown;charset=utf-8");
    setExportNotice("Berkas JA-03-metadata-ms.md berhasil diunduh.");
  }

  return (
    <div className="ja-panel">
      <div className="ja-section-head ja-no-print">
        <h2 className="ja-section-title">Kit Alat Bantu Operasional (JA-01 s.d. JA-08)</h2>
        <button
          type="button"
          className="ja-btn-secondary"
          onClick={() => window.print()}
        >
          Cetak / Simpan PDF Lembar Ini
        </button>
      </div>

      <div className="ja-domain-chips ja-no-print" role="tablist" aria-label="Pilih Alat Bantu">
        {JOB_AIDS.map((ja) => (
          <button
            key={ja.jaId}
            type="button"
            role="tab"
            aria-selected={selectedJa === ja.jaId}
            className="ja-chip-btn"
            onClick={() => {
              setExportNotice(null);
              onSelectJa(ja.jaId);
            }}
          >
            <span>{ja.jaId}</span>
            {ja.mutasiHandoverFlag ? <span>[Anti-Mutasi]</span> : null}
          </button>
        ))}
      </div>

      <div className="ja-changelog-banner">
        <div>
          <p className="ja-changelog-title">
            {activeTemplate.jaId}: {activeTemplate.title} (Versi {activeTemplate.contentVersion})
          </p>
          <p className="ja-changelog-text">
            Pembaruan versi: {activeTemplate.changelog.join(" ")}
          </p>
        </div>
        <div className="ja-tag-row">
          <span className="ja-tag">Sasaran: {activeTemplate.targetRoles}</span>
          <span className="ja-tag">Format: {activeTemplate.exportFormats.join(", ")}</span>
        </div>
      </div>

      {!draftScan.clean ? (
        <div className="ja-guard-status is-blocked" role="alert">
          <strong>Peringatan Guard Privasi JA-06:</strong>
          {draftScan.violations.map((v, idx) => (
            <span key={`${v.code}-${idx}`}>
              [{v.code}] {v.message}
            </span>
          ))}
        </div>
      ) : null}

      {exportNotice ? (
        <div className="ja-guard-status is-clean" role="status">
          <span>{exportNotice}</span>
        </div>
      ) : null}

      {selectedJa === "JA-01" ? (
        <section className="ja-card" aria-label="Pembuat Paspor Mutasi JA-01">
          <div className="ja-section-head">
            <h3 className="ja-section-title">
              Paspor Serah Terima 10 Menit dan Pohon Keputusan ROMANTIK
            </h3>
            <button
              type="button"
              className="ja-btn-primary ja-no-print"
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
                Walidata Pendukung OPD (Sekretariat / Subbag Program)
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
                Kontak PIC Dinas (Gunakan Ekstensi/Jabatan Resmi, bukan No HP Pribadi)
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
                Cara Pengumpulan Data (UU 16/1997)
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
                  Kompromin (Kompilasi Produk Administrasi)
                </option>
                <option value="Survei (Wajib ROMANTIK PP 51/1999 Ps. 26)">
                  Survei (Wajib ROMANTIK PP 51/1999 Ps. 26)
                </option>
                <option value="Cara Lain (API / Big Data)">
                  Cara Lain (API / Big Data)
                </option>
              </select>
            </div>
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja01-romantic">
                Status ROMANTIK dan Rujukan BPS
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
                Tautan Folder Bersama Dinas (Berisi Draf MS-Keg/Var/Ind)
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
                Jadwal Rilis Berikutnya (ARC 2.3.2)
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
                Daftar Unit Penyedia (UPTD/Kecamatan) yang Sering Terlambat (4.4)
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
            <strong>Aturan ROMANTIK:</strong> Kegiatan Survei wajib hukum mengajukan rekomendasi
            ROMANTIK ke BPS Kab. Solok Selatan sebelum turun lapangan (PP 51/1999 Ps. 26). Kegiatan
            Kompromin strategis sangat dianjurkan mendaftar untuk mengamankan nilai EPSS 5.2.1 (3.96% IPS).
          </div>
        </section>
      ) : null}

      {selectedJa === "JA-02" ? (
        <section className="ja-card" aria-label="Pembuat 5 Komponen SDS JA-02">
          <div className="ja-section-head">
            <h3 className="ja-section-title">
              Pembuat 5 Komponen Standar Data Statistik (SDS) Siap INDAH/KUC-USDS
            </h3>
            <button
              type="button"
              className="ja-btn-primary ja-no-print"
              onClick={handleExportJa02}
            >
              Unduh CSV Aman Formula (.csv)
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
                Kode Rujukan SDSN (INDAH)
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
            <div className="ja-field">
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
            <div className="ja-field">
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
        <section className="ja-card" aria-label="Pembuat Metadata JA-03">
          <div className="ja-section-head">
            <h3 className="ja-section-title">
              Lembar Kerja 3 Jenis Metadata (MS-Keg 9, MS-Var 12, MS-Ind 14 Atribut)
            </h3>
            <button
              type="button"
              className="ja-btn-primary ja-no-print"
              onClick={handleExportJa03}
            >
              Unduh Lembar Metadata (.md)
            </button>
          </div>
          <div className="ja-form-grid">
            <div className="ja-field">
              <label className="ja-label" htmlFor="ja03-keg">
                MS-Keg 1: Nama Kegiatan Statistik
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
                MS-Keg 2: Penyelenggara (OPD/Bidang)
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
                MS-Keg 4: Periode Pelaksanaan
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
                MS-Keg 8: Level Estimasi (Hindari Desa Terbuka jika Sel Kecil)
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
                MS-Var 2: Nama Variabel Utama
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
                MS-Var 3: Alias Variabel (snake_case)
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
                MS-Ind 1: Nama Indikator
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
                MS-Ind 5: Metode / Rumus Penghitungan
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
                Catatan Kontinuitas Pasca-Mutasi (Lokasi Skrip/Excel dan Sinkronisasi 6.1.1)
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
        <section className="ja-card" aria-label="Quality Gate 1-3 dan SOP Revisi Data JA-05">
          <h3 className="ja-section-title">
            3 Gerbang Kendali Mutu Kompromin (Koreksi Lampu Merah Gate 1) dan SOP Revisi Data
          </h3>
          <div className="ja-table-wrap">
            <table className="ja-table">
              <thead>
                <tr>
                  <th>Gerbang</th>
                  <th>Ukuran</th>
                  <th>Hijau (Lolos)</th>
                  <th>Kuning (Catatan)</th>
                  <th>Merah (Tahan & Perbaiki)</th>
                  <th>Sign-off</th>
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
                Versi Revisi (2.2.1)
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
                Alasan Revisi / Perubahan Konsep (2.5.1)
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
            <strong>Catatan Publikasi Wajib (SOP Revisi):</strong> [{sopDraft.version}] Direvisi
            tanggal {sopDraft.date} untuk {sopDraft.indicator} ({sopDraft.delta}). Alasan:{" "}
            {sopDraft.reason}. Dilarang menimpa angka terbit secara diam-diam.
          </div>
        </section>
      ) : null}

      {selectedJa === "JA-07" ? (
        <section className="ja-card">
          <div className="ja-section-head">
            <h3 className="ja-section-title">
              Matriks 38 Indikator EPSS dan Templat Reviu Tahunan
            </h3>
            <button
              type="button"
              className="ja-btn-primary ja-no-print"
              onClick={onJumpToMatrix}
            >
              Buka Pencarian 38 Indikator EPSS
            </button>
          </div>
          <p className="ja-subtitle">
            Gunakan Matriks 38 Indikator untuk mengecek bobot IPS efektif (termasuk 4 indikator
            Domain 1 masing-masing 7.00% IPS) serta kewajiban reviu dan evaluasi berkala minimal 1
            (satu) kali dalam setahun pada Domain 2.
          </p>
        </section>
      ) : null}

      <section className="ja-card ja-card--muted" aria-label="Daftar Periksa Interaktif">
        <div className="ja-section-head">
          <h3 className="ja-section-title">
            Daftar Periksa Operasional {activeTemplate.jaId}
          </h3>
          <span className="ja-status-pill">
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
                    <small style={{ color: "var(--ink-secondary)", fontWeight: 600 }}>
                      Rujukan: {item.reference}
                    </small>
                  </span>
                </label>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}
