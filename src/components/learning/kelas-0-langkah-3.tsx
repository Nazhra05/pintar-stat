"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { completeKelas0Langkah3 } from "@/app/belajar/kelas-0/langkah-3/actions";
import {
  KomprominCircuitBoard,
  PlanAuditCard,
  RapidTriageDesk,
  ResourcePathLab,
  ResultPreviewLab,
  TrackComparisonBoard,
} from "@/components/learning/dual-track-board";
import { LessonTopbar } from "@/components/learning/lesson-topbar";
import { PanduFeedback } from "@/components/learning/pandu-feedback";
import {
  evaluateKomprominCircuit,
  evaluatePlanAuditTap,
  evaluateScreen1Path,
  evaluateScreen2Path,
  evaluateTriageChoice,
  INITIAL_CIRCUIT_STATE,
  TAKEAWAY_CARD,
  TRIAGE_CASES,
  type CircuitActivityId,
  type CircuitEvaluation,
  type CircuitState,
  type PlanAuditResult,
  type PlanRowId,
  type Screen1PathId,
  type Screen1Result,
  type Screen2PathId,
  type Screen2Result,
  type TrackId,
  type TriageEvaluation,
} from "@/domain/learning/langkah-3";
import "./lesson.css";
import "./langkah-3.css";

const TOTAL_SCREENS = 6;

export function Kelas0Langkah3() {
  const router = useRouter();
  const [screen, setScreen] = useState(1);
  const [furthestScreen, setFurthestScreen] = useState(1);

  // Screen 1: Puskesmas routine report vs door-to-door
  const [s1Choice, setS1Choice] = useState<Screen1PathId | null>(null);
  const [s1Result, setS1Result] = useState<Screen1Result | null>(null);
  const [s1Nonce, setS1Nonce] = useState(0);

  // Screen 2: Hotel records vs visitor sample
  const [s2Choice, setS2Choice] = useState<Screen2PathId | null>(null);
  const [s2Result, setS2Result] = useState<Screen2Result | null>(null);
  const [s2Nonce, setS2Nonce] = useState(0);

  // Screen 3: Kompromin 6-switch circuit pruner
  const [circuitState, setCircuitState] = useState<CircuitState>({ ...INITIAL_CIRCUIT_STATE });
  const [s3Eval, setS3Eval] = useState<CircuitEvaluation | null>(null);
  const [s3Nonce, setS3Nonce] = useState(0);

  // Screen 4: Plan audit (spot the mismatch)
  const [s4CheckedRows, setS4CheckedRows] = useState<PlanRowId[]>([]);
  const [s4LastTap, setS4LastTap] = useState<PlanRowId | null>(null);
  const [s4Result, setS4Result] = useState<PlanAuditResult | null>(null);
  const [s4Fixed, setS4Fixed] = useState(false);

  // Screen 5: Single-card rapid triage (3 OPD cases)
  const [s5Index, setS5Index] = useState(0);
  const [s5Solved, setS5Solved] = useState(false);
  const [s5Eval, setS5Eval] = useState<TriageEvaluation | null>(null);
  const [s5WrongNonce, setS5WrongNonce] = useState(0);

  // Screen 6: Comparison toggle & save completion
  const [compareTrack, setCompareTrack] = useState<TrackId>("kompromin");
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isSaving, startSaving] = useTransition();

  function goToScreen(next: number) {
    setScreen(next);
    setFurthestScreen((prev) => Math.max(prev, next));
  }

  // ---------- Screen 1 handlers ----------
  function handleSelectS1(id: Screen1PathId) {
    setS1Choice(id);
    setS1Result(null);
  }

  function handleRunS1() {
    if (!s1Choice) return;
    setS1Result(evaluateScreen1Path(s1Choice));
    setS1Nonce((n) => n + 1);
  }

  // ---------- Screen 2 handlers ----------
  function handleSelectS2(id: Screen2PathId) {
    setS2Choice(id);
    setS2Result(null);
  }

  function handleRunS2() {
    if (!s2Choice) return;
    setS2Result(evaluateScreen2Path(s2Choice));
    setS2Nonce((n) => n + 1);
  }

  // ---------- Screen 3 handlers ----------
  function handleToggleSwitch(id: CircuitActivityId) {
    setCircuitState((prev) => ({ ...prev, [id]: !prev[id] }));
    setS3Eval(null);
  }

  function handleTestCircuit() {
    setS3Eval(evaluateKomprominCircuit(circuitState));
    setS3Nonce((n) => n + 1);
  }

  function handleResetCircuit() {
    setCircuitState({ ...INITIAL_CIRCUIT_STATE });
    setS3Eval(null);
  }

  // ---------- Screen 4 handlers ----------
  function handleTapPlanRow(rowId: PlanRowId) {
    if (s4Fixed) return;
    const evaluation = evaluatePlanAuditTap(rowId);
    setS4LastTap(rowId);
    setS4Result(evaluation);
    if (evaluation.passed) {
      setS4Fixed(true);
    } else if (!s4CheckedRows.includes(rowId)) {
      setS4CheckedRows((prev) => [...prev, rowId]);
    }
  }

  // ---------- Screen 5 handlers ----------
  function handleRouteTriage(track: TrackId) {
    if (s5Solved) return;
    const evaluation = evaluateTriageChoice(s5Index, track);
    setS5Eval(evaluation);
    if (evaluation.passed) {
      setS5Solved(true);
    } else {
      setS5WrongNonce((n) => n + 1);
    }
  }

  function handleNextTriage() {
    if (s5Index < TRIAGE_CASES.length - 1) {
      setS5Index((i) => i + 1);
      setS5Solved(false);
      setS5Eval(null);
      setS5WrongNonce(0);
    } else {
      goToScreen(6);
    }
  }

  // ---------- Screen 6 handler ----------
  function handleCompleteLesson(destination: string) {
    setSaveError(null);
    startSaving(async () => {
      try {
        await completeKelas0Langkah3();
        router.push(destination);
      } catch {
        setSaveError("Gagal menyimpan progres. Coba klik tombol sekali lagi.");
      }
    });
  }

  const currentTriageCase = TRIAGE_CASES[s5Index];

  return (
    <MotionConfig reducedMotion="user">
      <div className="screen lesson-screen">
        <LessonTopbar
          stepNumber={3}
          screen={screen}
          totalScreens={TOTAL_SCREENS}
          furthestScreen={furthestScreen}
          onGoToScreen={goToScreen}
        />

        <main className="lesson-main">
          <section
            className="lesson-stage"
            aria-label="Langkah 3: Dua Jalur Kompromin vs Survei"
          >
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
                    Pilih cara mengumpulkan data imunisasi balita di bawah ini, lalu klik{" "}
                    <strong>Coba Jalur</strong>.
                  </p>

                  <div className="lesson-canvas">
                    <ResourcePathLab
                      selected={s1Choice}
                      result={s1Result}
                      runNonce={s1Nonce}
                      onSelect={handleSelectS1}
                      onRun={handleRunS1}
                    />
                  </div>

                  <AnimatePresence>
                    {s1Result ? (
                      <PanduFeedback
                        key={`s1-${s1Nonce}`}
                        mood={s1Result.mood}
                        tone={s1Result.tone}
                        message={s1Result.feedback}
                        actionLabel={s1Result.passed ? "Lanjut" : undefined}
                        onAction={s1Result.passed ? () => goToScreen(2) : undefined}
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
                    Pilih cara mengetahui alasan wisatawan batal menginap, lalu klik{" "}
                    <strong>Coba Jalur</strong>.
                  </p>

                  <div className="lesson-canvas">
                    <ResultPreviewLab
                      selected={s2Choice}
                      result={s2Result}
                      runNonce={s2Nonce}
                      onSelect={handleSelectS2}
                      onRun={handleRunS2}
                    />
                  </div>

                  <AnimatePresence>
                    {s2Result ? (
                      <PanduFeedback
                        key={`s2-${s2Nonce}`}
                        mood={s2Result.mood}
                        tone={s2Result.tone}
                        message={s2Result.feedback}
                        actionLabel={s2Result.passed ? "Lanjut" : undefined}
                        onAction={s2Result.passed ? () => goToScreen(3) : undefined}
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
                    Matikan aktivitas yang tidak diperlukan pada jalur <strong>Kompromin</strong>,
                    lalu klik <strong>Uji Jalur</strong>.
                  </p>

                  <div className="lesson-canvas">
                    <KomprominCircuitBoard
                      circuitState={circuitState}
                      evaluation={s3Eval}
                      runNonce={s3Nonce}
                      onToggle={handleToggleSwitch}
                      onTest={handleTestCircuit}
                      onReset={handleResetCircuit}
                    />
                  </div>

                  <AnimatePresence>
                    {s3Eval ? (
                      <PanduFeedback
                        key={`s3-${s3Nonce}`}
                        mood={s3Eval.mood}
                        tone={s3Eval.tone}
                        message={s3Eval.feedback}
                        actionLabel={s3Eval.passed ? "Lanjut" : undefined}
                        onAction={s3Eval.passed ? () => goToScreen(4) : undefined}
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
                    Satu bagian rencana ini tidak cocok dengan jalur <strong>Kompromin</strong>.
                    Ketuk bagian itu.
                  </p>

                  <div className="lesson-canvas">
                    <PlanAuditCard
                      fixed={s4Fixed}
                      checkedRows={s4CheckedRows}
                      lastTapped={s4LastTap}
                      onTapRow={handleTapPlanRow}
                    />
                  </div>

                  <AnimatePresence>
                    {s4Result ? (
                      <PanduFeedback
                        key={`s4-${s4LastTap}-${s4Fixed ? "fixed" : "check"}`}
                        mood={s4Result.mood}
                        tone={s4Result.tone}
                        message={s4Result.feedback}
                        actionLabel={s4Fixed ? "Lanjut" : undefined}
                        onAction={s4Fixed ? () => goToScreen(5) : undefined}
                      />
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              ) : null}

              {screen === 5 && currentTriageCase ? (
                <motion.div
                  key="screen-5"
                  className="lesson-slide"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="lesson-prompt">
                    Arahkan setiap kasus OPD berikut ke jalur <strong>Kompromin</strong> atau{" "}
                    <strong>Survei</strong>.
                  </p>

                  <div className="lesson-canvas">
                    <RapidTriageDesk
                      caseIndex={s5Index}
                      totalCases={TRIAGE_CASES.length}
                      currentCase={currentTriageCase}
                      solved={s5Solved}
                      evaluation={s5Eval}
                      wrongNonce={s5WrongNonce}
                      onRoute={handleRouteTriage}
                    />
                  </div>

                  <AnimatePresence>
                    {s5Eval ? (
                      <PanduFeedback
                        key={`s5-${s5Index}-${s5Solved ? "ok" : s5WrongNonce}`}
                        mood={s5Eval.mood}
                        tone={s5Eval.tone}
                        message={s5Eval.feedback}
                        actionLabel={
                          s5Solved
                            ? s5Index < TRIAGE_CASES.length - 1
                              ? "Kasus Berikutnya"
                              : "Lihat Ringkasan"
                            : undefined
                        }
                        onAction={s5Solved ? handleNextTriage : undefined}
                      />
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              ) : null}

              {screen === 6 ? (
                <motion.div
                  key="screen-6"
                  className="lesson-slide"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="lesson-prompt">
                    Bandingkan jalur <strong>Kompromin</strong> dan <strong>Survei</strong> berikut
                    sebelum menyimpan ringkasan ke Pustaka.
                  </p>

                  <div className="lesson-canvas">
                    <TrackComparisonBoard
                      activeTrack={compareTrack}
                      onSelectTrack={setCompareTrack}
                    />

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
                      "Langkah 3 tuntas! Lanjut ke Langkah 4 untuk menelusuri paruh awal peta GSBPM (Fase 1 sampai 4)."
                    }
                    actionLabel={isSaving ? "Menyimpan..." : "Lanjut Langkah 4"}
                    actionDisabled={isSaving}
                    onAction={() => handleCompleteLesson("/belajar/kelas-0/langkah-4")}
                    secondaryActionLabel="Ke Beranda"
                    onSecondaryAction={() => handleCompleteLesson("/")}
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
