"use client";

import { motion } from "motion/react";
import {
  GSBPM_HALVES,
  GSBPM_PHASES,
  MELEK_DATA_MILESTONE,
  PUSTAKA_EVALUATION_PHASE,
  PUSTAKA_SDI_GROUPS,
  type GsbpmHalfId,
  type GsbpmPhaseInfo,
  type GsbpmPhaseNumber,
} from "@/domain/learning/langkah-6";

// ---------- Geometry Helpers for 8-Segment SVG Compass Ring ----------

const CX = 100;
const CY = 100;
const OUTER_R = 84;
const INNER_R = 45;
const LABEL_R = 64.5;

type SegmentArc = {
  phase: GsbpmPhaseNumber;
  path: string;
  labelX: number;
  labelY: number;
  midAngleDeg: number;
  half: GsbpmHalfId;
};

function polarToCartesian(cx: number, cy: number, radius: number, angleDeg: number) {
  const rad = (angleDeg * Math.PI) / 180;
  return {
    x: cx + radius * Math.cos(rad),
    y: cy + radius * Math.sin(rad),
  };
}

function createDonutSegmentPath(startDeg: number, endDeg: number): string {
  const gap = 1.4;
  const s = startDeg + gap;
  const e = endDeg - gap;
  const outerStart = polarToCartesian(CX, CY, OUTER_R, s);
  const outerEnd = polarToCartesian(CX, CY, OUTER_R, e);
  const innerEnd = polarToCartesian(CX, CY, INNER_R, e);
  const innerStart = polarToCartesian(CX, CY, INNER_R, s);

  return [
    `M ${outerStart.x.toFixed(2)} ${outerStart.y.toFixed(2)}`,
    `A ${OUTER_R} ${OUTER_R} 0 0 1 ${outerEnd.x.toFixed(2)} ${outerEnd.y.toFixed(2)}`,
    `L ${innerEnd.x.toFixed(2)} ${innerEnd.y.toFixed(2)}`,
    `A ${INNER_R} ${INNER_R} 0 0 0 ${innerStart.x.toFixed(2)} ${innerStart.y.toFixed(2)}`,
    "Z",
  ].join(" ");
}

// Segments 1-4 span the upper arc left-to-right (180..360 deg); 5-8 span the lower arc (0..180 deg).
const COMPASS_SEGMENTS: readonly SegmentArc[] = ([1, 2, 3, 4, 5, 6, 7, 8] as const).map(
  (phase, idx) => {
    const startDeg = (180 + idx * 45) % 360;
    const endDeg = startDeg + 45;
    const midAngleDeg = startDeg + 22.5;
    const labelPos = polarToCartesian(CX, CY, LABEL_R, midAngleDeg);
    return {
      phase,
      path: createDonutSegmentPath(startDeg, endDeg),
      labelX: Number(labelPos.x.toFixed(2)),
      labelY: Number(labelPos.y.toFixed(2)),
      midAngleDeg,
      half: phase <= 4 ? "awal" : "akhir",
    };
  },
);

function getNeedleRotation(
  focusPhase: GsbpmPhaseNumber | null,
  activeHalf: GsbpmHalfId | "all",
): number {
  if (focusPhase !== null) {
    const seg = COMPASS_SEGMENTS[focusPhase - 1];
    return (seg.midAngleDeg + 90) % 360;
  }
  if (activeHalf === "akhir") return 180;
  return 0;
}

// ---------- Inked Document Icon for Desk Task Card ----------

function DeskFolioIcon({ solved }: { solved: boolean }) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      className="desk-card-icon"
      aria-hidden="true"
    >
      <path
        d="M7 5.5C7 4.4 7.9 3.5 9 3.5H19.5L25 9V26.5C25 27.6 24.1 28.5 23 28.5H9C7.9 28.5 7 27.6 7 26.5V5.5Z"
        fill={solved ? "#8ef02b" : "#f4f22b"}
        stroke="#161321"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M19.5 3.5V9H25"
        stroke="#161321"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {solved ? (
        <path
          d="M11.5 18.5L14.8 21.8L21 15"
          stroke="#161321"
          strokeWidth="2.4"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ) : (
        <>
          <path d="M11 15H21" stroke="#161321" strokeWidth="2" strokeLinecap="round" />
          <path d="M11 19.5H18.5" stroke="#161321" strokeWidth="2" strokeLinecap="round" />
          <path d="M11 23.5H15.5" stroke="#161321" strokeWidth="2" strokeLinecap="round" />
        </>
      )}
    </svg>
  );
}

// ---------- 1. Kartu Tugas Meja Kerja ----------

type DeskTaskCardProps = {
  cardKey: string;
  kicker: string;
  task: string;
  statusLabel: string;
  solved?: boolean;
};

export function DeskTaskCard({
  cardKey,
  kicker,
  task,
  statusLabel,
  solved = false,
}: DeskTaskCardProps) {
  return (
    <motion.div
      key={cardKey}
      className={`desk-task-card${solved ? " is-solved" : ""}`}
      initial={{ opacity: 0, y: 8, scale: 0.99 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.22 }}
    >
      <div className="desk-task-head">
        <div className="desk-task-title-wrap">
          <DeskFolioIcon solved={solved} />
          <span className="desk-task-kicker">{kicker}</span>
        </div>
        <span className={`desk-task-stamp${solved ? " is-solved" : ""}`}>{statusLabel}</span>
      </div>
      <p className="desk-task-quote">&ldquo;{task}&rdquo;</p>
    </motion.div>
  );
}

// ---------- 2. Animated 8-Segment SVG Compass Indicator ----------

type CompassRingIndicatorProps = {
  activeHalf: GsbpmHalfId | "all";
  solvedPhases?: readonly GsbpmPhaseNumber[];
  highlightedPhase?: GsbpmPhaseNumber | null;
  wrongPhase?: GsbpmPhaseNumber | null;
  caption: string;
  interactive?: boolean;
  onSelectPhase?: (phase: GsbpmPhaseNumber) => void;
};

export function CompassRingIndicator({
  activeHalf,
  solvedPhases = [],
  highlightedPhase = null,
  wrongPhase = null,
  caption,
  interactive = false,
  onSelectPhase,
}: CompassRingIndicatorProps) {
  const focusPhase =
    highlightedPhase ??
    wrongPhase ??
    (solvedPhases.length > 0 ? solvedPhases[solvedPhases.length - 1] : null);
  const needleRotation = getNeedleRotation(focusPhase, activeHalf);

  return (
    <div className="compass-ring-card">
      <div className="compass-ring-frame">
        <svg
          viewBox="0 0 200 200"
          className="compass-ring-svg"
          role="img"
          aria-label={`Kompas 8 fase GSBPM: ${caption}`}
        >
          {/* Outer subtle compass ticks */}
          <circle
            cx={CX}
            cy={CY}
            r={93}
            fill="none"
            stroke="rgba(22, 19, 33, 0.14)"
            strokeWidth="1.5"
            strokeDasharray="3 5"
          />

          {/* Horizontal equator separating Paruh Awal (1-4) and Paruh Akhir (5-8) */}
          <line
            x1="8"
            y1={CY}
            x2="192"
            y2={CY}
            stroke="rgba(22, 19, 33, 0.22)"
            strokeWidth="1.25"
            strokeDasharray="4 4"
          />

          {COMPASS_SEGMENTS.map((seg) => {
            const isSolved = solvedPhases.includes(seg.phase);
            const isHighlighted = highlightedPhase === seg.phase;
            const isWrong = wrongPhase === seg.phase;
            const isInActiveHalf = activeHalf === "all" || seg.half === activeHalf;

            let stateClass = "is-dim";
            if (isWrong) stateClass = "is-wrong";
            else if (isSolved) stateClass = "is-solved";
            else if (isHighlighted) stateClass = "is-highlighted";
            else if (isInActiveHalf) stateClass = "is-active";

            const canClick = interactive && isInActiveHalf && Boolean(onSelectPhase);

            return (
              <g
                key={seg.phase}
                className={`compass-seg ${stateClass}${canClick ? " is-clickable" : ""}`}
                onClick={canClick ? () => onSelectPhase?.(seg.phase) : undefined}
              >
                <path d={seg.path} className="compass-seg-wedge" />
                <text
                  x={seg.labelX}
                  y={seg.labelY}
                  textAnchor="middle"
                  dominantBaseline="central"
                  className="compass-seg-num"
                >
                  {seg.phase}
                </text>
              </g>
            );
          })}

          {/* Center hub & animated needle */}
          <circle cx={CX} cy={CY} r={34} fill="#ffffff" stroke="#161321" strokeWidth="2" />
          <motion.g
            initial={false}
            animate={{ rotate: needleRotation }}
            transition={{ type: "spring", stiffness: 260, damping: 24 }}
            style={{ transformOrigin: "100px 100px", transformBox: "view-box" }}
          >
            <polygon
              points="100,71 106,100 100,108 94,100"
              fill={wrongPhase ? "#b91c1c" : "#161321"}
            />
            <polygon points="100,127 104,100 96,100" fill="#d8d4e6" />
          </motion.g>
          <circle
            cx={CX}
            cy={CY}
            r={6}
            fill={solvedPhases.length > 0 || highlightedPhase ? "#8ef02b" : "#f4f22b"}
            stroke="#161321"
            strokeWidth="2"
          />
        </svg>
      </div>
      <div className="compass-ring-meta">
        <span className="compass-ring-caption">{caption}</span>
        <span className="compass-ring-legend">Atas 1-4 | Bawah 5-8</span>
      </div>
    </div>
  );
}

// ---------- 3. Screen 1a Two-Half Triage Selector (Zero Spoilers) ----------

type HalfTriageSelectorProps = {
  solvedHalf: GsbpmHalfId | null;
  wrongHalf: GsbpmHalfId | null;
  wrongNonce: number;
  disabled?: boolean;
  onSelectHalf: (half: GsbpmHalfId) => void;
};

export function HalfTriageSelector({
  solvedHalf,
  wrongHalf,
  wrongNonce,
  disabled = false,
  onSelectHalf,
}: HalfTriageSelectorProps) {
  return (
    <div className="half-triage-grid" role="group" aria-label="Pilih paruh fase GSBPM">
      {GSBPM_HALVES.map((option) => {
        const isCorrect = solvedHalf === option.id;
        const isWrong = wrongHalf === option.id;

        return (
          <motion.button
            key={`${option.id}-${isWrong ? wrongNonce : 0}`}
            type="button"
            className={`half-zone-btn${isCorrect ? " is-correct" : ""}${isWrong ? " is-wrong" : ""}`}
            disabled={disabled}
            aria-pressed={isCorrect}
            animate={isWrong ? { x: [0, -6, 6, -4, 4, 0] } : { x: 0 }}
            transition={{ duration: 0.28 }}
            onClick={() => onSelectHalf(option.id)}
          >
            <div className="half-zone-dots" aria-hidden="true">
              {option.phases.map((num) => (
                <span key={num} className="half-zone-dot">
                  {num}
                </span>
              ))}
            </div>
            <span className="half-zone-label">{option.label}</span>
            <span className="half-zone-range">{option.rangeLabel}</span>
          </motion.button>
        );
      })}
    </div>
  );
}

// ---------- 4. Challenge Phase Dial Grid (Numbers + Official Names ONLY, Zero Spoilers) ----------

type PhaseDialGridProps = {
  phases: readonly GsbpmPhaseInfo[];
  layout: "half" | "full";
  solvedPhases?: readonly GsbpmPhaseNumber[];
  correctPhase?: GsbpmPhaseNumber | null;
  wrongPhase?: GsbpmPhaseNumber | null;
  wrongNonce?: number;
  disabled?: boolean;
  ariaLabel: string;
  onSelectPhase: (phase: GsbpmPhaseNumber) => void;
};

export function PhaseDialGrid({
  phases,
  layout,
  solvedPhases = [],
  correctPhase = null,
  wrongPhase = null,
  wrongNonce = 0,
  disabled = false,
  ariaLabel,
  onSelectPhase,
}: PhaseDialGridProps) {
  return (
    <div
      className={`compass-dial-grid compass-dial-grid--${layout}`}
      role="group"
      aria-label={ariaLabel}
    >
      {phases.map((phase) => {
        const isCorrect = correctPhase === phase.number;
        const isPreviouslySolved = !isCorrect && solvedPhases.includes(phase.number);
        const isWrong = wrongPhase === phase.number;

        return (
          <motion.button
            key={`${phase.number}-${isWrong ? wrongNonce : 0}`}
            type="button"
            className={`compass-tile${isCorrect ? " is-correct" : ""}${isPreviouslySolved ? " is-recorded" : ""}${isWrong ? " is-wrong" : ""}`}
            disabled={disabled}
            aria-pressed={isCorrect}
            animate={isWrong ? { x: [0, -5, 5, -3, 3, 0] } : { x: 0 }}
            transition={{ duration: 0.26 }}
            onClick={() => onSelectPhase(phase.number)}
          >
            <span className="compass-tile-num">{phase.number}</span>
            <span className="compass-tile-name">{phase.name}</span>
          </motion.button>
        );
      })}
    </div>
  );
}

// ---------- 5. Screen 7 Interactive Kompas Pustaka (8 Phases Grouped by 4 SDI Stages) ----------

type KompasPustakaProps = {
  selectedPhase: GsbpmPhaseInfo | null;
  personalPhases?: readonly GsbpmPhaseNumber[];
  onSelectPhase: (phase: GsbpmPhaseInfo) => void;
};

export function KompasPustaka({
  selectedPhase,
  personalPhases = [],
  onSelectPhase,
}: KompasPustakaProps) {
  const highlightedNumbers = Array.from(
    new Set([...personalPhases, ...(selectedPhase ? [selectedPhase.number] : [])]),
  );

  return (
    <div className="pustaka-compass-shell">
      <div className="pustaka-compass-top">
        <CompassRingIndicator
          activeHalf="all"
          highlightedPhase={selectedPhase?.number ?? null}
          solvedPhases={highlightedNumbers}
          caption={
            selectedPhase
              ? `Fase ${selectedPhase.number}: ${selectedPhase.name}`
              : "Kompas Pustaka 8 Fase"
          }
          interactive
          onSelectPhase={(phaseNum) => {
            const found = GSBPM_PHASES.find((p) => p.number === phaseNum);
            if (found) onSelectPhase(found);
          }}
        />

        <div className="pustaka-example-drawer" aria-live="polite">
          {selectedPhase ? (
            <>
              <div className="pustaka-example-head">
                <span className="pustaka-example-badge">
                  Fase {selectedPhase.number}: {selectedPhase.name}
                </span>
                <span className="pustaka-example-stage">{selectedPhase.sdiStageLabel}</span>
              </div>
              <p className="pustaka-example-text">{selectedPhase.opdExample}</p>
            </>
          ) : (
            <p className="pustaka-example-placeholder">
              Ketuk salah satu dari 8 fase di bawah untuk melihat contoh kerja harian OPD.
            </p>
          )}
        </div>

        <div className="pustaka-sdi-col">
          <div className="pustaka-sdi-grid" aria-label="Kompas Pustaka Fase 1 sampai 7 dalam 4 Tahap SDI">
            {PUSTAKA_SDI_GROUPS.map((group) => (
              <div key={group.stageId} className="pustaka-sdi-group">
                <div className="pustaka-sdi-head">
                  <span className="pustaka-sdi-num">{group.stageOrder}</span>
                  <span className="pustaka-sdi-label">{group.stageLabel}</span>
                </div>
                <div className="pustaka-sdi-phases">
                  {group.phases.map((phase) => {
                    const isSelected = selectedPhase?.number === phase.number;
                    const isPersonal = personalPhases.includes(phase.number);
                    return (
                      <button
                        key={phase.number}
                        type="button"
                        className={`pustaka-phase-btn${isSelected ? " is-selected" : ""}${
                          isPersonal && !isSelected ? " is-personal" : ""
                        }`}
                        aria-pressed={isSelected}
                        onClick={() => onSelectPhase(phase)}
                      >
                        <span className="pustaka-phase-num">{phase.number}</span>
                        <span className="pustaka-phase-name">{phase.name}</span>
                      </button>
                    );
                  })}
                </div>
                {group.bridgeNote ? (
                  <p className="pustaka-sdi-note">{group.bridgeNote}</p>
                ) : null}
              </div>
            ))}
          </div>

          <div className="pustaka-eval-bridge">
            <span className="pustaka-eval-label">Penutup Siklus → Perencanaan Tahun Depan</span>
            <button
              type="button"
              className={`pustaka-phase-btn${selectedPhase?.number === PUSTAKA_EVALUATION_PHASE.number ? " is-selected" : ""}`}
              aria-pressed={selectedPhase?.number === PUSTAKA_EVALUATION_PHASE.number}
              onClick={() => onSelectPhase(PUSTAKA_EVALUATION_PHASE)}
            >
              <span className="pustaka-phase-num">{PUSTAKA_EVALUATION_PHASE.number}</span>
              <span className="pustaka-phase-name">{PUSTAKA_EVALUATION_PHASE.name}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------- 6. Compact Kelas 0 Tuntas Milestone Card (Melek Data, Clean Emblem per D-24) ----------

export function MelekDataMilestoneCard({
  personalPhases = [],
}: {
  personalPhases?: readonly GsbpmPhaseNumber[];
}) {
  return (
    <motion.div
      className="melek-milestone-card"
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.24 }}
    >
      {/* Clean floating SVG emblem without a circular seal frame (D-24) */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={MELEK_DATA_MILESTONE.emblemSrc}
        alt="Emblem gelar Melek Data"
        width={48}
        height={48}
        className="melek-milestone-emblem"
      />
      <div className="melek-milestone-body">
        <div className="melek-milestone-top">
          <span className="melek-milestone-kicker">{MELEK_DATA_MILESTONE.kicker}</span>
          {personalPhases.length > 0 ? (
            <span className="melek-personal-tag">
              Kerja rutinmu: Fase {personalPhases.join(", ")}
            </span>
          ) : null}
        </div>
        <h2 className="melek-milestone-title">{MELEK_DATA_MILESTONE.title}</h2>
        <p className="melek-milestone-summary">{MELEK_DATA_MILESTONE.summary}</p>
      </div>
    </motion.div>
  );
}
