"use client";

import { motion } from "motion/react";
import { useState, type DragEvent } from "react";
import { CheckIcon } from "@/components/home/dv-icons";
import type {
  DataPacket,
  PacketShape,
  PipelineStage,
  PipelineStageId,
  ReportCallout,
} from "@/domain/learning/langkah-1";

function ArrowRightSvg() {
  return (
    <svg className="pl-arrow" viewBox="0 0 24 16" aria-hidden="true">
      <path
        d="M2 8h17"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M14 3l5 5-5 5"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

function PlaySvg() {
  return (
    <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor" aria-hidden="true">
      <path d="M3 2.2L11.5 7L3 11.8V2.2Z" />
    </svg>
  );
}

function PacketShapeGlyph({ shape, hasBug = false }: { shape: PacketShape; hasBug?: boolean }) {
  if (hasBug) {
    return (
      <span className="pkt-glyph-warn" aria-hidden="true">
        !
      </span>
    );
  }
  if (shape === "circle") {
    return (
      <svg className="pkt-glyph is-circle" viewBox="0 0 18 18" aria-hidden="true">
        <circle cx="9" cy="9" r="6.5" fill="currentColor" stroke="#161321" strokeWidth="1.6" />
      </svg>
    );
  }
  if (shape === "square") {
    return (
      <svg className="pkt-glyph is-square" viewBox="0 0 18 18" aria-hidden="true">
        <rect x="2.8" y="2.8" width="12.4" height="12.4" rx="2.5" fill="currentColor" stroke="#161321" strokeWidth="1.6" />
      </svg>
    );
  }
  if (shape === "triangle") {
    return (
      <svg className="pkt-glyph is-triangle" viewBox="0 0 18 18" aria-hidden="true">
        <path d="M9 2.4L15.8 14.8H2.2Z" fill="currentColor" stroke="#161321" strokeWidth="1.6" strokeLinejoin="round" />
      </svg>
    );
  }
  return (
    <span className="pkt-glyph-check" aria-hidden="true">
      <CheckIcon size={12} width={2.8} />
    </span>
  );
}

export type MachineSlotView = {
  index: number;
  label: string | null;
  locked?: boolean;
  status: "empty" | "filled" | "running" | "error" | "success";
};

type MachineSlotsProps = {
  slots: readonly MachineSlotView[];
  onRemoveSlot?: (slotIndex: number) => void;
  onDropOnSlot?: (slotIndex: number, draggedId: string) => void;
};

/**
 * Reusable Interactive Pipeline track with live running pulse, error pinpointing, and 1-tap editing.
 */
export function PipelineMachineSlots({
  slots,
  onRemoveSlot,
  onDropOnSlot,
}: MachineSlotsProps) {
  const [dragOverIdx, setDragOverIdx] = useState<number | null>(null);
  const firstEmptyIdx = slots.findIndex((s) => s.label === null && !s.locked);

  function handleDrop(e: DragEvent<HTMLElement>, idx: number) {
    e.preventDefault();
    setDragOverIdx(null);
    const id = e.dataTransfer.getData("text/plain");
    if (id && onDropOnSlot) {
      onDropOnSlot(idx, id);
    }
  }

  return (
    <ol
      className={`pl-slots pl-slots--${slots.length}`}
      aria-label={`Alur kerja data ${slots.length} tahap`}
    >
      {slots.map((slot, idx) => {
        const isEditableFilled = slot.label !== null && !slot.locked && Boolean(onRemoveSlot);
        const isNextOpen = idx === firstEmptyIdx;
        const isDragOver = dragOverIdx === idx;
        const slotClasses = [
          "pl-slot",
          `is-${slot.status}`,
          slot.locked ? "is-locked" : "",
          isNextOpen ? "is-next" : "",
          isDragOver ? "is-drag-over" : "",
        ]
          .filter(Boolean)
          .join(" ");

        const inner = (
          <>
            <span className="pl-slot-num" aria-hidden="true">
              {slot.status === "success" || slot.locked ? (
                <CheckIcon size={12} width={2.8} />
              ) : (
                idx + 1
              )}
            </span>
            <span className="pl-slot-text">
              {slot.label ?? `Tahap ${idx + 1}`}
            </span>
            {isEditableFilled ? (
              <span className="pl-slot-remove" aria-hidden="true">
                ×
              </span>
            ) : null}
          </>
        );

        return (
          <li key={slot.index} className="pl-slot-item">
            {isEditableFilled ? (
              <motion.button
                type="button"
                className={slotClasses}
                aria-label={`Lepas ${slot.label} dari tahap ${idx + 1}`}
                onClick={() => onRemoveSlot?.(idx)}
                animate={
                  slot.status === "error"
                    ? { x: [0, -5, 5, -3, 3, 0] }
                    : slot.status === "running" || slot.status === "success"
                      ? { scale: [1, 1.05, 1] }
                      : { scale: 1, x: 0 }
                }
                transition={{ duration: 0.28 }}
              >
                {inner}
              </motion.button>
            ) : (
              <motion.div
                className={slotClasses}
                onDragOver={(e) => {
                  if (!slot.locked && onDropOnSlot) {
                    e.preventDefault();
                    setDragOverIdx(idx);
                  }
                }}
                onDragLeave={() => setDragOverIdx((prev) => (prev === idx ? null : prev))}
                onDrop={(e) => handleDrop(e, idx)}
                animate={
                  slot.status === "error"
                    ? { x: [0, -5, 5, -3, 3, 0] }
                    : slot.status === "running" || slot.status === "success"
                      ? { scale: [1, 1.05, 1] }
                      : { scale: 1, x: 0 }
                }
                transition={{ duration: 0.28 }}
              >
                {inner}
              </motion.div>
            )}
            {idx < slots.length - 1 ? <ArrowRightSvg /> : null}
          </li>
        );
      })}
    </ol>
  );
}

type ToolboxItem = {
  id: string;
  label: string;
  hint?: string;
  selected?: boolean;
  error?: boolean;
};

type ToolboxProps = {
  items: readonly ToolboxItem[];
  disabled?: boolean;
  onPick: (id: string) => void;
};

export function PipelineToolbox({ items, disabled = false, onPick }: ToolboxProps) {
  function handleDragStart(e: DragEvent<HTMLButtonElement>, id: string) {
    e.dataTransfer.setData("text/plain", id);
    e.dataTransfer.effectAllowed = "move";
  }

  return (
    <div className="pl-bank" role="group" aria-label="Pilihan tahap kerja data">
      {items.map((item) => (
        <button
          key={item.id}
          type="button"
          className={`pl-token${item.selected ? " is-selected" : ""}${item.error ? " is-error" : ""}`}
          disabled={disabled}
          draggable={!disabled}
          onDragStart={(e) => handleDragStart(e, item.id)}
          onClick={() => onPick(item.id)}
        >
          <span className="pl-token-label">{item.label}</span>
          {item.hint ? <span className="pl-token-hint">{item.hint}</span> : null}
        </button>
      ))}
    </div>
  );
}

type RunBarProps = {
  canRun: boolean;
  isRunning: boolean;
  runLabel?: string;
  onRun: () => void;
  onReset?: () => void;
  showReset?: boolean;
};

export function PipelineRunBar({
  canRun,
  isRunning,
  runLabel = "Coba Proses",
  onRun,
  onReset,
  showReset = false,
}: RunBarProps) {
  return (
    <div className="pl-run-bar">
      <button
        type="button"
        className="run-btn"
        disabled={!canRun || isRunning}
        onClick={onRun}
      >
        <PlaySvg />
        <span>{isRunning ? "Memproses..." : runLabel}</span>
      </button>
      {showReset && onReset ? (
        <button
          type="button"
          className="reset-btn"
          disabled={isRunning}
          onClick={onReset}
        >
          Susun ulang
        </button>
      ) : null}
    </div>
  );
}

type DataPacketTrayProps = {
  heading: string;
  taskContext?: string;
  packets: readonly DataPacket[];
  outputTone: "neutral" | "warn" | "error" | "success";
  totalValue: string;
  totalCaption: string;
  callouts?: readonly ReportCallout[];
  runKey: number;
};

/**
 * Visual data report preview showing shape-coded kecamatan records + live summary total.
 */
export function DataPacketTray({
  heading,
  taskContext,
  packets,
  outputTone,
  totalValue,
  totalCaption,
  callouts = [],
  runKey,
}: DataPacketTrayProps) {
  return (
    <div className={`packet-monitor is-${outputTone}`} aria-label={heading}>
      {taskContext ? (
        <div className="task-context-bar">
          <span className="task-context-badge">Tugas OPD</span>
          <span className="task-context-text">{taskContext}</span>
        </div>
      ) : null}

      <div className="packet-monitor-head">
        <span className="packet-monitor-title">{heading}</span>
        <motion.div
          key={`tot-${runKey}-${totalValue}`}
          className={`packet-total-pill is-${outputTone}`}
          initial={{ scale: 0.92, opacity: 0.6 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 0.22 }}
        >
          <span className="packet-total-val">{totalValue}</span>
          <span className="packet-total-cap">{totalCaption}</span>
        </motion.div>
      </div>

      {packets.length > 0 ? (
        <div className="packet-grid">
          {packets.map((pkt, idx) => (
            <motion.div
              key={`${pkt.area}-${runKey}-${pkt.shape}-${pkt.value}`}
              className={`pkt-card is-${pkt.shape}${pkt.bug ? " has-bug" : ""}`}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.2, delay: idx * 0.06 }}
            >
              <div className="pkt-top">
                <span className="pkt-area">{pkt.area}</span>
                <PacketShapeGlyph shape={pkt.shape} hasBug={Boolean(pkt.bug)} />
              </div>
              <div className="pkt-val">{pkt.value}</div>
              <div className="pkt-tag-row">
                <span className="pkt-tag">{pkt.tag}</span>
                {pkt.bug ? <span className="pkt-bug">{pkt.bug}</span> : null}
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="packet-empty">Tidak ada data kecamatan yang masuk ke laporan.</div>
      )}

      {callouts.length > 0 ? (
        <ul className="callout-list">
          {callouts.map((item) => (
            <li key={item.id} className="callout-row">
              <div className="callout-text">
                <strong>{item.label}</strong>
                <span>{item.detail}</span>
              </div>
              <span className="callout-badge">{item.badge}</span>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

type TargetTrackProps = {
  stages: readonly PipelineStage[];
  correctId: PipelineStageId | null;
  wrongId: PipelineStageId | null;
  wrongNonce: number;
  disabled: boolean;
  showHints?: boolean;
  onSelect: (stageId: PipelineStageId) => void;
};

/**
 * Reusable Interactive Pipeline answer targets for rapid office-case diagnosis.
 */
export function PipelineTargetTrack({
  stages,
  correctId,
  wrongId,
  wrongNonce,
  disabled,
  showHints = false,
  onSelect,
}: TargetTrackProps) {
  return (
    <div className="pl-targets" role="group" aria-label="Pilih tahap kerja data yang terlewat">
      {stages.map((stage) => {
        const isCorrect = correctId === stage.id;
        const isWrong = wrongId === stage.id;

        return (
          <motion.button
            key={`${stage.id}-${isWrong ? wrongNonce : 0}`}
            type="button"
            className={`pl-target-btn${isCorrect ? " is-correct" : ""}${isWrong ? " is-wrong" : ""}`}
            disabled={disabled}
            onClick={() => onSelect(stage.id)}
            animate={
              isWrong
                ? { x: [0, -6, 6, -4, 4, 0] }
                : isCorrect
                  ? { scale: [1, 1.04, 1] }
                  : { x: 0, scale: 1 }
            }
            transition={{ duration: 0.28 }}
          >
            <span className="pl-target-num" aria-hidden="true">
              {isCorrect ? <CheckIcon size={12} width={2.8} /> : stage.order}
            </span>
            <span className="pl-target-copy">
              <span className="pl-target-label">{stage.label}</span>
              {showHints ? <span className="pl-target-hint">{stage.actionHint}</span> : null}
            </span>
          </motion.button>
        );
      })}
    </div>
  );
}
