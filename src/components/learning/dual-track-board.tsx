"use client";

import { AnimatePresence, motion } from "motion/react";
import {
  CIRCUIT_ACTIVITIES,
  PLAN_AUDIT_ROWS,
  SCREEN_1_BASELINE_METRICS,
  SCREEN_1_CONTEXT,
  SCREEN_1_OPTIONS,
  SCREEN_2_BASELINE_ROWS,
  SCREEN_2_CONTEXT,
  SCREEN_2_OPTIONS,
  SCREEN_3_CONTEXT,
  SCREEN_4_CONTEXT,
  TRACK_COMPARISONS,
  type CircuitActivityId,
  type CircuitEvaluation,
  type CircuitState,
  type PlanRowId,
  type ResourceMetric,
  type Screen1PathId,
  type Screen1Result,
  type Screen2PathId,
  type Screen2Result,
  type TrackId,
  type TriageCase,
  type TriageEvaluation,
} from "@/domain/learning/langkah-3";

// ---------- Inline Vector Glyphs ----------

function FolderGlyph() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M3.5 6.5a2 2 0 0 1 2-2h4.2l2 2.2h6.8a2 2 0 0 1 2 2v8.8a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2v-11Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M7.5 12.5h9M7.5 15.8h6"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function HouseRouteGlyph() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4 11.2 12 4.5l8 6.7"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M6.2 10v8.5h11.6V10"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <path
        d="M10.2 18.5v-4.2h3.6v4.2"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function LedgerGlyph() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="4.5"
        y="3.5"
        width="15"
        height="17"
        rx="2.5"
        stroke="currentColor"
        strokeWidth="1.9"
      />
      <path
        d="M8 8.2h8M8 12h8M8 15.8h4.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

function InterviewGlyph() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <path
        d="M4.5 6.5a2.5 2.5 0 0 1 2.5-2.5h10a2.5 2.5 0 0 1 2.5 2.5v7a2.5 2.5 0 0 1-2.5 2.5h-5.8L7.5 19.5V16H7a2.5 2.5 0 0 1-2.5-2.5v-7Z"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinejoin="round"
      />
      <circle cx="9.2" cy="10" r="1.1" fill="currentColor" />
      <circle cx="12" cy="10" r="1.1" fill="currentColor" />
      <circle cx="14.8" cy="10" r="1.1" fill="currentColor" />
    </svg>
  );
}

function CheckGlyph() {
  return (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M3.2 8.4 6.5 11.7 12.8 4.8"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

// ---------- Screen 1: Resource Meter + Path Cards ----------

type ResourcePathLabProps = {
  selected: Screen1PathId | null;
  result: Screen1Result | null;
  runNonce: number;
  onSelect: (id: Screen1PathId) => void;
  onRun: () => void;
};

function meterColor(tone: ResourceMetric["tone"]): string {
  if (tone === "good") return "var(--accent-lime)";
  if (tone === "danger") return "#ef4444";
  return "var(--ink-16)";
}

export function ResourcePathLab({
  selected,
  result,
  runNonce,
  onSelect,
  onRun,
}: ResourcePathLabProps) {
  const metrics = result ? result.metrics : SCREEN_1_BASELINE_METRICS;
  const meterStateClass = result
    ? result.passed
      ? "is-good"
      : "is-danger"
    : "is-idle";

  return (
    <div className="dt-stack">
      <div className="dt-context-strip">
        <span className="dt-context-pill">Tugas OPD</span>
        <span className="dt-context-text">
          {SCREEN_1_CONTEXT.replace(/^Tugas OPD:\s*/, "")}
        </span>
      </div>

      <div className="dt-choice-grid" role="group" aria-label="Pilihan cara pengumpulan data">
        {SCREEN_1_OPTIONS.map((option) => {
          const isSelected = selected === option.id;
          const isTestedOption = result?.choice === option.id;
          const stateClass = isTestedOption
            ? result.passed
              ? "is-success"
              : "is-error"
            : isSelected
              ? "is-selected"
              : "";

          return (
            <button
              key={option.id}
              type="button"
              className={`dt-path-card ${stateClass}`.trim()}
              aria-pressed={isSelected}
              onClick={() => onSelect(option.id)}
            >
              <span className="dt-path-icon" aria-hidden="true">
                {option.id === "puskesmas-report" ? <FolderGlyph /> : <HouseRouteGlyph />}
              </span>
              <span className="dt-path-label">{option.label}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        key={`meter-${runNonce}`}
        className={`dt-meter-card ${meterStateClass}`}
        animate={
          result && !result.passed
            ? { x: [0, -5, 5, -3, 3, 0] }
            : { x: 0 }
        }
        transition={{ duration: 0.34 }}
      >
        <div className="dt-meter-head">
          <span className="dt-panel-title">Meter Sumber Daya</span>
          {result?.trackRevealed === "kompromin" ? (
            <span className="dt-track-badge is-kompromin">Jalur Kompromin</span>
          ) : result ? (
            <span className="dt-track-badge is-alert">Beban Berlebih</span>
          ) : (
            <span className="dt-panel-sub">Pilih jalur lalu uji</span>
          )}
        </div>

        <div className="dt-meter-rows">
          {metrics.map((metric) => {
            const fillWidth = Math.max(0, Math.min(100, metric.level)) * 2.2;
            return (
              <div key={metric.id} className="dt-meter-row">
                <span className="dt-meter-name">{metric.label}</span>
                <svg
                  className="dt-meter-svg"
                  viewBox="0 0 220 18"
                  role="img"
                  aria-label={`${metric.label}: ${metric.statusLabel}`}
                >
                  <rect
                    x="1"
                    y="1"
                    width="218"
                    height="16"
                    rx="8"
                    fill="var(--bg-panel)"
                    stroke="var(--ink)"
                    strokeWidth="1.5"
                  />
                  <line x1="74" y1="2" x2="74" y2="16" stroke="var(--ink-16)" strokeWidth="1" />
                  <line x1="147" y1="2" x2="147" y2="16" stroke="var(--ink-16)" strokeWidth="1" />
                  <motion.rect
                    x="2.5"
                    y="2.5"
                    height="13"
                    rx="6.5"
                    fill={meterColor(metric.tone)}
                    initial={{ width: 0 }}
                    animate={{ width: Math.max(0, fillWidth - 5) }}
                    transition={{ type: "spring", stiffness: 210, damping: 22 }}
                  />
                </svg>
                <span className={`dt-meter-tag is-${metric.tone}`}>
                  {metric.statusLabel}
                </span>
              </div>
            );
          })}
        </div>
      </motion.div>

      <div className="pl-run-bar">
        <button
          type="button"
          className="run-btn"
          disabled={!selected}
          onClick={onRun}
        >
          Coba Jalur
        </button>
      </div>
    </div>
  );
}

// ---------- Screen 2: Result Preview + Path Cards ----------

type ResultPreviewLabProps = {
  selected: Screen2PathId | null;
  result: Screen2Result | null;
  runNonce: number;
  onSelect: (id: Screen2PathId) => void;
  onRun: () => void;
};

export function ResultPreviewLab({
  selected,
  result,
  runNonce,
  onSelect,
  onRun,
}: ResultPreviewLabProps) {
  const rows = result ? result.rows : SCREEN_2_BASELINE_ROWS;
  const previewStateClass = result
    ? result.passed
      ? "is-good"
      : "is-danger"
    : "is-idle";

  return (
    <div className="dt-stack">
      <div className="dt-context-strip">
        <span className="dt-context-pill">Tugas OPD</span>
        <span className="dt-context-text">
          {SCREEN_2_CONTEXT.replace(/^Tugas OPD:\s*/, "")}
        </span>
      </div>

      <div className="dt-choice-grid" role="group" aria-label="Pilihan cara mengumpulkan alasan wisatawan">
        {SCREEN_2_OPTIONS.map((option) => {
          const isSelected = selected === option.id;
          const isTestedOption = result?.choice === option.id;
          const stateClass = isTestedOption
            ? result.passed
              ? "is-success"
              : "is-error"
            : isSelected
              ? "is-selected"
              : "";

          return (
            <button
              key={option.id}
              type="button"
              className={`dt-path-card ${stateClass}`.trim()}
              aria-pressed={isSelected}
              onClick={() => onSelect(option.id)}
            >
              <span className="dt-path-icon" aria-hidden="true">
                {option.id === "hotel-records" ? <LedgerGlyph /> : <InterviewGlyph />}
              </span>
              <span className="dt-path-label">{option.label}</span>
            </button>
          );
        })}
      </div>

      <motion.div
        key={`preview-${runNonce}`}
        className={`dt-preview-card ${previewStateClass}`}
        animate={
          result && !result.passed
            ? { x: [0, -5, 5, -3, 3, 0] }
            : { x: 0 }
        }
        transition={{ duration: 0.34 }}
      >
        <div className="dt-meter-head">
          <span className="dt-panel-title">
            {result ? result.previewTitle : "Pratinjau Hasil"}
          </span>
          {result?.trackRevealed === "survei" ? (
            <span className="dt-track-badge is-survei">Jalur Survei</span>
          ) : result ? (
            <span className="dt-track-badge is-alert">Kolom Kosong</span>
          ) : (
            <span className="dt-panel-sub">Pilih jalur lalu uji</span>
          )}
        </div>

        <div className="dt-preview-rows" aria-live="polite">
          {rows.map((row) => (
            <div
              key={row.field}
              className={`dt-preview-row${row.isMissing ? " is-missing" : ""}`}
            >
              <span className="dt-preview-key">{row.field}</span>
              <span className={`dt-preview-val${row.isMissing ? " is-missing" : ""}`}>
                {row.value}
              </span>
            </div>
          ))}
        </div>
      </motion.div>

      <div className="pl-run-bar">
        <button
          type="button"
          className="run-btn"
          disabled={!selected}
          onClick={onRun}
        >
          Coba Jalur
        </button>
      </div>
    </div>
  );
}

// ---------- Screen 3: Animated SVG Dual-Track Circuit Pruner ----------

type KomprominCircuitBoardProps = {
  circuitState: CircuitState;
  evaluation: CircuitEvaluation | null;
  runNonce: number;
  onToggle: (id: CircuitActivityId) => void;
  onTest: () => void;
  onReset: () => void;
};

const NODE_X = [126, 204, 282, 360, 438, 516] as const;

export function KomprominCircuitBoard({
  circuitState,
  evaluation,
  runNonce,
  onToggle,
  onTest,
  onReset,
}: KomprominCircuitBoardProps) {
  const misconfiguredSet = new Set(evaluation?.misconfiguredIds ?? []);
  const allOn = Object.values(circuitState).every(Boolean);
  const circuitPassed = Boolean(evaluation?.passed);

  return (
    <div className="dt-stack">
      <div className="dt-context-strip">
        <span className="dt-context-pill">Jalur aktif</span>
        <span className="dt-context-text">
          {SCREEN_3_CONTEXT.replace(/^Jalur aktif:\s*/, "")}
        </span>
      </div>

      <motion.div
        key={`circuit-${runNonce}`}
        className={`dt-circuit-shell${circuitPassed ? " is-passed" : evaluation ? " is-fault" : ""}`}
        animate={
          evaluation && !evaluation.passed
            ? { x: [0, -4, 4, -2, 2, 0] }
            : { x: 0 }
        }
        transition={{ duration: 0.3 }}
      >
        <svg
          className="dt-circuit-svg"
          viewBox="0 0 640 100"
          role="img"
          aria-label="Diagram sirkuit enam aktivitas jalur Kompromin"
        >
          {/* Base rail between terminals */}
          <line
            x1="80"
            y1="40"
            x2="560"
            y2="40"
            stroke="var(--ink-16)"
            strokeWidth="4"
            strokeLinecap="round"
          />

          {/* Animated active signal line */}
          <motion.line
            x1="80"
            y1="40"
            x2="560"
            y2="40"
            stroke={circuitPassed ? "#4da80b" : "var(--ink)"}
            strokeWidth={circuitPassed ? "4.5" : "2.5"}
            strokeDasharray={circuitPassed ? "10 6" : "0"}
            animate={
              circuitPassed
                ? { strokeDashoffset: [32, 0] }
                : { strokeDashoffset: 0 }
            }
            transition={
              circuitPassed
                ? { repeat: Infinity, duration: 1.1, ease: "linear" }
                : { duration: 0.2 }
            }
          />

          {/* Input terminal */}
          <rect
            x="10"
            y="24"
            width="72"
            height="32"
            rx="10"
            fill="var(--ink)"
          />
          <text
            x="46"
            y="44"
            textAnchor="middle"
            fill="var(--white)"
            fontSize="11"
            fontWeight="600"
          >
            Catatan
          </text>

          {/* Output terminal */}
          <rect
            x="558"
            y="24"
            width="72"
            height="32"
            rx="10"
            fill={circuitPassed ? "var(--accent-lime)" : "var(--bg-card)"}
            stroke="var(--ink)"
            strokeWidth="1.8"
          />
          <text
            x="594"
            y="44"
            textAnchor="middle"
            fill="var(--ink)"
            fontSize="11"
            fontWeight="600"
          >
            Tabel
          </text>

          {/* 6 circuit switches & bypass bridges */}
          {CIRCUIT_ACTIVITIES.map((activity, idx) => {
            const cx = NODE_X[idx];
            const isOn = circuitState[activity.id];
            const isFault = misconfiguredSet.has(activity.id);
            const nodeFill = isFault
              ? "#fee2e2"
              : circuitPassed && isOn
                ? "var(--accent-lime)"
                : isOn
                  ? "var(--accent-yellow)"
                  : "var(--bg-panel)";
            const nodeStroke = isFault ? "#b91c1c" : "var(--ink)";

            return (
              <g key={activity.id}>
                {/* Bypass trace underneath when OFF */}
                <path
                  d={`M ${cx - 24} 40 Q ${cx} 74 ${cx + 24} 40`}
                  fill="none"
                  stroke={
                    !isOn
                      ? isFault
                        ? "#b91c1c"
                        : circuitPassed
                          ? "#4da80b"
                          : "var(--ink)"
                      : "var(--ink-16)"
                  }
                  strokeWidth={!isOn ? "2.4" : "1.2"}
                  strokeDasharray={!isOn ? "4 3" : "2 4"}
                />

                {/* Main node indicator */}
                <circle
                  cx={cx}
                  cy="40"
                  r="16"
                  fill={nodeFill}
                  stroke={nodeStroke}
                  strokeWidth={isFault ? "2.4" : "1.8"}
                  opacity={isOn || isFault ? 1 : 0.65}
                />
                <text
                  x={cx}
                  y="45"
                  textAnchor="middle"
                  fill={isFault ? "#991b1b" : "var(--ink)"}
                  fontSize="13"
                  fontWeight="700"
                >
                  {activity.code}
                </text>

                {/* Status caption below bypass */}
                <text
                  x={cx}
                  y="90"
                  textAnchor="middle"
                  fill={isFault ? "#b91c1c" : "var(--ink-secondary)"}
                  fontSize="11"
                  fontWeight="700"
                >
                  {isOn ? "ON" : "OFF"}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="dt-switch-grid" role="group" aria-label="Sakelar aktivitas Kompromin">
          {CIRCUIT_ACTIVITIES.map((activity) => {
            const isOn = circuitState[activity.id];
            const isFault = misconfiguredSet.has(activity.id);
            const isPass = circuitPassed && isOn;

            return (
              <button
                key={activity.id}
                type="button"
                role="switch"
                aria-checked={isOn}
                className={`dt-switch-btn${isOn ? " is-on" : " is-off"}${isFault ? " is-fault" : ""}${isPass ? " is-pass" : ""}`}
                onClick={() => onToggle(activity.id)}
              >
                <div className="dt-switch-top">
                  <span className="dt-switch-num">{activity.code}</span>
                  <span className={`dt-toggle-track${isOn ? " is-on" : ""}`} aria-hidden="true">
                    <motion.span
                      className="dt-toggle-thumb"
                      animate={{ x: isOn ? 18 : 0 }}
                      transition={{ type: "spring", stiffness: 420, damping: 28 }}
                    />
                  </span>
                </div>
                <span className="dt-switch-label">{activity.label}</span>
                <span className="dt-switch-hint">{activity.hint}</span>
              </button>
            );
          })}
        </div>
      </motion.div>

      <div className="pl-run-bar">
        <button type="button" className="run-btn" onClick={onTest}>
          Uji Jalur
        </button>
        {!allOn && !circuitPassed ? (
          <button type="button" className="reset-btn" onClick={onReset}>
            Nyalakan Semua
          </button>
        ) : null}
      </div>
    </div>
  );
}

// ---------- Screen 4: Plan Audit Card ----------

type PlanAuditCardProps = {
  fixed: boolean;
  checkedRows: readonly PlanRowId[];
  lastTapped: PlanRowId | null;
  onTapRow: (rowId: PlanRowId) => void;
};

export function PlanAuditCard({
  fixed,
  checkedRows,
  lastTapped,
  onTapRow,
}: PlanAuditCardProps) {
  return (
    <div className="dt-stack">
      <div className={`dt-plan-sheet${fixed ? " is-fixed" : ""}`}>
        <div className="dt-plan-head">
          <span className="dt-context-pill">Dokumen Rencana</span>
          <span className="dt-plan-title">{SCREEN_4_CONTEXT}</span>
        </div>

        <div className="dt-plan-rows" role="group" aria-label="Bagian rencana kegiatan Kompromin">
          {PLAN_AUDIT_ROWS.map((row) => {
            const isRepaired = fixed && row.isMismatch;
            const isVerifiedFit = checkedRows.includes(row.id) && !row.isMismatch;
            const isActiveTap = lastTapped === row.id;

            return (
              <motion.button
                key={row.id}
                type="button"
                className={`dt-plan-row${isRepaired ? " is-repaired" : ""}${isVerifiedFit ? " is-fit" : ""}${isActiveTap ? " is-last" : ""}`}
                disabled={fixed}
                whileTap={fixed ? undefined : { scale: 0.99 }}
                onClick={() => onTapRow(row.id)}
              >
                <span className="dt-plan-prefix">{row.prefix}</span>
                <span className="dt-plan-value">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span
                      key={isRepaired ? "fixed" : "orig"}
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -6 }}
                      transition={{ duration: 0.18 }}
                      className="dt-plan-text"
                    >
                      {isRepaired ? row.fixedText : row.originalText}
                    </motion.span>
                  </AnimatePresence>
                </span>
                {isRepaired ? (
                  <span className="dt-plan-status is-repaired">
                    <CheckGlyph />
                    <span>Diperbaiki</span>
                  </span>
                ) : isVerifiedFit ? (
                  <span className="dt-plan-status is-fit">Cocok</span>
                ) : null}
              </motion.button>
            );
          })}
        </div>
      </div>
    </div>
  );
}

// ---------- Screen 5: Single-Card Rapid Triage Desk ----------

type RapidTriageDeskProps = {
  caseIndex: number;
  totalCases: number;
  currentCase: TriageCase;
  solved: boolean;
  evaluation: TriageEvaluation | null;
  wrongNonce: number;
  onRoute: (track: TrackId) => void;
};

export function RapidTriageDesk({
  caseIndex,
  totalCases,
  currentCase,
  solved,
  evaluation,
  wrongNonce,
  onRoute,
}: RapidTriageDeskProps) {
  const activeLeft =
    evaluation?.chosenTrack === "kompromin"
      ? evaluation.passed
        ? "success"
        : "error"
      : "idle";
  const activeRight =
    evaluation?.chosenTrack === "survei"
      ? evaluation.passed
        ? "success"
        : "error"
      : "idle";

  const leftStroke =
    activeLeft === "success"
      ? "#4da80b"
      : activeLeft === "error"
        ? "#b91c1c"
        : "var(--ink-24)";
  const rightStroke =
    activeRight === "success"
      ? "#4da80b"
      : activeRight === "error"
        ? "#b91c1c"
        : "var(--ink-24)";

  return (
    <div className="dt-stack">
      <div className="dt-triage-bar">
        <span className="dt-context-pill">
          Kasus {caseIndex + 1} dari {totalCases}
        </span>
        <div className="dt-triage-pips" aria-hidden="true">
          {Array.from({ length: totalCases }, (_, i) => {
            const isDone = i < caseIndex || (i === caseIndex && solved);
            const isCurrent = i === caseIndex && !solved;
            return (
              <span
                key={i}
                className={`dt-triage-pip${isDone ? " is-done" : ""}${isCurrent ? " is-current" : ""}`}
              />
            );
          })}
        </div>
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={`${currentCase.id}-${wrongNonce}`}
          className={`dt-triage-card${solved ? " is-solved" : evaluation && !evaluation.passed ? " is-bounce" : ""}`}
          initial={{ opacity: 0, y: 10 }}
          animate={
            evaluation && !evaluation.passed
              ? { opacity: 1, y: 0, x: [0, -7, 7, -4, 4, 0] }
              : { opacity: 1, y: 0, x: 0 }
          }
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.24 }}
        >
          <span className="dt-triage-kicker">Permintaan Data OPD</span>
          <p className="dt-triage-title">{currentCase.title}</p>
        </motion.div>
      </AnimatePresence>

      {/* Animated SVG Y-track switch connecting active card to Kompromin & Survei rails */}
      <svg
        className="dt-rail-svg"
        viewBox="0 0 420 56"
        aria-hidden="true"
      >
        <path
          d="M 210 4 L 210 20 C 210 34 108 24 108 52"
          fill="none"
          stroke={leftStroke}
          strokeWidth={activeLeft !== "idle" ? "4" : "2.2"}
          strokeLinecap="round"
        />
        <path
          d="M 210 4 L 210 20 C 210 34 312 24 312 52"
          fill="none"
          stroke={rightStroke}
          strokeWidth={activeRight !== "idle" ? "4" : "2.2"}
          strokeLinecap="round"
        />
        <circle
          cx="210"
          cy="18"
          r="6"
          fill={solved ? "var(--accent-lime)" : "var(--bg-card)"}
          stroke="var(--ink)"
          strokeWidth="2"
        />
      </svg>

      <div className="dt-track-switches" role="group" aria-label="Pilih jalur pengumpulan data">
        {(["kompromin", "survei"] as const).map((trackId) => {
          const isChosen = evaluation?.chosenTrack === trackId;
          const isSuccess = isChosen && evaluation?.passed;
          const isError = isChosen && !evaluation?.passed;

          return (
            <button
              key={trackId}
              type="button"
              className={`dt-track-btn${isSuccess ? " is-success" : ""}${isError ? " is-error" : ""}`}
              disabled={solved}
              onClick={() => onRoute(trackId)}
            >
              <span className="dt-track-btn-name">
                {trackId === "kompromin" ? "Kompromin" : "Survei"}
              </span>
              {isSuccess ? (
                <span className="dt-track-check" aria-hidden="true">
                  <CheckGlyph />
                </span>
              ) : null}
            </button>
          );
        })}
      </div>
    </div>
  );
}

// ---------- Screen 6: Live Comparison Switch ----------

type TrackComparisonBoardProps = {
  activeTrack: TrackId;
  onSelectTrack: (track: TrackId) => void;
};

export function TrackComparisonBoard({
  activeTrack,
  onSelectTrack,
}: TrackComparisonBoardProps) {
  const comparison = TRACK_COMPARISONS[activeTrack];

  return (
    <div className="dt-stack">
      <div className="dt-compare-toggle" role="tablist" aria-label="Perbandingan Kompromin dan Survei">
        {(["kompromin", "survei"] as const).map((trackId) => {
          const isActive = activeTrack === trackId;
          return (
            <button
              key={trackId}
              type="button"
              role="tab"
              aria-selected={isActive}
              className={`dt-compare-tab${isActive ? " is-active" : ""}`}
              onClick={() => onSelectTrack(trackId)}
            >
              {TRACK_COMPARISONS[trackId].label}
            </button>
          );
        })}
      </div>

      <AnimatePresence mode="wait">
        <motion.div
          key={comparison.id}
          className={`dt-compare-panel is-${comparison.id}`}
          role="tabpanel"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.18 }}
        >
          <div className="dt-compare-head">
            <span className={`dt-track-badge is-${comparison.id}`}>
              {comparison.label}
            </span>
            <span className="dt-compare-fullname">{comparison.fullName}</span>
          </div>

          <div className="dt-compare-rows">
            {comparison.rows.map((row) => (
              <div key={row.aspect} className="dt-compare-row">
                <span className="dt-compare-aspect">{row.aspect}</span>
                <span className="dt-compare-value">{row.value}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
