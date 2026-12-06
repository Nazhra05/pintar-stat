"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  SCREEN_2_PROPOSAL_SECTIONS,
  SCREEN_2_PROPOSAL_TITLE,
  UPSTREAM_PHASES,
  type BriefingResult,
  type BriefingRow,
  type DesignDeskResult,
  type DesignDeskState,
  type IncomingEntry,
  type ProposalSectionId,
  type RootCauseCase,
  type SpreadsheetCellId,
  type SpreadsheetDefectId,
  type UpstreamPhase,
  type UpstreamPhaseId,
} from "@/domain/learning/langkah-4";

function CheckIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.2 8.4L6.5 11.6L12.8 4.6"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
      <path d="M3 2.2L11.5 7L3 11.8V2.2Z" />
    </svg>
  );
}

function ContextStrip({ text }: { text: string }) {
  const match = text.match(/^([^:]+):\s*(.+)$/);
  const badge = match ? match[1] : "Tugas OPD";
  const body = match ? match[2] : text;
  return (
    <div className="l4-context-strip">
      <span className="task-context-badge">{badge}</span>
      <span className="l4-context-text">{body}</span>
    </div>
  );
}

/* ---------- Shared 4-Node Horizontal Domino Rail ---------- */

const NODE_X = [100, 300, 500, 700] as const;

type UpstreamDominoRailProps = {
  phases?: readonly UpstreamPhase[];
  selectedPhaseId?: UpstreamPhaseId | null;
  correctPhaseId?: UpstreamPhaseId | null;
  wrongPhaseId?: UpstreamPhaseId | null;
  wrongNonce?: number;
  waveActive?: boolean;
  waveFromIndex?: 0 | 1 | 2 | 3;
  waveTargetIndex?: 0 | 1 | 2 | 3;
  showCues?: boolean;
  disabled?: boolean;
  ariaLabel: string;
  onSelect: (phaseId: UpstreamPhaseId) => void;
};

export function UpstreamDominoRail({
  phases = UPSTREAM_PHASES,
  selectedPhaseId = null,
  correctPhaseId = null,
  wrongPhaseId = null,
  wrongNonce = 0,
  waveActive = false,
  waveFromIndex = 0,
  waveTargetIndex = 3,
  showCues = false,
  disabled = false,
  ariaLabel,
  onSelect,
}: UpstreamDominoRailProps) {
  const showWaveLine = waveActive && waveTargetIndex > waveFromIndex;

  return (
    <div className="l4-rail-wrap" role="group" aria-label={ariaLabel}>
      {/* Horizontal SVG Domino Connector Track (desktop) */}
      <svg
        className="l4-rail-svg"
        viewBox="0 0 800 24"
        preserveAspectRatio="none"
        aria-hidden="true"
      >
        <line
          x1="100"
          y1="12"
          x2="700"
          y2="12"
          stroke="var(--ink-24)"
          strokeWidth="3"
          strokeDasharray="6 6"
          strokeLinecap="round"
        />
        {showWaveLine ? (
          <motion.line
            key={`wave-${waveFromIndex}-${waveTargetIndex}`}
            x1={NODE_X[waveFromIndex]}
            y1="12"
            x2={NODE_X[waveTargetIndex]}
            y2="12"
            stroke="var(--accent-lime)"
            strokeWidth="6"
            strokeLinecap="round"
            initial={{ pathLength: 0, opacity: 0.4 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          />
        ) : null}
      </svg>

      <div className="l4-rail-grid">
        {phases.map((phase, idx) => {
          const isCorrect = correctPhaseId === phase.id;
          const isSelected = selectedPhaseId === phase.id;
          const isWrong = wrongPhaseId === phase.id;
          const isWaveTarget = waveActive && idx === waveTargetIndex;

          const stateClass = isCorrect
            ? " is-correct"
            : isWaveTarget
              ? " is-wave"
              : isWrong
                ? " is-wrong"
                : isSelected
                  ? " is-selected"
                  : "";

          return (
            <motion.button
              key={isWrong ? `${phase.id}-w-${wrongNonce}` : phase.id}
              type="button"
              className={`l4-phase-node${stateClass}`}
              disabled={disabled}
              aria-pressed={isSelected || isCorrect}
              animate={
                isWrong
                  ? { x: [0, -6, 6, -4, 4, 0] }
                  : isWaveTarget
                    ? { scale: [1, 1.04, 1] }
                    : { x: 0, scale: 1 }
              }
              transition={
                isWrong
                  ? { duration: 0.32 }
                  : isWaveTarget
                    ? { duration: 0.38, delay: 0.22 }
                    : { duration: 0.16 }
              }
              onClick={() => onSelect(phase.id)}
            >
              <span className="l4-phase-num" aria-hidden="true">
                {phase.number}
              </span>
              <span className="l4-phase-name">{phase.railLabel}</span>
              {showCues ? <span className="l4-phase-cue">{phase.shortCue}</span> : null}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/* ---------- Screen 1: Live Incoming Entry Preview ---------- */

type IncomingPreviewMonitorProps = {
  context: string;
  entries: readonly IncomingEntry[];
  repaired: boolean;
};

export function IncomingPreviewMonitor({
  context,
  entries,
  repaired,
}: IncomingPreviewMonitorProps) {
  return (
    <div className={`l4-preview-panel${repaired ? " is-repaired" : ""}`}>
      <ContextStrip text={context} />

      <div className="l4-preview-head">
        <span className="l4-preview-title">Pratinjau Isian Masuk</span>
        <span className={`l4-status-pill${repaired ? " is-ok" : " is-warn"}`}>
          {repaired ? "Format Terstandar" : "Format Beragam"}
        </span>
      </div>

      <div className="l4-preview-rows" aria-live="polite">
        {entries.map((row, idx) => (
          <motion.div
            key={`${row.id}-${row.status}`}
            className={`l4-preview-row${row.status === "clean" ? " is-clean" : ""}`}
            initial={repaired ? { opacity: 0.5, y: 4 } : false}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.22, delay: repaired ? idx * 0.07 : 0 }}
          >
            <span className="l4-preview-kec">{row.kecamatan}</span>
            <span className="l4-preview-val">{row.value}</span>
          </motion.div>
        ))}
      </div>

      <div className="l4-bridge-wrap" aria-hidden="true">
        <svg className="l4-bridge-svg" viewBox="0 0 320 26" fill="none">
          <path
            d="M160 2 V24"
            stroke={repaired ? "var(--ink)" : "var(--ink-24)"}
            strokeWidth="2.5"
            strokeDasharray={repaired ? "none" : "4 4"}
          />
          {repaired ? (
            <motion.circle
              cx="160"
              cy="13"
              r="5"
              fill="var(--accent-lime)"
              stroke="var(--ink)"
              strokeWidth="1.5"
              initial={{ cy: 22, opacity: 0 }}
              animate={{ cy: 6, opacity: 1 }}
              transition={{ duration: 0.45 }}
            />
          ) : null}
        </svg>
      </div>
    </div>
  );
}

/* ---------- Screen 2: Tactile Proposal Audit Card ---------- */

type ProposalAuditCardProps = {
  context: string;
  solved: boolean;
  wrongSectionId: ProposalSectionId | null;
  wrongNonce: number;
  onSelectSection: (sectionId: ProposalSectionId) => void;
};

export function ProposalAuditCard({
  context,
  solved,
  wrongSectionId,
  wrongNonce,
  onSelectSection,
}: ProposalAuditCardProps) {
  return (
    <div className="l4-proposal-wrap">
      <ContextStrip text={context} />

      <div className={`l4-proposal-card${solved ? " is-solved" : ""}`}>
        <div className="l4-proposal-head">
          <div className="l4-proposal-title-group">
            <span className="l4-doc-kicker">Kartu Usulan Kegiatan</span>
            <h2 className="l4-proposal-title">{SCREEN_2_PROPOSAL_TITLE}</h2>
          </div>
          {solved ? (
            <motion.span
              className="l4-phase-stamp"
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.22 }}
            >
              Fase 1: Identifikasi Kebutuhan
            </motion.span>
          ) : null}
        </div>

        <div className="l4-proposal-rows" role="group" aria-label="Bagian kartu usulan kegiatan">
          {SCREEN_2_PROPOSAL_SECTIONS.map((section) => {
            const isRevealed = solved && section.id === "cek-data";
            const isWrong = !solved && wrongSectionId === section.id;

            return (
              <motion.button
                key={isWrong ? `${section.id}-w-${wrongNonce}` : section.id}
                type="button"
                className={`l4-proposal-row${isRevealed ? " is-revealed" : ""}${isWrong ? " is-wrong" : ""}`}
                disabled={solved}
                aria-pressed={isRevealed}
                animate={isWrong ? { x: [0, -5, 5, -3, 3, 0] } : { x: 0 }}
                transition={{ duration: 0.28 }}
                onClick={() => onSelectSection(section.id)}
              >
                <span className="l4-proposal-label">{section.label}</span>
                <span className="l4-proposal-value-group">
                  <span className="l4-proposal-value">
                    {isRevealed ? section.revealedValue : section.initialValue}
                  </span>
                  {isRevealed && section.revealedNote ? (
                    <span className="l4-reveal-chip">
                      <CheckIcon />
                      {section.revealedNote}
                    </span>
                  ) : null}
                </span>
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ---------- Screen 3: Interactive Design Desk (Fase 2) ---------- */

type DesignDeskSimulatorProps = {
  context: string;
  state: DesignDeskState;
  result: DesignDeskResult | null;
  onToggleDefinisi: () => void;
  onToggleRekomendasi: () => void;
  onRunSimulation: () => void;
};

export function DesignDeskSimulator({
  context,
  state,
  result,
  onToggleDefinisi,
  onToggleRekomendasi,
  onRunSimulation,
}: DesignDeskSimulatorProps) {
  const gateClass = result
    ? result.gateStatus === "open"
      ? " is-open"
      : result.gateStatus === "partial"
        ? " is-partial"
        : " is-blocked"
    : "";

  return (
    <div className="l4-desk-wrap">
      <ContextStrip text={context} />

      <div className="l4-desk-board">
        <div className="l4-switches-col" role="group" aria-label="Pengaturan meja rancangan">
          <span className="l4-col-label">Meja Rancangan (Fase 2)</span>

          <button
            type="button"
            role="switch"
            aria-checked={state.definisiVariabel}
            className={`l4-switch-card${state.definisiVariabel ? " is-on" : ""}`}
            onClick={onToggleDefinisi}
          >
            <span className="l4-switch-meta">
              <span className="l4-switch-title">Definisi Variabel</span>
              <span className="l4-switch-state">
                {state.definisiVariabel
                  ? "Tetapkan definisi & satuan baku"
                  : "Ikuti kebiasaan tiap kecamatan"}
              </span>
            </span>
            <span className="l4-toggle-track" aria-hidden="true">
              <span className="l4-toggle-thumb" />
            </span>
          </button>

          <button
            type="button"
            role="switch"
            aria-checked={state.rekomendasiBps}
            className={`l4-switch-card${state.rekomendasiBps ? " is-on" : ""}`}
            onClick={onToggleRekomendasi}
          >
            <span className="l4-switch-meta">
              <span className="l4-switch-title">Rekomendasi BPS (ROMANTIK)</span>
              <span className="l4-switch-sub">
                Rekomendasi Kegiatan Statistik untuk kegiatan baru
              </span>
              <span className="l4-switch-state">
                {state.rekomendasiBps
                  ? "Ajukan sebelum pengumpulan"
                  : "Minta catatan BPS setelah data masuk"}
              </span>
            </span>
            <span className="l4-toggle-track" aria-hidden="true">
              <span className="l4-toggle-thumb" />
            </span>
          </button>
        </div>

        {/* Animated Flow Conduit */}
        <div className="l4-conduit" aria-hidden="true">
          <svg className="l4-conduit-svg" viewBox="0 0 88 156" fill="none">
            <path
              d="M2 46 H42 C52 46 52 78 62 78 H86"
              stroke={state.definisiVariabel ? "var(--accent-lime)" : "var(--ink-24)"}
              strokeWidth={state.definisiVariabel ? "4" : "2.5"}
              strokeLinecap="round"
            />
            <path
              d="M2 118 H42 C52 118 52 78 62 78 H86"
              stroke={state.rekomendasiBps ? "var(--accent-lime)" : "var(--ink-24)"}
              strokeWidth={state.rekomendasiBps ? "4" : "2.5"}
              strokeLinecap="round"
            />
            <circle
              cx="80"
              cy="78"
              r="5"
              fill={
                result?.gateStatus === "open"
                  ? "var(--accent-lime)"
                  : result?.gateStatus === "partial"
                    ? "var(--accent-yellow)"
                    : result?.gateStatus === "blocked"
                      ? "#dc2626"
                      : "var(--bg-card)"
              }
              stroke="var(--ink)"
              strokeWidth="2"
            />
          </svg>
        </div>

        {/* Live Gate Indicator */}
        <div className={`l4-gate-card${gateClass}`} aria-live="polite">
          <span className="l4-col-label">Gerbang Walidata &amp; BPS</span>
          <div className="l4-gate-light-row">
            <span className="l4-gate-lamp" aria-hidden="true" />
            <strong className="l4-gate-status">
              {result ? result.gateLabel : "Menunggu Simulasi"}
            </strong>
          </div>
          {result?.namedPhaseId === "fase-2" ? (
            <motion.span
              className="l4-phase-stamp"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
            >
              Fase 2: Perancangan
            </motion.span>
          ) : (
            <span className="l4-gate-sub">
              {result
                ? "Sesuaikan sakelar rancangan lalu simulasi ulang."
                : "Atur kedua sakelar di samping lalu jalankan simulasi."}
            </span>
          )}
        </div>
      </div>

      {!result?.passed ? (
        <div className="pl-run-bar">
          <button type="button" className="run-btn" onClick={onRunSimulation}>
            <PlayIcon />
            <span>Jalankan Simulasi</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}

/* ---------- Screen 4: Interactive 3x3 Mini Spreadsheet ---------- */

type MiniSpreadsheetLabProps = {
  context: string;
  fixedDefectIds: readonly SpreadsheetDefectId[];
  lastCleanCellId: SpreadsheetCellId | null;
  cleanTapNonce: number;
  sheetStatusLabel: string;
  allFixed: boolean;
  onTapCell: (cellId: SpreadsheetCellId) => void;
};

export function MiniSpreadsheetLab({
  context,
  fixedDefectIds,
  lastCleanCellId,
  cleanTapNonce,
  sheetStatusLabel,
  allFixed,
  onTapCell,
}: MiniSpreadsheetLabProps) {
  const headerFixed = fixedDefectIds.includes("h-merged");
  const valueFixed = fixedDefectIds.includes("r1-mixed");

  return (
    <div className="l4-sheet-wrap">
      <ContextStrip text={context} />

      <div className={`l4-sheet-frame${allFixed ? " is-ready" : ""}`}>
        <div className="l4-sheet-toolbar">
          <span className="l4-sheet-name">Rekap Fasilitas Kesehatan</span>
          <div className="l4-sheet-badges">
            {allFixed ? (
              <motion.span
                className="l4-phase-stamp"
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
              >
                Fase 3: Pembangunan
              </motion.span>
            ) : null}
            <span className={`l4-status-pill${allFixed ? " is-ok" : " is-warn"}`}>
              {sheetStatusLabel}
            </span>
          </div>
        </div>

        <div
          className="l4-sheet-grid"
          role="grid"
          aria-label="Template tabel Rekap Fasilitas Kesehatan"
        >
          {/* Spreadsheet Column Letters */}
          <div className="l4-sheet-corner" aria-hidden="true" />
          <div className="l4-sheet-col-head" aria-hidden="true">A</div>
          <div className="l4-sheet-col-head" aria-hidden="true">B</div>
          <div className="l4-sheet-col-head" aria-hidden="true">C</div>

          {/* Row 1: Header row */}
          <div className="l4-sheet-row-num" aria-hidden="true">1</div>
          <button
            key={lastCleanCellId === "h-kec" ? `h-kec-${cleanTapNonce}` : "h-kec"}
            type="button"
            className={`l4-cell l4-cell--header${lastCleanCellId === "h-kec" ? " is-clean-ping" : ""}`}
            onClick={() => onTapCell("h-kec")}
          >
            Kecamatan
          </button>

          {headerFixed ? (
            <>
              <motion.div
                className="l4-cell l4-cell--header is-repaired"
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                Jumlah
              </motion.div>
              <motion.div
                className="l4-cell l4-cell--header is-repaired"
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2, delay: 0.06 }}
              >
                Satuan
              </motion.div>
            </>
          ) : (
            <button
              type="button"
              className="l4-cell l4-cell--header l4-cell--span2"
              onClick={() => onTapCell("h-merged")}
            >
              Jumlah &amp; Satuan
            </button>
          )}

          {/* Row 2: Sangir row */}
          <div className="l4-sheet-row-num" aria-hidden="true">2</div>
          <button
            key={lastCleanCellId === "r1-kec" ? `r1-kec-${cleanTapNonce}` : "r1-kec"}
            type="button"
            className={`l4-cell${lastCleanCellId === "r1-kec" ? " is-clean-ping" : ""}`}
            onClick={() => onTapCell("r1-kec")}
          >
            Sangir
          </button>

          {valueFixed ? (
            <>
              <motion.div
                className="l4-cell l4-cell--num is-repaired"
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2 }}
              >
                14
              </motion.div>
              <motion.div
                className="l4-cell is-repaired"
                initial={{ scale: 0.94, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.2, delay: 0.06 }}
              >
                unit
              </motion.div>
            </>
          ) : (
            <button
              type="button"
              className="l4-cell l4-cell--span2"
              onClick={() => onTapCell("r1-mixed")}
            >
              14 buah
            </button>
          )}

          {/* Row 3: Sungai Pagu clean decoy row */}
          <div className="l4-sheet-row-num" aria-hidden="true">3</div>
          <button
            key={lastCleanCellId === "r2-kec" ? `r2-kec-${cleanTapNonce}` : "r2-kec"}
            type="button"
            className={`l4-cell${lastCleanCellId === "r2-kec" ? " is-clean-ping" : ""}`}
            onClick={() => onTapCell("r2-kec")}
          >
            Sungai Pagu
          </button>
          <button
            key={lastCleanCellId === "r2-num" ? `r2-num-${cleanTapNonce}` : "r2-num"}
            type="button"
            className={`l4-cell l4-cell--num${lastCleanCellId === "r2-num" ? " is-clean-ping" : ""}`}
            onClick={() => onTapCell("r2-num")}
          >
            11
          </button>
          <button
            key={lastCleanCellId === "r2-unit" ? `r2-unit-${cleanTapNonce}` : "r2-unit"}
            type="button"
            className={`l4-cell${lastCleanCellId === "r2-unit" ? " is-clean-ping" : ""}`}
            onClick={() => onTapCell("r2-unit")}
          >
            unit
          </button>
        </div>
      </div>
    </div>
  );
}

/* ---------- Screen 5: Fase 4 Collector Briefing Lab ---------- */

type CollectorBriefingLabProps = {
  context: string;
  briefed: boolean | null;
  rows: readonly BriefingRow[];
  result: BriefingResult | null;
  onToggleBriefing: (next: boolean) => void;
  onRun: () => void;
};

export function CollectorBriefingLab({
  context,
  briefed,
  rows,
  result,
  onToggleBriefing,
  onRun,
}: CollectorBriefingLabProps) {
  return (
    <div className="l4-briefing-wrap">
      <ContextStrip text={context} />

      <div className="l4-briefing-card">
        <div className="l4-preview-head">
          <span className="l4-preview-title">Catatan Petugas Lapangan (Fase 4)</span>
          <span className={`l4-status-pill${result?.passed ? " is-ok" : " is-warn"}`}>
            {result ? result.statusLabel : "Belum diuji"}
          </span>
        </div>

        <div className="l4-preview-rows" aria-live="polite">
          {rows.map((row) => (
            <div
              key={`${row.id}-${row.aligned ? "ok" : "raw"}`}
              className={`l4-preview-row${row.aligned ? " is-clean" : ""}`}
            >
              <span className="l4-preview-kec">{row.kecamatan}</span>
              <span className="l4-preview-val">{row.officerNote}</span>
            </div>
          ))}
        </div>

        <div className="l4-briefing-controls">
          <div className="l4-briefing-toggle" role="group" aria-label="Pilih langkah pembekalan petugas">
            <button
              type="button"
              className={`l4-brief-opt${briefed === false ? " is-selected" : ""}${
                result && !result.passed && briefed === false ? " is-wrong" : ""
              }`}
              aria-pressed={briefed === false}
              disabled={Boolean(result?.passed)}
              onClick={() => onToggleBriefing(false)}
            >
              Kirim surat edaran &amp; formulir ke grup WA kecamatan
            </button>
            <button
              type="button"
              className={`l4-brief-opt${briefed === true ? " is-selected" : ""}${
                result?.passed && briefed === true ? " is-lime" : ""
              }`}
              aria-pressed={briefed === true}
              disabled={Boolean(result?.passed)}
              onClick={() => onToggleBriefing(true)}
            >
              Adakan briefing contoh kasus rusak berat (Pelatihan)
            </button>
          </div>

          {!result?.passed ? (
            <div className="pl-run-bar">
              <button
                type="button"
                className="run-btn"
                disabled={briefed === null}
                onClick={onRun}
              >
                <PlayIcon />
                <span>Uji Pengumpulan</span>
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

/* ---------- Screen 6: Single-Case Root-Cause Card ---------- */

type RootCauseCaseCardProps = {
  item: RootCauseCase;
  solved: boolean;
};

export function RootCauseCaseCard({ item, solved }: RootCauseCaseCardProps) {
  return (
    <div className={`l4-case-card${solved ? " is-solved" : ""}`}>
      <div className="l4-case-head">
        <span className="l4-case-kicker">{item.kicker}</span>
        <span className={`l4-status-pill${solved ? " is-ok" : " is-warn"}`}>
          {solved ? "Akar Masalah Ditemukan" : "Perlu Diagnosis"}
        </span>
      </div>
      <p className="l4-case-text">&ldquo;{item.symptom}&rdquo;</p>
    </div>
  );
}

/* ---------- Screen 6: Interactive 4-Station Deliverable Map ---------- */

type UpstreamStationMapProps = {
  selectedPhaseId: UpstreamPhaseId | null;
  onSelectPhase: (phaseId: UpstreamPhaseId) => void;
};

export function UpstreamStationMap({
  selectedPhaseId,
  onSelectPhase,
}: UpstreamStationMapProps) {
  const activePhase =
    UPSTREAM_PHASES.find((phase) => phase.id === selectedPhaseId) ?? null;

  return (
    <div className="l4-station-wrap">
      <UpstreamDominoRail
        selectedPhaseId={selectedPhaseId}
        waveActive={activePhase !== null}
        waveFromIndex={0}
        waveTargetIndex={
          activePhase ? ((activePhase.number - 1) as 0 | 1 | 2 | 3) : 0
        }
        ariaLabel="Peta interaktif Fase 1 sampai Fase 4"
        onSelect={onSelectPhase}
      />

      <div className="l4-deliverable-tray" aria-live="polite">
        <AnimatePresence mode="wait">
          {activePhase ? (
            <motion.div
              key={activePhase.id}
              className="l4-deliverable-content"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.16 }}
            >
              <div className="l4-deliverable-head">
                <strong>Fase {activePhase.number}: {activePhase.name}</strong>
                <span className="l4-deliverable-chip">
                  {activePhase.deliverableChip}
                </span>
              </div>
              <p className="l4-deliverable-desc">{activePhase.deliverableDetail}</p>
            </motion.div>
          ) : (
            <motion.p
              key="empty"
              className="l4-deliverable-empty"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              Ketuk salah satu fase di atas untuk melihat keluaran utama OPD.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
