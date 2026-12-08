import { describe, expect, it } from "vitest";
import {
  evaluateBeat1Collision,
  evaluatePracticeCaseDecision,
  evaluateShelfMatch,
  NEW_COLLECTION_CHOICE_ID,
  summarizeShelfPractice,
  type DataShelfBeat1Spec,
  type DataShelfBeat2Spec,
  type DataShelfBeat3Spec,
} from "./data-shelf-engine";

const SAMPLE_BEAT1: DataShelfBeat1Spec = {
  kind: "data-shelf-collision",
  office: "Dinas Sosial Solok Selatan",
  planTitle: "Survei Jumlah Penduduk Miskin per Kecamatan",
  costLabel: "Rp 42 juta",
  timeLabel: "3 minggu",
  actionLabel: "Jalankan Rencana",
  collisionSource: "Rak Data BPS / INDAH",
  collisionTitle: "Data Penduduk Miskin Kabupaten sudah terbit gratis bulan lalu!",
  wasteSummary: "Rp 42 jt terbuang",
  inlineTerm: {
    term: "Portal INDAH",
    meaning:
      "Katalog data resmi BPS tempat memeriksa apakah data statistik sudah terbit sebelum OPD mendata baru.",
  },
};

const SAMPLE_BEAT2: DataShelfBeat2Spec = {
  kind: "data-shelf-guided",
  prompt: "Ketuk data di rak yang menjawab kebutuhan rapat bidang ini.",
  shelfItems: [
    {
      id: "shelf-miskin",
      title: "Jumlah Penduduk Miskin per Kecamatan",
      source: "BPS",
      scope: "Per Kecamatan",
      period: "Tahun Ini",
    },
    {
      id: "shelf-sekolah",
      title: "Jumlah Sekolah SD-SMP Negeri per Kecamatan",
      source: "Disdik / Forum SDI",
      scope: "Per Kecamatan",
      period: "Tahun Ini",
    },
  ],
  requestOffice: "Bidang Sosial",
  requestTitle: "Data angka kemiskinan kecamatan untuk rapat anggaran",
  expectedChoiceId: "shelf-miskin",
  newCollectionLabel: "Tidak ada di rak -> Data baru",
  matchedMessage: "Cocok! Pakai data resmi, hemat Rp 42 jt.",
  savingsBadge: "Hemat Rp 42 jt",
  mismatchFeedbackByChoice: {
    "shelf-sekolah": "Data sekolah tidak menjawab kebutuhan angka kemiskinan.",
    [NEW_COLLECTION_CHOICE_ID]:
      "Padahal data yang diminta sudah ada di rak nomor 1.",
  },
};

const SAMPLE_BEAT3: DataShelfBeat3Spec = {
  kind: "data-shelf-matcher",
  shelfTitle: "Rak Data Resmi",
  shelfItems: [
    {
      id: "shelf-miskin",
      title: "Penduduk Miskin per Kecamatan",
      source: "BPS",
      scope: "Per Kecamatan",
      period: "Tahun Ini",
    },
    {
      id: "shelf-ekonomi",
      title: "Laju Pertumbuhan Ekonomi Daerah",
      source: "BPS",
      scope: "Kabupaten",
      period: "Tahun Lalu",
    },
    {
      id: "shelf-puskesmas",
      title: "Jumlah Puskesmas per Kecamatan",
      source: "Dinkes / Forum SDI",
      scope: "Per Kecamatan",
      period: "Tahun Ini",
    },
  ],
  newCollectionButtonLabel: "Buat Pendataan Baru",
  cases: [
    {
      id: "case-ekonomi",
      office: "Bagian Ekonomi",
      proposalText:
        "Butuh angka pertumbuhan ekonomi Solok Selatan tahun lalu untuk bahan paparan Bupati.",
      expectedAction: "use-official",
      expectedShelfItemId: "shelf-ekonomi",
      estimatedCostJuta: 35,
      estimatedWeeks: 2,
      correctFeedback: "Tepat! Data pertumbuhan ekonomi tahun lalu ada di rak resmi.",
      wrongActionFeedback:
        "Periksa rak nomor 2: angka pertumbuhan ekonomi tahun lalu sudah tersedia.",
      wrongShelfFeedback: {
        "shelf-miskin": "Rak ini berisi data kemiskinan, bukan pertumbuhan ekonomi.",
        "shelf-puskesmas": "Rak ini berisi jumlah puskesmas, bukan ekonomi.",
      },
    },
    {
      id: "case-pupr",
      office: "Dinas PUPR",
      proposalText:
        "Butuh daftar titik saluran irigasi rusak minggu ini untuk jadwal perbaikan alat berat.",
      expectedAction: "new-collection",
      expectedShelfItemId: null,
      estimatedCostJuta: 28,
      estimatedWeeks: 2,
      correctFeedback:
        "Tepat! Data titik irigasi rusak minggu ini belum tersedia di rak resmi.",
      wrongActionFeedback:
        "Data kerusakan irigasi minggu ini tidak tersedia di rak resmi.",
      wrongShelfFeedback: {
        "shelf-miskin": "Data kemiskinan tidak memuat titik saluran irigasi.",
        "shelf-ekonomi": "Data pertumbuhan ekonomi tidak memuat saluran irigasi.",
        "shelf-puskesmas": "Data puskesmas tidak memuat saluran irigasi.",
      },
    },
    {
      id: "case-bappeda",
      office: "Bappeda",
      proposalText:
        "Butuh sebaran jumlah puskesmas tiap kecamatan sebagai dasar pemetaan layanan.",
      expectedAction: "use-official",
      expectedShelfItemId: "shelf-puskesmas",
      estimatedCostJuta: 30,
      estimatedWeeks: 2,
      correctFeedback: "Tepat! Jumlah puskesmas per kecamatan sudah ada di rak nomor 3.",
      wrongActionFeedback:
        "Lihat rak nomor 3: jumlah puskesmas per kecamatan sudah tersedia.",
      wrongShelfFeedback: {
        "shelf-miskin": "Rak nomor 1 berisi penduduk miskin, bukan puskesmas.",
        "shelf-ekonomi": "Rak nomor 2 berisi pertumbuhan ekonomi, bukan puskesmas.",
      },
    },
  ],
};

describe("DataShelfMatcher pure engine (L-18)", () => {
  it("keeps Beat 1 in planned state until triggered, then reveals collision and inline Portal INDAH term", () => {
    const before = evaluateBeat1Collision(SAMPLE_BEAT1, false);
    expect(before.triggered).toBe(false);
    expect(before.status).toBe("planned");
    expect(before.collisionBanner).toBeNull();
    expect(before.wasteHighlight).toBeNull();
    expect(before.inlineTerm).toBeNull();

    const after = evaluateBeat1Collision(SAMPLE_BEAT1, true);
    expect(after.triggered).toBe(true);
    expect(after.status).toBe("collision");
    expect(after.collisionBanner).toBe(SAMPLE_BEAT1.collisionTitle);
    expect(after.wasteHighlight).toBe("Rp 42 jt terbuang");
    expect(after.inlineTerm?.term).toBe("Portal INDAH");
  });

  it("evaluates Beat 2 shelf matching with exact savings on match and specific mismatch feedback on wrong tap", () => {
    const empty = evaluateShelfMatch(SAMPLE_BEAT2, "");
    expect(empty.valid).toBe(false);
    expect(empty.matched).toBe(false);

    const wrongShelf = evaluateShelfMatch(SAMPLE_BEAT2, "shelf-sekolah");
    expect(wrongShelf.valid).toBe(true);
    expect(wrongShelf.matched).toBe(false);
    expect(wrongShelf.savingsBadge).toBeNull();
    expect(wrongShelf.feedback).toContain("Data sekolah");

    const wrongNew = evaluateShelfMatch(SAMPLE_BEAT2, NEW_COLLECTION_CHOICE_ID);
    expect(wrongNew.valid).toBe(true);
    expect(wrongNew.matched).toBe(false);
    expect(wrongNew.feedback).toContain("rak nomor 1");

    const right = evaluateShelfMatch(SAMPLE_BEAT2, "shelf-miskin");
    expect(right.valid).toBe(true);
    expect(right.matched).toBe(true);
    expect(right.savingsBadge).toBe("Hemat Rp 42 jt");
    expect(right.matchedShelfItemId).toBe("shelf-miskin");
  });

  it("routes all 3 Beat 3 cases deterministically and computes live savings and efficiency summary", () => {
    const wrongCase1 = evaluatePracticeCaseDecision(
      SAMPLE_BEAT3,
      "case-ekonomi",
      NEW_COLLECTION_CHOICE_ID,
    );
    expect(wrongCase1.isCorrect).toBe(false);
    expect(wrongCase1.savedCostJuta).toBe(0);

    const wrongShelfCase1 = evaluatePracticeCaseDecision(
      SAMPLE_BEAT3,
      "case-ekonomi",
      "shelf-miskin",
    );
    expect(wrongShelfCase1.isCorrect).toBe(false);
    expect(wrongShelfCase1.feedback).toContain("kemiskinan");

    const rightCase1 = evaluatePracticeCaseDecision(
      SAMPLE_BEAT3,
      "case-ekonomi",
      "shelf-ekonomi",
    );
    expect(rightCase1.isCorrect).toBe(true);
    expect(rightCase1.action).toBe("use-official");
    expect(rightCase1.savedCostJuta).toBe(35);
    expect(rightCase1.savedWeeks).toBe(2);

    const wrongCase2 = evaluatePracticeCaseDecision(
      SAMPLE_BEAT3,
      "case-pupr",
      "shelf-miskin",
    );
    expect(wrongCase2.isCorrect).toBe(false);

    const rightCase2 = evaluatePracticeCaseDecision(
      SAMPLE_BEAT3,
      "case-pupr",
      NEW_COLLECTION_CHOICE_ID,
    );
    expect(rightCase2.isCorrect).toBe(true);
    expect(rightCase2.action).toBe("new-collection");
    expect(rightCase2.savedCostJuta).toBe(0);

    const rightCase3 = evaluatePracticeCaseDecision(
      SAMPLE_BEAT3,
      "case-bappeda",
      "shelf-puskesmas",
    );
    expect(rightCase3.isCorrect).toBe(true);
    expect(rightCase3.savedCostJuta).toBe(30);

    const summary = summarizeShelfPractice(
      SAMPLE_BEAT3,
      ["case-ekonomi", "case-pupr", "case-bappeda"],
      1,
    );
    expect(summary.allSolved).toBe(true);
    expect(summary.solvedCount).toBe(3);
    expect(summary.totalCases).toBe(3);
    expect(summary.reusedCount).toBe(2);
    expect(summary.newCollectionsCount).toBe(1);
    expect(summary.savedCostJuta).toBe(65);
    expect(summary.savedWeeks).toBe(4);
    expect(summary.mistakeCount).toBe(1);
  });
});
