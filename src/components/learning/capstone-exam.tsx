"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { submitCapstone3AAction } from "@/app/belajar/kapston/actions";
import { FtFpFrFeedbackCard } from "@/components/learning/ft-fp-fr-feedback";
import { GlossaryTermTrigger } from "@/components/learning/glossary-term";
import { FocusHeader } from "@/components/shell/focus-header";
import {
  CAPSTONE_3A_DOSSIER,
  evaluateCapstone3A,
  type CapstoneDefectSubmission,
  type CapstoneEvaluationResult,
} from "@/domain/assessment/capstone-3a";
import { createLocalLearningStore } from "@/infrastructure/offline/local-store";
import "./learning-ui.css";

export interface CapstoneExamProps {
  initialPassed: boolean;
  initialAttempts: number;
  initialCompletedAtIso: string | null;
  opdName: string;
}

type MobilePane = "dossier" | "audit";

export function CapstoneExam({
  initialPassed,
  initialAttempts,
  initialCompletedAtIso,
  opdName,
}: CapstoneExamProps) {
  const defects = CAPSTONE_3A_DOSSIER.defects;
  const totalDefects = defects.length;

  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [mobilePane, setMobilePane] = useState<MobilePane>("audit");
  const [selectedEpss, setSelectedEpss] = useState<Record<string, string>>({});
  const [selectedRemediation, setSelectedRemediation] = useState<
    Record<string, string>
  >({});
  const [evaluation, setEvaluation] = useState<CapstoneEvaluationResult | null>(
    null,
  );
  const [passedState, setPassedState] = useState<boolean>(initialPassed);
  const [attemptsCount, setAttemptsCount] = useState<number>(initialAttempts);
  const [completedAtIso, setCompletedAtIso] = useState<string | null>(
    initialCompletedAtIso,
  );
  const [statusMessage, setStatusMessage] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const answeredCount = defects.filter(
    (d) =>
      Boolean(selectedEpss[d.defectId]) &&
      Boolean(selectedRemediation[d.defectId]),
  ).length;

  const activeDefect = defects[activeIndex] ?? defects[0]!;
  const activeResult = evaluation?.defectResults.find(
    (r) => r.defectId === activeDefect.defectId,
  );

  function persistOfflineCapstone(
    passed: boolean,
    nextAttempts: number,
    completedIso: string | null,
  ) {
    try {
      const store = createLocalLearningStore(window.localStorage);
      const current = store.load();
      const filtered = current.moduleProgress.filter(
        (row) => !(row.moduleId === "TIER-3A" && row.unitId === "capstone-3a"),
      );
      filtered.push({
        moduleId: "TIER-3A",
        unitId: "capstone-3a",
        status: passed ? "completed" : "in_progress",
        attempts: nextAttempts,
        completedAt: completedIso,
      });
      store.save({
        ...current,
        moduleProgress: filtered,
      });
    } catch {
      // Ignore storage errors
    }
  }

  function handleSubmit() {
    const submissions: CapstoneDefectSubmission[] = defects.map((defect) => ({
      defectId: defect.defectId,
      epssKey: selectedEpss[defect.defectId] ?? "",
      remediationKey: selectedRemediation[defect.defectId] ?? "",
    }));

    const localResult = evaluateCapstone3A(submissions);
    setEvaluation(localResult);
    const localNextAttempts = attemptsCount + 1;
    const localCompletedIso = localResult.passed
      ? new Date().toISOString()
      : completedAtIso;

    if (localResult.passed) {
      setPassedState(true);
      setCompletedAtIso(localCompletedIso);
    }
    setAttemptsCount(localNextAttempts);
    persistOfflineCapstone(
      localResult.passed || passedState,
      localNextAttempts,
      localCompletedIso,
    );

    startTransition(async () => {
      try {
        const res = await submitCapstone3AAction({ submissions });
        setEvaluation(res.evaluation);
        setAttemptsCount(res.attempts);
        if (res.evaluation.passed) {
          setPassedState(true);
        }
        setCompletedAtIso(res.completedAtIso);
        persistOfflineCapstone(
          res.evaluation.passed || passedState,
          res.attempts,
          res.completedAtIso,
        );
        setStatusMessage(
          res.evaluation.passed
            ? `Skor ${res.evaluation.score}/100 tersimpan. Ujian Audit Kasus dinyatakan lulus dan siap melanjutkan Paket Dokumen Kerja (20 JP).`
            : `Skor ${res.evaluation.score}/100 tersimpan (percobaan ke-${res.attempts}). Silakan periksa umpan balik tiap temuan lalu kirim ulang.`,
        );
      } catch {
        setStatusMessage(
          `Skor ${localResult.score}/100 tersimpan secara luring di perangkat ini.`,
        );
      }
    });
  }

  return (
    <div className="ps-player-shell">
      <FocusHeader
        backHref="/belajar"
        backLabel="Keluar"
        currentStep={activeIndex + 1}
        totalSteps={totalDefects}
        stepLabel={`${answeredCount} dari ${totalDefects} temuan terisi`}
        rightSlot={
          passedState ? (
            <span className="ps-pill ps-pill--lime">LULUS</span>
          ) : null
        }
      />

      <main className="ps-audit-main" aria-label="Ujian Audit Kasus">
        <div className="ps-audit-header">
          <div className="ps-audit-header-copy">
            <div className="ps-flashcard-pills">
              <span className="ps-pill ps-pill--magenta">UJIAN AUDIT KASUS</span>
              <span className="ps-pill ps-pill--soft">{opdName}</span>
              <span className="ps-pill ps-pill--soft">Batas Lulus &gt;= 75</span>
            </div>
            <h1 className="ps-sr-title">Ujian Audit Kasus Data</h1>
            <p className="ps-sr-sub">
              Periksa berkas simulasi pengajuan data OPD, lalu tentukan aturan yang dilanggar serta
              langkah perbaikan pada 10 temuan secara berurutan.
              {attemptsCount > 0
                ? ` Riwayat percobaan: ${attemptsCount}x${
                    completedAtIso ? " (sudah memenuhi syarat lulus)." : "."
                  }`
                : ""}
            </p>
          </div>
        </div>

        <div className="ps-audit-privacy-bar" role="note">
          <p className="ps-audit-privacy-text">
            Data kasus di bawah sepenuhnya simulasi (bukan data warga asli). Anda bebas membuka
            Alat Kerja sebagai rujukan.
          </p>
          <Link
            className="ps-btn ps-btn--secondary ps-btn--sm"
            href="/alat-bantu"
            target="_blank"
            rel="noreferrer"
          >
            Buka Alat Kerja
            <span className="ps-btn-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>

        {statusMessage ? (
          <p
            className={`ps-player-status ${passedState ? "is-ok" : "is-err"}`}
            role="status"
          >
            {statusMessage}
          </p>
        ) : null}

        {/* Mobile Tab Switcher (< 1024px) */}
        <div className="ps-audit-mobile-tabs" role="tablist" aria-label="Tampilan Ujian Audit">
          <div className="ps-seg-tabs ps-audit-mobile-track">
            <button
              type="button"
              role="tab"
              aria-selected={mobilePane === "dossier"}
              className="ps-seg-tab"
              onClick={() => setMobilePane("dossier")}
            >
              Lihat Berkas
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={mobilePane === "audit"}
              className="ps-seg-tab"
              onClick={() => setMobilePane("audit")}
            >
              Form Audit ({answeredCount}/{totalDefects})
            </button>
          </div>
        </div>

        <div className="ps-audit-grid">
          {/* Left Pane: Sticky Synthetic OPD Dossier */}
          <article
            className={`ps-audit-dossier${mobilePane === "dossier" ? " is-mobile-active" : ""}`}
            aria-label="Berkas simulasi pengajuan data OPD"
          >
            <div className="ps-flashcard-meta">
              <span className="ps-pill ps-pill--yellow">BERKAS SIMULASI OPD</span>
              <span className="ps-pill ps-pill--soft">
                {CAPSTONE_3A_DOSSIER.evaluationYearLabel}
              </span>
            </div>

            <h2 className="ps-audit-dossier-title">
              {CAPSTONE_3A_DOSSIER.opdName}
            </h2>
            <p className="ps-audit-dossier-file">
              Berkas: <strong>{CAPSTONE_3A_DOSSIER.artifactPreview.fileName}</strong> (
              {CAPSTONE_3A_DOSSIER.artifactPreview.formatLabel})
            </p>

            <div className="lui-cap-table-wrap">
              <table
                className="lui-cap-table"
                aria-label="Cuplikan berkas lampiran simulasi OPD"
              >
                <thead>
                  <tr>
                    {CAPSTONE_3A_DOSSIER.artifactPreview.headers.map((header) => (
                      <th key={header} scope="col">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {CAPSTONE_3A_DOSSIER.artifactPreview.rows.map((row, rowIdx) => (
                    <tr key={`cap-row-${rowIdx}`}>
                      {row.map((cell, cellIdx) =>
                        cellIdx === 0 ? (
                          <th key={`cell-${rowIdx}-${cellIdx}`} scope="row">
                            {cell}
                          </th>
                        ) : (
                          <td key={`cell-${rowIdx}-${cellIdx}`}>{cell}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div className="ps-audit-notes-box">
              <h3 className="ps-audit-notes-title">Catatan Proses Berkas</h3>
              <ul className="lui-sim-list" aria-label="Catatan proses berkas OPD">
                {CAPSTONE_3A_DOSSIER.artifactPreview.metadataNotes.map((note) => (
                  <li key={note}>{note}</li>
                ))}
              </ul>
            </div>

            <div className="ps-glossary-box" aria-label="Rujukan istilah terbuka">
              <span className="ps-glossary-label">Istilah penting</span>
              <div className="ps-glossary-chips">
                <GlossaryTermTrigger termId="GLOSS-02">
                  Standar Data Statistik
                </GlossaryTermTrigger>
                <GlossaryTermTrigger termId="GLOSS-12">
                  Quality Gates
                </GlossaryTermTrigger>
                <GlossaryTermTrigger termId="GLOSS-13">
                  Statistical Disclosure Control
                </GlossaryTermTrigger>
              </div>
            </div>
          </article>

          {/* Right Pane: 1-of-10 Numbered Audit Navigator + Active Finding Card */}
          <section
            className={`ps-audit-form-pane${mobilePane === "audit" ? " is-mobile-active" : ""}`}
            aria-label="Lembar audit 10 temuan"
          >
            {evaluation ? (
              <div className="ps-audit-result-stack">
                <div
                  className={`ps-audit-score-banner${evaluation.passed ? " is-pass" : " is-fail"}`}
                  role="status"
                >
                  <div className="ps-audit-score-copy">
                    <span
                      className={`ps-pill ${
                        evaluation.passed ? "ps-pill--lime" : "ps-pill--dark"
                      }`}
                    >
                      {evaluation.passed ? "MEMENUHI SYARAT LULUS" : "PERLU DIPERBAIKI"}
                    </span>
                    <strong className="ps-audit-score-headline">
                      Skor Audit Anda: {evaluation.score} dari {evaluation.maxScore}
                    </strong>
                    <span className="ps-audit-score-sub">
                      {evaluation.passed
                        ? "Skor memenuhi batas lulus (>= 75). Anda siap mengemas Paket Dokumen Kerja (20 JP)."
                        : "Ambang lulus adalah 75 dari 100. Klik nomor temuan 01 sampai 10 di bawah untuk melihat rincian perbaikan."}
                    </span>
                  </div>
                  {evaluation.passed ? (
                    <Link className="ps-btn" href="/alat-bantu">
                      Lanjut ke Paket Dokumen Kerja (20 JP)
                      <span className="ps-btn-arrow" aria-hidden="true">
                        ↗
                      </span>
                    </Link>
                  ) : null}
                </div>

                <FtFpFrFeedbackCard
                  payload={evaluation.summaryFeedback}
                  jobAidHref="/alat-bantu"
                />
              </div>
            ) : null}

            {/* 1..10 Numbered Navigator Strip */}
            <nav
              className="ps-audit-nav-strip"
              aria-label="Navigasi temuan audit 01 sampai 10"
            >
              {defects.map((defect, index) => {
                const isActive = index === activeIndex;
                const isFilled =
                  Boolean(selectedEpss[defect.defectId]) &&
                  Boolean(selectedRemediation[defect.defectId]);
                const result = evaluation?.defectResults.find(
                  (r) => r.defectId === defect.defectId,
                );

                let stateClass = "";
                if (isActive) {
                  stateClass = " is-active";
                } else if (result) {
                  if (result.pointsEarned === 10) {
                    stateClass = " is-correct";
                  } else if (result.pointsEarned > 0) {
                    stateClass = " is-partial";
                  } else {
                    stateClass = " is-wrong";
                  }
                } else if (isFilled) {
                  stateClass = " is-answered";
                }

                return (
                  <button
                    key={defect.defectId}
                    type="button"
                    className={`ps-audit-nav-pill${stateClass}`}
                    aria-current={isActive ? "step" : undefined}
                    aria-label={`Temuan ${index + 1}${isFilled ? " sudah diisi" : " belum diisi"}`}
                    onClick={() => setActiveIndex(index)}
                  >
                    {String(index + 1).padStart(2, "0")}
                  </button>
                );
              })}
            </nav>

            {/* Single Active Finding Card */}
            <article className="ps-audit-card" aria-label={`Temuan ${activeIndex + 1} dari ${totalDefects}`}>
              <div className="ps-flashcard-meta">
                <div className="ps-flashcard-pills">
                  <span className="ps-pill ps-pill--sky">
                    TEMUAN {String(activeIndex + 1).padStart(2, "0")} DARI {totalDefects}
                  </span>
                  <span className="ps-pill ps-pill--soft">
                    {activeDefect.artifactSection}
                  </span>
                </div>
                {activeResult ? (
                  <span
                    className={`ps-pill ${
                      activeResult.pointsEarned === 10
                        ? "ps-pill--lime"
                        : activeResult.pointsEarned > 0
                          ? "ps-pill--yellow"
                          : "ps-pill--dark"
                    }`}
                  >
                    {activeResult.pointsEarned}/{activeResult.maxPoints} poin
                  </span>
                ) : (
                  <span className="ps-audit-points-hint">10 poin</span>
                )}
              </div>

              <p className="ps-audit-statement">{activeDefect.rawStatement}</p>

              <div className="ps-audit-fields">
                <label className="ps-audit-field">
                  <span className="ps-audit-field-label">
                    1. Aturan atau prinsip apa yang dilanggar? (5 poin)
                  </span>
                  <select
                    className="ps-audit-select"
                    value={selectedEpss[activeDefect.defectId] ?? ""}
                    onChange={(event) => {
                      const val = event.target.value;
                      setSelectedEpss((prev) => ({
                        ...prev,
                        [activeDefect.defectId]: val,
                      }));
                    }}
                  >
                    <option value="">-- Pilih indikator EPSS atau aturan --</option>
                    {activeDefect.epssOptions.map((opt) => (
                      <option key={opt.key} value={opt.key}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>

                <label className="ps-audit-field">
                  <span className="ps-audit-field-label">
                    2. Langkah perbaikan apa yang paling tepat? (5 poin)
                  </span>
                  <select
                    className="ps-audit-select"
                    value={selectedRemediation[activeDefect.defectId] ?? ""}
                    onChange={(event) => {
                      const val = event.target.value;
                      setSelectedRemediation((prev) => ({
                        ...prev,
                        [activeDefect.defectId]: val,
                      }));
                    }}
                  >
                    <option value="">-- Pilih langkah perbaikan --</option>
                    {activeDefect.remediationOptions.map((opt) => (
                      <option key={opt.key} value={opt.key}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                </label>
              </div>

              {activeResult ? (
                <FtFpFrFeedbackCard
                  payload={activeResult.feedback}
                  jobAidHref="/alat-bantu"
                />
              ) : null}

              <div className="ps-audit-card-foot">
                <button
                  type="button"
                  className="ps-btn ps-btn--secondary"
                  disabled={activeIndex === 0}
                  onClick={() => setActiveIndex((prev) => Math.max(0, prev - 1))}
                >
                  ← Temuan Sebelumnya
                </button>

                {activeIndex + 1 < totalDefects ? (
                  <button
                    type="button"
                    className="ps-btn"
                    onClick={() =>
                      setActiveIndex((prev) => Math.min(totalDefects - 1, prev + 1))
                    }
                  >
                    Temuan Berikutnya →
                  </button>
                ) : (
                  <button
                    type="button"
                    className="ps-btn"
                    disabled={answeredCount < totalDefects || isPending}
                    onClick={handleSubmit}
                  >
                    {isPending
                      ? "Memeriksa Audit..."
                      : `Kirim Hasil Audit (${answeredCount}/${totalDefects})`}
                  </button>
                )}
              </div>

              {answeredCount === totalDefects && activeIndex + 1 < totalDefects ? (
                <div className="ps-audit-ready-bar">
                  <span>Semua 10 temuan sudah terisi dan siap diperiksa.</span>
                  <button
                    type="button"
                    className="ps-btn ps-btn--sm"
                    disabled={isPending}
                    onClick={handleSubmit}
                  >
                    {isPending
                      ? "Memeriksa Audit..."
                      : `Kirim Hasil Audit (${answeredCount}/${totalDefects})`}
                  </button>
                </div>
              ) : null}

              {activeIndex + 1 === totalDefects && answeredCount < totalDefects ? (
                <p className="ps-audit-missing-hint">
                  Lengkapi seluruh 10 temuan terlebih dahulu ({totalDefects - answeredCount} temuan
                  belum terisi). Klik nomor yang belum berwarna hijau di atas.
                </p>
              ) : null}
            </article>
          </section>
        </div>
      </main>
    </div>
  );
}
