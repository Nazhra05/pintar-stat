import { describe, expect, it } from "vitest";
import { validateFeedbackPayload } from "@/domain/assessment/feedback-validator";
import { getCaseById } from "@/domain/learning/case-bank";
import type { InteractiveModuleDefinition } from "@/domain/learning/modules-stage-1-2";
import {
  getStage34Module,
  MOD_03_DEFINITION,
  MOD_04_DEFINITION,
  STAGE_3_4_MODULES,
} from "@/domain/learning/modules-stage-3-4";

function collectModuleText(mod: InteractiveModuleDefinition): string {
  const parts: string[] = [
    mod.moduleId,
    mod.title,
    mod.subtitle,
    ...mod.learningObjectiveIds,
    ...mod.epssCodes,
    ...mod.misconceptionIds,
  ];

  for (const unit of mod.units) {
    parts.push(
      unit.unitId,
      unit.title,
      unit.sdiSubtask,
      unit.masalahNyata.headline,
      unit.masalahNyata.narrative,
      unit.contohTerpandu.title,
      unit.contohTerpandu.stateAHint,
      unit.contohTerpandu.stateBHint,
      unit.contohTerpandu.stateCHint,
      ...unit.contohTerpandu.keyPoints,
      unit.terapanLab.title,
      unit.terapanLab.instruction,
      unit.aksiJa.jobAidCode,
      unit.aksiJa.title,
      ...unit.aksiJa.checklistSteps,
      unit.aksiJa.archiveNameTemplate,
    );

    if (unit.terapanLab.embed.kind === "quick-check") {
      parts.push(
        unit.terapanLab.embed.question,
        ...unit.terapanLab.embed.options.map((opt) => opt.label),
        unit.terapanLab.embed.correctFeedback.task_correction_ft,
        unit.terapanLab.embed.correctFeedback.process_guidance_fp,
        unit.terapanLab.embed.correctFeedback.self_regulation_fr,
        unit.terapanLab.embed.incorrectFeedback.task_correction_ft,
        unit.terapanLab.embed.incorrectFeedback.process_guidance_fp,
        unit.terapanLab.embed.incorrectFeedback.self_regulation_fr,
      );
    } else if (unit.terapanLab.embed.kind === "mini-role-sort") {
      parts.push(
        unit.terapanLab.embed.sortSpec.title,
        unit.terapanLab.embed.sortSpec.prompt,
        ...unit.terapanLab.embed.sortSpec.buckets.flatMap((b) => [
          b.label,
          b.hint ?? "",
        ]),
        ...unit.terapanLab.embed.sortSpec.items.flatMap((item) => [
          item.text,
          item.wrongHint,
        ]),
        unit.terapanLab.embed.sortSpec.solvedFeedback,
      );
    }
  }

  return parts.join(" ");
}

describe("MOD-03 (SDI Tahap 3 Pemeriksaan Kualitas & Privasi)", () => {
  it("defines 4 Merrill 4-beat micro-sessions (5-12 min each) with authoritative EPSS & LO coverage", () => {
    expect(MOD_03_DEFINITION.moduleId).toBe("MOD-03");
    expect(MOD_03_DEFINITION.sdiStageTag).toBe("Stage 3");
    expect(MOD_03_DEFINITION.estJp).toBe(1.25);
    expect(MOD_03_DEFINITION.learningObjectiveIds).toEqual(["LO-08", "LO-09", "LO-10"]);
    expect(MOD_03_DEFINITION.epssCodes).toEqual(
      expect.arrayContaining(["1.4.1", "2.2.1", "2.5.1", "2.5.2", "4.1.4", "5.3.2"]),
    );
    expect(MOD_03_DEFINITION.units).toHaveLength(4);

    for (const unit of MOD_03_DEFINITION.units) {
      expect(unit.estMinutes).toBeGreaterThanOrEqual(5);
      expect(unit.estMinutes).toBeLessThanOrEqual(12);
      expect(unit.masalahNyata.narrative.length).toBeGreaterThan(40);
      expect(unit.contohTerpandu.keyPoints.length).toBeGreaterThanOrEqual(2);
      expect(unit.aksiJa.checklistSteps.length).toBeGreaterThanOrEqual(2);
    }
  });

  it("covers 1.4.1 Kemendagri-Wilkerstat & Fasyankes, Gate 3 & SOP Revisi Data, and GSBPM 6.4 Disclosure Control", () => {
    const text = collectModuleText(MOD_03_DEFINITION);

    expect(text).toMatch(/Kemendagri-Wilkerstat/i);
    expect(text).toMatch(/sig\.bps\.go\.id/i);
    expect(text).toMatch(/Fasyankes/i);
    expect(text).toMatch(/HK\.01\.07\/MENKES\/223\/2022/i);
    expect(text).toMatch(/1\.4\.1/);
    expect(text).toMatch(/Gate 3/i);
    expect(text).toMatch(/SOP Revisi Data/i);
    expect(text).toMatch(/break in series/i);
    expect(text).toMatch(/privasi|kerahasiaan/i);
    expect(MOD_03_DEFINITION.units[2].coachReference?.coachNote).toMatch(/6\.4/);
    expect(text).toMatch(/SIM-NIK/i);
    expect(text).toMatch(/n\s*<=\s*2|n\s*=\s*1/i);
  });

  it("wires DefectSpotterLab (IP-03) and Dinsos-Dukcapil CaseWorkbench (CASE-05)", () => {
    const embeds = MOD_03_DEFINITION.units.map((u) => u.terapanLab.embed.kind);
    expect(embeds).toContain("defect-spotter");
    expect(embeds).toContain("case-workbench");

    const caseUnit = MOD_03_DEFINITION.units.find(
      (u) => u.terapanLab.embed.kind === "case-workbench",
    );
    expect(caseUnit?.terapanLab.embed.kind).toBe("case-workbench");
    if (caseUnit?.terapanLab.embed.kind === "case-workbench") {
      expect(caseUnit.terapanLab.embed.caseId).toBe("CASE-05");
      expect(getCaseById(caseUnit.terapanLab.embed.caseId).opdSector).toBe("Dinsos_Dukcapil");
    }
  });
});

describe("MOD-04 (SDI Tahap 4 Penyebarluasan & Reviu Tahunan)", () => {
  it("defines 4 Merrill 4-beat micro-sessions (5-12 min each) with authoritative EPSS & LO coverage", () => {
    expect(MOD_04_DEFINITION.moduleId).toBe("MOD-04");
    expect(MOD_04_DEFINITION.sdiStageTag).toBe("Stage 4");
    expect(MOD_04_DEFINITION.estJp).toBe(1.0);
    expect(MOD_04_DEFINITION.learningObjectiveIds).toEqual(["LO-11", "LO-12"]);
    expect(MOD_04_DEFINITION.epssCodes).toEqual(
      expect.arrayContaining(["1.2.1", "1.3.1", "2.1.1", "2.3.2", "2.4.1", "2.4.3", "3.4.1"]),
    );
    expect(MOD_04_DEFINITION.units).toHaveLength(4);

    for (const unit of MOD_04_DEFINITION.units) {
      expect(unit.estMinutes).toBeGreaterThanOrEqual(5);
      expect(unit.estMinutes).toBeLessThanOrEqual(12);
    }
  });

  it("covers 6.1.1 metadata sync, CSV/API open formats, 3 access tiers, ARC, archiving, annual rule, and Stage 2 return loop", () => {
    const text = collectModuleText(MOD_04_DEFINITION);

    expect(text).toMatch(/metadata/i);
    expect(MOD_04_DEFINITION.units[0].coachReference?.coachNote).toMatch(/6\.1\.1/);
    expect(text).toMatch(/CSV/i);
    expect(text).toMatch(/API/i);
    expect(text).toMatch(/Terbuka/);
    expect(text).toMatch(/Terbatas/);
    expect(text).toMatch(/Tertutup/);
    expect(text).toMatch(/ARC/);
    expect(text).toMatch(/arsip/i);
    expect(text).toContain("minimal 1 (satu) kali dalam setahun");
    expect(text).toMatch(/Tahap 2/i);
    expect(MOD_04_DEFINITION.units[2].coachReference?.coachNote).toMatch(/MOD-02/);
  });

  it("wires PUPR verification return note CaseWorkbench (CASE-04)", () => {
    const caseUnit = MOD_04_DEFINITION.units.find(
      (u) => u.terapanLab.embed.kind === "case-workbench",
    );
    expect(caseUnit).toBeDefined();
    if (caseUnit?.terapanLab.embed.kind === "case-workbench") {
      expect(caseUnit.terapanLab.embed.caseId).toBe("CASE-04");
      expect(getCaseById(caseUnit.terapanLab.embed.caseId).opdSector).toBe("PUPR");
    }
  });
});

describe("STAGE_3_4_MODULES registry, FT+FP+FR parity, and copy hygiene", () => {
  it("resolves MOD-03 and MOD-04 from getStage34Module and returns undefined for unknown IDs", () => {
    expect(Object.keys(STAGE_3_4_MODULES)).toEqual(["MOD-03", "MOD-04"]);
    expect(getStage34Module("MOD-03")?.moduleId).toBe("MOD-03");
    expect(getStage34Module("MOD-04")?.moduleId).toBe("MOD-04");
    expect(getStage34Module("MOD-99")).toBeUndefined();
  });

  it("validates every quick-check FeedbackPayload with FT+FP+FR & zero FS praise", () => {
    for (const mod of Object.values(STAGE_3_4_MODULES)) {
      for (const unit of mod.units) {
        if (unit.terapanLab.embed.kind === "quick-check") {
          expect(unit.terapanLab.embed.options.some((opt) => opt.isCorrect)).toBe(true);
          expect(validateFeedbackPayload(unit.terapanLab.embed.correctFeedback).ok).toBe(true);
          expect(validateFeedbackPayload(unit.terapanLab.embed.incorrectFeedback).ok).toBe(true);
        }
      }
    }
  });

  it("enforces strict copy hygiene (no middots, no OPD-mu, no 16-digit NIKs, no Yamane/RSE survey math)", () => {
    for (const mod of Object.values(STAGE_3_4_MODULES)) {
      const text = collectModuleText(mod);
      expect(text).not.toMatch(/[\u00B7\u2022]/);
      expect(text).not.toMatch(/opd-mu/i);
      expect(text).not.toMatch(/\b\d{16}\b/);
      expect(text).not.toMatch(/\b(yamane|rse|deff)\b/i);
    }
  });
});
