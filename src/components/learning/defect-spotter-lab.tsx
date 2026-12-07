"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { FtFpFrFeedbackCard } from "@/components/learning/ft-fp-fr-feedback";
import { GlossaryTermTrigger } from "@/components/learning/glossary-term";
import {
  DEFAULT_DEFECT_LAB,
  DEFECT_VIOLATION_OPTIONS,
  buildCleanCsv,
  computeLabScore,
  evaluateDefectTag,
  type DefectLabScenario,
  type DefectLabScore,
  type DefectSubmission,
  type DefectViolationTag,
} from "@/domain/learning/defect-lab";
import type { FeedbackPayload } from "@/domain/curriculum/types";
import "./lab-engines.css";

export interface DefectSpotterLabProps {
  lab?: DefectLabScenario;
  onScoreChange?: (score: DefectLabScore) => void;
  onSolved?: () => void;
  className?: string;
}

export function DefectSpotterLab({
  lab = DEFAULT_DEFECT_LAB,
  onScoreChange,
  onSolved,
  className,
}: DefectSpotterLabProps) {
  const [activeTabId, setActiveTabId] = useState<string>(
    lab.tabs[0]?.tabId ?? "tab-dinkes",
  );
  const [selectedTargetId, setSelectedTargetId] = useState<string>(
    lab.targets[0]?.targetId ?? "",
  );
  const [submissions, setSubmissions] = useState<DefectSubmission[]>([]);
  const [latestFeedback, setLatestFeedback] = useState<{
    targetId: string;
    payload: FeedbackPayload;
    jobAidCode: string;
  } | null>(null);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);

  const previewBtnRef = useRef<HTMLButtonElement>(null);
  const closeModalBtnRef = useRef<HTMLButtonElement>(null);
  const tabBtnRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const targetBtnRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const hasNotifiedSolvedRef = useRef(false);

  const activeTab =
    lab.tabs.find((tab) => tab.tabId === activeTabId) ?? lab.tabs[0];
  const selectedTarget = lab.targets.find(
    (item) => item.targetId === selectedTargetId,
  );

  const resolvedIds = new Set(
    submissions.filter((sub) => sub.isCorrect).map((sub) => sub.targetId),
  );
  const score = computeLabScore(lab, submissions);
  const cleanCsv = buildCleanCsv(lab, resolvedIds);

  useEffect(() => {
    if (!isPreviewOpen) return;
    closeModalBtnRef.current?.focus();

    function handleEscape(event: globalThis.KeyboardEvent) {
      if (event.key === "Escape") {
        setIsPreviewOpen(false);
        previewBtnRef.current?.focus();
      }
    }

    document.addEventListener("keydown", handleEscape);
    return () => document.removeEventListener("keydown", handleEscape);
  }, [isPreviewOpen]);

  function registerTargetRef(targetId: string) {
    return (el: HTMLButtonElement | null) => {
      if (el) {
        targetBtnRefs.current.set(targetId, el);
      } else {
        targetBtnRefs.current.delete(targetId);
      }
    };
  }

  function handleTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const nextTab = lab.tabs[(index + delta + lab.tabs.length) % lab.tabs.length];
    if (nextTab) {
      setActiveTabId(nextTab.tabId);
      tabBtnRefs.current.get(nextTab.tabId)?.focus();
    }
  }

  function handleTargetArrowNav(
    event: KeyboardEvent<HTMLButtonElement>,
    currentTargetId: string,
  ) {
    const visibleTargetIds: string[] = [];
    for (const row of activeTab?.rows ?? []) {
      for (const cell of row.cells) {
        if (cell.targetId) visibleTargetIds.push(cell.targetId);
      }
    }
    for (const field of lab.msVarFields) {
      if (field.targetId) visibleTargetIds.push(field.targetId);
    }

    const idx = visibleTargetIds.indexOf(currentTargetId);
    if (idx === -1) return;

    if (
      event.key === "ArrowDown" ||
      event.key === "ArrowRight" ||
      event.key === "ArrowUp" ||
      event.key === "ArrowLeft"
    ) {
      event.preventDefault();
      const delta =
        event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : -1;
      const nextId =
        visibleTargetIds[
          (idx + delta + visibleTargetIds.length) % visibleTargetIds.length
        ];
      if (nextId) {
        setSelectedTargetId(nextId);
        targetBtnRefs.current.get(nextId)?.focus();
      }
    }
  }

  function handleChooseTag(chosenTag: DefectViolationTag) {
    if (!selectedTarget) return;
    const payload = evaluateDefectTag(lab, selectedTarget.targetId, chosenTag);
    const attemptNumber =
      submissions.filter((sub) => sub.targetId === selectedTarget.targetId)
        .length + 1;
    const nextSubmissions: DefectSubmission[] = [
      ...submissions,
      {
        targetId: selectedTarget.targetId,
        chosenTag,
        isCorrect: payload.correctness_state === "correct",
        attemptNumber,
      },
    ];
    setSubmissions(nextSubmissions);
    setLatestFeedback({
      targetId: selectedTarget.targetId,
      payload,
      jobAidCode: selectedTarget.jobAidCode,
    });
    const nextScore = computeLabScore(lab, nextSubmissions);
    onScoreChange?.(nextScore);
    if (nextScore.isReadyForExport && !hasNotifiedSolvedRef.current) {
      hasNotifiedSolvedRef.current = true;
      onSolved?.();
    }
  }

  function handleDownloadCsv() {
    const blob = new Blob([cleanCsv.csvText], {
      type: "text/csv;charset=utf-8;",
    });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = cleanCsv.fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  }

  return (
    <section
      className={`lab-shell${className ? ` ${className}` : ""}`}
      aria-label="Lab Deteksi Cacat Spreadsheet dan Metadata"
    >
      <div className="lab-privacy-banner" role="note">
        <div>
          <p className="lab-privacy-title">
            Lingkungan Latihan Sintetik Tanpa Data Pribadi Asli
          </p>
          <p className="lab-privacy-desc">
            Seluruh baris pada simulasi ini memakai kode buatan (SIM-NIK). Jangan
            pernah menyalin NIK, nama pasien, atau rekam sosial asli warga ke
            berkas latihan terbuka.
          </p>
        </div>
        <GlossaryTermTrigger termId="GLOSS-04">
          Interoperabilitas Data
        </GlossaryTermTrigger>
      </div>

      <div className="lab-score-strip">
        <div>
          <strong>{lab.title}</strong>
          <p className="lab-lead">{lab.subtitle}</p>
        </div>
        <div className="lab-action-row">
          <span className="lab-kicker">
            Temuan Selesai: {score.resolvedCount}/{score.totalTargets} (
            {score.scorePercent}%)
          </span>
          <button
            ref={previewBtnRef}
            type="button"
            className="lab-action-btn"
            onClick={() => setIsPreviewOpen(true)}
          >
            Pratinjau CSV Bersih
          </button>
        </div>
      </div>

      <div
        className="lab-switcher-bar"
        role="tablist"
        aria-label="Pilih tab spreadsheet OPD"
      >
        {lab.tabs.map((tab, idx) => {
          const isSelected = tab.tabId === activeTab?.tabId;
          return (
            <button
              key={tab.tabId}
              ref={(el) => {
                if (el) {
                  tabBtnRefs.current.set(tab.tabId, el);
                } else {
                  tabBtnRefs.current.delete(tab.tabId);
                }
              }}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`lab-pill-btn${isSelected ? " is-active" : ""}`}
              onClick={() => setActiveTabId(tab.tabId)}
              onKeyDown={(event) => handleTabKeyDown(event, idx)}
            >
              {tab.tabTitle}
            </button>
          );
        })}
      </div>

      <div className="lab-dual-grid">
        {/* Left Pane: Multi-Tab Simulated OPD Spreadsheet */}
        <article className="lab-panel" aria-label="Simulasi Spreadsheet OPD">
          <div className="lab-panel-head">
            <span className="lab-kicker lab-kicker--yellow">
              Sheet: {activeTab?.sheetKind}
            </span>
            <span className="lab-kicker lab-kicker--sky">
              Navigasi: Tab / Enter / Panah
            </span>
          </div>

          <div className="lab-table-scroll">
            <table
              className="lab-data-table"
              aria-label={`Tabel simulasi ${activeTab?.tabTitle ?? ""}`}
            >
              <thead>
                <tr>
                  <th scope="col">Baris</th>
                  {(activeTab?.headers ?? []).map((header) => (
                    <th key={header} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {(activeTab?.rows ?? []).map((row) => (
                  <tr
                    key={row.rowId}
                    className={
                      row.isSubtotalRow
                        ? "lab-row-subtotal"
                        : row.isHeaderBanner
                          ? "lab-row-banner"
                          : undefined
                    }
                  >
                    <th scope="row">{row.rowLabel}</th>
                    {row.cells.map((cell) => {
                      const targetId = cell.targetId;
                      if (!targetId) {
                        return (
                          <td
                            key={`${row.rowId}-${cell.colIndex}`}
                            colSpan={cell.colSpan}
                          >
                            {cell.value}
                          </td>
                        );
                      }

                      const isSelected = selectedTargetId === targetId;
                      const isResolved = resolvedIds.has(targetId);

                      return (
                        <td
                          key={`${row.rowId}-${cell.colIndex}`}
                          colSpan={cell.colSpan}
                        >
                          <button
                            ref={registerTargetRef(targetId)}
                            type="button"
                            className={`lab-cell-btn${isSelected ? " is-selected" : ""}${isResolved ? " is-resolved" : ""}`}
                            aria-pressed={isSelected}
                            onClick={() => setSelectedTargetId(targetId)}
                            onKeyDown={(event) =>
                              handleTargetArrowNav(event, targetId)
                            }
                          >
                            <span>{cell.value}</span>
                            <span className="lab-cell-badge">
                              {isResolved ? "Selesai" : "Periksa"}
                            </span>
                          </button>
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Compact MS-Var Inspector Pane */}
          <div className="lab-msvar-list" aria-label={lab.msVarTitle}>
            <div className="lab-panel-head">
              <strong>{lab.msVarTitle}</strong>
              <GlossaryTermTrigger termId="GLOSS-03">
                Metadata Statistik
              </GlossaryTermTrigger>
            </div>

            {lab.msVarFields.map((field) => {
              if (!field.targetId) {
                return (
                  <div key={field.fieldId} className="lab-msvar-item">
                    <strong>{field.label}:</strong> {field.value}
                  </div>
                );
              }
              const targetId = field.targetId;
              const isSelected = selectedTargetId === targetId;
              const isResolved = resolvedIds.has(targetId);
              return (
                <button
                  key={field.fieldId}
                  ref={registerTargetRef(targetId)}
                  type="button"
                  className={`lab-msvar-btn${isSelected ? " is-selected" : ""}${isResolved ? " is-resolved" : ""}`}
                  aria-pressed={isSelected}
                  onClick={() => setSelectedTargetId(targetId)}
                  onKeyDown={(event) => handleTargetArrowNav(event, targetId)}
                >
                  <span>
                    <strong>{field.label}</strong> (
                    {isResolved ? "Selesai" : "Klik untuk periksa"})
                  </span>
                  <span>{field.value}</span>
                </button>
              );
            })}
          </div>
        </article>

        {/* Right Pane: Violation Tag Selector & Immediate FT+FP+FR Coaching */}
        <article
          className="lab-panel lab-panel--muted"
          aria-label="Penentuan Tag Pelanggaran"
        >
          <div className="lab-panel-head">
            <span className="lab-kicker lab-kicker--magenta">
              Langkah Diagnosis (IP-03)
            </span>
            <span className="lab-kicker lab-kicker--sky">
              {selectedTarget ? selectedTarget.jobAidCode : "Pilih Sel"}
            </span>
          </div>

          {selectedTarget ? (
            <>
              <h3 className="lab-heading">{selectedTarget.label}</h3>
              <div className="lab-drawer-box">
                <strong>Isi Bermasalah:</strong> {selectedTarget.dirtyPreview}
              </div>

              <div>
                <p className="lab-lead">
                  Pilih kategori pelanggaran SDI atau EPSS yang paling tepat:
                </p>
                <div className="lab-tag-grid">
                  {DEFECT_VIOLATION_OPTIONS.map((option) => (
                    <button
                      key={option.tag}
                      type="button"
                      className="lab-action-btn lab-action-btn--secondary"
                      onClick={() => handleChooseTag(option.tag)}
                    >
                      {option.label}
                    </button>
                  ))}
                </div>
              </div>
            </>
          ) : (
            <p className="lab-lead">
              Pilih salah satu sel yang ditandai Periksa pada tabel atau bidang
              MS-Var untuk mulai mendiagnosis cacat data.
            </p>
          )}

          {latestFeedback &&
          latestFeedback.targetId === selectedTarget?.targetId ? (
            <FtFpFrFeedbackCard
              payload={latestFeedback.payload}
              jobAidCode={latestFeedback.jobAidCode}
            />
          ) : null}

          <div className="lab-drawer-box">
            <strong>Status Kesiapan Ekspor Portal SDI:</strong>{" "}
            {score.isReadyForExport
              ? "Seluruh 6 cacat inti telah diperbaiki. Silakan buka Pratinjau CSV Bersih dan unduh berkas siap unggah."
              : `Masih terdapat ${score.unresolvedTargetIds.length} temuan yang perlu ditandai agar CSV sepenuhnya bersih.`}
          </div>
        </article>
      </div>

      {isPreviewOpen ? (
        <div
          className="lab-modal-backdrop"
          role="presentation"
          onClick={(event) => {
            if (event.target === event.currentTarget) {
              setIsPreviewOpen(false);
              previewBtnRef.current?.focus();
            }
          }}
        >
          <div
            className="lab-modal-dialog"
            role="dialog"
            aria-modal="true"
            aria-labelledby="clean-csv-modal-title"
          >
            <div className="lab-panel-head">
              <div>
                <h2 id="clean-csv-modal-title" className="lab-heading">
                  Pratinjau CSV Bersih Portal SDI (RFC-4180)
                </h2>
                <p className="lab-lead">
                  Perbaikan diterapkan: {cleanCsv.appliedFixCount} dari{" "}
                  {lab.targets.length} cacat.
                </p>
              </div>
              <div className="lab-action-row">
                <button
                  type="button"
                  className="lab-action-btn"
                  onClick={handleDownloadCsv}
                >
                  Unduh CSV Bersih (.csv)
                </button>
                <button
                  ref={closeModalBtnRef}
                  type="button"
                  className="lab-action-btn lab-action-btn--secondary"
                  onClick={() => {
                    setIsPreviewOpen(false);
                    previewBtnRef.current?.focus();
                  }}
                >
                  Tutup
                </button>
              </div>
            </div>

            {cleanCsv.warnings.length > 0 ? (
              <div className="lab-drawer-box">
                <strong>Cacat yang Belum Terselesaikan:</strong>
                <ul className="lab-meta-list">
                  {cleanCsv.warnings.map((warning) => (
                    <li key={warning}>{warning}</li>
                  ))}
                </ul>
              </div>
            ) : null}

            <div className="lab-table-scroll">
              <table
                className="lab-data-table"
                aria-label="Tabel pratinjau CSV bersih Portal SDI"
              >
                <thead>
                  <tr>
                    {cleanCsv.headers.map((header) => (
                      <th key={header} scope="col">
                        {header}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {cleanCsv.rows.map((row, idx) => (
                    <tr key={`clean-row-${idx}`}>
                      <th scope="row">{row.kode_wilayah_kemendagri}</th>
                      <td>{row.kode_unit_resmi}</td>
                      <td>{row.nama_unit}</td>
                      <td>{row.indikator_utama}</td>
                      <td>{row.nilai_numerik}</td>
                      <td>{row.satuan}</td>
                      <td>{row.status_kelengkapan_unit}</td>
                      <td>{row.klasifikasi_akses}</td>
                      <td>{row.catatan_metodologi_6_1_1}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <div>
              <strong>Keluaran Teks CSV (RFC-4180):</strong>
              <pre className="lab-code-pre">{cleanCsv.csvText}</pre>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  );
}
