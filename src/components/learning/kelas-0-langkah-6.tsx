"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { completeKelas0Langkah6 } from "@/app/belajar/kelas-0/langkah-6/actions";
import {
  CompassRingIndicator,
  DeskTaskCard,
  HalfTriageSelector,
  KompasPustaka,
  MelekDataMilestoneCard,
  PhaseDialGrid,
} from "@/components/learning/gsbpm-compass";
import { LessonTopbar } from "@/components/learning/lesson-topbar";
import {
  PanduFeedback,
  type FeedbackTone,
  type PanduMood,
} from "@/components/learning/pandu-feedback";
import {
  evaluateFullCompassCase,
  evaluateHalfDialChallenge,
  evaluateHalfDialHalf,
  evaluateScreen1Half,
  evaluateScreen1Phase,
  FULL_COMPASS_CASES,
  getHalfDialChallenge,
  getMappedPhasesForRoutines,
  getPhaseByNumber,
  getPhasesByHalf,
  GSBPM_PHASES,
  OPD_ROUTINE_OPTIONS,
  SCREEN_1_TASK,
  SCREEN_PROMPTS,
  TAKEAWAY_CARD,
  TOTAL_SCREENS,
  type GsbpmHalfId,
  type GsbpmPhaseInfo,
  type GsbpmPhaseNumber,
  type HalfDialChallengeId,
  type OpdRoutineId,
} from "@/domain/learning/langkah-6";
import "./lesson.css";
import "./langkah-6.css";

type HalfDialProgress = {
  halfSolved: boolean;
  wrongHalf: GsbpmHalfId | null;
  wrongHalfNonce: number;
  solved: boolean;
  wrongPhase: GsbpmPhaseNumber | null;
  wrongNonce: number;
  feedback: string | null;
  feedbackTone: FeedbackTone;
};

const INITIAL_HALF_DIAL_STATE: Record<HalfDialChallengeId, HalfDialProgress> = {
  "meja-1": {
    halfSolved: false,
    wrongHalf: null,
    wrongHalfNonce: 0,
    solved: false,
    wrongPhase: null,
    wrongNonce: 0,
    feedback: null,
    feedbackTone: "insight",
  },
  "meja-2": {
    halfSolved: true,
    wrongHalf: null,
    wrongHalfNonce: 0,
    solved: false,
    wrongPhase: null,
    wrongNonce: 0,
    feedback: null,
    feedbackTone: "insight",
  },
  "meja-3": {
    halfSolved: false,
    wrongHalf: null,
    wrongHalfNonce: 0,
    solved: false,
    wrongPhase: null,
    wrongNonce: 0,
    feedback: null,
    feedbackTone: "insight",
  },
};

const PARUH_AWAL_PHASES = getPhasesByHalf("awal");
const PARUH_AKHIR_PHASES = getPhasesByHalf("akhir");

export function Kelas0Langkah6() {
  const router = useRouter();
  const [screen, setScreen] = useState(1);
  const [furthestScreen, setFurthestScreen] = useState(1);

  // Screen 1: two-step progressive narrowing (half -> 4-phase dial)
  const [s1HalfSolved, setS1HalfSolved] = useState(false);
  const [s1WrongHalf, setS1WrongHalf] = useState<GsbpmHalfId | null>(null);
  const [s1WrongHalfNonce, setS1WrongHalfNonce] = useState(0);
  const [s1PhaseSolved, setS1PhaseSolved] = useState(false);
  const [s1WrongPhase, setS1WrongPhase] = useState<GsbpmPhaseNumber | null>(null);
  const [s1WrongPhaseNonce, setS1WrongPhaseNonce] = useState(0);
  const [s1Feedback, setS1Feedback] = useState<{
    key: string;
    mood: PanduMood;
    tone: FeedbackTone;
    text: string;
  } | null>(null);

  // Screens 2-4: focused 4-phase half-dial challenges
  const [halfDialState, setHalfDialState] =
    useState<Record<HalfDialChallengeId, HalfDialProgress>>(INITIAL_HALF_DIAL_STATE);

  // Screen 5: full 8-phase compass (2 cross-cycle cases)
  const [s5CaseIndex, setS5CaseIndex] = useState(0);
  const [s5SolvedPhases, setS5SolvedPhases] = useState<GsbpmPhaseNumber[]>([]);
  const [s5CaseSolved, setS5CaseSolved] = useState(false);
  const [s5WrongPhase, setS5WrongPhase] = useState<GsbpmPhaseNumber | null>(null);
  const [s5WrongNonce, setS5WrongNonce] = useState(0);
  const [s5Feedback, setS5Feedback] = useState<string | null>(null);

  // Screen 6: personal OPD routine self-mapping ("Meja Kerja Saya")
  const [s6SelfRoutines, setS6SelfRoutines] = useState<OpdRoutineId[]>([]);

  // Screen 7: Kompas Pustaka & completion
  const [pustakaPhase, setPustakaPhase] = useState<GsbpmPhaseInfo | null>(GSBPM_PHASES[0]);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isSaving, startSaving] = useTransition();

  function goToScreen(next: number) {
    setScreen(next);
    setFurthestScreen((prev) => Math.max(prev, next));
  }

  // ---------- Screen 1 handlers ----------
  function handleSelectS1Half(half: GsbpmHalfId) {
    if (s1HalfSolved) return;
    const result = evaluateScreen1Half(half);
    if (result.correct) {
      setS1HalfSolved(true);
      setS1WrongHalf(null);
      setS1Feedback({
        key: "s1-half-ok",
        mood: "pointing",
        tone: "success",
        text: result.feedback,
      });
    } else {
      const nextNonce = s1WrongHalfNonce + 1;
      setS1WrongHalf(half);
      setS1WrongHalfNonce(nextNonce);
      setS1Feedback({
        key: `s1-half-wrong-${nextNonce}`,
        mood: "thinking",
        tone: "insight",
        text: result.feedback,
      });
    }
  }

  function handleSelectS1Phase(phase: GsbpmPhaseNumber) {
    if (s1PhaseSolved) return;
    const result = evaluateScreen1Phase(phase);
    if (result.correct) {
      setS1PhaseSolved(true);
      setS1WrongPhase(null);
      setS1Feedback({
        key: "s1-phase-ok",
        mood: "pointing",
        tone: "success",
        text: result.feedback,
      });
    } else {
      const nextNonce = s1WrongPhaseNonce + 1;
      setS1WrongPhase(phase);
      setS1WrongPhaseNonce(nextNonce);
      setS1Feedback({
        key: `s1-phase-wrong-${nextNonce}`,
        mood: "thinking",
        tone: "insight",
        text: result.feedback,
      });
    }
  }

  // ---------- Screens 2-4 handlers ----------
  function handleSelectHalfDialHalf(challengeId: HalfDialChallengeId, half: GsbpmHalfId) {
    const current = halfDialState[challengeId];
    if (current.halfSolved) return;
    const result = evaluateHalfDialHalf(challengeId, half);

    setHalfDialState((prev) => {
      const entry = prev[challengeId];
      if (result.correct) {
        return {
          ...prev,
          [challengeId]: {
            ...entry,
            halfSolved: true,
            wrongHalf: null,
            feedback: result.feedback,
            feedbackTone: "success",
          },
        };
      }
      return {
        ...prev,
        [challengeId]: {
          ...entry,
          wrongHalf: half,
          wrongHalfNonce: entry.wrongHalfNonce + 1,
          feedback: result.feedback,
          feedbackTone: "insight",
        },
      };
    });
  }

  function handleSelectHalfDial(challengeId: HalfDialChallengeId, phase: GsbpmPhaseNumber) {
    const current = halfDialState[challengeId];
    if (current.solved) return;
    const result = evaluateHalfDialChallenge(challengeId, phase);

    setHalfDialState((prev) => {
      const entry = prev[challengeId];
      if (result.correct) {
        return {
          ...prev,
          [challengeId]: {
            ...entry,
            solved: true,
            wrongPhase: null,
            feedback: result.feedback,
            feedbackTone: "success",
          },
        };
      }
      return {
        ...prev,
        [challengeId]: {
          ...entry,
          solved: false,
          wrongPhase: phase,
          wrongNonce: entry.wrongNonce + 1,
          feedback: result.feedback,
          feedbackTone: "insight",
        },
      };
    });
  }

  // ---------- Screen 5 handlers ----------
  const currentCompassCase = FULL_COMPASS_CASES[s5CaseIndex];

  function handleSelectCompassPhase(phase: GsbpmPhaseNumber) {
    if (s5CaseSolved) return;
    const result = evaluateFullCompassCase(s5CaseIndex, phase);
    setS5Feedback(result.feedback);
    if (result.correct) {
      setS5CaseSolved(true);
      setS5WrongPhase(null);
      setS5SolvedPhases((prev) => (prev.includes(phase) ? prev : [...prev, phase]));
    } else {
      setS5WrongPhase(phase);
      setS5WrongNonce((n) => n + 1);
    }
  }

  function handleNextCompassCase() {
    if (s5CaseIndex < FULL_COMPASS_CASES.length - 1) {
      setS5CaseIndex((i) => i + 1);
      setS5CaseSolved(false);
      setS5WrongPhase(null);
      setS5Feedback(null);
    } else {
      goToScreen(6);
    }
  }

  function handleToggleSelfRoutine(id: OpdRoutineId) {
    setS6SelfRoutines((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  }

  const s6SelfPhases = getMappedPhasesForRoutines(s6SelfRoutines);

  function handleOpenKompasPustaka() {
    if (s6SelfPhases.length > 0) {
      setPustakaPhase(getPhaseByNumber(s6SelfPhases[0]));
    }
    goToScreen(7);
  }

  // ---------- Screen 6 completion ----------
  function handleCompleteLesson() {
    setSaveError(null);
    startSaving(async () => {
      try {
        await completeKelas0Langkah6();
        router.push("/");
      } catch {
        setSaveError("Gagal menyimpan progres. Coba klik tombol selesai sekali lagi.");
      }
    });
  }

  function renderHalfDialScreen(
    challengeId: HalfDialChallengeId,
    halfPrompt: string | null,
    phasePrompt: string,
    nextScreen: number,
  ) {
    const challenge = getHalfDialChallenge(challengeId);
    const state = halfDialState[challengeId];
    const phases = challenge.half === "awal" ? PARUH_AWAL_PHASES : PARUH_AKHIR_PHASES;
    const expectedInfo = getPhaseByNumber(challenge.expectedPhase);
    const halfCaption =
      challenge.half === "awal" ? "Paruh Awal (Fase 1-4)" : "Paruh Akhir (Fase 5-8)";
    const needsHalfStep = Boolean(halfPrompt) && !state.halfSolved;

    return (
      <motion.div
        key={`screen-${challenge.screenNumber}`}
        className="lesson-slide"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -10 }}
        transition={{ duration: 0.22 }}
      >
        <p className="lesson-prompt">{needsHalfStep && halfPrompt ? halfPrompt : phasePrompt}</p>

        <div className="lesson-canvas">
          <div className="compass-workspace">
            <CompassRingIndicator
              activeHalf={needsHalfStep ? "all" : challenge.half}
              solvedPhases={state.solved ? [challenge.expectedPhase] : []}
              wrongPhase={state.wrongPhase}
              caption={
                state.solved
                  ? `Fase ${expectedInfo.number}: ${expectedInfo.name}`
                  : needsHalfStep
                    ? "Pilih Paruh Dulu"
                    : halfCaption
              }
              interactive={!needsHalfStep && !state.solved}
              onSelectPhase={(phaseNum) => handleSelectHalfDial(challengeId, phaseNum)}
            />

            <div className="compass-main-col">
              <DeskTaskCard
                cardKey={challenge.id}
                kicker={challenge.kicker}
                task={challenge.task}
                statusLabel={
                  state.solved
                    ? `Fase ${expectedInfo.number}: ${expectedInfo.name}`
                    : needsHalfStep
                      ? "Langkah 1 dari 2"
                      : halfPrompt
                        ? "Langkah 2 dari 2"
                        : halfCaption
                }
                solved={state.solved}
              />

              <AnimatePresence mode="wait">
                {needsHalfStep ? (
                  <motion.div
                    key={`${challengeId}-half`}
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.18 }}
                  >
                    <HalfTriageSelector
                      solvedHalf={null}
                      wrongHalf={state.wrongHalf}
                      wrongNonce={state.wrongHalfNonce}
                      onSelectHalf={(h) => handleSelectHalfDialHalf(challengeId, h)}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key={`${challengeId}-phase`}
                    className="compass-main-col"
                    initial={{ opacity: 0, scale: 0.98, y: 6 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.2 }}
                  >
                    <PhaseDialGrid
                      phases={phases}
                      layout="half"
                      correctPhase={state.solved ? challenge.expectedPhase : null}
                      wrongPhase={state.wrongPhase}
                      wrongNonce={state.wrongNonce}
                      disabled={state.solved}
                      ariaLabel={`Pilihan fase GSBPM ${halfCaption}`}
                      onSelectPhase={(phaseNum) => handleSelectHalfDial(challengeId, phaseNum)}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {state.feedback ? (
            <PanduFeedback
              key={
                state.solved
                  ? `${challengeId}-ok`
                  : needsHalfStep
                    ? `${challengeId}-half-${state.wrongHalfNonce}`
                    : state.wrongNonce === 0 && halfPrompt
                      ? `${challengeId}-half-ok`
                      : `${challengeId}-hint-${state.wrongNonce}`
              }
              mood={state.solved || state.feedbackTone === "success" ? "pointing" : "thinking"}
              tone={state.solved ? "success" : state.feedbackTone}
              message={state.feedback}
              actionLabel={state.solved ? "Lanjut" : undefined}
              onAction={state.solved ? () => goToScreen(nextScreen) : undefined}
            />
          ) : null}
        </AnimatePresence>
      </motion.div>
    );
  }

  const s5ExpectedInfo = getPhaseByNumber(currentCompassCase.expectedPhase);

  return (
    <MotionConfig reducedMotion="user">
      <div className="screen lesson-screen">
        <LessonTopbar
          stepNumber={6}
          screen={screen}
          totalScreens={TOTAL_SCREENS}
          furthestScreen={furthestScreen}
          onGoToScreen={goToScreen}
        />

        <main className="lesson-main">
          <section
            className="lesson-stage"
            aria-label="Langkah 6: Pekerjaan Saya Ada di Fase Mana?"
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
                    {s1HalfSolved ? SCREEN_PROMPTS.screen1Phase : SCREEN_PROMPTS.screen1Half}
                  </p>

                  <div className="lesson-canvas">
                    <div className="compass-workspace">
                      <CompassRingIndicator
                        activeHalf={s1HalfSolved ? "akhir" : "all"}
                        solvedPhases={s1PhaseSolved ? [5] : []}
                        wrongPhase={s1WrongPhase}
                        caption={
                          s1PhaseSolved
                            ? "Fase 5: Proses"
                            : s1HalfSolved
                              ? "Paruh Akhir (Fase 5-8)"
                              : "Pilih Paruh Dulu"
                        }
                        interactive={s1HalfSolved && !s1PhaseSolved}
                        onSelectPhase={handleSelectS1Phase}
                      />

                      <div className="compass-main-col">
                        <DeskTaskCard
                          cardKey={SCREEN_1_TASK.id}
                          kicker={SCREEN_1_TASK.kicker}
                          task={SCREEN_1_TASK.task}
                          statusLabel={
                            s1PhaseSolved
                              ? "Fase 5: Proses"
                              : s1HalfSolved
                                ? "Langkah 2 dari 2"
                                : "Langkah 1 dari 2"
                          }
                          solved={s1PhaseSolved}
                        />

                        <AnimatePresence mode="wait">
                          {!s1HalfSolved ? (
                            <motion.div
                              key="s1-half-step"
                              initial={{ opacity: 0, y: 8 }}
                              animate={{ opacity: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.18 }}
                            >
                              <HalfTriageSelector
                                solvedHalf={null}
                                wrongHalf={s1WrongHalf}
                                wrongNonce={s1WrongHalfNonce}
                                onSelectHalf={handleSelectS1Half}
                              />
                            </motion.div>
                          ) : (
                            <motion.div
                              key="s1-phase-step"
                              className="compass-main-col"
                              initial={{ opacity: 0, scale: 0.97, y: 8 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, y: -6 }}
                              transition={{ duration: 0.22 }}
                            >
                              <div className="zoom-step-bar">
                                <span className="zoom-step-pill">
                                  Disempitkan ke Paruh Akhir
                                </span>
                                <span className="zoom-step-tag">Fase 5-8</span>
                              </div>

                              <PhaseDialGrid
                                phases={PARUH_AKHIR_PHASES}
                                layout="half"
                                correctPhase={s1PhaseSolved ? 5 : null}
                                wrongPhase={s1WrongPhase}
                                wrongNonce={s1WrongPhaseNonce}
                                disabled={s1PhaseSolved}
                                ariaLabel="Pilihan fase GSBPM Paruh Akhir"
                                onSelectPhase={handleSelectS1Phase}
                              />
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {s1Feedback ? (
                      <PanduFeedback
                        key={s1Feedback.key}
                        mood={s1Feedback.mood}
                        tone={s1Feedback.tone}
                        message={s1Feedback.text}
                        actionLabel={s1PhaseSolved ? "Lanjut" : undefined}
                        onAction={s1PhaseSolved ? () => goToScreen(2) : undefined}
                      />
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              ) : null}

              {screen === 2
                ? renderHalfDialScreen("meja-1", SCREEN_PROMPTS.screen2Half, SCREEN_PROMPTS.screen2, 3)
                : null}

              {screen === 3
                ? renderHalfDialScreen("meja-2", null, SCREEN_PROMPTS.screen3, 4)
                : null}

              {screen === 4
                ? renderHalfDialScreen("meja-3", SCREEN_PROMPTS.screen4Half, SCREEN_PROMPTS.screen4, 5)
                : null}

              {screen === 5 ? (
                <motion.div
                  key="screen-5"
                  className="lesson-slide"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="lesson-prompt">{SCREEN_PROMPTS.screen5}</p>

                  <div className="lesson-canvas">
                    <div className="compass-full-stage">
                      <div className="compass-workspace">
                        <CompassRingIndicator
                          activeHalf="all"
                          solvedPhases={s5SolvedPhases}
                          wrongPhase={s5WrongPhase}
                          caption={`${s5SolvedPhases.length} dari ${FULL_COMPASS_CASES.length} fase terpasang`}
                          interactive={!s5CaseSolved}
                          onSelectPhase={handleSelectCompassPhase}
                        />

                        <div className="compass-main-col">
                          <DeskTaskCard
                            cardKey={currentCompassCase.id}
                            kicker={`Kasus ${s5CaseIndex + 1} dari ${FULL_COMPASS_CASES.length}`}
                            task={currentCompassCase.task}
                            statusLabel={
                              s5CaseSolved
                                ? `Fase ${s5ExpectedInfo.number}: ${s5ExpectedInfo.name}`
                                : "Kompas 8 Fase"
                            }
                            solved={s5CaseSolved}
                          />

                          <PhaseDialGrid
                            phases={GSBPM_PHASES}
                            layout="full"
                            solvedPhases={s5SolvedPhases}
                            correctPhase={s5CaseSolved ? currentCompassCase.expectedPhase : null}
                            wrongPhase={s5WrongPhase}
                            wrongNonce={s5WrongNonce}
                            disabled={s5CaseSolved}
                            ariaLabel="Kompas penuh 8 fase GSBPM"
                            onSelectPhase={handleSelectCompassPhase}
                          />
                        </div>
                      </div>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {s5Feedback ? (
                      <PanduFeedback
                        key={
                          s5CaseSolved
                            ? `s5-ok-${s5CaseIndex}`
                            : `s5-hint-${s5CaseIndex}-${s5WrongNonce}`
                        }
                        mood={s5CaseSolved ? "pointing" : "thinking"}
                        tone={s5CaseSolved ? "success" : "insight"}
                        message={s5Feedback}
                        actionLabel={
                          s5CaseSolved
                            ? s5CaseIndex < FULL_COMPASS_CASES.length - 1
                              ? "Kasus Berikutnya"
                              : "Petakan Kerja Saya"
                            : undefined
                        }
                        onAction={s5CaseSolved ? handleNextCompassCase : undefined}
                      />
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              ) : null}

              {screen === 6 ? (
                <motion.div
                  key="screen-6-self"
                  className="lesson-slide"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="lesson-prompt">{SCREEN_PROMPTS.screen6Self}</p>

                  <div className="lesson-canvas">
                    <div className="compass-workspace">
                      <CompassRingIndicator
                        activeHalf="all"
                        solvedPhases={s6SelfPhases}
                        caption={
                          s6SelfPhases.length > 0
                            ? `Kerjamu menyala di Fase ${s6SelfPhases.join(", ")}`
                            : "Pilih pekerjaan rutinmu"
                        }
                      />

                      <div className="compass-main-col">
                        <div className="self-map-head">
                          <span className="desk-task-kicker">Meja Kerja Saya</span>
                          <span className="self-map-count">
                            {s6SelfRoutines.length} dipilih (min. 2)
                          </span>
                        </div>

                        <div className="self-map-grid" role="group" aria-label="Pilih pekerjaan rutin di mejamu">
                          {OPD_ROUTINE_OPTIONS.map((item) => {
                            const picked = s6SelfRoutines.includes(item.id);
                            const phase = getPhaseByNumber(item.phaseNumber);
                            return (
                              <button
                                key={item.id}
                                type="button"
                                className={`self-map-btn${picked ? " is-picked" : ""}`}
                                aria-pressed={picked}
                                onClick={() => handleToggleSelfRoutine(item.id)}
                              >
                                <span className="self-map-label">{item.label}</span>
                                {picked ? (
                                  <span className="self-map-phase-tag">
                                    Fase {phase.number}: {phase.name}
                                  </span>
                                ) : null}
                              </button>
                            );
                          })}
                        </div>
                      </div>
                    </div>
                  </div>

                  <AnimatePresence mode="wait">
                    {s6SelfRoutines.length >= 2 ? (
                      <PanduFeedback
                        key={`self-ok-${s6SelfRoutines.length}`}
                        mood="pointing"
                        tone="success"
                        message={`Keren! Pekerjaan harianmu langsung terpetakan ke Fase ${s6SelfPhases.join(", ")} GSBPM.`}
                        actionLabel="Buka Kompas Pustaka"
                        onAction={handleOpenKompasPustaka}
                      />
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              ) : null}

              {screen === 7 ? (
                <motion.div
                  key="screen-7"
                  className="lesson-slide lesson-slide--finale"
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.22 }}
                >
                  <p className="lesson-prompt">{SCREEN_PROMPTS.screen7}</p>

                  <div className="lesson-canvas lesson-canvas--finale">
                    <KompasPustaka
                      selectedPhase={pustakaPhase}
                      personalPhases={s6SelfPhases}
                      onSelectPhase={(phase) => setPustakaPhase(phase)}
                    />

                    <div className="finale-cards-row">
                      <MelekDataMilestoneCard personalPhases={s6SelfPhases} />

                      <div className="takeaway-card">
                        <div className="takeaway-head">
                          <span className="takeaway-badge">Tersimpan ke Pustaka</span>
                          <h2 className="takeaway-title">{TAKEAWAY_CARD.title}</h2>
                        </div>
                        <p className="takeaway-rule">&ldquo;{TAKEAWAY_CARD.rule}&rdquo;</p>
                      </div>
                    </div>
                  </div>

                  <PanduFeedback
                    mood="pointing"
                    tone={saveError ? "alert" : "success"}
                    message={
                      saveError ??
                      "Selamat! Semua Langkah Kelas 0 sudah tuntas dan gelar Melek Data kini aktif di profil."
                    }
                    actionLabel={isSaving ? "Menyimpan..." : "Selesai Kelas 0"}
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
