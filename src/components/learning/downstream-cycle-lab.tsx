"use client";

import { motion } from "motion/react";
import {
  DOWNSTREAM_PHASES,
  getLiveBarChartData,
  SCREEN_1_TABLE_ROWS,
  SCREEN_2_ACTIONS,
  SCREEN_2_RAW_ROWS,
  SCREEN_3_FILES,
  SCREEN_3_TESTS,
  SCREEN_4_CYCLE_OPTIONS,
  SUMMARY_LOOP_NODES,
  type CycleDecisionId,
  type CycleEngineState,
  type CycleRunResult,
  type DownstreamCase,
  type DownstreamPhaseId,
  type PosyanduRowId,
  type PrivacyActionId,
  type PrivacyEvaluationResult,
  type ReleaseFileId,
  type ReleaseTestId,
  type SummaryLoopPhaseId,
  type TableDefectId,
} from "@/domain/learning/langkah-5";

function PlayIcon() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
      <path d="M3 2.2L11.5 7L3 11.8V2.2Z" />
    </svg>
  );
}

/* ==========================================================================
   SCREEN 1: Split Live 5-Row Mini Table + Live Animated SVG Bar Chart
   ========================================================================== */

type TableChartCleanerLabProps = {
  fixedDefectIds: readonly TableDefectId[];
  statusLabel: string;
  lastCleanRowId: PosyanduRowId | null;
  cleanNonce: number;
  onTapRow: (rowId: PosyanduRowId) => void;
};

export function TableChartCleanerLab({
  fixedDefectIds,
  statusLabel,
  lastCleanRowId,
  cleanNonce,
  onTapRow,
}: TableChartCleanerLabProps) {
  const dupFixed = fixedDefectIds.includes("row-sangir-dup");
  const outlierFixed = fixedDefectIds.includes("row-pauh-duo");
  const chart = getLiveBarChartData(fixedDefectIds);

  return (
    <div className="l5-cleaner-lab">
      <div className="l5-lab-header">
        <span className="l5-lab-title">Jumlah Posyandu Aktif</span>
        <span
          className={`l5-status-pill${chart.isBalanced ? " is-ok" : " is-warn"}`}
        >
          {statusLabel}
        </span>
      </div>

      <div className="l5-cleaner-split">
        {/* Left: Compact 5-row clickable mini table (zero pre-warning badges) */}
        <div
          className="l5-table-card"
          role="group"
          aria-label="Tabel data mentah Posyandu per kecamatan"
        >
          <div className="l5-table-head" aria-hidden="true">
            <span>Kecamatan</span>
            <span className="l5-num-col">Jumlah</span>
          </div>

          <div className="l5-table-body">
            {SCREEN_1_TABLE_ROWS.map((row) => {
              const isDupRemoved = row.id === "row-sangir-dup" && dupFixed;
              const isOutlierFixed =
                row.id === "row-pauh-duo" && outlierFixed;
              const isNeutralConfirm =
                lastCleanRowId === row.id && !isDupRemoved && !isOutlierFixed;

              const displayVal = isOutlierFixed
                ? row.correctedValue
                : row.rawValue;

              return (
                <motion.button
                  key={
                    isNeutralConfirm
                      ? `${row.id}-ok-${cleanNonce}`
                      : row.id
                  }
                  type="button"
                  className={`l5-table-row${
                    isDupRemoved ? " is-removed" : ""
                  }${isOutlierFixed ? " is-fixed" : ""}${
                    isNeutralConfirm ? " is-neutral-ok" : ""
                  }`}
                  onClick={() => onTapRow(row.id)}
                  aria-label={`${row.kecamatan}, jumlah ${displayVal}${
                    isDupRemoved
                      ? ", duplikat dihapus"
                      : isOutlierFixed
                        ? ", sudah dikoreksi"
                        : ""
                  }`}
                  animate={
                    isNeutralConfirm ? { scale: [1, 1.015, 1] } : undefined
                  }
                  transition={{ duration: 0.22 }}
                >
                  <span className="l5-row-kecamatan">{row.kecamatan}</span>
                  <span className="l5-row-value-wrap">
                    {isOutlierFixed ? (
                      <span className="l5-val-old" aria-hidden="true">
                        {row.rawValue}
                      </span>
                    ) : null}
                    <span className="l5-row-value">{displayVal}</span>
                    {isDupRemoved ? (
                      <span className="l5-row-tag is-removed">Dihapus</span>
                    ) : null}
                    {isOutlierFixed ? (
                      <span className="l5-row-tag is-fixed">Dikoreksi</span>
                    ) : null}
                  </span>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right: Live animated SVG Bar Chart */}
        <div
          className={`l5-chart-card${chart.isBalanced ? " is-balanced" : ""}`}
          aria-live="polite"
        >
          <div className="l5-chart-head">
            <span className="l5-chart-label">Grafik Batang Live</span>
            <span className="l5-chart-scale">Skala 0 sampai {chart.maxScale}</span>
          </div>

          <svg
            viewBox="0 0 320 206"
            className="l5-bar-svg"
            role="img"
            aria-label={`Grafik batang Posyandu dengan skala maksimum ${chart.maxScale}`}
          >
            {/* Horizontal grid lines */}
            <line
              x1="28"
              y1="26"
              x2="304"
              y2="26"
              stroke="rgba(22, 19, 33, 0.12)"
              strokeDasharray="4 4"
            />
            <line
              x1="28"
              y1="88"
              x2="304"
              y2="88"
              stroke="rgba(22, 19, 33, 0.12)"
              strokeDasharray="4 4"
            />
            <line
              x1="28"
              y1="150"
              x2="304"
              y2="150"
              stroke="#161321"
              strokeWidth="2"
            />

            {/* Y-axis scale marks */}
            <text x="22" y="30" textAnchor="end" className="l5-svg-axis">
              {chart.maxScale}
            </text>
            <text x="22" y="92" textAnchor="end" className="l5-svg-axis">
              {Math.round(chart.maxScale / 2)}
            </text>
            <text x="22" y="154" textAnchor="end" className="l5-svg-axis">
              0
            </text>

            {chart.bars.map((bar, idx) => {
              const slotWidth = 68;
              const barWidth = 40;
              const x = 44 + idx * slotWidth;
              const maxBarHeight = 122;
              const barHeight = Math.max(6, Math.round(bar.ratio * maxBarHeight));
              const y = 150 - barHeight;
              const barFill = chart.isBalanced
                ? "#8EF02B"
                : "#1BA8F0";

              return (
                <g key={bar.kecamatan}>
                  <motion.rect
                    x={x}
                    width={barWidth}
                    rx={6}
                    fill={barFill}
                    stroke="#161321"
                    strokeWidth="2"
                    initial={false}
                    animate={{ y, height: barHeight }}
                    transition={{
                      type: "spring",
                      stiffness: 220,
                      damping: 24,
                    }}
                  />
                  <motion.text
                    x={x + barWidth / 2}
                    textAnchor="middle"
                    className="l5-svg-val"
                    initial={false}
                    animate={{ y: Math.max(16, y - 7) }}
                    transition={{
                      type: "spring",
                      stiffness: 220,
                      damping: 24,
                    }}
                  >
                    {bar.value}
                  </motion.text>
                  <text
                    x={x + barWidth / 2}
                    y="172"
                    textAnchor="middle"
                    className="l5-svg-cat"
                  >
                    {bar.kecamatan === "Sungai Pagu" ? "S. Pagu" : bar.kecamatan}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>
      </div>
    </div>
  );
}

/* ==========================================================================
   SCREEN 2: Compact 4-Row Cross-Tab Privacy Disclosure Lab (Fase 6)
   ========================================================================== */

type PrivacyDisclosureLabProps = {
  result: PrivacyEvaluationResult | null;
  actionNonce: number;
  onChooseAction: (actionId: PrivacyActionId) => void;
};

export function PrivacyDisclosureLab({
  result,
  actionNonce,
  onChooseAction,
}: PrivacyDisclosureLabProps) {
  const rows = result ? result.rows : SCREEN_2_RAW_ROWS;
  const tableView = result?.tableView ?? "idle";

  return (
    <div className="l5-privacy-lab">
      <div className="l5-privacy-sheet">
        <div className="l5-sheet-header">
          <span className="l5-lab-title">
            Penerima Bantuan Khusus per Kecamatan
          </span>
          {tableView === "merged" ? (
            <span className="l5-status-pill is-ok">Fase 6: Analisis</span>
          ) : null}
        </div>

        {tableView === "deleted" ? (
          <motion.div
            key={`deleted-${actionNonce}`}
            className="l5-privacy-blank"
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.2 }}
          >
            <span>Tabel kosong tanpa data publikasi</span>
          </motion.div>
        ) : (
          <div className="l5-crosstab">
            <div className="l5-crosstab-head" aria-hidden="true">
              <span>Kecamatan</span>
              <span className="l5-num-col">Penerima</span>
            </div>

            {rows.map((row) => (
              <motion.div
                key={`${row.id}-${tableView}`}
                className={`l5-crosstab-row${
                  row.highlight === "exposed"
                    ? " is-exposed"
                    : row.highlight === "merged"
                      ? " is-merged"
                      : ""
                }`}
                initial={{ opacity: 0.6, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.2 }}
              >
                <span className="l5-crosstab-kec">{row.kecamatan}</span>
                <span className="l5-crosstab-count">{row.count}</span>
              </motion.div>
            ))}
          </div>
        )}

        {/* Visual callout appears ONLY AFTER learner chooses an action */}
        {result ? (
          <motion.div
            key={`callout-${result.actionId}-${actionNonce}`}
            className={`l5-privacy-callout is-${result.tableView}`}
            role="status"
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.2 }}
          >
            {result.callout}
          </motion.div>
        ) : null}
      </div>

      {/* Three neutral action buttons */}
      <div
        className="l5-privacy-actions"
        role="group"
        aria-label="Pilih tindakan publikasi untuk tabel penerima bantuan"
      >
        {SCREEN_2_ACTIONS.map((action) => {
          const isSelected = result?.actionId === action.id;
          const isSolved = result?.correct === true;
          return (
            <button
              key={action.id}
              type="button"
              className={`l5-action-btn${
                isSelected
                  ? result.correct
                    ? " is-correct"
                    : " is-wrong"
                  : ""
              }`}
              disabled={isSolved && !isSelected}
              onClick={() => onChooseAction(action.id)}
            >
              {action.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ==========================================================================
   SCREEN 3: Before / After Release File Tester (Fase 7: Diseminasi)
   ========================================================================== */

type ReleaseTesterLabProps = {
  completedTests: readonly ReleaseTestId[];
  selectedFileId: ReleaseFileId | null;
  solved: boolean;
  onRunTest: (testId: ReleaseTestId) => void;
  onSelectFile: (fileId: ReleaseFileId) => void;
};

export function ReleaseTesterLab({
  completedTests,
  selectedFileId,
  solved,
  onRunTest,
  onSelectFile,
}: ReleaseTesterLabProps) {
  return (
    <div className="l5-release-lab">
      {/* Two interactive reader test buttons */}
      <div
        className="l5-test-toolbar"
        role="group"
        aria-label="Uji keterpakaian kedua berkas rilis"
      >
        {SCREEN_3_TESTS.map((testDef) => {
          const isDone = completedTests.includes(testDef.id);
          return (
            <button
              key={testDef.id}
              type="button"
              className={`l5-test-btn${isDone ? " is-active" : ""}`}
              onClick={() => onRunTest(testDef.id)}
            >
              <span className="l5-test-dot" aria-hidden="true" />
              <span>{testDef.label}</span>
            </button>
          );
        })}
      </div>

      {/* Side-by-side neutral output cards */}
      <div className="l5-file-grid">
        {SCREEN_3_FILES.map((file) => {
          const isSelected = selectedFileId === file.id;
          const isCorrectChoice = isSelected && file.id === "berkas-b";
          const isWrongChoice = isSelected && file.id === "berkas-a";

          return (
            <div
              key={file.id}
              className={`l5-file-card${
                isCorrectChoice
                  ? " is-correct"
                  : isWrongChoice
                    ? " is-wrong"
                    : ""
              }`}
            >
              <div className="l5-file-top">
                <span className="l5-file-format">{file.formatLabel}</span>
                <div className="l5-file-titles">
                  <strong className="l5-file-title">{file.title}</strong>
                  <span className="l5-file-sub">{file.subtitle}</span>
                </div>
              </div>

              <p className="l5-file-desc">{file.description}</p>

              {/* Live pass/fail chips appear ONLY after running tests */}
              {completedTests.length > 0 ? (
                <div className="l5-chip-list" aria-live="polite">
                  {SCREEN_3_TESTS.filter((t) =>
                    completedTests.includes(t.id),
                  ).map((testDef) => {
                    const outcome = testDef.results[file.id];
                    return (
                      <motion.span
                        key={`${file.id}-${testDef.id}`}
                        className={`l5-result-chip${
                          outcome.pass ? " is-pass" : " is-fail"
                        }`}
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 0.18 }}
                      >
                        {outcome.chipLabel}
                      </motion.span>
                    );
                  })}
                </div>
              ) : null}

              <button
                type="button"
                className={`l5-choose-file-btn${
                  isCorrectChoice ? " is-correct" : ""
                }`}
                disabled={solved && file.id !== "berkas-b"}
                onClick={() => onSelectFile(file.id)}
              >
                {isCorrectChoice
                  ? "Dipilih untuk Rilis"
                  : `Rilis ${file.title}`}
              </button>
            </div>
          );
        })}
      </div>
    </div>
  );
}

/* ==========================================================================
   SCREEN 4: Crisp SVG/Motion GSBPM Annual Cycle Engine (Fase 8: Evaluasi)
   ========================================================================== */

type CycleEngineLabProps = {
  selectedDecision: CycleDecisionId | null;
  cycleState: CycleEngineState;
  lastResult: CycleRunResult | null;
  runNonce: number;
  onSelectDecision: (id: CycleDecisionId) => void;
  onRunCycle: () => void;
};

export function CycleEngineLab({
  selectedDecision,
  cycleState,
  lastResult,
  runNonce,
  onSelectDecision,
  onRunCycle,
}: CycleEngineLabProps) {
  const isSuccessLoop = cycleState === 2;
  const isErrorLoop = cycleState === 1;

  return (
    <div className="l5-cycle-lab">
      <div
        className={`l5-cycle-diagram-card${
          isSuccessLoop ? " is-ok" : isErrorLoop ? " is-error" : ""
        }`}
      >
        <div className="l5-cycle-diagram-head">
          <span className="l5-lab-title">Alur Siklus Tahunan GSBPM</span>
          <span
            className={`l5-status-pill${
              isSuccessLoop ? " is-ok" : isErrorLoop ? " is-error" : ""
            }`}
          >
            {isSuccessLoop
              ? "Siklus Terhubung ke Tahun 2"
              : isErrorLoop
                ? "Evaluasi Terputus"
                : "Siap Dijalankan"}
          </span>
        </div>

        <svg
          viewBox="0 0 680 220"
          className="l5-cycle-svg"
          role="img"
          aria-label="Diagram siklus GSBPM dari Tahun 1 Fase 5, 6, 7, 8 kembali ke Tahun 2 Fase 1 dan 2"
        >
          <defs>
            <marker
              id="l5-arrow-ink"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#161321" />
            </marker>
            <marker
              id="l5-arrow-lime"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#4da80b" />
            </marker>
            <marker
              id="l5-arrow-red"
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="7"
              markerHeight="7"
              orient="auto"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="#b91c1c" />
            </marker>
          </defs>

          {/* Row 1: Year 1 Downstream (5 -> 6 -> 7 -> 8) */}
          <text x="24" y="24" className="l5-svg-kicker">
            TAHUN 1 (PARUH AKHIR)
          </text>

          <line
            x1="146"
            y1="62"
            x2="180"
            y2="62"
            stroke="#161321"
            strokeWidth="2.2"
            markerEnd="url(#l5-arrow-ink)"
          />
          <line
            x1="306"
            y1="62"
            x2="340"
            y2="62"
            stroke="#161321"
            strokeWidth="2.2"
            markerEnd="url(#l5-arrow-ink)"
          />
          <line
            x1="466"
            y1="62"
            x2="500"
            y2="62"
            stroke={isErrorLoop ? "rgba(22,19,33,0.28)" : "#161321"}
            strokeWidth="2.2"
            strokeDasharray={isErrorLoop ? "5 4" : "none"}
            markerEnd="url(#l5-arrow-ink)"
          />

          {/* Node 5: Proses */}
          <rect x="24" y="38" width="120" height="48" rx="12" fill="#f7f5fc" stroke="#161321" strokeWidth="2" />
          <text x="84" y="58" textAnchor="middle" className="l5-svg-node-num">Fase 5</text>
          <text x="84" y="75" textAnchor="middle" className="l5-svg-node-name">Proses</text>

          {/* Node 6: Analisis */}
          <rect x="184" y="38" width="120" height="48" rx="12" fill="#f7f5fc" stroke="#161321" strokeWidth="2" />
          <text x="244" y="58" textAnchor="middle" className="l5-svg-node-num">Fase 6</text>
          <text x="244" y="75" textAnchor="middle" className="l5-svg-node-name">Analisis</text>

          {/* Node 7: Diseminasi */}
          <rect x="344" y="38" width="120" height="48" rx="12" fill="#f7f5fc" stroke="#161321" strokeWidth="2" />
          <text x="404" y="58" textAnchor="middle" className="l5-svg-node-num">Fase 7</text>
          <text x="404" y="75" textAnchor="middle" className="l5-svg-node-name">Diseminasi</text>

          {/* Node 8: Evaluasi */}
          <rect
            x="504"
            y="38"
            width="152"
            height="48"
            rx="12"
            fill={isSuccessLoop ? "#8ef02b" : isErrorLoop ? "#fee2e2" : "#f4f22b"}
            stroke={isErrorLoop ? "#b91c1c" : "#161321"}
            strokeWidth="2.2"
          />
          <text x="580" y="58" textAnchor="middle" className="l5-svg-node-num">Fase 8</text>
          <text x="580" y="75" textAnchor="middle" className="l5-svg-node-name">Evaluasi</text>

          {/* Animated Cycle Bridge from Fase 8 -> Tahun 2 Fase 1 & 2 */}
          <motion.path
            key={`bridge-${cycleState}-${runNonce}`}
            d="M 580 88 C 580 144, 490 166, 326 166"
            fill="none"
            stroke={isSuccessLoop ? "#4da80b" : "rgba(22,19,33,0.22)"}
            strokeWidth={isSuccessLoop ? "4" : "2.2"}
            strokeDasharray={isSuccessLoop ? "none" : "6 5"}
            markerEnd={isSuccessLoop ? "url(#l5-arrow-lime)" : "url(#l5-arrow-ink)"}
            initial={isSuccessLoop ? { pathLength: 0 } : false}
            animate={{ pathLength: 1 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          />

          {/* Error bypass arc when Fase 8 is skipped or archived */}
          {isErrorLoop ? (
            <motion.path
              key={`bypass-${runNonce}`}
              d="M 404 88 C 404 128, 360 150, 326 156"
              fill="none"
              stroke="#b91c1c"
              strokeWidth="3.5"
              strokeDasharray="6 4"
              markerEnd="url(#l5-arrow-red)"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: 0.45 }}
            />
          ) : null}

          {/* Row 2: Year 2 target node */}
          <rect
            x="24"
            y="138"
            width="292"
            height="56"
            rx="14"
            fill={isSuccessLoop ? "#eefbe0" : isErrorLoop ? "#fef2f2" : "#ffffff"}
            stroke={isErrorLoop ? "#b91c1c" : "#161321"}
            strokeWidth="2.2"
          />
          <text x="42" y="160" className="l5-svg-kicker">
            TAHUN 2 (SIKLUS BARU)
          </text>
          <text x="42" y="180" className="l5-svg-node-name">
            {isSuccessLoop
              ? "Fase 1 & 2: Kebutuhan & Rancangan"
              : isErrorLoop
                ? "Prosedur Tahun 1 berulang"
                : "Menunggu tindak lanjut Tahun 1"}
          </text>

          {/* Caption on arc */}
          <text
            x="492"
            y="188"
            textAnchor="middle"
            className="l5-svg-arc-label"
            fill={isSuccessLoop ? "#2d6a04" : isErrorLoop ? "#991b1b" : "#554f69"}
          >
            {isSuccessLoop
              ? "Umpan balik perbaikan masuk Tahun 2"
              : isErrorLoop
                ? "Fase 8 terputus: kendala lama terulang"
                : "Arah tindak lanjut Tahun 1 → Tahun 2?"}
          </text>
        </svg>
      </div>

      {lastResult ? (
        <motion.div
          key={`banner-${lastResult.cycleState}-${runNonce}`}
          className={`l5-cycle-banner${
            lastResult.correct ? " is-ok" : " is-error"
          }`}
          role="status"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.2 }}
        >
          {lastResult.year2Banner}
        </motion.div>
      ) : null}

      <div className="l5-cycle-decision-grid" role="group" aria-label="Pilih tindak lanjut evaluasi Tahun 1">
        {SCREEN_4_CYCLE_OPTIONS.map((option) => {
          const isSelected = selectedDecision === option.id;
          const isTested = lastResult?.decisionId === option.id;
          return (
            <button
              key={option.id}
              type="button"
              className={`l5-cycle-opt${isSelected ? " is-selected" : ""}${
                isTested ? (lastResult.correct ? " is-correct" : " is-wrong") : ""
              }`}
              aria-pressed={isSelected}
              onClick={() => onSelectDecision(option.id)}
            >
              <strong className="l5-cycle-opt-label">{option.label}</strong>
              <span className="l5-cycle-opt-hint">{option.hint}</span>
            </button>
          );
        })}
      </div>

      {!lastResult?.correct ? (
        <div className="pl-run-bar">
          <button
            type="button"
            className="run-btn"
            disabled={!selectedDecision}
            onClick={onRunCycle}
          >
            <PlayIcon />
            <span>Putar ke Tahun 2</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}

/* ==========================================================================
   SCREEN 5: Downstream Detective (Single Case + Neutral 4-Node Rail)
   ========================================================================== */

type DownstreamDetectiveLabProps = {
  item: DownstreamCase;
  solved: boolean;
  wrongPhaseId: DownstreamPhaseId | null;
  wrongNonce: number;
  onSelectPhase: (phaseId: DownstreamPhaseId) => void;
};

export function DownstreamDetectiveLab({
  item,
  solved,
  wrongPhaseId,
  wrongNonce,
  onSelectPhase,
}: DownstreamDetectiveLabProps) {
  return (
    <div className="l5-detective-lab">
      <div className={`l5-case-card${solved ? " is-solved" : ""}`}>
        <div className="l5-case-head">
          <span className="l5-case-counter">
            Kasus {item.caseNumber} dari {item.totalCases}
          </span>
          {solved ? (
            <span className="l5-status-pill is-ok">Teridentifikasi</span>
          ) : null}
        </div>
        <p className="l5-case-symptom">{item.symptom}</p>
      </div>

      {/* Neutral 4-node rail: official phase names only, zero hint subtitles */}
      <div
        className="l5-rail-grid"
        role="group"
        aria-label="Pilih fase paruh akhir GSBPM untuk kasus ini"
      >
        {DOWNSTREAM_PHASES.map((phase) => {
          const isCorrect = solved && phase.id === item.correctPhaseId;
          const isWrong = !solved && wrongPhaseId === phase.id;

          return (
            <motion.button
              key={isWrong ? `${phase.id}-w-${wrongNonce}` : phase.id}
              type="button"
              className={`l5-rail-node${isCorrect ? " is-correct" : ""}${
                isWrong ? " is-wrong" : ""
              }`}
              disabled={solved}
              onClick={() => onSelectPhase(phase.id)}
              animate={
                isWrong ? { x: [0, -5, 5, -3, 3, 0] } : undefined
              }
              transition={{ duration: 0.3 }}
            >
              <span className="l5-rail-num">{phase.number}</span>
              <span className="l5-rail-name">{phase.name}</span>
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}

/* ==========================================================================
   SCREEN 6: Interactive 5 -> 6 -> 7 -> 8 -> 1 Summary Loop
   ========================================================================== */

type SummaryCycleMapProps = {
  selectedId: SummaryLoopPhaseId | null;
  onSelect: (id: SummaryLoopPhaseId) => void;
};

export function SummaryCycleMap({
  selectedId,
  onSelect,
}: SummaryCycleMapProps) {
  const activeNode =
    SUMMARY_LOOP_NODES.find((n) => n.id === selectedId) ?? null;

  return (
    <div className="l5-summary-map">
      <div
        className="l5-loop-strip"
        role="group"
        aria-label="Peta siklus Fase 5 sampai Fase 8 kembali ke Fase 1"
      >
        {SUMMARY_LOOP_NODES.map((node, index) => {
          const isSelected = selectedId === node.id;
          return (
            <div key={node.id} className="l5-loop-item">
              <button
                type="button"
                className={`l5-loop-node${isSelected ? " is-selected" : ""}${
                  node.id === "fase-1-next" ? " is-next-year" : ""
                }`}
                aria-pressed={isSelected}
                onClick={() => onSelect(node.id)}
              >
                <span className="l5-loop-num">{node.number}</span>
                <span className="l5-loop-label">
                  {node.id === "fase-1-next"
                    ? "Tahun 2"
                    : node.shortLabel.replace(/^\d+\.\s*/, "")}
                </span>
              </button>
              {index < SUMMARY_LOOP_NODES.length - 1 ? (
                <span className="l5-loop-arrow" aria-hidden="true">
                  <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                    <path
                      d="M3.5 8h9M9 4.5L12.5 8 9 11.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              ) : null}
            </div>
          );
        })}
      </div>

      {activeNode ? (
        <motion.div
          key={activeNode.id}
          className="l5-loop-detail"
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.18 }}
        >
          <div className="l5-loop-detail-head">
            <strong>{activeNode.title}</strong>
            <span className="l5-action-chip">{activeNode.actionChip}</span>
          </div>
          <p className="l5-loop-detail-text">{activeNode.actionDetail}</p>
        </motion.div>
      ) : (
        <div className="l5-loop-placeholder">
          Ketuk salah satu fase di atas untuk melihat aksi utama OPD.
        </div>
      )}
    </div>
  );
}
