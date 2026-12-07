"use client";

import { useState, useTransition } from "react";
import {
  saveTier3bPortfolioAction,
  type SavedWorkplacePortfolioSummary,
} from "@/app/alat-bantu/actions";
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
  ja01Draft,
  ja02Draft,
  ja03Draft,
}: Tier3bPackagerProps) {
  const [roleTier, setRoleTier] = useState<1 | 2 | 3 | 4 | 5>(1);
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
      downloadJsonFile("dossier-tier-3b-20jp.json", json);
      setStatusMessage(
        "Dossier Tier 3B (.json) lolos Guard Privasi JA-06 dan berhasil diunduh.",
      );
    } catch (err) {
      setErrorMessage(
        err instanceof Error ? err.message : "Gagal membentuk dossier Tier 3B.",
      );
    }
  }

  function handleSaveMetadata() {
    setErrorMessage(null);
    setStatusMessage(null);
    if (!privacyScan.clean) {
      setErrorMessage(
        "Penyimpanan diblokir oleh Guard Privasi JA-06: bersihkan NIK, identitas pribadi, atau sel kecil (n <= 2) terlebih dahulu.",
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
          "Metadata rubrik Tier 3B anonim tersimpan ke basis data (tanpa mikrodata warga).",
        );
      } catch (err) {
        setErrorMessage(
          err instanceof Error
            ? err.message
            : "Gagal menyimpan metadata portofolio Tier 3B.",
        );
      }
    });
  }

  return (
    <div className="ja-panel">
      <div className="ja-section-head ja-no-print">
        <h2 className="ja-section-title">
          Pengemas Portofolio Kerja Tier 3B (Skema 20 JP PerLAN 6/2023)
        </h2>
        <button
          type="button"
          className="ja-btn-secondary"
          disabled={!canExportOrSave}
          onClick={() => window.print()}
        >
          Cetak / PDF Dossier Verifikasi
        </button>
      </div>

      <div className="ja-legal-banner" role="note">
        <strong>
          Peringatan Hukum Isolasi Mikrodata Warga (UU 16/1997 Ps. 21 dan UU 27/2022 PDP)
        </strong>
        <span>
          Dilarang keras menempel, mengunggah, atau menyimpan NIK 16 digit, No. KK, nama
          penduduk, alamat rumah, nomor HP pribadi, atau tabulasi silang desa dengan sel kecil
          (n = 1 atau n = 2) ke server pelatihan. Gunakan data agregat atau placeholder sintetis
          SIM-NIK-001. Server hanya menyimpan skor rubrik dan kode unit anonim.
        </span>
      </div>

      <section className="ja-card" aria-label="Pemindai Privasi JA-06">
        <div className="ja-section-head">
          <h3 className="ja-section-title">
            1. Pemindai Pra-Simpan Guard Privasi JA-06 (Client-Side)
          </h3>
          <button
            type="button"
            className="ja-btn-secondary ja-no-print"
            onClick={() => setSampleText(CLEAN_SYNTHETIC_SAMPLE)}
          >
            Muat Contoh Sintetis SIM-NIK Aman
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
              Peran Peserta (Role Tier)
            </label>
            <select
              id="t3b-tier"
              className="ja-select"
              value={roleTier}
              onChange={(e) =>
                setRoleTier(Number(e.target.value) as 1 | 2 | 3 | 4 | 5)
              }
            >
              <option value={1}>Tier 1: Produsen Data / Agen Statistik OPD</option>
              <option value={2}>Tier 2: Walidata Pendukung OPD</option>
              <option value={3}>Tier 3: Walidata Diskominfo / Forum SDI</option>
              <option value={4}>Tier 4: Tim Penjaminan Kualitas / TPI</option>
              <option value={5}>Tier 5: Pimpinan Daerah (JA-08)</option>
            </select>
          </div>
          <div className="ja-field ja-field--full ja-no-print">
            <label className="ja-label" htmlFor="t3b-sample">
              Tempel Cuplikan CSV / Tabel Uji di Perangkat Lokal (Tidak Pernah Dikirim ke Server)
            </label>
            <textarea
              id="t3b-sample"
              className="ja-textarea"
              value={sampleText}
              onChange={(e) => setSampleText(e.target.value)}
              placeholder="Tempel cuplikan CSV untuk uji NIK, pengenal pribadi, atau sel kecil n <= 2..."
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
              LOLOS GUARD PRIVASI JA-06: Nihil NIK 16 digit, nihil pengenal pribadi, dan nihil
              sel kecil sensitif n &lt;= 2.
            </strong>
          ) : (
            <>
              <strong>
                DIBLOKIR GUARD PRIVASI JA-06 ({privacyScan.violations.length} temuan):
              </strong>
              {privacyScan.violations.map((v, idx) => (
                <span key={`${v.code}-${v.path}-${idx}`}>
                  [{v.code}] ({v.path}) {v.message}
                </span>
              ))}
            </>
          )}
        </div>
      </section>

      <section className="ja-card" aria-label="Rubrik Tier 3B 20 Poin">
        <div className="ja-section-head">
          <h3 className="ja-section-title">
            2. Rubrik Penilaian Karya Nyata 5 Kriteria (20 Poin)
          </h3>
          <div className="ja-tag-row">
            <span
              className={`ja-status-pill ${rubric.passed ? "is-lime" : "is-yellow"}`}
            >
              Total Skor: {rubric.total} / {rubric.maxTotal} (
              {rubric.passed ? "Memenuhi Syarat >= 15" : "Belum Lulus"})
            </span>
            <span
              className={`ja-status-pill ${
                rubric.privacyFailGatePassed ? "is-lime" : "is-magenta"
              }`}
            >
              Syarat Gugur Privasi C4: {scores[3]} / 4 (
              {rubric.privacyFailGatePassed ? "Lolos >= 2" : "GUGUR < 2"})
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
                <span className="ja-tag">EPSS: {criterion.epssRefs}</span>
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
              Status Verifikasi Coaching Clinic (20% Sosial)
            </label>
            <select
              id="t3b-verdict"
              className="ja-select"
              value={coachingClinicVerdict}
              onChange={(e) => setCoachingClinicVerdict(e.target.value)}
            >
              <option value="MENUNGGU_KLINIK">
                MENUNGGU_KLINIK (Siap Dibawa ke Coaching Clinic BPS)
              </option>
              <option value="PERLU_REVISI">
                PERLU_REVISI (Perbaikan Catatan Klinik)
              </option>
              <option value="LULUS_VERIFIKASI_KLINIK">
                LULUS_VERIFIKASI_KLINIK (Terverifikasi Walidata dan BPS)
              </option>
            </select>
          </div>
          <div className="ja-field">
            <span className="ja-label">Kelayakan Pengakuan 20 JP ASN Corpu (70:20:10)</span>
            <div className="ja-tag-row">
              <span className={`ja-status-pill ${tier3aPassed ? "is-lime" : "is-yellow"}`}>
                Tier 3A Kapston: {tier3aPassed ? "Lulus" : "Belum Lulus"}
              </span>
              <span
                className={`ja-status-pill ${
                  rubric.jpCreditEligible ? "is-lime" : "is-yellow"
                }`}
              >
                Formal 6 JP + Sosial 4 JP + Kerja Nyata 10 JP ={" "}
                {rubric.jpCreditEligible ? "Layak 20 JP" : "Belum Layak"}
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
            className="ja-btn-primary"
            disabled={!canExportOrSave}
            onClick={handleDownloadDossier}
          >
            Unduh Dossier Tier 3B (.json)
          </button>
          <button
            type="button"
            className="ja-btn-secondary"
            disabled={!canExportOrSave || isPending}
            onClick={handleSaveMetadata}
          >
            {isPending
              ? "Menyimpan Metadata..."
              : "Simpan Metadata Rubrik Anonim ke Server"}
          </button>
        </div>
      </section>

      <section className="ja-card ja-card--muted" aria-label="Riwayat Portofolio Tersimpan">
        <h3 className="ja-section-title">
          Riwayat Metadata Portofolio Tier 3B Tersimpan ({portfolios.length})
        </h3>
        {portfolios.length === 0 ? (
          <p className="ja-subtitle">
            Belum ada metadata portofolio Tier 3B yang disimpan pada akun latihan ini.
          </p>
        ) : (
          <div className="ja-table-wrap">
            <table className="ja-table">
              <thead>
                <tr>
                  <th>Unit OPD Anonim</th>
                  <th>Tier</th>
                  <th>Skor Rubrik</th>
                  <th>Privasi C4</th>
                  <th>Verifikasi Klinik</th>
                  <th>Layak 20 JP</th>
                </tr>
              </thead>
              <tbody>
                {portfolios.map((item) => {
                  const sum = item.artifactChecklistScores.reduce((a, b) => a + b, 0);
                  return (
                    <tr key={item.id}>
                      <td>{item.opdAnonymizedUnit}</td>
                      <td>Tier {item.roleTier}</td>
                      <td>
                        {sum}/20 ({item.artifactChecklistScores.join(", ")})
                      </td>
                      <td>{item.privacyFailGatePassed ? "Lolos" : "Gugur"}</td>
                      <td>{item.coachingClinicVerdict}</td>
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
