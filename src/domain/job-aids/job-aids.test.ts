import { describe, expect, it } from "vitest";
import {
  buildTier3bDossierJson,
  evaluateTier3bRubric,
  exportJa01MutasiMarkdown,
  exportJa02SdsCsv,
  exportJa03MetadataMarkdown,
  filterEpssMatrix,
  JA05_QUALITY_GATES,
  JOB_AIDS,
  TIER_3B_RUBRIC_CRITERIA,
} from "@/domain/job-aids/job-aids";

describe("JA-01..JA-08 Job Aids, 38-EPSS Filter, Open Exports, & Tier 3B Packager", () => {
  it("defines 8 canonical job aid templates JA-01..JA-08 with version, changelog, exportFormats, and clean copy", () => {
    expect(JOB_AIDS).toHaveLength(8);
    expect(JOB_AIDS.map((ja) => ja.jaId)).toEqual([
      "JA-01",
      "JA-02",
      "JA-03",
      "JA-04",
      "JA-05",
      "JA-06",
      "JA-07",
      "JA-08",
    ]);

    for (const ja of JOB_AIDS) {
      expect(ja.title.trim().length).toBeGreaterThan(0);
      expect(ja.contentVersion.trim().length).toBeGreaterThan(0);
      const changelogText = Array.isArray(ja.changelog)
        ? ja.changelog.join(" ")
        : String(ja.changelog);
      expect(changelogText.trim().length).toBeGreaterThan(0);
      expect(ja.exportFormats.length).toBeGreaterThan(0);
      expect(typeof ja.mutasiHandoverFlag).toBe("boolean");

      const serialized = JSON.stringify(ja);
      expect(serialized).not.toMatch(/[\u00B7\u2022]/);
      expect(serialized).not.toMatch(/opd-mu/i);
    }

    const ja01 = JOB_AIDS.find((ja) => ja.jaId === "JA-01");
    expect(ja01?.mutasiHandoverFlag).toBe(true);

    const rubricAndGatesText = JSON.stringify({
      TIER_3B_RUBRIC_CRITERIA,
      JA05_QUALITY_GATES,
    });
    expect(rubricAndGatesText).not.toMatch(/\bDEC-\d+\b/i);
    expect(rubricAndGatesText).not.toMatch(/\bJA-0[1-8]\b/i);
  });

  it("filters and weight-sorts all 38 EPSS indicators via filterEpssMatrix", () => {
    const all = filterEpssMatrix({});
    expect(all).toHaveLength(38);

    const sortedDesc = filterEpssMatrix({ sortByWeight: "desc" });
    expect(sortedDesc).toHaveLength(38);
    expect(sortedDesc.slice(0, 4).map((item) => item.indicator_code)).toEqual([
      "1.1.1",
      "1.2.1",
      "1.3.1",
      "1.4.1",
    ]);
    expect(sortedDesc[0]?.effectiveIpsWeight).toBeCloseTo(7.0, 2);
    for (let i = 1; i < sortedDesc.length; i++) {
      expect(sortedDesc[i]!.effectiveIpsWeight).toBeLessThanOrEqual(
        sortedDesc[i - 1]!.effectiveIpsWeight + 1e-9,
      );
    }

    expect(filterEpssMatrix({ domainId: 1 })).toHaveLength(4);
    const domain2 = filterEpssMatrix({ domainId: 2 });
    expect(domain2).toHaveLength(10);
    for (const item of domain2) {
      expect(item.l4_annual_rule.toLowerCase()).toContain(
        "minimal 1 (satu) kali dalam setahun",
      );
    }
    expect(filterEpssMatrix({ domainId: 3 })).toHaveLength(7);
    expect(filterEpssMatrix({ domainId: 4 })).toHaveLength(10);
    expect(filterEpssMatrix({ domainId: 5 })).toHaveLength(7);

    const romanticMatches = filterEpssMatrix({ query: "ROMANTIK" });
    expect(romanticMatches.some((item) => item.indicator_code === "5.2.1")).toBe(true);

    const tier1Matches = filterEpssMatrix({ roleTier: "Tier 1" });
    expect(tier1Matches.length).toBeGreaterThan(0);
    expect(tier1Matches.length).toBeLessThanOrEqual(38);
  });

  it("exports JA-01 10-minute mutasi handover passport as clean printable Markdown with contentVersion", () => {
    const markdown = exportJa01MutasiMarkdown({
      datasetTitle: "Cakupan Imunisasi Dasar Lengkap Balita",
      opdName: "Dinas Kesehatan Kabupaten Solok Selatan",
      walidataPendukung: "Sekretariat Dinas Kesehatan",
      contactPerson: "Kasubbag Program (Ext. 104)",
      collectionMethod: "Kompromin",
      folderUrl: "https://portal.solsel.go.id/arsip/dinkes/imunisasi",
      romanticStatus: "Terdaftar (Rekomendasi BPS Kab. Solok Selatan)",
      arcReleaseDate: "2026-12-10",
      lateUnits: "Puskesmas Lubuk Malako, Puskesmas Abai",
      contentVersion: "2026.1",
    });

    expect(markdown).toContain("JA-01");
    expect(markdown).toContain("2026.1");
    expect(markdown).toContain("Cakupan Imunisasi Dasar Lengkap Balita");
    expect(markdown).toContain("https://portal.solsel.go.id/arsip/dinkes/imunisasi");
    expect(markdown).toContain("2026-12-10");
    expect(markdown).toContain("- [");
    expect(markdown).not.toMatch(/[\u00B7\u2022]/);
    expect(markdown).not.toMatch(/opd-mu/i);
  });

  it("exports JA-02 5-component SDS as RFC-4180 formula-safe CSV", () => {
    const csv = exportJa02SdsCsv({
      indicatorName: "Jumlah Penerima Bantuan Pendidikan",
      konsep: "=CMD('calc')",
      definisi: 'Peserta didik "SD/SMP", terdaftar di Dapodik, menerima bansos APBD',
      klasifikasi: "+Jenjang Pendidikan (SD, SMP); Wilayah Kemendagri",
      ukuran: "-Jumlah",
      satuan: "@Orang",
      sdsnReference: "INDAH-SDSN-2026-01",
    });

    const lines = csv.trim().split(/\r?\n/);
    expect(lines.length).toBeGreaterThanOrEqual(6);
    expect(csv).toContain("Konsep");
    expect(csv).toContain("Definisi");
    expect(csv).toContain("Klasifikasi");
    expect(csv).toContain("Ukuran");
    expect(csv).toContain("Satuan");

    // RFC-4180 double-quote escaping for internal quotes and commas
    expect(csv).toContain('""SD/SMP""');

    // Formula-injection neutralization for leading =, +, -, @
    expect(csv).toContain("'=CMD('calc')");
    expect(csv).toContain("'+Jenjang Pendidikan");
    expect(csv).toContain("'-Jumlah");
    expect(csv).toContain("'@Orang");
  });

  it("neutralizes leading whitespace or newline before CSV formula prefix in JA-02 export", () => {
    const csv = exportJa02SdsCsv({
      indicatorName: "Jumlah Penerima Bantuan Sosial",
      konsep: " =CMD()",
      definisi: "\n=1+1",
      klasifikasi: "  +SUM(A1:A2)",
      ukuran: "\t-Jumlah",
      satuan: " @HYPERLINK()",
      sdsnReference: "INDAH-SDSN-2026-02",
    });

    expect(csv).not.toContain(", =CMD(),");
    expect(csv).not.toContain('"\n=1+1"');
    expect(csv).toMatch(/,' ?=CMD\(\),/);
    expect(csv).toMatch(/,"'\r?\n=1\+1",/);
  });

  it("exports JA-03 MS-Keg (9) / MS-Var (12) / MS-Ind (14) printable Markdown sheet", () => {
    const md = exportJa03MetadataMarkdown({
      contentVersion: "2026.1",
      turnoverContinuityNote: "Disimpan di folder bersama Subbag Program untuk serah terima mutasi.",
      msKeg: {
        namaKegiatan: "Kompilasi Imunisasi Balita 2026",
        penyelenggara: "Dinas Kesehatan Kab. Solok Selatan",
        tujuan: "Memantau cakupan IDL per kecamatan",
        periode: "Bulanan (Jan-Des 2026)",
        cakupanWilayah: "7 Kecamatan di Kab. Solok Selatan",
        metodologiPengumpulan: "Kompromin dari seluruh Puskesmas",
        rancanganPengolahan: "Validasi Gate 1-3 dan agregasi kecamatan",
        levelEstimasi: "Kecamatan",
        analisis: "Analisis deskriptif perbandingan antar-kecamatan",
      },
      msVar: {
        kodeKegiatan: "KEG-DINKES-2026-01",
        namaVariabel: "Status Imunisasi Dasar Lengkap",
        alias: "status_idl",
        konsep: "Imunisasi Dasar Lengkap Bayi",
        definisi: "Bayi usia <1 tahun penerima dosis antigen wajib",
        referensiPemilihan: "Permenkes Penyelenggaraan Imunisasi",
        referensiWaktu: "Tahun kalender 2026",
        tipeData: "Kategorik",
        domainValue: "1 = Lengkap; 2 = Tidak Lengkap",
        aturanValidasi: "Nilai wajib 1 atau 2",
        sumberAdmin: "Register KOHORT Bayi Puskesmas",
        aksesUmum: "Tidak (agregat kecamatan saja)",
      },
      msInd: {
        namaIndikator: "Persentase Bayi Mendapat Imunisasi Dasar Lengkap",
        konsep: "Imunisasi Dasar Lengkap",
        definisi: "Jumlah bayi IDL dibagi total sasaran bayi dikali 100%",
        interpretasi: "Semakin tinggi persentase berarti perlindungan imunisasi makin merata",
        metodePenghitungan: "(Jumlah bayi IDL / Sasaran bayi) x 100%",
        ukuran: "Persentase",
        satuan: "Persen (%)",
        klasifikasi: "Kecamatan (Kode Kemendagri-Wilkerstat)",
        publikasiKetersediaan: "Portal SDI Kab. Solok Selatan",
        namaIndikatorPembangun: "Tidak ada (indikator tunggal)",
        kodeKegiatanPembangun: "KEG-DINKES-2026-01",
        namaVariabelPembangun: "status_idl",
        levelEstimasi: "Kecamatan",
        aksesUmum: "Ya (level kecamatan)",
      },
    });

    expect(md).toContain("JA-03");
    expect(md).toContain("2026.1");
    expect(md).toContain("MS-Keg");
    expect(md).toContain("MS-Var");
    expect(md).toContain("MS-Ind");
    expect(md).toContain("Kompilasi Imunisasi Balita 2026");
    expect(md).toContain("status_idl");
    expect(md).toContain("Persentase Bayi Mendapat Imunisasi Dasar Lengkap");
    expect(md).toContain("serah terima mutasi");
  });

  it("evaluates Tier 3B 20-point rubric with mandatory Criteria 4 Privacy Fail-Safe (>= 2)", () => {
    expect(() => evaluateTier3bRubric([0, 3, 3, 3, 3])).toThrow();
    expect(() => evaluateTier3bRubric([3, 5, 3, 3, 3])).toThrow();
    expect(() => evaluateTier3bRubric([3, 3, 3, 3, 3.5])).toThrow();

    const privacyFail = evaluateTier3bRubric([4, 4, 4, 1, 3]);
    expect(privacyFail.total).toBe(16);
    expect(privacyFail.maxTotal).toBe(20);
    expect(privacyFail.privacyFailGatePassed).toBe(false);
    expect(privacyFail.passed).toBe(false);
    expect(privacyFail.jpCreditEligible).toBe(false);

    const thresholdPass = evaluateTier3bRubric([3, 3, 3, 3, 3]);
    expect(thresholdPass.total).toBe(15);
    expect(thresholdPass.maxTotal).toBe(20);
    expect(thresholdPass.privacyFailGatePassed).toBe(true);
    expect(thresholdPass.passed).toBe(true);
    expect(thresholdPass.jpCreditEligible).toBe(true);

    const scoreBelow15 = evaluateTier3bRubric([3, 3, 3, 2, 3]);
    expect(scoreBelow15.total).toBe(14);
    expect(scoreBelow15.privacyFailGatePassed).toBe(true);
    expect(scoreBelow15.passed).toBe(false);
    expect(scoreBelow15.jpCreditEligible).toBe(false);
  });

  it("buildTier3bDossierJson rejects NIK or small-cell leaks via privacy guard and outputs PerLAN 6/2023 20 JP JSON", () => {
    const baseInput = {
      roleTier: 1 as const,
      opdAnonymizedUnit: "OPD-KES-01",
      datasetTitle: "Cakupan Imunisasi Dasar Lengkap Balita",
      scores: [3, 3, 3, 3, 3] as [number, number, number, number, number],
      arcReleaseDate: "2026-12-10",
      coachingClinicVerdict: "LULUS_VERIFIKASI_KLINIK",
      mutasiDraft: {
        datasetTitle: "Cakupan Imunisasi Dasar Lengkap Balita",
        opdName: "Dinas Kesehatan",
        walidataPendukung: "Sekretariat",
        contactPerson: "Kasubbag Program",
        collectionMethod: "Kompromin",
        folderUrl: "https://portal.solsel.go.id/arsip/imunisasi",
        romanticStatus: "Terdaftar",
        arcReleaseDate: "2026-12-10",
        lateUnits: "Tidak ada",
        contentVersion: "2026.1",
      },
      sdsDraft: {
        indicatorName: "Persentase Bayi IDL",
        konsep: "Imunisasi Dasar Lengkap",
        definisi: "Bayi usia <1 tahun dengan dosis antigen lengkap",
        klasifikasi: "Kecamatan (Kemendagri-Wilkerstat)",
        ukuran: "Persentase",
        satuan: "Persen (%)",
      },
      metadataDraft: {
        contentVersion: "2026.1",
        turnoverContinuityNote: "Folder bersama OPD",
        msKeg: {
          namaKegiatan: "Kompilasi IDL",
          penyelenggara: "Dinkes",
          tujuan: "Pemantauan",
          periode: "Tahunan",
          cakupanWilayah: "Kabupaten",
          metodologiPengumpulan: "Kompromin",
          rancanganPengolahan: "Gate 1-3",
          levelEstimasi: "Kecamatan",
          analisis: "Deskriptif",
        },
        msVar: {
          kodeKegiatan: "KEG-01",
          namaVariabel: "Status IDL",
          alias: "status_idl",
          konsep: "IDL",
          definisi: "Status lengkap",
          referensiPemilihan: "Permenkes",
          referensiWaktu: "2026",
          tipeData: "Kategorik",
          domainValue: "1=Ya,2=Tidak",
          aturanValidasi: "1|2",
          sumberAdmin: "KOHORT",
          aksesUmum: "Tidak",
        },
        msInd: {
          namaIndikator: "Persentase Bayi IDL",
          konsep: "IDL",
          definisi: "Rasio bayi IDL",
          interpretasi: "Makin tinggi makin baik",
          metodePenghitungan: "IDL/Sasaran*100",
          ukuran: "Persentase",
          satuan: "Persen (%)",
          klasifikasi: "Kecamatan",
          publikasiKetersediaan: "Portal SDI",
          namaIndikatorPembangun: "N/A",
          kodeKegiatanPembangun: "KEG-01",
          namaVariabelPembangun: "status_idl",
          levelEstimasi: "Kecamatan",
          aksesUmum: "Ya",
        },
      },
      sampleRows: [{ kecamatan: "Sangir", jumlah_bayi_idl: 45, sim_nik: "SIM-NIK-001" }],
    };

    expect(() =>
      buildTier3bDossierJson({
        ...baseInput,
        sampleRows: [{ kecamatan: "Sangir", nik_bayi: "1311021504900001" }],
      }),
    ).toThrow(/NIK|privasi|privacy|RAW_NIK/i);

    expect(() =>
      buildTier3bDossierJson({
        ...baseInput,
        sampleRows: [{ desa: "Lubuk Gadang", jumlah_disabilitas: 1 }],
      }),
    ).toThrow(/sel kecil|small|privasi|privacy|SMALL_CELL_DISCLOSURE/i);

    const rawJson = buildTier3bDossierJson(baseInput);
    const parsed = JSON.parse(rawJson) as {
      framework: string;
      jpTarget: number;
      jpBreakdown: {
        formal10Percent: number;
        social20Percent: number;
        workplace70Percent: number;
      };
      rubric: {
        total: number;
        passed: boolean;
        privacyFailGatePassed: boolean;
        jpCreditEligible: boolean;
      };
      privacyGuard: { clean: boolean };
    };

    expect(parsed.framework).toContain("PerLAN 6/2023");
    expect(parsed.jpTarget).toBe(20);
    expect(
      parsed.jpBreakdown.formal10Percent +
        parsed.jpBreakdown.social20Percent +
        parsed.jpBreakdown.workplace70Percent,
    ).toBe(20);
    expect(parsed.rubric.total).toBe(15);
    expect(parsed.rubric.passed).toBe(true);
    expect(parsed.rubric.privacyFailGatePassed).toBe(true);
    expect(parsed.rubric.jpCreditEligible).toBe(true);
    expect(parsed.privacyGuard.clean).toBe(true);
  });
});
