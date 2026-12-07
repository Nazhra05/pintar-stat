"use client";

import Link from "next/link";
import { useEffect, useMemo, useState, useTransition } from "react";
import {
  submitSpacedDrillAnswerAction,
  type SerializedSpacedScheduleEntry,
} from "@/app/belajar/penyegaran/actions";
import { FtFpFrFeedbackCard } from "@/components/learning/ft-fp-fr-feedback";
import { SdiWorkflowRibbon } from "@/components/learning/sdi-workflow-ribbon";
import {
  evaluateSpacedDrillAnswer,
  getSpacedDrillById,
  selectPendingSpacedTray,
  SPACED_DRILLS,
  WAVE_LABELS,
  WAVE_ORDER,
  type DrillOptionKey,
  type SpacedDrillEvaluation,
  type SpacedScheduleEntry,
  type SpacedWave,
} from "@/domain/assessment/spaced-retrieval";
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

type WaveFilter = "DUE" | SpacedWave;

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
  const [waveFilter, setWaveFilter] = useState<WaveFilter>("DUE");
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

  const visibleEntries = useMemo(() => {
    if (waveFilter === "DUE") {
      const dueIds = new Set(tray.dueItems.map((item) => item.itemId));
      const pinnedEntries = domainEntries.filter(
        (item) =>
          !dueIds.has(item.itemId) &&
          item.itemId in evaluations &&
          !dismissedIds[item.itemId],
      );
      const activeDueEntries = [...pinnedEntries, ...tray.dueItems];
      if (activeDueEntries.length > 0) {
        return activeDueEntries;
      }
      return domainEntries;
    }
    return domainEntries.filter((item) => item.wave === waveFilter);
  }, [dismissedIds, domainEntries, evaluations, tray.dueItems, waveFilter]);

  function handleWaveFilterChange(nextFilter: WaveFilter) {
    if (nextFilter !== waveFilter) {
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
      setWaveFilter(nextFilter);
    }
  }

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
            ? `Butir ${entry.itemId} tersimpan selesai tanpa mengubah progres sebelumnya.`
            : `Butir ${entry.itemId} dijadwalkan ulang ke gelombang berikutnya bersama rujukan ${res.linkedJobAid}.`,
        );
      } catch {
        setSyncNotice(
          `Jawaban ${entry.itemId} tersimpan di peramban (mode luring) dan akan sinkron saat terhubung kembali.`,
        );
      }
    });
  }

  return (
    <div className="lui-sr-shell">
      <SdiWorkflowRibbon
        activeStage="Stage 4"
        activeRail="both"
        activeSubtask="Penyegaran Berjarak IP-06 (Hari 0, +7, +21, +60)"
      />

      <section
        className="lui-sr-stage"
        aria-label="Antrean Penyegaran Berjarak Non-Punitif"
      >
        <div className="lui-sr-head">
          <div className="lui-sr-title-block">
            <div className="lui-catalog-kicker-row">
              <span className="lui-module-badge">{tray.trayLabel}</span>
              <span className="lui-meta-chip">{opdName}</span>
              <span className="lui-progress-pill">
                {tray.completedCount} dari {tray.totalCount} butir tuntas
              </span>
            </div>
            <h1 className="lui-catalog-title">
              Penyegaran Terapan 24 Butir (IP-06)
            </h1>
            <p className="lui-catalog-desc">
              Latihan singkat lintas Kompromin, Survei, Produksi, Privasi, dan Tata Kelola untuk
              menjaga ketahanan ingatan kerja pada Hari 0, +7, +21, dan +60 tanpa tekanan waktu.
            </p>
          </div>

          <div className="lui-quick-actions">
            <Link className="lui-secondary-btn" href="/belajar">
              Kembali ke Katalog
            </Link>
            <Link className="lui-primary-btn" href="/belajar/kapston">
              Buka Audit Kapston Tier 3A
            </Link>
          </div>
        </div>

        <p className="lui-sr-calm-note" role="note">
          Aturan Non-Punitif Anti-Rangkap Tugas: apabila ada hari terlewat ({tray.overdueCount}{" "}
          kartu menunggu), progres yang sudah selesai tetap utuh, modul tidak pernah dikunci, dan
          tidak ada hitungan beruntun atau jam hitung mundur.
          {flaggedMisconceptions.length > 0
            ? ` Miskonsepsi prioritas dari MOD-00 (${flaggedMisconceptions.join(", ")}) ditempatkan di awal antrean.`
            : ""}
        </p>

        {syncNotice ? (
          <p className="lui-status-msg is-ok" role="status">
            {syncNotice}
          </p>
        ) : null}

        <div
          className="lui-sr-filter-row"
          role="tablist"
          aria-label="Filter gelombang penyegaran"
        >
          <button
            type="button"
            role="tab"
            aria-selected={waveFilter === "DUE"}
            className={`lui-sr-filter-pill${waveFilter === "DUE" ? " is-active" : ""}`}
            onClick={() => handleWaveFilterChange("DUE")}
          >
            {tray.dueItems.length > 0
              ? `Penyegaran Menunggu (${tray.dueItems.length})`
              : "Semua 24 Butir"}
          </button>

          {WAVE_ORDER.map((wave) => {
            const count = SPACED_DRILLS.filter((d) => d.wave === wave).length;
            return (
              <button
                key={wave}
                type="button"
                role="tab"
                aria-selected={waveFilter === wave}
                className={`lui-sr-filter-pill${waveFilter === wave ? " is-active" : ""}`}
                onClick={() => handleWaveFilterChange(wave)}
              >
                {WAVE_LABELS[wave]} ({count})
              </button>
            );
          })}
        </div>

        <div className="lui-slot-list">
          {visibleEntries.map((entry) => {
            const drill = getSpacedDrillById(entry.itemId);
            if (!drill) return null;
            const chosen = selectedOptions[entry.itemId];
            const latestEval = evaluations[entry.itemId];
            const isRemediated = entry.remediatedAt !== null;

            return (
              <article
                key={entry.itemId}
                className="lui-sr-card"
                aria-label={`${drill.drillId} ${drill.title}`}
              >
                <div className="lui-sr-card-meta">
                  <div className="lui-catalog-kicker-row">
                    <span className="lui-sim-kicker lui-sim-kicker--yellow">
                      {drill.drillId}
                    </span>
                    <span className="lui-meta-chip">{WAVE_LABELS[entry.wave]}</span>
                    <span className="lui-meta-chip">
                      {drill.category.workflow} / {drill.category.focus}
                    </span>
                    <span className="lui-meta-chip">
                      {drill.misconceptionTag} ({drill.epssCodes.join(", ")})
                    </span>
                  </div>
                  <div className="lui-catalog-kicker-row">
                    {entry.requeueCount > 0 ? (
                      <span className="lui-track-pill is-survey">
                        Diulang ke gelombang berikutnya ({entry.requeueCount}x)
                      </span>
                    ) : null}
                    <span
                      className={`lui-state-pill ${isRemediated ? "is-done" : "is-pending"}`}
                    >
                      {isRemediated ? "Tuntas" : "Menunggu"}
                    </span>
                  </div>
                </div>

                <h2 className="lui-sim-title">{drill.title}</h2>
                <p className="lui-sr-prompt">{drill.prompt}</p>

                <div
                  className="lui-quick-options"
                  role="radiogroup"
                  aria-label={`Pilihan jawaban ${drill.drillId}`}
                >
                  {drill.options.map((opt) => {
                    const isSelected = chosen === opt.key;
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        className={`lui-quick-option${isSelected ? " is-selected" : ""}`}
                        onClick={() =>
                          setSelectedOptions((prev) => ({
                            ...prev,
                            [entry.itemId]: opt.key,
                          }))
                        }
                      >
                        <strong>{opt.key}.</strong>
                        <span>{opt.label}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="lui-quick-actions">
                  <button
                    type="button"
                    className="lui-primary-btn"
                    disabled={!chosen || isPending}
                    onClick={() => handleSubmitDrill(entry)}
                  >
                    Periksa Jawaban
                  </button>
                  <Link className="lui-secondary-btn" href="/alat-bantu">
                    Rujukan {drill.linkedJobAid}
                  </Link>
                </div>

                {latestEval && !dismissedIds[entry.itemId] ? (
                  <>
                    <FtFpFrFeedbackCard
                      payload={latestEval.feedback}
                      jobAidCode={latestEval.linkedJobAid}
                      jobAidHref="/alat-bantu"
                    />
                    <div className="lui-quick-actions">
                      <button
                        type="button"
                        className="lui-secondary-btn"
                        onClick={() =>
                          setDismissedIds((prev) => ({
                            ...prev,
                            [entry.itemId]: true,
                          }))
                        }
                      >
                        Lanjut / Sembunyikan
                      </button>
                    </div>
                  </>
                ) : null}
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
