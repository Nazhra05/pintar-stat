"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { popoverReveal, tactilePress } from "@/components/motion/presets";
import { Mascot } from "@/components/ui/mascot";
import { ProgressBar } from "@/components/ui/progress-bar";
import { StatVector, type StatVectorName } from "@/components/ui/stat-vectors";
import { SurfaceCard } from "@/components/ui/surface-card";
import { TactileButton } from "@/components/ui/tactile-button";
import {
  LEARNING_LOOP_STAGES,
  applyLabAction,
  createConceptLabSession,
  getConceptLabSummary,
  type CompareManipulateStepPayload,
  type CompareManipulateStepState,
  type ConceptLabAction,
  type ConceptLabDefinition,
  type ConceptLabSession,
  type ConceptLabStep,
  type ConceptualFeedback,
  type DiagnoseStepPayload,
  type DiagnoseStepState,
  type LearningLoopStage,
  type RevealStepPayload,
  type RevealStepState,
  type UnderstandStepPayload,
} from "@/domain/concept-lab";

export interface ConceptLabStageProps {
  definition: ConceptLabDefinition;
}

interface StageUiState {
  session: ConceptLabSession;
  feedback: ConceptualFeedback;
  inspectedCleanItemIds: string[];
  completionCycle: number;
}

type SaveStatus = "idle" | "saving" | "saved" | "error";

const STAGE_LABELS: Record<LearningLoopStage, string> = {
  trigger: "Trigger",
  explore: "Explore",
  observe: "Observe",
  understand: "Understand",
  transfer: "Transfer",
};

const REVEAL_LAYER_VECTORS: readonly StatVectorName[] = [
  "metadata-tag",
  "period-slider",
  "walidata-sync",
  "gsbpm-flow",
];

function createInitialFeedback(definition: ConceptLabDefinition): ConceptualFeedback {
  const firstStep = definition.steps[0];
  const initialSession = createConceptLabSession(definition);
  const summary = getConceptLabSummary(initialSession, definition);
  return {
    tone: "neutral",
    title: firstStep.headline,
    explanation:
      firstStep.kind === "formal_concept" ? firstStep.plainDefinition : firstStep.prompt,
    mascotCharacter: summary.mascotCue.character,
    mascotMood: summary.mascotCue.mood,
  };
}

function createInitialUiState(
  definition: ConceptLabDefinition,
  completionCycle = 0,
): StageUiState {
  return {
    session: createConceptLabSession(definition),
    feedback: createInitialFeedback(definition),
    inspectedCleanItemIds: [],
    completionCycle,
  };
}

export function ConceptLabStage({ definition }: ConceptLabStageProps) {
  const prefersReducedMotion = useReducedMotion();
  const [uiState, setUiState] = useState<StageUiState>(() =>
    createInitialUiState(definition, 0),
  );
  const [saveStatus, setSaveStatus] = useState<SaveStatus>("idle");
  const [retryTrigger, setRetryTrigger] = useState(0);

  const { session, feedback, inspectedCleanItemIds, completionCycle } = uiState;
  const summary = getConceptLabSummary(session, definition);
  const activeStep: ConceptLabStep = definition.steps[summary.stepIndex];
  const activeStepState = session.stepStates[activeStep.id];

  function dispatchLabAction(action: ConceptLabAction) {
    if (action.type === "restart_lab") {
      setSaveStatus("idle");
    }

    setUiState((prev) => {
      if (action.type === "restart_lab") {
        return createInitialUiState(definition, prev.completionCycle + 1);
      }

      const result = applyLabAction(prev.session, definition, action);
      const isStepAdvance =
        action.type === "advance_stage" &&
        result.changed &&
        result.session.currentStepIndex !== prev.session.currentStepIndex;

      let nextCleanIds = prev.inspectedCleanItemIds;
      if (isStepAdvance) {
        nextCleanIds = [];
      } else if (action.type === "flag_item") {
        const currentStep = definition.steps[prev.session.currentStepIndex];
        if (currentStep.kind === "diagnose") {
          const clickedItem = currentStep.items.find((item) => item.id === action.itemId);
          if (
            clickedItem &&
            !clickedItem.isDefect &&
            !prev.inspectedCleanItemIds.includes(clickedItem.id)
          ) {
            nextCleanIds = [...prev.inspectedCleanItemIds, clickedItem.id];
          }
        }
      }

      return {
        ...prev,
        session: result.session,
        feedback: result.feedback,
        inspectedCleanItemIds: nextCleanIds,
      };
    });
  }

  useEffect(() => {
    if (session.status !== "completed") {
      return;
    }

    const controller = new AbortController();
    let active = true;

    async function persistCompletion() {
      setSaveStatus("saving");
      try {
        const response = await fetch("/api/concept-labs/progress", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            slug: definition.concept.slug,
            score: summary.score,
            minutesSpent: definition.concept.estimatedMinutes,
          }),
          signal: controller.signal,
        });

        if (!active) {
          return;
        }
        if (!response.ok) {
          setSaveStatus("error");
          return;
        }
        setSaveStatus("saved");
      } catch (error) {
        if (!active || (error instanceof DOMException && error.name === "AbortError")) {
          return;
        }
        setSaveStatus("error");
      }
    }

    void persistCompletion();

    return () => {
      active = false;
      controller.abort();
    };
  }, [
    session.status,
    completionCycle,
    retryTrigger,
    definition.concept.slug,
    definition.concept.estimatedMinutes,
    summary.score,
  ]);

  return (
    <div className="min-h-screen bg-[var(--bg-subtle)] text-[var(--ink)]">
      {/* Top Bar Fokus Bebas Distraksi (S2) */}
      <header className="sticky top-0 z-30 border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-xs">
        <div className="mx-auto flex max-w-[820px] flex-col gap-3 px-4 py-3 sm:px-6 sm:py-4">
          <div className="flex items-center justify-between gap-3">
            <Link
              href="/"
              className="focus-ring inline-flex min-h-[44px] items-center gap-2 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3.5 text-[14px] font-bold text-[var(--ink-secondary)] transition-colors hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
            >
              <svg
                viewBox="0 0 20 20"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <path d="M15 5L5 15M5 5l10 10" />
              </svg>
              <span>Tutup</span>
            </Link>

            <p className="hidden truncate text-[14px] font-bold text-[var(--ink)] sm:block">
              {definition.concept.title}
            </p>

            <span className="text-[13px] font-bold text-[var(--muted)] tabular-nums">
              {summary.isCompleted
                ? `5 dari ${summary.totalSteps} selesai`
                : `Tahap ${summary.stepIndex + 1} dari ${summary.totalSteps}`}
            </span>
          </div>

          <ProgressBar
            value={summary.progressPercent}
            tone={summary.isCompleted ? "correct" : "accent"}
            aria-label="Progres Concept Lab"
          />

          <ol
            aria-label="Lima ketukan belajar"
            className="grid grid-cols-5 gap-1 sm:gap-2"
          >
            {LEARNING_LOOP_STAGES.map((stage, idx) => {
              const stepForStage = definition.steps[idx];
              const isStageDone =
                summary.isCompleted ||
                Boolean(stepForStage && session.stepStates[stepForStage.id]?.isCompleted);
              const isCurrent = !summary.isCompleted && summary.stepIndex === idx;

              return (
                <li
                  key={stage}
                  aria-current={isCurrent ? "step" : undefined}
                  className={[
                    "flex items-center justify-center gap-1 rounded-[var(--radius-sm)] border px-0.5 py-1.5 text-center text-[10px] leading-tight tracking-tight sm:px-2 sm:text-[12px] sm:tracking-normal",
                    isCurrent
                      ? "border-[var(--accent)] bg-[var(--accent-tint)] font-bold text-[var(--accent-ink-on-tint)]"
                      : isStageDone
                        ? "border-[var(--correct)]/35 bg-[var(--correct-tint)] font-semibold text-[var(--correct-deep)]"
                        : "border-transparent bg-[var(--surface-muted)] font-medium text-[var(--muted)]",
                  ].join(" ")}
                >
                  <span className="truncate">{STAGE_LABELS[stage]}</span>
                </li>
              );
            })}
          </ol>
        </div>
      </header>

      <main className="mx-auto max-w-[820px] px-4 py-6 sm:px-6 sm:py-8">
        {summary.isCompleted ? (
          <CompletionCelebrationCard
            definition={definition}
            score={summary.score}
            saveStatus={saveStatus}
            onRetrySave={() => setRetryTrigger((n) => n + 1)}
            onRestart={() => dispatchLabAction({ type: "restart_lab" })}
          />
        ) : (
          <div className="space-y-6">
            {/* Judul & Prompt Tahap */}
            <section aria-labelledby="lab-step-heading">
              <p className="text-[12px] font-bold tracking-wider text-[var(--accent-ink-on-tint)] uppercase tabular-nums">
                Ketukan {summary.stepIndex + 1} · {STAGE_LABELS[activeStep.stage]}
              </p>
              <h1
                id="lab-step-heading"
                className="mt-1 font-[family-name:var(--font-display)] text-[22px] leading-[1.2] font-bold tracking-[-0.025em] text-[var(--ink)] sm:text-[26px]"
              >
                {activeStep.headline}
              </h1>
              {activeStep.kind !== "formal_concept" && (
                <p className="mt-2 max-w-[62ch] text-[15px] leading-[1.6] text-[var(--ink-secondary)] sm:text-[16px]">
                  {activeStep.prompt}
                </p>
              )}
            </section>

            {/* Panggung Interaktif per Archetype */}
            <motion.div
              key={activeStep.id}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={prefersReducedMotion ? { duration: 0 } : popoverReveal}
            >
              {activeStep.kind === "reveal" && activeStepState.kind === "reveal" && (
                <RevealStepView
                  step={activeStep}
                  state={activeStepState}
                  onReveal={(layerId) =>
                    dispatchLabAction({ type: "reveal_layer", layerId })
                  }
                />
              )}

              {activeStep.kind === "compare_manipulate" &&
                activeStepState.kind === "compare_manipulate" && (
                  <CompareManipulateStepView
                    step={activeStep}
                    state={activeStepState}
                    onToggleParameter={(parameterId) =>
                      dispatchLabAction({ type: "toggle_parameter", parameterId })
                    }
                    onSelectOption={(optionId) =>
                      dispatchLabAction({ type: "select_compare_option", optionId })
                    }
                  />
                )}

              {activeStep.kind === "diagnose" && activeStepState.kind === "diagnose" && (
                <DiagnoseStepView
                  step={activeStep}
                  state={activeStepState}
                  inspectedCleanItemIds={inspectedCleanItemIds}
                  onFlagItem={(itemId) =>
                    dispatchLabAction({ type: "flag_item", itemId })
                  }
                />
              )}

              {activeStep.kind === "formal_concept" &&
                activeStepState.kind === "formal_concept" && (
                  <FormalConceptStepView
                    step={activeStep}
                    isAcknowledged={activeStepState.isCompleted}
                    onAcknowledge={() =>
                      dispatchLabAction({ type: "acknowledge_concept" })
                    }
                  />
                )}
            </motion.div>

            {/* Panel Umpan Balik Konseptual & Maskot Bawah */}
            <section
              aria-live="polite"
              aria-label="Umpan balik konseptual"
              className={[
                "flex flex-col gap-4 rounded-[var(--radius-xl)] border-2 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5",
                feedback.tone === "correct"
                  ? "border-[var(--correct)]/40 bg-[var(--correct-tint)]"
                  : feedback.tone === "hint"
                    ? "border-[var(--hint)]/40 bg-[var(--hint-tint)]"
                    : "border-[var(--border)] bg-[var(--surface)]",
              ].join(" ")}
            >
              <div className="flex min-w-0 flex-1 items-center gap-3.5">
                <Mascot
                  key={`${summary.currentStage}-${feedback.tone}-${feedback.title}`}
                  character={feedback.mascotCharacter}
                  mood={feedback.mascotMood}
                  size="sm"
                  animate="pop"
                  className="!h-[88px] shrink-0 sm:!h-[104px]"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[15px] leading-[1.35] font-bold text-[var(--ink)]">
                    {feedback.title}
                  </p>
                  <p className="mt-1 text-[14px] leading-[1.55] text-[var(--ink-secondary)]">
                    {feedback.explanation}
                  </p>
                </div>
              </div>

              <div className="flex shrink-0 justify-end">
                <TactileButton
                  variant={summary.canAdvance ? "primary" : "secondary"}
                  size="md"
                  disabled={!summary.canAdvance}
                  onClick={() => dispatchLabAction({ type: "advance_stage" })}
                  className="w-full sm:w-auto"
                >
                  {summary.stepIndex === summary.totalSteps - 1
                    ? "Selesaikan Lab"
                    : "Lanjut"}
                </TactileButton>
              </div>
            </section>
          </div>
        )}
      </main>
    </div>
  );
}

function RevealStepView({
  step,
  state,
  onReveal,
}: {
  step: RevealStepPayload;
  state: RevealStepState;
  onReveal: (layerId: string) => void;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div className="space-y-4">
      <SurfaceCard padding="md" className="bg-[var(--surface)]">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--accent-tint)]">
            <StatVector name="desk-data" tone="accent" className="h-7 w-7" />
          </div>
          <div className="min-w-0">
            <p className="text-[12px] font-bold tracking-wider text-[var(--muted)] uppercase">
              Artefak Data OPD
            </p>
            <h2 className="font-[family-name:var(--font-display)] text-[17px] leading-[1.3] font-bold text-[var(--ink)]">
              {step.baseArtifact.title}
            </h2>
          </div>
        </div>

        <dl className="mt-4 divide-y divide-[var(--border)] border-t border-[var(--border)]">
          {step.baseArtifact.rawPreview.map((row) => (
            <div
              key={row.label}
              className="flex flex-col gap-0.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
            >
              <dt className="text-[14px] font-medium text-[var(--muted)]">{row.label}</dt>
              <dd className="text-[15px] font-bold text-[var(--ink)] tabular-nums">
                {row.value}
              </dd>
            </div>
          ))}
        </dl>
      </SurfaceCard>

      <div className="flex items-center justify-between gap-2 px-1">
        <p className="text-[14px] font-bold text-[var(--ink)]">
          Lapisan Konteks Tambahan
        </p>
        <span className="text-[13px] font-bold text-[var(--accent-ink-on-tint)] tabular-nums">
          {state.revealedLayerIds.length} dari {step.requiredRevealCount} minimal dibuka
        </span>
      </div>

      <div className="space-y-3">
        {step.layers.map((layer, index) => {
          const isRevealed = state.revealedLayerIds.includes(layer.id);
          const vectorName = REVEAL_LAYER_VECTORS[index % REVEAL_LAYER_VECTORS.length];

          return (
            <motion.button
              key={layer.id}
              type="button"
              aria-expanded={isRevealed}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
              transition={prefersReducedMotion ? { duration: 0 } : tactilePress}
              onClick={() => onReveal(layer.id)}
              className={[
                "focus-ring block min-h-[56px] w-full rounded-[var(--radius-lg)] border-2 p-4 text-left transition-colors",
                isRevealed
                  ? "border-[var(--correct)] bg-[var(--correct-tint)]/60"
                  : "border-[var(--border)] bg-[var(--surface)] shadow-[0_3px_0_var(--border)] hover:border-[var(--accent)] hover:bg-[var(--bg-subtle)]",
              ].join(" ")}
            >
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-center gap-3">
                  <StatVector
                    name={vectorName}
                    tone={isRevealed ? "correct" : "accent"}
                    className="h-7 w-7 shrink-0"
                  />
                  <span className="text-[15px] leading-[1.35] font-bold text-[var(--ink)]">
                    {layer.label}
                  </span>
                </div>
                <span
                  className={[
                    "shrink-0 text-[13px] font-bold",
                    isRevealed
                      ? "text-[var(--correct-deep)]"
                      : "text-[var(--accent-ink-on-tint)]",
                  ].join(" ")}
                >
                  {isRevealed ? "Terbuka" : "Buka"}
                </span>
              </div>

              {isRevealed && (
                <motion.div
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={prefersReducedMotion ? { duration: 0 } : popoverReveal}
                  className="mt-3 border-t border-[var(--correct)]/25 pt-3"
                >
                  <p className="text-[15px] leading-[1.55] font-semibold text-[var(--ink)] tabular-nums">
                    {layer.revealedValue}
                  </p>
                </motion.div>
              )}
            </motion.button>
          );
        })}
      </div>

      {state.isCompleted && (
        <div
          aria-live="polite"
          className="rounded-[var(--radius-md)] border border-[var(--correct)]/35 bg-[var(--correct-tint)] p-4 text-[14px] leading-[1.55] font-semibold text-[var(--correct-deep)]"
        >
          {step.synthesisNote}
        </div>
      )}
    </div>
  );
}

function CompareManipulateStepView({
  step,
  state,
  onToggleParameter,
  onSelectOption,
}: {
  step: CompareManipulateStepPayload;
  state: CompareManipulateStepState;
  onToggleParameter: (parameterId: string) => void;
  onSelectOption: (optionId: string) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const hasParameters = Boolean(step.parameters && step.parameters.length > 0);
  const needsParameterToggleFirst =
    step.archetype === "manipulate" &&
    hasParameters &&
    state.toggledParameterIds.length === 0;

  return (
    <div className="space-y-5">
      {/* 2 Kartu Perbandingan */}
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {step.cases.map((caseItem, idx) => {
          const highlightCase =
            idx === 1 && state.activeParameterIds.length > 0;
          return (
            <SurfaceCard
              key={caseItem.id}
              padding="md"
              className={[
                "transition-colors",
                highlightCase
                  ? "border-[var(--accent)] bg-[var(--surface)]"
                  : "bg-[var(--surface)]",
              ].join(" ")}
            >
              <h2 className="font-[family-name:var(--font-display)] text-[17px] leading-[1.3] font-bold text-[var(--ink)]">
                {caseItem.title}
              </h2>
              <p className="mt-1 text-[13px] leading-[1.5] text-[var(--muted)]">
                {caseItem.caption}
              </p>

              <dl className="mt-3 divide-y divide-[var(--border)] border-t border-[var(--border)]">
                {caseItem.rows.map((row) => (
                  <div
                    key={row.label}
                    className={[
                      "py-2.5",
                      row.highlight
                        ? "-mx-2 rounded-[var(--radius-sm)] bg-[var(--accent-tint)]/55 px-2"
                        : "",
                    ].join(" ")}
                  >
                    <dt className="text-[12px] font-semibold text-[var(--muted)]">
                      {row.label}
                    </dt>
                    <dd className="mt-0.5 text-[14px] leading-[1.45] font-semibold text-[var(--ink)] tabular-nums">
                      {row.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </SurfaceCard>
          );
        })}
      </div>

      {/* Sakelar Parameter Interaktif (khusus archetype manipulate) */}
      {hasParameters && step.parameters && (
        <SurfaceCard padding="md" className="bg-[var(--surface)]">
          <p className="text-[14px] font-bold text-[var(--ink)]">
            Simulasi Parameter Operasional
          </p>
          <div className="mt-3 space-y-3">
            {step.parameters.map((param) => {
              const isActive = state.activeParameterIds.includes(param.id);

              return (
                <div
                  key={param.id}
                  className="rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-subtle)] p-3.5"
                >
                  <button
                    type="button"
                    role="switch"
                    aria-checked={isActive}
                    onClick={() => onToggleParameter(param.id)}
                    className="focus-ring flex min-h-[44px] w-full items-center justify-between gap-3 rounded-[var(--radius-sm)] text-left"
                  >
                    <div className="min-w-0 flex-1">
                      <span className="block text-[15px] leading-[1.35] font-bold text-[var(--ink)]">
                        {param.label}
                      </span>
                      <span className="mt-0.5 block text-[13px] font-medium text-[var(--muted)]">
                        {isActive ? param.onLabel : param.offLabel}
                      </span>
                    </div>

                    <span
                      aria-hidden="true"
                      className={[
                        "relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border-2 transition-colors",
                        isActive
                          ? "border-[var(--accent-deep)] bg-[var(--accent)]"
                          : "border-[var(--border-strong)] bg-[var(--surface-muted)]",
                      ].join(" ")}
                    >
                      <span
                        className={[
                          "inline-block h-5 w-5 rounded-full bg-white shadow-xs transition-transform",
                          isActive ? "translate-x-5" : "translate-x-0.5",
                        ].join(" ")}
                      />
                    </span>
                  </button>

                  {isActive && (
                    <motion.div
                      initial={prefersReducedMotion ? false : { opacity: 0, y: 4 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={prefersReducedMotion ? { duration: 0 } : popoverReveal}
                      className="mt-3 rounded-[var(--radius-sm)] border border-[var(--accent-tint-strong)] bg-[var(--accent-tint)] p-3"
                    >
                      <p className="text-[13px] font-bold text-[var(--accent-ink-on-tint)]">
                        {param.effectLabel}
                      </p>
                      <p className="mt-1 text-[13px] leading-[1.5] text-[var(--ink-secondary)]">
                        {param.effectExplanation}
                      </p>
                    </motion.div>
                  )}
                </div>
              );
            })}
          </div>
        </SurfaceCard>
      )}

      {/* Opsi Kesimpulan Taktil */}
      <SurfaceCard padding="md" className="bg-[var(--surface)]">
        <p className="text-[16px] leading-[1.45] font-bold text-[var(--ink)]">
          {step.question}
        </p>

        {needsParameterToggleFirst && (
          <p className="mt-1.5 text-[13px] font-medium text-[var(--accent-ink-on-tint)]">
            Aktifkan minimal satu sakelar parameter di atas terlebih dahulu agar dampaknya terlihat.
          </p>
        )}

        <div className="mt-3.5 space-y-2.5">
          {step.options.map((option) => {
            const isSelected = state.selectedOptionId === option.id;
            const styleClass = isSelected
              ? option.isCorrect
                ? "border-[var(--correct)] bg-[var(--correct-tint)] text-[var(--ink)]"
                : "border-[var(--hint)] bg-[var(--hint-tint)] text-[var(--ink)]"
              : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:bg-[var(--bg-subtle)]";

            return (
              <motion.button
                key={option.id}
                type="button"
                aria-pressed={isSelected}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
                transition={prefersReducedMotion ? { duration: 0 } : tactilePress}
                onClick={() => onSelectOption(option.id)}
                className={[
                  "focus-ring block min-h-[48px] w-full rounded-[var(--radius-md)] border-2 px-4 py-3 text-left text-[15px] leading-[1.45] font-semibold transition-colors",
                  styleClass,
                ].join(" ")}
              >
                <span>{option.label}</span>
                {isSelected && option.isCorrect && (
                  <span className="mt-1.5 block text-[13px] font-medium text-[var(--correct-deep)]">
                    {option.consequenceSummary}
                  </span>
                )}
              </motion.button>
            );
          })}
        </div>
      </SurfaceCard>
    </div>
  );
}

function DiagnoseStepView({
  step,
  state,
  inspectedCleanItemIds,
  onFlagItem,
}: {
  step: DiagnoseStepPayload;
  state: DiagnoseStepState;
  inspectedCleanItemIds: readonly string[];
  onFlagItem: (itemId: string) => void;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <SurfaceCard padding="md" className="bg-[var(--surface)]">
      <div className="flex flex-col gap-3 border-b border-[var(--border)] pb-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--accent-tint)]">
            <StatVector
              name="checklist-audit"
              tone={state.isCompleted ? "correct" : "accent"}
              className="h-7 w-7"
            />
          </div>
          <div className="min-w-0">
            <h2 className="font-[family-name:var(--font-display)] text-[17px] leading-[1.3] font-bold text-[var(--ink)]">
              {step.artifactTitle}
            </h2>
            <p className="mt-0.5 text-[13px] leading-[1.45] text-[var(--muted)]">
              {step.artifactSubtitle}
            </p>
          </div>
        </div>

        <span
          className={[
            "inline-flex shrink-0 items-center self-start rounded-[var(--radius-sm)] px-3 py-1.5 text-[13px] font-bold tabular-nums sm:self-center",
            state.isCompleted
              ? "bg-[var(--correct-tint)] text-[var(--correct-deep)]"
              : "bg-[var(--accent-tint)] text-[var(--accent-ink-on-tint)]",
          ].join(" ")}
        >
          {state.foundDefectIds.length} dari {step.requiredDefectCount} temuan
        </span>
      </div>

      <div className="mt-4 space-y-2.5">
        {step.items.map((item) => {
          const isFoundDefect = state.foundDefectIds.includes(item.id);
          const isCheckedClean = inspectedCleanItemIds.includes(item.id);

          return (
            <motion.button
              key={item.id}
              type="button"
              whileTap={prefersReducedMotion ? undefined : { scale: 0.99 }}
              transition={prefersReducedMotion ? { duration: 0 } : tactilePress}
              onClick={() => onFlagItem(item.id)}
              className={[
                "focus-ring flex min-h-[54px] w-full items-start justify-between gap-3 rounded-[var(--radius-md)] border-2 p-3.5 text-left transition-colors",
                isFoundDefect
                  ? "border-[var(--correct)] bg-[var(--correct-tint)]"
                  : isCheckedClean
                    ? "border-[var(--border-strong)] bg-[var(--bg-subtle)]"
                    : "border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] hover:bg-[var(--bg-subtle)]",
              ].join(" ")}
            >
              <div className="min-w-0 flex-1">
                <p className="text-[14px] leading-[1.35] font-bold text-[var(--ink)]">
                  {item.field}
                </p>
                <p className="mt-1 text-[14px] leading-[1.5] text-[var(--ink-secondary)] tabular-nums">
                  {item.value}
                </p>
              </div>

              <span
                className={[
                  "shrink-0 pt-0.5 text-[12px] font-bold",
                  isFoundDefect
                    ? "text-[var(--correct-deep)]"
                    : isCheckedClean
                      ? "text-[var(--muted)]"
                      : "text-[var(--accent-ink-on-tint)]",
                ].join(" ")}
              >
                {isFoundDefect
                  ? "Temuan dicatat"
                  : isCheckedClean
                    ? "Sudah memadai"
                    : "Tandai celah"}
              </span>
            </motion.button>
          );
        })}
      </div>

      {state.isCompleted && (
        <div
          aria-live="polite"
          className="mt-4 rounded-[var(--radius-md)] border border-[var(--correct)]/35 bg-[var(--correct-tint)] p-4 text-[14px] leading-[1.55] font-semibold text-[var(--correct-deep)]"
        >
          {step.resolutionSummary}
        </div>
      )}
    </SurfaceCard>
  );
}

function FormalConceptStepView({
  step,
  isAcknowledged,
  onAcknowledge,
}: {
  step: UnderstandStepPayload;
  isAcknowledged: boolean;
  onAcknowledge: () => void;
}) {
  return (
    <SurfaceCard padding="lg" className="bg-[var(--surface)]">
      <p className="text-[12px] font-bold tracking-wider text-[var(--accent-ink-on-tint)] uppercase">
        Konsep & Istilah Resmi
      </p>
      <h2 className="mt-1 font-[family-name:var(--font-display)] text-[21px] leading-[1.25] font-bold text-[var(--ink)] sm:text-[23px]">
        {step.term}
      </h2>
      <p className="mt-3 max-w-[62ch] text-[16px] leading-[1.6] text-[var(--ink-secondary)]">
        {step.plainDefinition}
      </p>

      <ol className="mt-5 space-y-3">
        {step.keyTakeaways.map((point, index) => (
          <li key={point} className="flex items-start gap-3">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--accent-tint)] text-[13px] font-bold text-[var(--accent-ink-on-tint)] tabular-nums">
              {index + 1}
            </span>
            <p className="text-[15px] leading-[1.55] text-[var(--ink-secondary)]">
              {point}
            </p>
          </li>
        ))}
      </ol>

      <div className="mt-5 rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--bg-subtle)] p-4">
        <p className="text-[13px] font-bold text-[var(--ink)]">
          Jangkar Review OPD
        </p>
        <p className="mt-1 text-[14px] leading-[1.55] text-[var(--ink-secondary)]">
          {step.opdDocumentationAnchor}
        </p>
      </div>

      <div className="mt-6">
        <TactileButton
          variant={isAcknowledged ? "correct" : "primary"}
          size="lg"
          onClick={onAcknowledge}
          className="w-full sm:w-auto"
        >
          {isAcknowledged
            ? "Konsep Sudah Dipahami"
            : "Paham, Lanjut ke Uji Konteks Baru"}
        </TactileButton>
      </div>
    </SurfaceCard>
  );
}

function CompletionCelebrationCard({
  definition,
  score,
  saveStatus,
  onRetrySave,
  onRestart,
}: {
  definition: ConceptLabDefinition;
  score: number;
  saveStatus: SaveStatus;
  onRetrySave: () => void;
  onRestart: () => void;
}) {
  return (
    <SurfaceCard padding="lg" className="mx-auto max-w-[580px] bg-[var(--surface)] text-center">
      <Mascot
        character="susi"
        mood="celebrate"
        size="md"
        animate="pop"
        className="mx-auto"
      />

      <p className="mt-3 text-[12px] font-bold tracking-wider text-[var(--correct-deep)] uppercase">
        Concept Lab Selesai
      </p>
      <h1 className="mt-1 font-[family-name:var(--font-display)] text-[24px] leading-[1.2] font-bold tracking-[-0.025em] text-[var(--ink)] sm:text-[28px]">
        {definition.concept.title}
      </h1>
      <p className="mx-auto mt-2 max-w-[46ch] text-[15px] leading-[1.6] text-[var(--ink-secondary)] tabular-nums">
        Seluruh 5 ketukan belajar telah tuntas dalam estimasi{" "}
        {definition.concept.estimatedMinutes} menit.
      </p>

      <div className="mt-5 inline-flex items-baseline gap-2.5 rounded-[var(--radius-lg)] border border-[var(--correct)]/30 bg-[var(--correct-tint)] px-6 py-3">
        <span className="text-[14px] font-bold text-[var(--correct-deep)]">
          Skor Akhir
        </span>
        <span className="font-[family-name:var(--font-display)] text-[32px] leading-none font-extrabold text-[var(--correct-deep)] tabular-nums">
          {score}%
        </span>
      </div>

      <div aria-live="polite" className="mt-4 min-h-[24px]">
        {saveStatus === "saving" && (
          <p className="text-[14px] font-semibold text-[var(--muted)]">
            Menyimpan progres...
          </p>
        )}
        {saveStatus === "saved" && (
          <p className="text-[14px] font-semibold text-[var(--correct-deep)]">
            Tersimpan otomatis ke database
          </p>
        )}
        {saveStatus === "error" && (
          <div className="space-y-2">
            <p className="text-[14px] font-semibold text-[var(--hint-deep)]">
              Progres sesi selesai tercatat di layar ini, tetapi sinkronisasi database belum berhasil.
            </p>
            <TactileButton variant="secondary" size="sm" onClick={onRetrySave}>
              Coba Simpan Lagi
            </TactileButton>
          </div>
        )}
      </div>

      <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-center">
        <TactileButton variant="secondary" size="md" onClick={onRestart}>
          Ulangi Lab
        </TactileButton>
        <Link
          href="/"
          className="focus-ring inline-flex min-h-[48px] items-center justify-center rounded-[var(--radius-md)] border-2 border-[var(--accent-deep)] bg-[var(--accent)] px-6 py-2.5 text-[15px] font-bold text-white shadow-[0_4px_0_var(--accent-deep)] transition-colors hover:bg-[var(--accent-hover)] active:translate-y-[2px] active:shadow-[0_1px_0_var(--accent-deep)]"
        >
          Kembali ke Jalur Belajar
        </Link>
      </div>
    </SurfaceCard>
  );
}
