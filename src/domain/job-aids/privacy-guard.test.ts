import { describe, expect, it } from "vitest";
import {
  assertPrivacyGuardClean,
  scanCitizenMicrodata,
  type PrivacyViolation,
} from "@/domain/job-aids/privacy-guard";

function hasViolationCode(
  violations: readonly PrivacyViolation[],
  code: PrivacyViolation["code"],
): boolean {
  return violations.some((violation) => violation.code === code);
}

describe("JA-06 Citizen Microdata Privacy Guard", () => {
  it("blocks raw 16-digit NIK strings, formatted NIKs, and finite 16-digit numeric NIKs", () => {
    const rawStringResult = scanCitizenMicrodata("1311021504900001");
    expect(rawStringResult.clean).toBe(false);
    expect(hasViolationCode(rawStringResult.violations, "RAW_NIK")).toBe(true);

    const dashedResult = scanCitizenMicrodata({
      catatan: "Pemilik usaha NIK 1311-0215-0490-0001 belum diverifikasi",
    });
    expect(dashedResult.clean).toBe(false);
    expect(hasViolationCode(dashedResult.violations, "RAW_NIK")).toBe(true);

    const spacedResult = scanCitizenMicrodata("NIK: 1311 0215 0490 0001");
    expect(spacedResult.clean).toBe(false);
    expect(hasViolationCode(spacedResult.violations, "RAW_NIK")).toBe(true);

    const numericResult = scanCitizenMicrodata({
      id_responden: 1311021504900001,
      kecamatan: "Sangir",
    });
    expect(numericResult.clean).toBe(false);
    expect(hasViolationCode(numericResult.violations, "RAW_NIK")).toBe(true);
  });

  it("blocks personal identifier CSV headers, object fields, and Indonesian mobile phone patterns", () => {
    const csvHeaders = [
      "nik,nama_penerima,alamat_lengkap,jumlah",
      "no_kk,no_hp,telepon,alamat_rumah,nama_pasien",
    ];
    for (const csv of csvHeaders) {
      const result = scanCitizenMicrodata(csv);
      expect(result.clean).toBe(false);
      expect(hasViolationCode(result.violations, "PERSONAL_IDENTIFIER")).toBe(true);
    }

    const fieldObjectResult = scanCitizenMicrodata([
      {
        nik: "dummy",
        no_kk: "1311020001",
        alamat_lengkap: "Jl. Raya Padang Aro No. 12",
        alamat_rumah: "Jorong Pasar",
        no_hp: "081234567890",
        telepon: "0755-21001",
        nama_pasien: "Pasien A",
        nama_penerima: "Penerima B",
      },
    ]);
    expect(fieldObjectResult.clean).toBe(false);
    expect(hasViolationCode(fieldObjectResult.violations, "PERSONAL_IDENTIFIER")).toBe(true);

    const localPhoneResult = scanCitizenMicrodata("Hubungi PIC di 081234567890 segera");
    expect(localPhoneResult.clean).toBe(false);
    expect(hasViolationCode(localPhoneResult.violations, "PERSONAL_IDENTIFIER")).toBe(true);

    const intlPhoneResult = scanCitizenMicrodata("Kontak darurat +6281234567890");
    expect(intlPhoneResult.clean).toBe(false);
    expect(hasViolationCode(intlPhoneResult.violations, "PERSONAL_IDENTIFIER")).toBe(true);
  });

  it("blocks small-cell (n = 1 or n = 2) sensitive counts in village/granular rows and CSV", () => {
    const villageCountOne = scanCitizenMicrodata([
      { desa: "Lubuk Gadang", jumlah_disabilitas: 1 },
    ]);
    expect(villageCountOne.clean).toBe(false);
    expect(hasViolationCode(villageCountOne.violations, "SMALL_CELL_DISCLOSURE")).toBe(true);

    const villageCountTwo = scanCitizenMicrodata([
      { kelurahan: "Lubuk Gadang Selatan", kasus_kekerasan: 2 },
    ]);
    expect(villageCountTwo.clean).toBe(false);
    expect(hasViolationCode(villageCountTwo.violations, "SMALL_CELL_DISCLOSURE")).toBe(true);

    const csvSmallCell = scanCitizenMicrodata(
      "desa,jenis_kerentanan,jumlah_disabilitas\nLubuk Gadang,Disabilitas Berat,1\nPadang Air Dingin,ODGJ,2",
    );
    expect(csvSmallCell.clean).toBe(false);
    expect(hasViolationCode(csvSmallCell.violations, "SMALL_CELL_DISCLOSURE")).toBe(true);
  });

  it("passes clean anonymized aggregated data, suppressed small cells, and synthetic SIM-NIK placeholders", () => {
    const cleanAggregated = scanCitizenMicrodata([
      { kecamatan: "Sangir", jumlah_disabilitas: 14, total_penerima: 120 },
      { desa: "Lubuk Gadang", jumlah_disabilitas: 3 },
      { desa: "Padang Air Dingin", jumlah_disabilitas: "<3" },
      { desa: "Bidar Alam", kasus_kekerasan: "*" },
    ]);
    expect(cleanAggregated.clean).toBe(true);
    expect(cleanAggregated.violations).toEqual([]);

    const syntheticInput = scanCitizenMicrodata({
      sim_nik: "SIM-NIK-001",
      csvPreview: "SIM-NIK Pemilik,Kecamatan,Jumlah\nSIM-NIK-001,Sangir,5\nSIM-NIK-002,Pauh Duo,8",
      tahun: 2026,
    });
    expect(syntheticInput.clean).toBe(true);
    expect(syntheticInput.violations).toEqual([]);
  });

  it("assertPrivacyGuardClean throws on violations and succeeds on clean payloads", () => {
    expect(() =>
      assertPrivacyGuardClean([
        { kecamatan: "Sangir", jumlah_disabilitas: 5, sim_nik: "SIM-NIK-001" },
      ]),
    ).not.toThrow();

    expect(() =>
      assertPrivacyGuardClean({ catatan: "NIK 1311021504900001" }),
    ).toThrow(/NIK|privasi|privacy|RAW_NIK/i);

    expect(() =>
      assertPrivacyGuardClean([{ desa: "Lubuk Gadang", jumlah_disabilitas: 1 }]),
    ).toThrow(/sel kecil|small|privasi|privacy|SMALL_CELL_DISCLOSURE/i);
  });

  it("blocks tab-delimited Excel paste (\\t) and title-row CSV bypasses", () => {
    const tsvPaste =
      "nama_lengkap\tno_hp\tjumlah_kasus_kekerasan_anak\nBudi\t081234567890\t2";
    const tsvResult = scanCitizenMicrodata(tsvPaste);
    expect(tsvResult.clean).toBe(false);
    expect(
      tsvResult.violations.filter((v) => v.code === "PERSONAL_IDENTIFIER").length,
    ).toBeGreaterThanOrEqual(3);
    expect(hasViolationCode(tsvResult.violations, "SMALL_CELL_DISCLOSURE")).toBe(true);

    const titledCsv =
      "Rekap Data OPD Solok Selatan 2026\nno_ktp,alamat_rumah,total_kasus_kekerasan_anak\n1311.0215.0490.0001,Jl. Merdeka,1 orang";
    const titledResult = scanCitizenMicrodata(titledCsv);
    expect(titledResult.clean).toBe(false);
    expect(hasViolationCode(titledResult.violations, "RAW_NIK")).toBe(true);
    expect(hasViolationCode(titledResult.violations, "PERSONAL_IDENTIFIER")).toBe(true);
    expect(hasViolationCode(titledResult.violations, "SMALL_CELL_DISCLOSURE")).toBe(true);
  });

  it("blocks dot-separated NIK, spoofed SIM-NIK-16digit, expanded PII headers/emails, and middle-token small cells", () => {
    const dottedNik = scanCitizenMicrodata("1311.0215.0490.0001");
    expect(dottedNik.clean).toBe(false);
    expect(hasViolationCode(dottedNik.violations, "RAW_NIK")).toBe(true);

    const spoofedSimNik = scanCitizenMicrodata({
      sim_nik: "SIM-NIK-1311021504900001",
    });
    expect(spoofedSimNik.clean).toBe(false);
    expect(hasViolationCode(spoofedSimNik.violations, "RAW_NIK")).toBe(true);

    const allowedSimNik = scanCitizenMicrodata({
      sim_nik: "SIM-NIK-0001",
      kecamatan: "Sangir",
      jumlah_penerima: 10,
    });
    expect(allowedSimNik.clean).toBe(true);
    expect(allowedSimNik.violations).toEqual([]);

    const expandedPiiKeys = [
      "nama",
      "email",
      "surel",
      "kontak",
      "hp",
      "telp",
      "wa",
      "no_ktp",
      "ktp",
      "nomor_telepon",
      "nomor_wa",
      "alamat_domisili",
      "nama_kepala_keluarga",
      "email_pribadi",
      "no_hp_wali",
    ];
    for (const key of expandedPiiKeys) {
      const keyResult = scanCitizenMicrodata([{ [key]: "nilai_uji" }]);
      expect(keyResult.clean).toBe(false);
      expect(hasViolationCode(keyResult.violations, "PERSONAL_IDENTIFIER")).toBe(true);
    }

    const emailValueResult = scanCitizenMicrodata(
      "Kontak resmi warga@example.go.id untuk konfirmasi",
    );
    expect(emailValueResult.clean).toBe(false);
    expect(hasViolationCode(emailValueResult.violations, "PERSONAL_IDENTIFIER")).toBe(
      true,
    );

    for (const smallValue of ["01", "02", "1 orang", "2 jiwa"]) {
      const smallCellResult = scanCitizenMicrodata([
        { desa: "Lubuk Gadang", total_kasus_kekerasan_anak: smallValue },
      ]);
      expect(smallCellResult.clean).toBe(false);
      expect(
        hasViolationCode(smallCellResult.violations, "SMALL_CELL_DISCLOSURE"),
      ).toBe(true);
    }
  });

  it("never leaks raw NIK or sensitive keys in violation messages or assertPrivacyGuardClean errors", () => {
    const leakyInputs: unknown[] = [
      { opdAnonymizedUnit: "nik_1311021504900001,x" },
      "nik_1311021504900001,jumlah",
    ];

    for (const input of leakyInputs) {
      const scanResult = scanCitizenMicrodata(input);
      expect(scanResult.clean).toBe(false);
      expect(scanResult.violations.length).toBeGreaterThan(0);
      for (const violation of scanResult.violations) {
        expect(violation.message).not.toContain("1311021504900001");
      }

      let thrown: unknown;
      try {
        assertPrivacyGuardClean(input);
      } catch (err) {
        thrown = err;
      }
      expect(thrown).toBeInstanceOf(Error);
      const errorMessage = (thrown as Error).message;
      expect(errorMessage).not.toContain("1311021504900001");
      expect(errorMessage).toMatch(
        /\b(RAW_NIK|NIK_16_DIGIT|PERSONAL_IDENTIFIER|PERSONAL_IDENTIFIER_FIELD)\b/,
      );
    }
  });
});
