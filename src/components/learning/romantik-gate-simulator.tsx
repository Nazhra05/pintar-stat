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
  onSolved?: () => void;
  className?: string;
}

export function RomantikSimulator({
  initialUsesSampling = false,
  initialIsStrategicMetric = true,
  initialCheckedIndah = true,
  onSolved,
  className,
}: RomantikSimulatorProps) {
  const [usesSampling, setUsesSampling] = useState(initialUsesSampling);
  const [isStrategicMetric, setIsStrategicMetric] = useState(initialIsStrategicMetric);
  const [checkedIndah, setCheckedIndah] = useState(initialCheckedIndah);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [decisionStatus, setDecisionStatus] = useState<
    "passed" | "needs-indah" | "needs-interaction" | null
  >(null);

  const result = evaluateRomantikBranch({
    usesSampling,
    isStrategicMetric,
    checkedIndah,
  });

  const showEvaluation = submitted && hasInteracted;

  function handleVerifyRomantik() {
    if (!hasInteracted) {
      setSubmitted(false);
      setDecisionStatus("needs-interaction");
      return;
    }
    setSubmitted(true);
    if (result.feedback.correctness_state === "correct") {
      setDecisionStatus("passed");
      onSolved?.();
      return;
    }
    setDecisionStatus("needs-indah");
  }

  return (
    <section
      className={`lui-sim-card${className ? ` ${className}` : ""}`}
      aria-label="Simulator Keputusan Rekomendasi Kegiatan Statistik"
    >
      <div className="lui-sim-head">
        <div className="lui-sim-title-wrap">
          <span className="lui-sim-kicker lui-sim-kicker--yellow">
            Alur Perencanaan
          </span>
          <h3 className="lui-sim-title">
            Pohon Keputusan{" "}
            <GlossaryTermTrigger termId="GLOSS-14" term="ROMANTIK" />
          </h3>
        </div>
        {showEvaluation ? (
          <span
            className={`lui-sim-mode-pill ${
              result.activityMode === "Survei" ? "is-survey" : "is-kompromin"
            }`}
          >
            Jalur Terdeteksi: {result.activityMode}
          </span>
        ) : (
          <span className="lui-sim-mode-pill">
            Pilihan Sementara
          </span>
        )}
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
              onClick={() => {
                if (!usesSampling) {
                  setUsesSampling(true);
                  setHasInteracted(true);
                }
                setSubmitted(false);
                setDecisionStatus(null);
              }}
            >
              Ya (Survei)
            </button>
            <button
              type="button"
              className={`lui-bool-btn${!usesSampling ? " is-selected" : ""}`}
              aria-pressed={!usesSampling}
              onClick={() => {
                if (usesSampling) {
                  setUsesSampling(false);
                  setHasInteracted(true);
                }
                setSubmitted(false);
                setDecisionStatus(null);
              }}
            >
              Tidak (Kompromin)
            </button>
          </div>
        </div>

        <div className="lui-toggle-row">
          <div className="lui-toggle-copy">
            <strong>2. Apakah termasuk indikator strategis (RKPD, LPPD, PP 18/2016, atau unggulan EPSS)?</strong>
            <span>
              Menentukan apakah pengajuan rekomendasi kegiatan statistik sangat dianjurkan untuk memperkuat tata kelola data daerah.
            </span>
          </div>
          <div className="lui-bool-group" role="group" aria-label="Indikator strategis">
            <button
              type="button"
              className={`lui-bool-btn${isStrategicMetric ? " is-selected" : ""}`}
              aria-pressed={isStrategicMetric}
              onClick={() => {
                if (!isStrategicMetric) {
                  setIsStrategicMetric(true);
                  setHasInteracted(true);
                }
                setSubmitted(false);
                setDecisionStatus(null);
              }}
            >
              Ya, Strategis
            </button>
            <button
              type="button"
              className={`lui-bool-btn${!isStrategicMetric ? " is-selected" : ""}`}
              aria-pressed={!isStrategicMetric}
              onClick={() => {
                if (isStrategicMetric) {
                  setIsStrategicMetric(false);
                  setHasInteracted(true);
                }
                setSubmitted(false);
                setDecisionStatus(null);
              }}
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
              Langkah wajib tahap perancangan untuk mencegah pengumpulan ulang atas data yang sudah diproduksi BPS atau OPD lain.
            </span>
          </div>
          <div className="lui-bool-group" role="group" aria-label="Sudah cek INDAH">
            <button
              type="button"
              className={`lui-bool-btn${checkedIndah ? " is-selected" : ""}`}
              aria-pressed={checkedIndah}
              onClick={() => {
                if (!checkedIndah) {
                  setCheckedIndah(true);
                  setHasInteracted(true);
                }
                setSubmitted(false);
                setDecisionStatus(null);
              }}
            >
              Sudah Dicek
            </button>
            <button
              type="button"
              className={`lui-bool-btn${!checkedIndah ? " is-selected" : ""}`}
              aria-pressed={!checkedIndah}
              onClick={() => {
                if (checkedIndah) {
                  setCheckedIndah(false);
                  setHasInteracted(true);
                }
                setSubmitted(false);
                setDecisionStatus(null);
              }}
            >
              Belum Dicek
            </button>
          </div>
        </div>
      </div>

      {showEvaluation ? (
        <>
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
            <h4 className="lui-sim-subtitle">Daftar Aksi Wajib &amp; Kewenangan BPS</h4>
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
        </>
      ) : (
        <div className="lui-sim-subbox" aria-live="polite">
          <h4 className="lui-sim-subtitle">Ringkasan Pilihan Sementara</h4>
          <ul className="lui-sim-list">
            <li>
              <strong>Metode kegiatan:</strong>{" "}
              {usesSampling
                ? "Menggunakan sampling atau kuesioner responden"
                : "Rekap catatan administrasi rutin tanpa sampling"}
            </li>
            <li>
              <strong>Sifat indikator:</strong>{" "}
              {isStrategicMetric
                ? "Indikator strategis (RKPD, LPPD, atau unggulan)"
                : "Operasional rutin internal"}
            </li>
            <li>
              <strong>Pengecekan data eksisting:</strong>{" "}
              {checkedIndah
                ? "Sudah dicek di INDAH dan Portal SDI"
                : "Belum dicek di INDAH dan Portal SDI"}
            </li>
          </ul>
          <p className="lui-sim-note">
            Sesuaikan sakelar skenario di atas, lalu klik &ldquo;Verifikasi Keputusan ROMANTIK&rdquo; untuk menampilkan analisis jalur dan umpan balik.
          </p>
        </div>
      )}

      <div className="lui-quick-actions">
        <button
          type="button"
          className={`lui-primary-btn${decisionStatus === "passed" ? " is-completed" : ""}`}
          onClick={handleVerifyRomantik}
        >
          {decisionStatus === "passed"
            ? "Keputusan ROMANTIK Terverifikasi"
            : "Verifikasi Keputusan ROMANTIK"}
        </button>
      </div>

      {decisionStatus === "needs-interaction" ? (
        <p className="lui-status-msg" role="status">
          Uji setidaknya satu sakelar skenario di atas terlebih dahulu untuk melihat perubahan jalur keputusan, lalu klik verifikasi kembali.
        </p>
      ) : null}

      {decisionStatus === "needs-indah" ? (
        <p className="lui-status-msg is-err" role="status">
          Langkah cek INDAH dan Portal SDI wajib dilakukan terlebih dahulu agar keputusan ROMANTIK lengkap.
        </p>
      ) : null}
    </section>
  );
}

export interface Gate1ToleranceSimulatorProps {
  initialMissingRatePercent?: number;
  initialInvalidCodePercent?: number;
  initialHasSignOffApproval?: boolean;
  onSolved?: () => void;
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
  onSolved,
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
  const [submitted, setSubmitted] = useState(false);
  const [gateVerifyStatus, setGateVerifyStatus] = useState<
    "passed" | "blocked" | null
  >(null);

  const result = evaluateGate1Tolerance({
    missingRatePercent,
    invalidCodePercent,
    hasSignOffApproval,
  });

  function handleConfirmGate1() {
    setSubmitted(true);
    if (result.band === "green") {
      setGateVerifyStatus("passed");
      onSolved?.();
      return;
    }
    setGateVerifyStatus("blocked");
  }

  return (
    <section
      className={`lui-sim-card${className ? ` ${className}` : ""}`}
      aria-label="Inspektor Pemeriksaan Kualitas Tahap 1"
    >
      <div className="lui-sim-head">
        <div className="lui-sim-title-wrap">
          <span className="lui-sim-kicker lui-sim-kicker--lime">
            Pemeriksaan Kualitas
          </span>
          <h3 className="lui-sim-title">
            Inspektor Toleransi{" "}
            <GlossaryTermTrigger termId="GLOSS-12" term="Quality Gates (QG)" /> 1
          </h3>
        </div>
        {submitted ? (
          <span className={`lui-lamp-pill ${BAND_CLASS_MAP[result.band]}`}>
            {result.bandLabel}
          </span>
        ) : (
          <span className="lui-lamp-pill">
            Belum Dikunci
          </span>
        )}
      </div>

      <div className="lui-preset-row" aria-label="Contoh skenario pemeriksaan Gate 1">
        <button
          type="button"
          className="lui-preset-btn"
          onClick={() => {
            setMissingRatePercent(3);
            setInvalidCodePercent(2);
            setHasSignOffApproval(true);
            setSubmitted(false);
            setGateVerifyStatus(null);
          }}
        >
          Contoh Lampu Kuning (3% / 2%)
        </button>
        <button
          type="button"
          className="lui-preset-btn"
          onClick={() => {
            setMissingRatePercent(12);
            setInvalidCodePercent(8);
            setHasSignOffApproval(false);
            setSubmitted(false);
            setGateVerifyStatus(null);
          }}
        >
          Contoh Lampu Merah (12% / 8%)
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
            onChange={(event) => {
              setMissingRatePercent(Number(event.target.value));
              setSubmitted(false);
              setGateVerifyStatus(null);
            }}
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
            onChange={(event) => {
              setInvalidCodePercent(Number(event.target.value));
              setSubmitted(false);
              setGateVerifyStatus(null);
            }}
          />
        </label>

        <label className="lui-gate-checkbox">
          <input
            type="checkbox"
            checked={hasSignOffApproval}
            onChange={(event) => {
              setHasSignOffApproval(event.target.checked);
              setSubmitted(false);
              setGateVerifyStatus(null);
            }}
          />
          <span>
            Sudah ada persetujuan tertulis <strong>Sign-off Person</strong> (Walidata Pendukung)
          </span>
        </label>
      </div>

      {submitted ? (
        <>
          <div className="lui-gate-split">
            <article className={`lui-gate-verdict ${BAND_CLASS_MAP[result.band]}`}>
              <h4 className="lui-sim-subtitle">Aksi Wajib Gate 1 ({result.bandLabel})</h4>
              <p className="lui-verdict-text">{result.actionSummary}</p>
            </article>

            <aside
              className="lui-quarantine-box"
              aria-label="Catatan Koreksi Aturan Pemeriksaan"
            >
              <div className="lui-quarantine-head">
                <span className="lui-sim-kicker lui-sim-kicker--magenta">
                  Koreksi Pedoman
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
        </>
      ) : (
        <div className="lui-gate-split">
          <div className="lui-sim-subbox" aria-live="polite">
            <h4 className="lui-sim-subtitle">Ringkasan Parameter Gate 1</h4>
            <ul className="lui-sim-list">
              <li>
                <strong>Field wajib kosong / error:</strong> {result.missingRatePercent}%
              </li>
              <li>
                <strong>Kode referensi tidak baku:</strong> {result.invalidCodePercent}%
              </li>
              <li>
                <strong>Persetujuan Sign-off Person:</strong>{" "}
                {hasSignOffApproval ? "Sudah dicatat" : "Belum dicatat"}
              </li>
            </ul>
            <p className="lui-sim-note">
              Sesuaikan penggeser dan persetujuan di atas, lalu klik &ldquo;Kunci Keputusan Quality Gate&rdquo; untuk memeriksa apakah templat sudah memenuhi syarat Gate 1.
            </p>
          </div>

          <aside
            className="lui-quarantine-box"
            aria-label="Catatan Koreksi Aturan Pemeriksaan"
          >
            <div className="lui-quarantine-head">
              <span className="lui-sim-kicker lui-sim-kicker--magenta">
                Koreksi Pedoman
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
      )}

      <div className="lui-quick-actions">
        <button
          type="button"
          className={`lui-primary-btn${gateVerifyStatus === "passed" ? " is-completed" : ""}`}
          onClick={handleConfirmGate1}
        >
          {gateVerifyStatus === "passed"
            ? "Gate 1 Lampu Hijau Terverifikasi"
            : "Kunci Keputusan Quality Gate"}
        </button>
      </div>

      {gateVerifyStatus === "blocked" ? (
        <p className="lui-status-msg is-err" role="status">
          {result.band === "red"
            ? "Belum dapat lolos Gate 1 (Lampu Merah): kesalahan di atas 5% wajib menahan pengumpulan. Turunkan field kosong dan kode tak baku ke 0% serta centang persetujuan Sign-off Person."
            : "Belum dapat lolos Gate 1 (Lampu Kuning): masih ada kekosongan/kode tak baku atau persetujuan Sign-off Person belum dicatat. Pastikan keduanya 0% dan persetujuan Sign-off Person aktif."}
        </p>
      ) : null}
    </section>
  );
}

export interface RomantikGateSimulatorProps {
  initialTab?: "romantik" | "gate1";
  onSolved?: () => void;
  className?: string;
}

export function RomantikGateSimulator({
  initialTab = "romantik",
  onSolved,
  className,
}: RomantikGateSimulatorProps) {
  const [activeTab, setActiveTab] = useState<"romantik" | "gate1">(initialTab);

  return (
    <div className={`lui-ip04-shell${className ? ` ${className}` : ""}`}>
      <div className="lui-ip04-tabs" role="tablist" aria-label="Simulator Perencanaan dan Pemeriksaan Kualitas Data">
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "romantik"}
          className={`lui-ip04-tab${activeTab === "romantik" ? " is-active" : ""}`}
          onClick={() => setActiveTab("romantik")}
        >
          1. Pohon Keputusan ROMANTIK
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "gate1"}
          className={`lui-ip04-tab${activeTab === "gate1" ? " is-active" : ""}`}
          onClick={() => setActiveTab("gate1")}
        >
          2. Toleransi Pemeriksaan Kualitas
        </button>
      </div>

      {activeTab === "romantik" ? (
        <RomantikSimulator onSolved={onSolved} />
      ) : (
        <Gate1ToleranceSimulator onSolved={onSolved} />
      )}
    </div>
  );
}
