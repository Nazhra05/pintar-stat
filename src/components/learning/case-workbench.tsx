"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import { FtFpFrFeedbackCard } from "@/components/learning/ft-fp-fr-feedback";
import { GlossaryTermTrigger } from "@/components/learning/glossary-term";
import {
  CASE_BANK,
  getCaseById,
  type CaseId,
  type CaseScenarioPack,
} from "@/domain/learning/case-bank";
import type { FeedbackPayload } from "@/domain/curriculum/types";
import "./lab-engines.css";

export interface CaseWorkbenchProps {
  initialCaseId?: CaseId;
  cases?: readonly CaseScenarioPack[];
  onCompleteCase?: (caseId: CaseId) => void;
  className?: string;
}

export function CaseWorkbench({
  initialCaseId = "CASE-01",
  cases = CASE_BANK,
  onCompleteCase,
  className,
}: CaseWorkbenchProps) {
  const [activeCaseId, setActiveCaseId] = useState<CaseId>(initialCaseId);
  const [activePinNum, setActivePinNum] = useState<number>(1);
  const [selectedRepairOptions, setSelectedRepairOptions] = useState<
    Record<string, string>
  >({});
  const [repairJustifications, setRepairJustifications] = useState<
    Record<string, string>
  >({});
  const [openHintSlots, setOpenHintSlots] = useState<Record<string, boolean>>({});
  const [checkedRepairs, setCheckedRepairs] = useState<Record<string, boolean>>({});
  const [selectedAuditCodes, setSelectedAuditCodes] = useState<
    Record<string, readonly string[]>
  >({});
  const [auditReturnNotes, setAuditReturnNotes] = useState<Record<string, string>>({});
  const [submittedAudits, setSubmittedAudits] = useState<
    Record<string, FeedbackPayload>
  >({});
  const [visitedPinsByCase, setVisitedPinsByCase] = useState<
    Record<string, number[]>
  >({});

  const caseTabRefs = useRef<Map<CaseId, HTMLButtonElement>>(new Map());
  const pinBtnRefs = useRef<Map<number, HTMLButtonElement>>(new Map());
  const completedRepairCasesRef = useRef<Set<CaseId>>(new Set());
  const completedWorkedCasesRef = useRef<Set<CaseId>>(new Set());

  const activeCase =
    cases.find((item) => item.caseId === activeCaseId) ?? getCaseById(activeCaseId);

  function handleSelectCase(caseId: CaseId) {
    setActiveCaseId(caseId);
    setActivePinNum(1);
  }

  function handleCaseTabKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
  ) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + delta + cases.length) % cases.length;
    const nextCase = cases[nextIndex];
    if (nextCase) {
      handleSelectCase(nextCase.caseId);
      caseTabRefs.current.get(nextCase.caseId)?.focus();
    }
  }

  function handlePinKeyDown(
    event: KeyboardEvent<HTMLButtonElement>,
    index: number,
    total: number,
  ) {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const delta = event.key === "ArrowRight" ? 1 : -1;
    const nextPin = ((index + delta + total) % total) + 1;
    handleSelectWorkedPin(nextPin);
    pinBtnRefs.current.get(nextPin)?.focus();
  }

  function handleSelectWorkedPin(pinNumber: number) {
    setActivePinNum(pinNumber);
    const pins = activeCase.workedPins ?? [];
    const defaultPin = pins[0]?.pinNumber;
    const existing =
      visitedPinsByCase[activeCase.caseId] ??
      (defaultPin !== undefined ? [defaultPin] : []);
    const nextVisited = existing.includes(pinNumber)
      ? existing
      : [...existing, pinNumber];

    setVisitedPinsByCase((prev) => ({
      ...prev,
      [activeCase.caseId]: nextVisited,
    }));

    if (
      pins.length > 0 &&
      pins.every((pin) => nextVisited.includes(pin.pinNumber)) &&
      !completedWorkedCasesRef.current.has(activeCase.caseId)
    ) {
      completedWorkedCasesRef.current.add(activeCase.caseId);
      onCompleteCase?.(activeCase.caseId);
    }
  }

  function toggleAuditCode(caseId: CaseId, code: string) {
    setSelectedAuditCodes((prev) => {
      const current = prev[caseId] ?? [];
      const exists = current.includes(code);
      const next = exists
        ? current.filter((item) => item !== code)
        : [...current, code];
      return { ...prev, [caseId]: next };
    });
  }

  function handleEvaluateAudit(scenario: CaseScenarioPack) {
    const selected = selectedAuditCodes[scenario.caseId] ?? [];
    const noteText = (auditReturnNotes[scenario.caseId] ?? "").trim();
    const options = scenario.auditEpssOptions ?? [];
    const expectedBreaches = options
      .filter((opt) => opt.isActualBreach)
      .map((opt) => opt.code);
    const falsePositives = selected.filter((code) => {
      const match = options.find((opt) => opt.code === code);
      return match ? !match.isActualBreach : false;
    });
    const matchedCount = expectedBreaches.filter((code) =>
      selected.includes(code),
    ).length;

    let payload: FeedbackPayload | undefined;
    if (
      expectedBreaches.length > 0 &&
      matchedCount === expectedBreaches.length &&
      falsePositives.length === 0 &&
      noteText.length >= 20
    ) {
      payload = scenario.auditFeedbackCorrect;
      onCompleteCase?.(scenario.caseId);
    } else if (matchedCount >= 2 || noteText.length >= 15) {
      payload = scenario.auditFeedbackPartial;
    } else {
      payload = scenario.auditFeedbackIncorrect;
    }

    if (payload) {
      setSubmittedAudits((prev) => ({
        ...prev,
        [scenario.caseId]: payload,
      }));
    }
  }

  const activePins = activeCase.workedPins ?? [];
  const activePin =
    activePins.find((pin) => pin.pinNumber === activePinNum) ?? activePins[0];
  const repairSlots = activeCase.completionRepairs ?? [];
  const activeAuditFeedback = submittedAudits[activeCase.caseId];
  const selectedCodesForCase = selectedAuditCodes[activeCase.caseId] ?? [];

  return (
    <section
      className={`lab-shell${className ? ` ${className}` : ""}`}
      aria-label="Meja Kerja Studi Kasus OPD"
    >
      <div className="lab-privacy-banner" role="note">
        <div>
          <p className="lab-privacy-title">
            Batas Isolasi Data Warga (UU 16/1997 Ps. 21 dan UU 27/2022 PDP)
          </p>
          <p className="lab-privacy-desc">
            Seluruh berkas kasus memakai data sintetik teranonimkan (kode
            simulasi SIM-NIK). Dilarang mengunggah NIK, rekam medis, atau daftar
            penerima bantuan asli ke ruang latihan ini.
          </p>
        </div>
        <GlossaryTermTrigger termId="GLOSS-13">
          Statistical Disclosure Control
        </GlossaryTermTrigger>
      </div>

      <div
        className="lab-switcher-bar"
        role="tablist"
        aria-label="Pilih skenario studi kasus OPD"
      >
        {cases.map((scenario, idx) => {
          const isSelected = scenario.caseId === activeCase.caseId;
          return (
            <button
              key={scenario.caseId}
              ref={(el) => {
                if (el) {
                  caseTabRefs.current.set(scenario.caseId, el);
                } else {
                  caseTabRefs.current.delete(scenario.caseId);
                }
              }}
              type="button"
              role="tab"
              aria-selected={isSelected}
              className={`lab-pill-btn${isSelected ? " is-active" : ""}`}
              onClick={() => handleSelectCase(scenario.caseId)}
              onKeyDown={(event) => handleCaseTabKeyDown(event, idx)}
            >
              <span>{scenario.caseId}</span>
              <span>{scenario.shortLabel}</span>
            </button>
          );
        })}
      </div>

      <div className="lab-dual-grid">
        {/* Left Pane: Authentic Indonesian OPD Artifact Package */}
        <article className="lab-panel" aria-label="Paket Berkas OPD">
          <div className="lab-panel-head">
            <span className="lab-kicker">{activeCase.scaffoldingLabel}</span>
            <span className="lab-kicker lab-kicker--yellow">
              {activeCase.opdName} ({activeCase.workflowType})
            </span>
          </div>

          <h2 className="lab-heading">{activeCase.title}</h2>
          <p className="lab-lead">{activeCase.situationSummary}</p>

          <div className="lab-panel-head">
            <code className="lab-filename-chip">
              {activeCase.artifactPreview.fileName}
            </code>
            <span className="lab-kicker lab-kicker--sky">
              {activeCase.artifactPreview.formatLabel}
            </span>
          </div>

          <div className="lab-table-wrap-block">
            <p className="lab-table-hint">
              Geser tabel ke samping untuk melihat seluruh kolom status dan tingkat akses.
            </p>
            <div className="lab-table-scroll">
              <table
                className="lab-data-table"
                aria-label={`Cuplikan berkas ${activeCase.opdName}`}
              >
              <thead>
                <tr>
                  {activeCase.artifactPreview.headers.map((header) => (
                    <th key={header} scope="col">
                      {header}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {activeCase.artifactPreview.rows.map((row, rowIndex) => (
                  <tr key={`${activeCase.caseId}-row-${rowIndex}`}>
                    {row.map((cell, cellIndex) =>
                      cellIndex === 0 ? (
                        <th key={`${rowIndex}-${cellIndex}`} scope="row">
                          {cell}
                        </th>
                      ) : (
                        <td key={`${rowIndex}-${cellIndex}`}>{cell}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
            </div>
          </div>

          <ul className="lab-meta-list" aria-label="Catatan metadata berkas">
            {activeCase.artifactPreview.metadataNotes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>

          <div className="lab-action-row" aria-label="Istilah kunci kasus">
            <GlossaryTermTrigger termId="GLOSS-02">
              Standar Data Statistik
            </GlossaryTermTrigger>
            <GlossaryTermTrigger termId="GLOSS-12">
              Quality Gates
            </GlossaryTermTrigger>
            <GlossaryTermTrigger termId="GLOSS-14">
              ROMANTIK
            </GlossaryTermTrigger>
          </div>
        </article>

        {/* Right Pane: Progressive 4C/ID Guided Inspection / Decision Workspace */}
        <article
          className="lab-panel lab-panel--muted"
          aria-label="Ruang Kerja Keputusan"
        >
          {activeCase.scaffoldingLevel === "worked_example" && activePin ? (
            <>
              <div className="lab-panel-head">
                <span className="lab-kicker">
                  4 Pin Inspeksi Sebelum → Sesudah
                </span>
              </div>

              <h3 className="lab-heading">
                Klik Pin 1 sampai 4 untuk membandingkan berkas awal dan hasil
                bersih
              </h3>

              <div className="lab-pins-grid" role="group" aria-label="Pin inspeksi">
                {activePins.map((pin, idx) => {
                  const isActive = pin.pinNumber === activePin.pinNumber;
                  return (
                    <button
                      key={pin.pinNumber}
                      ref={(el) => {
                        if (el) {
                          pinBtnRefs.current.set(pin.pinNumber, el);
                        } else {
                          pinBtnRefs.current.delete(pin.pinNumber);
                        }
                      }}
                      type="button"
                      className={`lab-pin-btn${isActive ? " is-active" : ""}`}
                      aria-pressed={isActive}
                      onClick={() => handleSelectWorkedPin(pin.pinNumber)}
                      onKeyDown={(event) =>
                        handlePinKeyDown(event, idx, activePins.length)
                      }
                    >
                      <span className="lab-pin-num">{pin.pinNumber}</span>
                      <span>{pin.title}</span>
                    </button>
                  );
                })}
              </div>

              {(() => {
                const defaultPin = activePins[0]?.pinNumber;
                const visited =
                  visitedPinsByCase[activeCase.caseId] ??
                  (defaultPin !== undefined ? [defaultPin] : []);
                const allPinsVisited =
                  activePins.length > 0 &&
                  activePins.every((pin) => visited.includes(pin.pinNumber));
                return (
                  <p className="lab-lead">
                    {allPinsVisited
                      ? `Seluruh ${activePins.length} pin contoh kasus telah ditinjau.`
                      : `Pin ditinjau: ${visited.length} dari ${activePins.length} (buka semua pin untuk menuntaskan telaah kasus).`}
                  </p>
                );
              })()}

              <div className="lab-compare-grid">
                <div className="lab-compare-card">
                  <p className="lab-compare-label">Before (Kondisi Awal)</p>
                  <p className="lab-lead">{activePin.beforeExcerpt}</p>
                </div>
                <div className="lab-compare-card lab-compare-card--after">
                  <p className="lab-compare-label">After (Keputusan Bersih)</p>
                  <p className="lab-lead">{activePin.afterExcerpt}</p>
                </div>
              </div>

              <div className="lab-drawer-box">
                <strong>Mengapa Keputusan Ini Penting ({activePin.sdiStageLabel}):</strong>{" "}
                {activePin.causalExplanation}
              </div>

              <FtFpFrFeedbackCard
                payload={activePin.feedback}
                jobAidCode={activePin.jobAidCode}
              />
            </>
          ) : null}

          {activeCase.scaffoldingLevel === "completion_problem" ? (
            <>
              <div className="lab-panel-head">
                <span className="lab-kicker">
                  Templat Terisi {activeCase.prePopulatedPercent ?? 30}%
                </span>
                <span className="lab-kicker lab-kicker--yellow">
                  5 Perbaikan Terstruktur
                </span>
              </div>

              <div className="lab-drawer-box">
                <strong>Bagian yang Sudah Benar (30% Awal):</strong>
                <ul className="lab-meta-list">
                  {(activeCase.prePopulatedCleanItems ?? []).map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>

              <div className="lab-slot-list">
                {repairSlots.map((slot) => {
                  const selectedId = selectedRepairOptions[slot.slotId] ?? "";
                  const selectedOption = slot.options.find(
                    (opt) => opt.id === selectedId,
                  );
                  const isChecked = Boolean(checkedRepairs[slot.slotId]);
                  const isHintOpen = Boolean(openHintSlots[slot.slotId]);

                  return (
                    <div key={slot.slotId} className="lab-slot-card">
                      <strong>{slot.aspectLabel}</strong>
                      <p className="lab-lead">Temuan: {slot.brokenExcerpt}</p>

                      <label>
                        <span className="sr-only">
                          Pilih perbaikan untuk {slot.aspectLabel}
                        </span>
                        <select
                          className="lab-select"
                          value={selectedId}
                          onChange={(event) => {
                            const value = event.target.value;
                            setSelectedRepairOptions((prev) => ({
                              ...prev,
                              [slot.slotId]: value,
                            }));
                            setCheckedRepairs((prev) => ({
                              ...prev,
                              [slot.slotId]: false,
                            }));
                          }}
                        >
                          <option value="">-- Pilih langkah perbaikan teknis --</option>
                          {slot.options.map((opt) => (
                            <option key={opt.id} value={opt.id}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </label>

                      <input
                        type="text"
                        className="lab-select"
                        placeholder="Alasan singkat (opsional, misalnya rujukan pasal atau gate)"
                        aria-label={`Alasan singkat untuk ${slot.aspectLabel}`}
                        value={repairJustifications[slot.slotId] ?? ""}
                        onChange={(event) =>
                          setRepairJustifications((prev) => ({
                            ...prev,
                            [slot.slotId]: event.target.value,
                          }))
                        }
                      />

                      <div className="lab-action-row">
                        <button
                          type="button"
                          className="lab-action-btn lab-action-btn--secondary"
                          aria-expanded={isHintOpen}
                          onClick={() =>
                            setOpenHintSlots((prev) => ({
                              ...prev,
                              [slot.slotId]: !prev[slot.slotId],
                            }))
                          }
                        >
                          {isHintOpen
                            ? "Tutup Panduan Kerja"
                            : "Buka Panduan Kerja"}
                        </button>

                        <button
                          type="button"
                          className="lab-action-btn"
                          disabled={!selectedOption}
                          onClick={() => {
                            if (!selectedOption) return;
                            const nextCheckedRepairs = {
                              ...checkedRepairs,
                              [slot.slotId]: true,
                            };
                            setCheckedRepairs(nextCheckedRepairs);
                            const allRepairsCorrect =
                              repairSlots.length > 0 &&
                              repairSlots.every((item) => {
                                if (!nextCheckedRepairs[item.slotId]) return false;
                                const chosenId = selectedRepairOptions[item.slotId];
                                return item.options.some(
                                  (opt) => opt.id === chosenId && opt.isCorrect,
                                );
                              });
                            if (
                              allRepairsCorrect &&
                              !completedRepairCasesRef.current.has(activeCase.caseId)
                            ) {
                              completedRepairCasesRef.current.add(activeCase.caseId);
                              onCompleteCase?.(activeCase.caseId);
                            }
                          }}
                        >
                          Periksa Butir Ini
                        </button>
                      </div>

                      {isHintOpen ? (
                        <div className="lab-drawer-box">
                          <strong>Panduan Kerja:</strong>{" "}
                          {slot.jobAidRuleSummary}
                        </div>
                      ) : null}

                      {isChecked && selectedOption ? (
                        <FtFpFrFeedbackCard
                          payload={
                            selectedOption.isCorrect
                              ? slot.correctFeedback
                              : slot.incorrectFeedback
                          }
                          jobAidCode={slot.jobAidCode}
                        />
                      ) : null}
                    </div>
                  );
                })}
              </div>
            </>
          ) : null}

          {activeCase.scaffoldingLevel === "independent_audit" ? (
            <>
              <div className="lab-panel-head">
                <span className="lab-kicker lab-kicker--magenta">
                  Tanpa Petunjuk Awal
                </span>
                <span className="lab-kicker lab-kicker--sky">
                  Peran: {activeCase.auditRoleLabel}
                </span>
              </div>

              <h3 className="lab-heading">
                Audit Mandiri &amp; Catatan Perbaikan Walidata
              </h3>
              <p className="lab-lead">{activeCase.auditPrompt}</p>

              <div className="lab-slot-list" role="group" aria-label="Daftar temuan pelanggaran standar data">
                {(activeCase.auditEpssOptions ?? []).map((opt) => {
                  const checked = selectedCodesForCase.includes(opt.code);
                  return (
                    <label key={opt.code} className="lab-checklist-item">
                      <input
                        type="checkbox"
                        checked={checked}
                        onChange={() => toggleAuditCode(activeCase.caseId, opt.code)}
                      />
                      <span>{opt.label}</span>
                    </label>
                  );
                })}
              </div>

              <label className="lab-slot-card">
                <strong>
                  Draf Nota Pengembalian Resmi kepada Produsen Data
                </strong>
                <textarea
                  className="lab-textarea"
                  placeholder="Tulis alasan perbaikan, temuan yang terdampak, dan langkah wajib sebelum rilis ulang..."
                  value={auditReturnNotes[activeCase.caseId] ?? ""}
                  onChange={(event) =>
                    setAuditReturnNotes((prev) => ({
                      ...prev,
                      [activeCase.caseId]: event.target.value,
                    }))
                  }
                />
              </label>

              <div className="lab-action-row">
                <button
                  type="button"
                  className="lab-action-btn lab-action-btn--primary-dark"
                  onClick={() => handleEvaluateAudit(activeCase)}
                >
                  Kirim Nota Audit
                </button>
              </div>

              {activeAuditFeedback ? (
                <>
                  <FtFpFrFeedbackCard
                    payload={activeAuditFeedback}
                    jobAidCode="JA-07"
                  />
                  <div className="lab-drawer-box">
                    <strong>Kunci Langkah Pengembalian Wajib:</strong>
                    <ul className="lab-meta-list">
                      {(activeCase.auditExpectedReturnSteps ?? []).map((step) => (
                        <li key={step}>{step}</li>
                      ))}
                    </ul>
                  </div>
                </>
              ) : null}
            </>
          ) : null}
        </article>
      </div>
    </section>
  );
}
