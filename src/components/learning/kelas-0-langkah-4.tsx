"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { completeKelas0Langkah4 } from "@/app/belajar/kelas-0/langkah-4/actions";
import { LessonTopbar } from "@/components/learning/lesson-topbar";
import { PanduFeedback } from "@/components/learning/pandu-feedback";
import {
  CollectorBriefingLab,
  DesignDeskSimulator,
  IncomingPreviewMonitor,
  MiniSpreadsheetLab,
  ProposalAuditCard,
  RootCauseCaseCard,
  UpstreamDominoRail,
  UpstreamStationMap,
} from "@/components/learning/upstream-timeline-lab";
import {
  evaluateBriefingChoice,
  evaluateDesignDesk,
  evaluateProposalAudit,
  evaluateRootCauseCase,
  evaluateScreen1Domino,
  evaluateSpreadsheetTap,
  SCREEN_1_CONTEXT,
  SCREEN_1_MESSY_ENTRIES,
  SCREEN_2_CONTEXT,
  SCREEN_3_CONTEXT,
  SCREEN_4_CONTEXT,
  SCREEN_5_BRIEFING_CONTEXT,
  SCREEN_5_CASES,
  SCREEN_5_UNBRIEFED_ROWS,
  TAKEAWAY_CARD_4,
  type BriefingResult,
  type DesignDeskResult,
  type DesignDeskState,
  type ProposalAuditResult,
  type ProposalSectionId,
  type Screen1DiagnosisResult,
  type SpreadsheetCellId,
  type SpreadsheetDefectId,
  type UpstreamPhaseId,
} from "@/domain/learning/langkah-4";
import "./lesson.css";
import "./langkah-4.css";

const TOTAL_SCREENS = 7;

export function Kelas0Langkah4() {
  const router = useRouter();
  const [screen, setScreen] = useState(1);
  const [furthestScreen, setFurthestScreen] = useState(1);

  // Screen 1: Domino diagnosis
  const [s1Result, setS1Result] = useState<Screen1DiagnosisResult | null>(null);
  const [s1WrongNonce, setS1WrongNonce] = useState(0);

  // Screen 2: Proposal card audit
  const [s2Result, setS2Result] = useState<ProposalAuditResult | null>(null);
  const [s2WrongNonce, setS2WrongNonce] = useState(0);

  // Screen 3: Design desk 2-switch simulator
  const [s3Switches, setS3Switches] = useState<DesignDeskState>({
    definisiVariabel: false,
    rekomendasiBps: false,
  });
  const [s3Result, setS3Result] = useState<DesignDeskResult | null>(null);
  const [s3RunNonce, setS3RunNonce] = useState(0);

  // Screen 4: 3x3 mini spreadsheet spot & fix
  const [s4FixedIds, setS4FixedIds] = useState<readonly SpreadsheetDefectId[]>([]);
  const [s4StatusLabel, setS4StatusLabel] = useState("Perlu Perbaikan (0/2)");
  const [s4Feedback, setS4Feedback] = useState<string | null>(null);
  const [s4LastWasDefect, setS4LastWasDefect] = useState(false);
  const [s4LastCleanCell, setS4LastCleanCell] = useState<SpreadsheetCellId | null>(null);
  const [s4CleanNonce, setS4CleanNonce] = useState(0);
  const [s4FeedbackNonce, setS4FeedbackNonce] = useState(0);

  // Screen 5: Fase 4 Pengumpulan collector briefing lab
  const [s5Briefed, setS5Briefed] = useState<boolean | null>(null);
  const [s5BriefResult, setS5BriefResult] = useState<BriefingResult | null>(null);
  const [s5BriefNonce, setS5BriefNonce] = useState(0);

  // Screen 6: Root-cause detective (2 rapid cases)
  const [s5Index, setS5Index] = useState(0);
  const [s5Solved, setS5Solved] = useState(false);
  const [s5WrongPhaseId, setS5WrongPhaseId] = useState<UpstreamPhaseId | null>(null);
  const [s5WrongNonce, setS5WrongNonce] = useState(0);
  const [s5Feedback, setS5Feedback] = useState<string | null>(null);

  // Screen 7: Interactive 4-station map & completion
  const [s6SelectedPhase, setS6SelectedPhase] = useState<UpstreamPhaseId | null>("fase-1");
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isSaving, startSaving] = useTransition();

  function goToScreen(next: number) {
    setScreen(next);
    setFurthestScreen((prev) => Math.max(prev, next));
  }

  // ---------- Screen 1 handlers ----------
  function handleScreen1Tap(phaseId: UpstreamPhaseId) {
    if (s1Result?.correct) return;
    const res = evaluateScreen1Domino(phaseId);
    setS1Result(res);
    if (!res.correct) {
      setS1WrongNonce((n) => n + 1);
    }
  }

  // ---------- Screen 2 handlers ----------
  function handleScreen2Tap(sectionId: ProposalSectionId) {
    if (s2Result?.correct) return;
    const res = evaluateProposalAudit(sectionId);
    setS2Result(res);
    if (!res.correct) {
      setS2WrongNonce((n) => n + 1);
    }
  }

  // ---------- Screen 3 handlers ----------
  function handleToggleDefinisi() {
    setS3Switches((prev) => ({
      ...prev,
      definisiVariabel: !prev.definisiVariabel,
    }));
    setS3Result(null);
  }

  function handleToggleRekomendasi() {
    setS3Switches((prev) => ({
      ...prev,
      rekomendasiBps: !prev.rekomendasiBps,
    }));
    setS3Result(null);
  }

  function handleRunDesignDesk() {
    setS3Result(evaluateDesignDesk(s3Switches));
    setS3RunNonce((n) => n + 1);
  }

  // ---------- Screen 4 handlers ----------
  const s4AllFixed = s4FixedIds.length === 2;

  function handleSpreadsheetTap(cellId: SpreadsheetCellId) {
    const res = evaluateSpreadsheetTap(s4FixedIds, cellId);
    setS4FixedIds(res.fixedDefectIds);
    setS4StatusLabel(res.sheetStatusLabel);
    setS4Feedback(res.feedback);
    setS4LastWasDefect(res.isDefect);
    setS4FeedbackNonce((n) => n + 1);

    if (!res.isDefect) {
      setS4LastCleanCell(cellId);
      setS4CleanNonce((n) => n + 1);
    } else {
      setS4LastCleanCell(null);
    }
  }

  // ---------- Screen 5 handlers ----------
  const currentCase = SCREEN_5_CASES[s5Index];

  function handleRootCauseTap(phaseId: UpstreamPhaseId) {
    if (s5Solved) return;
    const res = evaluateRootCauseCase(s5Index, phaseId);
    setS5Feedback(res.feedback);
    if (res.correct) {
      setS5Solved(true);
      setS5WrongPhaseId(null);
    } else {
      setS5WrongPhaseId(phaseId);
      setS5WrongNonce((n) => n + 1);
    }
  }

  function handleNextRootCause() {
    if (s5Index < SCREEN_5_CASES.length - 1) {
      setS5Index((i) => i + 1);
      setS5Solved(false);
      setS5WrongPhaseId(null);
      setS5Feedback(null);
    } else {
      goToScreen(7);
    }
  }

  // ---------- Screen 5 (Briefing) handlers ----------
  function handleToggleBriefing(next: boolean) {
    setS5Briefed(next);
    setS5BriefResult(null);
  }

  function handleRunBriefing() {
    if (s5Briefed === null) return;
    setS5BriefResult(evaluateBriefingChoice(s5Briefed));
    setS5BriefNonce((n) => n + 1);
  }

  // ---------- Screen 7 completion ----------
  function handleCompleteLesson(destination: string) {
    setSaveError(null);
    startSaving(async () => {
      try {
        await completeKelas0Langkah4();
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
          stepNumber={4}
          screen={screen}
          totalScreens={TOTAL_SCREENS}
          furthestScreen={furthestScreen}
          onGoToScreen={goToScreen}
        />

        <main className="lesson-main">
          <section
            className="lesson-stage"
            aria-label="Langkah 4: Paruh Awal Peta: Persiapan hingga Pengumpulan (Fase 1-4)"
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
                    Formulir sudah disebar, tetapi petugas mengisi dengan format
                    beragam. Ketuk fase yang terlewat sebelum disebar.
                  </p>

                  <div className="lesson-canvas">
                    <IncomingPreviewMonitor
                      context={SCREEN_1_CONTEXT}
                      entries={
                        s1Result ? s1Result.entries : SCREEN_1_MESSY_ENTRIES
                      }
                      repaired={Boolean(s1Result?.repairWaveActive)}
                    />

                    <UpstreamDominoRail
                      correctPhaseId={s1Result?.correct ? "fase-3" : null}
                      wrongPhaseId={
                        s1Result && !s1Result.correct
                          ? s1Result.selectedPhaseId
                          : null
                      }
                      wrongNonce={s1WrongNonce}
                      waveActive={Boolean(s1Result?.repairWaveActive)}
                      waveFromIndex={2}
                      waveTargetIndex={3}
                      showCues
                      disabled={Boolean(s1Result?.correct)}
                      ariaLabel="Pilih fase GSBPM yang terlewat sebelum formulir disebar"
                      onSelect={handleScreen1Tap}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    {s1Result ? (
                      <PanduFeedback
                        key={
                          s1Result.correct
                            ? "s1-ok"
                            : `s1-try-${s1Result.selectedPhaseId}-${s1WrongNonce}`
                        }
                        mood={s1Result.correct ? "pointing" : "thinking"}
                        tone={s1Result.correct ? "success" : "insight"}
                        message={s1Result.feedback}
                        actionLabel={s1Result.correct ? "Lanjut" : undefined}
                        onAction={
                          s1Result.correct ? () => goToScreen(2) : undefined
                        }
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
                    Data ruang kelas sebenarnya sudah rutin tercatat di sistem
                    pendidikan. Bagian mana pada usulan Rp 45 juta ini yang perlu
                    ditinjau lebih dulu?
                  </p>

                  <div className="lesson-canvas">
                    <ProposalAuditCard
                      context={SCREEN_2_CONTEXT}
                      solved={Boolean(s2Result?.correct)}
                      wrongSectionId={
                        s2Result && !s2Result.correct
                          ? s2Result.sectionId
                          : null
                      }
                      wrongNonce={s2WrongNonce}
                      onSelectSection={handleScreen2Tap}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    {s2Result ? (
                      <PanduFeedback
                        key={
                          s2Result.correct
                            ? "s2-ok"
                            : `s2-try-${s2Result.sectionId}-${s2WrongNonce}`
                        }
                        mood={s2Result.correct ? "pointing" : "thinking"}
                        tone={s2Result.correct ? "success" : "insight"}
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
                    Atur dua keputusan rancangan berikut, lalu jalankan simulasi
                    untuk melihat status gerbang Walidata dan BPS.
                  </p>

                  <div className="lesson-canvas">
                    <DesignDeskSimulator
                      context={SCREEN_3_CONTEXT}
                      state={s3Switches}
                      result={s3Result}
                      onToggleDefinisi={handleToggleDefinisi}
                      onToggleRekomendasi={handleToggleRekomendasi}
                      onRunSimulation={handleRunDesignDesk}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    {s3Result ? (
                      <PanduFeedback
                        key={`s3-${s3RunNonce}`}
                        mood={
                          s3Result.passed
                            ? "pointing"
                            : s3Result.gateStatus === "blocked"
                              ? "stop"
                              : "thinking"
                        }
                        tone={
                          s3Result.passed
                            ? "success"
                            : s3Result.gateStatus === "blocked"
                              ? "alert"
                              : "insight"
                        }
                        message={s3Result.feedback}
                        actionLabel={s3Result.passed ? "Lanjut" : undefined}
                        onAction={
                          s3Result.passed ? () => goToScreen(4) : undefined
                        }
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
                    Ketuk 2 sel yang akan menyulitkan pengolahan otomatis.
                  </p>

                  <div className="lesson-canvas">
                    <MiniSpreadsheetLab
                      context={SCREEN_4_CONTEXT}
                      fixedDefectIds={s4FixedIds}
                      lastCleanCellId={s4LastCleanCell}
                      cleanTapNonce={s4CleanNonce}
                      sheetStatusLabel={s4StatusLabel}
                      allFixed={s4AllFixed}
                      onTapCell={handleSpreadsheetTap}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    {s4Feedback ? (
                      <PanduFeedback
                        key={`s4-${s4FeedbackNonce}`}
                        mood={
                          s4AllFixed || s4LastWasDefect
                            ? "pointing"
                            : "thinking"
                        }
                        tone={s4AllFixed ? "success" : "insight"}
                        message={s4Feedback}
                        actionLabel={s4AllFixed ? "Lanjut" : undefined}
                        onAction={s4AllFixed ? () => goToScreen(5) : undefined}
                      />
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              ) : null}

              {screen === 5 ? (
                <motion.div
                  key="screen-5-briefing"
                  className="lesson-slide"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="lesson-prompt">
                    Template sudah rapi, tetapi petugas lapangan bisa punya
                    tafsir berbeda. Pilih langkah awal <strong>Fase 4 (Pengumpulan)</strong> lalu uji.
                  </p>

                  <div className="lesson-canvas">
                    <CollectorBriefingLab
                      context={SCREEN_5_BRIEFING_CONTEXT}
                      briefed={s5Briefed}
                      rows={s5BriefResult ? s5BriefResult.rows : SCREEN_5_UNBRIEFED_ROWS}
                      result={s5BriefResult}
                      onToggleBriefing={handleToggleBriefing}
                      onRun={handleRunBriefing}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    {s5BriefResult ? (
                      <PanduFeedback
                        key={`s5b-${s5BriefNonce}`}
                        mood={s5BriefResult.passed ? "pointing" : "thinking"}
                        tone={s5BriefResult.passed ? "success" : "alert"}
                        message={s5BriefResult.feedback}
                        actionLabel={s5BriefResult.passed ? "Lanjut" : undefined}
                        onAction={s5BriefResult.passed ? () => goToScreen(6) : undefined}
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
                    Baca kasus lapangan berikut, lalu ketuk fase yang menjadi
                    akar masalahnya.
                  </p>

                  <div className="lesson-canvas">
                    <RootCauseCaseCard item={currentCase} solved={s5Solved} />

                    <UpstreamDominoRail
                      correctPhaseId={
                        s5Solved ? currentCase.correctPhaseId : null
                      }
                      wrongPhaseId={s5WrongPhaseId}
                      wrongNonce={s5WrongNonce}
                      waveActive={s5Solved}
                      waveTargetIndex={
                        currentCase.correctPhaseId === "fase-4" ? 3 : 1
                      }
                      disabled={s5Solved}
                      ariaLabel="Pilih fase akar masalah untuk kasus ini"
                      onSelect={handleRootCauseTap}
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
                              : "Lihat Peta Paruh Awal"
                            : undefined
                        }
                        onAction={s5Solved ? handleNextRootCause : undefined}
                      />
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              ) : null}

              {screen === 7 ? (
                <motion.div
                  key="screen-7"
                  className="lesson-slide"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="lesson-prompt">
                    Ketuk tiap stasiun untuk melihat keluaran utama OPD dari
                    Fase 1 sampai Fase 4.
                  </p>

                  <div className="lesson-canvas">
                    <UpstreamStationMap
                      selectedPhaseId={s6SelectedPhase}
                      onSelectPhase={(phaseId) => setS6SelectedPhase(phaseId)}
                    />

                    <div className="takeaway-card">
                      <div className="takeaway-head">
                        <span className="takeaway-badge">
                          Tersimpan ke Pustaka
                        </span>
                        <h2 className="takeaway-title">
                          {TAKEAWAY_CARD_4.title}
                        </h2>
                      </div>
                      <p className="takeaway-rule">
                        &ldquo;{TAKEAWAY_CARD_4.rule}&rdquo;
                      </p>
                    </div>
                  </div>

                  <PanduFeedback
                    mood="pointing"
                    tone={saveError ? "alert" : "success"}
                    message={
                      saveError ??
                      "Langkah 4 tuntas! Lanjut ke Langkah 5 untuk melihat bagaimana angka mentah diolah hingga menutup siklus di Fase 8."
                    }
                    actionLabel={
                      isSaving ? "Menyimpan..." : "Lanjut Langkah 5"
                    }
                    actionDisabled={isSaving}
                    onAction={() => handleCompleteLesson("/belajar/kelas-0/langkah-5")}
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
