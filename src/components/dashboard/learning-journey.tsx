"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import {
  nodePulseAnimate,
  nodePulseTransition,
  popoverReveal,
} from "@/components/motion/presets";
import { Mascot, type MascotMood } from "@/components/ui/mascot";
import { ProgressBar } from "@/components/ui/progress-bar";
import { StatVector } from "@/components/ui/stat-vectors";
import { SurfaceCard } from "@/components/ui/surface-card";
import { TactileButton } from "@/components/ui/tactile-button";
import { getPilotLabBySlug } from "@/domain/concept-lab";
import {
  OPD_STANDINGS_BY_PERIOD,
  computeUnitProgress,
  computeWeeklyRhythm,
  rankOpdStandings,
  type LearningNode,
  type LearningUnit,
  type QuickCheckOption,
} from "@/domain/dashboard/dashboard-view-model";

const NODE_X_PERCENTS = [50, 66, 50, 34] as const;
const TOP_OFFSET_PX = 76;
const STEP_HEIGHT_PX = 148;
const BOTTOM_PADDING_PX = 92;
const WEEKDAY_LABELS = ["Sen", "Sel", "Rab", "Kam", "Jum", "Sab", "Min"] as const;

const PANDU_GREETINGS = [
  "Luangkan 3 menit di sela tugas kantor, satu langkah kecil sudah berarti.",
  "Klik simpul mana saja untuk mencoba Cuplikan 1 Menit dari meja kerja OPD.",
  "Data rapi hari ini menyelamatkan tim dari revisi laporan saat rapat pimpinan.",
] as const;

export interface LearningJourneyProps {
  units: readonly LearningUnit[];
  selectedUnitId: string;
  onSelectUnit: (unitId: string) => void;
  activeDaysThisWeek: number;
  weeklyTargetDays: number;
  totalPoints: number;
  userOpdShortName: string;
  onCompleteNode: (unitId: string, nodeId: string) => void;
  onOpenLeaderboard: () => void;
}

export function LearningJourney({
  units,
  selectedUnitId,
  onSelectUnit,
  activeDaysThisWeek,
  weeklyTargetDays,
  totalPoints,
  userOpdShortName,
  onCompleteNode,
  onOpenLeaderboard,
}: LearningJourneyProps) {
  const prefersReducedMotion = useReducedMotion();
  const activeUnit = units.find((u) => u.id === selectedUnitId) ?? units[0];
  const unitProgress = computeUnitProgress(activeUnit.nodes);
  const weeklyRhythm = computeWeeklyRhythm(activeDaysThisWeek, weeklyTargetDays);
  const topThreeOpd = rankOpdStandings(
    OPD_STANDINGS_BY_PERIOD.week,
    "week",
  ).slice(0, 3);

  const [selectedNodeId, setSelectedNodeId] = useState<string | null>(null);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [guideOpen, setGuideOpen] = useState(false);
  const [panduTipIndex, setPanduTipIndex] = useState(0);
  const [panduMood, setPanduMood] = useState<MascotMood>("greeting");
  const [panduMessage, setPanduMessage] = useState<string>(PANDU_GREETINGS[0]);

  const previousFocusRef = useRef<HTMLElement | null>(null);
  const guideCloseButtonRef = useRef<HTMLButtonElement | null>(null);
  const nodeCloseButtonRef = useRef<HTMLButtonElement | null>(null);

  const selectedNode: LearningNode | null =
    activeUnit.nodes.find((n) => n.id === selectedNodeId) ?? null;

  const hasFullLab = selectedNode
    ? Boolean(getPilotLabBySlug(selectedNode.slug))
    : false;

  const chosenOption: QuickCheckOption | null =
    selectedNode?.quickCheck.options.find((o) => o.id === selectedOptionId) ??
    null;

  function restorePreviousFocus() {
    const prev = previousFocusRef.current;
    previousFocusRef.current = null;
    if (prev && prev.isConnected) {
      requestAnimationFrame(() => prev.focus());
    }
  }

  function closeGuideDialog() {
    setGuideOpen(false);
    restorePreviousFocus();
  }

  function closeNodeDialog() {
    setSelectedNodeId(null);
    setSelectedOptionId(null);
    setPanduMood("greeting");
    restorePreviousFocus();
  }

  useEffect(() => {
    if (guideOpen) {
      guideCloseButtonRef.current?.focus();
    } else if (selectedNode) {
      nodeCloseButtonRef.current?.focus();
    }
  }, [guideOpen, selectedNode]);

  useEffect(() => {
    if (!selectedNode && !guideOpen) {
      return;
    }
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setSelectedNodeId(null);
        setSelectedOptionId(null);
        setGuideOpen(false);
        setPanduMood("greeting");
        const prev = previousFocusRef.current;
        previousFocusRef.current = null;
        if (prev && prev.isConnected) {
          requestAnimationFrame(() => prev.focus());
        }
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedNode, guideOpen]);

  function openGuideDialog() {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setGuideOpen(true);
  }

  function openNodeDialog(node: LearningNode) {
    previousFocusRef.current =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    setSelectedNodeId(node.id);
    setSelectedOptionId(null);
    setPanduMood("point");
    setPanduMessage(`Sedang mengulas "${node.title}". Pilih jawaban terbaikmu.`);
  }

  function handleMarkComplete(unitId: string, node: LearningNode) {
    onCompleteNode(unitId, node.id);
    setPanduMood("celebrate");
    setPanduMessage(
      `Bagus! "${node.title}" selesai dan +25 poin tercatat untuk progres Anda.`,
    );
    setSelectedNodeId(null);
    setSelectedOptionId(null);
    restorePreviousFocus();
  }

  function handlePanduTap() {
    const nextIndex = (panduTipIndex + 1) % PANDU_GREETINGS.length;
    setPanduTipIndex(nextIndex);
    setPanduMood("greeting");
    setPanduMessage(PANDU_GREETINGS[nextIndex]);
  }

  const nodeCount = activeUnit.nodes.length;
  const stageHeight =
    TOP_OFFSET_PX + Math.max(nodeCount - 1, 0) * STEP_HEIGHT_PX + BOTTOM_PADDING_PX;

  const activeNodeIndex = Math.max(
    0,
    activeUnit.nodes.findIndex((n) => n.status === "current"),
  );
  const panduTopPx = Math.max(
    18,
    Math.min(
      TOP_OFFSET_PX + activeNodeIndex * STEP_HEIGHT_PX - 44,
      stageHeight - 230,
    ),
  );

  return (
    <div className="flex flex-col gap-8 xl:flex-row xl:items-start xl:justify-between">
      {/* Kolom Tengah Terbuka */}
      <div className="w-full min-w-0 max-w-[620px] xl:mx-0">
        {/* Unit Switcher */}
        <div
          role="tablist"
          aria-label="Pilih unit belajar"
          className="mb-4 grid grid-cols-3 gap-2"
        >
          {units.map((unit) => {
            const summary = computeUnitProgress(unit.nodes);
            const isSelected = unit.id === activeUnit.id;
            return (
              <button
                key={unit.id}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => {
                  onSelectUnit(unit.id);
                  setSelectedNodeId(null);
                  setSelectedOptionId(null);
                }}
                className={[
                  "focus-ring flex min-h-[44px] flex-col items-start justify-center rounded-[var(--radius-md)] border-2 px-3 py-2 text-left transition-colors",
                  isSelected
                    ? "border-[var(--accent-tint-strong)] bg-[var(--accent-tint)] text-[var(--accent-ink-on-tint)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:bg-[var(--bg-subtle)] hover:text-[var(--ink)]",
                ].join(" ")}
              >
                <span className="text-[13px] font-bold leading-tight">
                  Unit {unit.unitNumber}
                </span>
                <span className="mt-0.5 text-[11px] font-semibold opacity-85 tabular-nums">
                  {summary.completedCount}/{summary.totalCount} selesai
                </span>
              </button>
            );
          })}
        </div>

        {/* Unit Banner */}
        <section
          aria-label={activeUnit.title}
          className="rounded-[var(--radius-lg)] border-b-4 border-[var(--accent-deep)] bg-[var(--accent)] p-5 text-white sm:p-6"
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="min-w-0">
              <p className="text-[12px] font-bold tracking-wider text-white/90 uppercase tabular-nums">
                {activeUnit.label} · {unitProgress.completedCount} dari{" "}
                {unitProgress.totalCount} materi
              </p>
              <h1 className="mt-1 font-[family-name:var(--font-display)] text-[22px] leading-[1.2] font-bold tracking-[-0.025em] text-white sm:text-[24px]">
                {activeUnit.title}
              </h1>
              <p className="mt-1.5 max-w-[44ch] text-[14px] leading-[1.5] text-white/95 sm:text-[15px]">
                {activeUnit.subtitle}
              </p>
            </div>

            <button
              type="button"
              onClick={openGuideDialog}
              className="focus-ring inline-flex min-h-[44px] shrink-0 items-center justify-center gap-2 self-start rounded-[var(--radius-md)] border-2 border-white/35 border-b-[4px] border-b-white/50 bg-white/15 px-4 py-2 text-[14px] font-bold text-white transition-colors hover:bg-white/25 sm:self-center"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4 shrink-0"
                aria-hidden="true"
              >
                <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
                <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
              </svg>
              <span>Panduan</span>
            </button>
          </div>
        </section>

        {/* Jalur Stepping-Stone Berkelok + Pandu */}
        <div
          className="relative mt-6 flex items-start justify-between gap-2 sm:gap-6"
          style={{ minHeight: stageHeight }}
        >
          {/* SVG Path + 3D Nodes */}
          <div
            className="relative w-[228px] shrink-0 sm:ml-6 sm:w-[336px]"
            style={{ height: stageHeight }}
          >
            <svg
              viewBox={`0 0 360 ${stageHeight}`}
              preserveAspectRatio="none"
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full"
            >
              {activeUnit.nodes.slice(0, -1).map((node, index) => {
                const x1 =
                  (NODE_X_PERCENTS[index % NODE_X_PERCENTS.length] / 100) * 360;
                const y1 = TOP_OFFSET_PX + index * STEP_HEIGHT_PX;
                const x2 =
                  (NODE_X_PERCENTS[(index + 1) % NODE_X_PERCENTS.length] /
                    100) *
                  360;
                const y2 = TOP_OFFSET_PX + (index + 1) * STEP_HEIGHT_PX;
                const midY = (y1 + y2) / 2;
                const isDoneSegment = node.status === "completed";

                return (
                  <path
                    key={`${node.id}-segment`}
                    d={`M ${x1} ${y1} C ${x1} ${midY}, ${x2} ${midY}, ${x2} ${y2}`}
                    fill="none"
                    stroke={isDoneSegment ? "#BAE6FD" : "#E2E8F0"}
                    strokeWidth={5}
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                );
              })}
            </svg>

            {activeUnit.nodes.map((node, index) => {
              const xPercent = NODE_X_PERCENTS[index % NODE_X_PERCENTS.length];
              const yPx = TOP_OFFSET_PX + index * STEP_HEIGHT_PX;
              const isCompleted = node.status === "completed";
              const isCurrent = node.status === "current";
              const actionTag =
                node.bestScore !== null ? "LANJUT" : "MULAI";

              return (
                <div
                  key={node.id}
                  style={{
                    left: `${xPercent}%`,
                    top: `${yPx}px`,
                    transform: "translate(-50%, -34px)",
                  }}
                  className="absolute z-10 flex w-[144px] flex-col items-center sm:w-[164px]"
                >
                  <div className="relative flex items-center justify-center">
                    {isCurrent && (
                      <div className="pointer-events-none absolute bottom-[calc(100%+10px)] left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[var(--radius-sm)] border-2 border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-[11px] font-extrabold tracking-wide text-[var(--accent-ink-on-tint)] shadow-sm tabular-nums">
                        {actionTag} · {node.durationMinutes} mnt
                      </div>
                    )}

                    {isCurrent && !prefersReducedMotion && (
                      <motion.span
                        aria-hidden="true"
                        animate={nodePulseAnimate}
                        transition={nodePulseTransition}
                        className="pointer-events-none absolute -inset-2 rounded-full border-2 border-[var(--accent)]"
                      />
                    )}

                    <motion.button
                      type="button"
                      data-node-slug={node.slug}
                      onClick={() => openNodeDialog(node)}
                      whileTap={
                        prefersReducedMotion ? undefined : { y: 4 }
                      }
                      aria-label={`${node.title} (${node.durationMinutes} menit)`}
                      className={[
                        "focus-ring relative flex h-[68px] w-[76px] items-center justify-center rounded-full border-2 transition-colors",
                        isCompleted
                          ? "border-[var(--correct)] bg-[var(--correct-tint)] shadow-[0_6px_0_var(--correct-deep)] hover:brightness-98"
                          : isCurrent
                            ? "border-[var(--accent-deep)] bg-[var(--accent)] shadow-[0_6px_0_var(--accent-deep)] hover:bg-[var(--accent-hover)]"
                            : "border-[var(--border-strong)] bg-[var(--surface-muted)] shadow-[0_6px_0_var(--border-strong)] hover:bg-[var(--bg-subtle)]",
                      ].join(" ")}
                    >
                      <StatVector
                        name={node.vectorName}
                        tone={
                          isCompleted
                            ? "correct"
                            : isCurrent
                              ? "inverse"
                              : "default"
                        }
                        className="h-8 w-8"
                      />

                      {isCompleted && (
                        <span
                          aria-hidden="true"
                          className="absolute -top-1 -right-1 flex h-6 w-6 items-center justify-center rounded-full border-2 border-white bg-[var(--correct)] text-white"
                        >
                          <svg
                            viewBox="0 0 16 16"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-3.5 w-3.5"
                          >
                            <path d="M3.5 8.5L6.5 11.5L12.5 5" />
                          </svg>
                        </span>
                      )}
                    </motion.button>
                  </div>

                  <p
                    className={[
                      "mt-3 text-center text-[13px] leading-[1.3] font-bold sm:text-[14px]",
                      isCurrent
                        ? "text-[var(--ink)]"
                        : isCompleted
                          ? "text-[var(--ink)]"
                          : "text-[var(--ink-secondary)]",
                    ].join(" ")}
                  >
                    {node.title}
                  </p>
                  <p className="mt-0.5 text-[12px] font-medium text-[var(--muted)] tabular-nums">
                    {node.durationMinutes} menit
                  </p>
                </div>
              );
            })}
          </div>

          {/* Pandu Berdiri Bebas di Ruang Terbuka */}
          <div
            className="flex flex-1 flex-col items-center justify-start pt-2"
            style={{ marginTop: panduTopPx }}
          >
            <div className="mb-2 max-w-[140px] rounded-[var(--radius-md)] border border-[var(--border)] bg-[var(--surface)] px-3 py-2 text-center text-[12px] leading-[1.4] font-medium text-[var(--ink-secondary)] shadow-xs sm:max-w-[196px] sm:text-[13px]">
              {panduMessage}
            </div>
            <button
              type="button"
              onClick={handlePanduTap}
              aria-label="Sapa Pandu untuk tips belajar"
              className="focus-ring rounded-[var(--radius-lg)] p-1"
            >
              <Mascot
                character="pandu"
                mood={panduMood}
                size="md"
                animate="idle"
                interactive
                className="!h-[124px] sm:!h-[168px]"
              />
            </button>
          </div>
        </div>
      </div>

      {/* Panel Kanan Hening (Desktop xl:) */}
      <aside
        aria-label="Ringkasan ritme belajar dan OPD"
        className="hidden w-[300px] shrink-0 space-y-5 xl:block"
      >
        <div className="flex items-center justify-between px-1">
          <div className="flex items-center gap-2">
            <StatVector
              name="weekly-rhythm-wave"
              tone="accent"
              className="h-5 w-5 shrink-0"
            />
            <span className="text-[15px] font-bold text-[var(--ink)] tabular-nums">
              {activeDaysThisWeek} hari aktif
            </span>
          </div>
          <span className="text-[15px] font-bold text-[var(--accent-ink-on-tint)] tabular-nums">
            {totalPoints} poin
          </span>
        </div>

        <SurfaceCard padding="md">
          <div className="flex items-baseline justify-between gap-2">
            <h2 className="font-[family-name:var(--font-display)] text-[16px] font-bold text-[var(--ink)]">
              Ritme Minggu Ini
            </h2>
            <span className="text-[13px] font-bold text-[var(--accent-ink-on-tint)] tabular-nums">
              {weeklyRhythm.activeDaysCount} dari {weeklyRhythm.targetDays} hari
            </span>
          </div>

          <ProgressBar
            value={weeklyRhythm.percent}
            tone={weeklyRhythm.isTargetMet ? "correct" : "accent"}
            aria-label="Progres ritme belajar minggu ini"
            className="mt-3"
          />

          <div
            aria-label="Penanda hari aktif minggu ini"
            className="mt-4 grid grid-cols-7 gap-1.5"
          >
            {WEEKDAY_LABELS.map((day, idx) => {
              const isDoneDay = idx < activeDaysThisWeek;
              return (
                <div key={day} className="flex flex-col items-center gap-1">
                  <span
                    className={[
                      "flex h-7 w-7 items-center justify-center rounded-[var(--radius-sm)] text-[11px] font-bold tabular-nums",
                      isDoneDay
                        ? "border border-[var(--accent-tint-strong)] bg-[var(--accent-tint)] text-[var(--accent-ink-on-tint)]"
                        : "bg-[var(--surface-muted)] text-[var(--muted)]",
                    ].join(" ")}
                  >
                    {isDoneDay ? "✓" : day[0]}
                  </span>
                  <span className="text-[10px] font-medium text-[var(--muted)]">
                    {day}
                  </span>
                </div>
              );
            })}
          </div>

          <p className="mt-3.5 text-[13px] leading-[1.5] text-[var(--muted)]">
            {weeklyRhythm.supportiveMessage}
          </p>
        </SurfaceCard>

        <SurfaceCard padding="md">
          <div className="flex items-center justify-between gap-2">
            <h2 className="font-[family-name:var(--font-display)] text-[16px] font-bold text-[var(--ink)]">
              OPD Solok Selatan
            </h2>
            <button
              type="button"
              onClick={onOpenLeaderboard}
              className="focus-ring inline-flex min-h-[44px] items-center rounded px-2 text-[13px] font-bold text-[var(--accent-ink-on-tint)] hover:underline"
            >
              Lihat semua
            </button>
          </div>

          <ol className="mt-2 space-y-1.5">
            {topThreeOpd.map((opd) => {
              const isUserOpd = opd.shortName === userOpdShortName;
              return (
                <li
                  key={opd.opdSlug}
                  className={[
                    "flex items-center justify-between rounded-[var(--radius-sm)] px-2.5 py-2 text-[14px]",
                    isUserOpd
                      ? "bg-[var(--accent-tint)] font-bold text-[var(--accent-ink-on-tint)]"
                      : "text-[var(--ink-secondary)]",
                  ].join(" ")}
                >
                  <span className="truncate tabular-nums">
                    {opd.rank}. {opd.shortName}
                  </span>
                  <span className="shrink-0 font-bold tabular-nums">
                    {opd.averageMasteryPercent}%
                  </span>
                </li>
              );
            })}
          </ol>
        </SurfaceCard>
      </aside>

      {/* Dialog Panduan Unit */}
      {guideOpen && (
        <div
          role="presentation"
          onClick={closeGuideDialog}
          className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/35 p-4 backdrop-blur-[2px]"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="unit-guide-title"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={prefersReducedMotion ? { duration: 0 } : popoverReveal}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[480px] rounded-[var(--radius-xl)] border-2 border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-[12px] font-bold tracking-wider text-[var(--accent-ink-on-tint)] uppercase">
                  {activeUnit.label}
                </p>
                <h2
                  id="unit-guide-title"
                  className="mt-1 font-[family-name:var(--font-display)] text-[20px] font-bold text-[var(--ink)]"
                >
                  Panduan {activeUnit.title}
                </h2>
              </div>
              <button
                ref={guideCloseButtonRef}
                type="button"
                onClick={closeGuideDialog}
                className="focus-ring min-h-[44px] min-w-[44px] rounded-[var(--radius-sm)] px-3 text-[14px] font-bold text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
              >
                Tutup
              </button>
            </div>

            <div className="mt-4 flex flex-col items-center gap-4 sm:flex-row sm:items-start">
              <Mascot
                character="jojo"
                mood="guidance"
                size="sm"
                animate="pop"
              />
              <div className="space-y-3 text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
                <p>{activeUnit.guideSummary}</p>
                <p className="text-[14px] font-semibold text-[var(--ink)]">
                  Target praktis: cukup 3 sampai 5 menit per materi melalui
                  Cuplikan 1 Menit sebelum rapat atau pengiriman tabel OPD.
                </p>
              </div>
            </div>

            <div className="mt-5 flex justify-end">
              <TactileButton
                variant="primary"
                size="md"
                onClick={closeGuideDialog}
              >
                Siap Mulai
              </TactileButton>
            </div>
          </motion.div>
        </div>
      )}

      {/* Dialog Cuplikan 1 Menit */}
      {selectedNode && (
        <div
          role="presentation"
          onClick={closeNodeDialog}
          className="fixed inset-0 z-50 flex items-end justify-center bg-slate-900/35 p-0 backdrop-blur-[2px] sm:items-center sm:p-4"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cuplikan-dialog-title"
            initial={prefersReducedMotion ? false : { opacity: 0, y: 16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={prefersReducedMotion ? { duration: 0 } : popoverReveal}
            onClick={(e) => e.stopPropagation()}
            className="max-h-[90vh] w-full max-w-[540px] overflow-y-auto rounded-t-[var(--radius-xl)] border-2 border-[var(--border)] bg-[var(--surface)] p-5 shadow-xl sm:rounded-[var(--radius-xl)] sm:p-6"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-3">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[var(--radius-md)] bg-[var(--accent-tint)]">
                  <StatVector
                    name={selectedNode.vectorName}
                    tone={
                      selectedNode.status === "completed" ? "correct" : "accent"
                    }
                    className="h-7 w-7"
                  />
                </div>
                <div>
                  <p className="text-[12px] font-bold tracking-wider text-[var(--accent-ink-on-tint)] uppercase tabular-nums">
                    Cuplikan 1 Menit · {selectedNode.durationMinutes} menit
                  </p>
                  <h2
                    id="cuplikan-dialog-title"
                    className="mt-0.5 font-[family-name:var(--font-display)] text-[19px] leading-[1.25] font-bold text-[var(--ink)]"
                  >
                    {selectedNode.title}
                  </h2>
                  {selectedNode.status === "completed" &&
                    selectedNode.bestScore !== null && (
                      <p className="mt-1 text-[12px] font-semibold text-[var(--correct-deep)] tabular-nums">
                        Selesai · Skor terbaik {selectedNode.bestScore}%
                      </p>
                    )}
                  {selectedNode.status !== "completed" &&
                    selectedNode.bestScore !== null && (
                      <p className="mt-1 text-[12px] font-semibold text-[var(--muted)] tabular-nums">
                        Skor percobaan terakhir {selectedNode.bestScore}%
                      </p>
                    )}
                </div>
              </div>

              <button
                ref={nodeCloseButtonRef}
                type="button"
                onClick={closeNodeDialog}
                aria-label="Tutup dialog"
                className="focus-ring min-h-[44px] min-w-[44px] shrink-0 rounded-[var(--radius-sm)] px-3 text-[14px] font-bold text-[var(--muted)] hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]"
              >
                Tutup
              </button>
            </div>

            <p className="mt-4 text-[15px] leading-[1.6] text-[var(--ink-secondary)]">
              {selectedNode.oneMinuteHook}
            </p>

            {hasFullLab && (
              <div className="mt-4 flex flex-col gap-3 rounded-[var(--radius-lg)] border border-[var(--accent-tint-strong)] bg-[var(--accent-tint)] p-4 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[13px] leading-[1.45] font-semibold text-[var(--accent-ink-on-tint)]">
                  Tersedia simulasi interaktif 5 tahap untuk konsep ini.
                </p>
                <Link
                  href={`/lab/${selectedNode.slug}`}
                  className="focus-ring inline-flex min-h-[44px] shrink-0 items-center justify-center rounded-[var(--radius-md)] border-2 border-[var(--accent-deep)] bg-[var(--accent)] px-4 py-2 text-[14px] font-bold text-white shadow-[0_4px_0_var(--accent-deep)] transition-colors hover:bg-[var(--accent-hover)] active:translate-y-[2px] active:shadow-[0_1px_0_var(--accent-deep)] tabular-nums"
                >
                  Masuk Concept Lab ({selectedNode.durationMinutes} menit)
                </Link>
              </div>
            )}

            <div className="mt-5 border-t border-[var(--border)] pt-4">
              <p className="text-[15px] leading-[1.5] font-bold text-[var(--ink)]">
                {selectedNode.quickCheck.question}
              </p>

              <div className="mt-3 space-y-2.5">
                {selectedNode.quickCheck.options.map((option) => {
                  const isChosen = option.id === selectedOptionId;
                  const optionStyle = isChosen
                    ? option.isCorrect
                      ? "border-[var(--correct)] bg-[var(--correct-tint)] text-[var(--ink)]"
                      : "border-[var(--hint)] bg-[var(--hint-tint)] text-[var(--ink)]"
                    : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink-secondary)] hover:border-[var(--accent)] hover:bg-[var(--bg-subtle)]";

                  return (
                    <button
                      key={option.id}
                      type="button"
                      onClick={() => setSelectedOptionId(option.id)}
                      className={[
                        "focus-ring flex min-h-[46px] w-full items-center rounded-[var(--radius-md)] border-2 px-4 py-3 text-left text-[14px] leading-[1.45] font-semibold transition-colors",
                        optionStyle,
                      ].join(" ")}
                    >
                      {option.label}
                    </button>
                  );
                })}
              </div>
            </div>

            {chosenOption && (
              <div
                aria-live="polite"
                className={[
                  "mt-5 flex flex-col gap-3 rounded-[var(--radius-lg)] p-4 sm:flex-row sm:items-center",
                  chosenOption.isCorrect
                    ? "bg-[var(--correct-tint)]"
                    : "bg-[var(--hint-tint)]",
                ].join(" ")}
              >
                <Mascot
                  character="pandu"
                  mood={chosenOption.isCorrect ? "celebrate" : "point"}
                  size="sm"
                  animate="pop"
                  className="!h-[88px]"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-[14px] leading-[1.5] font-semibold text-[var(--ink)]">
                    {chosenOption.feedback}
                  </p>
                  {chosenOption.isCorrect && (
                    <div className="mt-3 flex flex-wrap gap-2">
                      {selectedNode.status !== "completed" ? (
                        <TactileButton
                          variant="correct"
                          size="sm"
                          onClick={() =>
                            handleMarkComplete(activeUnit.id, selectedNode)
                          }
                        >
                          Tandai Selesai (+25 poin)
                        </TactileButton>
                      ) : (
                        <TactileButton
                          variant="primary"
                          size="sm"
                          onClick={closeNodeDialog}
                        >
                          Selesai · Tutup
                        </TactileButton>
                      )}
                    </div>
                  )}
                </div>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </div>
  );
}
