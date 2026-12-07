import { assertValidFeedbackPayload } from "@/domain/assessment/feedback-validator";
import type { FeedbackPayload } from "@/domain/curriculum/types";

export type DefectViolationTag =
  | "TABEL_RAPI_1_3_1"
  | "KELENGKAPAN_UNIT_4_4"
  | "KODE_REFERENSI_1_4_1"
  | "RISIKO_PRIVASI_6_4"
  | "SINKRON_METADATA_6_1_1";

export type DefectArchetype =
  | "merged_headers_and_subtotals"
  | "mixed_unit_and_location_text"
  | "false_zero_belum_lapor"
  | "nonstandard_internal_code"
  | "privacy_nik_and_small_cell"
  | "ms_var_denominator_drift";

export interface DefectTagOption {
  tag: DefectViolationTag;
  label: string;
  shortCode: string;
}

export const DEFECT_VIOLATION_OPTIONS: readonly DefectTagOption[] = [
  { tag: "TABEL_RAPI_1_3_1", label: "Tabel Rapi (1.3.1)", shortCode: "1.3.1" },
  { tag: "KELENGKAPAN_UNIT_4_4", label: "Kelengkapan Unit (4.4)", shortCode: "4.4" },
  { tag: "KODE_REFERENSI_1_4_1", label: "Kode Referensi (1.4.1)", shortCode: "1.4.1" },
  { tag: "RISIKO_PRIVASI_6_4", label: "Risiko Privasi (6.4)", shortCode: "6.4" },
  { tag: "SINKRON_METADATA_6_1_1", label: "Sinkron Metadata (6.1.1)", shortCode: "6.1.1" },
] as const;

export interface DefectLabCell {
  colIndex: number;
  value: string;
  targetId?: string;
  colSpan?: number;
  isSubtotalRow?: boolean;
}

export interface DefectLabRow {
  rowId: string;
  rowLabel: string;
  isHeaderBanner?: boolean;
  isSubtotalRow?: boolean;
  cells: readonly DefectLabCell[];
}

export interface DefectLabTab {
  tabId: string;
  tabTitle: string;
  sheetKind: string;
  headers: readonly string[];
  rows: readonly DefectLabRow[];
}

export interface MsVarField {
  fieldId: string;
  label: string;
  value: string;
  targetId?: string;
}

export interface DefectLabTarget {
  targetId: string;
  archetype: DefectArchetype;
  locationKind: "header" | "cell" | "row" | "metadata";
  tabId: string;
  label: string;
  dirtyPreview: string;
  cleanPreview: string;
  expectedTag: DefectViolationTag;
  epssCode: string;
  jobAidCode: string;
  correctFeedback: FeedbackPayload;
  wrongTagHint: string;
}

export interface DefectLabScenario {
  labId: string;
  title: string;
  subtitle: string;
  tabs: readonly DefectLabTab[];
  msVarTitle: string;
  msVarFields: readonly MsVarField[];
  targets: readonly DefectLabTarget[];
}

export interface DefectSubmission {
  targetId: string;
  chosenTag: DefectViolationTag;
  isCorrect: boolean;
  attemptNumber: number;
}

export interface DefectLabScore {
  totalTargets: number;
  resolvedCount: number;
  firstAttemptCorrectCount: number;
  scorePercent: number;
  isReadyForExport: boolean;
  unresolvedTargetIds: string[];
}

export interface CleanCsvRow {
  kode_wilayah_kemendagri: string;
  kode_unit_resmi: string;
  nama_unit: string;
  indikator_utama: string;
  nilai_numerik: string;
  satuan: string;
  status_kelengkapan_unit: string;
  klasifikasi_akses: string;
  catatan_metodologi_6_1_1: string;
}

export interface CleanCsvOutput {
  fileName: string;
  headers: readonly string[];
  rows: readonly CleanCsvRow[];
  csvText: string;
  appliedFixCount: number;
  pendingFixCount: number;
  warnings: readonly string[];
}

export const DEFAULT_DEFECT_LAB: DefectLabScenario = {
  labId: "LAB-OPD-TERPADU-01",
  title: "Lab Pembersihan Tabel & Metadata OPD (6 Pola Cacat Inti)",
  subtitle:
    "Klik sel, baris subtotal, kode unit, atau bidang MS-Var yang bermasalah pada kedua tab spreadsheet lalu pilih tag pelanggaran yang sesuai.",
  tabs: [
    {
      tabId: "tab-dinkes",
      tabTitle: "Tab 1: Dinkes Puskesmas (Publik)",
      sheetKind: "Publik_Siap_Unduh",
      headers: [
        "Nama Puskesmas",
        "Kode Unit",
        "Kunjungan Hipertensi",
        "Balita Stunting Berat (n)",
        "Identitas Rujukan (Sintetik)",
      ],
      rows: [
        {
          rowId: "dinkes-r1",
          rowLabel: "Baris 1",
          cells: [
            { colIndex: 0, value: "Puskesmas Melati (Desa A)" },
            {
              colIndex: 1,
              value: "PKM-01",
              targetId: "T-CODE-PKM01",
            },
            { colIndex: 2, value: "640" },
            { colIndex: 3, value: "8" },
            {
              colIndex: 4,
              value: "SIM-NIK-0001 (Anak A, RT 02 Desa A)",
              targetId: "T-PRIVACY-NIK-SMALLCELL",
            },
          ],
        },
        {
          rowId: "dinkes-r2",
          rowLabel: "Baris 2",
          cells: [
            { colIndex: 0, value: "Puskesmas Anggrek (Desa B)" },
            { colIndex: 1, value: "1031102" },
            {
              colIndex: 2,
              value: "0 (Belum kirim laporan)",
              targetId: "T-FALSE-ZERO-44",
            },
            { colIndex: 3, value: "NA" },
            { colIndex: 4, value: "Menunggu setor" },
          ],
        },
        {
          rowId: "dinkes-r3",
          rowLabel: "Baris 3",
          cells: [
            { colIndex: 0, value: "Puskesmas Kenanga (Dusun Barat)" },
            { colIndex: 1, value: "1031103" },
            { colIndex: 2, value: "312" },
            { colIndex: 3, value: "1 (Kelainan Jantung Bawaan)" },
            { colIndex: 4, value: "SIM-NIK-0003 (Anak C, Dusun Barat)" },
          ],
        },
      ],
    },
    {
      tabId: "tab-distan",
      tabTitle: "Tab 2: Distan Kios Pupuk",
      sheetKind: "Penyaluran_Pupuk_Kios",
      headers: [
        "Wilayah & Kios",
        "Jenis Pupuk (Merge 3 Baris)",
        "Realisasi Pupuk",
        "Status Kios",
        "Catatan",
      ],
      rows: [
        {
          rowId: "distan-banner",
          rowLabel: "Judul Merge",
          isHeaderBanner: true,
          cells: [
            {
              colIndex: 0,
              value: "REKAP PENYALURAN PUPUK BERSUBSIDI TRIWULAN III (MERGE 3 BARIS)",
              colSpan: 5,
              targetId: "T-MERGED-SUBTOTAL",
            },
          ],
        },
        {
          rowId: "distan-r1",
          rowLabel: "Baris 1",
          cells: [
            { colIndex: 0, value: "Kec. Sungai Pagu / Kios Jaya" },
            { colIndex: 1, value: "Urea" },
            {
              colIndex: 2,
              value: "14 ton",
              targetId: "T-MIXED-UNIT-CELL",
            },
            { colIndex: 3, value: "LENGKAP" },
            { colIndex: 4, value: "Penyaluran Juli" },
          ],
        },
        {
          rowId: "distan-subtotal",
          rowLabel: "Subtotal",
          isSubtotalRow: true,
          cells: [
            {
              colIndex: 0,
              value: "Subtotal Kecamatan (Baris Kuning Sisipan)",
              isSubtotalRow: true,
            },
            { colIndex: 1, value: "Urea + NPK", isSubtotalRow: true },
            { colIndex: 2, value: "62 ton", isSubtotalRow: true },
            { colIndex: 3, value: "AGREGAT", isSubtotalRow: true },
            { colIndex: 4, value: "Sisipan tengah tabel", isSubtotalRow: true },
          ],
        },
      ],
    },
  ],
  msVarTitle: "Inspektor Metadata Variabel (MS-Var)",
  msVarFields: [
    {
      fieldId: "msvar-konsep",
      label: "Nama Variabel",
      value: "Rasio Kunjungan Hipertensi & Realisasi Pupuk Kios",
    },
    {
      fieldId: "msvar-satuan",
      label: "Satuan Baku",
      value: "Kunjungan (Orang) / Ton (Terpisah di kolom satuan)",
    },
    {
      fieldId: "msvar-rumus",
      label: "Rumus Penyebut & Jeda Seri",
      value: "Penyebut: Total Penduduk Dewasa 210.000 jiwa (tidak sinkron dengan jumlah pendaftar Puskesmas; tanpa catatan perubahan definisi)",
      targetId: "T-MSVAR-DRIFT",
    },
  ],
  targets: [
    {
      targetId: "T-MERGED-SUBTOTAL",
      archetype: "merged_headers_and_subtotals",
      locationKind: "header",
      tabId: "tab-distan",
      label: "Judul merge 3 baris dan baris subtotal kuning (Distan)",
      dirtyPreview: "Judul merge 3 baris + baris subtotal kuning di tengah data",
      cleanPreview: "Satu baris header tunggal tanpa baris subtotal sisipan",
      expectedTag: "TABEL_RAPI_1_3_1",
      epssCode: "1.3.1",
      jobAidCode: "JA-04",
      wrongTagHint:
        "Sel judul yang digabung (merge cells) dan baris subtotal di tengah tabel merusak struktur kolom mesin.",
      correctFeedback: {
        correctness_state: "correct",
        task_correction_ft:
          "Tepat (1.3.1): judul merge 3 baris dan baris subtotal kuning melanggar hukum Tabel Rapi dan Permenkominfo 1/2023 sehingga gagal diolah otomatis oleh Portal SDI.",
        process_guidance_fp:
          "Jalankan JA-04 Langkah 1: hapus seluruh sel digabung, sisakan tepat satu baris header tunggal, dan pindahkan subtotal ke ringkasan terpisah.",
        self_regulation_fr:
          "Buka satu file rekap Excel di meja kerja Anda: adakah judul bertingkat atau baris subtotal berwarna di tengah baris transaksi?",
        validator_flag: "NO_FS_PRAISE",
      },
    },
    {
      targetId: "T-MIXED-UNIT-CELL",
      archetype: "mixed_unit_and_location_text",
      locationKind: "cell",
      tabId: "tab-distan",
      label: "Teks satuan '14 ton' dan lokasi gabungan 'Kecamatan / Kios'",
      dirtyPreview: "'14 ton' dalam sel angka & 'Kec. Sungai Pagu / Kios Jaya'",
      cleanPreview: "Nilai numerik murni '14' + kolom satuan 'ton' dan kolom wilayah terpisah",
      expectedTag: "TABEL_RAPI_1_3_1",
      epssCode: "1.3.1",
      jobAidCode: "JA-04",
      wrongTagHint:
        "Mencampur teks satuan ('ton') di dalam sel angka serta menggabung dua entitas wilayah dalam satu sel merupakan cacat struktur tabel.",
      correctFeedback: {
        correctness_state: "correct",
        task_correction_ft:
          "Tepat (1.3.1): menuliskan '14 ton' di dalam sel nilai dan menggabung wilayah dengan nama kios membuat tipe data numerik rusak saat parsing CSV.",
        process_guidance_fp:
          "Terapkan JA-04 Langkah 2: pisahkan kolom wilayah dari unit kios dan simpan angka murni '14' dengan kolom satuan terpisah 'ton'.",
        self_regulation_fr:
          "Periksa kolom volume atau luas di spreadsheet dinas Anda: apakah masih ada satuan seperti 'ton', 'ha', atau '%' yang diketik di dalam sel angka?",
        validator_flag: "NO_FS_PRAISE",
      },
    },
    {
      targetId: "T-FALSE-ZERO-44",
      archetype: "false_zero_belum_lapor",
      locationKind: "cell",
      tabId: "tab-dinkes",
      label: "Angka 0 pada Puskesmas Anggrek yang belum melapor",
      dirtyPreview: "0 (Belum kirim laporan)",
      cleanPreview: "nilai NA + status_kelengkapan_unit = BELUM_LAPOR",
      expectedTag: "KELENGKAPAN_UNIT_4_4",
      epssCode: "2.2.1",
      jobAidCode: "JA-05",
      wrongTagHint:
        "Mengisi angka 0 untuk unit yang belum melapor mencampuradukkan nihil resmi dengan non-respons unit.",
      correctFeedback: {
        correctness_state: "correct",
        task_correction_ft:
          "Tepat (GSBPM 4.4 / EPSS 2.2.1): mengisi 0 bagi Puskesmas Anggrek yang belum melapor memalsukan nilai rata-rata serta menyamarkan non-respons.",
        process_guidance_fp:
          "Jalankan JA-05 Gate 2: pisahkan kolom status_kelengkapan_unit = BELUM_LAPOR dan isi nilai numerik dengan NA hingga bukti setor masuk.",
        self_regulation_fr:
          "Cek tabel rekap triwulanan di unit kerja Anda: apakah sel bernilai 0 sudah diverifikasi sebagai nihil riil atau berasal dari unit yang terlambat?",
        validator_flag: "NO_FS_PRAISE",
      },
    },
    {
      targetId: "T-CODE-PKM01",
      archetype: "nonstandard_internal_code",
      locationKind: "cell",
      tabId: "tab-dinkes",
      label: "Kode unit buatan internal 'PKM-01'",
      dirtyPreview: "PKM-01",
      cleanPreview: "1031101 (Kode Fasyankes Kemenkes) + 131101 (Kemendagri)",
      expectedTag: "KODE_REFERENSI_1_4_1",
      epssCode: "1.4.1",
      jobAidCode: "JA-04",
      wrongTagHint:
        "Kode buatan lokal seperti PKM-01 atau KEC-PEM-09 tidak selaras lintas dinas dan memutus penggabungan tabel.",
      correctFeedback: {
        correctness_state: "correct",
        task_correction_ft:
          "Tepat (1.4.1): kode internal PKM-01 melanggar kewajiban keseragaman Kode Referensi nasional (Kode Fasyankes Kemenkes dan Kemendagri-Wilkerstat).",
        process_guidance_fp:
          "Gunakan JA-04 Langkah Kode Referensi untuk memetakan setiap unit kerja ke kode resmi Fasyankes dan kode kecamatan Kemendagri.",
        self_regulation_fr:
          "Periksa kolom kode pengenal di berkas Excel kerja Anda: apakah dinas memakai kode singkatan buatan sendiri atau kode baku nasional?",
        validator_flag: "NO_FS_PRAISE",
      },
    },
    {
      targetId: "T-PRIVACY-NIK-SMALLCELL",
      archetype: "privacy_nik_and_small_cell",
      locationKind: "cell",
      tabId: "tab-dinkes",
      label: "Identitas SIM-NIK & kasus disabilitas/kelainan n=1 di tab Open",
      dirtyPreview: "SIM-NIK-0001 + n=1 kelainan jantung bawaan per dusun di tab Open",
      cleanPreview: "Kolom identitas dihapus; sel n=1 ditekan/agregasi ke Kecamatan (Open)",
      expectedTag: "RISIKO_PRIVASI_6_4",
      epssCode: "4.1.4",
      jobAidCode: "JA-06",
      wrongTagHint:
        "Menampilkan identitas pribadi atau sel kecil n=1 kondisi langka di tab publik membuka identifikasi langsung maupun tidak langsung.",
      correctFeedback: {
        correctness_state: "correct",
        task_correction_ft:
          "Tepat (GSBPM 6.4 / EPSS 4.1.4): mencantumkan identitas rujukan serta baris n=1 kondisi langka pada sheet terbuka melanggar UU 16/1997 Ps. 21 dan UU 27/2022.",
        process_guidance_fp:
          "Terapkan JA-06 Disclosure Control: hapus kolom identitas ke berkas Closed dan agregasikan sel n=1..2 ke level Kecamatan pada rilis Open.",
        self_regulation_fr:
          "Audit file lampiran publik terakhir di unit Anda: masih adakah rincian individu atau kelompok langka n=1 per dusun yang terbaca bebas?",
        validator_flag: "NO_FS_PRAISE",
      },
    },
    {
      targetId: "T-MSVAR-DRIFT",
      archetype: "ms_var_denominator_drift",
      locationKind: "metadata",
      tabId: "ms-var",
      label: "Penyebut MS-Var tidak sinkron & tanpa catatan jeda seri (6.1.1)",
      dirtyPreview: "Penyebut populasi umum (210.000) tidak cocok dengan pembilang kunjungan fasilitas",
      cleanPreview: "MS-Var disinkronkan: pembilang = kunjungan Puskesmas, catatan cakupan & jeda seri tertulis",
      expectedTag: "SINKRON_METADATA_6_1_1",
      epssCode: "3.4.1",
      jobAidCode: "JA-03",
      wrongTagHint:
        "Rumus penyebut pada MS-Var tidak cocok dengan angka tabel dan perubahan definisi dibiarkan tanpa catatan.",
      correctFeedback: {
        correctness_state: "correct",
        task_correction_ft:
          "Tepat (GSBPM 6.1.1 / EPSS 3.4.1 & 2.5.1): penyebut populasi total di MS-Var tidak sinkron dengan pembilang kunjungan fasilitas dan menyembunyikan perubahan cakupan.",
        process_guidance_fp:
          "Perbarui MS-Var di JA-03 agar penyebut dan definisi sinkron dengan tabel rilis serta tambahkan catatan keterbatasan cakupan sebelum tayang.",
        self_regulation_fr:
          "Bandingkan berkas tabel terakhir unit Anda dengan lembar MS-Var: apakah rumus pembilang dan penyebutnya merujuk populasi yang sama?",
        validator_flag: "NO_FS_PRAISE",
      },
    },
  ],
};

/**
 * Evaluates a learner's violation tag choice for a target in the Defect-Spotter Lab
 * and guarantees a validated IP-05 FT+FP+FR FeedbackPayload.
 */
export function evaluateDefectTag(
  lab: DefectLabScenario,
  targetId: string,
  chosenTag: DefectViolationTag,
): FeedbackPayload {
  const target = lab.targets.find((item) => item.targetId === targetId);
  if (!target) {
    const fallback: FeedbackPayload = {
      correctness_state: "incorrect",
      task_correction_ft:
        "Target pemeriksaan tidak ditemukan pada lembar simulasi aktif.",
      process_guidance_fp:
        "Pilih sel, baris subtotal, atau bidang MS-Var yang disorot pada daftar periksa sebelum menentukan tag.",
      self_regulation_fr:
        "Pastikan setiap bagian tabel dan metadata kerja Anda diperiksa secara berurutan sebelum ekspor.",
      validator_flag: "NO_FS_PRAISE",
    };
    assertValidFeedbackPayload(fallback);
    return fallback;
  }

  if (target.expectedTag === chosenTag) {
    assertValidFeedbackPayload(target.correctFeedback);
    return target.correctFeedback;
  }

  const chosenMeta = DEFECT_VIOLATION_OPTIONS.find((opt) => opt.tag === chosenTag);
  const expectedMeta = DEFECT_VIOLATION_OPTIONS.find(
    (opt) => opt.tag === target.expectedTag,
  );

  const incorrectPayload: FeedbackPayload = {
    correctness_state: "incorrect",
    task_correction_ft: `Belum tepat: tag '${chosenMeta?.label ?? chosenTag}' belum sesuai untuk temuan '${target.label}'. ${target.wrongTagHint}`,
    process_guidance_fp: `Periksa kriteria '${expectedMeta?.label ?? target.expectedTag}' pada ${target.jobAidCode} dan sesuaikan dengan indikator EPSS ${target.epssCode}.`,
    self_regulation_fr:
      "Cocokkan kembali gejala cacat pada sel atau metadata ini dengan empat kelompok risiko utama: struktur tabel, kelengkapan unit, kode referensi, atau privasi dan metadata.",
    validator_flag: "NO_FS_PRAISE",
  };
  assertValidFeedbackPayload(incorrectPayload);
  return incorrectPayload;
}

/**
 * Computes deterministic Defect-Spotter Lab completion and first-attempt mastery metrics.
 */
export function computeLabScore(
  lab: DefectLabScenario,
  submissions: readonly DefectSubmission[],
): DefectLabScore {
  const validTargetIds = new Set(lab.targets.map((item) => item.targetId));
  const resolvedSet = new Set<string>();
  const firstAttemptByTarget = new Map<string, DefectSubmission>();

  for (const sub of submissions) {
    if (!validTargetIds.has(sub.targetId)) continue;
    const existingFirst = firstAttemptByTarget.get(sub.targetId);
    if (!existingFirst || sub.attemptNumber < existingFirst.attemptNumber) {
      firstAttemptByTarget.set(sub.targetId, sub);
    }
    if (sub.isCorrect) {
      resolvedSet.add(sub.targetId);
    }
  }

  let firstAttemptCorrectCount = 0;
  for (const firstSub of firstAttemptByTarget.values()) {
    if (firstSub.isCorrect) {
      firstAttemptCorrectCount += 1;
    }
  }

  const totalTargets = lab.targets.length;
  const resolvedCount = resolvedSet.size;
  const scorePercent =
    totalTargets > 0 ? Math.round((resolvedCount / totalTargets) * 100) : 0;
  const unresolvedTargetIds = lab.targets
    .filter((target) => !resolvedSet.has(target.targetId))
    .map((target) => target.targetId);

  return {
    totalTargets,
    resolvedCount,
    firstAttemptCorrectCount,
    scorePercent,
    isReadyForExport: totalTargets > 0 && resolvedCount === totalTargets,
    unresolvedTargetIds,
  };
}

const FORMULA_PREFIX_RE = /^[=+\-@]/;
const NEGATIVE_NUMERIC_RE = /^-\d+(?:\.\d+)?$/;

function neutralizeCsvFormula(value: string): string {
  const trimmed = value.trimStart();
  if (FORMULA_PREFIX_RE.test(trimmed) && !NEGATIVE_NUMERIC_RE.test(trimmed)) {
    return `'${value}`;
  }
  return value;
}

function escapeRfc4180Cell(value: string): string {
  const safeValue = neutralizeCsvFormula(value);
  if (/[",\r\n]/.test(safeValue)) {
    return `"${safeValue.replace(/"/g, '""')}"`;
  }
  return safeValue;
}

export function serializeRfc4180Csv(
  headers: readonly string[],
  rows: ReadonlyArray<readonly string[]>,
): string {
  const headerLine = headers.map(escapeRfc4180Cell).join(",");
  const bodyLines = rows.map((row) => row.map(escapeRfc4180Cell).join(","));
  return [headerLine, ...bodyLines].join("\r\n");
}

const CLEAN_CSV_HEADERS: readonly string[] = [
  "kode_wilayah_kemendagri",
  "kode_unit_resmi",
  "nama_unit",
  "indikator_utama",
  "nilai_numerik",
  "satuan",
  "status_kelengkapan_unit",
  "klasifikasi_akses",
  "catatan_metodologi_6_1_1",
];

/**
 * Deterministically transforms the simulated dirty OPD spreadsheet and MS-Var
 * metadata into an RFC-4180 Portal SDI-compliant CSV output reflecting which
 * defects the learner has already resolved.
 */
export function buildCleanCsv(
  lab: DefectLabScenario,
  resolvedTargetIds: ReadonlySet<string> | readonly string[],
): CleanCsvOutput {
  const resolved =
    resolvedTargetIds instanceof Set
      ? resolvedTargetIds
      : new Set(resolvedTargetIds);

  const isMergedFixed = resolved.has("T-MERGED-SUBTOTAL");
  const isMixedUnitFixed = resolved.has("T-MIXED-UNIT-CELL");
  const isFalseZeroFixed = resolved.has("T-FALSE-ZERO-44");
  const isCodeFixed = resolved.has("T-CODE-PKM01");
  const isPrivacyFixed = resolved.has("T-PRIVACY-NIK-SMALLCELL");
  const isMsVarFixed = resolved.has("T-MSVAR-DRIFT");

  const warnings: string[] = [];
  if (!isMergedFixed) {
    warnings.push("Judul merge 3 baris dan baris subtotal kuning belum dibersihkan (1.3.1).");
  }
  if (!isMixedUnitFixed) {
    warnings.push("Nilai '14 ton' dan nama lokasi gabungan belum dipisah ke kolom tidy (1.3.1).");
  }
  if (!isFalseZeroFixed) {
    warnings.push("Puskesmas Anggrek masih memakai 0 untuk status belum melapor (4.4).");
  }
  if (!isCodeFixed) {
    warnings.push("Kode internal PKM-01 belum diganti ke kode resmi Fasyankes (1.4.1).");
  }
  if (!isPrivacyFixed) {
    warnings.push("Rilis masih berisiko mengungkap identitas rujukan atau sel n=1 (6.4).");
  }
  if (!isMsVarFixed) {
    warnings.push("Metadata MS-Var penyebut belum sinkron dengan pembilang tabel (6.1.1).");
  }

  const msVarNote = isMsVarFixed
    ? "Sinkron 6.1.1: Kunjungan fasilitas pemerintah (bukan prevalensi populasi); penyebut disesuaikan."
    : "PERLU REVISI MS-VAR: Penyebut 210.000 penduduk belum sinkron dengan pembilang kunjungan.";

  const rows: CleanCsvRow[] = [];

  if (!isMergedFixed) {
    rows.push({
      kode_wilayah_kemendagri: "MERGE_HEADER_ERROR",
      kode_unit_resmi: "SUBTOTAL_KUNING",
      nama_unit: "Subtotal Kecamatan (Baris Sisipan)",
      indikator_utama: "Urea + NPK",
      nilai_numerik: "62 ton",
      satuan: "campuran",
      status_kelengkapan_unit: "TIDAK_TIDY_1_3_1",
      klasifikasi_akses: "DITOLAK_PORTAL_SDI",
      catatan_metodologi_6_1_1: msVarNote,
    });
  }

  rows.push(
    {
      kode_wilayah_kemendagri: "131101",
      kode_unit_resmi: isCodeFixed ? "1031101" : "PKM-01",
      nama_unit: "Puskesmas Melati",
      indikator_utama: "kunjungan_hipertensi_puskesmas",
      nilai_numerik: "640",
      satuan: "kunjungan",
      status_kelengkapan_unit: "LENGKAP_TERVERIFIKASI",
      klasifikasi_akses: isPrivacyFixed ? "Open (Tanpa NIK)" : "BERISIKO_PRIVASI_SIM_NIK",
      catatan_metodologi_6_1_1: msVarNote,
    },
    {
      kode_wilayah_kemendagri: "131102",
      kode_unit_resmi: "1031102",
      nama_unit: "Puskesmas Anggrek",
      indikator_utama: "kunjungan_hipertensi_puskesmas",
      nilai_numerik: isFalseZeroFixed ? "NA" : "0",
      satuan: "kunjungan",
      status_kelengkapan_unit: isFalseZeroFixed
        ? "BELUM_LAPOR"
        : "FALSE_ZERO_4_4",
      klasifikasi_akses: "Open (Agregat)",
      catatan_metodologi_6_1_1: msVarNote,
    },
    {
      kode_wilayah_kemendagri: isPrivacyFixed ? "131100 (Kecamatan)" : "131103 (Dusun Barat)",
      kode_unit_resmi: "1031103",
      nama_unit: isPrivacyFixed
        ? "Agregat Kecamatan Kenanga (Supresi n=1)"
        : "Puskesmas Kenanga",
      indikator_utama: "balita_stunting_berat",
      nilai_numerik: isPrivacyFixed ? ">=3 (Agregat Terlindung)" : "1",
      satuan: "anak",
      status_kelengkapan_unit: "LENGKAP_TERVERIFIKASI",
      klasifikasi_akses: isPrivacyFixed
        ? "Open (Lolos Disclosure 6.4)"
        : "RISIKO_IDENTIFIKASI_N1",
      catatan_metodologi_6_1_1: msVarNote,
    },
    {
      kode_wilayah_kemendagri: isMixedUnitFixed ? "131104" : "Kec. Sungai Pagu / Kios Jaya",
      kode_unit_resmi: "KIOS-SGP-01",
      nama_unit: isMixedUnitFixed ? "Kios Jaya" : "Kec. Sungai Pagu / Kios Jaya",
      indikator_utama: "penyaluran_pupuk_urea",
      nilai_numerik: isMixedUnitFixed ? "14" : "14 ton",
      satuan: isMixedUnitFixed ? "ton" : "tercampur_di_sel",
      status_kelengkapan_unit: "LENGKAP_TERVERIFIKASI",
      klasifikasi_akses: "Open",
      catatan_metodologi_6_1_1: msVarNote,
    },
  );

  const matrixRows = rows.map((row) => [
    row.kode_wilayah_kemendagri,
    row.kode_unit_resmi,
    row.nama_unit,
    row.indikator_utama,
    row.nilai_numerik,
    row.satuan,
    row.status_kelengkapan_unit,
    row.klasifikasi_akses,
    row.catatan_metodologi_6_1_1,
  ]);

  const appliedFixCount = lab.targets.filter((target) =>
    resolved.has(target.targetId),
  ).length;

  return {
    fileName: "portal_sdi_clean_preview.csv",
    headers: CLEAN_CSV_HEADERS,
    rows,
    csvText: serializeRfc4180Csv(CLEAN_CSV_HEADERS, matrixRows),
    appliedFixCount,
    pendingFixCount: Math.max(0, lab.targets.length - appliedFixCount),
    warnings,
  };
}
