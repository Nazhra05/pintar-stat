"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, useTransition } from "react";
import { completeKelas0Langkah1 } from "@/app/belajar/kelas-0/langkah-1/actions";
import {
  DataPacketTray,
  PipelineMachineSlots,
  PipelineRunBar,
  PipelineTargetTrack,
  PipelineToolbox,
  type MachineSlotView,
} from "@/components/learning/interactive-pipeline";
import { PanduFeedback } from "@/components/learning/pandu-feedback";
import {
  DIRTY_PACKETS,
  evaluateDiagnosisTap,
  evaluateMission1,
  evaluateMission2,
  GSBPM_EXPANSION,
  MISMATCHED_PACKETS,
  MISSION_1_OPTIONS,
  PIPELINE_STAGES,
  SCREEN_4_SYMPTOMS,
  SHUFFLED_STAGE_IDS,
  simulateFullPipeline,
  TAKEAWAY_CARD,
  TASK_CONTEXT,
  type GsbpmPhaseChip,
  type Mission1OptionId,
  type Mission1Result,
  type Mission2Result,
  type Mission2StageId,
  type PipelineSimulation,
  type PipelineStageId,
} from "@/domain/learning/langkah-1";
import "./lesson.css";

const TOTAL_SCREENS = 5;
const STAGE_MAP = new Map(PIPELINE_STAGES.map((s) => [s.id, s]));
const M1_LABELS = new Map(MISSION_1_OPTIONS.map((o) => [o.id, o.label]));

function BackArrowIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path
        d="M10.5 3.5L5.5 8l5 4.5"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Kelas0Langkah1() {
  const router = useRouter();
  const [screen, setScreen] = useState(1);
  const [furthestScreen, setFurthestScreen] = useState(1);

  const [pulseIndex, setPulseIndex] = useState<number | null>(null);
  const timersRef = useRef<number[]>([]);

  // Screen 1: choose stage before Pengumpulan Data
  const [m1Choice, setM1Choice] = useState<Mission1OptionId | null>(null);
  const [m1Result, setM1Result] = useState<Mission1Result | null>(null);
  const [m1RunKey, setM1RunKey] = useState(0);

  // Screen 2: order Pemeriksaan Data vs Penyebarluasan Data
  const [m2Slots, setM2Slots] = useState<[Mission2StageId | null, Mission2StageId | null]>([
    null,
    null,
  ]);
  const [m2Result, setM2Result] = useState<Mission2Result | null>(null);
  const [m2RunKey, setM2RunKey] = useState(0);

  // Screen 3: assemble all 4 SDI stages from scratch
  const [m3Slots, setM3Slots] = useState<(PipelineStageId | null)[]>([null, null, null, null]);
  const [m3Result, setM3Result] = useState<PipelineSimulation | null>(null);
  const [m3RunKey, setM3RunKey] = useState(0);

  // Screen 4: diagnose 2 office cases
  const [m4Index, setM4Index] = useState(0);
  const [m4Solved, setM4Solved] = useState(false);
  const [m4WrongId, setM4WrongId] = useState<PipelineStageId | null>(null);
  const [m4WrongNonce, setM4WrongNonce] = useState(0);
  const [m4Feedback, setM4Feedback] = useState<string | null>(null);

  // Screen 5: 4 SDI stages -> 8 GSBPM phases & completion
  const [selectedPhase, setSelectedPhase] = useState<GsbpmPhaseChip | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isSaving, startSaving] = useTransition();

  function clearPulseTimers() {
    for (const id of timersRef.current) window.clearTimeout(id);
    timersRef.current = [];
    setPulseIndex(null);
  }

  useEffect(() => clearPulseTimers, []);

  function runWithPulse(slotCount: number, onDone: () => void) {
    clearPulseTimers();
    const stepMs = 110;
    for (let i = 0; i < slotCount; i++) {
      const t = window.setTimeout(() => setPulseIndex(i), i * stepMs);
      timersRef.current.push(t);
    }
    const end = window.setTimeout(() => {
      setPulseIndex(null);
      onDone();
    }, slotCount * stepMs + 40);
    timersRef.current.push(end);
  }

  function goToScreen(next: number) {
    clearPulseTimers();
    setScreen(next);
    setFurthestScreen((prev) => Math.max(prev, next));
  }

  // ---------- Screen 1 handlers ----------
  function handlePickM1(id: string) {
    const choice = id as Mission1OptionId;
    setM1Choice(choice);
    setM1Result(null);
  }

  function handleRunM1() {
    if (!m1Choice) return;
    runWithPulse(2, () => {
      setM1Result(evaluateMission1(m1Choice));
      setM1RunKey((k) => k + 1);
    });
  }

  const m1SlotsView: MachineSlotView[] = [
    {
      index: 0,
      label: m1Choice ? (M1_LABELS.get(m1Choice) ?? null) : null,
      status:
        pulseIndex === 0
          ? "running"
          : m1Result
            ? m1Result.passed
              ? "success"
              : "error"
            : m1Choice
              ? "filled"
              : "empty",
    },
    {
      index: 1,
      label: "Pengumpulan Data",
      locked: true,
      status: pulseIndex === 1 ? "running" : m1Result?.passed ? "success" : "filled",
    },
  ];

  // ---------- Screen 2 handlers ----------
  function handlePickM2(id: string, explicitSlot?: number) {
    const stageId = id as Mission2StageId;
    setM2Result(null);
    setM2Slots((prev) => {
      const next: [Mission2StageId | null, Mission2StageId | null] = [...prev];
      const existing = next.indexOf(stageId);
      if (existing !== -1) next[existing] = null;
      const target =
        explicitSlot !== undefined && explicitSlot >= 2
          ? explicitSlot - 2
          : next.indexOf(null);
      if (target === 0 || target === 1) {
        next[target] = stageId;
      }
      return next;
    });
  }

  function handleRemoveM2(slotIndex: number) {
    const localIdx = slotIndex - 2;
    if (localIdx !== 0 && localIdx !== 1) return;
    setM2Result(null);
    setM2Slots((prev) => {
      const next: [Mission2StageId | null, Mission2StageId | null] = [...prev];
      next[localIdx] = null;
      return next;
    });
  }

  function handleRunM2() {
    if (!m2Slots[0] || !m2Slots[1]) return;
    const pair: [Mission2StageId, Mission2StageId] = [m2Slots[0], m2Slots[1]];
    runWithPulse(4, () => {
      setM2Result(evaluateMission2(pair));
      setM2RunKey((k) => k + 1);
    });
  }

  const m2SlotsView: MachineSlotView[] = [
    {
      index: 0,
      label: "Perencanaan Data",
      locked: true,
      status: pulseIndex === 0 ? "running" : "success",
    },
    {
      index: 1,
      label: "Pengumpulan Data",
      locked: true,
      status: pulseIndex === 1 ? "running" : "success",
    },
    ...[0, 1].map((localIdx): MachineSlotView => {
      const globalIdx = localIdx + 2;
      const id = m2Slots[localIdx];
      const isFailed = m2Result && !m2Result.passed && m2Result.failedSlotIndex === globalIdx;
      return {
        index: globalIdx,
        label: id ? (STAGE_MAP.get(id)?.label ?? null) : null,
        status:
          pulseIndex === globalIdx
            ? "running"
            : isFailed
              ? "error"
              : m2Result?.passed
                ? "success"
                : id
                  ? "filled"
                  : "empty",
      };
    }),
  ];

  const m2Toolbox = (["penyebarluasan", "pemeriksaan"] as const)
    .filter((id) => !m2Slots.includes(id))
    .map((id) => {
      const stage = STAGE_MAP.get(id)!;
      return { id, label: stage.label, hint: stage.actionHint };
    });

  // ---------- Screen 3 handlers ----------
  function handlePickM3(id: string, explicitSlot?: number) {
    const stageId = id as PipelineStageId;
    setM3Result(null);
    setM3Slots((prev) => {
      const next = [...prev];
      const existing = next.indexOf(stageId);
      if (existing !== -1) next[existing] = null;
      const target = explicitSlot !== undefined ? explicitSlot : next.indexOf(null);
      if (target >= 0 && target < 4) {
        next[target] = stageId;
      }
      return next;
    });
  }

  function handleRemoveM3(slotIndex: number) {
    setM3Result(null);
    setM3Slots((prev) => {
      const next = [...prev];
      next[slotIndex] = null;
      return next;
    });
  }

  function handleRunM3() {
    if (m3Slots.some((s) => s === null)) return;
    const sequence = m3Slots as PipelineStageId[];
    runWithPulse(4, () => {
      setM3Result(simulateFullPipeline(sequence));
      setM3RunKey((k) => k + 1);
    });
  }

  const m3SlotsView: MachineSlotView[] = m3Slots.map((id, idx) => {
    const isFailed = m3Result && !m3Result.passed && m3Result.failedStageId === id;
    return {
      index: idx,
      label: id ? (STAGE_MAP.get(id)?.label ?? null) : null,
      status:
        pulseIndex === idx
          ? "running"
          : isFailed
            ? "error"
            : m3Result?.passed
              ? "success"
              : id
                ? "filled"
                : "empty",
    };
  });

  const m3Toolbox = SHUFFLED_STAGE_IDS.filter((id) => !m3Slots.includes(id)).map((id) => {
    const stage = STAGE_MAP.get(id)!;
    return { id, label: stage.label, hint: stage.actionHint };
  });

  // ---------- Screen 4 handlers ----------
  const currentSymptom = SCREEN_4_SYMPTOMS[m4Index];

  function handleDiagnosisTap(stageId: PipelineStageId) {
    if (m4Solved) return;
    const result = evaluateDiagnosisTap(m4Index, stageId);
    setM4Feedback(result.feedback);
    if (result.correct) {
      setM4Solved(true);
      setM4WrongId(null);
    } else {
      setM4WrongId(stageId);
      setM4WrongNonce((n) => n + 1);
    }
  }

  function handleNextDiagnosis() {
    if (m4Index < SCREEN_4_SYMPTOMS.length - 1) {
      setM4Index((i) => i + 1);
      setM4Solved(false);
      setM4WrongId(null);
      setM4Feedback(null);
    } else {
      goToScreen(5);
    }
  }

  // ---------- Screen 5 completion ----------
  function handleCompleteLesson() {
    setSaveError(null);
    startSaving(async () => {
      try {
        await completeKelas0Langkah1();
        router.push("/");
      } catch {
        setSaveError("Gagal menyimpan progres. Coba klik tombol selesai sekali lagi.");
      }
    });
  }

  const isRunning = pulseIndex !== null;

  return (
    <MotionConfig reducedMotion="user">
      <div className="screen lesson-screen">
        <header className="lesson-topbar">
          <div className="lesson-topbar-inner">
            <Link href="/" className="lesson-back-btn">
              <BackArrowIcon />
              <span>Beranda</span>
            </Link>

            <nav className="lesson-progress" aria-label="Progres layar Langkah 1">
              {Array.from({ length: TOTAL_SCREENS }, (_, i) => {
                const n = i + 1;
                const isDone = n < screen;
                const isCurrent = n === screen;
                const canJump = n <= furthestScreen && n !== screen;
                return (
                  <button
                    key={n}
                    type="button"
                    className={`lesson-seg${isDone ? " is-done" : ""}${isCurrent ? " is-current" : ""}`}
                    disabled={!canJump}
                    aria-label={`Layar ${n} dari ${TOTAL_SCREENS}`}
                    aria-current={isCurrent ? "step" : undefined}
                    onClick={() => canJump && goToScreen(n)}
                  />
                );
              })}
            </nav>

            <span className="lesson-counter" aria-live="polite">
              {screen} / {TOTAL_SCREENS}
            </span>
          </div>
        </header>

        <main className="lesson-main">
          <section className="lesson-stage" aria-label="Langkah 1: Kenapa Data Tidak Bisa Langsung Jadi?">
            <AnimatePresence mode="wait">
              {screen === 1 ? (
                <motion.div
                  key="screen-1"
                  className="lesson-slide"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="lesson-prompt">
                    Pimpinan meminta jumlah <strong>Posyandu aktif</strong> di 3 kecamatan, tetapi
                    tiap kecamatan menghitung dengan definisi berbeda. Pilih tahap sebelum{" "}
                    <strong>Pengumpulan Data</strong>, lalu klik <strong>Coba Proses</strong>.
                  </p>

                  <div className="lesson-canvas">
                    <DataPacketTray
                      heading="Rekap Sementara Posyandu Aktif"
                      taskContext={TASK_CONTEXT}
                      packets={m1Result ? m1Result.packets : MISMATCHED_PACKETS}
                      outputTone={
                        m1Result ? (m1Result.passed ? "success" : "error") : "warn"
                      }
                      totalValue={m1Result ? m1Result.totalLabel : "?"}
                      totalCaption={
                        m1Result?.passed ? "Definisi seragam" : "Definisi berbeda"
                      }
                      runKey={m1RunKey}
                    />

                    <div className="machine-deck">
                      <PipelineMachineSlots
                        slots={m1SlotsView}
                        onRemoveSlot={
                          m1Result?.passed
                            ? undefined
                            : () => {
                                setM1Choice(null);
                                setM1Result(null);
                              }
                        }
                        onDropOnSlot={(idx, id) => {
                          if (idx === 0) handlePickM1(id);
                        }}
                      />

                      {!m1Result?.passed ? (
                        <PipelineToolbox
                          items={MISSION_1_OPTIONS.map((o) => ({
                            ...o,
                            selected: m1Choice === o.id,
                          }))}
                          disabled={isRunning}
                          onPick={handlePickM1}
                        />
                      ) : null}

                      {!m1Result?.passed ? (
                        <PipelineRunBar
                          canRun={m1Choice !== null}
                          isRunning={isRunning}
                          runLabel="Coba Proses"
                          onRun={handleRunM1}
                        />
                      ) : null}
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {m1Result ? (
                      <PanduFeedback
                        key={`m1-${m1RunKey}`}
                        mood={m1Result.passed ? "pointing" : "thinking"}
                        tone={m1Result.passed ? "success" : "insight"}
                        message={m1Result.feedback}
                        actionLabel={m1Result.passed ? "Lanjut" : undefined}
                        onAction={m1Result.passed ? () => goToScreen(2) : undefined}
                      />
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              ) : null}

              {screen === 2 ? (
                <motion.div
                  key="screen-2"
                  className="lesson-slide"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="lesson-prompt">
                    Definisi Posyandu aktif kini sudah seragam, tetapi data mentah dari kecamatan
                    masih membawa duplikat dan salah ketik. Susun urutan 2 tahap berikutnya, lalu
                    klik <strong>Coba Proses</strong>.
                  </p>

                  <div className="lesson-canvas">
                    <DataPacketTray
                      heading="Laporan Posyandu Aktif ke Pimpinan"
                      taskContext={TASK_CONTEXT}
                      packets={m2Result ? m2Result.packets : DIRTY_PACKETS}
                      outputTone={
                        m2Result ? (m2Result.passed ? "success" : "error") : "warn"
                      }
                      totalValue={m2Result ? m2Result.totalLabel : "Mentah"}
                      totalCaption={
                        m2Result
                          ? m2Result.passed
                            ? "Laporan valid (35)"
                            : "Terkirim dengan kesalahan"
                          : "Belum diperiksa"
                      }
                      callouts={m2Result?.callouts ?? []}
                      runKey={m2RunKey}
                    />

                    <div className="machine-deck">
                      <PipelineMachineSlots
                        slots={m2SlotsView}
                        onRemoveSlot={m2Result?.passed ? undefined : handleRemoveM2}
                        onDropOnSlot={(idx, id) => handlePickM2(id, idx)}
                      />

                      {!m2Result?.passed && m2Toolbox.length > 0 ? (
                        <PipelineToolbox
                          items={m2Toolbox}
                          disabled={isRunning}
                          onPick={(id) => handlePickM2(id)}
                        />
                      ) : null}

                      {!m2Result?.passed ? (
                        <PipelineRunBar
                          canRun={Boolean(m2Slots[0] && m2Slots[1])}
                          isRunning={isRunning}
                          runLabel="Coba Proses"
                          showReset={Boolean(m2Slots[0] || m2Slots[1])}
                          onRun={handleRunM2}
                          onReset={() => {
                            setM2Slots([null, null]);
                            setM2Result(null);
                          }}
                        />
                      ) : null}
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {m2Result ? (
                      <PanduFeedback
                        key={`m2-${m2RunKey}`}
                        mood={m2Result.passed ? "pointing" : "stop"}
                        tone={m2Result.passed ? "success" : "alert"}
                        message={m2Result.feedback}
                        actionLabel={m2Result.passed ? "Lanjut" : undefined}
                        onAction={m2Result.passed ? () => goToScreen(3) : undefined}
                      />
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              ) : null}

              {screen === 3 ? (
                <motion.div
                  key="screen-3"
                  className="lesson-slide"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="lesson-prompt">
                    Sekarang susun sendiri keempat tahap penyelenggaraan data dari awal hingga
                    laporan siap dikirim, lalu klik <strong>Uji Alur Kerja</strong>.
                  </p>

                  <div className="lesson-canvas">
                    {m3Result ? (
                      <DataPacketTray
                        heading="Hasil Laporan Posyandu Aktif"
                        taskContext={TASK_CONTEXT}
                        packets={m3Result.packets}
                        outputTone={m3Result.passed ? "success" : "error"}
                        totalValue={m3Result.totalLabel}
                        totalCaption={
                          m3Result.passed
                            ? "Laporan valid & siap pakai"
                            : m3Result.outputKind === "empty-report"
                              ? "Laporan kosong"
                              : m3Result.outputKind === "mismatched"
                                ? "Definisi berbeda"
                                : "Kesalahan lolos ke laporan"
                        }
                        callouts={m3Result.callouts}
                        runKey={m3RunKey}
                      />
                    ) : (
                      <div className="machine-target-banner">
                        <span className="target-label">Target Laporan</span>
                        <strong>
                          35 Posyandu aktif (definisi seragam, tanpa duplikat dan salah ketik)
                        </strong>
                      </div>
                    )}

                    <div className="machine-deck">
                      <PipelineMachineSlots
                        slots={m3SlotsView}
                        onRemoveSlot={m3Result?.passed ? undefined : handleRemoveM3}
                        onDropOnSlot={(idx, id) => handlePickM3(id, idx)}
                      />

                      {!m3Result?.passed && m3Toolbox.length > 0 ? (
                        <PipelineToolbox
                          items={m3Toolbox}
                          disabled={isRunning}
                          onPick={(id) => handlePickM3(id)}
                        />
                      ) : null}

                      {!m3Result?.passed ? (
                        <PipelineRunBar
                          canRun={m3Slots.every((s) => s !== null)}
                          isRunning={isRunning}
                          runLabel="Uji Alur Kerja"
                          showReset={m3Slots.some((s) => s !== null)}
                          onRun={handleRunM3}
                          onReset={() => {
                            setM3Slots([null, null, null, null]);
                            setM3Result(null);
                          }}
                        />
                      ) : null}
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {m3Result ? (
                      <PanduFeedback
                        key={`m3-${m3RunKey}`}
                        mood={m3Result.passed ? "pointing" : "stop"}
                        tone={m3Result.passed ? "success" : "alert"}
                        message={m3Result.feedback}
                        actionLabel={m3Result.passed ? "Lanjut" : undefined}
                        onAction={m3Result.passed ? () => goToScreen(4) : undefined}
                      />
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              ) : null}

              {screen === 4 ? (
                <motion.div
                  key="screen-4"
                  className="lesson-slide"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="lesson-prompt">
                    Masalah berikut terjadi saat OPD menyiapkan data laporan. Pilih tahap kerja data
                    yang terlewat untuk menyelesaikannya.
                  </p>

                  <div className="lesson-canvas">
                    <motion.div
                      key={currentSymptom.id}
                      className={`symptom-card${m4Solved ? " is-healed" : ""}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="symptom-head">
                        <span className="symptom-kicker">
                          Kasus {m4Index + 1} dari {SCREEN_4_SYMPTOMS.length}
                        </span>
                        <span className={`symptom-status${m4Solved ? " is-healed" : ""}`}>
                          {m4Solved ? currentSymptom.healedTag : currentSymptom.brokenTag}
                        </span>
                      </div>
                      <p className="symptom-quote">&ldquo;{currentSymptom.symptom}&rdquo;</p>
                    </motion.div>

                    <PipelineTargetTrack
                      stages={PIPELINE_STAGES}
                      correctId={m4Solved ? currentSymptom.expectedStage : null}
                      wrongId={m4WrongId}
                      wrongNonce={m4WrongNonce}
                      disabled={m4Solved}
                      onSelect={handleDiagnosisTap}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    {m4Feedback ? (
                      <PanduFeedback
                        key={m4Solved ? `ok-${m4Index}` : `hint-${m4Index}-${m4WrongNonce}`}
                        mood={m4Solved ? "pointing" : "thinking"}
                        tone={m4Solved ? "success" : "insight"}
                        message={m4Feedback}
                        actionLabel={
                          m4Solved
                            ? m4Index < SCREEN_4_SYMPTOMS.length - 1
                              ? "Kasus Berikutnya"
                              : "Lihat Peta Lengkap"
                            : undefined
                        }
                        onAction={m4Solved ? handleNextDiagnosis : undefined}
                      />
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              ) : null}

              {screen === 5 ? (
                <motion.div
                  key="screen-5"
                  className="lesson-slide"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="lesson-prompt">
                    Keempat tahap penyelenggaraan Satu Data Indonesia (SDI) tadi dirinci secara
                    internasional menjadi <strong>8 fase baku bernama GSBPM</strong>. Di Langkah
                    berikutnya, kita kenali siapa saja aktornya dan bagaimana peta ini dipakai di OPD.
                  </p>

                  <div className="lesson-canvas">
                    <div className="gsbpm-grid" aria-label="Pemetaan 4 tahap SDI ke 8 fase GSBPM">
                      {GSBPM_EXPANSION.map((group, gIdx) => (
                        <motion.div
                          key={group.stageId}
                          className="gsbpm-group"
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22, delay: gIdx * 0.06 }}
                        >
                          <div className="gsbpm-stage-head">
                            <span className="gsbpm-stage-num">{gIdx + 1}</span>
                            <span className="gsbpm-stage-name">{group.stageLabel}</span>
                          </div>
                          <div className="gsbpm-phases">
                            {group.phases.map((phase) => {
                              const isSelected = selectedPhase?.number === phase.number;
                              return (
                                <button
                                  key={phase.number}
                                  type="button"
                                  className={`gsbpm-chip${isSelected ? " is-selected" : ""}`}
                                  aria-pressed={isSelected}
                                  onClick={() =>
                                    setSelectedPhase((prev) =>
                                      prev?.number === phase.number ? null : phase,
                                    )
                                  }
                                >
                                  <span className="gsbpm-chip-num">{phase.number}</span>
                                  <span className="gsbpm-chip-name">{phase.name}</span>
                                </button>
                              );
                            })}
                          </div>
                        </motion.div>
                      ))}
                    </div>

                    <div className="gsbpm-preview" aria-live="polite">
                      {selectedPhase ? (
                        <>
                          <strong>
                            Fase {selectedPhase.number} ({selectedPhase.name}):
                          </strong>{" "}
                          {selectedPhase.preview}
                        </>
                      ) : (
                        <span>Ketuk salah satu fase di atas untuk melihat ringkasan singkatnya.</span>
                      )}
                    </div>

                    <div className="takeaway-card">
                      <div className="takeaway-head">
                        <span className="takeaway-badge">Tersimpan ke Pustaka</span>
                        <h2 className="takeaway-title">{TAKEAWAY_CARD.title}</h2>
                      </div>
                      <p className="takeaway-rule">&ldquo;{TAKEAWAY_CARD.rule}&rdquo;</p>
                    </div>
                  </div>

                  <PanduFeedback
                    mood="pointing"
                    tone={saveError ? "alert" : "success"}
                    message={
                      saveError ??
                      "Langkah 1 tuntas! Kartu ringkasan peta SDI ke GSBPM ini siap kamu buka lagi kapan saja di Pustaka."
                    }
                    actionLabel={isSaving ? "Menyimpan..." : "Selesai Langkah 1"}
                    actionDisabled={isSaving}
                    onAction={handleCompleteLesson}
                  />
                </motion.div>
              ) : null}
            </AnimatePresence>
          </section>
        </main>
      </div>
    </MotionConfig>
  );
}
