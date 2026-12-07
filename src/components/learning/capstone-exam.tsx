"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { submitCapstone3AAction } from "@/app/belajar/kapston/actions";
import { FtFpFrFeedbackCard } from "@/components/learning/ft-fp-fr-feedback";
import { GlossaryTermTrigger } from "@/components/learning/glossary-term";
import { SdiWorkflowRibbon } from "@/components/learning/sdi-workflow-ribbon";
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

export function CapstoneExam({
  initialPassed,
  initialAttempts,
  initialCompletedAtIso,
  opdName,
}: CapstoneExamProps) {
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

  const answeredCount = CAPSTONE_3A_DOSSIER.defects.filter(
    (d) =>
      Boolean(selectedEpss[d.defectId]) &&
      Boolean(selectedRemediation[d.defectId]),
  ).length;

  function persistOfflineCapstone(passed: boolean, nextAttempts: number, completedIso: string | null) {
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
    const submissions: CapstoneDefectSubmission[] =
      CAPSTONE_3A_DOSSIER.defects.map((defect) => ({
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
            ? `Status Lulus Tier 3A (${res.evaluation.score}/100) tersimpan. Jalur Karya Nyata Tier 3B (20 JP) terbuka.`
            : `Skor ${res.evaluation.score}/100 tersimpan (percobaan ke-${res.attempts}). Silakan perbaiki temuan dan kirim ulang.`,
        );
      } catch {
        setStatusMessage(
          `Skor ${localResult.score}/100 tersimpan secara luring di peramban ini.`,
        );
      }
    });
  }

  return (
    <div className="lui-cap-shell">
      <SdiWorkflowRibbon
        activeStage="Governance"
        activeRail="both"
        activeSubtask="Ujian Kapston Audit Cacat Tier 3A (State C: Tanpa Petunjuk Awal)"
      />

      <section
        className="lui-cap-panel"
        aria-label="Ujian Kapston Audit Cacat Data Tier 3A"
      >
        <div className="lui-cap-head">
          <div className="lui-cap-title-block">
            <div className="lui-catalog-kicker-row">
              <span className="lui-sim-kicker lui-sim-kicker--magenta">
                State C: Audit Mandiri Tanpa Petunjuk Awal
              </span>
              <span className="lui-meta-chip">{opdName}</span>
              <span className="lui-progress-pill">
                10 Cacat Tertanam (100 Poin, Batas Lulus &gt;= 75)
              </span>
              {passedState ? (
                <span className="lui-state-pill is-done">
                  Lulus Tier 3A
                </span>
              ) : null}
            </div>
            <h1 className="lui-catalog-title">
              Kapston Audit Cacat Berkas EPSS (Tier 3A)
            </h1>
            <p className="lui-catalog-desc">
              Periksa paket pengajuan Satu Data {CAPSTONE_3A_DOSSIER.opdName} di panel kiri secara
              mandiri, tentukan kode EPSS atau aturan yang dilanggar serta langkah perbaikannya
              pada 10 butir audit di panel kanan (referensi terbuka JA-01 sampai JA-07).
            </p>
          </div>

          <div className="lui-quick-actions">
            <Link className="lui-secondary-btn" href="/belajar">
              Katalog Modul
            </Link>
            <Link className="lui-secondary-btn" href="/alat-bantu">
              Buka Alat Bantu (JA-01..07)
            </Link>
          </div>
        </div>

        <div className="lui-sr-calm-note" role="note">
          <strong>Batas Isolasi Data Warga (UU 16/1997 Ps. 21 &amp; UU 27/2022 PDP):</strong>{" "}
          {CAPSTONE_3A_DOSSIER.privacyNotice}
          {attemptsCount > 0
            ? ` Riwayat percobaan tercatat: ${attemptsCount}x${
                completedAtIso ? " (sudah memenuhi ambang >= 75/100)." : "."
              }`
            : ""}
        </div>

        {statusMessage ? (
          <p
            className={`lui-status-msg ${passedState ? "is-ok" : "is-err"}`}
            role="status"
          >
            {statusMessage}
          </p>
        ) : null}

        <div className="lui-cap-grid">
          {/* Left Pane: Raw Synthetic OPD Artifact Dossier (Zero Upfront Hints) */}
          <article
            className="lui-cap-panel lui-cap-panel--card"
            aria-label="Berkas Dossier Sintetik OPD"
          >
            <div className="lui-sr-card-meta">
              <span className="lui-sim-kicker lui-sim-kicker--yellow">
                {CAPSTONE_3A_DOSSIER.opdName}
              </span>
              <span className="lui-meta-chip">
                {CAPSTONE_3A_DOSSIER.evaluationYearLabel}
              </span>
            </div>

            <h2 className="lui-sim-title">
              Paket Pengajuan Persiapan Satu Data ({CAPSTONE_3A_DOSSIER.artifactPreview.fileName})
            </h2>
            <p className="lui-sim-note">
              Format lampiran: {CAPSTONE_3A_DOSSIER.artifactPreview.formatLabel}
            </p>

            <div className="lui-cap-table-wrap">
              <table
                className="lui-cap-table"
                aria-label="Cuplikan berkas lampiran Dinas Koperasi Kabupaten M"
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

            <ul className="lui-sim-list" aria-label="Catatan proses berkas OPD">
              {CAPSTONE_3A_DOSSIER.artifactPreview.metadataNotes.map((note) => (
                <li key={note}>{note}</li>
              ))}
            </ul>

            <div className="lui-glossary-strip" aria-label="Rujukan istilah terbuka">
              <span className="lui-glossary-strip-label">Istilah terkait:</span>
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
          </article>

          {/* Right Pane: 10-Defect Independent Audit Form & FT+FP+FR Debrief */}
          <article
            className="lui-cap-panel"
            aria-label="Lembar Audit 10 Butir Cacat"
          >
            <div className="lui-sr-card-meta">
              <h2 className="lui-sim-title">
                Lembar Audit Mandiri ({answeredCount}/10 butir terisi)
              </h2>
              <span className="lui-meta-chip">10 Poin per Butir</span>
            </div>

            {evaluation ? (
              <div
                className={`lui-cap-score-banner${evaluation.passed ? "" : " is-fail"}`}
                role="status"
              >
                <strong>
                  Skor Akhir Tier 3A: {evaluation.score} / {evaluation.maxScore} (
                  {evaluation.passed
                    ? "Lulus Batas Terampil >= 75"
                    : "Belum Memenuhi Batas 75"}
                  )
                </strong>
                {evaluation.passed ? (
                  <Link className="lui-primary-btn" href="/alat-bantu">
                    Lanjut ke Bundel Karya Nyata Tier 3B (20 JP)
                  </Link>
                ) : null}
              </div>
            ) : null}

            {evaluation ? (
              <FtFpFrFeedbackCard
                payload={evaluation.summaryFeedback}
                jobAidCode="JA-07"
                jobAidHref="/alat-bantu"
              />
            ) : null}

            <div className="lui-slot-list">
              {CAPSTONE_3A_DOSSIER.defects.map((defect) => {
                const defectResult = evaluation?.defectResults.find(
                  (r) => r.defectId === defect.defectId,
                );
                return (
                  <div key={defect.defectId} className="lui-cap-defect-card">
                    <div className="lui-cap-defect-head">
                      <span className="lui-sim-kicker lui-sim-kicker--sky">
                        {defect.artifactSection}
                      </span>
                      {defectResult ? (
                        <span
                          className={`lui-state-pill ${
                            defectResult.pointsEarned === 10
                              ? "is-done"
                              : "is-in_progress"
                          }`}
                        >
                          {defectResult.pointsEarned}/{defectResult.maxPoints} poin
                        </span>
                      ) : null}
                    </div>

                    <p className="lui-cap-statement">{defect.rawStatement}</p>

                    <div className="lui-cap-select-row">
                      <label className="lui-cap-field">
                        <span className="lui-cap-field-label">
                          1. Identifikasi Kode EPSS / Aturan (5 poin)
                        </span>
                        <select
                          className="lui-cap-select"
                          value={selectedEpss[defect.defectId] ?? ""}
                          onChange={(event) => {
                            const val = event.target.value;
                            setSelectedEpss((prev) => ({
                              ...prev,
                              [defect.defectId]: val,
                            }));
                          }}
                        >
                          <option value="">-- Pilih indikator / aturan --</option>
                          {defect.epssOptions.map((opt) => (
                            <option key={opt.key} value={opt.key}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </label>

                      <label className="lui-cap-field">
                        <span className="lui-cap-field-label">
                          2. Langkah Perbaikan Konkret (5 poin)
                        </span>
                        <select
                          className="lui-cap-select"
                          value={selectedRemediation[defect.defectId] ?? ""}
                          onChange={(event) => {
                            const val = event.target.value;
                            setSelectedRemediation((prev) => ({
                              ...prev,
                              [defect.defectId]: val,
                            }));
                          }}
                        >
                          <option value="">-- Pilih langkah perbaikan --</option>
                          {defect.remediationOptions.map((opt) => (
                            <option key={opt.key} value={opt.key}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </label>
                    </div>

                    {defectResult ? (
                      <FtFpFrFeedbackCard
                        payload={defectResult.feedback}
                        jobAidCode={defectResult.linkedJobAid}
                        jobAidHref="/alat-bantu"
                      />
                    ) : null}
                  </div>
                );
              })}
            </div>

            <div className="lui-quick-actions">
              <button
                type="button"
                className="lui-primary-btn"
                disabled={answeredCount < 10 || isPending}
                onClick={handleSubmit}
              >
                {isPending
                  ? "Memeriksa Audit..."
                  : "Kirim Audit Kapston Tier 3A"}
              </button>
              {passedState ? (
                <Link className="lui-secondary-btn" href="/alat-bantu">
                  Menuju Bundel Karya Nyata Tier 3B
                </Link>
              ) : null}
            </div>
          </article>
        </div>
      </section>
    </div>
  );
}
