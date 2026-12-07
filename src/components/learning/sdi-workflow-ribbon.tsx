import type { SDIStageTag } from "@/domain/curriculum/types";
import "./learning-ui.css";

const SDI_CORE_STAGES = [
  { tag: "Stage 1", step: "Tahap 1", label: "Perencanaan" },
  { tag: "Stage 2", step: "Tahap 2", label: "Pengumpulan" },
  { tag: "Stage 3", step: "Tahap 3", label: "Pemeriksaan & Privasi" },
  { tag: "Stage 4", step: "Tahap 4", label: "Penyebarluasan & Reviu" },
] as const;

export type SdiCoreStageTag = (typeof SDI_CORE_STAGES)[number]["tag"];
export type GsbpmRailMode = "quality" | "metadata" | "both";

export interface SdiWorkflowRibbonProps {
  activeStage: SDIStageTag;
  activeRail?: GsbpmRailMode;
  activeSubtask?: string;
  compact?: boolean;
  className?: string;
}

function branchNoteFor(stage: SDIStageTag): string | null {
  if (stage === "Survey Branch") return "Cabang Survei";
  if (stage === "Governance") return "Tata Kelola & Reviu";
  return null;
}

export function SdiWorkflowRibbon({
  activeStage,
  activeRail = "both",
  activeSubtask,
  compact = false,
  className,
}: SdiWorkflowRibbonProps) {
  const branchNote = branchNoteFor(activeStage);
  const qualityActive = activeRail === "quality" || activeRail === "both";
  const metadataActive = activeRail === "metadata" || activeRail === "both";

  const rootClass = [
    "lui-ribbon",
    compact ? "lui-ribbon--compact" : "",
    className ?? "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <section className={rootClass} aria-label="Alur Kerja Satu Data Indonesia">
      <div className="lui-ribbon-head">
        <span className="lui-ribbon-kicker">Alur Kerja SDI (Kompromin)</span>
        {branchNote ? (
          <span className="lui-ribbon-branch">{branchNote}</span>
        ) : activeSubtask ? (
          <span className="lui-ribbon-subtask">{activeSubtask}</span>
        ) : null}
      </div>

      <ol className="lui-ribbon-stages">
        {SDI_CORE_STAGES.map((stage) => {
          const isActive = activeStage === stage.tag;
          return (
            <li
              key={stage.tag}
              className={`lui-stage-item${isActive ? " is-active" : ""}`}
              aria-current={isActive ? "step" : undefined}
            >
              <span className="lui-stage-step">{stage.step}</span>
              <span className="lui-stage-label">{stage.label}</span>
            </li>
          );
        })}
      </ol>

      <div className="lui-ribbon-rails" aria-label="Jalur GSBPM Berkelanjutan">
        <div
          className={`lui-rail-bar${qualityActive ? " is-active" : ""}`}
          data-rail="quality"
        >
          <span className="lui-rail-title">Kualitas / Quality Gates</span>
        </div>
        <div
          className={`lui-rail-bar${metadataActive ? " is-active" : ""}`}
          data-rail="metadata"
        >
          <span className="lui-rail-title">Metadata / INDAH</span>
        </div>
      </div>
    </section>
  );
}
