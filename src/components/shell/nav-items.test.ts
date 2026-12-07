import { describe, expect, it } from "vitest";
import { GLOSSARY_TERMS } from "@/domain/curriculum/registry";
import { lookupGlossaryTerm } from "@/components/learning/glossary-term";
import { initialsOf, NAV_ITEMS, SAYA_HREF, shortOpdName } from "./nav-items";

describe("App shell navigation items", () => {
  it("exposes the 4 primary SDI routes and SAYA_HREF without /peringkat or /pustaka", () => {
    expect(NAV_ITEMS.map((item) => ({ label: item.label, href: item.href }))).toEqual([
      { label: "Beranda", href: "/" },
      { label: "Modul", href: "/belajar" },
      { label: "Alat Bantu", href: "/alat-bantu" },
      { label: "Kesiapan", href: "/kesiapan" },
    ]);

    const allHrefs: string[] = [...NAV_ITEMS.map((item) => item.href), SAYA_HREF];
    expect(allHrefs).not.toContain("/peringkat");
    expect(allHrefs).not.toContain("/pustaka");
    expect(SAYA_HREF).toBe("/saya");
  });

  it("formats learner initials and strips the shared regency suffix from OPD names", () => {
    expect(initialsOf("Rina Melati Sari")).toBe("RM");
    expect(initialsOf("  budi  ")).toBe("B");
    expect(shortOpdName("Dinas Kesehatan Kabupaten Solok Selatan")).toBe("Dinas Kesehatan");
    expect(shortOpdName("Diskominfo")).toBe("Diskominfo");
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
