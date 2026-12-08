import Link from "next/link";
import { getModuleDisplay } from "@/domain/curriculum/display-copy";
import type { RunnerModuleDefinition } from "@/components/learning/module-runner";
import "./learning-ui.css";

export type StageStepStatus = "done" | "current" | "upcoming";

export interface StageStepUnitInput {
  unitId: string;
  unitNumber: number;
  title: string;
  estMinutes: number;
}

export interface StageStepMapItem {
  unitId: string;
  stepNumber: number;
  paddedNumber: string;
  title: string;
  estMinutes: number;
  status: StageStepStatus;
  href: string;
}

export interface StageStepMapResult {
  items: StageStepMapItem[];
  doneCount: number;
  totalCount: number;
  nextUnitId: string | null;
  nextStepNumber: number | null;
  isStageComplete: boolean;
}

function deriveModuleIdFromUnitId(unitId: string): string {
  const match = /^([A-Za-z]+-\d+)-U\d+$/i.exec(unitId.trim());
  if (match) {
    return match[1].toUpperCase();
  }
  const stripped = unitId.replace(/-U\d+$/i, "");
  return stripped || unitId;
}

/**
 * Pure state resolver for Stage Step Map (/belajar/[moduleId]).
 * Marks completed steps as "done", the first incomplete step as "current",
 * and subsequent incomplete steps as "upcoming".
 */
export function buildStageStepMapItems(
  units: readonly StageStepUnitInput[],
  completedUnitIds: readonly string[],
  moduleId?: string,
): StageStepMapResult {
  const completedSet = new Set(completedUnitIds);
  let foundCurrent = false;
  let doneCount = 0;
  let nextUnitId: string | null = null;
  let nextStepNumber: number | null = null;

  const items: StageStepMapItem[] = units.map((unit, index) => {
    const stepNumber = unit.unitNumber ?? index + 1;
    const paddedNumber = String(stepNumber).padStart(2, "0");
    const resolvedModuleId = moduleId ?? deriveModuleIdFromUnitId(unit.unitId);
    const href = `/belajar/${resolvedModuleId}/${unit.unitId}`;

    let status: StageStepStatus;
    if (completedSet.has(unit.unitId)) {
      status = "done";
      doneCount += 1;
    } else if (!foundCurrent) {
      status = "current";
      foundCurrent = true;
      nextUnitId = unit.unitId;
      nextStepNumber = stepNumber;
    } else {
      status = "upcoming";
    }

    return {
      unitId: unit.unitId,
      stepNumber,
      paddedNumber,
      title: unit.title,
      estMinutes: unit.estMinutes,
      status,
      href,
    };
  });

  const totalCount = units.length;
  const isStageComplete = totalCount > 0 && doneCount === totalCount;

  return {
    items,
    doneCount,
    totalCount,
    nextUnitId,
    nextStepNumber,
    isStageComplete,
  };
}

export interface StageStepMapProps {
  moduleDef: RunnerModuleDefinition;
  completedUnitIds: readonly string[];
}

export function StageStepMap({
  moduleDef,
  completedUnitIds,
}: StageStepMapProps) {
  const display = getModuleDisplay(moduleDef.moduleId);
  const resolved = buildStageStepMapItems(
    moduleDef.units,
    completedUnitIds,
    moduleDef.moduleId,
  );
  const progressPercent =
    resolved.totalCount > 0
      ? Math.round((resolved.doneCount / resolved.totalCount) * 100)
      : 0;

  const firstHref =
    resolved.items[0]?.href ?? `/belajar/${moduleDef.moduleId}`;
  const primaryHref = resolved.isStageComplete
    ? firstHref
    : resolved.nextUnitId
      ? `/belajar/${moduleDef.moduleId}/${resolved.nextUnitId}`
      : firstHref;

  const primaryLabel = resolved.isStageComplete
    ? "Ulangi Langkah 1"
    : resolved.doneCount > 0 && resolved.nextStepNumber !== null
      ? `Lanjutkan Langkah ${resolved.nextStepNumber}`
      : "Mulai Langkah 1";

  return (
    <div className="ps-stepmap">
      <div className="ps-stepmap-breadcrumb">
        <Link className="ps-stepmap-back" href="/belajar">
          <span aria-hidden="true">←</span>
          <span>Peta Topik</span>
        </Link>
      </div>

      <section
        className="ps-stage ps-stepmap-hero"
        aria-label={`Ringkasan ${display.shortTitle}`}
      >
        <div className="ps-stepmap-hero-copy">
          <span className={`ps-pill ps-pill--${display.accent}`}>
            {display.pillLabel}
          </span>
          <h1 className="ps-stepmap-title">{display.shortTitle}</h1>
          <p className="ps-stepmap-goal">{display.summary}</p>
        </div>

        <div className="ps-stepmap-hero-actions">
          <div className="ps-stepmap-progress-wrap">
            <span className="ps-stepmap-progress-text">
              {resolved.doneCount} dari {resolved.totalCount} Langkah selesai
            </span>
            <div
              className="ps-stepmap-progress-track"
              role="progressbar"
              aria-label={`${resolved.doneCount} dari ${resolved.totalCount} Langkah selesai`}
              aria-valuemin={0}
              aria-valuemax={Math.max(1, resolved.totalCount)}
              aria-valuenow={resolved.doneCount}
            >
              <span
                className="ps-stepmap-progress-fill"
                style={{ width: `${progressPercent}%` }}
              />
            </div>
          </div>

          <Link className="ps-btn" href={primaryHref}>
            <span>{primaryLabel}</span>
            <span className="ps-btn-arrow" aria-hidden="true">
              ↗
            </span>
          </Link>
        </div>
      </section>

      <section aria-label="Peta Langkah belajar">
        <ol className="ps-stepmap-grid">
          {resolved.items.map((item) => (
            <li key={item.unitId} className="ps-stepmap-grid-item">
              <Link
                href={item.href}
                className={`ps-step-card ps-stepmap-card is-${item.status}`}
                aria-current={item.status === "current" ? "step" : undefined}
              >
                <div className="ps-stepmap-card-top">
                  <span className={`ps-stepmap-num-pill is-${item.status}`}>
                    <span className="ps-stepmap-num-kicker">Langkah</span>
                    <strong className="ps-stepmap-num-val">
                      {item.paddedNumber}
                    </strong>
                  </span>

                  {item.status === "done" ? (
                    <span className="ps-stepmap-state is-done">
                      <svg
                        width="14"
                        height="14"
                        viewBox="0 0 24 24"
                        fill="none"
                        aria-hidden="true"
                      >
                        <path
                          d="m5 12.5 4.2 4.2L19 7"
                          stroke="currentColor"
                          strokeWidth="2.6"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      <span>Selesai</span>
                    </span>
                  ) : item.status === "current" ? (
                    <span className="ps-stepmap-state is-current">
                      Sedang Dipelajari
                    </span>
                  ) : null}
                </div>

                <h2 className="ps-stepmap-card-title">{item.title}</h2>

                <div className="ps-stepmap-card-foot">
                  <span className="ps-stepmap-duration">
                    {item.estMinutes} menit
                  </span>
                  <span className="ps-stepmap-card-go" aria-hidden="true">
                    →
                  </span>
                </div>
              </Link>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}
