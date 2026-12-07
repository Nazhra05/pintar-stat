"use client";

import Image from "next/image";
import { useState } from "react";
import {
  evaluateMiniRoleSort,
  getDefaultActiveRuleIds,
  resolveLiveRuleState,
  type BeforeAfterSpec,
  type LiveRuleStatus,
  type LiveRuleToggleSpec,
  type MiniRoleSortSpec,
} from "@/domain/learning/visual-primitives";

export interface PanduInlineHintProps {
  message: string;
  tone?: "info" | "success" | "warn";
  pose?: "tunjuk" | "sambut";
  className?: string;
}

export function PanduInlineHint({
  message,
  tone = "info",
  pose = "tunjuk",
  className,
}: PanduInlineHintProps) {
  const imageSrc =
    pose === "sambut"
      ? "/karakter/pandu-sambut.webp"
      : "/karakter/pandu-tunjuk.webp";

  return (
    <div
      className={`ps-pandu-inline ps-pandu-inline--${tone}${
        className ? ` ${className}` : ""
      }`}
      role="note"
    >
      <div className="ps-pandu-inline-pod" aria-hidden="true">
        <Image
          src={imageSrc}
          alt=""
          width={44}
          height={44}
          className="ps-pandu-inline-img"
          unoptimized
        />
      </div>
      <p className="ps-pandu-inline-msg">{message}</p>
    </div>
  );
}

export interface BeforeAfterCardProps {
  spec: BeforeAfterSpec;
}

export function BeforeAfterCard({ spec }: BeforeAfterCardProps) {
  const [activePane, setActivePane] = useState<"before" | "after">("before");

  return (
    <section className="ps-vp-card ps-ba-card" aria-label={spec.title}>
      <div className="ps-vp-head">
        <h2 className="ps-vp-title">{spec.title}</h2>
        <div
          className="ps-ba-switch"
          role="group"
          aria-label="Pilih tampilan perbandingan"
        >
          <button
            type="button"
            className={`ps-ba-switch-btn${activePane === "before" ? " is-active" : ""}`}
            aria-pressed={activePane === "before"}
            onClick={() => setActivePane("before")}
          >
            {spec.beforeLabel}
          </button>
          <button
            type="button"
            className={`ps-ba-switch-btn${activePane === "after" ? " is-active" : ""}`}
            aria-pressed={activePane === "after"}
            onClick={() => setActivePane("after")}
          >
            {spec.afterLabel}
          </button>
        </div>
      </div>

      <div className="ps-ba-grid">
        <div
          className={`ps-ba-col ps-ba-col--before${
            activePane === "before" ? " is-focused" : " is-mobile-hidden"
          }`}
        >
          <div className="ps-ba-col-head">
            <span className="ps-pill ps-pill--orange">{spec.beforeLabel}</span>
          </div>
          <dl className="ps-ba-list">
            {spec.beforeItems.map((item) => (
              <div key={`${item.label}-${item.value}`} className="ps-ba-row">
                <dt className="ps-ba-label">{item.label}</dt>
                <dd className="ps-ba-value">{item.value}</dd>
                {item.issueNote ? (
                  <dd className="ps-ba-note is-issue">{item.issueNote}</dd>
                ) : null}
              </div>
            ))}
          </dl>
        </div>

        <div
          className={`ps-ba-col ps-ba-col--after${
            activePane === "after" ? " is-focused" : " is-mobile-hidden"
          }`}
        >
          <div className="ps-ba-col-head">
            <span className="ps-pill ps-pill--lime">{spec.afterLabel}</span>
          </div>
          <dl className="ps-ba-list">
            {spec.afterItems.map((item) => (
              <div key={`${item.label}-${item.value}`} className="ps-ba-row">
                <dt className="ps-ba-label">{item.label}</dt>
                <dd className="ps-ba-value">{item.value}</dd>
                {item.benefitNote ? (
                  <dd className="ps-ba-note is-benefit">{item.benefitNote}</dd>
                ) : null}
              </div>
            ))}
          </dl>
        </div>
      </div>

      <PanduInlineHint message={spec.panduNote} tone="info" pose="tunjuk" />
    </section>
  );
}

const LIVE_STATUS_META: Readonly<
  Record<
    LiveRuleStatus,
    {
      pillLabel: string;
      pillTone: "orange" | "yellow" | "lime";
      hintTone: "warn" | "info" | "success";
      pose: "tunjuk" | "sambut";
    }
  >
> = {
  bermasalah: {
    pillLabel: "Bermasalah",
    pillTone: "orange",
    hintTone: "warn",
    pose: "tunjuk",
  },
  "perlu-perbaikan": {
    pillLabel: "Perlu Perbaikan",
    pillTone: "yellow",
    hintTone: "info",
    pose: "tunjuk",
  },
  rapi: {
    pillLabel: "Siap & Rapi",
    pillTone: "lime",
    hintTone: "success",
    pose: "sambut",
  },
};

export interface LiveRuleToggleProps {
  spec: LiveRuleToggleSpec;
}

export function LiveRuleToggle({ spec }: LiveRuleToggleProps) {
  const [activeRuleIds, setActiveRuleIds] = useState<string[]>(() =>
    getDefaultActiveRuleIds(spec),
  );

  function toggleRule(ruleId: string) {
    setActiveRuleIds((prev) =>
      prev.includes(ruleId)
        ? prev.filter((id) => id !== ruleId)
        : [...prev, ruleId],
    );
  }

  const liveState = resolveLiveRuleState(spec, activeRuleIds);
  const statusMeta = LIVE_STATUS_META[liveState.status];

  return (
    <section className="ps-vp-card ps-live-card" aria-label={spec.title}>
      <div className="ps-vp-head-stack">
        <h2 className="ps-vp-title">{spec.title}</h2>
        <p className="ps-vp-prompt">{spec.prompt}</p>
      </div>

      <div className="ps-rule-list" role="group" aria-label={spec.title}>
        {spec.rules.map((rule) => {
          const isOn = activeRuleIds.includes(rule.id);
          return (
            <button
              key={rule.id}
              type="button"
              aria-pressed={isOn}
              className={`ps-rule-switch${isOn ? " is-on" : ""}`}
              onClick={() => toggleRule(rule.id)}
            >
              <span className="ps-rule-label">{rule.label}</span>
              <span className="ps-rule-control" aria-hidden="true">
                <span className="ps-rule-state-text">
                  {isOn ? "Aktif" : "Nonaktif"}
                </span>
                <span className="ps-rule-track">
                  <span className="ps-rule-thumb" />
                </span>
              </span>
            </button>
          );
        })}
      </div>

      <div
        className={`ps-live-result is-${liveState.status}`}
        aria-live="polite"
      >
        <div className="ps-live-result-top">
          <span className={`ps-pill ps-pill--${statusMeta.pillTone}`}>
            {statusMeta.pillLabel}
          </span>
          <strong className="ps-live-headline">{liveState.headline}</strong>
        </div>

        <div className="ps-live-metric">
          <span className="ps-live-metric-label">{liveState.metricLabel}</span>
          <strong className="ps-live-metric-value">
            {liveState.metricValue}
          </strong>
        </div>

        <PanduInlineHint
          message={liveState.consequence}
          tone={statusMeta.hintTone}
          pose={statusMeta.pose}
        />
      </div>
    </section>
  );
}

export interface MiniRoleSortProps {
  spec: MiniRoleSortSpec;
  onSolved?: () => void;
}

export function MiniRoleSort({ spec, onSolved }: MiniRoleSortProps) {
  const [assignments, setAssignments] = useState<Record<string, string>>({});
  const [checked, setChecked] = useState(false);

  const evaluation = evaluateMiniRoleSort(spec, assignments);
  const assignedCount = spec.items.filter((item) =>
    Boolean(assignments[item.id]),
  ).length;

  function assignItem(itemId: string, bucketId: string) {
    setAssignments((prev) => ({ ...prev, [itemId]: bucketId }));
    setChecked(false);
  }

  function handleCheck() {
    const latest = evaluateMiniRoleSort(spec, assignments);
    setChecked(true);
    if (latest.allCorrect) {
      onSolved?.();
    }
  }

  return (
    <div className="ps-sort-shell">
      <div className="ps-vp-head-stack">
        <h2 className="ps-vp-title">{spec.title}</h2>
        <p className="ps-vp-prompt">{spec.prompt}</p>
      </div>

      {spec.buckets.some((bucket) => Boolean(bucket.hint)) ? (
        <div className="ps-sort-legend" aria-label="Keterangan kelompok">
          {spec.buckets.map((bucket) => (
            <div key={bucket.id} className="ps-sort-legend-item">
              <strong className="ps-sort-legend-label">{bucket.label}</strong>
              {bucket.hint ? (
                <span className="ps-sort-legend-hint">{bucket.hint}</span>
              ) : null}
            </div>
          ))}
        </div>
      ) : null}

      <div className="ps-sort-items">
        {spec.items.map((item, idx) => {
          const selectedBucketId = assignments[item.id] ?? "";
          const feedback = checked ? evaluation.itemFeedback[item.id] : null;
          const cardStateClass = feedback
            ? feedback.isCorrect
              ? " is-correct"
              : " is-wrong"
            : "";

          return (
            <div key={item.id} className={`ps-sort-card${cardStateClass}`}>
              <div className="ps-sort-card-head">
                <span className="ps-sort-card-num" aria-hidden="true">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <p className="ps-sort-card-text">{item.text}</p>
              </div>

              <div
                className="ps-sort-buckets"
                role="group"
                aria-label={`Pilih kelompok untuk kartu ${idx + 1}`}
              >
                {spec.buckets.map((bucket) => {
                  const isSelected = selectedBucketId === bucket.id;
                  return (
                    <button
                      key={bucket.id}
                      type="button"
                      aria-pressed={isSelected}
                      className={`ps-sort-bucket-btn${
                        isSelected ? " is-selected" : ""
                      }`}
                      onClick={() => assignItem(item.id, bucket.id)}
                    >
                      {bucket.label}
                    </button>
                  );
                })}
              </div>

              {feedback ? (
                <p
                  className={`ps-sort-item-fb${
                    feedback.isCorrect ? " is-correct" : " is-wrong"
                  }`}
                >
                  {feedback.message}
                </p>
              ) : null}
            </div>
          );
        })}
      </div>

      <div className="ps-sort-actions">
        <span className="ps-sort-progress">
          {assignedCount} dari {spec.items.length} kartu dipilih
        </span>
        <button
          type="button"
          className="ps-btn ps-btn--sm"
          disabled={!evaluation.allAssigned}
          onClick={handleCheck}
        >
          Periksa Susunan
        </button>
      </div>

      {checked ? (
        evaluation.allCorrect ? (
          <PanduInlineHint
            message={spec.solvedFeedback}
            tone="success"
            pose="sambut"
          />
        ) : (
          <PanduInlineHint
            message={`${evaluation.correctCount} dari ${evaluation.totalCount} kartu sudah sesuai. Tinjau catatan di kartu lalu ubah pilihannya.`}
            tone="warn"
            pose="tunjuk"
          />
        )
      ) : null}
    </div>
  );
}
