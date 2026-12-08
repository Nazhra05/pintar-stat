import { assertValidFeedbackPayload } from "@/domain/assessment/feedback-validator";
import type {
  FeedbackPayload,
  GsbpmRailMode,
  ModuleId,
  SDIStageTag,
} from "@/domain/curriculum/types";
import type { CaseId } from "@/domain/learning/case-bank";
import type {
  DataShelfBeat1Spec,
  DataShelfBeat2Spec,
  DataShelfBeat3Spec,
} from "@/domain/learning/data-shelf-engine";
import type {
  LiveTableBeat1Spec,
  LiveTableSandboxSpec,
} from "@/domain/learning/live-table-engine";
import type { UnitMasteryConfig } from "@/domain/learning/mastery-loop";
import type {
  ArtifactSpotPracticeSpec,
  MiniRoleSortSpec,
  TakeawayCardSpec,
  UnitCoachReference,
  UnitVisualCue,
  VisualHookSpec,
} from "@/domain/learning/visual-primitives";

export type MicroSessionEmbed =
  | {
      kind: "romantik-simulator";
      initialUsesSampling?: boolean;
      initialIsStrategicMetric?: boolean;
      initialCheckedIndah?: boolean;
    }
  | {
      kind: "gate1-simulator";
      initialMissingRatePercent?: number;
      initialInvalidCodePercent?: number;
      initialHasSignOffApproval?: boolean;
    }
  | {
      kind: "case-workbench";
      caseId: CaseId;
    }
  | {
      kind: "defect-spotter";
    }
  | {
      kind: "mini-role-sort";
      sortSpec: MiniRoleSortSpec;
    }
  | {
      kind: "artifact-spot";
      spotSpec: ArtifactSpotPracticeSpec;
    }
  | {
      kind: "data-shelf-matcher";
      shelfSpec: DataShelfBeat3Spec;
    }
  | {
      kind: "live-table-sandbox";
      tableSpec: LiveTableSandboxSpec;
    }
  | {
      kind: "quick-check";
      question: string;
      options: ReadonlyArray<{
        id: string;
        label: string;
        isCorrect: boolean;
      }>;
      correctFeedback: FeedbackPayload;
      incorrectFeedback: FeedbackPayload;
    };

export interface GlossaryReference {
  termId?: string;
  term: string;
}

export interface MicroSessionUnit {
  unitId: string;
  unitNumber: number;
  title: string;
  estMinutes: number;
  sdiSubtask: string;
  activeRail: GsbpmRailMode;
  epssCodes: readonly string[];
  glossaryTerms: readonly GlossaryReference[];
  beat1Hook?: VisualHookSpec;
  visualCue?: UnitVisualCue;
  dataShelfBeat1?: DataShelfBeat1Spec;
  dataShelfBeat2?: DataShelfBeat2Spec;
  dataShelfBeat3?: DataShelfBeat3Spec;
  liveTableBeat1?: LiveTableBeat1Spec;
  liveTableBeat2?: LiveTableSandboxSpec;
  liveTableBeat3?: LiveTableSandboxSpec;
  beat4Mastery?: UnitMasteryConfig;
  beat4Takeaway?: TakeawayCardSpec;
  coachReference?: UnitCoachReference;
  masalahNyata: {
    headline: string;
    narrative: string;
  };
  contohTerpandu: {
    title: string;
    stateAHint: string;
    stateBHint: string;
    stateCHint: string;
    keyPoints: readonly string[];
  };
  terapanLab: {
    title: string;
    instruction: string;
    embed: MicroSessionEmbed;
  };
  aksiJa: {
    jobAidCode: string;
    title: string;
    checklistSteps: readonly string[];
    archiveNameTemplate: string;
  };
}

export interface InteractiveModuleDefinition {
  moduleId: ModuleId;
  title: string;
  subtitle: string;
  sdiStageTag: SDIStageTag;
  activeRail: GsbpmRailMode;
  estJp: number;
  learningObjectiveIds: readonly string[];
  epssCodes: readonly string[];
  misconceptionIds: readonly string[];
  nextModuleId?: ModuleId;
  units: readonly MicroSessionUnit[];
}

const MOD_01_U1_BEAT3_SPEC: DataShelfBeat3Spec = {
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
      id: "u1-case-ekonomi",
      office: "Bagian Ekonomi",
      proposalText:
        "Butuh angka pertumbuhan ekonomi Solok Selatan tahun lalu untuk bahan paparan Bupati.",
      scopeNote: "Bahan paparan pimpinan",
      expectedAction: "use-official",
      expectedShelfItemId: "shelf-ekonomi",
      estimatedCostJuta: 35,
      estimatedWeeks: 2,
      correctFeedback:
        "Tepat! Angka pertumbuhan ekonomi tahun lalu sudah tersedia di rak nomor 2.",
      wrongActionFeedback:
        "Periksa rak nomor 2: laju pertumbuhan ekonomi tahun lalu sudah terbit resmi.",
      wrongShelfFeedback: {
        "shelf-miskin":
          "Rak nomor 1 memuat angka kemiskinan, bukan pertumbuhan ekonomi.",
        "shelf-puskesmas":
          "Rak nomor 3 memuat jumlah puskesmas, bukan pertumbuhan ekonomi.",
      },
    },
    {
      id: "u1-case-pupr",
      office: "Dinas PUPR",
      proposalText:
        "Butuh daftar titik saluran irigasi rusak minggu ini untuk jadwal perbaikan alat berat.",
      scopeNote: "Jadwal kerja mingguan",
      expectedAction: "new-collection",
      expectedShelfItemId: null,
      estimatedCostJuta: 28,
      estimatedWeeks: 2,
      correctFeedback:
        "Tepat! Titik kerusakan irigasi minggu ini belum ada di rak, jadi perlu pendataan baru.",
      wrongActionFeedback:
        "Daftar titik saluran irigasi rusak minggu ini tidak tersedia di rak resmi.",
      wrongShelfFeedback: {
        "shelf-miskin":
          "Data penduduk miskin di rak tidak memuat kondisi saluran irigasi.",
        "shelf-ekonomi":
          "Data pertumbuhan ekonomi tidak memuat daftar titik irigasi rusak.",
        "shelf-puskesmas":
          "Data jumlah puskesmas tidak memuat titik saluran irigasi.",
      },
    },
    {
      id: "u1-case-bappeda",
      office: "Bappeda",
      proposalText:
        "Butuh sebaran jumlah puskesmas tiap kecamatan sebagai dasar pemetaan layanan.",
      scopeNote: "Pemetaan wilayah kecamatan",
      expectedAction: "use-official",
      expectedShelfItemId: "shelf-puskesmas",
      estimatedCostJuta: 30,
      estimatedWeeks: 2,
      correctFeedback:
        "Tepat! Sebaran jumlah puskesmas per kecamatan sudah tersedia di rak nomor 3.",
      wrongActionFeedback:
        "Lihat rak nomor 3: jumlah puskesmas per kecamatan sudah tersedia resmi.",
      wrongShelfFeedback: {
        "shelf-miskin":
          "Rak nomor 1 memuat penduduk miskin, bukan sebaran puskesmas.",
        "shelf-ekonomi":
          "Rak nomor 2 memuat pertumbuhan ekonomi, bukan sebaran puskesmas.",
      },
    },
  ],
};

const MOD_01_U2_BEAT3_SPEC: LiveTableSandboxSpec = {
  kind: "live-table-sandbox",
  mode: "practice",
  tableTitle: "Tabel Imunisasi Dinas Kesehatan",
  prompt: "Temukan dan perbaiki dua sel bermasalah langsung di dalam tabel.",
  columns: ["Puskesmas", "Jumlah", "Satuan", "Klasifikasi"],
  rows: [
    {
      id: "u2-b3-r1",
      cells: [
        { id: "u2-b3-r1-pkm", display: "Sangir" },
        { id: "u2-b3-r1-jml", display: "52", isSumTarget: true, numericValue: 52 },
        { id: "u2-b3-r1-sat", display: "Anak" },
        { id: "u2-b3-r1-kla", display: "Lengkap" },
      ],
    },
    {
      id: "u2-b3-r2",
      cells: [
        { id: "u2-b3-r2-pkm", display: "Muara Labuh" },
        {
          id: "u2-b3-r2-jml",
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
              id: "keep-45-text",
              label: "Biarkan 45 anak",
              repairedDisplay: "45 anak",
              repairedNumericValue: null,
              mismatchFeedback:
                "Teks 'anak' yang menempel di angka membuat rumus penjumlahan gagal.",
            },
            {
              id: "write-45-orang",
              label: "Ubah jadi 45 orang",
              repairedDisplay: "45 orang",
              repairedNumericValue: null,
              mismatchFeedback:
                "Menulis teks di sel angka tetap membuat rumus gagal menjumlah.",
            },
          ],
        },
        { id: "u2-b3-r2-sat", display: "Anak" },
        { id: "u2-b3-r2-kla", display: "Lengkap" },
      ],
    },
    {
      id: "u2-b3-r3",
      cells: [
        { id: "u2-b3-r3-pkm", display: "Pauh Duo" },
        { id: "u2-b3-r3-jml", display: "48", isSumTarget: true, numericValue: 48 },
        {
          id: "u2-b3-r3-sat",
          display: "Lengkap / Belum",
          correctRepairId: "fix-satuan-anak",
          repairChoices: [
            {
              id: "fix-satuan-anak",
              label: "Ganti Satuan jadi: Anak",
              repairedDisplay: "Anak",
              repairedNumericValue: null,
              mismatchFeedback: "",
            },
            {
              id: "satuan-lengkap",
              label: "Ganti Satuan jadi: Lengkap",
              repairedDisplay: "Lengkap",
              repairedNumericValue: null,
              mismatchFeedback:
                "Lengkap adalah kelompok kondisi, bukan alat ukur jumlah.",
            },
            {
              id: "satuan-persen",
              label: "Ganti Satuan jadi: Persen",
              repairedDisplay: "Persen",
              repairedNumericValue: null,
              mismatchFeedback:
                "Kolom Jumlah berisi hitungan jiwa anak, bukan persentase.",
            },
          ],
        },
        { id: "u2-b3-r3-kla", display: "Belum Lengkap" },
      ],
    },
    {
      id: "u2-b3-r4",
      cells: [
        { id: "u2-b3-r4-pkm", display: "Lubuk Gadang" },
        { id: "u2-b3-r4-jml", display: "37", isSumTarget: true, numericValue: 37 },
        { id: "u2-b3-r4-sat", display: "Anak" },
        { id: "u2-b3-r4-kla", display: "Belum Lengkap" },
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

export const MOD_01_DEFINITION: InteractiveModuleDefinition = {
  moduleId: "MOD-01",
  title: "Perencanaan Data & Kesiapan Sebelum Turun Lapangan",
  subtitle:
    "Cek data yang sudah tersedia, samakan Standar Data dan metadata awal, tentukan jalur ROMANTIK, lalu uji templat sebelum dikirim.",
  sdiStageTag: "Stage 1",
  activeRail: "both",
  estJp: 1.0,
  learningObjectiveIds: ["LO-03", "LO-04", "LO-05"],
  epssCodes: ["1.1.1", "1.2.1", "2.2.1", "3.1.1", "3.1.2", "3.1.3", "4.3.2", "5.2.1"],
  misconceptionIds: ["M-01", "M-02", "M-04", "M-09", "M-14"],
  nextModuleId: "MOD-02",
  units: [
    {
      unitId: "MOD-01-U1",
      unitNumber: 1,
      title: "Cek Data yang Sudah Ada",
      estMinutes: 3,
      sdiSubtask: "Tahap Perencanaan: Cek Portal INDAH & Daftar Data",
      activeRail: "metadata",
      epssCodes: ["1.1.1", "1.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-15", term: "INDAH" },
      ],
      dataShelfBeat1: {
        kind: "data-shelf-collision",
        office: "Dinas Sosial Solok Selatan",
        planTitle: "Survei Jumlah Penduduk Miskin per Kecamatan",
        costLabel: "Rp 42 juta",
        timeLabel: "3 minggu",
        actionLabel: "Jalankan Rencana",
        collisionSource: "Rak Data BPS / INDAH",
        collisionTitle:
          "Data Penduduk Miskin Kabupaten sudah terbit gratis bulan lalu!",
        wasteSummary: "Rp 42 jt terbuang",
        inlineTerm: {
          term: "Portal INDAH",
          meaning:
            "Katalog resmi BPS tempat memeriksa apakah data statistik dasar atau sektoral sudah tersedia sebelum OPD membuat survei baru.",
        },
      },
      dataShelfBeat2: {
        kind: "data-shelf-guided",
        prompt: "Ketuk data di rak yang menjawab kebutuhan rapat bidang ini.",
        shelfItems: [
          {
            id: "shelf-kemiskinan",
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
        expectedChoiceId: "shelf-kemiskinan",
        newCollectionLabel: "Tidak ada di rak -> Data baru",
        matchedMessage: "Cocok! Pakai data resmi, hemat Rp 42 jt.",
        savingsBadge: "Hemat Rp 42 jt",
        mismatchFeedbackByChoice: {
          "shelf-sekolah":
            "Data sekolah tidak menjawab kebutuhan angka kemiskinan kecamatan.",
          "new-collection":
            "Padahal data angka kemiskinan kecamatan sudah ada di rak nomor 1.",
        },
        inlineTerm: {
          term: "Daftar Data Satu Data",
          meaning:
            "Daftar data resmi lintas OPD yang disepakati Forum Satu Data agar instansi saling memanfaatkan data yang sudah tersedia.",
        },
      },
      dataShelfBeat3: MOD_01_U1_BEAT3_SPEC,
      beat4Mastery: {
        transferCheck: {
          kind: "transfer-choice",
          context:
            "Dinas Pertanian membutuhkan data luas panen padi tingkat nagari minggu ini, sedangkan di Portal INDAH hanya ada total kabupaten tahun lalu.",
          question: "Langkah mana yang paling tepat untuk Dinas Pertanian?",
          options: [
            {
              id: "pakai-indah-saja",
              label: "Pakai data total kabupaten tahun lalu di INDAH saja",
              isCorrect: false,
              feedback:
                "Total kabupaten tahun lalu tidak menjawab rincian luas panen tingkat nagari minggu ini.",
            },
            {
              id: "kumpul-nagari",
              label:
                "Kumpulkan di tingkat nagari minggu ini, pakai data kabupaten sebagai pembanding",
              isCorrect: true,
              feedback:
                "Tepat! Cek kesesuaian topik, wilayah, dan waktu di katalog resmi sebelum memutuskan pendataan baru.",
            },
          ],
        },
        mistakeRequeue: {
          kind: "transfer-choice",
          context:
            "Bagian Hukum membutuhkan daftar peraturan daerah yang aktif tahun ini, sementara data tersebut belum ada di katalog resmi maupun daftar data antar-OPD.",
          question: "Apa keputusan yang tepat sebelum menyusun formulir?",
          options: [
            {
              id: "buat-baru",
              label:
                "Buat pendataan baru karena topik dan rinciannya belum tersedia di rak resmi",
              isCorrect: true,
              feedback:
                "Tepat! Pendataan baru dibuat ketika data yang dibutuhkan memang belum tersedia di katalog resmi.",
            },
            {
              id: "ambil-lain",
              label:
                "Ambil data OPD lain di rak resmi meskipun topiknya berbeda",
              isCorrect: false,
              feedback:
                "Data resmi hanya dipakai ulang bila topik, wilayah, dan periodenya memang menjawab kebutuhan.",
            },
          ],
        },
      },
      beat4Takeaway: {
        headline:
          "Cek kecocokan topik, wilayah, dan tahun di INDAH & Daftar Data sebelum membuat pendataan baru.",
        cues: [],
        toolCta: {
          label: "Buka Panduan Perencanaan di Alat Kerja",
          jobAidCode: "JA-02",
        },
        nextBridge: "",
      },
      coachReference: {
        epssIndicators: ["1.1.1", "1.2.1"],
        coachNote:
          "Pembina mendampingi pengecekan INDAH (GSBPM 3.1.5) dan penyusunan Daftar Data Forum SDI (Okt T-1 s.d. Jan T) untuk mencegah duplikasi kegiatan.",
      },
      masalahNyata: {
        headline: "Cek Rak Data Sebelum Cetak Formulir",
        narrative:
          "Jalankan rencana survei Dinas Sosial di bawah ini untuk melihat apa yang terjadi saat data resmi ternyata sudah terbit.",
      },
      contohTerpandu: {
        title: "Cocokkan Kebutuhan dengan Rak Data Resmi",
        stateAHint:
          "Periksa kesesuaian topik, wilayah, dan waktu antara kebutuhan OPD dan daftar data resmi.",
        stateBHint:
          "Cocokkan kebutuhan rapat bidang dengan data yang tersedia di rak resmi sebelum menyusun rencana baru.",
        stateCHint:
          "Verifikasi cakupan topik, wilayah, dan periode pada rak data resmi sebelum membuat pendataan baru.",
        keyPoints: [
          "Periksa kesesuaian topik, wilayah, dan periode pada katalog resmi lebih dulu.",
          "Buat pendataan baru hanya jika data dengan cakupan tersebut memang belum tersedia.",
        ],
      },
      terapanLab: {
        title: "Cek Usulan OPD pada Rak Data Resmi",
        instruction:
          "Cocokkan tiap usulan dengan Rak Data Resmi, atau pilih pendataan baru jika belum tersedia.",
        embed: {
          kind: "data-shelf-matcher",
          shelfSpec: MOD_01_U1_BEAT3_SPEC,
        },
      },
      aksiJa: {
        jobAidCode: "JA-02",
        title: "Kartu Pegangan: Cek Data Resmi Sebelum Mendata",
        checklistSteps: [
          "Periksa kecocokan topik, wilayah, dan tahun di Portal INDAH serta Daftar Data.",
          "Simpan bukti pengecekan pada berkas perencanaan kegiatan OPD.",
        ],
        archiveNameTemplate: "[NamaOPD]_01_Cek_INDAH_DaftarData",
      },
    },
    {
      unitId: "MOD-01-U2",
      unitNumber: 2,
      title: "Pisahkan Satuan dari Klasifikasi",
      estMinutes: 3,
      sdiSubtask: "Tahap Perencanaan: Standar Data Statistik",
      activeRail: "metadata",
      epssCodes: ["1.1.1", "1.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-02", term: "Standar Data Statistik (SDS)" },
      ],
      liveTableBeat1: {
        kind: "live-table-break",
        tableTitle: "Tabel Rekap Jalan Dinas PUPR",
        office: "Dinas PUPR Solok Selatan",
        columns: ["Kecamatan", "Panjang", "Kondisi"],
        rows: [
          { id: "b1-sangir", cells: ["Sangir", "14 km", "Baik"] },
          {
            id: "b1-kpgd",
            cells: ["Koto Parik Gadang Diateh", "12500 m", "Rusak"],
          },
          { id: "b1-sungai-pagu", cells: ["Sungai Pagu", "8 km", "Sedang"] },
        ],
        totalLabel: "Total Panjang",
        initialTotalDisplay: "Belum dihitung",
        actionLabel: "Hitung Total",
        errorTotalDisplay: "#ERROR",
        errorFormulaBar: "#ERROR: Satuan campur & teks tercampur di angka!",
      },
      liveTableBeat2: {
        kind: "live-table-sandbox",
        mode: "guided",
        tableTitle: "Tabel Rekap Jalan Dinas PUPR",
        prompt:
          "Ketuk dua sel yang masih bercampur atau berbeda satuan untuk merapikannya.",
        columns: ["Kecamatan", "Panjang (Km)", "Kondisi"],
        rows: [
          {
            id: "b2-r1",
            cells: [
              { id: "b2-r1-kec", display: "Sangir" },
              {
                id: "b2-r1-panjang",
                display: "14 km (Baik)",
                isSumTarget: true,
                correctRepairId: "split-14-baik",
                repairChoices: [
                  {
                    id: "split-14-baik",
                    label: "Pisahkan: 14 (Km) dan Baik",
                    repairedDisplay: "14",
                    repairedNumericValue: 14,
                    repairedCompanionCell: {
                      cellId: "b2-r1-kondisi",
                      display: "Baik",
                    },
                    mismatchFeedback: "",
                  },
                  {
                    id: "keep-14-km",
                    label: "Ubah jadi 14 km saja",
                    repairedDisplay: "14 km",
                    repairedNumericValue: null,
                    mismatchFeedback:
                      "Teks 'km' dan angka masih menyatu sehingga rumus tetap gagal menjumlah.",
                  },
                  {
                    id: "only-baik",
                    label: "Tulis Baik di kolom Panjang",
                    repairedDisplay: "Baik",
                    repairedNumericValue: null,
                    mismatchFeedback:
                      "Baik adalah kategori kondisi, bukan angka panjang jalan.",
                  },
                ],
              },
              { id: "b2-r1-kondisi", display: "(Belum terisi)" },
            ],
          },
          {
            id: "b2-r2",
            cells: [
              { id: "b2-r2-kec", display: "Koto Parik Gadang Diateh" },
              {
                id: "b2-r2-panjang",
                display: "12500 m",
                isSumTarget: true,
                correctRepairId: "convert-12-5",
                repairChoices: [
                  {
                    id: "convert-12-5",
                    label: "Ubah ke Km: 12,5",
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
                      "Angka 12500 masih dalam satuan meter, belum diubah ke Kilometer.",
                  },
                  {
                    id: "wrong-1-25",
                    label: "Ubah ke Km: 1,25",
                    repairedDisplay: "1,25",
                    repairedNumericValue: 1.25,
                    mismatchFeedback:
                      "12.500 meter dibagi 1.000 menjadi 12,5 Kilometer, bukan 1,25.",
                  },
                ],
              },
              { id: "b2-r2-kondisi", display: "Rusak" },
            ],
          },
        ],
        totalLabel: "Total Panjang",
        unitLabel: "Km",
        errorFormulaMessage:
          "#ERROR: Satuan campur & teks tercampur di kolom angka.",
        solvedFormulaMessage:
          "=SUM(B2:B3) -> 26,5 Km (Semua angka memakai satuan Kilometer)",
        inlineTerm: {
          term: "Satuan vs Klasifikasi",
          meaning:
            "Satuan adalah alat ukur angka (Km), sedangkan Klasifikasi adalah pengelompokan kategori (Baik, Sedang, Rusak).",
        },
      },
      liveTableBeat3: MOD_01_U2_BEAT3_SPEC,
      beat4Mastery: {
        transferCheck: {
          kind: "two-slot-match",
          context:
            "Dinas Sosial menyusun indikator Jumlah Keluarga Penerima Bantuan menurut Desil Kesejahteraan.",
          prompt:
            "Pasangkan bagian indikator berikut ke kolom Satuan atau Klasifikasi.",
          slots: [
            { id: "satuan", label: "Satuan" },
            { id: "klasifikasi", label: "Klasifikasi" },
          ],
          items: [
            {
              id: "keluarga",
              label: "Keluarga",
              correctSlotId: "satuan",
              wrongHint:
                "Keluarga adalah alat ukur jumlah unitnya, bukan pengelompokan kategori.",
            },
            {
              id: "desil",
              label: "Desil 1-4",
              correctSlotId: "klasifikasi",
              wrongHint:
                "Desil 1-4 mengelompokkan tingkat kesejahteraan, bukan alat ukur angka.",
            },
          ],
          solvedFeedback:
            "Tepat! Keluarga adalah Satuan ukur jumlahnya, sedangkan Desil 1-4 adalah Klasifikasi kelompoknya.",
        },
        mistakeRequeue: {
          kind: "transfer-choice",
          context:
            "Tabel rekap luas tanam padi di Dinas Pertanian memiliki baris berisi '12 hektare' dan '8500 meter persegi' di satu kolom angka.",
          question:
            "Apa yang harus diperbaiki agar kolom angka tersebut bisa langsung dijumlahkan?",
          options: [
            {
              id: "samakan-angka",
              label:
                "Ubah ke satu satuan yang sama dan tulis angka murni tanpa teks",
              isCorrect: true,
              feedback:
                "Tepat! Menyamakan unit ukur dan menulis angka murni membuat rumus penjumlahan langsung berjalan.",
            },
            {
              id: "tambah-teks-kondisi",
              label:
                "Tambahkan keterangan teks kondisi lahan di belakang setiap angka",
              isCorrect: false,
              feedback:
                "Menambahkan teks ke dalam sel angka justru membuat rumus penjumlahan gagal menghitung.",
            },
          ],
        },
      },
      beat4Takeaway: {
        headline:
          "Pisahkan angka dan Satuan ukur (Km, Anak, Keluarga) dari Klasifikasi kategori (Baik/Rusak, Desil).",
        cues: [],
        toolCta: {
          label: "Buka Formulir Standar Data di Alat Kerja",
          jobAidCode: "JA-02",
        },
        nextBridge: "",
      },
      coachReference: {
        epssIndicators: ["1.1.1", "1.2.1"],
        coachNote:
          "Pembina mendampingi penyusunan 5 komponen SDS PerBPS 4/2020 (Konsep, Definisi, Klasifikasi, Ukuran, Satuan) serta usulan lintas instansi via KUC-USDS.",
      },
      masalahNyata: {
        headline: "Uji Hitung Tabel Rekap Jalan",
        narrative:
          "Klik Hitung Total pada tabel rekap jalan Dinas PUPR di bawah ini untuk melihat langsung apa yang terjadi di Excel.",
      },
      contohTerpandu: {
        title: "Pisahkan Satuan Ukur dari Klasifikasi Kategori",
        stateAHint:
          "Ketuk dua sel yang masih mencampur teks, satuan, atau kategori di dalam tabel untuk merapikannya.",
        stateBHint:
          "Samakan unit ukur ke Kilometer dan pisahkan label kondisi ke kolom Klasifikasi.",
        stateCHint:
          "Pastikan kolom angka hanya berisi angka murni satu satuan dan kategori berada di kolom Klasifikasi.",
        keyPoints: [
          "Tulis angka murni dalam satu unit ukur yang seragam pada kolom angka.",
          "Letakkan kelompok kondisi atau kategori di kolom Klasifikasi terpisah.",
        ],
      },
      terapanLab: {
        title: "Rapikan Tabel Imunisasi Dinas Kesehatan",
        instruction:
          "Ketuk sel di dalam tabel untuk memeriksa dan memperbaiki dua sel yang membuat total gagal dihitung.",
        embed: {
          kind: "live-table-sandbox",
          tableSpec: MOD_01_U2_BEAT3_SPEC,
        },
      },
      aksiJa: {
        jobAidCode: "JA-02",
        title: "Kartu Pegangan: Pisahkan Satuan dan Klasifikasi",
        checklistSteps: [
          "Pastikan kolom angka hanya memuat angka murni dalam satu Satuan ukur seragam.",
          "Pisahkan kelompok kategori atau kondisi ke kolom Klasifikasi tersendiri.",
        ],
        archiveNameTemplate: "[NamaOPD]_01_Standar_Data_5Komponen",
      },
    },
    {
      unitId: "MOD-01-U3",
      unitNumber: 3,
      title: "Tulis Draf Metadata Anti-Mutasi",
      estMinutes: 2,
      sdiSubtask: "Tahap Perencanaan: Draf Metadata Awal",
      activeRail: "metadata",
      epssCodes: ["1.2.1", "4.3.2"],
      glossaryTerms: [
        { termId: "GLOSS-03", term: "Metadata Statistik" },
        { termId: "GLOSS-08", term: "Walidata Pendukung" },
      ],
      visualCue: {
        kind: "live-rule-toggle",
        title: "Uji Ketahanan Catatan Data Saat Staf Mutasi",
        prompt: "Nyalakan dua kebiasaan dokumentasi di bawah ini untuk melihat dampaknya saat pengelola data berganti.",
        rules: [
          { id: "catat-rumus", label: "Tulis rumus pembilang, penyebut, & cakupan sejak awal", defaultOn: false },
          { id: "simpan-bersama", label: "Simpan draf metadata di folder bersama Walidata", defaultOn: false },
        ],
        states: [
          {
            activeRuleIds: [],
            headline: "Pengetahuan Hilang Saat Pegawai Mutasi",
            metricLabel: "Kesiapan Serah Terima",
            metricValue: "Terhenti saat mutasi",
            status: "bermasalah",
            consequence:
              "Pegawai pengganti harus menebak ulang definisi variabel dan asal angka menjelang pelaporan akhir tahun.",
          },
          {
            activeRuleIds: ["catat-rumus"],
            headline: "Rumus Tercatat, Tapi Berisiko Tersimpan Pribadi",
            metricLabel: "Kesiapan Serah Terima",
            metricValue: "Perlu arsip bersama",
            status: "perlu-perbaikan",
            consequence:
              "Rumus sudah jelas di file pribadi, namun staf baru tetap kesulitan menemukannya bila tidak ditaruh di folder resmi OPD.",
          },
          {
            activeRuleIds: ["simpan-bersama"],
            headline: "Folder Ada, Tapi Isi Rumus Masih Kosong",
            metricLabel: "Kesiapan Serah Terima",
            metricValue: "Belum cukup jelas",
            status: "perlu-perbaikan",
            consequence:
              "Tautan folder sudah tersedia, tetapi tanpa catatan pembilang dan penyebut angka tetap memicu beda tafsir.",
          },
          {
            activeRuleIds: ["catat-rumus", "simpan-bersama"],
            headline: "Draf Metadata Utuh & Aman Anti-Mutasi",
            metricLabel: "Kesiapan Serah Terima",
            metricValue: "Siap dilanjutkan kapan saja",
            status: "rapi",
            consequence:
              "Siapa pun yang mengganti tugas langsung memahami cara hitung, sumber data, dan langkah pengolahannya.",
          },
        ],
        fallbackConsequence:
          "Catat rumus dan simpan draf metadata di folder bersama sejak awal kegiatan.",
      },
      coachReference: {
        epssIndicators: ["1.2.1", "4.3.2"],
        coachNote:
          "Pembina mendorong penyusunan draf MS-Keg (9), MS-Var (12), MS-Ind (14) PerBPS 5/2020 sejak tahap desain untuk mencegah ketergantungan pada satu staf (M-09).",
      },
      masalahNyata: {
        headline: "Pegawai Lama Mutasi, Rumus Angka Putus Sekolah Hilang",
        narrative:
          "Saat staf lama Dinas Pendidikan pindah tugas, pegawai pengganti bingung menghitung angka putus sekolah karena catatan rumus dan status siswa madrasah belum pernah ditulis.",
      },
      contohTerpandu: {
        title: "Catat Rumus & Sumber Data Sejak Hari Pertama",
        stateAHint:
          "Uji dua sakelar di atas untuk melihat bagaimana draf metadata awal menjaga kesinambungan kerja OPD.",
        stateBHint:
          "Catat pembilang, penyebut, dan sumber variabel sebelum pengumpulan lapangan berjalan.",
        stateCHint:
          "Pastikan draf metadata kegiatan, variabel, dan indikator tersimpan di folder bersama OPD.",
        keyPoints: [
          "Tulis draf metadata kegiatan, variabel, dan indikator sejak awal agar catatan rumus tidak hilang saat pegawai mutasi.",
          "Gunakan contoh kasus Dinas Pendidikan untuk melihat hubungan perencanaan metadata hingga rilis.",
        ],
      },
      terapanLab: {
        title: "Meja Kerja Kasus Dinas Pendidikan",
        instruction:
          "Klik Pin 1 hingga Pin 4 pada panel kanan untuk menelusuri alur perbaikan Dinas Pendidikan dari awal hingga rilis.",
        embed: {
          kind: "case-workbench",
          caseId: "CASE-01",
        },
      },
      aksiJa: {
        jobAidCode: "JA-03",
        title: "Tulis Draf Metadata di Folder Bersama OPD",
        checklistSteps: [
          "Catat rumus pembilang, penyebut, dan sumber variabel pada Lembar Kerja Metadata.",
          "Simpan draf metadata di folder kerja bersama agar mudah diakses Walidata Pendukung.",
        ],
        archiveNameTemplate: "[NamaOPD]_01_Draf_Metadata_Awal",
      },
    },
    {
      unitId: "MOD-01-U4",
      unitNumber: 4,
      title: "Kapan Kegiatan OPD Wajib ROMANTIK?",
      estMinutes: 3,
      sdiSubtask: "Tahap Perencanaan: Penentuan Jalur Rekomendasi Statistik",
      activeRail: "metadata",
      epssCodes: ["3.1.1", "4.3.2", "5.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-14", term: "ROMANTIK" },
        { termId: "GLOSS-10", term: "Kompilasi Produk Administrasi (Kompromin)" },
      ],
      visualCue: {
        kind: "live-rule-toggle",
        title: "Coba Sakelar Aturan ROMANTIK",
        prompt: "Ubah dua kondisi kegiatan OPD di bawah ini untuk melihat kewajiban hukum dan jalur pendaftarannya.",
        rules: [
          { id: "survei-sampel", label: "Sebar kuesioner atau ambil sampel responden", defaultOn: false },
          { id: "data-strategis", label: "Jadi indikator utama daerah (RPJMD / LPPD)", defaultOn: true },
        ],
        states: [
          {
            activeRuleIds: [],
            headline: "Kompromin Rutin Internal",
            metricLabel: "Jalur ROMANTIK",
            metricValue: "Opsional",
            status: "perlu-perbaikan",
            consequence:
              "Rekap administrasi internal tidak wajib hukum mendaftar, namun Standar Data dan metadata tetap wajib disusun.",
          },
          {
            activeRuleIds: ["data-strategis"],
            headline: "Kompromin Strategis Daerah",
            metricLabel: "Jalur ROMANTIK",
            metricValue: "Dianjurkan Sukarela",
            status: "rapi",
            consequence:
              "Rekap administrasi indikator utama daerah sangat dianjurkan daftar sukarela agar didampingi pembina.",
          },
          {
            activeRuleIds: ["survei-sampel"],
            headline: "Survei Statistik Sektoral",
            metricLabel: "Jalur ROMANTIK",
            metricValue: "Wajib Hukum Sebelum Turun",
            status: "bermasalah",
            consequence:
              "Kegiatan dengan kuesioner atau sampel wajib mengantongi rekomendasi BPS sebelum turun lapangan.",
          },
          {
            activeRuleIds: ["survei-sampel", "data-strategis"],
            headline: "Survei Strategis Daerah",
            metricLabel: "Jalur ROMANTIK",
            metricValue: "Wajib Hukum & Prioritas Pembinaan",
            status: "rapi",
            consequence:
              "Wajib diajukan ke BPS melalui portal ROMANTIK dan mendapat prioritas pendampingan metodologi.",
          },
        ],
        fallbackConsequence:
          "Pilih jenis pengumpulan dan peran data untuk melihat jalur pendaftaran yang sesuai.",
      },
      coachReference: {
        epssIndicators: ["3.1.1", "4.3.2", "5.2.1"],
        coachNote:
          "Tekankan pembedaan DEC-012: kewajiban hukum ketat PP 51/1999 Ps. 26(2) berlaku untuk Survei (cegah M-04), sementara Kompromin strategis/unggulan EPSS sangat dianjurkan daftar sukarela untuk bukti 5.2.1.",
      },
      masalahNyata: {
        headline: "Salah Paham Soal Izin ROMANTIK di Meja OPD",
        narrative:
          "Sebagian OPD mengira rekap harian wajib daftar ROMANTIK, sementara OPD lain menyebar kuesioner kepuasan warga tanpa rekomendasi BPS. Kekeliruan ini sering menahan kegiatan saat audit.",
      },
      contohTerpandu: {
        title: "Bedakan Kewajiban Survei dan Jalur Sukarela Kompromin",
        stateAHint:
          "Uji sakelar di atas untuk membedakan kegiatan kuesioner lapangan dengan rekap catatan administrasi kantor.",
        stateBHint:
          "Fokus pada perbedaan aturan hukum survei dan anjuran daftar sukarela bagi data strategis daerah.",
        stateCHint:
          "Pastikan wilayah cakupan pengumpulan dan hasil cek INDAH sudah jelas sebelum mengirim pengajuan ke BPS.",
        keyPoints: [
          "Survei dengan sampel atau kuesioner wajib mengajukan rekomendasi ROMANTIK ke BPS sebelum turun lapangan.",
          "Rekap administrasi rutin (Kompromin) untuk indikator utama daerah sangat dianjurkan mendaftar sukarela.",
        ],
      },
      terapanLab: {
        title: "Simulator Keputusan ROMANTIK",
        instruction:
          "Ubah tiga sakelar kondisi kegiatan OPD di bawah ini untuk melihat penentuan hukum dan langkah pendampingan.",
        embed: {
          kind: "romantik-simulator",
          initialUsesSampling: false,
          initialIsStrategicMetric: true,
          initialCheckedIndah: true,
        },
      },
      aksiJa: {
        jobAidCode: "JA-01",
        title: "Tentukan Jalur ROMANTIK Kegiatan Unit Anda",
        checklistSteps: [
          "Tentukan apakah kegiatan termasuk Survei (wajib hukum) atau Kompromin (dianjurkan daftar untuk data strategis).",
          "Simpan bukti pengecekan INDAH dan tanda daftar dari romantik.web.bps.go.id ke folder OPD.",
        ],
        archiveNameTemplate: "[NamaOPD]_01_Keputusan_ROMANTIK",
      },
    },
    {
      unitId: "MOD-01-U5",
      unitNumber: 5,
      title: "Uji Templat & Tahan Lampu Merah",
      estMinutes: 2,
      sdiSubtask: "Tahap Perencanaan: Kesiapan Templat & Pemeriksaan Awal",
      activeRail: "quality",
      epssCodes: ["1.3.1", "1.4.1", "2.2.1", "3.1.3"],
      glossaryTerms: [
        { termId: "GLOSS-12", term: "Quality Gates (QG)" },
        { termId: "GLOSS-05", term: "Kode Referensi" },
      ],
      visualCue: {
        kind: "before-after",
        title: "Templat Pengumpulan Sekolah: Cacat vs Siap Sebar",
        beforeLabel: "Contoh Bermasalah",
        afterLabel: "Contoh Rapi",
        beforeItems: [
          {
            label: "Baris Judul",
            value: "Judul Excel digabung 2 baris tanpa kolom NPSN",
            issueNote: "Gagal digabungkan otomatis dan sekolah mirip tertukar.",
          },
          {
            label: "Status Uji Awal",
            value: "Langsung disebar ke 20 sekolah meski cacat di atas 5%",
            issueNote: "Kesalahan menyebar ke semua sekolah dan harus diulang.",
          },
        ],
        afterItems: [
          {
            label: "Baris Judul",
            value: "Tepat 1 baris judul datar dengan kolom kode NPSN resmi",
            benefitNote: "File 20 sekolah langsung bisa digabungkan bersih.",
          },
          {
            label: "Status Uji Awal",
            value: "Ditahan bila Lampu Merah, disetujui Walidata Pendukung dulu",
            benefitNote: "Hanya templat bersih dan berizin yang masuk ke lapangan.",
          },
        ],
        panduNote:
          "Jika pemeriksaan awal menyalakan Lampu Merah, wajib tahan penyebaran templat dan perbaiki bersama Walidata Pendukung.",
      },
      coachReference: {
        epssIndicators: ["1.3.1", "1.4.1", "2.2.1", "3.1.3"],
        coachNote:
          "Fokus pada karantina erratum M-14 (Modul 2 Kualitas Data Jan 2024 hal. 51 L505-507): Lampu Merah wajib TAHAN dan eskalasi ke Sign-off Person (Walidata Pendukung).",
      },
      masalahNyata: {
        headline: "Templat Cacat Nyaris Disebar ke 20 Sekolah",
        narrative:
          "Sesaat sebelum dikirim ke 20 sekolah, staf menemukan kolom NPSN hilang dan judul Excel masih digabung. Buku pedoman cetak lama pun sempat salah tulis seolah Lampu Merah boleh lanjut.",
      },
      contohTerpandu: {
        title: "Uji Templat Kecil & Aturan Tahan Saat Lampu Merah",
        stateAHint:
          "Bandingkan kolom templat di atas lalu uji batas kesalahan di simulator.",
        stateBHint:
          "Perhatikan pengaruh paraf Walidata Pendukung terhadap status Lampu Hijau dan Kuning.",
        stateCHint:
          "Pastikan langkah tahan-dan-eskalasi saat Lampu Merah dipahami seluruh tim.",
        keyPoints: [
          "Pastikan templat memiliki 1 baris judul kolom datar dan kolom kode unit resmi.",
          "Pada Lampu Merah, penyebaran wajib ditahan untuk perbaikan bersama Walidata Pendukung.",
        ],
      },
      terapanLab: {
        title: "Uji Batas Pemeriksaan Awal Templat",
        instruction:
          "Geser tingkat kekosongan kolom, kode tidak baku, dan persetujuan Sign-off Person untuk menguji Lampu Hijau, Kuning, dan Merah.",
        embed: {
          kind: "gate1-simulator",
          initialMissingRatePercent: 8,
          initialInvalidCodePercent: 2,
          initialHasSignOffApproval: false,
        },
      },
      aksiJa: {
        jobAidCode: "JA-05",
        title: "Uji Templat & Catat Persetujuan Sebelum Edar",
        checklistSteps: [
          "Pastikan templat memiliki satu baris judul datar dan kolom kode unit resmi.",
          "Tahan pengiriman bila ada Lampu Merah dan catat persetujuan Walidata Pendukung.",
        ],
        archiveNameTemplate: "[NamaOPD]_01_Gate1_SignOff",
      },
    },
  ],
};

export const MOD_02_DEFINITION: InteractiveModuleDefinition = {
  moduleId: "MOD-02",
  title: "Pengumpulan Data, Tabel Rapi & Cek Kelengkapan",
  subtitle:
    "Atur kesepakatan jadwal kirim dengan unit sumber, terapkan 5 aturan tabel rapi, pisahkan status belum melapor dari nol, dan bersihkan berkas.",
  sdiStageTag: "Stage 2",
  activeRail: "quality",
  estJp: 0.75,
  learningObjectiveIds: ["LO-06", "LO-07"],
  epssCodes: ["1.3.1", "1.4.1", "2.2.1", "2.3.1", "2.4.3", "3.2.1"],
  misconceptionIds: ["M-05", "M-06", "M-07", "M-08"],
  units: [
    {
      unitId: "MOD-02-U1",
      unitNumber: 1,
      title: "Kesepakatan Jadwal Kirim & 5 Aturan Tabel Rapi",
      estMinutes: 3,
      sdiSubtask: "Tahap Pengumpulan: Jadwal Unit Sumber & Tabel Rapi",
      activeRail: "quality",
      epssCodes: ["1.3.1", "2.3.1", "2.4.3", "3.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-04", term: "Interoperabilitas Data" },
        { termId: "GLOSS-06", term: "Produsen Data" },
      ],
      visualCue: {
        kind: "before-after",
        title: "Kiriman 14 Puskesmas: Foto Grup Chat vs Tabel Siap Gabung",
        beforeLabel: "Contoh Bermasalah",
        afterLabel: "Contoh Rapi",
        beforeItems: [
          {
            label: "Bentuk File",
            value: "Foto PDF miring lewat grup chat tanpa tenggat jelas",
            issueNote: "Staf dinas terpaksa mengetik ulang dan rawan salah ketik.",
          },
          {
            label: "Isi Sel Angka",
            value: "Tertulis '142 anak' dengan judul digabung 3 baris",
            issueNote: "Rumus gagal jalan dan judul mengklaim populasi di luar register.",
          },
        ],
        afterItems: [
          {
            label: "Kesepakatan Kirim",
            value: "File XLSX atau CSV lewat jalur resmi sebelum tanggal batas",
            benefitNote: "Data masuk serentak dalam format siap olah.",
          },
          {
            label: "Tabel Rapi & Jujur",
            value: "1 baris judul datar, angka murni '142', satuan terpisah",
            benefitNote: "Seluruh tabel 14 Puskesmas langsung tergabung otomatis.",
          },
        ],
        panduNote:
          "Sepakati format XLSX atau CSV sebelum tanggal batas, terapkan tabel datar tanpa merge, dan sesuaikan judul dengan cakupan layanan.",
      },
      coachReference: {
        epssIndicators: ["1.3.1", "2.3.1", "2.4.3", "3.2.1"],
        coachNote:
          "Gabungkan SLA penyedia data 2.3.1 (cut-off date, format XLSX/CSV, jalur resmi, panduan operator 4.2) dengan 5 hukum tabel rapi 1.3.1 serta antisipasi bias cakupan register administrasi (M-05).",
      },
      masalahNyata: {
        headline: "Rekap WhatsApp 14 Puskesmas di Dinas Kesehatan",
        narrative:
          "Tiga hari setelah permintaan imunisasi dikirim ke grup pesan, 14 Puskesmas Solok Selatan mengirim foto PDF miring dan sel bertuliskan '142 anak'. Staf dinas terpaksa mengetik ulang semuanya.",
      },
      contohTerpandu: {
        title: "Kesepakatan Penyedia Data & Lima Aturan Tabel Rapi",
        stateAHint:
          "Bandingkan kiriman bermasalah dan kiriman rapi di atas sebelum mengirim permintaan data ke Puskesmas atau kecamatan.",
        stateBHint:
          "Periksa agar judul tabel dari register layanan tidak mengklaim seluruh populasi kabupaten.",
        stateCHint:
          "Tolak atau kembalikan berkas yang masih berupa foto PDF atau berisi sel digabung agar sumber data ikut tertib.",
        keyPoints: [
          "Tetapkan kesepakatan kirim: tanggal batas setor, templat XLSX atau CSV baku, saluran resmi, serta panduan ringkas bagi petugas pengisi.",
          "Terapkan tabel rapi: satu baris judul kolom datar, angka murni terpisah dari satuan, tanpa subtotal sisipan, serta judul sesuai cakupan.",
        ],
      },
      terapanLab: {
        title: "Pilah Masalah Pengumpulan Data OPD",
        instruction:
          "Pasangkan tiga situasi kerja dari Puskesmas dan Dinas Koperasi ke kategori aturan yang paling sesuai.",
        embed: {
          kind: "mini-role-sort",
          sortSpec: {
            kind: "mini-role-sort",
            title: "Kelompokkan Aturan Pengumpulan Data",
            prompt: "Tempatkan tiap kasus harian OPD berikut ke kelompok aturan yang tepat.",
            buckets: [
              {
                id: "kesepakatan-kirim",
                label: "Jadwal & Saluran Kirim",
                hint: "Batas waktu, format file, dan jalur setor resmi",
              },
              {
                id: "tabel-rapi",
                label: "Struktur Tabel Rapi",
                hint: "Judul tunggal, angka murni, dan kode baku",
              },
              {
                id: "batas-cakupan",
                label: "Batas Cakupan Data",
                hint: "Judul jujur sesuai sumber catatan layanan",
              },
            ],
            items: [
              {
                id: "u2-card-sla",
                text: "Menetapkan batas kirim tiap tanggal 5 dalam bentuk file XLSX lewat tautan resmi dinas",
                correctBucketId: "kesepakatan-kirim",
                wrongHint:
                  "Perhatikan fokusnya: aturan ini mengunci kapan dan lewat jalur mana berkas wajib dikirim.",
              },
              {
                id: "u2-card-tidy",
                text: "Memisahkan angka '142' dari teks 'anak' dan menghapus baris subtotal di tengah tabel",
                correctBucketId: "tabel-rapi",
                wrongHint:
                  "Cek letak masalahnya: sel campuran dan baris sisipan merusak susunan kolom dan baris lembar kerja.",
              },
              {
                id: "u2-card-bias",
                text: "Mengubah judul daftar pemohon NIB menjadi 'UMKM Pemohon Izin Usaha', bukan seluruh UMKM daerah",
                correctBucketId: "batas-cakupan",
                wrongHint:
                  "Pikirkan lagi: masalah ini menyangkut kejujuran judul agar tidak melebihi kelompok yang benar-benar tercatat.",
              },
            ],
            solvedFeedback:
              "Tepat. Kesepakatan kirim, tabel rapi, dan judul jujur mencegah ketik ulang sekaligus salah tafsir angka layanan.",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-04",
        title: "Rapikan Templat Masuk & Kesepakatan Kirim Unit",
        checklistSteps: [
          "Kunci judul tabel satu baris tanpa sel digabung dan pisahkan angka dari teks satuan.",
          "Bagikan panduan satu halaman berisi batas tanggal kirim dan saluran resmi bagi unit pelapor.",
        ],
        archiveNameTemplate: "[NamaOPD]_02_Templat_Rapi_SLA",
      },
    },
    {
      unitId: "MOD-02-U2",
      unitNumber: 2,
      title: "Pisahkan Unit Belum Melapor (NA) dari Angka Nol Nyata",
      estMinutes: 2,
      sdiSubtask: "Tahap Pengumpulan: Audit Kelengkapan Unit Pelapor",
      activeRail: "quality",
      epssCodes: ["2.2.1", "2.3.1", "3.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-11", term: "GSBPM" },
        { termId: "GLOSS-12", term: "Quality Gates (QG)" },
      ],
      visualCue: {
        kind: "live-rule-toggle",
        title: "Lihat Efek Mengisi 0 vs Menandai BELUM_LAPOR",
        prompt: "Nyalakan aturan kelengkapan pada rekap 10 Puskesmas (8 sudah lapor, 2 belum kirim karena gangguan jaringan).",
        rules: [
          { id: "status-belum-lapor", label: "Isi status BELUM_LAPOR dan nilai NA (bukan 0)", defaultOn: false },
          { id: "kejar-ambang", label: "Catat cakupan sementara & kejar unit tertunda", defaultOn: false },
        ],
        states: [
          {
            activeRuleIds: [],
            headline: "Total Kabupaten Terlihat Anjlok Palsu",
            metricLabel: "Rata-rata per unit",
            metricValue: "22 kasus (turun palsu 18%)",
            status: "bermasalah",
            consequence:
              "Dua sel kosong terbaca sebagai angka 0 sehingga rata-rata kabupaten turun palsu 18%.",
          },
          {
            activeRuleIds: ["status-belum-lapor"],
            headline: "Data Hilang Terpisah, Tapi Unit Belum Dikejar",
            metricLabel: "Kelengkapan unit",
            metricValue: "80% (Butuh Penagihan)",
            status: "perlu-perbaikan",
            consequence:
              "Nilai NA menjaga rata-rata tetap jujur, namun kelengkapan di bawah 90% wajib ditagih dulu.",
          },
          {
            activeRuleIds: ["kejar-ambang"],
            headline: "Penagihan Berjalan, Angka 0 Masih Menipu",
            metricLabel: "Risiko tafsir",
            metricValue: "Masih bercampur nol palsu",
            status: "perlu-perbaikan",
            consequence:
              "Sel 0 di lembar rekap tetap merusak hitungan bila belum diganti NA dengan status BELUM_LAPOR.",
          },
          {
            activeRuleIds: ["status-belum-lapor", "kejar-ambang"],
            headline: "Audit Kelengkapan Bersih & Terkendali",
            metricLabel: "Status rilis",
            metricValue: "Terkendali (NA terpisah)",
            status: "rapi",
            consequence:
              "Nol nyata tetap tercatat sebagai LENGKAP, sedangkan unit tertunda berstatus BELUM_LAPOR dengan nilai NA.",
          },
        ],
        fallbackConsequence:
          "Aktifkan status BELUM_LAPOR dan penagihan unit untuk memisahkan data tertunda dari nol nyata.",
      },
      coachReference: {
        epssIndicators: ["2.2.1", "2.3.1", "3.2.1"],
        coachNote:
          "Audit kelengkapan unit GSBPM 4.4 (status_laporan_unit: LENGKAP, BELUM_LAPOR dengan NA, TIDAK_BERLAKU) dan ambang Gate 2 untuk cegah error non-respons (M-06).",
      },
      masalahNyata: {
        headline: "Angka Turun Palsu 18% Karena Dua Puskesmas Belum Lapor",
        narrative:
          "Dua Puskesmas terlambat mengirim laporan karena gangguan jaringan, lalu sel kosongnya otomatis dihitung nol di Excel. Grafik kabupaten langsung terlihat turun 18% padahal berkasnya belum masuk.",
      },
      contohTerpandu: {
        title: "Tiga Status Laporan Unit & Batas Kelengkapan Sebelum Rilis",
        stateAHint:
          "Nyalakan sakelar di atas untuk melihat bagaimana sel kosong yang diubah menjadi 0 menipu angka rata-rata.",
        stateBHint:
          "Pastikan tabel selalu punya kolom status agar angka 0 terverifikasi tidak tertukar dengan unit yang terlambat.",
        stateCHint:
          "Jika kelengkapan di bawah 90% atau unit besar belum setor, tahan rilis angka resmi hingga susulan masuk.",
        keyPoints: [
          "Gunakan tiga kode status laporan unit: LENGKAP (angka 0 berarti benar-benar nol kejadian), BELUM_LAPOR (nilai wajib NA), dan TIDAK_BERLAKU.",
          "Tahan rilis resmi bila kelengkapan masih di bawah 90% atau unit kunci belum melapor.",
        ],
      },
      terapanLab: {
        title: "Cegah Jebakan Nol Palsu Saat Rekap Bulanan",
        instruction:
          "Dari 10 kecamatan pada rekap DBD, Kecamatan IX belum melapor karena gangguan internet sehingga 9 kecamatan berjumlah 270 kasus. Pilih langkah terbaik:",
        embed: {
          kind: "quick-check",
          question: "Apa langkah yang paling tepat sebelum mengekspor rekap bulanan tersebut?",
          options: [
            {
              id: "opt-a",
              label:
                "Tandai Kecamatan IX dengan status BELUM_LAPOR dan nilai NA, lalu hubungi unit untuk menyusulkan laporan.",
              isCorrect: true,
            },
            {
              id: "opt-b",
              label:
                "Isi sementara dengan nilai 0 agar rumus penjumlahan Excel berjalan lancar, lalu koreksi bulan depan.",
              isCorrect: false,
            },
            {
              id: "opt-c",
              label:
                "Salin angka bulan lalu ke baris Kecamatan IX supaya jumlah sepuluh kecamatan langsung lengkap.",
              isCorrect: false,
            },
          ],
          correctFeedback: {
            correctness_state: "correct",
            task_correction_ft:
              "Tepat: menandai BELUM_LAPOR dengan nilai NA memisahkan unit yang belum mengirim data dari nol kejadian nyata, sedangkan 9 dari 10 unit masih perlu ditagih sebelum rilis final.",
            process_guidance_fp:
              "Tambahkan kolom status laporan unit pada tabel rekap, hubungi petugas Kecamatan IX lewat telepon atau luring, dan catat status cakupan sementara bila pimpinan meminta pratinjau.",
            self_regulation_fr:
              "Pada rekap bulanan di meja kerja Anda, adakah sel kosong dari unit bawahan yang masih otomatis terbaca sebagai angka nol oleh rumus total?",
            validator_flag: "NO_FS_PRAISE",
          },
          incorrectFeedback: {
            correctness_state: "incorrect",
            task_correction_ft:
              "Belum tepat: mengisi 0 atau menyalin angka bulan lalu tanpa catatan resmi memalsukan kondisi lapangan dan menyamarkan unit yang belum melapor.",
            process_guidance_fp:
              "Gunakan tiga kode status baku (LENGKAP, BELUM_LAPOR, TIDAK_BERLAKU) pada kolom kendali serta isi NA sebelum mengejar laporan Kecamatan IX.",
            self_regulation_fr:
              "Cek rumus total di spreadsheet Anda: bagaimana cara tim membedakan unit yang memang nihil kasus dengan unit yang belum mengirim data?",
            validator_flag: "NO_FS_PRAISE",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-05",
        title: "Pasang Kolom Status Kelengkapan Unit Sebelum Rekap",
        checklistSteps: [
          "Tambahkan kolom status laporan unit dan isi NA bagi unit yang belum melapor.",
          "Catat daftar unit tertunda beserta bukti penagihan sebelum angka dirilis.",
        ],
        archiveNameTemplate: "[NamaOPD]_02_Audit_Kelengkapan_Gate2",
      },
    },
    {
      unitId: "MOD-02-U3",
      unitNumber: 3,
      title: "Lengkapi Perbaikan Draf Semester I Dinas Kesehatan",
      estMinutes: 2,
      sdiSubtask: "Tahap Pengumpulan: Latihan Perbaikan Kasus Dinas Kesehatan",
      activeRail: "both",
      epssCodes: ["1.1.1", "1.4.1", "2.2.1", "2.3.1", "3.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-05", term: "Kode Referensi" },
        { termId: "GLOSS-13", term: "Statistical Disclosure Control" },
      ],
      visualCue: {
        kind: "before-after",
        title: "Draf Laporan 15 Puskesmas: 5 Cacat Tersisa vs Siap Terbit",
        beforeLabel: "Draf Bermasalah",
        afterLabel: "Sesudah Diperbaiki",
        beforeItems: [
          {
            label: "Kode & Status",
            value: "Kode internal PKM-01 dan Puskesmas telat ditulis 0",
            issueNote: "Tidak nyambung antar sistem dan menyamarkan laporan tertunda.",
          },
          {
            label: "Privasi & Revisi",
            value: "Ada identitas pasien, sel 1 balita, dan ralat tanpa catatan",
            issueNote: "Identitas warga berisiko bocor dan perubahan angka tidak terlacak.",
          },
        ],
        afterItems: [
          {
            label: "Kode & Status",
            value: "Kode resmi Fasyankes & Kemendagri, unit telat berstatus NA",
            benefitNote: "Konsisten lintas instansi dan bebas angka nol palsu.",
          },
          {
            label: "Privasi & Revisi",
            value: "Identitas dihapus, sel kecil digabung, koreksi masuk log revisi",
            benefitNote: "Data warga terlindungi dan jejak perubahan terbuka di portal.",
          },
        ],
        panduNote:
          "Struktur baris dasar sudah rapi, tugas Anda adalah menutup lima celah kualitas yang tersisa sebelum berkas dirilis.",
      },
      coachReference: {
        epssIndicators: ["1.1.1", "1.4.1", "2.2.1", "2.3.1", "3.2.1"],
        coachNote:
          "Completion problem State B (30% terisi) untuk kasus Dinkes Hipertensi & Stunting: peserta melengkapi 5 slot perbaikan (bias cakupan 6.3, GSBPM 4.4, kode Fasyankes 1.4.1 + portal 5.3.2, privasi 6.4/4.1.4, dan SOP Revisi 2.2.1/M-15).",
      },
      masalahNyata: {
        headline: "Draf 15 Puskesmas Sudah 30% Rapi, Tapi Masih Ada 5 Celah",
        narrative:
          "Judul kolom berkas Dinas Kesehatan sudah datar, namun masih ada lima celah: klaim cakupan keliru, nol palsu, kode buatan PKM-01, identitas pasien terbuka, dan ralat diam-diam.",
      },
      contohTerpandu: {
        title: "Dari Pemeriksaan Terbantu ke Keputusan Mandiri",
        stateAHint:
          "Buka tombol petunjuk aturan di tiap slot bila Anda ingin memastikan dasar perbaikannya sebelum memilih jawaban.",
        stateBHint:
          "Perbaiki kelima celah satu per satu dan tulis alasan ringkas di tiap kotak sebelum menekan tombol periksa.",
        stateCHint:
          "Uji ketajaman pemeriksaan Anda dengan menyelesaikan seluruh lima celah tanpa membuka petunjuk terlebih dahulu.",
        keyPoints: [
          "Struktur dasar berkas sudah benar sehingga fokus Anda diarahkan langsung pada lima celah kualitas yang paling sering membuat data ditolak.",
          "Periksa kode unit resmi, status belum melapor, perlindungan identitas warga, dan catatan revisi terbuka.",
        ],
      },
      terapanLab: {
        title: "Meja Kerja Kasus Dinas Kesehatan",
        instruction:
          "Pilih perbaikan yang tepat pada seluruh lima bagian kasus Dinas Kesehatan, tulis alasan singkat, lalu tekan Periksa Perbaikan.",
        embed: {
          kind: "case-workbench",
          caseId: "CASE-02",
        },
      },
      aksiJa: {
        jobAidCode: "JA-05",
        title: "Uji Berkas Rutin Unit dengan Lima Poin Pemeriksaan",
        checklistSteps: [
          "Pastikan berkas unit tidak lagi memakai kode buatan atau angka nol untuk unit belum melapor.",
          "Catat setiap perbaikan berkas dalam arsip kerja bersama Walidata Pendukung.",
        ],
        archiveNameTemplate: "[NamaOPD]_02_Pelengkapan_Akuisisi",
      },
    },
    {
      unitId: "MOD-02-U4",
      unitNumber: 4,
      title: "Praktik Bersihkan Spreadsheet & Ekspor CSV Siap Portal",
      estMinutes: 3,
      sdiSubtask: "Tahap Pengumpulan: Praktik Pembersihan Tabel & Ekspor CSV",
      activeRail: "quality",
      epssCodes: ["1.3.1", "1.4.1", "2.2.1", "2.5.1", "3.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-04", term: "Interoperabilitas Data" },
        { termId: "GLOSS-03", term: "Metadata Statistik" },
      ],
      visualCue: {
        kind: "live-rule-toggle",
        title: "Lihat Dampak Pembersihan ke Kesiapan CSV Portal",
        prompt: "Nyalakan dua kelompok perbaikan di bawah ini untuk melihat perubahan status berkas CSV sebelum diunggah.",
        rules: [
          { id: "rapikan-tabel", label: "Hapus judul merge, subtotal sisipan, & pisah teks satuan", defaultOn: false },
          { id: "jaga-kode-privasi", label: "Pakai kode resmi, status BELUM_LAPOR, & hapus NIK", defaultOn: false },
        ],
        states: [
          {
            activeRuleIds: [],
            headline: "Berkas Ditolak Sistem Portal",
            metricLabel: "Kesiapan CSV",
            metricValue: "6 masalah aktif",
            status: "bermasalah",
            consequence:
              "Kolom gagal dibaca mesin karena sel digabung dan angka bercampur teks, ditambah risiko bocornya identitas pasien.",
          },
          {
            activeRuleIds: ["rapikan-tabel"],
            headline: "Bentuk Tabel Rapi, Tapi Isi Masih Berisiko",
            metricLabel: "Kesiapan CSV",
            metricValue: "Masih ada celah kode & privasi",
            status: "perlu-perbaikan",
            consequence:
              "Kolom sudah rapi, namun kode PKM-01, nol palsu, dan identitas individu masih menghalangi rilis resmi.",
          },
          {
            activeRuleIds: ["jaga-kode-privasi"],
            headline: "Kode & Privasi Aman, Tapi Struktur Masih Rusak",
            metricLabel: "Kesiapan CSV",
            metricValue: "Masih gagal impor kolom",
            status: "perlu-perbaikan",
            consequence:
              "Isi sudah aman, tetapi judul digabung dan baris subtotal di tengah tabel tetap menggagalkan impor portal.",
          },
          {
            activeRuleIds: ["rapikan-tabel", "jaga-kode-privasi"],
            headline: "CSV Bersih Siap Unggah ke Portal Satu Data",
            metricLabel: "Kesiapan CSV",
            metricValue: "6 dari 6 beres",
            status: "rapi",
            consequence:
              "Struktur tabel datar, kode unit resmi, status kelengkapan jelas, privasi terjaga, dan rumus metadata sinkron.",
          },
        ],
        fallbackConsequence:
          "Aktifkan perbaikan struktur tabel serta perlindungan kode dan privasi agar CSV siap diunggah.",
      },
      coachReference: {
        epssIndicators: ["1.3.1", "1.4.1", "2.2.1", "2.5.1", "3.2.1"],
        coachNote:
          "Defect-Spotter Lab (IP-03) mencakup 6 arketipe cacat inti: judul merge/subtotal (1.3.1), satuan campur teks (1.3.1), nol palsu GSBPM 4.4 (2.2.1), kode internal (1.4.1), NIK/sel kecil n=1 (6.4 / 4.1.4), dan drift penyebut MS-Var (6.1.1 / 3.4.1).",
      },
      masalahNyata: {
        headline: "Mengubah Excel Berantakan Menjadi CSV Siap Portal Satu Data",
        narrative:
          "File kiriman Dinkes dan Distan kerap mencampur judul gabungan, teks di kolom angka, kode buatan, dan sel ber-NIK. Sebelum diekspor menjadi CSV portal, keenam cacat itu harus ditandai.",
      },
      contohTerpandu: {
        title: "Enam Pola Cacat yang Paling Sering Muncul di Berkas OPD",
        stateAHint:
          "Periksa lebih dulu sel yang ditandai pada tab Dinas Kesehatan, lanjutkan ke tab Dinas Pertanian, lalu cek panel metadata di bawah tabel.",
        stateBHint:
          "Temukan keenam titik masalah lalu buka Pratinjau CSV Bersih untuk melihat perubahan tabel secara langsung.",
        stateCHint:
          "Usahakan menandai seluruh enam cacat tepat sasaran sejak percobaan pertama sebelum melanjutkan ke tahap pengolahan.",
        keyPoints: [
          "Setiap temuan yang tepat sasaran langsung memperbaiki baris pratinjau CSV siap Portal Satu Data secara otomatis.",
          "File CSV bersih hasil pratinjau dapat diunduh dan dijadikan contoh templat baku bagi bidang atau UPTD pengirim.",
        ],
      },
      terapanLab: {
        title: "Lab Deteksi Cacat Tabel & Metadata OPD",
        instruction:
          "Klik sel, judul gabungan, atau bidang metadata yang bermasalah pada kedua tab lalu pilih jenis pelanggaran hingga enam temuan selesai.",
        embed: {
          kind: "defect-spotter",
        },
      },
      aksiJa: {
        jobAidCode: "JA-04",
        title: "Gunakan Struktur CSV Bersih sebagai Templat Baku Unit",
        checklistSteps: [
          "Salin susunan kolom dari Pratinjau CSV Bersih untuk dipakai bidang atau UPTD pengirim.",
          "Periksa berkas masuk terhadap enam pola cacat sebelum dikirim ke tahap pengolahan.",
        ],
        archiveNameTemplate: "[NamaOPD]_02_CSV_Rapi_Siap_Olah",
      },
    },
  ],
};

export const STAGE_1_2_MODULES: Readonly<Record<string, InteractiveModuleDefinition>> = {
  "MOD-01": MOD_01_DEFINITION,
  "MOD-02": MOD_02_DEFINITION,
};

export function getStage12Module(
  moduleId: string,
): InteractiveModuleDefinition | undefined {
  return STAGE_1_2_MODULES[moduleId];
}

// Validate all embedded quick-check FeedbackPayloads at module load.
for (const mod of Object.values(STAGE_1_2_MODULES)) {
  for (const unit of mod.units) {
    if (unit.terapanLab.embed.kind === "quick-check") {
      assertValidFeedbackPayload(unit.terapanLab.embed.correctFeedback);
      assertValidFeedbackPayload(unit.terapanLab.embed.incorrectFeedback);
    }
  }
}
