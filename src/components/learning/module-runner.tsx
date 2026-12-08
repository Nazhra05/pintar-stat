"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState, useTransition } from "react";
import { saveModuleUnitProgressAction } from "@/app/belajar/[moduleId]/actions";
import { CaseWorkbench } from "@/components/learning/case-workbench";
import {
  DataShelfCollisionBeat1,
  DataShelfGuidedBeat2,
  DataShelfPracticeBeat3,
} from "@/components/learning/data-shelf-matcher";
import {
  LiveTableBreakBeat1,
  LiveTableGuidedBeat2,
  LiveTablePracticeBeat3,
} from "@/components/learning/live-table-sandbox";
import { DefectSpotterLab } from "@/components/learning/defect-spotter-lab";
import { FtFpFrFeedbackCard } from "@/components/learning/ft-fp-fr-feedback";
import { GlossaryTermTrigger } from "@/components/learning/glossary-term";
import { MasteryCheckCard } from "@/components/learning/mastery-check-card";
import {
  Gate1ToleranceSimulator,
  RomantikSimulator,
} from "@/components/learning/romantik-gate-simulator";
import { SimbatikAdjudicatorLab } from "@/components/learning/simbatik-adjudicator-lab";
import { SurveyPrecisionLab } from "@/components/learning/survey-precision-lab";
import {
  ArtifactSpotPractice,
  BeforeAfterCard,
  LiveRuleToggle,
  MiniRoleSort,
  TakeawayPeganganCard,
  VisualHookCard,
} from "@/components/learning/visual-primitives";
import { FocusHeader } from "@/components/shell/focus-header";
import type { DiagnosticPathwayMode } from "@/domain/assessment/diagnostic-router";
import {
  getDiagnosticPathwayDisplay,
  getJobAidDisplay,
  getModuleDisplay,
} from "@/domain/curriculum/display-copy";
import type { JobAidId } from "@/domain/job-aids/job-aids";
import { getCaseById } from "@/domain/learning/case-bank";
import {
  canAdvanceModuleBeat,
  canCompleteUnit,
  evaluateUnitPracticeGate,
} from "@/domain/learning/unit-gate";
import type {
  InteractiveModuleDefinition,
  MicroSessionUnit,
} from "@/domain/learning/modules-stage-1-2";
import type {
  Stage56MicroSessionUnit,
  Stage56ModuleDefinition,
} from "@/domain/learning/modules-stage-5-6";
import { createLocalLearningStore } from "@/infrastructure/offline/local-store";
import "./learning-ui.css";

export type RunnerModuleDefinition =
  | InteractiveModuleDefinition
  | Stage56ModuleDefinition;

export type RunnerMicroSessionUnit = MicroSessionUnit | Stage56MicroSessionUnit;

export interface ModuleRunnerProps {
  moduleDef: RunnerModuleDefinition;
  pathwayMode: string;
  initialCompletedUnitIds: readonly string[];
  focusedUnitId?: string;
  backHref?: string;
  backLabel?: string;
  className?: string;
}

type BeatIndex = 0 | 1 | 2 | 3;

const BEAT_META: Readonly<
  Record<
    BeatIndex,
    {
      stepText: string;
      compactText: string;
      nextLabel: string;
    }
  >
> = {
  0: {
    stepText: "Bagian 1 dari 4: Situasi Nyata",
    compactText: "Bagian 1/4",
    nextLabel: "Lanjut ke Cara yang Benar →",
  },
  1: {
    stepText: "Bagian 2 dari 4: Cara yang Benar",
    compactText: "Bagian 2/4",
    nextLabel: "Lanjut ke Praktik Langsung →",
  },
  2: {
    stepText: "Bagian 3 dari 4: Praktik Langsung",
    compactText: "Bagian 3/4",
    nextLabel: "Lanjut ke Meja Kerja →",
  },
  3: {
    stepText: "Bagian 4 dari 4: Cek Paham & Pegangan",
    compactText: "Bagian 4/4",
    nextLabel: "Simpan & Lanjut →",
  },
};

const OPTION_LETTERS = ["A", "B", "C", "D", "E"] as const;

function toPathwayMode(value: string): DiagnosticPathwayMode {
  if (value === "intermediate" || value === "bypass" || value === "executive") {
    return value;
  }
  return "novice";
}

function getAdaptiveHint(
  pathwayMode: DiagnosticPathwayMode,
  unit: RunnerMicroSessionUnit,
): string {
  if (pathwayMode === "intermediate") {
    return unit.contohTerpandu.stateBHint;
  }
  if (pathwayMode === "bypass") {
    return unit.contohTerpandu.stateCHint;
  }
  return unit.contohTerpandu.stateAHint;
}

function getPlainJobAidTitle(jobAidCode: string): string {
  const validIds: ReadonlySet<string> = new Set([
    "JA-01",
    "JA-02",
    "JA-03",
    "JA-04",
    "JA-05",
    "JA-06",
    "JA-07",
    "JA-08",
  ]);
  if (validIds.has(jobAidCode)) {
    return getJobAidDisplay(jobAidCode as JobAidId).shortTitle;
  }
  return "Panduan Kerja OPD";
}

function persistUnitOffline(
  moduleId: string,
  unitId: string,
  status: "in_progress" | "completed",
  attempts: number,
  completedAt: string | null,
): void {
  if (typeof window === "undefined") return;
  try {
    const store = createLocalLearningStore(window.localStorage);
    const current = store.load();
    const filtered = current.moduleProgress.filter(
      (entry) => !(entry.moduleId === moduleId && entry.unitId === unitId),
    );
    store.save({
      ...current,
      moduleProgress: [
        ...filtered,
        {
          moduleId,
          unitId,
          status,
          attempts,
          completedAt,
        },
      ],
    });
  } catch {
    // Offline local storage persistence is best-effort alongside PostgreSQL.
  }
}

export function ModuleRunner({
  moduleDef,
  pathwayMode,
  initialCompletedUnitIds,
  focusedUnitId,
  backHref,
  backLabel,
  className,
}: ModuleRunnerProps) {
  const router = useRouter();
  const focusedIndex = focusedUnitId
    ? moduleDef.units.findIndex((unit) => unit.unitId === focusedUnitId)
    : -1;
  const isSingleStepMode = focusedIndex >= 0;

  const firstPendingIndex = moduleDef.units.findIndex(
    (unit) => !initialCompletedUnitIds.includes(unit.unitId),
  );
  const [activeIndex, setActiveIndex] = useState(
    isSingleStepMode
      ? focusedIndex
      : firstPendingIndex === -1
        ? 0
        : firstPendingIndex,
  );
  const [activeBeat, setActiveBeat] = useState<BeatIndex>(0);
  const [isModuleComplete, setIsModuleComplete] = useState(false);
  const [unitDrawerOpen, setUnitDrawerOpen] = useState(false);
  const [completedUnitIds, setCompletedUnitIds] = useState<string[]>([
    ...initialCompletedUnitIds,
  ]);
  const [selectedQuickOptions, setSelectedQuickOptions] = useState<
    Record<string, string>
  >({});
  const [checkedQuickUnits, setCheckedQuickUnits] = useState<
    Record<string, boolean>
  >({});
  const [labSolved, setLabSolved] = useState<Record<string, boolean>>({});
  const [hookInteractedByUnit, setHookInteractedByUnit] = useState<
    Record<string, boolean>
  >({});
  const [beat2SolvedByUnit, setBeat2SolvedByUnit] = useState<
    Record<string, boolean>
  >({});
  const [checkedDeskSteps, setCheckedDeskSteps] = useState<
    Record<string, boolean>
  >({});
  const [unitMistakes, setUnitMistakes] = useState<Record<string, number>>({});
  const [unitMasteryUnlocked, setUnitMasteryUnlocked] = useState<
    Record<string, boolean>
  >({});
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const resolvedActiveIndex = isSingleStepMode ? focusedIndex : activeIndex;

  useEffect(() => {
    if (!unitDrawerOpen) return;
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setUnitDrawerOpen(false);
      }
    }
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [unitDrawerOpen]);

  const activeUnit = moduleDef.units[resolvedActiveIndex] ?? moduleDef.units[0];
  const totalUnits = moduleDef.units.length;
  const completedCount = moduleDef.units.filter((unit) =>
    completedUnitIds.includes(unit.unitId),
  ).length;
  const hasNextUnit = resolvedActiveIndex < totalUnits - 1;

  const moduleDisplay = getModuleDisplay(moduleDef.moduleId);
  const resolvedPathway = toPathwayMode(pathwayMode);
  const pathwayDisplay = getDiagnosticPathwayDisplay(resolvedPathway);
  const adaptiveHint = getAdaptiveHint(resolvedPathway, activeUnit);
  const effectiveNextModuleId =
    moduleDef.nextModuleId ??
    (moduleDef.moduleId === "MOD-02" ? "MOD-03" : undefined);
  const nextModuleDisplay = effectiveNextModuleId
    ? getModuleDisplay(effectiveNextModuleId)
    : null;

  const isWideLab =
    activeBeat === 2 &&
    activeUnit.terapanLab.embed.kind !== "quick-check" &&
    activeUnit.terapanLab.embed.kind !== "mini-role-sort" &&
    activeUnit.terapanLab.embed.kind !== "artifact-spot";
  const beatInfo = BEAT_META[activeBeat];
  const jobAidShortTitle = getPlainJobAidTitle(activeUnit.aksiJa.jobAidCode);
  const coachEpssIndicators = activeUnit.coachReference?.epssIndicators.length
    ? activeUnit.coachReference.epssIndicators
    : activeUnit.epssCodes;
  const coachNote = activeUnit.coachReference?.coachNote;
  const hasCoachDisclosure =
    Boolean(coachNote) ||
    coachEpssIndicators.length > 0 ||
    moduleDef.epssCodes.length > 0;

  const isCurrentUnitDone = completedUnitIds.includes(activeUnit.unitId);
  const unitDataShelfBeat1 =
    "dataShelfBeat1" in activeUnit ? activeUnit.dataShelfBeat1 : undefined;
  const unitDataShelfBeat2 =
    "dataShelfBeat2" in activeUnit ? activeUnit.dataShelfBeat2 : undefined;
  const unitLiveTableBeat1 =
    "liveTableBeat1" in activeUnit ? activeUnit.liveTableBeat1 : undefined;
  const unitLiveTableBeat2 =
    "liveTableBeat2" in activeUnit ? activeUnit.liveTableBeat2 : undefined;

  const isHookSatisfied =
    (!activeUnit.beat1Hook && !unitDataShelfBeat1 && !unitLiveTableBeat1) ||
    Boolean(hookInteractedByUnit[activeUnit.unitId]) ||
    isCurrentUnitDone;
  const isBeat2Satisfied =
    (!unitDataShelfBeat2 && !unitLiveTableBeat2) ||
    Boolean(beat2SolvedByUnit[activeUnit.unitId]) ||
    isCurrentUnitDone;

  const practiceEmbed = activeUnit.terapanLab.embed;
  const practiceHeading =
    practiceEmbed.kind === "artifact-spot"
      ? practiceEmbed.spotSpec.artifactTitle
      : practiceEmbed.kind === "mini-role-sort"
        ? practiceEmbed.sortSpec.title
        : activeUnit.terapanLab.title;
  const practiceInstruction =
    practiceEmbed.kind === "artifact-spot"
      ? practiceEmbed.spotSpec.prompt
      : practiceEmbed.kind === "mini-role-sort"
        ? practiceEmbed.sortSpec.prompt
        : activeUnit.terapanLab.instruction;
  let selectedOptionIsCorrect: boolean | null = null;
  if (practiceEmbed.kind === "quick-check") {
    const chosenId = selectedQuickOptions[activeUnit.unitId] ?? "";
    const isChecked = Boolean(checkedQuickUnits[activeUnit.unitId]);
    if (isChecked && chosenId) {
      const chosenOption = practiceEmbed.options.find(
        (opt) => opt.id === chosenId,
      );
      selectedOptionIsCorrect = chosenOption
        ? Boolean(chosenOption.isCorrect)
        : null;
    }
  }

  const practiceGate = evaluateUnitPracticeGate({
    practiceKind: practiceEmbed.kind,
    alreadyCompleted: isCurrentUnitDone,
    selectedOptionIsCorrect,
    labSolved: Boolean(labSolved[activeUnit.unitId]),
  });

  const hasBeat4Mastery = Boolean(activeUnit.beat4Mastery);
  const isBeat4MasteryUnlocked =
    !hasBeat4Mastery ||
    isCurrentUnitDone ||
    Boolean(unitMasteryUnlocked[activeUnit.unitId]);
  const canFinishCurrentUnit =
    canCompleteUnit(practiceGate) && isBeat4MasteryUnlocked;

  function markUnitLabSolved(unitId: string) {
    setLabSolved((prev) => (prev[unitId] ? prev : { ...prev, [unitId]: true }));
  }

  function recordUnitMistake(unitId: string) {
    setUnitMistakes((prev) => ({
      ...prev,
      [unitId]: (prev[unitId] ?? 0) + 1,
    }));
  }

  function markUnitMasteryUnlocked(unitId: string) {
    setUnitMasteryUnlocked((prev) =>
      prev[unitId] ? prev : { ...prev, [unitId]: true },
    );
  }

  function scrollTopSmooth() {
    if (typeof window !== "undefined") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }

  function handleSelectUnit(index: number) {
    setActiveIndex(index);
    setActiveBeat(0);
    setIsModuleComplete(false);
    setUnitDrawerOpen(false);
    setSaveMessage(null);
    setSaveError(null);
    scrollTopSmooth();
  }

  function handleStepBack() {
    setSaveError(null);
    setSaveMessage(null);
    if (activeBeat > 0) {
      setActiveBeat((prev) => (prev - 1) as BeatIndex);
      scrollTopSmooth();
      return;
    }
    if (!isSingleStepMode && activeIndex > 0) {
      const prevUnit = moduleDef.units[activeIndex - 1];
      const prevCanOpenSummary =
        prevUnit !== undefined &&
        (completedUnitIds.includes(prevUnit.unitId) ||
          Boolean(labSolved[prevUnit.unitId]));
      setActiveIndex(activeIndex - 1);
      setActiveBeat(prevCanOpenSummary ? 3 : 0);
      scrollTopSmooth();
    }
  }

  function handleStepForward() {
    setSaveError(null);
    setSaveMessage(null);
    if (activeBeat === 0 && !isHookSatisfied) {
      return;
    }
    if (activeBeat === 1 && !isBeat2Satisfied) {
      return;
    }
    if (!canAdvanceModuleBeat(activeBeat, practiceGate)) {
      return;
    }
    if (activeBeat < 3) {
      setActiveBeat((prev) => (prev + 1) as BeatIndex);
      scrollTopSmooth();
    }
  }

  function handleCompleteUnitAndProceed() {
    if (!canFinishCurrentUnit) {
      return;
    }
    setSaveMessage(null);
    setSaveError(null);

    startTransition(async () => {
      try {
        const saved = await saveModuleUnitProgressAction({
          moduleId: moduleDef.moduleId,
          unitId: activeUnit.unitId,
          status: "completed",
        });

        persistUnitOffline(
          saved.moduleId,
          saved.unitId,
          saved.status,
          saved.attempts,
          saved.completedAt,
        );

        setCompletedUnitIds((prev) =>
          prev.includes(activeUnit.unitId)
            ? prev
            : [...prev, activeUnit.unitId],
        );

        if (hasNextUnit) {
          const nextUnit = moduleDef.units[resolvedActiveIndex + 1];
          if (isSingleStepMode && nextUnit) {
            router.push(`/belajar/${moduleDef.moduleId}/${nextUnit.unitId}`);
            return;
          }
          setActiveIndex((prev) => prev + 1);
          setActiveBeat(0);
          setSaveMessage(
            `Langkah ${activeUnit.unitNumber} tersimpan. Melanjutkan ke Langkah ${activeUnit.unitNumber + 1}.`,
          );
          scrollTopSmooth();
        } else {
          setIsModuleComplete(true);
          scrollTopSmooth();
        }
      } catch (err) {
        setSaveError(
          err instanceof Error
            ? err.message
            : "Gagal menyimpan progres unit. Silakan coba lagi.",
        );
      }
    });
  }

  function toggleDeskStep(stepKey: string) {
    setCheckedDeskSteps((prev) => ({
      ...prev,
      [stepKey]: !prev[stepKey],
    }));
  }

  function renderInteractiveEmbed(unit: RunnerMicroSessionUnit) {
    const embed = unit.terapanLab.embed;

    if (embed.kind === "romantik-simulator") {
      return (
        <RomantikSimulator
          key={unit.unitId}
          initialUsesSampling={embed.initialUsesSampling}
          initialIsStrategicMetric={embed.initialIsStrategicMetric}
          initialCheckedIndah={embed.initialCheckedIndah}
          onSolved={() => markUnitLabSolved(unit.unitId)}
        />
      );
    }

    if (embed.kind === "gate1-simulator") {
      return (
        <Gate1ToleranceSimulator
          key={unit.unitId}
          initialMissingRatePercent={embed.initialMissingRatePercent}
          initialInvalidCodePercent={embed.initialInvalidCodePercent}
          initialHasSignOffApproval={embed.initialHasSignOffApproval}
          onSolved={() => markUnitLabSolved(unit.unitId)}
        />
      );
    }

    if (embed.kind === "case-workbench") {
      const scenario = getCaseById(embed.caseId);
      return (
        <CaseWorkbench
          key={unit.unitId}
          cases={[scenario]}
          initialCaseId={scenario.caseId}
          onCompleteCase={() => markUnitLabSolved(unit.unitId)}
        />
      );
    }

    if (embed.kind === "defect-spotter") {
      return (
        <DefectSpotterLab
          key={unit.unitId}
          onSolved={() => markUnitLabSolved(unit.unitId)}
        />
      );
    }

    if (embed.kind === "mini-role-sort") {
      return (
        <MiniRoleSort
          key={unit.unitId}
          spec={embed.sortSpec}
          hideHeader
          onSolved={() => markUnitLabSolved(unit.unitId)}
        />
      );
    }

    if (embed.kind === "artifact-spot") {
      return (
        <ArtifactSpotPractice
          key={unit.unitId}
          spec={embed.spotSpec}
          hideHeader
          onSolved={() => markUnitLabSolved(unit.unitId)}
        />
      );
    }

    if (embed.kind === "data-shelf-matcher") {
      const shelfSpec =
        "dataShelfBeat3" in unit && unit.dataShelfBeat3
          ? unit.dataShelfBeat3
          : embed.shelfSpec;
      return (
        <DataShelfPracticeBeat3
          key={unit.unitId}
          spec={shelfSpec}
          alreadySolved={
            Boolean(labSolved[unit.unitId]) ||
            completedUnitIds.includes(unit.unitId)
          }
          onSolved={() => markUnitLabSolved(unit.unitId)}
          onMistake={() => recordUnitMistake(unit.unitId)}
        />
      );
    }

    if (embed.kind === "live-table-sandbox") {
      const tableSpec =
        "liveTableBeat3" in unit && unit.liveTableBeat3
          ? unit.liveTableBeat3
          : embed.tableSpec;
      return (
        <LiveTablePracticeBeat3
          key={unit.unitId}
          spec={tableSpec}
          alreadySolved={
            Boolean(labSolved[unit.unitId]) ||
            completedUnitIds.includes(unit.unitId)
          }
          onSolved={() => markUnitLabSolved(unit.unitId)}
          onMistake={() => recordUnitMistake(unit.unitId)}
        />
      );
    }

    if (embed.kind === "survey-precision-lab") {
      return (
        <SurveyPrecisionLab
          key={unit.unitId}
          initialTab={embed.initialTab}
          onSolved={() => markUnitLabSolved(unit.unitId)}
        />
      );
    }

    if (embed.kind === "simbatik-adjudicator-lab") {
      return (
        <SimbatikAdjudicatorLab
          key={unit.unitId}
          initialPart={embed.initialPart}
          onSolved={() => markUnitLabSolved(unit.unitId)}
        />
      );
    }

    const chosenOptionId = selectedQuickOptions[unit.unitId] ?? "";
    const isChecked = Boolean(checkedQuickUnits[unit.unitId]);
    const chosenOption = embed.options.find((opt) => opt.id === chosenOptionId);
    const feedbackPayload = chosenOption?.isCorrect
      ? embed.correctFeedback
      : embed.incorrectFeedback;

    return (
      <div className="ps-quick-check">
        <p className="ps-quick-question">{embed.question}</p>

        <div
          className="ps-quick-options"
          role="radiogroup"
          aria-label={embed.question}
        >
          {embed.options.map((opt, idx) => {
            const isSelected = chosenOptionId === opt.id;
            const isWrongChecked = isChecked && isSelected && !opt.isCorrect;
            const isCorrectChecked = isChecked && isSelected && opt.isCorrect;
            const stateClass = isWrongChecked
              ? " is-wrong"
              : isCorrectChecked
                ? " is-correct"
                : isSelected
                  ? " is-selected"
                  : "";
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                className={`ps-option-tile ps-player-option${stateClass}`}
                onClick={() => {
                  setSelectedQuickOptions((prev) => ({
                    ...prev,
                    [unit.unitId]: opt.id,
                  }));
                  setCheckedQuickUnits((prev) => ({
                    ...prev,
                    [unit.unitId]: false,
                  }));
                }}
              >
                <span className="ps-player-option-key" aria-hidden="true">
                  {OPTION_LETTERS[idx] ?? idx + 1}
                </span>
                <span className="ps-player-option-label">{opt.label}</span>
              </button>
            );
          })}
        </div>

        <div className="ps-quick-actions">
          <button
            type="button"
            className="ps-btn ps-btn--sm"
            disabled={!chosenOptionId}
            onClick={() => {
              setCheckedQuickUnits((prev) => ({
                ...prev,
                [unit.unitId]: true,
              }));
              if (chosenOption && !chosenOption.isCorrect) {
                recordUnitMistake(unit.unitId);
              }
            }}
          >
            Periksa Jawaban
          </button>
        </div>

        {isChecked && chosenOption ? (
          <FtFpFrFeedbackCard
            payload={feedbackPayload}
            jobAidCode={unit.aksiJa.jobAidCode}
          />
        ) : null}
      </div>
    );
  }

  const resolvedBackHref =
    backHref ?? (isSingleStepMode ? `/belajar/${moduleDef.moduleId}` : "/belajar");
  const resolvedBackLabel =
    backLabel ??
    (isSingleStepMode ? "Kembali ke Peta Langkah" : "Semua Topik");

  const unitSwitcherButton = (
    <button
      type="button"
      className="ps-unit-drawer-trigger"
      aria-expanded={unitDrawerOpen}
      aria-controls="ps-unit-switcher-drawer"
      onClick={() => setUnitDrawerOpen(true)}
    >
      <span>
        Langkah {activeUnit.unitNumber}/{totalUnits}
      </span>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <path
          d="M4 7h16M4 12h16M4 17h16"
          stroke="currentColor"
          strokeWidth="2.1"
          strokeLinecap="round"
        />
      </svg>
    </button>
  );

  return (
    <div className={`ps-player-shell${className ? ` ${className}` : ""}`}>
      <FocusHeader
        backHref={resolvedBackHref}
        backLabel={resolvedBackLabel}
        compactBackLabel="Peta"
        currentStep={isModuleComplete ? 4 : activeBeat + 1}
        totalSteps={4}
        stepLabel={isModuleComplete ? "Tahap Selesai" : beatInfo.stepText}
        compactStepLabel={
          isModuleComplete ? "Selesai" : beatInfo.compactText
        }
        isCompleted={isModuleComplete}
        sdiStage={moduleDef.sdiStageTag}
        sdiRail={activeUnit.activeRail}
        rightSlot={unitSwitcherButton}
      />

      {isModuleComplete ? (
        <main className="ps-player-main">
          <section
            className="ps-stage ps-complete-stage"
            aria-label="Ringkasan penyelesaian topik"
          >
            <div className="ps-focus-card ps-complete-card">
              <div className="ps-complete-pandu-pod" aria-hidden="true">
                <Image
                  src="/karakter/pandu-tunjuk.webp"
                  alt=""
                  width={120}
                  height={150}
                  className="ps-complete-pandu-img"
                  unoptimized
                />
              </div>

              <span className="ps-pill ps-pill--lime">Tahap Selesai</span>

              <h1 className="ps-complete-title">{moduleDisplay.shortTitle}</h1>

              <p className="ps-complete-summary">{moduleDisplay.summary}</p>

              <p className="ps-complete-meta">
                {completedCount} dari {totalUnits} langkah telah tersimpan di
                akun dan penyimpanan offline perangkat Anda.
              </p>

              <div className="ps-complete-actions">
                {effectiveNextModuleId && nextModuleDisplay ? (
                  <Link
                    className="ps-btn"
                    href={`/belajar/${effectiveNextModuleId}`}
                  >
                    <span>Lanjut: {nextModuleDisplay.shortTitle}</span>
                    <span className="ps-btn-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                ) : (
                  <Link className="ps-btn" href="/beranda">
                    <span>Kembali ke Beranda</span>
                    <span className="ps-btn-arrow" aria-hidden="true">
                      ↗
                    </span>
                  </Link>
                )}

                <Link
                  className="ps-btn ps-btn--secondary"
                  href={`/belajar/${moduleDef.moduleId}`}
                >
                  <span>Kembali ke Peta Langkah</span>
                </Link>

                <Link className="ps-btn ps-btn--ghost" href="/alat-bantu">
                  <span>Buka Alat Kerja Terkait</span>
                </Link>
              </div>
            </div>
          </section>
        </main>
      ) : (
        <>
          <main
            className={`ps-player-main${isWideLab ? " ps-player-main--wide" : ""}`}
          >
            {saveMessage ? (
              <p className="ps-player-status is-ok" role="status">
                {saveMessage}
              </p>
            ) : null}

            <section
              className={`ps-stage ps-player-stage${isWideLab ? " is-wide" : ""}`}
              aria-label={`Langkah ${activeUnit.unitNumber}: ${beatInfo.stepText}`}
            >
              <article
                className={`ps-focus-card ps-beat-focus${isWideLab ? " is-wide" : ""}`}
              >

                {/* Beat 0: Situasi Nyata */}
                {activeBeat === 0 ? (
                  <div className="ps-beat-content">
                    <h1 className="ps-beat-h1">
                      {activeUnit.masalahNyata.headline}
                    </h1>

                    {unitLiveTableBeat1 ? (
                      <>
                        <LiveTableBreakBeat1
                          key={activeUnit.unitId}
                          spec={unitLiveTableBeat1}
                          alreadyTriggered={
                            Boolean(hookInteractedByUnit[activeUnit.unitId]) ||
                            isCurrentUnitDone
                          }
                          onTriggered={() =>
                            setHookInteractedByUnit((prev) =>
                              prev[activeUnit.unitId]
                                ? prev
                                : { ...prev, [activeUnit.unitId]: true },
                            )
                          }
                        />
                        {!isHookSatisfied ? (
                          <p className="ps-gate-hint is-locked" role="status">
                            Ketuk {unitLiveTableBeat1.actionLabel} di atas untuk melihat hasilnya sebelum lanjut.
                          </p>
                        ) : null}
                      </>
                    ) : unitDataShelfBeat1 ? (
                      <>
                        <DataShelfCollisionBeat1
                          key={activeUnit.unitId}
                          spec={unitDataShelfBeat1}
                          alreadyTriggered={
                            Boolean(hookInteractedByUnit[activeUnit.unitId]) ||
                            isCurrentUnitDone
                          }
                          onTriggered={() =>
                            setHookInteractedByUnit((prev) =>
                              prev[activeUnit.unitId]
                                ? prev
                                : { ...prev, [activeUnit.unitId]: true },
                            )
                          }
                        />
                        {!isHookSatisfied ? (
                          <p className="ps-gate-hint is-locked" role="status">
                            Ketuk {unitDataShelfBeat1.actionLabel} di atas untuk melihat dampaknya sebelum lanjut.
                          </p>
                        ) : null}
                      </>
                    ) : activeUnit.beat1Hook ? (
                      <>
                        <VisualHookCard
                          key={activeUnit.unitId}
                          spec={activeUnit.beat1Hook}
                          onInteracted={() =>
                            setHookInteractedByUnit((prev) =>
                              prev[activeUnit.unitId]
                                ? prev
                                : { ...prev, [activeUnit.unitId]: true },
                            )
                          }
                        />
                        {!isHookSatisfied ? (
                          <p className="ps-gate-hint is-locked" role="status">
                            Pilih salah satu tebakan singkat di atas untuk lanjut.
                          </p>
                        ) : null}
                      </>
                    ) : (
                      <>
                        <p className="ps-beat-narrative">
                          {activeUnit.masalahNyata.narrative}
                        </p>

                        {activeUnit.glossaryTerms.length > 0 ? (
                          <div
                            className="ps-glossary-box"
                            aria-label="Istilah penting sesi ini"
                          >
                            <span className="ps-glossary-label">
                              Istilah penting:
                            </span>
                            <div className="ps-glossary-chips">
                              {activeUnit.glossaryTerms.map((item) => (
                                <GlossaryTermTrigger
                                  key={item.term}
                                  termId={item.termId}
                                  term={item.term}
                                />
                              ))}
                            </div>
                          </div>
                        ) : null}
                      </>
                    )}
                  </div>
                ) : null}

                {/* Beat 1: Cara yang Benar */}
                {activeBeat === 1 ? (
                  <div className="ps-beat-content">
                    <h1 className="ps-beat-h1">
                      {activeUnit.contohTerpandu.title}
                    </h1>

                    {unitLiveTableBeat2 ? (
                      <>
                        <LiveTableGuidedBeat2
                          key={activeUnit.unitId}
                          spec={unitLiveTableBeat2}
                          alreadySolved={
                            Boolean(beat2SolvedByUnit[activeUnit.unitId]) ||
                            isCurrentUnitDone
                          }
                          onSolved={() =>
                            setBeat2SolvedByUnit((prev) =>
                              prev[activeUnit.unitId]
                                ? prev
                                : { ...prev, [activeUnit.unitId]: true },
                            )
                          }
                          onMistake={() => recordUnitMistake(activeUnit.unitId)}
                        />
                        {!isBeat2Satisfied ? (
                          <p className="ps-gate-hint is-locked" role="status">
                            Rapikan kedua sel bermasalah hingga total berubah hijau untuk melanjutkan.
                          </p>
                        ) : null}
                      </>
                    ) : unitDataShelfBeat2 ? (
                      <>
                        <DataShelfGuidedBeat2
                          key={activeUnit.unitId}
                          spec={unitDataShelfBeat2}
                          alreadySolved={
                            Boolean(beat2SolvedByUnit[activeUnit.unitId]) ||
                            isCurrentUnitDone
                          }
                          onSolved={() =>
                            setBeat2SolvedByUnit((prev) =>
                              prev[activeUnit.unitId]
                                ? prev
                                : { ...prev, [activeUnit.unitId]: true },
                            )
                          }
                          onMistake={() => recordUnitMistake(activeUnit.unitId)}
                        />
                        {!isBeat2Satisfied ? (
                          <p className="ps-gate-hint is-locked" role="status">
                            Ketuk data yang cocok di rak resmi di atas untuk melanjutkan.
                          </p>
                        ) : null}
                      </>
                    ) : activeUnit.visualCue ? (
                      activeUnit.visualCue.kind === "before-after" ? (
                        <BeforeAfterCard
                          key={activeUnit.unitId}
                          spec={activeUnit.visualCue}
                          hideTitle
                        />
                      ) : (
                        <LiveRuleToggle
                          key={activeUnit.unitId}
                          spec={activeUnit.visualCue}
                          hideTitle
                        />
                      )
                    ) : (
                      <>
                        <div className="ps-adapt-strip" role="note">
                          <p className="ps-adapt-lead">
                            {pathwayDisplay.adaptationNote}
                          </p>
                          <p className="ps-adapt-detail">{adaptiveHint}</p>
                        </div>

                        <ol className="ps-keypoint-list">
                          {activeUnit.contohTerpandu.keyPoints.map((point, idx) => (
                            <li key={point} className="ps-keypoint-item">
                              <span className="ps-keypoint-num" aria-hidden="true">
                                {String(idx + 1).padStart(2, "0")}
                              </span>
                              <span className="ps-keypoint-text">{point}</span>
                            </li>
                          ))}
                        </ol>
                      </>
                    )}
                  </div>
                ) : null}

                {/* Beat 2: Praktik Langsung */}
                {activeBeat === 2 ? (
                  <div className="ps-beat-content">
                    <h1 className="ps-beat-h1">{practiceHeading}</h1>
                    <p className="ps-beat-instruction">
                      {practiceInstruction}
                    </p>
                    <div className="ps-lab-frame">
                      {renderInteractiveEmbed(activeUnit)}
                    </div>
                    <p
                      className={`ps-gate-hint ${
                        practiceGate.unlocked
                          ? "is-unlocked"
                          : practiceGate.status === "locked-retry"
                            ? "is-retry"
                            : "is-locked"
                      }`}
                      role="status"
                    >
                      {practiceGate.helperMessage}
                    </p>
                  </div>
                ) : null}

                {/* Beat 3: Cek Paham & Kartu Pegangan */}
                {activeBeat === 3 ? (
                  <div className="ps-beat-content">
                    {activeUnit.beat4Mastery ? (
                      <MasteryCheckCard
                        key={activeUnit.unitId}
                        config={activeUnit.beat4Mastery}
                        mistakeCount={unitMistakes[activeUnit.unitId] ?? 0}
                        alreadyCompleted={isCurrentUnitDone}
                        onUnlocked={() =>
                          markUnitMasteryUnlocked(activeUnit.unitId)
                        }
                      />
                    ) : (
                      <h1 className="ps-beat-h1">{activeUnit.aksiJa.title}</h1>
                    )}

                    {isBeat4MasteryUnlocked ? (
                      <>
                        {activeUnit.beat4Takeaway ? (
                          activeUnit.beat4Takeaway.cues.length === 0 ? (
                            <section
                              className="ps-compact-pegangan"
                              aria-label={activeUnit.beat4Takeaway.headline}
                            >
                              <p className="ps-compact-pegangan-line">
                                <strong>Pegangan:</strong>{" "}
                                {activeUnit.beat4Takeaway.headline}
                              </p>
                              {activeUnit.beat4Takeaway.toolCta ? (
                                <div className="ps-takeaway-cta">
                                  <Link
                                    className="ps-btn ps-btn--secondary ps-btn--sm"
                                    href={`/alat-bantu?alat=${activeUnit.beat4Takeaway.toolCta.jobAidCode}`}
                                  >
                                    <span>
                                      {activeUnit.beat4Takeaway.toolCta.label}
                                    </span>
                                    <span
                                      className="ps-btn-arrow"
                                      aria-hidden="true"
                                    >
                                      ↗
                                    </span>
                                  </Link>
                                </div>
                              ) : null}
                            </section>
                          ) : (
                            <TakeawayPeganganCard
                              key={activeUnit.unitId}
                              spec={activeUnit.beat4Takeaway}
                            />
                          )
                        ) : (
                          <>
                            <p className="ps-beat-instruction">
                              Tandai langkah kerja yang siap Anda terapkan
                              langsung di meja kerja OPD Anda.
                            </p>

                            <ul className="ps-desk-checklist">
                              {activeUnit.aksiJa.checklistSteps.map(
                                (step, idx) => {
                                  const stepKey = `${activeUnit.unitId}-step-${idx}`;
                                  const isChecked = Boolean(
                                    checkedDeskSteps[stepKey],
                                  );
                                  return (
                                    <li key={stepKey}>
                                      <label
                                        className={`ps-desk-check-item${isChecked ? " is-checked" : ""}`}
                                      >
                                        <input
                                          type="checkbox"
                                          checked={isChecked}
                                          onChange={() =>
                                            toggleDeskStep(stepKey)
                                          }
                                        />
                                        <span>{step}</span>
                                      </label>
                                    </li>
                                  );
                                },
                              )}
                            </ul>

                            <div className="ps-archive-box">
                              <span className="ps-archive-label">
                                Contoh penamaan arsip OPD
                              </span>
                              <code className="ps-archive-code">
                                {activeUnit.aksiJa.archiveNameTemplate}
                              </code>
                            </div>

                            <div className="ps-desk-tool-row">
                              <Link
                                className="ps-btn ps-btn--secondary ps-btn--sm"
                                href={`/alat-bantu?alat=${activeUnit.aksiJa.jobAidCode}`}
                              >
                                <span>
                                  Buka {jobAidShortTitle} di Alat Kerja
                                </span>
                                <span className="ps-btn-arrow" aria-hidden="true">
                                  ↗
                                </span>
                              </Link>
                            </div>
                          </>
                        )}

                        {moduleDef.moduleId === "MOD-04" ? (
                          <div className="ps-revisit-note" role="note">
                            <p>
                              Jika saat pemeriksaan akhir ditemukan unit kerja
                              yang belum mengirim laporan, tahan publikasi
                              sejenak dan tinjau kembali topik{" "}
                              <Link
                                className="ps-revisit-link"
                                href="/belajar/MOD-02"
                              >
                                Menyiapkan Tabel Rapi &amp; Kelengkapan Data
                              </Link>
                              .
                            </p>
                          </div>
                        ) : null}

                        {hasCoachDisclosure ? (
                          <details className="ps-coach-disclosure">
                            <summary>Referensi Pembina (Opsional)</summary>
                            <div className="ps-coach-disclosure-body">
                              {coachNote ? <p>{coachNote}</p> : null}
                              {coachEpssIndicators.length > 0 ? (
                                <p>
                                  Indikator EPSS terkait unit ini:{" "}
                                  {coachEpssIndicators.join(", ")}
                                </p>
                              ) : null}
                              {moduleDef.epssCodes.length > 0 ? (
                                <p>
                                  Cakupan indikator topik:{" "}
                                  {moduleDef.epssCodes.join(", ")}
                                </p>
                              ) : null}
                            </div>
                          </details>
                        ) : null}
                      </>
                    ) : null}

                    {saveError ? (
                      <p className="ps-player-status is-err" role="alert">
                        {saveError}
                      </p>
                    ) : null}
                  </div>
                ) : null}
              </article>
            </section>

            {/* In-Flow Bottom Action Bar */}
            <footer className="ps-player-footer" aria-label="Navigasi langkah belajar">
              <div className="ps-player-footer-inner">
                <button
                  type="button"
                  className="ps-btn ps-btn--secondary"
                  disabled={
                    isPending ||
                    (activeBeat === 0 && (isSingleStepMode || activeIndex === 0))
                  }
                  onClick={handleStepBack}
                >
                  <span>← Kembali</span>
                </button>

                {activeBeat < 3 ? (
                  <button
                    type="button"
                    className="ps-btn"
                    disabled={
                      !canAdvanceModuleBeat(activeBeat, practiceGate) ||
                      (activeBeat === 0 && !isHookSatisfied) ||
                      (activeBeat === 1 && !isBeat2Satisfied)
                    }
                    onClick={handleStepForward}
                  >
                    <span>{beatInfo.nextLabel}</span>
                  </button>
                ) : (
                  <button
                    type="button"
                    className="ps-btn"
                    disabled={isPending || !canFinishCurrentUnit}
                    onClick={handleCompleteUnitAndProceed}
                  >
                    <span>
                      {isPending
                        ? "Menyimpan..."
                        : hasNextUnit
                          ? activeUnit.beat4Mastery
                            ? `Selesai Langkah ${activeUnit.unitNumber} →`
                            : "Simpan & Lanjut Langkah Berikutnya →"
                          : "Selesaikan Tahap Ini →"}
                    </span>
                  </button>
                )}
              </div>
            </footer>
          </main>
        </>
      )}

      {/* Unit Switcher Slide-Over Drawer */}
      {unitDrawerOpen ? (
        <div className="ps-drawer-layer" role="dialog" aria-modal="true" aria-label="Daftar unit topik ini">
          <button
            type="button"
            className="ps-drawer-backdrop"
            aria-label="Tutup daftar unit"
            onClick={() => setUnitDrawerOpen(false)}
          />
          <aside id="ps-unit-switcher-drawer" className="ps-unit-drawer">
            <div className="ps-drawer-head">
              <div>
                <p className="ps-drawer-kicker">{moduleDisplay.shortTitle}</p>
                <h2 className="ps-drawer-title">
                  Peta Langkah ({completedCount}/{totalUnits} selesai)
                </h2>
              </div>
              <button
                type="button"
                className="ps-drawer-close"
                onClick={() => setUnitDrawerOpen(false)}
              >
                Tutup
              </button>
            </div>

            <nav className="ps-drawer-list" aria-label="Pilih langkah belajar">
              {moduleDef.units.map((unit, index) => {
                const isCurrent = index === resolvedActiveIndex && !isModuleComplete;
                const isDone = completedUnitIds.includes(unit.unitId);
                const paddedNum = String(unit.unitNumber).padStart(2, "0");
                const content = (
                  <>
                    <div className="ps-drawer-item-top">
                      <span className="ps-drawer-unit-num">
                        Langkah {paddedNum}
                      </span>
                      <span
                        className={`ps-drawer-badge${
                          isDone
                            ? " is-done"
                            : isCurrent
                              ? " is-current"
                              : ""
                        }`}
                      >
                        {isDone
                          ? "Selesai"
                          : isCurrent
                            ? "Sedang dibuka"
                            : `${unit.estMinutes} menit`}
                      </span>
                    </div>
                    <strong className="ps-drawer-unit-title">
                      {unit.title}
                    </strong>
                  </>
                );

                if (isSingleStepMode) {
                  return (
                    <Link
                      key={unit.unitId}
                      href={`/belajar/${moduleDef.moduleId}/${unit.unitId}`}
                      aria-current={isCurrent ? "step" : undefined}
                      className={`ps-drawer-item${isCurrent ? " is-current" : ""}${
                        isDone ? " is-done" : ""
                      }`}
                      onClick={() => setUnitDrawerOpen(false)}
                    >
                      {content}
                    </Link>
                  );
                }

                return (
                  <button
                    key={unit.unitId}
                    type="button"
                    aria-current={isCurrent ? "step" : undefined}
                    className={`ps-drawer-item${isCurrent ? " is-current" : ""}${
                      isDone ? " is-done" : ""
                    }`}
                    onClick={() => handleSelectUnit(index)}
                  >
                    {content}
                  </button>
                );
              })}
            </nav>
          </aside>
        </div>
      ) : null}
    </div>
  );
}
