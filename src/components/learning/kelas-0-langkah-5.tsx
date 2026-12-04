"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { completeKelas0Langkah5 } from "@/app/belajar/kelas-0/langkah-5/actions";
import {
  CycleEngineLab,
  DownstreamDetectiveLab,
  PrivacyDisclosureLab,
  ReleaseTesterLab,
  SummaryCycleMap,
  TableChartCleanerLab,
} from "@/components/learning/downstream-cycle-lab";
import { LessonTopbar } from "@/components/learning/lesson-topbar";
import { PanduFeedback } from "@/components/learning/pandu-feedback";
import {
  evaluateCycleAction,
  evaluateDownstreamCase,
  evaluatePrivacyAction,
  evaluateReleaseChoice,
  evaluateTableRowTap,
  SCREEN_1_CONTEXT,
  SCREEN_2_CONTEXT,
  SCREEN_3_CONTEXT,
  SCREEN_4_CONTEXT,
  SCREEN_5_CASES,
  TAKEAWAY_CARD_5,
  type CycleDecisionId,
  type CycleEngineState,
  type CycleRunResult,
  type DownstreamPhaseId,
  type PosyanduRowId,
  type PrivacyActionId,
  type PrivacyEvaluationResult,
  type ReleaseChoiceResult,
  type ReleaseFileId,
  type ReleaseTestId,
  type SummaryLoopPhaseId,
  type TableDefectId,
} from "@/domain/learning/langkah-5";
import "./lesson.css";
import "./langkah-5.css";

const TOTAL_SCREENS = 6;

export function Kelas0Langkah5() {
  const router = useRouter();
  const [screen, setScreen] = useState(1);
  const [furthestScreen, setFurthestScreen] = useState(1);

  // Screen 1: Live table & SVG bar chart cleaner (Fase 5)
  const [s1FixedIds, setS1FixedIds] = useState<readonly TableDefectId[]>([]);
  const [s1StatusLabel, setS1StatusLabel] = useState("Perlu Dibersihkan (0/2)");
  const [s1Feedback, setS1Feedback] = useState<string | null>(null);
  const [s1LastWasDefect, setS1LastWasDefect] = useState(false);
  const [s1LastCleanRow, setS1LastCleanRow] = useState<PosyanduRowId | null>(
    null,
  );
  const [s1CleanNonce, setS1CleanNonce] = useState(0);
  const [s1FeedbackNonce, setS1FeedbackNonce] = useState(0);

  // Screen 2: Cross-tab privacy disclosure lab (Fase 6)
  const [s2Result, setS2Result] = useState<PrivacyEvaluationResult | null>(
    null,
  );
  const [s2ActionNonce, setS2ActionNonce] = useState(0);

  // Screen 3: Release file tester (Fase 7)
  const [s3Tests, setS3Tests] = useState<readonly ReleaseTestId[]>([]);
  const [s3Choice, setS3Choice] = useState<ReleaseChoiceResult | null>(null);
  const [s3ChoiceNonce, setS3ChoiceNonce] = useState(0);

  // Screen 4: SVG/Motion annual cycle engine (Fase 8)
  const [s4Decision, setS4Decision] = useState<CycleDecisionId | null>(null);
  const [s4CycleState, setS4CycleState] = useState<CycleEngineState>(0);
  const [s4Result, setS4Result] = useState<CycleRunResult | null>(null);
  const [s4RunNonce, setS4RunNonce] = useState(0);

  // Screen 5: Downstream detective (2 rapid cases)
  const [s5Index, setS5Index] = useState(0);
  const [s5Solved, setS5Solved] = useState(false);
  const [s5WrongPhaseId, setS5WrongPhaseId] =
    useState<DownstreamPhaseId | null>(null);
  const [s5WrongNonce, setS5WrongNonce] = useState(0);
  const [s5Feedback, setS5Feedback] = useState<string | null>(null);

  // Screen 6: Interactive 5 -> 6 -> 7 -> 8 -> 1 loop & completion
  const [s6Selected, setS6Selected] = useState<SummaryLoopPhaseId | null>("fase-5");
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isSaving, startSaving] = useTransition();

  function goToScreen(next: number) {
    setScreen(next);
    setFurthestScreen((prev) => Math.max(prev, next));
  }

  // ---------- Screen 1 handlers ----------
  const s1AllFixed = s1FixedIds.length === 2;

  function handleTableRowTap(rowId: PosyanduRowId) {
    const res = evaluateTableRowTap(s1FixedIds, rowId);
    setS1FixedIds(res.fixedDefectIds);
    setS1StatusLabel(res.statusLabel);
    setS1Feedback(res.feedback);
    setS1LastWasDefect(res.isDefect);
    setS1FeedbackNonce((n) => n + 1);

    if (!res.isDefect) {
      setS1LastCleanRow(rowId);
      setS1CleanNonce((n) => n + 1);
    } else {
      setS1LastCleanRow(null);
    }
  }

  // ---------- Screen 2 handlers ----------
  function handlePrivacyAction(actionId: PrivacyActionId) {
    if (s2Result?.correct) return;
    setS2Result(evaluatePrivacyAction(actionId));
    setS2ActionNonce((n) => n + 1);
  }

  // ---------- Screen 3 handlers ----------
  function handleRunReleaseTest(testId: ReleaseTestId) {
    setS3Tests((prev) => (prev.includes(testId) ? prev : [...prev, testId]));
  }

  function handleSelectReleaseFile(fileId: ReleaseFileId) {
    if (s3Choice?.correct) return;
    setS3Choice(evaluateReleaseChoice(fileId));
    setS3ChoiceNonce((n) => n + 1);
  }

  // ---------- Screen 4 handlers ----------
  function handleSelectDecision(decisionId: CycleDecisionId) {
    setS4Decision(decisionId);
    setS4CycleState(0);
    setS4Result(null);
  }

  function handleRunCycle() {
    if (!s4Decision) return;
    const res = evaluateCycleAction(s4Decision);
    setS4CycleState(res.cycleState);
    setS4Result(res);
    setS4RunNonce((n) => n + 1);
  }

  // ---------- Screen 5 handlers ----------
  const currentCase = SCREEN_5_CASES[s5Index];

  function handleDownstreamTap(phaseId: DownstreamPhaseId) {
    if (s5Solved) return;
    const res = evaluateDownstreamCase(s5Index, phaseId);
    setS5Feedback(res.feedback);
    if (res.correct) {
      setS5Solved(true);
      setS5WrongPhaseId(null);
    } else {
      setS5WrongPhaseId(phaseId);
      setS5WrongNonce((n) => n + 1);
    }
  }

  function handleNextCase() {
    if (s5Index < SCREEN_5_CASES.length - 1) {
      setS5Index((i) => i + 1);
      setS5Solved(false);
      setS5WrongPhaseId(null);
      setS5Feedback(null);
    } else {
      goToScreen(6);
    }
  }

  // ---------- Screen 6 completion ----------
  function handleCompleteLesson(destination: string) {
    setSaveError(null);
    startSaving(async () => {
      try {
        await completeKelas0Langkah5();
        router.push(destination);
      } catch {
        setSaveError(
          "Gagal menyimpan progres. Coba klik tombol sekali lagi.",
        );
      }
    });
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="screen lesson-screen">
        <LessonTopbar
          stepNumber={5}
          screen={screen}
          totalScreens={TOTAL_SCREENS}
          furthestScreen={furthestScreen}
          onGoToScreen={goToScreen}
        />

        <main className="lesson-main">
          <section
            className="lesson-stage"
            aria-label="Langkah 5: Paruh Akhir Peta dari Angka Mentah ke Siklus Baru"
          >
            <AnimatePresence mode="wait">
              {/* ==================== SCREEN 1: FASE 5 PROSES ==================== */}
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
                    Grafik ini terlihat tidak wajar. Ketuk 2 baris bermasalah di
                    tabel untuk membersihkannya.
                  </p>

                  <div className="lesson-canvas">
                    <div className="l5-context-strip">
                      <span className="l5-context-text">{SCREEN_1_CONTEXT}</span>
                    </div>

                    <TableChartCleanerLab
                      fixedDefectIds={s1FixedIds}
                      statusLabel={s1StatusLabel}
                      lastCleanRowId={s1LastCleanRow}
                      cleanNonce={s1CleanNonce}
                      onTapRow={handleTableRowTap}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    {s1Feedback ? (
                      <PanduFeedback
                        key={`s1-fb-${s1FeedbackNonce}`}
                        mood={
                          s1AllFixed
                            ? "pointing"
                            : s1LastWasDefect
                              ? "pointing"
                              : "thinking"
                        }
                        tone={s1AllFixed ? "success" : "insight"}
                        message={s1Feedback}
                        actionLabel={s1AllFixed ? "Lanjut" : undefined}
                        onAction={s1AllFixed ? () => goToScreen(2) : undefined}
                      />
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              ) : null}

              {/* ==================== SCREEN 2: FASE 6 ANALISIS ==================== */}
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
                    Tabel ini siap terbit, tetapi ada risiko identitas warga
                    mudah ditebak. Pilih tindakan yang tepat.
                  </p>

                  <div className="lesson-canvas">
                    <div className="l5-context-strip">
                      <span className="l5-context-text">{SCREEN_2_CONTEXT}</span>
                    </div>

                    <PrivacyDisclosureLab
                      result={s2Result}
                      actionNonce={s2ActionNonce}
                      onChooseAction={handlePrivacyAction}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    {s2Result ? (
                      <PanduFeedback
                        key={`s2-${s2Result.actionId}-${s2ActionNonce}`}
                        mood={
                          s2Result.correct
                            ? "pointing"
                            : s2Result.tableView === "exposed"
                              ? "stop"
                              : "thinking"
                        }
                        tone={
                          s2Result.correct
                            ? "success"
                            : s2Result.tableView === "exposed"
                              ? "alert"
                              : "insight"
                        }
                        message={s2Result.feedback}
                        actionLabel={s2Result.correct ? "Lanjut" : undefined}
                        onAction={
                          s2Result.correct ? () => goToScreen(3) : undefined
                        }
                      />
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              ) : null}

              {/* ==================== SCREEN 3: FASE 7 DISEMINASI ==================== */}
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
                    Uji kedua berkas, lalu pilih berkas yang layak dirilis ke
                    publik.
                  </p>

                  <div className="lesson-canvas">
                    <div className="l5-context-strip">
                      <span className="l5-context-text">{SCREEN_3_CONTEXT}</span>
                    </div>

                    <ReleaseTesterLab
                      completedTests={s3Tests}
                      selectedFileId={s3Choice?.selectedFileId ?? null}
                      solved={s3Choice?.correct === true}
                      onRunTest={handleRunReleaseTest}
                      onSelectFile={handleSelectReleaseFile}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    {s3Choice ? (
                      <PanduFeedback
                        key={`s3-${s3Choice.selectedFileId}-${s3ChoiceNonce}`}
                        mood={s3Choice.correct ? "pointing" : "thinking"}
                        tone={s3Choice.correct ? "success" : "alert"}
                        message={s3Choice.feedback}
                        actionLabel={s3Choice.correct ? "Lanjut" : undefined}
                        onAction={
                          s3Choice.correct ? () => goToScreen(4) : undefined
                        }
                      />
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              ) : null}

              {/* ==================== SCREEN 4: FASE 8 EVALUASI (SVG/MOTION) ==================== */}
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
                    Pilih tindak lanjut terhadap kendala Tahun 1, lalu putar
                    siklus menuju Tahun 2.
                  </p>

                  <div className="lesson-canvas">
                    <div className="l5-context-strip">
                      <span className="l5-context-text">{SCREEN_4_CONTEXT}</span>
                    </div>

                    <CycleEngineLab
                      selectedDecision={s4Decision}
                      cycleState={s4CycleState}
                      lastResult={s4Result}
                      runNonce={s4RunNonce}
                      onSelectDecision={handleSelectDecision}
                      onRunCycle={handleRunCycle}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    {s4Result ? (
                      <PanduFeedback
                        key={`s4-${s4Result.cycleState}-${s4RunNonce}`}
                        mood={s4Result.correct ? "pointing" : "stop"}
                        tone={s4Result.correct ? "success" : "alert"}
                        message={s4Result.feedback}
                        actionLabel={s4Result.correct ? "Lanjut" : undefined}
                        onAction={
                          s4Result.correct ? () => goToScreen(5) : undefined
                        }
                      />
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              ) : null}

              {/* ==================== SCREEN 5: DETEKTIF PARUH AKHIR ==================== */}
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
                    Baca kasus berikut, lalu ketuk fase paruh akhir yang paling
                    tepat.
                  </p>

                  <div className="lesson-canvas">
                    <DownstreamDetectiveLab
                      item={currentCase}
                      solved={s5Solved}
                      wrongPhaseId={s5WrongPhaseId}
                      wrongNonce={s5WrongNonce}
                      onSelectPhase={handleDownstreamTap}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    {s5Feedback ? (
                      <PanduFeedback
                        key={
                          s5Solved
                            ? `s5-ok-${s5Index}`
                            : `s5-try-${s5Index}-${s5WrongNonce}`
                        }
                        mood={s5Solved ? "pointing" : "thinking"}
                        tone={s5Solved ? "success" : "insight"}
                        message={s5Feedback}
                        actionLabel={
                          s5Solved
                            ? s5Index < SCREEN_5_CASES.length - 1
                              ? "Kasus Berikutnya"
                              : "Lihat Siklus Utuh"
                            : undefined
                        }
                        onAction={s5Solved ? handleNextCase : undefined}
                      />
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              ) : null}

              {/* ==================== SCREEN 6: SIKLUS UTUH & KARTU PUSTAKA ==================== */}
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
                    Ketuk tiap fase untuk meninjau aksi OPD dari Fase 5 hingga
                    Tahun 2.
                  </p>

                  <div className="lesson-canvas">
                    <SummaryCycleMap
                      selectedId={s6Selected}
                      onSelect={(id) => setS6Selected(id)}
                    />

                    <div className="takeaway-card">
                      <div className="takeaway-head">
                        <span className="takeaway-badge">
                          Tersimpan ke Pustaka
                        </span>
                        <h2 className="takeaway-title">
                          {TAKEAWAY_CARD_5.title}
                        </h2>
                      </div>
                      <p className="takeaway-rule">
                        &ldquo;{TAKEAWAY_CARD_5.rule}&rdquo;
                      </p>
                    </div>
                  </div>

                  <PanduFeedback
                    mood="pointing"
                    tone={saveError ? "alert" : "success"}
                    message={
                      saveError ??
                      "Langkah 5 tuntas! Lanjut ke Langkah 6 untuk memetakan pekerjaan harian OPD ke seluruh 8 fase GSBPM."
                    }
                    actionLabel={
                      isSaving ? "Menyimpan..." : "Lanjut Langkah 6"
                    }
                    actionDisabled={isSaving}
                    onAction={() => handleCompleteLesson("/belajar/kelas-0/langkah-6")}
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
