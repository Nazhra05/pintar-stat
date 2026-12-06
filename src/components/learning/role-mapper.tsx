"use client";

import { motion } from "motion/react";
import { useState, type DragEvent, type ReactNode } from "react";
import { CheckIcon } from "@/components/home/dv-icons";
import type { ActorId, ActorStation } from "@/domain/learning/langkah-2";

export function ActorRoleIcon({ actor }: { actor: ActorId }) {
  if (actor === "produsen") {
    return (
      <svg className="rm-actor-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <rect x="4" y="3" width="16" height="18" rx="3" stroke="currentColor" strokeWidth="1.9" />
        <path
          d="M8.5 16v-4.5M12 16V8.5M15.5 16v-3"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        />
      </svg>
    );
  }
  if (actor === "walidata") {
    return (
      <svg className="rm-actor-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M12 3.2L19 6v5.4c0 4.5-2.9 7.8-7 9.4-4.1-1.6-7-4.9-7-9.4V6l7-2.8Z"
          stroke="currentColor"
          strokeWidth="1.9"
          strokeLinejoin="round"
        />
        <path
          d="M8.8 12.1l2.2 2.2 4.3-4.6"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    );
  }
  return (
    <svg className="rm-actor-svg" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.9" />
      <path
        d="M15.4 8.6l-2.1 5-4.7 1.8 2.1-5 4.7-1.8Z"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" />
    </svg>
  );
}

export type BucketDefinition = {
  id: string;
  badge: string;
  title: string;
  subtitle: string;
  tone: "lime" | "sky" | "yellow";
  icon?: ReactNode;
};

export type BucketCardItem = {
  id: string;
  label: string;
  detail: string;
};

type RoleBucketBoardProps = {
  buckets: readonly BucketDefinition[];
  items: readonly BucketCardItem[];
  placements: Record<string, string | null>;
  mode: "single" | "multi";
  selectedItemId: string | null;
  locked?: boolean;
  errorBucketIds?: readonly string[];
  errorItemIds?: readonly string[];
  successAll?: boolean;
  emptyPlaceholder: string;
  deckLabel: string;
  boardLabel: string;
  onSelectItem: (itemId: string) => void;
  onAssignItem: (itemId: string, bucketId: string) => void;
  onRemoveItem: (itemId: string) => void;
};

/**
 * Reusable Role / Bucket Mapper visual primitive (D-31).
 * Supports both 1-to-1 institutional role mapping and multi-card bucket sorting,
 * via accessible tap-to-assign or desktop drag-and-drop.
 */
export function RoleBucketBoard({
  buckets,
  items,
  placements,
  mode,
  selectedItemId,
  locked = false,
  errorBucketIds = [],
  errorItemIds = [],
  successAll = false,
  emptyPlaceholder,
  deckLabel,
  boardLabel,
  onSelectItem,
  onAssignItem,
  onRemoveItem,
}: RoleBucketBoardProps) {
  const [dragOverBucket, setDragOverBucket] = useState<string | null>(null);

  const unplacedItems = items.filter((item) => !placements[item.id]);
  const activeSelectedItem = selectedItemId
    ? unplacedItems.find((item) => item.id === selectedItemId) ?? null
    : null;

  function handleDragStart(e: DragEvent<HTMLButtonElement>, itemId: string) {
    e.dataTransfer.setData("text/plain", itemId);
    e.dataTransfer.effectAllowed = "move";
    onSelectItem(itemId);
  }

  function handleDrop(e: DragEvent<HTMLDivElement>, bucketId: string) {
    e.preventDefault();
    setDragOverBucket(null);
    if (locked) return;
    const draggedId = e.dataTransfer.getData("text/plain");
    if (draggedId) {
      onAssignItem(draggedId, bucketId);
    }
  }

  return (
    <div className="rm-board">
      {!locked && activeSelectedItem ? (
        <div className="rm-mobile-active" aria-live="polite">
          <span className="rm-mobile-active-kicker">Kartu aktif (ketuk tujuan di bawah)</span>
          <strong className="rm-mobile-active-title">{activeSelectedItem.label}</strong>
          <span className="rm-mobile-active-detail">{activeSelectedItem.detail}</span>
        </div>
      ) : null}

      <div className="rm-buckets" role="group" aria-label={boardLabel}>
        {buckets.map((bucket) => {
          const assigned = items.filter((item) => placements[item.id] === bucket.id);
          const hasError = errorBucketIds.includes(bucket.id);
          const isDragOver = dragOverBucket === bucket.id;
          const canAcceptTap = !locked && selectedItemId !== null;
          const isFilledSingle = mode === "single" && assigned.length > 0;

          const classes = [
            "rm-bucket",
            `tone-${bucket.tone}`,
            hasError ? "is-error" : "",
            successAll ? "is-success" : "",
            isDragOver ? "is-drag-over" : "",
            canAcceptTap && !isFilledSingle ? "is-awaiting" : "",
          ]
            .filter(Boolean)
            .join(" ");

          return (
            <motion.div
              key={bucket.id}
              className={classes}
              onDragOver={(e) => {
                if (locked) return;
                e.preventDefault();
                setDragOverBucket(bucket.id);
              }}
              onDragLeave={() => setDragOverBucket((prev) => (prev === bucket.id ? null : prev))}
              onDrop={(e) => handleDrop(e, bucket.id)}
              onClick={() => {
                if (canAcceptTap && selectedItemId) {
                  onAssignItem(selectedItemId, bucket.id);
                }
              }}
              animate={
                hasError
                  ? { x: [0, -5, 5, -3, 3, 0] }
                  : successAll
                    ? { scale: [1, 1.02, 1] }
                    : { x: 0, scale: 1 }
              }
              transition={{ duration: 0.26 }}
            >
              <div className="rm-bucket-head">
                <div className="rm-bucket-id">
                  {bucket.icon ? (
                    <span className={`rm-bucket-icon tone-${bucket.tone}`} aria-hidden="true">
                      {bucket.icon}
                    </span>
                  ) : null}
                  <div className="rm-bucket-titles">
                    <span className="rm-bucket-badge">{bucket.badge}</span>
                    <strong className="rm-bucket-title">{bucket.title}</strong>
                  </div>
                </div>
                {successAll ? (
                  <span className="rm-bucket-check" aria-hidden="true">
                    <CheckIcon size={12} width={2.8} />
                  </span>
                ) : null}
              </div>

              <p className="rm-bucket-sub">{bucket.subtitle}</p>

              <div className="rm-dropzone">
                {assigned.length > 0 ? (
                  <div className="rm-placed-list">
                    {assigned.map((card) => {
                      const cardWrong = errorItemIds.includes(card.id);
                      return locked ? (
                        <div
                          key={card.id}
                          className={`rm-placed-chip is-locked${successAll ? " is-success" : ""}`}
                        >
                          <span className="rm-placed-label">{card.label}</span>
                        </div>
                      ) : (
                        <motion.button
                          key={card.id}
                          type="button"
                          className={`rm-placed-chip${cardWrong ? " is-error" : ""}`}
                          aria-label={`Lepas ${card.label} dari ${bucket.title}`}
                          onClick={(e) => {
                            e.stopPropagation();
                            onRemoveItem(card.id);
                          }}
                          animate={cardWrong ? { x: [0, -4, 4, -2, 2, 0] } : { x: 0 }}
                          transition={{ duration: 0.24 }}
                        >
                          <span className="rm-placed-copy">
                            <span className="rm-placed-label">{card.label}</span>
                            <span className="rm-placed-detail">{card.detail}</span>
                          </span>
                          <span className="rm-placed-remove" aria-hidden="true">
                            ×
                          </span>
                        </motion.button>
                      );
                    })}
                  </div>
                ) : (
                  <button
                    type="button"
                    className={`rm-empty-target${canAcceptTap ? " is-ready" : ""}`}
                    disabled={!canAcceptTap}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (selectedItemId) onAssignItem(selectedItemId, bucket.id);
                    }}
                  >
                    {canAcceptTap ? `Tempatkan ke ${bucket.title}` : emptyPlaceholder}
                  </button>
                )}

                {mode === "multi" && assigned.length > 0 && canAcceptTap ? (
                  <button
                    type="button"
                    className="rm-add-more-btn"
                    onClick={(e) => {
                      e.stopPropagation();
                      if (selectedItemId) onAssignItem(selectedItemId, bucket.id);
                    }}
                  >
                    + Tambahkan ke {bucket.title}
                  </button>
                ) : null}
              </div>
            </motion.div>
          );
        })}
      </div>

      {!locked && unplacedItems.length > 0 ? (
        <div className="rm-deck" role="group" aria-label={deckLabel}>
          <div className="rm-deck-head">
            <span className="rm-deck-label">{deckLabel}</span>
            <span className="rm-deck-tip">
              {selectedItemId
                ? "Sekarang ketuk peran tujuan di atas"
                : "Ketuk kartu lalu pilih tujuannya, atau seret langsung"}
            </span>
          </div>
          <div className={`rm-deck-cards${items.length === 4 ? " is-grid-2x2" : ""}`}>
            {unplacedItems.map((item) => {
              const isSelected = selectedItemId === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  className={`rm-card${isSelected ? " is-selected" : ""}`}
                  aria-pressed={isSelected}
                  draggable
                  onDragStart={(e) => handleDragStart(e, item.id)}
                  onClick={() => onSelectItem(item.id)}
                >
                  <span className="rm-card-label">{item.label}</span>
                  <span className="rm-card-detail">{item.detail}</span>
                </button>
              );
            })}
          </div>
        </div>
      ) : null}
    </div>
  );
}

type ActorSwitchboardProps = {
  stations: readonly ActorStation[];
  correctId: ActorId | null;
  wrongId: ActorId | null;
  wrongNonce: number;
  disabled: boolean;
  onSelect: (actorId: ActorId) => void;
};

/**
 * Reusable 3-actor interactive routing deck for rapid office-coordination cases.
 */
export function ActorSwitchboard({
  stations,
  correctId,
  wrongId,
  wrongNonce,
  disabled,
  onSelect,
}: ActorSwitchboardProps) {
  return (
    <div className="rm-switchboard" role="group" aria-label="Pilih peran tujuan koordinasi">
      {stations.map((station) => {
        const isCorrect = correctId === station.id;
        const isWrong = wrongId === station.id;
        return (
          <motion.button
            key={`${station.id}-${isWrong ? wrongNonce : 0}`}
            type="button"
            className={`rm-switch-btn tone-${station.tone}${isCorrect ? " is-correct" : ""}${isWrong ? " is-wrong" : ""}`}
            disabled={disabled}
            onClick={() => onSelect(station.id)}
            animate={
              isWrong
                ? { x: [0, -6, 6, -4, 4, 0] }
                : isCorrect
                  ? { scale: [1, 1.04, 1] }
                  : { x: 0, scale: 1 }
            }
            transition={{ duration: 0.28 }}
          >
            <div className="rm-switch-top">
              <span className={`rm-bucket-icon tone-${station.tone}`} aria-hidden="true">
                {isCorrect ? <CheckIcon size={14} width={2.8} /> : <ActorRoleIcon actor={station.id} />}
              </span>
              <span className="rm-bucket-badge">{station.institution}</span>
            </div>
            <strong className="rm-switch-title">{station.roleLabel}</strong>
            <span className="rm-switch-hint">{station.actionHint}</span>
          </motion.button>
        );
      })}
    </div>
  );
}
