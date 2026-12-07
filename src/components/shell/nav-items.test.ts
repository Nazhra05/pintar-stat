import { describe, expect, it } from "vitest";
import { lookupGlossaryTerm } from "@/components/learning/glossary-term";
import {
  CURRICULUM_PATHWAY_DISPLAY_MAP,
  DIAGNOSTIC_PATHWAY_DISPLAY_MAP,
  JOB_AID_DISPLAY_MAP,
  MISCONCEPTION_DISPLAY_MAP,
  MODULE_DISPLAY_MAP,
  PLAIN_UI_COPY,
  ROLE_TIER_DISPLAY_MAP,
  SCAFFOLDING_STATE_DISPLAY_MAP,
  SDI_CONTINUOUS_THREADS,
  SDI_STAGE_DISPLAY_MAP,
} from "@/domain/curriculum/display-copy";
import { GLOSSARY_TERMS } from "@/domain/curriculum/registry";
import {
  getNavItemsForRole,
  initialsOf,
  NAV_ITEMS,
  SAYA_HREF,
  shortOpdName,
} from "./nav-items";

const BANNED_UI_PATTERNS: readonly RegExp[] = [
  /\bMOD-0?\d\b/i,
  /\bJA-0?\d\b/i,
  /\bIP-0?\d\b/i,
  /\bTier\s+[1-5]/i,
  /\bState\s+[A-C]\b/i,
  /\bDEC-\d+/i,
  /\bM-0?\d\b/,
  /\bM-1[0-5]\b/,
  /\bD-Alt\b/i,
  /\bFormat\s+C\b/i,
  /\bKirkpatrick\b/i,
  /\bTriage\b/i,
  /\bTriase\b/i,
  /\u00B7/,
  /\u2014/,
  /opd-mu/i,
];

function collectDisplayStrings(value: unknown, acc: string[] = []): string[] {
  if (typeof value === "string") {
    acc.push(value);
    return acc;
  }
  if (Array.isArray(value)) {
    for (const item of value) collectDisplayStrings(item, acc);
    return acc;
  }
  if (value && typeof value === "object") {
    for (const [key, entry] of Object.entries(value)) {
      if (key === "tag" || key === "accent" || key === "key") continue;
      collectDisplayStrings(entry, acc);
    }
  }
  return acc;
}

describe("App shell navigation items", () => {
  it("exposes the 4 primary SDI routes with /beranda and plain Indonesian labels", () => {
    expect(NAV_ITEMS.map((item) => ({ label: item.label, href: item.href }))).toEqual([
      { label: "Beranda", href: "/beranda" },
      { label: "Belajar", href: "/belajar" },
      { label: "Alat Kerja", href: "/alat-bantu" },
      { label: "Kesiapan Tim", href: "/kesiapan" },
    ]);

    const allHrefs: string[] = [...NAV_ITEMS.map((item) => item.href), SAYA_HREF];
    expect(allHrefs).not.toContain("/peringkat");
    expect(allHrefs).not.toContain("/pustaka");
    expect(SAYA_HREF).toBe("/saya");
  });

  it("filters primary navigation cleanly by roleTier per Section 4.2", () => {
    expect(getNavItemsForRole(1).map((item) => item.href)).toEqual([
      "/beranda",
      "/belajar",
      "/alat-bantu",
    ]);

    for (const tier of [2, 3, 4]) {
      expect(getNavItemsForRole(tier).map((item) => item.href)).toEqual([
        "/beranda",
        "/belajar",
        "/alat-bantu",
        "/kesiapan",
      ]);
    }

    expect(getNavItemsForRole(5).map((item) => item.href)).toEqual([
      "/beranda",
      "/kesiapan",
      "/alat-bantu",
    ]);

    expect(getNavItemsForRole(undefined).map((item) => item.href)).toEqual([
      "/beranda",
      "/belajar",
      "/alat-bantu",
      "/kesiapan",
    ]);
  });

  it("formats learner initials and strips the shared regency suffix from OPD names", () => {
    expect(initialsOf("Rina Melati Sari")).toBe("RM");
    expect(initialsOf("  budi  ")).toBe("B");
    expect(shortOpdName("Dinas Kesehatan Kabupaten Solok Selatan")).toBe("Dinas Kesehatan");
    expect(shortOpdName("Diskominfo")).toBe("Diskominfo");
  });
});

describe("Plain-language display copy SSOT", () => {
  it("maps every module, job aid, role tier, pathway, SDI stage, and misconception without banned internal codes", () => {
    expect(Object.keys(MODULE_DISPLAY_MAP)).toHaveLength(7);
    expect(Object.keys(JOB_AID_DISPLAY_MAP)).toHaveLength(8);
    expect(Object.keys(ROLE_TIER_DISPLAY_MAP)).toHaveLength(5);
    expect(Object.keys(MISCONCEPTION_DISPLAY_MAP)).toHaveLength(15);

    const allDisplayStrings = collectDisplayStrings([
      MODULE_DISPLAY_MAP,
      JOB_AID_DISPLAY_MAP,
      ROLE_TIER_DISPLAY_MAP,
      DIAGNOSTIC_PATHWAY_DISPLAY_MAP,
      CURRICULUM_PATHWAY_DISPLAY_MAP,
      SCAFFOLDING_STATE_DISPLAY_MAP,
      SDI_STAGE_DISPLAY_MAP,
      SDI_CONTINUOUS_THREADS,
      MISCONCEPTION_DISPLAY_MAP,
      PLAIN_UI_COPY,
    ]);

    expect(allDisplayStrings.length).toBeGreaterThan(80);
    for (const text of allDisplayStrings) {
      for (const pattern of BANNED_UI_PATTERNS) {
        expect(text, `"${text}" matched banned pattern ${pattern}`).not.toMatch(pattern);
      }
    }
  });
});

describe("Glossary term lookup (DEC-016)", () => {
  it("finds glossary entries by term_id, exact term, or acronym", () => {
    const byId = lookupGlossaryTerm("GLOSS-02");
    expect(byId?.term).toBe("Standar Data Statistik (SDS)");
    expect(byId?.regulatory_source).toContain("Perpres 39/2019");

    const byIdCase = lookupGlossaryTerm("gloss-14");
    expect(byIdCase?.term).toBe("ROMANTIK");

    const byAcronym = lookupGlossaryTerm("SDS");
    expect(byAcronym?.term_id).toBe("GLOSS-02");

    const byExact = lookupGlossaryTerm("Statistical Disclosure Control");
    expect(byExact?.term_id).toBe("GLOSS-13");
  });

  it("returns undefined for blank or unknown glossary queries", () => {
    expect(lookupGlossaryTerm("")).toBeUndefined();
    expect(lookupGlossaryTerm("   ")).toBeUndefined();
    expect(lookupGlossaryTerm("istilah-tidak-ada")).toBeUndefined();
  });

  it("keeps every glossary entry free of middots and informal OPD-mu wording", () => {
    expect(GLOSSARY_TERMS.length).toBeGreaterThanOrEqual(16);
    for (const entry of GLOSSARY_TERMS) {
      expect(entry.plain_gloss_id.trim().length).toBeGreaterThan(10);
      expect(entry.plain_gloss_id).not.toMatch(/[\u00B7\u2022]/);
      expect(entry.plain_gloss_id).not.toMatch(/opd-mu/i);
    }
  });
});
