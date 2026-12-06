"use client";

import { AnimatePresence, motion, MotionConfig } from "motion/react";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { completeKelas0Langkah2 } from "@/app/belajar/kelas-0/langkah-2/actions";
import { PipelineRunBar } from "@/components/learning/interactive-pipeline";
import { LessonTopbar } from "@/components/learning/lesson-topbar";
import { PanduFeedback } from "@/components/learning/pandu-feedback";
import {
  ActorRoleIcon,
  ActorSwitchboard,
  RoleBucketBoard,
  type BucketCardItem,
  type BucketDefinition,
} from "@/components/learning/role-mapper";
import {
  ACTOR_DUTIES,
  ACTOR_STATIONS,
  DATA_VS_STAT_DOCS,
  ECOSYSTEM_ACTOR_CARDS,
  evaluateMeetingDoc,
  evaluateOfficeCase,
  evaluateStatisticBuckets,
  FORUM_SDI_NOTE,
  OFFICE_CASES,
  SDI_PRINCIPLE_DETAILS,
  SHUFFLED_DUTY_IDS,
  simulateActorRoles,
  STATISTIC_BUCKETS,
  STATISTIC_ITEMS,
  TAKEAWAY_CARD,
  TASK_CONTEXT_S1,
  TASK_CONTEXT_S2,
  type ActorId,
  type ActorRoleSimulation,
  type DutyId,
  type MeetingDocId,
  type MeetingDocResult,
  type StatisticBucketEvaluation,
  type StatisticBucketId,
  type StatisticItemId,
} from "@/domain/learning/langkah-2";
import "./lesson.css";

const TOTAL_SCREENS = 5;

const DUTY_MAP = new Map(ACTOR_DUTIES.map((d) => [d.id, d]));

const SCREEN_2_BUCKETS: readonly BucketDefinition[] = ACTOR_STATIONS.map((actor) => ({
  id: actor.id,
  badge: actor.institution,
  title: actor.roleLabel,
  subtitle: actor.actionHint,
  tone: actor.tone,
  icon: <ActorRoleIcon actor={actor.id} />,
}));

const SCREEN_2_ITEMS: readonly BucketCardItem[] = SHUFFLED_DUTY_IDS.map((id) => {
  const duty = DUTY_MAP.get(id)!;
  return { id: duty.id, label: duty.label, detail: duty.detail };
});

const SCREEN_4_BUCKETS: readonly BucketDefinition[] = STATISTIC_BUCKETS.map((bucket) => ({
  id: bucket.id,
  badge: bucket.ownerLabel,
  title: bucket.label,
  subtitle: bucket.scopeHint,
  tone: bucket.tone,
}));

const SCREEN_4_ITEMS: readonly BucketCardItem[] = STATISTIC_ITEMS.map((item) => ({
  id: item.id,
  label: item.label,
  detail: item.clue,
}));

export function Kelas0Langkah2() {
  const router = useRouter();
  const [screen, setScreen] = useState(1);
  const [furthestScreen, setFurthestScreen] = useState(1);

  // Screen 1: Meeting Desk (Data vs Statistik)
  const [s1Choice, setS1Choice] = useState<MeetingDocId | null>(null);
  const [s1Result, setS1Result] = useState<MeetingDocResult | null>(null);
  const [s1RunKey, setS1RunKey] = useState(0);

  // Screen 2: 3-Actor Ecosystem Role Mapper (dutyId -> actorId | null)
  const [s2Placements, setS2Placements] = useState<Record<string, string | null>>({
    "himpun-metadata": null,
    "periksa-rilis": null,
    "bina-rekomendasi": null,
  });
  const [s2SelectedDuty, setS2SelectedDuty] = useState<string | null>(SHUFFLED_DUTY_IDS[0]);
  const [s2Result, setS2Result] = useState<ActorRoleSimulation | null>(null);
  const [s2RunKey, setS2RunKey] = useState(0);

  // Screen 3: Office Coordination Switchboard
  const [s3Index, setS3Index] = useState(0);
  const [s3Solved, setS3Solved] = useState(false);
  const [s3WrongActor, setS3WrongActor] = useState<ActorId | null>(null);
  const [s3WrongNonce, setS3WrongNonce] = useState(0);
  const [s3Feedback, setS3Feedback] = useState<string | null>(null);

  // Screen 4: 3-Bucket Statistical Types Classifier
  const [s4Placements, setS4Placements] = useState<Record<string, string | null>>({
    "kemiskinan-inflasi": null,
    "posyandu-aktif": null,
    "ruang-kelas": null,
    "survei-kedai-kopi": null,
  });
  const [s4SelectedItem, setS4SelectedItem] = useState<string | null>(STATISTIC_ITEMS[0].id);
  const [s4Result, setS4Result] = useState<StatisticBucketEvaluation | null>(null);
  const [s4RunKey, setS4RunKey] = useState(0);

  // Screen 5: Interactive Ecosystem Map & Completion
  const [selectedActorId, setSelectedActorId] = useState<ActorId>("produsen");
  const [selectedPrinciple, setSelectedPrinciple] = useState(SDI_PRINCIPLE_DETAILS[0]);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isSaving, startSaving] = useTransition();

  function goToScreen(next: number) {
    setScreen(next);
    setFurthestScreen((prev) => Math.max(prev, next));
  }

  // ---------- Screen 1 handlers ----------
  const selectedDoc = DATA_VS_STAT_DOCS.find((d) => d.id === s1Choice) ?? null;

  function handleSelectDoc(docId: MeetingDocId) {
    if (s1Result?.passed) return;
    setS1Choice(docId);
    setS1Result(null);
  }

  function handleSendMeetingDoc() {
    if (!s1Choice) return;
    setS1Result(evaluateMeetingDoc(s1Choice));
    setS1RunKey((k) => k + 1);
  }

  // ---------- Screen 2 handlers ----------
  function nextUnplaced(
    map: Record<string, string | null>,
    orderedIds: readonly string[],
  ): string | null {
    return orderedIds.find((id) => !map[id]) ?? null;
  }

  function handleAssignS2(dutyId: string, actorId: string) {
    setS2Result(null);
    setS2Placements((prev) => {
      const next = { ...prev };
      // Single-duty-per-actor station: clear previous duty on this actor if occupied
      for (const [existingDuty, assignedActor] of Object.entries(next)) {
        if (assignedActor === actorId) {
          next[existingDuty] = null;
        }
      }
      next[dutyId] = actorId;
      setS2SelectedDuty(nextUnplaced(next, SHUFFLED_DUTY_IDS));
      return next;
    });
  }

  function handleRemoveS2(dutyId: string) {
    setS2Result(null);
    setS2Placements((prev) => {
      const next = { ...prev, [dutyId]: null };
      setS2SelectedDuty(dutyId);
      return next;
    });
  }

  const s2AllAssigned = SHUFFLED_DUTY_IDS.every((id) => Boolean(s2Placements[id]));
  const s2HasAny = SHUFFLED_DUTY_IDS.some((id) => Boolean(s2Placements[id]));

  function handleRunS2() {
    if (!s2AllAssigned) return;
    const byActor: Partial<Record<ActorId, DutyId>> = {};
    for (const [dutyId, actorId] of Object.entries(s2Placements)) {
      if (actorId) {
        byActor[actorId as ActorId] = dutyId as DutyId;
      }
    }
    if (!byActor.produsen || !byActor.walidata || !byActor.pembina) return;
    setS2Result(
      simulateActorRoles({
        produsen: byActor.produsen,
        walidata: byActor.walidata,
        pembina: byActor.pembina,
      }),
    );
    setS2RunKey((k) => k + 1);
  }

  const s2ErrorItemIds = s2Result
    ? Object.entries(s2Placements)
        .filter(([, actorId]) => actorId && s2Result.wrongActors.includes(actorId as ActorId))
        .map(([dutyId]) => dutyId)
    : [];

  // ---------- Screen 3 handlers ----------
  const currentCase = OFFICE_CASES[s3Index];

  function handleRouteCase(actorId: ActorId) {
    if (s3Solved) return;
    const evaluation = evaluateOfficeCase(s3Index, actorId);
    setS3Feedback(evaluation.feedback);
    if (evaluation.correct) {
      setS3Solved(true);
      setS3WrongActor(null);
    } else {
      setS3WrongActor(actorId);
      setS3WrongNonce((n) => n + 1);
    }
  }

  function handleNextCase() {
    if (s3Index < OFFICE_CASES.length - 1) {
      setS3Index((i) => i + 1);
      setS3Solved(false);
      setS3WrongActor(null);
      setS3Feedback(null);
    } else {
      goToScreen(4);
    }
  }

  // ---------- Screen 4 handlers ----------
  const s4OrderedIds = STATISTIC_ITEMS.map((i) => i.id);

  function handleAssignS4(itemId: string, bucketId: string) {
    setS4Result(null);
    setS4Placements((prev) => {
      const next = { ...prev, [itemId]: bucketId };
      setS4SelectedItem(nextUnplaced(next, s4OrderedIds));
      return next;
    });
  }

  function handleRemoveS4(itemId: string) {
    setS4Result(null);
    setS4Placements((prev) => {
      const next = { ...prev, [itemId]: null };
      setS4SelectedItem(itemId);
      return next;
    });
  }

  const s4AllAssigned = s4OrderedIds.every((id) => Boolean(s4Placements[id]));
  const s4HasAny = s4OrderedIds.some((id) => Boolean(s4Placements[id]));

  function handleRunS4() {
    if (!s4AllAssigned) return;
    setS4Result(
      evaluateStatisticBuckets(s4Placements as Record<StatisticItemId, StatisticBucketId>),
    );
    setS4RunKey((k) => k + 1);
  }

  const s4ErrorBucketIds = s4Result
    ? Array.from(
        new Set(
          s4Result.wrongItemIds
            .map((id) => s4Placements[id])
            .filter((bucketId): bucketId is string => Boolean(bucketId)),
        ),
      )
    : [];

  // ---------- Screen 5 handlers ----------
  const activeActorCard =
    ECOSYSTEM_ACTOR_CARDS.find((c) => c.id === selectedActorId) ?? ECOSYSTEM_ACTOR_CARDS[0];

  function handleCompleteLesson(destination: string) {
    setSaveError(null);
    startSaving(async () => {
      try {
        await completeKelas0Langkah2();
        router.push(destination);
      } catch {
        setSaveError("Gagal menyimpan progres. Coba klik tombol sekali lagi.");
      }
    });
  }

  return (
    <MotionConfig reducedMotion="user">
      <div className="screen lesson-screen">
        <LessonTopbar
          stepNumber={2}
          screen={screen}
          totalScreens={TOTAL_SCREENS}
          furthestScreen={furthestScreen}
          onGoToScreen={goToScreen}
        />

        <main className="lesson-main">
          <section className="lesson-stage" aria-label="Langkah 2: Siapa Bermain di Panggung Data?">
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
                    Sebelum mengenal para aktornya, periksa 3 berkas di meja kerja OPD ini. Pilih
                    berkas yang siap menjawab pertanyaan rapat pimpinan, lalu klik{" "}
                    <strong>Kirim ke Meja Rapat</strong>.
                  </p>

                  <div className="lesson-canvas">
                    <div
                      className={`meeting-screen${
                        s1Result ? (s1Result.passed ? " is-success" : " is-error") : " is-neutral"
                      }`}
                    >
                      <div className="task-context-bar">
                        <span className="task-context-badge">Tugas OPD</span>
                        <span className="task-context-text">{TASK_CONTEXT_S1}</span>
                      </div>

                      <div className="meeting-screen-head">
                        <span className="packet-monitor-title">Layar Rapat Pimpinan</span>
                        <motion.span
                          key={`s1-pill-${s1RunKey}`}
                          className={`packet-total-pill${
                            s1Result
                              ? s1Result.passed
                                ? " is-success"
                                : " is-error"
                              : " is-warn"
                          }`}
                          initial={{ scale: 0.92, opacity: 0.6 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ duration: 0.2 }}
                        >
                          <span className="packet-total-cap">
                            {s1Result ? s1Result.badgeLabel : "Menunggu berkas dipilih"}
                          </span>
                        </motion.span>
                      </div>

                      {s1Result ? (
                        <motion.div
                          key={`s1-body-${s1RunKey}`}
                          className={`meeting-outcome${s1Result.passed ? " is-success" : " is-error"}`}
                          initial={{ opacity: 0, y: 6 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.22 }}
                        >
                          <div className="meeting-metric-row">
                            <strong className="meeting-metric-val">{s1Result.headlineMetric}</strong>
                            <span className="meeting-metric-cap">{s1Result.headlineCaption}</span>
                          </div>
                          {s1Result.passed ? (
                            <div className="meeting-bar-wrap" aria-hidden="true">
                              <div className="meeting-bar-track">
                                <motion.div
                                  className="meeting-bar-fill"
                                  initial={{ width: "0%" }}
                                  animate={{ width: "87.5%" }}
                                  transition={{ duration: 0.45, ease: "easeOut" }}
                                />
                              </div>
                              <div className="meeting-contrast-row">
                                <span className="contrast-pill">Data = Fakta mentah</span>
                                <span className="contrast-arrow">→</span>
                                <span className="contrast-pill is-stat">
                                  Statistik = Ringkasan terolah
                                </span>
                              </div>
                            </div>
                          ) : null}
                        </motion.div>
                      ) : (
                        <div className="meeting-idle">
                          {selectedDoc ? (
                            <>
                              Berkas siap dikirim: <strong>{selectedDoc.title}</strong> (
                              {selectedDoc.sourceLabel})
                            </>
                          ) : (
                            "Pilih salah satu berkas di bawah untuk menguji apakah isinya sudah Statistik atau masih Data mentah."
                          )}
                        </div>
                      )}
                    </div>

                    <div className="doc-desk" role="group" aria-label="Pilihan berkas meja kerja OPD">
                      {DATA_VS_STAT_DOCS.map((doc) => {
                        const isSelected = s1Choice === doc.id;
                        const isPassedPick = Boolean(s1Result?.passed && isSelected);
                        const isFailedPick = Boolean(s1Result && !s1Result.passed && isSelected);
                        return (
                          <button
                            key={doc.id}
                            type="button"
                            className={`doc-card${isSelected ? " is-selected" : ""}${
                              isPassedPick ? " is-success" : ""
                            }${isFailedPick ? " is-error" : ""}`}
                            aria-pressed={isSelected}
                            disabled={Boolean(s1Result?.passed)}
                            onClick={() => handleSelectDoc(doc.id)}
                          >
                            <div className="doc-card-head">
                              <strong className="doc-card-title">{doc.title}</strong>
                              <span className="doc-card-src">{doc.sourceLabel}</span>
                            </div>
                            <ul className="doc-preview-lines">
                              {doc.previewLines.map((line) => (
                                <li key={line}>{line}</li>
                              ))}
                            </ul>
                          </button>
                        );
                      })}
                    </div>

                    {!s1Result?.passed ? (
                      <PipelineRunBar
                        canRun={s1Choice !== null}
                        isRunning={false}
                        runLabel="Kirim ke Meja Rapat"
                        onRun={handleSendMeetingDoc}
                      />
                    ) : null}
                  </div>

                  <AnimatePresence mode="wait">
                    {s1Result ? (
                      <PanduFeedback
                        key={`s1-fb-${s1RunKey}`}
                        mood={s1Result.passed ? "pointing" : "thinking"}
                        tone={s1Result.passed ? "success" : "alert"}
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
                    Agar data Posyandu menjadi statistik resmi daerah, tiga instansi berbagi peran.
                    Pasangkan setiap tugas ke instansi yang tepat, lalu klik{" "}
                    <strong>Uji Pembagian Peran</strong>.
                  </p>

                  <div className="lesson-canvas">
                    <div
                      className={`stage-status-bar${
                        s2Result ? (s2Result.passed ? " is-success" : " is-error") : ""
                      }`}
                    >
                      <div className="task-context-bar">
                        <span className="task-context-badge">Tugas OPD</span>
                        <span className="task-context-text">{TASK_CONTEXT_S2}</span>
                      </div>
                      {s2Result ? (
                        <motion.p
                          key={`s2-note-${s2RunKey}`}
                          className="stage-status-note"
                          initial={{ opacity: 0, y: 4 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ duration: 0.2 }}
                        >
                          {s2Result.bottleneckNote}
                        </motion.p>
                      ) : null}
                    </div>

                    <RoleBucketBoard
                      buckets={SCREEN_2_BUCKETS}
                      items={SCREEN_2_ITEMS}
                      placements={s2Placements}
                      mode="single"
                      selectedItemId={s2SelectedDuty}
                      locked={Boolean(s2Result?.passed)}
                      errorBucketIds={s2Result?.wrongActors ?? []}
                      errorItemIds={s2ErrorItemIds}
                      successAll={Boolean(s2Result?.passed)}
                      emptyPlaceholder="Belum ada tugas"
                      deckLabel="3 Tugas Pengelolaan Data"
                      boardLabel="Panggung 3 Peran Satu Data"
                      onSelectItem={(id) =>
                        setS2SelectedDuty((prev) => (prev === id ? null : id))
                      }
                      onAssignItem={handleAssignS2}
                      onRemoveItem={handleRemoveS2}
                    />

                    {!s2Result?.passed ? (
                      <PipelineRunBar
                        canRun={s2AllAssigned}
                        isRunning={false}
                        runLabel="Uji Pembagian Peran"
                        showReset={s2HasAny}
                        onRun={handleRunS2}
                        onReset={() => {
                          setS2Placements({
                            "himpun-metadata": null,
                            "periksa-rilis": null,
                            "bina-rekomendasi": null,
                          });
                          setS2SelectedDuty(SHUFFLED_DUTY_IDS[0]);
                          setS2Result(null);
                        }}
                      />
                    ) : null}
                  </div>

                  <AnimatePresence mode="wait">
                    {s2Result ? (
                      <PanduFeedback
                        key={`s2-fb-${s2RunKey}`}
                        mood={s2Result.passed ? "pointing" : "stop"}
                        tone={s2Result.passed ? "success" : "alert"}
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
                    Tiga permintaan koordinasi masuk di kantor hari ini. Arahkan setiap situasi ke
                    aktor Satu Data yang paling tepat menanganinya.
                  </p>

                  <div className="lesson-canvas">
                    <motion.div
                      key={currentCase.id}
                      className={`case-ticket${s3Solved ? " is-healed" : ""}`}
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.2 }}
                    >
                      <div className="symptom-head">
                        <div className="case-meta">
                          <span className="case-dept-pill">{currentCase.department}</span>
                          <span className="symptom-kicker">
                            Situasi {s3Index + 1} dari {OFFICE_CASES.length}
                          </span>
                        </div>
                        <span className={`symptom-status${s3Solved ? " is-healed" : " is-pending"}`}>
                          {s3Solved ? currentCase.resolvedTag : currentCase.pendingTag}
                        </span>
                      </div>
                      <p className="symptom-quote">&ldquo;{currentCase.situation}&rdquo;</p>
                    </motion.div>

                    <ActorSwitchboard
                      stations={ACTOR_STATIONS}
                      correctId={s3Solved ? currentCase.expectedActor : null}
                      wrongId={s3WrongActor}
                      wrongNonce={s3WrongNonce}
                      disabled={s3Solved}
                      onSelect={handleRouteCase}
                    />
                  </div>

                  <AnimatePresence mode="wait">
                    {s3Feedback ? (
                      <PanduFeedback
                        key={s3Solved ? `s3-ok-${s3Index}` : `s3-hint-${s3Index}-${s3WrongNonce}`}
                        mood={s3Solved ? "pointing" : "thinking"}
                        tone={s3Solved ? "success" : "insight"}
                        message={s3Feedback}
                        actionLabel={
                          s3Solved
                            ? s3Index < OFFICE_CASES.length - 1
                              ? "Situasi Berikutnya"
                              : "Lanjut ke Jenis Statistik"
                            : undefined
                        }
                        onAction={s3Solved ? handleNextCase : undefined}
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
                    Tidak semua angka menjadi tanggung jawab satu instansi saja. Kelompokkan 4
                    kegiatan ini ke jenis statistiknya, lalu klik <strong>Uji Pemetaan</strong>.
                  </p>

                  <div className="lesson-canvas">
                    <RoleBucketBoard
                      buckets={SCREEN_4_BUCKETS}
                      items={SCREEN_4_ITEMS}
                      placements={s4Placements}
                      mode="multi"
                      selectedItemId={s4SelectedItem}
                      locked={Boolean(s4Result?.passed)}
                      errorBucketIds={s4ErrorBucketIds}
                      errorItemIds={s4Result?.wrongItemIds ?? []}
                      successAll={Boolean(s4Result?.passed)}
                      emptyPlaceholder="Belum ada kartu"
                      deckLabel="4 Contoh Kegiatan Statistik"
                      boardLabel="Kelompok 3 Jenis Statistik"
                      onSelectItem={(id) =>
                        setS4SelectedItem((prev) => (prev === id ? null : id))
                      }
                      onAssignItem={handleAssignS4}
                      onRemoveItem={handleRemoveS4}
                    />

                    {!s4Result?.passed ? (
                      <PipelineRunBar
                        canRun={s4AllAssigned}
                        isRunning={false}
                        runLabel="Uji Pemetaan"
                        showReset={s4HasAny}
                        onRun={handleRunS4}
                        onReset={() => {
                          setS4Placements({
                            "kemiskinan-inflasi": null,
                            "posyandu-aktif": null,
                            "ruang-kelas": null,
                            "survei-kedai-kopi": null,
                          });
                          setS4SelectedItem(STATISTIC_ITEMS[0].id);
                          setS4Result(null);
                        }}
                      />
                    ) : null}
                  </div>

                  <AnimatePresence mode="wait">
                    {s4Result ? (
                      <PanduFeedback
                        key={`s4-fb-${s4RunKey}`}
                        mood={s4Result.passed ? "pointing" : "thinking"}
                        tone={s4Result.passed ? "success" : "insight"}
                        message={s4Result.feedback}
                        actionLabel={s4Result.passed ? "Lihat Peta Ekosistem" : undefined}
                        onAction={s4Result.passed ? () => goToScreen(5) : undefined}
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
                    Inilah peta lengkap <strong>panggung ekosistem Satu Data</strong> di daerah.
                    Ketuk tiap peran untuk meninjau tanggung jawab dan titik koordinasinya di Forum
                    SDI.
                  </p>

                  <div className="lesson-canvas">
                    <div className="eco-ribbon" aria-label="Transformasi Data menjadi Statistik">
                      <span className="contrast-pill">Data (Fakta mentah)</span>
                      <span className="contrast-arrow" aria-hidden="true">
                        →
                      </span>
                      <span className="contrast-pill">Proses GSBPM</span>
                      <span className="contrast-arrow" aria-hidden="true">
                        →
                      </span>
                      <span className="contrast-pill is-stat">Statistik (Siap keputusan)</span>
                    </div>

                    <div className="eco-stage-grid" role="group" aria-label="Tiga aktor ekosistem Satu Data">
                      {ECOSYSTEM_ACTOR_CARDS.map((card, idx) => {
                        const station = ACTOR_STATIONS.find((s) => s.id === card.id)!;
                        const isSelected = selectedActorId === card.id;
                        return (
                          <motion.button
                            key={card.id}
                            type="button"
                            className={`eco-actor-btn tone-${station.tone}${isSelected ? " is-selected" : ""}`}
                            aria-pressed={isSelected}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.22, delay: idx * 0.06 }}
                            onClick={() => setSelectedActorId(card.id)}
                          >
                            <div className="eco-actor-top">
                              <span className={`rm-bucket-icon tone-${station.tone}`} aria-hidden="true">
                                <ActorRoleIcon actor={card.id} />
                              </span>
                              <span className="rm-bucket-badge">{card.institution}</span>
                            </div>
                            <strong className="eco-actor-name">{card.roleLabel}</strong>
                            <span className="eco-scope-pill">{card.scopeBadge}</span>
                          </motion.button>
                        );
                      })}
                    </div>

                    <div className="eco-detail-panel" aria-live="polite">
                      <div className="eco-detail-head">
                        <strong>
                          {activeActorCard.roleLabel} ({activeActorCard.institution})
                        </strong>
                        <span className="eco-forum-tag">Forum SDI Kabupaten</span>
                      </div>
                      <p className="eco-detail-summary">{activeActorCard.summary}</p>
                      <p className="eco-detail-forum">
                        <strong>Koordinasi:</strong> {activeActorCard.forumTouchpoint}
                      </p>
                      <div className="eco-sdi-principles" role="group" aria-label="4 Prinsip Satu Data Indonesia">
                        <span className="eco-sdi-label">4 Prinsip SDI (ketuk untuk arti singkat):</span>
                        {SDI_PRINCIPLE_DETAILS.map((principle) => {
                          const isActive = selectedPrinciple.name === principle.name;
                          return (
                            <button
                              key={principle.name}
                              type="button"
                              className={`eco-principle-pill${isActive ? " is-active" : ""}`}
                              aria-pressed={isActive}
                              onClick={() => setSelectedPrinciple(principle)}
                            >
                              {principle.name}
                            </button>
                          );
                        })}
                      </div>
                      <p className="eco-principle-gloss" aria-live="polite">
                        <strong>{selectedPrinciple.name}:</strong> {selectedPrinciple.gloss}
                      </p>
                      <p className="eco-forum-note">{FORUM_SDI_NOTE}</p>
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
                      "Langkah 2 tuntas! Lanjut ke Langkah 3 untuk mengenal dua jalur pengumpulan data OPD: Kompromin vs Survei."
                    }
                    actionLabel={isSaving ? "Menyimpan..." : "Lanjut Langkah 3"}
                    actionDisabled={isSaving}
                    onAction={() => handleCompleteLesson("/belajar/kelas-0/langkah-3")}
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
