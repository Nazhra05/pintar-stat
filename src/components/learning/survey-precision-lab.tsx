"use client";

import { useState } from "react";
import { FtFpFrFeedbackCard } from "@/components/learning/ft-fp-fr-feedback";
import { GlossaryTermTrigger } from "@/components/learning/glossary-term";
import {
  BIG_DATA_533_CRITERIA,
  calculateYamaneSampleSize,
  classifyRseReliability,
  evaluateBigDataReadiness533,
  SURVEY_PRECISION_PRESETS,
  type BigData533Input,
} from "@/domain/learning/survey-bigdata";
import "./learning-ui.css";

export interface SurveyPrecisionLabProps {
  initialTab?: "yamane-rse" | "bigdata";
  onSolved?: () => void;
  className?: string;
}

export function SurveyPrecisionLab({
  initialTab = "yamane-rse",
  onSolved,
  className,
}: SurveyPrecisionLabProps) {
  const [activeTab, setActiveTab] = useState<"yamane-rse" | "bigdata">(initialTab);
  const [populationN, setPopulationN] = useState<string>("2400");
  const [marginOfError, setMarginOfError] = useState<string>("0.15");
  const [responseRate, setResponseRate] = useState<string>("0.90");
  const [estimate, setEstimate] = useState<string>("18500000");
  const [standardError, setStandardError] = useState<string>("7200000");

  const [bigDataInput, setBigDataInput] = useState<BigData533Input>({
    hasFormalPolicy: false,
    hasTechnicalSop: false,
    hasDedicatedTeam: false,
    hasQualityEvaluation: false,
    hasPublicOutputAndReview: false,
  });
  const [yamaneVerifyStatus, setYamaneVerifyStatus] = useState<
    "passed" | "needs-fix" | null
  >(null);
  const [bigDataVerifyStatus, setBigDataVerifyStatus] = useState<
    "passed" | "needs-fix" | null
  >(null);

  const parsedN = populationN.trim() === "" ? Number.NaN : Number(populationN);
  const parsedE = marginOfError.trim() === "" ? Number.NaN : Number(marginOfError);
  const parsedR = responseRate.trim() === "" ? Number.NaN : Number(responseRate);
  const parsedEstimate = estimate.trim() === "" ? Number.NaN : Number(estimate);
  const parsedSe = standardError.trim() === "" ? Number.NaN : Number(standardError);

  const yamaneResult = calculateYamaneSampleSize({
    populationN: parsedN,
    marginOfError: parsedE,
    responseRate: parsedR,
  });

  const rseResult = classifyRseReliability({
    estimate: parsedEstimate,
    standardError: parsedSe,
  });

  const bigDataResult = evaluateBigDataReadiness533(bigDataInput);

  function applyPreset(presetId: string) {
    const preset = SURVEY_PRECISION_PRESETS.find((p) => p.presetId === presetId);
    if (!preset) return;
    setPopulationN(String(preset.populationN));
    setMarginOfError(String(preset.marginOfError));
    setResponseRate(String(preset.responseRate));
    setEstimate(String(preset.estimate));
    setStandardError(String(preset.standardError));
    setYamaneVerifyStatus(null);
  }

  function toggleBigDataField(key: keyof BigData533Input) {
    setBigDataVerifyStatus(null);
    setBigDataInput((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  }

  function handleVerifyYamaneRse() {
    const yamaneValid = yamaneResult.ok && !yamaneResult.isHighMarginWarning;
    const rseValid = rseResult.ok && rseResult.tier === "aman";
    if (yamaneValid && rseValid) {
      setYamaneVerifyStatus("passed");
      if (initialTab === "yamane-rse") {
        onSolved?.();
      }
      return;
    }
    setYamaneVerifyStatus("needs-fix");
  }

  function handleVerifyBigData() {
    if (bigDataResult.isEligibleLevel3Plus) {
      setBigDataVerifyStatus("passed");
      if (initialTab === "bigdata") {
        onSolved?.();
      }
      return;
    }
    setBigDataVerifyStatus("needs-fix");
  }

  const bigDataFieldMap: ReadonlyArray<{
    key: keyof BigData533Input;
    order: number;
    title: string;
    description: string;
  }> = [
    { key: "hasFormalPolicy", ...BIG_DATA_533_CRITERIA[0] },
    { key: "hasTechnicalSop", ...BIG_DATA_533_CRITERIA[1] },
    { key: "hasDedicatedTeam", ...BIG_DATA_533_CRITERIA[2] },
    { key: "hasQualityEvaluation", ...BIG_DATA_533_CRITERIA[3] },
    { key: "hasPublicOutputAndReview", ...BIG_DATA_533_CRITERIA[4] },
  ];

  return (
    <div className={`lui-ip04-shell${className ? ` ${className}` : ""}`}>
      <div
        className="lui-ip04-tabs"
        role="tablist"
        aria-label="Lab Desain Survei dan Kelayakan Data Besar (Big Data)"
      >
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "yamane-rse"}
          className={`lui-ip04-tab${activeTab === "yamane-rse" ? " is-active" : ""}`}
          onClick={() => setActiveTab("yamane-rse")}
        >
          1. Kalkulator Yamane (1967) & RSE
        </button>
        <button
          type="button"
          role="tab"
          aria-selected={activeTab === "bigdata"}
          className={`lui-ip04-tab${activeTab === "bigdata" ? " is-active" : ""}`}
          onClick={() => setActiveTab("bigdata")}
        >
          2. Kelayakan Data Besar (Big Data)
        </button>
      </div>

      {activeTab === "yamane-rse" ? (
        <section
          className="lui-sim-card"
          aria-label="Kalkulator Sampel Yamane dan Keandalan Estimasi Survei"
        >
          <div className="lui-sim-head">
            <div className="lui-sim-title-wrap">
              <span className="lui-sim-kicker lui-sim-kicker--sky">
                Materi Tambahan (Khusus Survei)
              </span>
              <h3 className="lui-sim-title">
                Ukuran Sampel Yamane (1967) & Presisi{" "}
                <GlossaryTermTrigger termId="GLOSS-03" term="Metadata Statistik" />
              </h3>
            </div>
            {rseResult.ok ? (
              <span
                className={`lui-lamp-pill ${
                  rseResult.tier === "aman"
                    ? "is-green"
                    : rseResult.tier === "hati_hati"
                      ? "is-yellow"
                      : "is-red"
                }`}
              >
                RSE {rseResult.rsePercent}%: {rseResult.tierLabel}
              </span>
            ) : (
              <span className="lui-lamp-pill is-red">Input Presisi Tidak Valid</span>
            )}
          </div>

          <div className="lui-preset-row" aria-label="Prasetel kasus survei OPD">
            {SURVEY_PRECISION_PRESETS.map((preset) => (
              <button
                key={preset.presetId}
                type="button"
                className="lui-preset-btn"
                onClick={() => applyPreset(preset.presetId)}
              >
                {preset.label}
              </button>
            ))}
          </div>

          <div className="lui-dual-verdict">
            <div className="lui-gate-controls">
              <p className="lui-verdict-code">Bagian A: Rumus Baku Yamane n0 = N / (1 + N x e^2)</p>

              <label className="lui-field-group">
                <span className="lui-gate-label">
                  Populasi Sasaran <strong>N</strong> (unit)
                </span>
                <input
                  type="number"
                  min={1}
                  step={1}
                  className="lui-number-input"
                  value={populationN}
                  onChange={(e) => {
                    setPopulationN(e.target.value);
                    setYamaneVerifyStatus(null);
                  }}
                />
              </label>

              <label className="lui-field-group">
                <span className="lui-gate-label">
                  Batas Toleransi Kesalahan <strong>e</strong> (0 &lt; e &lt; 1, lazim 0.05)
                </span>
                <input
                  type="number"
                  min={0.001}
                  max={0.999}
                  step={0.01}
                  className="lui-number-input"
                  value={marginOfError}
                  onChange={(e) => {
                    setMarginOfError(e.target.value);
                    setYamaneVerifyStatus(null);
                  }}
                />
              </label>

              <label className="lui-field-group">
                <span className="lui-gate-label">
                  Perkiraan Tingkat Respons <strong>r</strong> (0 &lt; r &lt;= 1, misal 0.90)
                </span>
                <input
                  type="number"
                  min={0.1}
                  max={1}
                  step={0.05}
                  className="lui-number-input"
                  value={responseRate}
                  onChange={(e) => {
                    setResponseRate(e.target.value);
                    setYamaneVerifyStatus(null);
                  }}
                />
              </label>

              {yamaneResult.ok ? (
                <div className="lui-verdict-box is-highlight-sky">
                  <span className="lui-verdict-code">Hasil Ukuran Sampel</span>
                  <p className="lui-verdict-status">
                    n0 = {yamaneResult.baseSampleSize} | n akhir ={" "}
                    {yamaneResult.adjustedSampleSize} responden
                  </p>
                  <p className="lui-verdict-text">
                    Tanpa pembulatan: {yamaneResult.unroundedSampleSize} (fraksi sampel{" "}
                    {yamaneResult.samplingFractionPercent}% dari N={yamaneResult.populationN}).
                  </p>
                </div>
              ) : (
                <p className="lui-status-msg is-err" role="alert">
                  {yamaneResult.error}
                </p>
              )}
            </div>

            <div className="lui-gate-controls">
              <p className="lui-verdict-code">Bagian B: Klasifikasi Relative Standard Error (RSE)</p>

              <label className="lui-field-group">
                <span className="lui-gate-label">
                  Nilai Estimasi Survei (rata-rata / total tertimbang)
                </span>
                <input
                  type="number"
                  min={0.01}
                  step="any"
                  className="lui-number-input"
                  value={estimate}
                  onChange={(e) => {
                    setEstimate(e.target.value);
                    setYamaneVerifyStatus(null);
                  }}
                />
              </label>

              <label className="lui-field-group">
                <span className="lui-gate-label">
                  Standard Error (<strong>SE</strong>)
                </span>
                <input
                  type="number"
                  min={0}
                  step="any"
                  className="lui-number-input"
                  value={standardError}
                  onChange={(e) => {
                    setStandardError(e.target.value);
                    setYamaneVerifyStatus(null);
                  }}
                />
              </label>

              {rseResult.ok ? (
                <div
                  className={`lui-gate-verdict ${
                    rseResult.tier === "aman"
                      ? "is-green"
                      : rseResult.tier === "hati_hati"
                        ? "is-yellow"
                        : "is-red"
                  }`}
                >
                  <span className="lui-verdict-code">Status Keandalan RSE</span>
                  <p className="lui-verdict-status">
                    RSE = {rseResult.rsePercent}% ({rseResult.tierLabel})
                  </p>
                  <p className="lui-verdict-text">
                    Selang Kepercayaan 95%: [{rseResult.ci95Lower} sampai{" "}
                    {rseResult.ci95Upper}]. Ambang: &lt;=25% Aman | 25-50% Hati-hati | &gt;50%
                    Tidak Andal.
                  </p>
                </div>
              ) : (
                <p className="lui-status-msg is-err" role="alert">
                  {rseResult.error}
                </p>
              )}
            </div>
          </div>

          {yamaneResult.ok ? (
            <FtFpFrFeedbackCard payload={yamaneResult.feedback} jobAidCode="JA-01" />
          ) : null}

          {rseResult.ok ? (
            <FtFpFrFeedbackCard payload={rseResult.feedback} jobAidCode="JA-03" />
          ) : null}

          <div className="lui-quick-actions">
            <button
              type="button"
              className={`lui-primary-btn${yamaneVerifyStatus === "passed" ? " is-completed" : ""}`}
              onClick={handleVerifyYamaneRse}
            >
              {yamaneVerifyStatus === "passed"
                ? "Rancangan Sampel & Presisi Terverifikasi"
                : "Verifikasi Sampel & Presisi RSE"}
            </button>
          </div>

          {yamaneVerifyStatus === "needs-fix" ? (
            <p className="lui-status-msg is-err" role="status">
              Pastikan batas kesalahan (e) maksimal 10% dan tingkat RSE berada di kategori Aman (maksimal 25%) sebelum melanjutkan.
            </p>
          ) : null}

          {yamaneVerifyStatus === "passed" && initialTab !== "yamane-rse" ? (
            <p className="lui-status-msg" role="status">
              Simulasi Yamane &amp; RSE berhasil diverifikasi sebagai latihan tambahan. Untuk menyelesaikan unit ini, buka dan selesaikan tab 2. Kelayakan Data Besar (Big Data).
            </p>
          ) : null}
        </section>
      ) : (
        <section
          className="lui-sim-card"
          aria-label="Audit 5 Syarat Kelayakan Data Besar (Big Data)"
        >
          <div className="lui-sim-head">
            <div className="lui-sim-title-wrap">
              <span className="lui-sim-kicker lui-sim-kicker--yellow">
                Kelayakan Data Besar (Big Data)
              </span>
              <h3 className="lui-sim-title">
                Pemeriksa 5 Syarat Kumulatif Kesiapan Big Data
              </h3>
            </div>
            <span
              className={`lui-lamp-pill ${
                bigDataResult.isEligibleLevel3Plus
                  ? "is-green"
                  : bigDataResult.metCount >= 2
                    ? "is-yellow"
                    : "is-red"
              }`}
            >
              {bigDataResult.metCount}/5 Syarat Terpenuhi (Maks. Level{" "}
              {bigDataResult.maxRealisticLevel})
            </span>
          </div>

          <div className="lui-toggle-grid">
            {bigDataFieldMap.map((item) => {
              const checked = bigDataInput[item.key];
              return (
                <div key={item.key} className="lui-toggle-row">
                  <div className="lui-toggle-copy">
                    <strong>
                      {item.order}. {item.title}
                    </strong>
                    <span>{item.description}</span>
                  </div>
                  <div className="lui-bool-group">
                    <button
                      type="button"
                      className={`lui-bool-btn${checked ? " is-selected" : ""}`}
                      aria-pressed={checked}
                      onClick={() => {
                        if (!checked) toggleBigDataField(item.key);
                      }}
                    >
                      Tersedia
                    </button>
                    <button
                      type="button"
                      className={`lui-bool-btn${!checked ? " is-selected" : ""}`}
                      aria-pressed={!checked}
                      onClick={() => {
                        if (checked) toggleBigDataField(item.key);
                      }}
                    >
                      Belum Ada
                    </button>
                  </div>
                </div>
              );
            })}
          </div>

          <FtFpFrFeedbackCard payload={bigDataResult.feedback} jobAidCode="JA-07" />

          <div className="lui-quick-actions">
            <button
              type="button"
              className={`lui-primary-btn${bigDataVerifyStatus === "passed" ? " is-completed" : ""}`}
              onClick={handleVerifyBigData}
            >
              {bigDataVerifyStatus === "passed"
                ? "5 Syarat Big Data Terverifikasi"
                : "Verifikasi 5 Syarat Kesiapan Big Data"}
            </button>
          </div>

          {bigDataVerifyStatus === "needs-fix" ? (
            <p className="lui-status-msg is-err" role="status">
              Kelima syarat kumulatif Big Data harus berstatus Tersedia sebelum memenuhi ambang verifikasi.
            </p>
          ) : null}

          {bigDataVerifyStatus === "passed" && initialTab !== "bigdata" ? (
            <p className="lui-status-msg" role="status">
              Audit 5 syarat Big Data berhasil diverifikasi sebagai latihan tambahan. Untuk menyelesaikan unit ini, buka dan selesaikan tab 1. Kalkulator Yamane (1967) &amp; RSE.
            </p>
          ) : null}
        </section>
      )}
    </div>
  );
}
