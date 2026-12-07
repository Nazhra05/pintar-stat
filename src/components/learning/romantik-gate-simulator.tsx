"use client";

import { useState } from "react";
import { FtFpFrFeedbackCard } from "@/components/learning/ft-fp-fr-feedback";
import { GlossaryTermTrigger } from "@/components/learning/glossary-term";
import {
  evaluateGate1Tolerance,
  evaluateRomantikBranch,
  type Gate1Band,
} from "@/domain/learning/simulators-ip04";
import "./learning-ui.css";

export interface RomantikSimulatorProps {
  initialUsesSampling?: boolean;
  initialIsStrategicMetric?: boolean;
  initialCheckedIndah?: boolean;
  className?: string;
}

export function RomantikSimulator({
  initialUsesSampling = false,
  initialIsStrategicMetric = true,
  initialCheckedIndah = true,
  className,
}: RomantikSimulatorProps) {
  const [usesSampling, setUsesSampling] = useState(initialUsesSampling);
  const [isStrategicMetric, setIsStrategicMetric] = useState(initialIsStrategicMetric);
  const [checkedIndah, setCheckedIndah] = useState(initialCheckedIndah);

  const result = evaluateRomantikBranch({
    usesSampling,
    isStrategicMetric,
    checkedIndah,
  });

  return (
    <section
      className={`lui-sim-card${className ? ` ${className}` : ""}`}
      aria-label="Simulator Keputusan ROMANTIK (IP-04 Sub-Pola A)"
    >
      <div className="lui-sim-head">
        <div className="lui-sim-title-wrap">
          <span className="lui-sim-kicker lui-sim-kicker--yellow">
            IP-04 Sub-Pola A
          </span>
          <h3 className="lui-sim-title">
            Pohon Keputusan{" "}
            <GlossaryTermTrigger termId="GLOSS-14" term="ROMANTIK" /> (DEC-012)
          </h3>
        </div>
        <span
          className={`lui-sim-mode-pill ${
            result.activityMode === "Survei" ? "is-survey" : "is-kompromin"
          }`}
        >
          Jalur Terdeteksi: {result.activityMode}
        </span>
      </div>

      <div className="lui-toggle-grid">
        <div className="lui-toggle-row">
          <div className="lui-toggle-copy">
            <strong>1. Apakah kegiatan memakai sampling atau kuesioner responden?</strong>
            <span>
              Pilih Ya untuk kegiatan Survei Primer; pilih Tidak untuk Kompilasi Produk Administrasi (Kompromin).
            </span>
          </div>
          <div className="lui-bool-group" role="group" aria-label="Gunakan sampling survei">
            <button
              type="button"
              className={`lui-bool-btn${usesSampling ? " is-selected" : ""}`}
              aria-pressed={usesSampling}
              onClick={() => setUsesSampling(true)}
            >
              Ya (Survei)
            </button>
            <button
              type="button"
              className={`lui-bool-btn${!usesSampling ? " is-selected" : ""}`}
              aria-pressed={!usesSampling}
              onClick={() => setUsesSampling(false)}
            >
              Tidak (Kompromin)
            </button>
          </div>
        </div>

        <div className="lui-toggle-row">
          <div className="lui-toggle-copy">
            <strong>2. Apakah termasuk indikator strategis (RKPD, LPPD, PP 18/2016, atau unggulan EPSS)?</strong>
            <span>
              Menentukan apakah pengajuan sukarela ROMANTIK sangat dianjurkan untuk bukti EPSS 5.2.1.
            </span>
          </div>
          <div className="lui-bool-group" role="group" aria-label="Indikator strategis">
            <button
              type="button"
              className={`lui-bool-btn${isStrategicMetric ? " is-selected" : ""}`}
              aria-pressed={isStrategicMetric}
              onClick={() => setIsStrategicMetric(true)}
            >
              Ya, Strategis
            </button>
            <button
              type="button"
              className={`lui-bool-btn${!isStrategicMetric ? " is-selected" : ""}`}
              aria-pressed={!isStrategicMetric}
              onClick={() => setIsStrategicMetric(false)}
            >
              Rutin Internal
            </button>
          </div>
        </div>

        <div className="lui-toggle-row">
          <div className="lui-toggle-copy">
            <strong>
              3. Apakah sudah mengecek data eksisting di{" "}
              <GlossaryTermTrigger termId="GLOSS-15" term="INDAH" /> dan Portal SDI?
            </strong>
            <span>
              Langkah wajib GSBPM 3.1.5 untuk mencegah pengumpulan ulang atas data yang sudah diproduksi BPS atau OPD lain.
            </span>
          </div>
          <div className="lui-bool-group" role="group" aria-label="Sudah cek INDAH">
            <button
              type="button"
              className={`lui-bool-btn${checkedIndah ? " is-selected" : ""}`}
              aria-pressed={checkedIndah}
              onClick={() => setCheckedIndah(true)}
            >
              Sudah Dicek
            </button>
            <button
              type="button"
              className={`lui-bool-btn${!checkedIndah ? " is-selected" : ""}`}
              aria-pressed={!checkedIndah}
              onClick={() => setCheckedIndah(false)}
            >
              Belum Dicek
            </button>
          </div>
        </div>
      </div>

      <div className="lui-dual-verdict">
        <article
          className={`lui-verdict-box${result.legalMandatory ? " is-highlight" : ""}`}
        >
          <span className="lui-verdict-code">{result.legalDetermination.ruleCode}</span>
          <h4 className="lui-verdict-status">{result.legalDetermination.statusLabel}</h4>
          <p className="lui-verdict-text">{result.legalDetermination.explanation}</p>
        </article>

        <article
          className={`lui-verdict-box${
            result.governanceRecommended ? " is-highlight-sky" : ""
          }`}
        >
          <span className="lui-verdict-code">
            {result.governanceDetermination.ruleCode}
          </span>
          <h4 className="lui-verdict-status">
            {result.governanceDetermination.statusLabel}
          </h4>
          <p className="lui-verdict-text">{result.governanceDetermination.explanation}</p>
        </article>
      </div>

      <div className="lui-sim-subbox">
        <h4 className="lui-sim-subtitle">Daftar Aksi Wajib & Kewenangan BPS</h4>
        <ul className="lui-sim-list">
          {result.actionChecklist.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
        <p className="lui-sim-note">
          <strong>Kewenangan wilayah:</strong> {result.jurisdictionGuide.join(" ")}
        </p>
      </div>

      <FtFpFrFeedbackCard payload={result.feedback} jobAidCode="JA-01" />
    </section>
  );
}

export interface Gate1ToleranceSimulatorProps {
  initialMissingRatePercent?: number;
  initialInvalidCodePercent?: number;
  initialHasSignOffApproval?: boolean;
  className?: string;
}

const BAND_CLASS_MAP: Record<Gate1Band, string> = {
  green: "is-green",
  yellow: "is-yellow",
  red: "is-red",
};

export function Gate1ToleranceSimulator({
  initialMissingRatePercent = 8,
  initialInvalidCodePercent = 2,
  initialHasSignOffApproval = false,
  className,
}: Gate1ToleranceSimulatorProps) {
  const [missingRatePercent, setMissingRatePercent] = useState(
    initialMissingRatePercent,
  );
  const [invalidCodePercent, setInvalidCodePercent] = useState(
    initialInvalidCodePercent,
  );
  const [hasSignOffApproval, setHasSignOffApproval] = useState(
    initialHasSignOffApproval,
  );

  const result = evaluateGate1Tolerance({
    missingRatePercent,
    invalidCodePercent,
    hasSignOffApproval,
  });

  return (
    <section
      className={`lui-sim-card${className ? ` ${className}` : ""}`}
      aria-label="Inspektor Toleransi Quality Gate 1 (IP-04 Sub-Pola B)"
    >
      <div className="lui-sim-head">
        <div className="lui-sim-title-wrap">
          <span className="lui-sim-kicker lui-sim-kicker--lime">
            IP-04 Sub-Pola B
          </span>
          <h3 className="lui-sim-title">
            Inspektor Toleransi{" "}
            <GlossaryTermTrigger termId="GLOSS-12" term="Quality Gates (QG)" /> 1
          </h3>
        </div>
        <span className={`lui-lamp-pill ${BAND_CLASS_MAP[result.band]}`}>
          {result.bandLabel}
        </span>
      </div>

      <div className="lui-preset-row" aria-label="Contoh skenario cepat Gate 1">
        <button
          type="button"
          className="lui-preset-btn"
          onClick={() => {
            setMissingRatePercent(0);
            setInvalidCodePercent(0);
            setHasSignOffApproval(true);
          }}
        >
          Uji Lampu Hijau (0% / Sign-off Ya)
        </button>
        <button
          type="button"
          className="lui-preset-btn"
          onClick={() => {
            setMissingRatePercent(3);
            setInvalidCodePercent(2);
            setHasSignOffApproval(true);
          }}
        >
          Uji Lampu Kuning (3% / 2%)
        </button>
        <button
          type="button"
          className="lui-preset-btn"
          onClick={() => {
            setMissingRatePercent(12);
            setInvalidCodePercent(8);
            setHasSignOffApproval(false);
          }}
        >
          Uji Lampu Merah (12% / 8%)
        </button>
      </div>

      <div className="lui-gate-controls">
        <label className="lui-gate-control">
          <span className="lui-gate-label">
            Persentase field wajib kosong atau rumus error: <strong>{result.missingRatePercent}%</strong>
          </span>
          <input
            type="range"
            min={0}
            max={30}
            step={1}
            value={result.missingRatePercent}
            onChange={(event) => setMissingRatePercent(Number(event.target.value))}
          />
        </label>

        <label className="lui-gate-control">
          <span className="lui-gate-label">
            Persentase kode referensi tidak baku (bukan Kemendagri/NPSN/Fasyankes):{" "}
            <strong>{result.invalidCodePercent}%</strong>
          </span>
          <input
            type="range"
            min={0}
            max={30}
            step={1}
            value={result.invalidCodePercent}
            onChange={(event) => setInvalidCodePercent(Number(event.target.value))}
          />
        </label>

        <label className="lui-gate-checkbox">
          <input
            type="checkbox"
            checked={hasSignOffApproval}
            onChange={(event) => setHasSignOffApproval(event.target.checked)}
          />
          <span>
            Sudah ada persetujuan tertulis <strong>Sign-off Person</strong> (Walidata Pendukung)
          </span>
        </label>
      </div>

      <div className="lui-gate-split">
        <article className={`lui-gate-verdict ${BAND_CLASS_MAP[result.band]}`}>
          <h4 className="lui-sim-subtitle">Aksi Wajib Gate 1 ({result.bandLabel})</h4>
          <p className="lui-verdict-text">{result.actionSummary}</p>
        </article>

        <aside
          className="lui-quarantine-box"
          aria-label="Catatan Karantina Erratum Modul 2"
        >
          <div className="lui-quarantine-head">
            <span className="lui-sim-kicker lui-sim-kicker--magenta">
              {result.erratumQuarantineNote.defectId}
            </span>
            <strong>{result.erratumQuarantineNote.warningTitle}</strong>
          </div>
          <p className="lui-verdict-text">
            <strong>Sumber:</strong> {result.erratumQuarantineNote.sourceRef}
          </p>
          <p className="lui-verdict-text">
            {result.erratumQuarantineNote.quarantinedExplanation}
          </p>
          <p className="lui-verdict-text">
            <strong>{result.erratumQuarantineNote.correctedRule}</strong>
          </p>
        </aside>
      </div>

      <FtFpFrFeedbackCard payload={result.feedback} jobAidCode="JA-05" />
    </section>
  );
}

export interface RomantikGateSimulatorProps {
  initialTab?: "romantik" | "gate1";
  className?: string;
}

export function RomantikGateSimulator({
  initialTab = "romantik",
  className,
}: RomantikGateSimulatorProps) {
  const [activeTab, setActiveTab] = useState<"romantik" | "gate1">(initialTab);

  return (
    <div className={`lui-ip04-shell${className ? ` ${className}` : ""}`}>
      <div className="lui-ip04-tabs" role="tablist" aria-label="Simulator IP-04">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "romantik"}
          className={`lui-ip04-tab${activeTab === "romantik" ? " is-active" : ""}`}
          onClick={() => setActiveTab("romantik")}
        >
          Sub-Pola A: Pohon Keputusan ROMANTIK
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "gate1"}
          className={`lui-ip04-tab${activeTab === "gate1" ? " is-active" : ""}`}
          onClick={() => setActiveTab("gate1")}
        >
          Sub-Pola B: Toleransi Gate 1 (M-14)
        </button>
      </div>

      {activeTab === "romantik" ? (
        <RomantikSimulator />
      ) : (
        <Gate1ToleranceSimulator />
      )}
    </div>
  );
}
