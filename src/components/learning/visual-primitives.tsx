"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import {
  evaluateArtifactSpot,
  evaluateMiniRoleSort,
  evaluateVisualHook,
  getDefaultActiveRuleIds,
  resolveLiveRuleState,
  type ArtifactSpotPracticeSpec,
  type BeforeAfterSpec,
  type LiveRuleStatus,
  type LiveRuleToggleSpec,
  type MiniRoleSortSpec,
  type TakeawayCardSpec,
  type VisualHookSpec,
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
  hideTitle?: boolean;
}

export function BeforeAfterCard({
  spec,
  hideTitle = false,
}: BeforeAfterCardProps) {
  const [activePane, setActivePane] = useState<"before" | "after">("before");

  const paneSwitch = (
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
  );

  return (
    <section className="ps-vp-card ps-ba-card" aria-label={spec.title}>
      {!hideTitle ? (
        <div className="ps-vp-head">
          <h2 className="ps-vp-title">{spec.title}</h2>
          {paneSwitch}
        </div>
      ) : (
        <div className="ps-ba-switch-wrap">{paneSwitch}</div>
      )}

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
  hideTitle?: boolean;
}

export function LiveRuleToggle({
  spec,
  hideTitle = false,
}: LiveRuleToggleProps) {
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
      {!hideTitle || spec.prompt ? (
        <div className="ps-vp-head-stack">
          {!hideTitle ? <h2 className="ps-vp-title">{spec.title}</h2> : null}
          {spec.prompt ? <p className="ps-vp-prompt">{spec.prompt}</p> : null}
        </div>
      ) : null}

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
  hideHeader?: boolean;
}

export function MiniRoleSort({
  spec,
  onSolved,
  hideHeader = false,
}: MiniRoleSortProps) {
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
      {!hideHeader ? (
        <div className="ps-vp-head-stack">
          <h2 className="ps-vp-title">{spec.title}</h2>
          <p className="ps-vp-prompt">{spec.prompt}</p>
        </div>
      ) : null}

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

export interface VisualHookCardProps {
  spec: VisualHookSpec;
  onInteracted?: () => void;
}

export function VisualHookCard({ spec, onInteracted }: VisualHookCardProps) {
  const [selectedChoiceId, setSelectedChoiceId] = useState<string | null>(null);
  const evaluation = selectedChoiceId
    ? evaluateVisualHook(spec, selectedChoiceId)
    : null;

  function handleSelect(choiceId: string) {
    const isFirstTap = selectedChoiceId === null;
    setSelectedChoiceId(choiceId);
    if (isFirstTap) {
      onInteracted?.();
    }
  }

  return (
    <section className="ps-vp-card ps-vh-card" aria-label={spec.visualTitle}>
      <div className="ps-vh-snapshot">
        <div className="ps-vh-head">
          <span className="ps-pill ps-pill--sky">{spec.officeLabel}</span>
          <p className="ps-vh-title">{spec.visualTitle}</p>
        </div>

        <dl className="ps-vh-rows">
          {spec.rows.map((row) => {
            const tone = row.tone ?? "neutral";
            return (
              <div
                key={`${row.label}-${row.value}`}
                className={`ps-vh-row is-${tone}`}
              >
                <dt className="ps-vh-label">{row.label}</dt>
                <dd className="ps-vh-val">
                  <span className={`ps-vh-val-pill is-${tone}`}>
                    {row.value}
                  </span>
                </dd>
              </div>
            );
          })}
        </dl>
      </div>

      <div className="ps-vh-prompt-block">
        <p className="ps-vh-question">{spec.question}</p>
        <div
          className="ps-vh-choices"
          role="group"
          aria-label={spec.question}
        >
          {spec.choices.map((choice) => {
            const isSelected = selectedChoiceId === choice.id;
            return (
              <button
                key={choice.id}
                type="button"
                aria-pressed={isSelected}
                className={`ps-vh-choice-btn${isSelected ? " is-selected" : ""}`}
                onClick={() => handleSelect(choice.id)}
              >
                {choice.label}
              </button>
            );
          })}
        </div>
      </div>

      {evaluation ? (
        <div className="ps-vh-reaction" aria-live="polite">
          <PanduInlineHint
            message={evaluation.reaction}
            tone={evaluation.isExpected ? "success" : "info"}
            pose={evaluation.isExpected ? "sambut" : "tunjuk"}
          />
          {evaluation.inlineTerm ? (
            <div className="ps-vh-inline-term" role="note">
              <span className="ps-pill ps-pill--yellow">
                {evaluation.inlineTerm.term}
              </span>
              <p className="ps-vh-inline-term-meaning">
                {evaluation.inlineTerm.meaning}
              </p>
            </div>
          ) : null}
        </div>
      ) : null}
    </section>
  );
}

export interface ArtifactSpotPracticeProps {
  spec: ArtifactSpotPracticeSpec;
  onSolved?: () => void;
  hideHeader?: boolean;
}

export function ArtifactSpotPractice({
  spec,
  onSolved,
  hideHeader = false,
}: ArtifactSpotPracticeProps) {
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [checked, setChecked] = useState(false);

  const selectedSet = new Set(selectedIds);
  const evaluation = evaluateArtifactSpot(spec, selectedIds);
  const isSolved = checked && evaluation.solved;

  function toggleItem(itemId: string) {
    if (isSolved) return;
    setSelectedIds((prev) =>
      prev.includes(itemId)
        ? prev.filter((id) => id !== itemId)
        : [...prev, itemId],
    );
    setChecked(false);
  }

  function handleCheck() {
    const latest = evaluateArtifactSpot(spec, selectedIds);
    setChecked(true);
    if (latest.solved) {
      onSolved?.();
    }
  }

  return (
    <div className="ps-spot-shell">
      {!hideHeader ? (
        <div className="ps-vp-head-stack">
          {isSolved ? (
            <div>
              <span className="ps-pill ps-pill--lime">{spec.solvedBanner}</span>
            </div>
          ) : null}
          <h2 className="ps-vp-title">{spec.artifactTitle}</h2>
          <p className="ps-vp-prompt">{spec.prompt}</p>
        </div>
      ) : isSolved ? (
        <div className="ps-spot-solved-banner">
          <span className="ps-pill ps-pill--lime">{spec.solvedBanner}</span>
        </div>
      ) : null}

      <div
        className="ps-spot-list"
        role="group"
        aria-label={spec.artifactTitle}
      >
        {spec.items.map((item) => {
          const isSelected = selectedSet.has(item.id);
          const feedback = checked ? evaluation.itemFeedback[item.id] : null;
          const isSolvedTarget = isSolved && item.isTarget;
          const showSelectedFeedback =
            checked && !isSolved && isSelected && feedback !== undefined && feedback !== null;
          const stateClass = isSolvedTarget
            ? " is-fixed"
            : showSelectedFeedback
              ? feedback.state === "wrong"
                ? " is-wrong"
                : " is-correct"
              : isSelected
                ? " is-selected"
                : "";

          return (
            <button
              key={item.id}
              type="button"
              aria-pressed={isSelected}
              className={`ps-spot-row${stateClass}`}
              onClick={() => toggleItem(item.id)}
            >
              <span className="ps-spot-check" aria-hidden="true">
                {isSelected || isSolvedTarget ? "✓" : ""}
              </span>

              <span className="ps-spot-body">
                <span className="ps-spot-row-top">
                  <span className="ps-spot-tag">{item.tag}</span>
                  {isSolvedTarget ? (
                    <span className="ps-pill ps-pill--lime">Sudah Rapi</span>
                  ) : null}
                </span>

                {isSolvedTarget && item.fixedText ? (
                  <>
                    <span className="ps-spot-text is-fixed">
                      {item.fixedText}
                    </span>
                    <span className="ps-spot-before-strike">
                      Sebelumnya: {item.text}
                    </span>
                  </>
                ) : (
                  <>
                    <span className="ps-spot-text">{item.text}</span>
                    {item.subtext ? (
                      <span className="ps-spot-subtext">{item.subtext}</span>
                    ) : null}
                  </>
                )}

                {showSelectedFeedback ? (
                  <span
                    className={`ps-spot-item-fb is-${feedback.state}`}
                  >
                    {feedback.message}
                  </span>
                ) : null}
              </span>
            </button>
          );
        })}
      </div>

      <div className="ps-spot-actions">
        <span className="ps-sort-progress">
          {selectedIds.length} bagian dipilih
        </span>
        <button
          type="button"
          className="ps-btn ps-btn--sm"
          disabled={selectedIds.length === 0 || isSolved}
          onClick={handleCheck}
        >
          Periksa Pilihan
        </button>
      </div>

      {checked ? (
        <div aria-live="polite">
          {isSolved ? (
            <PanduInlineHint
              message={spec.solvedSummary}
              tone="success"
              pose="sambut"
            />
          ) : (
            <PanduInlineHint
              message={evaluation.summaryMessage}
              tone="warn"
              pose="tunjuk"
            />
          )}
        </div>
      ) : null}
    </div>
  );
}

export interface TakeawayPeganganCardProps {
  spec: TakeawayCardSpec;
}

export function TakeawayPeganganCard({ spec }: TakeawayPeganganCardProps) {
  return (
    <section
      className="ps-vp-card ps-takeaway-card"
      aria-label={spec.headline}
    >
      <p className="ps-takeaway-headline">{spec.headline}</p>

      <div className="ps-takeaway-cues">
        {spec.cues.map((cue) => (
          <div
            key={`${cue.avoid}-${cue.doInstead}`}
            className="ps-takeaway-pair"
          >
            <div className="ps-takeaway-col is-avoid">
              <span className="ps-pill ps-pill--orange">Hindari</span>
              <p className="ps-takeaway-text">{cue.avoid}</p>
            </div>
            <div className="ps-takeaway-col is-do">
              <span className="ps-pill ps-pill--lime">Lakukan</span>
              <p className="ps-takeaway-text">{cue.doInstead}</p>
            </div>
          </div>
        ))}
      </div>

      {spec.toolCta ? (
        <div className="ps-takeaway-cta">
          <Link
            className="ps-btn ps-btn--secondary ps-btn--sm"
            href={`/alat-bantu?alat=${spec.toolCta.jobAidCode}`}
          >
            <span>{spec.toolCta.label}</span>
            <span className="ps-btn-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>
      ) : null}

      <p className="ps-takeaway-bridge">{spec.nextBridge}</p>
    </section>
  );
}
