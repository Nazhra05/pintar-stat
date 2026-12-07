"use client";

import { useState, useTransition } from "react";
import {
  saveTier3bPortfolioAction,
  type SavedWorkplacePortfolioSummary,
} from "@/app/alat-bantu/actions";
import {
  getRoleTierDisplay,
  PLAIN_UI_COPY,
  ROLE_TIER_DISPLAY_MAP,
} from "@/domain/curriculum/display-copy";
import {
  buildTier3bDossierJson,
  evaluateTier3bRubric,
  TIER_3B_RUBRIC_CRITERIA,
  type Ja01MutasiInput,
  type Ja02SdsInput,
  type Ja03MetadataInput,
} from "@/domain/job-aids/job-aids";
import { scanCitizenMicrodata } from "@/domain/job-aids/privacy-guard";

export interface Tier3bPackagerProps {
  opdName: string;
  tier3aPassed: boolean;
  initialPortfolios: readonly SavedWorkplacePortfolioSummary[];
  initialRoleTier?: number | null;
  ja01Draft: Ja01MutasiInput;
  ja02Draft: Ja02SdsInput;
  ja03Draft: Ja03MetadataInput;
}

const CLEAN_SYNTHETIC_SAMPLE = [
  "sim_nik,kecamatan,jumlah_penerima,status_akses",
  "SIM-NIK-001,Sangir,14,Terbuka",
  "SIM-NIK-002,Pauh Duo,8,Terbuka",
  "SIM-NIK-003,Sungai Pagu,11,Terbuka",
].join("\n");

const VERDICT_LABELS: Readonly<Record<string, string>> = {
  MENUNGGU_KLINIK: "Menunggu Sesi Klinik Data",
  PERLU_REVISI: "Perlu Perbaikan Catatan Klinik",
  LULUS_VERIFIKASI_KLINIK: "Terverifikasi di Klinik Data",
};

function toSafeRoleTier(value: number | null | undefined): 1 | 2 | 3 | 4 | 5 {
  if (value === 2 || value === 3 || value === 4 || value === 5) return value;
  return 1;
}

function parseSampleCsvRows(text: string): Record<string, unknown>[] {
  const lines = text
    .split(/\r?\n/)
    .map((line) => line.replace(/^[ ]+|[ ]+$/g, ""))
    .filter((line) => line.trim().length > 0);
  if (lines.length < 2) return [];

  let headerIdx = -1;
  let delimiter: "," | ";" | "\t" | null = null;
  let headers: string[] = [];

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i]!;
    const tabCount = (line.match(/\t/g) ?? []).length;
    const semiCount = (line.match(/;/g) ?? []).length;
    const commaCount = (line.match(/,/g) ?? []).length;
    if (tabCount === 0 && semiCount === 0 && commaCount === 0) continue;

    const candidateDelimiter: "," | ";" | "\t" =
      tabCount >= semiCount && tabCount >= commaCount && tabCount > 0
        ? "\t"
        : semiCount > commaCount
          ? ";"
          : ",";
    const candidateHeaders = line
      .split(candidateDelimiter)
      .map((cell) => cell.trim());
    if (candidateHeaders.length >= 2) {
      headerIdx = i;
      delimiter = candidateDelimiter;
      headers = candidateHeaders;
      break;
    }
  }

  if (headerIdx < 0 || !delimiter) return [];

  const rows: Record<string, unknown>[] = [];
  for (let rowIdx = headerIdx + 1; rowIdx < lines.length; rowIdx += 1) {
    const cells = lines[rowIdx]!.split(delimiter).map((cell) => cell.trim());
    if (cells.every((cell) => cell.length === 0)) continue;
    const row: Record<string, unknown> = {};
    for (let colIdx = 0; colIdx < headers.length; colIdx += 1) {
      const header = headers[colIdx] || `col_${colIdx + 1}`;
      row[header] = cells[colIdx] ?? "";
    }
    rows.push(row);
  }
  return rows;
}

function downloadJsonFile(filename: string, content: string): void {
  const blob = new Blob([content], { type: "application/json;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function Tier3bPackager({
  opdName,
  tier3aPassed,
  initialPortfolios,
  initialRoleTier,
  ja01Draft,
  ja02Draft,
  ja03Draft,
}: Tier3bPackagerProps) {
  const [roleTier, setRoleTier] = useState<1 | 2 | 3 | 4 | 5>(() =>
    toSafeRoleTier(initialRoleTier),
  );
  const [opdAnonymizedUnit, setOpdAnonymizedUnit] = useState(
    `UNIT-OPD-${opdName.slice(0, 6).toUpperCase().replace(/[^A-Z0-9]/g, "") || "SOLSEL"}`,
  );
  const [coachingClinicVerdict, setCoachingClinicVerdict] =
    useState("MENUNGGU_KLINIK");
  const [sampleText, setSampleText] = useState(CLEAN_SYNTHETIC_SAMPLE);
  const [scores, setScores] = useState<[number, number, number, number, number]>([
    3, 3, 3, 3, 3,
  ]);
  const [portfolios, setPortfolios] = useState<SavedWorkplacePortfolioSummary[]>([
    ...initialPortfolios,
  ]);
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const privacyScan = scanCitizenMicrodata({
    opdAnonymizedUnit,
    sampleCsvPreview: sampleText,
    ja01Draft,
    ja02Draft,
    ja03Draft,
  });

  const rubric = evaluateTier3bRubric(scores);
  const canExportOrSave = privacyScan.clean;

  function updateCriterionScore(index: number, nextScore: number) {
    setScores((prev) => {
      const updated = [...prev] as [number, number, number, number, number];
      updated[index] = nextScore;
      return updated;
    });
  }

  function handleDownloadDossier() {
    setErrorMessage(null);
    setStatusMessage(null);
    try {
      const sampleRows = privacyScan.clean ? parseSampleCsvRows(sampleText) : [];
      const json = buildTier3bDossierJson({
        roleTier,
        opdAnonymizedUnit,
        datasetTitle: ja01Draft.datasetTitle,
        scores,
        arcReleaseDate: ja01Draft.arcReleaseDate,
        coachingClinicVerdict,
        mutasiDraft: ja01Draft,
        sdsDraft: ja02Draft,
        metadataDraft: ja03Draft,
        sampleRows,
        sampleCsvPreview: sampleText,
      });
      downloadJsonFile("paket-karya-nyata-20jp.json", json);
      setStatusMessage(
        "Paket dokumen kerja (.json) lolos pemeriksaan privasi dan berhasil diunduh.",
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error
          ? err.message
          : "Gagal membentuk paket dokumen kerja.",
      );
    }
  }

  function handleSaveMetadata() {
    setErrorMessage(null);
    setStatusMessage(null);
    if (!privacyScan.clean) {
      setErrorMessage(
        "Penyimpanan ditahan oleh Penjaga Privasi: bersihkan NIK, identitas pribadi, atau sel kecil (n <= 2) terlebih dahulu.",
      );
      return;
    }

    startTransition(async () => {
      try {
        // Strictly send ONLY anonymized rubric metadata; never transmit sampleText or microdata rows.
        const saved = await saveTier3bPortfolioAction({
          roleTier,
          opdAnonymizedUnit,
          scores,
          coachingClinicVerdict,
        });
        setPortfolios((prev) => [...prev, saved]);
        setStatusMessage(
          "Ringkasan penilaian anonim tersimpan ke basis data tanpa data identitas warga.",
        );
      } catch (err) {
        setErrorMessage(
          err instanceof Error
            ? err.message
            : "Gagal menyimpan ringkasan dokumen kerja.",
        );
      }
    });
  }

  return (
    <div className="ps-stage ja-panel">
      <div className="ja-section-head ja-no-print">
        <div>
          <span className="ps-pill ps-pill--magenta">PORTOFOLIO 20 JP</span>
          <h2 className="ja-section-title" style={{ marginTop: "8px" }}>
            {PLAIN_UI_COPY.portfolioTitle}
          </h2>
          <p className="ja-subtitle">
            Periksa privasi berkas kerja, isi penilaian mandiri 5 kriteria, lalu unduh atau simpan
            ringkasan anonim untuk verifikasi di Klinik Data.
          </p>
        </div>
        <button
          type="button"
          className="ps-btn ps-btn--secondary ps-btn--sm"
          disabled={!canExportOrSave}
          onClick={() => window.print()}
        >
          Cetak / Simpan PDF
        </button>
      </div>

      <div className="ps-notice-box" role="note">
        <strong>Aturan Privasi Data Warga (UU 16/1997 &amp; UU 27/2022 PDP)</strong>
        <p style={{ margin: "6px 0 0", fontSize: "13.5px", lineHeight: 1.55 }}>
          Jangan menempel, mengunggah, atau menyimpan NIK 16 digit, No. KK, nama penduduk, alamat
          rumah, nomor HP pribadi, atau rincian desa berjumlah 1 atau 2 orang ke aplikasi ini.
          Gunakan data agregat atau contoh simulasi (misal SIM-NIK-001). Server hanya menyimpan
          skor penilaian dan kode unit anonim.
        </p>
      </div>

      <section className="ja-card" aria-label="Pemindai Privasi Data Warga">
        <div className="ja-section-head">
          <h3 className="ja-sub-heading">
            1. Pindai Privasi Berkas di Perangkat Anda
          </h3>
          <button
            type="button"
            className="ps-btn ps-btn--secondary ps-btn--sm ja-no-print"
            onClick={() => setSampleText(CLEAN_SYNTHETIC_SAMPLE)}
          >
            Muat Contoh Aman
          </button>
        </div>

        <div className="ja-form-grid">
          <div className="ja-field">
            <label className="ja-label" htmlFor="t3b-unit">
              Kode Unit OPD Anonim (Disimpan ke Server)
            </label>
            <input
              id="t3b-unit"
              className="ja-input"
              value={opdAnonymizedUnit}
              onChange={(e) => setOpdAnonymizedUnit(e.target.value)}
            />
          </div>
          <div className="ja-field">
            <label className="ja-label" htmlFor="t3b-tier">
              Peran Peserta
            </label>
            <select
              id="t3b-tier"
              className="ja-select"
              value={roleTier}
              onChange={(e) =>
                setRoleTier(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)
              }
            >
              <option value={1}>{ROLE_TIER_DISPLAY_MAP[1].label}</option>
              <option value={2}>{ROLE_TIER_DISPLAY_MAP[2].label}</option>
              <option value={3}>{ROLE_TIER_DISPLAY_MAP[3].label}</option>
              <option value={4}>{ROLE_TIER_DISPLAY_MAP[4].label}</option>
              <option value={5}>{ROLE_TIER_DISPLAY_MAP[5].label}</option>
            </select>
          </div>
          <div className="ja-field ja-field--full ja-no-print">
            <label className="ja-label" htmlFor="t3b-sample">
              Tempel Cuplikan CSV / Tabel Uji (Dipindai Lokal, Tidak Pernah Dikirim ke Server)
            </label>
            <textarea
              id="t3b-sample"
              className="ja-textarea"
              value={sampleText}
              onChange={(e) => setSampleText(e.target.value)}
              placeholder="Tempel cuplikan tabel CSV untuk mengecek keberadaan NIK, identitas pribadi, atau sel kecil..."
            />
          </div>
        </div>

        <div
          className={`ja-guard-status ${privacyScan.clean ? "is-clean" : "is-blocked"}`}
          role="status"
          aria-live="polite"
        >
          {privacyScan.clean ? (
            <strong>
              Lolos Pemeriksaan Privasi: tidak ditemukan NIK 16 digit, identitas pribadi, atau sel
              kecil sensitif (n &lt;= 2).
            </strong>
          ) : (
            <>
              <strong>
                Diblokir Penjaga Privasi ({privacyScan.violations.length} temuan):
              </strong>
              {privacyScan.violations.map((v, idx) => (
                <span key={`${v.code}-${v.path}-${idx}`}>{v.message}</span>
              ))}
            </>
          )}
        </div>
      </section>

      <section className="ja-card" aria-label="Rubrik Penilaian 5 Kriteria">
        <div className="ja-section-head">
          <h3 className="ja-sub-heading">
            2. Penilaian Mandiri 5 Kriteria Dokumen Kerja (20 Poin)
          </h3>
          <div className="ja-tag-row">
            <span
              className={`ps-pill ${rubric.passed ? "ps-pill--lime" : "ps-pill--yellow"}`}
            >
              Total Skor: {rubric.total} / {rubric.maxTotal} (
              {rubric.passed ? "Memenuhi >= 15" : "Belum Lulus"})
            </span>
            <span
              className={`ps-pill ${
                rubric.privacyFailGatePassed ? "ps-pill--lime" : "ps-pill--magenta"
              }`}
            >
              Syarat Privasi: {scores[3]} / 4 (
              {rubric.privacyFailGatePassed ? "Lolos" : "Wajib >= 2"})
            </span>
          </div>
        </div>

        {TIER_3B_RUBRIC_CRITERIA.map((criterion) => {
          const activeScore = scores[criterion.index] ?? 3;
          return (
            <div
              key={criterion.id}
              className={`ja-rubric-row ${
                criterion.isPrivacyFailSafe ? "is-fail-gate" : ""
              }`}
            >
              <div className="ja-section-head">
                <strong>{criterion.title}</strong>
                {criterion.isPrivacyFailSafe ? (
                  <span className="ps-pill ps-pill--orange">SYARAT MUTLAK</span>
                ) : null}
              </div>
              <div className="ja-score-group" role="group" aria-label={criterion.title}>
                {[1, 2, 3, 4].map((val) => (
                  <button
                    key={val}
                    type="button"
                    className="ja-score-pill"
                    aria-pressed={activeScore === val}
                    onClick={() => updateCriterionScore(criterion.index, val)}
                  >
                    Skor {val}
                  </button>
                ))}
              </div>
              <small style={{ color: "var(--ink-secondary)" }}>
                {criterion.levelDescriptions[activeScore - 1]}
              </small>
            </div>
          );
        })}

        <div className="ja-form-grid">
          <div className="ja-field">
            <label className="ja-label" htmlFor="t3b-verdict">
              Status Verifikasi Klinik Data
            </label>
            <select
              id="t3b-verdict"
              className="ja-select"
              value={coachingClinicVerdict}
              onChange={(e) => setCoachingClinicVerdict(e.target.value)}
            >
              <option value="MENUNGGU_KLINIK">
                Menunggu Sesi Klinik Data bersama Walidata dan BPS
              </option>
              <option value="PERLU_REVISI">
                Perlu Perbaikan Sesuai Catatan Klinik Data
              </option>
              <option value="LULUS_VERIFIKASI_KLINIK">
                Lulus Verifikasi Klinik Data bersama Walidata dan BPS
              </option>
            </select>
          </div>
          <div className="ja-field">
            <span className="ja-label">Status Pengakuan 20 JP (PerLAN 6/2023)</span>
            <div className="ja-tag-row">
              <span className={`ps-pill ${tier3aPassed ? "ps-pill--lime" : "ps-pill--yellow"}`}>
                Ujian Audit Kasus: {tier3aPassed ? "Lulus" : "Belum Lulus"}
              </span>
              <span
                className={`ps-pill ${
                  rubric.jpCreditEligible ? "ps-pill--lime" : "ps-pill--yellow"
                }`}
              >
                Dokumen Kerja: {rubric.jpCreditEligible ? "Layak 20 JP" : "Belum Layak"}
              </span>
            </div>
          </div>
        </div>

        {errorMessage ? (
          <div className="ja-guard-status is-blocked" role="alert">
            {errorMessage}
          </div>
        ) : null}

        {statusMessage ? (
          <div className="ja-guard-status is-clean" role="status">
            {statusMessage}
          </div>
        ) : null}

        <div className="ja-actions-bar ja-no-print">
          <button
            type="button"
            className="ps-btn"
            disabled={!canExportOrSave}
            onClick={handleDownloadDossier}
          >
            Unduh Paket Dokumen (.json)
          </button>
          <button
            type="button"
            className="ps-btn ps-btn--secondary"
            disabled={!canExportOrSave || isPending}
            onClick={handleSaveMetadata}
          >
            {isPending
              ? "Menyimpan Ringkasan..."
              : "Simpan Ringkasan Penilaian Anonim"}
          </button>
        </div>
      </section>

      <section className="ja-card ja-card--muted" aria-label="Riwayat Dokumen Tersimpan">
        <h3 className="ja-sub-heading">
          Riwayat Ringkasan Dokumen Kerja ({portfolios.length})
        </h3>
        {portfolios.length === 0 ? (
          <p className="ja-subtitle">
            Belum ada ringkasan dokumen kerja yang disimpan pada akun ini.
          </p>
        ) : (
          <div className="ja-table-wrap">
            <table className="ja-table">
              <thead>
                <tr>
                  <th>Kode Unit Anonim</th>
                  <th>Peran</th>
                  <th>Skor Penilaian</th>
                  <th>Cek Privasi</th>
                  <th>Status Klinik Data</th>
                  <th>Kelayakan 20 JP</th>
                </tr>
              </thead>
              <tbody>
                {portfolios.map((item) => {
                  const sum = item.artifactChecklistScores.reduce((a, b) => a + b, 0);
                  const roleCopy = getRoleTierDisplay(toSafeRoleTier(item.roleTier));
                  return (
                    <tr key={item.id}>
                      <td>{item.opdAnonymizedUnit}</td>
                      <td>{roleCopy.shortLabel}</td>
                      <td>{sum}/20</td>
                      <td>{item.privacyFailGatePassed ? "Lolos" : "Perlu Perbaikan"}</td>
                      <td>
                        {VERDICT_LABELS[item.coachingClinicVerdict] ??
                          item.coachingClinicVerdict}
                      </td>
                      <td>{item.jpCreditEligible ? "Layak 20 JP" : "Belum"}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
}
