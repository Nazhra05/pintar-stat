import { describe, expect, it } from "vitest";
import {
  computeLiveTableState,
  evaluateLiveTableBeat1,
  inspectLiveTableCell,
  type LiveTableBeat1Spec,
  type LiveTableSandboxSpec,
} from "./live-table-engine";

const SAMPLE_BEAT1: LiveTableBeat1Spec = {
  kind: "live-table-break",
  tableTitle: "Tabel Rekap Jalan Dinas PUPR",
  office: "Dinas PUPR Solok Selatan",
  columns: ["Kecamatan", "Panjang", "Kondisi"],
  rows: [
    { id: "r1", cells: ["Sangir", "14 km", "Baik"] },
    { id: "r2", cells: ["Koto Parik Gadang Diateh", "12500 m", "Rusak"] },
    { id: "r3", cells: ["Sungai Pagu", "8 km", "Sedang"] },
  ],
  totalLabel: "Total Panjang",
  initialTotalDisplay: "Belum dihitung",
  actionLabel: "Hitung Total",
  errorTotalDisplay: "#ERROR",
  errorFormulaBar: "#ERROR: Satuan campur & teks tercampur di angka!",
};

const SAMPLE_BEAT2: LiveTableSandboxSpec = {
  kind: "live-table-sandbox",
  mode: "guided",
  tableTitle: "Tabel Rekap Jalan Dinas PUPR",
  prompt: "Ketuk dua sel yang masih bercampur teks atau beda satuan.",
  columns: ["Kecamatan", "Panjang (Km)", "Kondisi"],
  rows: [
    {
      id: "r1",
      cells: [
        { id: "r1-kec", display: "Sangir" },
        {
          id: "r1-panjang",
          display: "14 km (Baik)",
          isSumTarget: true,
          correctRepairId: "split-14-baik",
          repairChoices: [
            {
              id: "split-14-baik",
              label: "Pisahkan: 14 (Km) dan Baik",
              repairedDisplay: "14",
              repairedNumericValue: 14,
              repairedCompanionCell: { cellId: "r1-kondisi", display: "Baik" },
              mismatchFeedback: "",
            },
            {
              id: "keep-14-km",
              label: "Ubah jadi 14 km",
              repairedDisplay: "14 km",
              repairedNumericValue: null,
              mismatchFeedback:
                "Teks 'km' masih menempel di sel angka sehingga rumus tetap error.",
            },
          ],
        },
        { id: "r1-kondisi", display: "(Kosong)" },
      ],
    },
    {
      id: "r2",
      cells: [
        { id: "r2-kec", display: "Koto Parik Gadang Diateh" },
        {
          id: "r2-panjang",
          display: "12500 m",
          isSumTarget: true,
          correctRepairId: "convert-12-5",
          repairChoices: [
            {
              id: "convert-12-5",
              label: "Konversi ke Km: 12,5",
              repairedDisplay: "12,5",
              repairedNumericValue: 12.5,
              mismatchFeedback: "",
            },
            {
              id: "keep-12500",
              label: "Hapus 'm' jadi 12500",
              repairedDisplay: "12500",
              repairedNumericValue: 12500,
              mismatchFeedback:
                "12500 masih dalam satuan meter, belum diubah ke Kilometer.",
            },
          ],
        },
        { id: "r2-kondisi", display: "Rusak" },
      ],
    },
  ],
  totalLabel: "Total Panjang",
  unitLabel: "Km",
  errorFormulaMessage:
    "#ERROR: Masih ada satuan berbeda dan teks tercampur di kolom angka.",
  solvedFormulaMessage:
    "=SUM(B2:B3) -> 26,5 Km (Semua angka memakai satuan Kilometer)",
  inlineTerm: {
    term: "Satuan vs Klasifikasi",
    meaning:
      "Satuan adalah alat ukur angka (Km), sedangkan Klasifikasi adalah pengelompokan kategori (Baik, Sedang, Rusak).",
  },
};

const SAMPLE_BEAT3: LiveTableSandboxSpec = {
  kind: "live-table-sandbox",
  mode: "practice",
  tableTitle: "Tabel Imunisasi Dinas Kesehatan",
  prompt: "Temukan dan perbaiki dua sel bermasalah langsung di dalam tabel.",
  columns: ["Puskesmas", "Jumlah", "Satuan", "Klasifikasi"],
  rows: [
    {
      id: "d1",
      cells: [
        { id: "d1-pkm", display: "Sangir" },
        { id: "d1-jml", display: "52", isSumTarget: true, numericValue: 52 },
        { id: "d1-sat", display: "Anak" },
        { id: "d1-kla", display: "Lengkap" },
      ],
    },
    {
      id: "d2",
      cells: [
        { id: "d2-pkm", display: "Muara Labuh" },
        {
          id: "d2-jml",
          display: "45 anak",
          isSumTarget: true,
          correctRepairId: "fix-45",
          repairChoices: [
            {
              id: "fix-45",
              label: "Tulis angka murni: 45",
              repairedDisplay: "45",
              repairedNumericValue: 45,
              mismatchFeedback: "",
            },
            {
              id: "keep-45-anak",
              label: "Biarkan 45 anak",
              repairedDisplay: "45 anak",
              repairedNumericValue: null,
              mismatchFeedback:
                "Teks 'anak' di dalam sel angka membuat rumus gagal menjumlah.",
            },
          ],
        },
        { id: "d2-sat", display: "Anak" },
        { id: "d2-kla", display: "Lengkap" },
      ],
    },
    {
      id: "d3",
      cells: [
        { id: "d3-pkm", display: "Pauh Duo" },
        { id: "d3-jml", display: "48", isSumTarget: true, numericValue: 48 },
        {
          id: "d3-sat",
          display: "Lengkap / Belum",
          correctRepairId: "fix-anak",
          repairChoices: [
            {
              id: "fix-anak",
              label: "Isi Satuan dengan: Anak",
              repairedDisplay: "Anak",
              repairedNumericValue: null,
              mismatchFeedback: "",
            },
            {
              id: "fill-lengkap",
              label: "Isi Satuan dengan: Lengkap",
              repairedDisplay: "Lengkap",
              repairedNumericValue: null,
              mismatchFeedback:
                "Lengkap adalah kategori klasifikasi, bukan alat ukur jumlah.",
            },
          ],
        },
        { id: "d3-kla", display: "Belum Lengkap" },
      ],
    },
    {
      id: "d4",
      cells: [
        { id: "d4-pkm", display: "Lubuk Gadang" },
        { id: "d4-jml", display: "37", isSumTarget: true, numericValue: 37 },
        { id: "d4-sat", display: "Anak" },
        { id: "d4-kla", display: "Belum Lengkap" },
      ],
    },
  ],
  totalLabel: "Total Imunisasi",
  unitLabel: "Anak",
  errorFormulaMessage:
    "#ERROR: Ada sel angka bercampur teks atau kolom Satuan berisi kategori.",
  solvedFormulaMessage:
    "=SUM(B2:B5) -> 182 Anak (Angka murni dan kolom Satuan sudah seragam)",
};

describe("LiveTableSandbox pure engine (L-19)", () => {
  it("keeps Beat 1 idle until Hitung Total is clicked, then emits concrete #ERROR bar", () => {
    const idle = evaluateLiveTableBeat1(SAMPLE_BEAT1, false);
    expect(idle.triggered).toBe(false);
    expect(idle.status).toBe("idle");
    expect(idle.totalDisplay).toBe("Belum dihitung");
    expect(idle.formulaBarMessage).toBeNull();

    const triggered = evaluateLiveTableBeat1(SAMPLE_BEAT1, true);
    expect(triggered.triggered).toBe(true);
    expect(triggered.status).toBe("error");
    expect(triggered.totalDisplay).toBe("#ERROR");
    expect(triggered.formulaBarMessage).toBe(
      "#ERROR: Satuan campur & teks tercampur di angka!",
    );
  });

  it("recalculates Beat 2 from #ERROR to 26,5 Km only when both cells have exact repairs and updates companion cell", () => {
    const initial = computeLiveTableState(SAMPLE_BEAT2, {});
    expect(initial.solved).toBe(false);
    expect(initial.totalDisplay).toBe("#ERROR");
    expect(initial.formulaStatus).toBe("error");
    expect(initial.remainingBrokenCount).toBe(2);

    const partial = computeLiveTableState(SAMPLE_BEAT2, {
      "r1-panjang": "split-14-baik",
    });
    expect(partial.solved).toBe(false);
    expect(partial.totalDisplay).toBe("#ERROR");
    expect(partial.remainingBrokenCount).toBe(1);
    expect(partial.cellDisplayById["r1-panjang"]).toBe("14");
    expect(partial.cellDisplayById["r1-kondisi"]).toBe("Baik");

    const wrongChoice = computeLiveTableState(SAMPLE_BEAT2, {
      "r1-panjang": "split-14-baik",
      "r2-panjang": "keep-12500",
    });
    expect(wrongChoice.solved).toBe(false);
    expect(wrongChoice.totalDisplay).toBe("#ERROR");
    expect(wrongChoice.formulaMessage).toContain("meter");

    const solved = computeLiveTableState(SAMPLE_BEAT2, {
      "r1-panjang": "split-14-baik",
      "r2-panjang": "convert-12-5",
    });
    expect(solved.solved).toBe(true);
    expect(solved.totalDisplay).toBe("26,5 Km");
    expect(solved.formulaStatus).toBe("valid");
    expect(solved.remainingBrokenCount).toBe(0);
    expect(solved.inlineTerm?.term).toBe("Satuan vs Klasifikasi");
  });

  it("identifies clean vs broken cells in Beat 3 calmly and snaps to 182 Anak once both flaws are fixed", () => {
    const cleanInspection = inspectLiveTableCell(SAMPLE_BEAT3, "d1-jml", {});
    expect(cleanInspection.kind).toBe("clean");
    expect(cleanInspection.message).toBe("Sel ini sudah rapi");

    const brokenInspection = inspectLiveTableCell(SAMPLE_BEAT3, "d2-jml", {});
    expect(brokenInspection.kind).toBe("needs-repair");
    expect(brokenInspection.repairChoices).toHaveLength(2);

    const wrongAttempt = computeLiveTableState(SAMPLE_BEAT3, {
      "d2-jml": "keep-45-anak",
      "d3-sat": "fix-anak",
    });
    expect(wrongAttempt.solved).toBe(false);
    expect(wrongAttempt.totalDisplay).toBe("#ERROR");

    const solved = computeLiveTableState(SAMPLE_BEAT3, {
      "d2-jml": "fix-45",
      "d3-sat": "fix-anak",
    });
    expect(solved.solved).toBe(true);
    expect(solved.totalDisplay).toBe("182 Anak");
    expect(solved.formulaStatus).toBe("valid");
    expect(solved.cellDisplayById["d2-jml"]).toBe("45");
    expect(solved.cellDisplayById["d3-sat"]).toBe("Anak");

    const repairedInspection = inspectLiveTableCell(SAMPLE_BEAT3, "d2-jml", {
      "d2-jml": "fix-45",
    });
    expect(repairedInspection.kind).toBe("repaired");
    expect(repairedInspection.message).toBe("Sel ini sudah rapi");
  });
});
