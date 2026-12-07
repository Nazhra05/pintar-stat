"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState, useTransition } from "react";
import {
  submitSpacedDrillAnswerAction,
  type SerializedSpacedScheduleEntry,
} from "@/app/belajar/penyegaran/actions";
import { FtFpFrFeedbackCard } from "@/components/learning/ft-fp-fr-feedback";
import { FocusHeader } from "@/components/shell/focus-header";
import {
  evaluateSpacedDrillAnswer,
  getSpacedDrillById,
  selectPendingSpacedTray,
  WAVE_ORDER,
  type DrillDomainFocus,
  type DrillOptionKey,
  type SpacedDrillEvaluation,
  type SpacedScheduleEntry,
  type SpacedWave,
} from "@/domain/assessment/spaced-retrieval";
import {
  getMisconceptionDisplay,
  PLAIN_UI_COPY,
} from "@/domain/curriculum/display-copy";
import {
  createLocalLearningStore,
  type OfflineSpacedRetrievalEntry,
} from "@/infrastructure/offline/local-store";
import "./learning-ui.css";

export interface SpacedRetrievalRunnerProps {
  initialSchedule: SerializedSpacedScheduleEntry[];
  flaggedMisconceptions: string[];
  opdName: string;
}

type DeckMode = "due" | "all";
type IntervalFilter = "ALL" | SpacedWave;

const PLAIN_WAVE_LABELS: Readonly<Record<SpacedWave, string>> = {
  H0: "Penguatan Awal",
  H7: "Pengingat Hari +7",
  H21: "Pengingat Hari +21",
  H60: "Pengingat Hari +60",
};

const PLAIN_FOCUS_LABELS: Readonly<Record<DrillDomainFocus, string>> = {
  Production: "Tabel & Standar Data",
  Privacy: "Privasi Data",
  Governance: "Tata Kelola Data",
};

function toDomainEntry(entry: SerializedSpacedScheduleEntry): SpacedScheduleEntry {
  return {
    itemId: entry.itemId,
    wave: entry.wave,
    dueAt: new Date(entry.dueAtIso),
    lastResult: entry.lastResult,
    remediatedAt: entry.remediatedAtIso ? new Date(entry.remediatedAtIso) : null,
    requeueCount: entry.requeueCount,
  };
}

function toSerializedEntry(entry: SpacedScheduleEntry): SerializedSpacedScheduleEntry {
  return {
    itemId: entry.itemId,
    wave: entry.wave,
    dueAtIso: entry.dueAt.toISOString(),
    lastResult: entry.lastResult,
    remediatedAtIso: entry.remediatedAt ? entry.remediatedAt.toISOString() : null,
    requeueCount: entry.requeueCount,
  };
}

function toOfflineEntry(entry: SerializedSpacedScheduleEntry): OfflineSpacedRetrievalEntry {
  return {
    itemId: entry.itemId,
    wave: entry.wave,
    dueAt: entry.dueAtIso,
    lastResult: entry.lastResult,
    remediatedAt: entry.remediatedAtIso,
    requeueCount: entry.requeueCount,
  };
}

export function SpacedRetrievalRunner({
  initialSchedule,
  flaggedMisconceptions,
  opdName,
}: SpacedRetrievalRunnerProps) {
  const [entries, setEntries] = useState<SerializedSpacedScheduleEntry[]>(initialSchedule);
  const [deckMode, setDeckMode] = useState<DeckMode>("due");
  const [intervalFilter, setIntervalFilter] = useState<IntervalFilter>("ALL");
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [selectedOptions, setSelectedOptions] = useState<Record<string, DrillOptionKey>>({});
  const [evaluations, setEvaluations] = useState<Record<string, SpacedDrillEvaluation>>({});
  const [dismissedIds, setDismissedIds] = useState<Record<string, true>>({});
  const [syncNotice, setSyncNotice] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    try {
      const store = createLocalLearningStore(window.localStorage);
      const saved = store.load();
      if (saved.spacedRetrievalQueue.length === 0) {
        store.save({
          ...saved,
          spacedRetrievalQueue: initialSchedule.map(toOfflineEntry),
        });
      }
    } catch {
      // Ignore storage availability errors
    }
  }, [initialSchedule]);

  const domainEntries = useMemo(() => entries.map(toDomainEntry), [entries]);
  const tray = useMemo(
    () => selectPendingSpacedTray(domainEntries, new Date()),
    [domainEntries],
  );

  const dueQueue = useMemo(() => {
    const dueIds = new Set(tray.dueItems.map((item) => item.itemId));
    const pinnedEntries = domainEntries.filter(
      (item) =>
        !dueIds.has(item.itemId) &&
        item.itemId in evaluations &&
        !dismissedIds[item.itemId],
    );
    return [...pinnedEntries, ...tray.dueItems];
  }, [dismissedIds, domainEntries, evaluations, tray.dueItems]);

  const browseDeck = useMemo(() => {
    if (intervalFilter === "ALL") {
      return domainEntries;
    }
    return domainEntries.filter((item) => item.wave === intervalFilter);
  }, [domainEntries, intervalFilter]);

  const activeDeck = deckMode === "due" ? dueQueue : browseDeck;
  const safeIndex =
    activeDeck.length > 0 ? Math.min(activeIndex, activeDeck.length - 1) : 0;
  const activeEntry = activeDeck[safeIndex] ?? null;
  const activeDrill = activeEntry ? getSpacedDrillById(activeEntry.itemId) : null;
  const activeChosen = activeEntry ? selectedOptions[activeEntry.itemId] : undefined;
  const activeEval =
    activeEntry && !dismissedIds[activeEntry.itemId]
      ? evaluations[activeEntry.itemId]
      : undefined;

  const priorityTopics = useMemo(
    () =>
      flaggedMisconceptions
        .slice(0, 2)
        .map((code) => getMisconceptionDisplay(code).topicLabel),
    [flaggedMisconceptions],
  );

  function persistOfflineEntry(updated: SerializedSpacedScheduleEntry) {
    try {
      const store = createLocalLearningStore(window.localStorage);
      const current = store.load();
      const nextQueue = current.spacedRetrievalQueue.filter(
        (item) => item.itemId !== updated.itemId,
      );
      nextQueue.push(toOfflineEntry(updated));
      store.save({
        ...current,
        spacedRetrievalQueue: nextQueue,
      });
    } catch {
      // Ignore storage errors
    }
  }

  function handleSwitchDeckMode(nextMode: DeckMode) {
    if (nextMode === deckMode) return;
    if (nextMode === "due") {
      const evalIds = Object.keys(evaluations);
      if (evalIds.length > 0) {
        setDismissedIds((prev) => {
          const next = { ...prev };
          for (const id of evalIds) {
            next[id] = true;
          }
          return next;
        });
      }
    }
    setDeckMode(nextMode);
    setActiveIndex(0);
    setSyncNotice(null);
  }

  function handleIntervalFilterChange(nextFilter: IntervalFilter) {
    setIntervalFilter(nextFilter);
    setActiveIndex(0);
  }

  function handleSubmitDrill(entry: SpacedScheduleEntry) {
    const chosen = selectedOptions[entry.itemId];
    if (!chosen) return;

    const now = new Date();
    const localEval = evaluateSpacedDrillAnswer(entry, entry.itemId, chosen, now);
    const localSerialized = toSerializedEntry(localEval.updatedItem);

    setEvaluations((prev) => ({
      ...prev,
      [entry.itemId]: localEval,
    }));
    setDismissedIds((prev) => {
      if (!prev[entry.itemId]) return prev;
      const next = { ...prev };
      delete next[entry.itemId];
      return next;
    });
    setEntries((prev) =>
      prev.map((item) =>
        item.itemId === entry.itemId ? localSerialized : item,
      ),
    );
    persistOfflineEntry(localSerialized);

    startTransition(async () => {
      try {
        const res = await submitSpacedDrillAnswerAction({
          drillId: entry.itemId,
          chosenOptionKey: chosen,
          currentWave: entry.wave,
          currentDueAtIso: entry.dueAt.toISOString(),
          currentRequeueCount: entry.requeueCount,
        });
        setEntries((prev) =>
          prev.map((item) =>
            item.itemId === res.updatedItem.itemId ? res.updatedItem : item,
          ),
        );
        persistOfflineEntry(res.updatedItem);
        setSyncNotice(
          res.isCorrect
            ? "Jawaban tersimpan. Progres yang sudah selesai tetap utuh."
            : "Kartu ini dijadwalkan ulang pada pengingat berikutnya agar semakin mantap.",
        );
      } catch {
        setSyncNotice(
          "Jawaban tersimpan di perangkat ini (mode luring) dan akan sinkron saat terhubung kembali.",
        );
      }
    });
  }

  function handleNextCard() {
    if (!activeEntry) return;
    setSyncNotice(null);

    if (deckMode === "due") {
      setDismissedIds((prev) => ({
        ...prev,
        [activeEntry.itemId]: true,
      }));
      setActiveIndex(0);
      return;
    }

    if (safeIndex + 1 < activeDeck.length) {
      setActiveIndex(safeIndex + 1);
    } else {
      setActiveIndex(0);
    }
  }

  function handlePrevCard() {
    setSyncNotice(null);
    setActiveIndex((prev) => Math.max(0, prev - 1));
  }

  const isDueDone = deckMode === "due" && activeDeck.length === 0;
  const focusStepLabel = isDueDone
    ? "Semua pengingat selesai"
    : `Kartu ${safeIndex + 1} dari ${activeDeck.length}`;

  return (
    <div className="ps-player-shell">
      <FocusHeader
        backHref="/beranda"
        backLabel="Keluar"
        currentStep={isDueDone ? 1 : safeIndex + 1}
        totalSteps={isDueDone ? 1 : activeDeck.length}
        stepLabel={focusStepLabel}
      />

      <main className="ps-sr-main" aria-label={PLAIN_UI_COPY.refresherTitle}>
        <div className="ps-sr-top-bar">
          <div className="ps-sr-heading">
            <span className="ps-pill ps-pill--sky">LATIHAN 2 MENIT</span>
            <h1 className="ps-sr-title">Latihan Singkat Pengingat</h1>
            <p className="ps-sr-sub">
              {opdName}. Jawab satu kartu kasus tanpa batas waktu dan tanpa pengurangan progres
              jika ada hari yang terlewat.
            </p>
          </div>

          <div
            className="ps-seg-tabs"
            role="tablist"
            aria-label="Mode kartu latihan pengingat"
          >
            <button
              type="button"
              role="tab"
              aria-selected={deckMode === "due"}
              className="ps-seg-tab"
              onClick={() => handleSwitchDeckMode("due")}
            >
              Siap Dijawab ({dueQueue.length})
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={deckMode === "all"}
              className="ps-seg-tab"
              onClick={() => handleSwitchDeckMode("all")}
            >
              Semua Kartu ({domainEntries.length})
            </button>
          </div>
        </div>

        {deckMode === "all" ? (
          <div
            className="ps-sr-wave-chips"
            role="group"
            aria-label="Pilih kelompok jadwal pengingat"
          >
            <button
              type="button"
              className={`ps-sr-chip${intervalFilter === "ALL" ? " is-active" : ""}`}
              aria-pressed={intervalFilter === "ALL"}
              onClick={() => handleIntervalFilterChange("ALL")}
            >
              Semua ({domainEntries.length})
            </button>
            {WAVE_ORDER.map((wave) => {
              const count = domainEntries.filter((d) => d.wave === wave).length;
              return (
                <button
                  key={wave}
                  type="button"
                  className={`ps-sr-chip${intervalFilter === wave ? " is-active" : ""}`}
                  aria-pressed={intervalFilter === wave}
                  onClick={() => handleIntervalFilterChange(wave)}
                >
                  {PLAIN_WAVE_LABELS[wave]} ({count})
                </button>
              );
            })}
          </div>
        ) : null}

        {priorityTopics.length > 0 && !isDueDone ? (
          <p className="ps-sr-priority-note" role="note">
            Kartu prioritas yang ditempatkan di awal: {priorityTopics.join(" dan ")}.
          </p>
        ) : null}

        {syncNotice ? (
          <p className="ps-player-status is-ok" role="status">
            {syncNotice}
          </p>
        ) : null}

        <section className="ps-stage ps-sr-stage">
          {isDueDone ? (
            <div className="ps-complete-card ps-sr-done-card">
              <div className="ps-sr-jojo-pod">
                <Image
                  src="/karakter/jojo-tablet.webp"
                  alt=""
                  width={120}
                  height={150}
                  className="ps-sr-jojo-img"
                  unoptimized
                />
              </div>

              <span className="ps-pill ps-pill--lime">ANTREAN SELESAI</span>
              <h2 className="ps-sr-done-title">SEMUA PENGINGAT SUDAH SELESAI</h2>
              <p className="ps-complete-summary">
                Tidak ada kartu yang menunggu hari ini. Jadwal berikutnya akan muncul otomatis
                tanpa denda atau pengurangan progres jika Anda sedang sibuk.
              </p>
              <p className="ps-complete-meta">
                {tray.completedCount} dari {tray.totalCount} kartu tercatat tuntas pada perangkat ini.
              </p>

              <div className="ps-complete-actions">
                <Link className="ps-btn" href="/beranda">
                  Kembali ke Beranda
                </Link>
                <button
                  type="button"
                  className="ps-btn ps-btn--secondary"
                  onClick={() => handleSwitchDeckMode("all")}
                >
                  Lihat Semua {domainEntries.length} Kartu
                </button>
              </div>
            </div>
          ) : activeEntry && activeDrill ? (
            <article
              key={activeEntry.itemId}
              className="ps-flashcard"
              aria-label={activeDrill.title}
            >
              <div className="ps-flashcard-meta">
                <div className="ps-flashcard-pills">
                  <span className="ps-pill ps-pill--sky">
                    {PLAIN_FOCUS_LABELS[activeDrill.category.focus]}
                  </span>
                  <span className="ps-pill ps-pill--soft">
                    {PLAIN_WAVE_LABELS[activeEntry.wave]}
                  </span>
                </div>

                <span
                  className={`ps-pill ${
                    activeEntry.remediatedAt !== null ? "ps-pill--lime" : "ps-pill--soft"
                  }`}
                >
                  {activeEntry.remediatedAt !== null ? "Selesai" : `Kartu ${safeIndex + 1}/${activeDeck.length}`}
                </span>
              </div>

              <h2 className="ps-flashcard-title">{activeDrill.title}</h2>
              <p className="ps-flashcard-prompt">{activeDrill.prompt}</p>

              <div
                className="ps-quick-options"
                role="radiogroup"
                aria-label={`Pilihan jawaban ${activeDrill.title}`}
              >
                {activeDrill.options.map((opt) => {
                  const isSelected = activeChosen === opt.key;
                  return (
                    <button
                      key={opt.key}
                      type="button"
                      role="radio"
                      aria-checked={isSelected}
                      className={`ps-player-option${isSelected ? " is-selected" : ""}`}
                      onClick={() =>
                        setSelectedOptions((prev) => ({
                          ...prev,
                          [activeEntry.itemId]: opt.key,
                        }))
                      }
                    >
                      <span className="ps-player-option-key">{opt.key}</span>
                      <span className="ps-player-option-label">{opt.label}</span>
                    </button>
                  );
                })}
              </div>

              {!activeEval ? (
                <div className="ps-flashcard-actions">
                  {deckMode === "all" && safeIndex > 0 ? (
                    <button
                      type="button"
                      className="ps-btn ps-btn--secondary"
                      onClick={handlePrevCard}
                    >
                      ← Sebelumnya
                    </button>
                  ) : null}
                  <button
                    type="button"
                    className="ps-btn ps-flashcard-submit"
                    disabled={!activeChosen || isPending}
                    onClick={() => handleSubmitDrill(activeEntry)}
                  >
                    {isPending ? "Memeriksa..." : "Periksa Jawaban"}
                  </button>
                  {deckMode === "all" && safeIndex + 1 < activeDeck.length ? (
                    <button
                      type="button"
                      className="ps-btn ps-btn--secondary"
                      onClick={handleNextCard}
                    >
                      Lewati →
                    </button>
                  ) : null}
                </div>
              ) : (
                <div className="ps-flashcard-feedback-wrap">
                  <FtFpFrFeedbackCard
                    payload={activeEval.feedback}
                    jobAidHref="/alat-bantu"
                  />
                  <div className="ps-flashcard-actions">
                    <Link className="ps-btn ps-btn--secondary" href="/alat-bantu">
                      Buka Panduan Terkait
                    </Link>
                    <button
                      type="button"
                      className="ps-btn ps-flashcard-submit"
                      onClick={handleNextCard}
                    >
                      {deckMode === "due" && activeDeck.length <= 1
                        ? "Selesaikan Antrean →"
                        : "Kartu Berikutnya →"}
                    </button>
                  </div>
                </div>
              )}

              <details className="ps-tech-ref">
                <summary>{PLAIN_UI_COPY.techRefSummary}</summary>
                <div className="ps-tech-ref-body">
                  <p>
                    <strong>Indikator EPSS terkait:</strong> {activeDrill.epssCodes.join(", ")}
                  </p>
                  <p>
                    <strong>Fokus penguatan:</strong>{" "}
                    {getMisconceptionDisplay(activeDrill.misconceptionTag).topicLabel}
                  </p>
                </div>
              </details>
            </article>
          ) : null}
        </section>
      </main>
    </div>
  );
}
