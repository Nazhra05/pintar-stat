"use client";

import Link from "next/link";
import { useState, useTransition } from "react";
import { saveModuleUnitProgressAction } from "@/app/belajar/[moduleId]/actions";
import { CaseWorkbench } from "@/components/learning/case-workbench";
import { DefectSpotterLab } from "@/components/learning/defect-spotter-lab";
import { FtFpFrFeedbackCard } from "@/components/learning/ft-fp-fr-feedback";
import { GlossaryTermTrigger } from "@/components/learning/glossary-term";
import {
  Gate1ToleranceSimulator,
  RomantikSimulator,
} from "@/components/learning/romantik-gate-simulator";
import { SdiWorkflowRibbon } from "@/components/learning/sdi-workflow-ribbon";
import { SimbatikAdjudicatorLab } from "@/components/learning/simbatik-adjudicator-lab";
import { SurveyPrecisionLab } from "@/components/learning/survey-precision-lab";
import { getCaseById } from "@/domain/learning/case-bank";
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
  className?: string;
}

interface ScaffoldingNotice {
  badge: string;
  hint: string;
}

function getScaffoldingForPathway(
  pathwayMode: string,
  unit: RunnerMicroSessionUnit,
): ScaffoldingNotice {
  if (pathwayMode === "intermediate") {
    return {
      badge: "Adaptasi State B: Tugas Pelengkapan",
      hint: unit.contohTerpandu.stateBHint,
    };
  }
  if (pathwayMode === "bypass") {
    return {
      badge: "Adaptasi State C: Jalur Audit & Referensi",
      hint: unit.contohTerpandu.stateCHint,
    };
  }
  return {
    badge: "Adaptasi State A: Contoh Terpandu Lengkap",
    hint: unit.contohTerpandu.stateAHint,
  };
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
  className,
}: ModuleRunnerProps) {
  const firstPendingIndex = moduleDef.units.findIndex(
    (unit) => !initialCompletedUnitIds.includes(unit.unitId),
  );
  const [activeIndex, setActiveIndex] = useState(
    firstPendingIndex === -1 ? 0 : firstPendingIndex,
  );
  const [completedUnitIds, setCompletedUnitIds] = useState<string[]>([
    ...initialCompletedUnitIds,
  ]);
  const [selectedQuickOptions, setSelectedQuickOptions] = useState<
    Record<string, string>
  >({});
  const [checkedQuickUnits, setCheckedQuickUnits] = useState<
    Record<string, boolean>
  >({});
  const [saveMessage, setSaveMessage] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const activeUnit = moduleDef.units[activeIndex] ?? moduleDef.units[0];
  const isActiveCompleted = completedUnitIds.includes(activeUnit.unitId);
  const completedCount = moduleDef.units.filter((unit) =>
    completedUnitIds.includes(unit.unitId),
  ).length;
  const totalUnits = moduleDef.units.length;
  const scaffolding = getScaffoldingForPathway(pathwayMode, activeUnit);
  const hasNextUnit = activeIndex < totalUnits - 1;
  const effectiveNextModuleId =
    moduleDef.nextModuleId ??
    (moduleDef.moduleId === "MOD-02" ? "MOD-03" : undefined);

  function handleSelectUnit(index: number) {
    setActiveIndex(index);
    setSaveMessage(null);
    setSaveError(null);
  }

  function handleCompleteUnit() {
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
          prev.includes(activeUnit.unitId) ? prev : [...prev, activeUnit.unitId],
        );
        setSaveMessage(
          `Unit ${activeUnit.unitNumber} tersimpan ke progres modul dan cadangan luring.`,
        );
      } catch (err) {
        setSaveError(
          err instanceof Error
            ? err.message
            : "Gagal menyimpan progres unit ke server.",
        );
      }
    });
  }

  function renderInteractiveEmbed(unit: RunnerMicroSessionUnit) {
    const embed = unit.terapanLab.embed;

    if (embed.kind === "romantik-simulator") {
      return (
        <RomantikSimulator
          initialUsesSampling={embed.initialUsesSampling}
          initialIsStrategicMetric={embed.initialIsStrategicMetric}
          initialCheckedIndah={embed.initialCheckedIndah}
        />
      );
    }

    if (embed.kind === "gate1-simulator") {
      return (
        <Gate1ToleranceSimulator
          initialMissingRatePercent={embed.initialMissingRatePercent}
          initialInvalidCodePercent={embed.initialInvalidCodePercent}
          initialHasSignOffApproval={embed.initialHasSignOffApproval}
        />
      );
    }

    if (embed.kind === "case-workbench") {
      const scenario = getCaseById(embed.caseId);
      return (
        <CaseWorkbench
          cases={[scenario]}
          initialCaseId={scenario.caseId}
        />
      );
    }

    if (embed.kind === "defect-spotter") {
      return <DefectSpotterLab />;
    }

    if (embed.kind === "survey-precision-lab") {
      return <SurveyPrecisionLab initialTab={embed.initialTab} />;
    }

    if (embed.kind === "simbatik-adjudicator-lab") {
      return <SimbatikAdjudicatorLab initialPart={embed.initialPart} />;
    }

    const chosenOptionId = selectedQuickOptions[unit.unitId] ?? "";
    const isChecked = Boolean(checkedQuickUnits[unit.unitId]);
    const chosenOption = embed.options.find((opt) => opt.id === chosenOptionId);
    const feedbackPayload = chosenOption?.isCorrect
      ? embed.correctFeedback
      : embed.incorrectFeedback;

    return (
      <div className="lui-quick-box">
        <p className="lui-quick-question">{embed.question}</p>

        <div className="lui-quick-options" role="radiogroup" aria-label={embed.question}>
          {embed.options.map((opt) => {
            const isSelected = chosenOptionId === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                className={`lui-quick-option${isSelected ? " is-selected" : ""}`}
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
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="lui-quick-actions">
          <button
            type="button"
            className="lui-primary-btn"
            disabled={!chosenOptionId}
            onClick={() =>
              setCheckedQuickUnits((prev) => ({
                ...prev,
                [unit.unitId]: true,
              }))
            }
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

  return (
    <div className={`lui-runner${className ? ` ${className}` : ""}`}>
      <SdiWorkflowRibbon
        activeStage={moduleDef.sdiStageTag}
        activeRail={activeUnit.activeRail}
        activeSubtask={activeUnit.sdiSubtask}
      />

      <header className="lui-module-hero">
        <div className="lui-module-hero-top">
          <div className="lui-module-hero-badges">
            <span className="lui-module-badge">
              {moduleDef.moduleId} ({moduleDef.estJp} JP)
            </span>
            <Link className="lui-catalog-back" href="/belajar">
              Katalog Modul
            </Link>
          </div>
          <span className="lui-progress-pill">
            Progres: {completedCount} dari {totalUnits} unit selesai
          </span>
        </div>

        <h1 className="lui-module-title">{moduleDef.title}</h1>
        <p className="lui-module-subtitle">{moduleDef.subtitle}</p>

        <div className="lui-meta-chips" aria-label="Indikator EPSS terkait">
          {moduleDef.epssCodes.map((code) => (
            <span key={code} className="lui-meta-chip">
              EPSS {code}
            </span>
          ))}
        </div>

        <nav className="lui-unit-nav" aria-label="Daftar unit mikropembelajaran">
          {moduleDef.units.map((unit, index) => {
            const isActive = index === activeIndex;
            const isDone = completedUnitIds.includes(unit.unitId);
            return (
              <button
                key={unit.unitId}
                type="button"
                aria-current={isActive ? "step" : undefined}
                className={`lui-unit-tab${isActive ? " is-active" : ""}${
                  isDone ? " is-done" : ""
                }`}
                onClick={() => handleSelectUnit(index)}
              >
                <span className="lui-unit-tab-num">Unit {unit.unitNumber}</span>
                <span className="lui-unit-tab-title">{unit.title}</span>
                <span className="lui-unit-tab-meta">
                  {isDone ? "Selesai" : `${unit.estMinutes} menit`}
                </span>
              </button>
            );
          })}
        </nav>
      </header>

      <article
        className="lui-unit-article"
        aria-label={`Unit ${activeUnit.unitNumber}: ${activeUnit.title}`}
      >
        <div className="lui-unit-head">
          <div>
            <span className="lui-sim-kicker lui-sim-kicker--sky">
              Sesi Mikro {activeUnit.unitNumber} ({activeUnit.estMinutes} Menit)
            </span>
            <h2 className="lui-unit-title">{activeUnit.title}</h2>
          </div>
          <span className="lui-scaffold-pill">{scaffolding.badge}</span>
        </div>

        {/* Beat 1: Masalah Nyata */}
        <section className="lui-beat-card" aria-label="1. Masalah Nyata">
          <div className="lui-beat-head">
            <span className="lui-beat-step">Langkah 1: Masalah Nyata</span>
            <h3 className="lui-beat-title">{activeUnit.masalahNyata.headline}</h3>
          </div>
          <p className="lui-beat-body">{activeUnit.masalahNyata.narrative}</p>

          {activeUnit.glossaryTerms.length > 0 ? (
            <div className="lui-glossary-strip" aria-label="Istilah kunci sesi ini">
              <span className="lui-glossary-strip-label">Istilah kunci:</span>
              {activeUnit.glossaryTerms.map((item) => (
                <GlossaryTermTrigger
                  key={item.term}
                  termId={item.termId}
                  term={item.term}
                />
              ))}
            </div>
          ) : null}
        </section>

        {/* Beat 2: Contoh Terpandu */}
        <section className="lui-beat-card" aria-label="2. Contoh Terpandu">
          <div className="lui-beat-head">
            <span className="lui-beat-step">Langkah 2: Contoh Terpandu</span>
            <h3 className="lui-beat-title">{activeUnit.contohTerpandu.title}</h3>
          </div>
          <p className="lui-scaffold-note">{scaffolding.hint}</p>
          <ul className="lui-sim-list">
            {activeUnit.contohTerpandu.keyPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        </section>

        {/* Beat 3: Deteksi Cacat / Terapan */}
        <section
          className="lui-beat-card lui-beat-card--lab"
          aria-label="3. Deteksi Cacat dan Terapan"
        >
          <div className="lui-beat-head">
            <span className="lui-beat-step">Langkah 3: Deteksi Cacat & Terapan</span>
            <h3 className="lui-beat-title">{activeUnit.terapanLab.title}</h3>
          </div>
          <p className="lui-beat-body">{activeUnit.terapanLab.instruction}</p>
          {renderInteractiveEmbed(activeUnit)}
        </section>

        {/* Beat 4: Aksi JA */}
        {moduleDef.moduleId === "MOD-04" ? (
          <aside className="lui-return-loop" aria-label="Siklus Umpan Balik Non-Linear ke Tahap 2">
            <div className="lui-return-loop-copy">
              <span className="lui-sim-kicker lui-sim-kicker--yellow">
                Alur Non-Linear GSBPM (Cegah M-12)
              </span>
              <p className="lui-return-loop-text">
                Jika verifikasi Tahap 4 menemukan unit pelapor masih kosong atau berstatus
                SUSULAN_TERTUNDA, tahan rilis dan putar kembali ke Tahap 2 untuk menutup audit
                kelengkapan unit 4.4.
              </p>
            </div>
            <Link className="lui-secondary-btn" href="/belajar/MOD-02">
              <svg width={16} height={16} viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M9 14 4 9l5-5M4 9h10.5a5.5 5.5 0 0 1 0 11H11"
                  stroke="currentColor"
                  strokeWidth={2}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Putar Kembali ke Tahap 2 (MOD-02)</span>
            </Link>
          </aside>
        ) : null}

        <section
          className="lui-beat-card lui-beat-card--ja"
          aria-label="4. Aksi Alat Bantu Kerja"
        >
          <div className="lui-beat-head">
            <span className="lui-beat-step">
              Langkah 4: Aksi {activeUnit.aksiJa.jobAidCode}
            </span>
            <h3 className="lui-beat-title">{activeUnit.aksiJa.title}</h3>
          </div>
          <ul className="lui-sim-list">
            {activeUnit.aksiJa.checklistSteps.map((step) => (
              <li key={step}>{step}</li>
            ))}
          </ul>
          <p className="lui-sim-note">
            <strong>Penamaan arsip OPD:</strong>{" "}
            <code>{activeUnit.aksiJa.archiveNameTemplate}</code>
          </p>

          <div className="lui-unit-footer">
            <Link className="lui-ja-link" href="/alat-bantu">
              <span>Buka {activeUnit.aksiJa.jobAidCode} di Alat Bantu</span>
              <svg width={15} height={15} viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M7 17 17 7M9 7h8v8"
                  stroke="currentColor"
                  strokeWidth={2.1}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>

            <button
              type="button"
              className={`lui-primary-btn${isActiveCompleted ? " is-completed" : ""}`}
              disabled={isPending}
              onClick={handleCompleteUnit}
            >
              {isPending
                ? "Menyimpan..."
                : isActiveCompleted
                  ? "Unit Sudah Selesai (Simpan Ulang)"
                  : "Tandai Unit Selesai"}
            </button>

            {hasNextUnit ? (
              <button
                type="button"
                className="lui-secondary-btn"
                onClick={() => handleSelectUnit(activeIndex + 1)}
              >
                Lanjut ke Unit {activeUnit.unitNumber + 1}
              </button>
            ) : effectiveNextModuleId ? (
              <Link
                className="lui-secondary-btn"
                href={`/belajar/${effectiveNextModuleId}`}
              >
                Lanjut ke {effectiveNextModuleId}
              </Link>
            ) : (
              <Link className="lui-secondary-btn" href="/belajar">
                Kembali ke Katalog Modul
              </Link>
            )}
          </div>

          {saveMessage ? (
            <p className="lui-status-msg is-ok" role="status">
              {saveMessage}
            </p>
          ) : null}
          {saveError ? (
            <p className="lui-status-msg is-err" role="alert">
              {saveError}
            </p>
          ) : null}
        </section>
      </article>
    </div>
  );
}
