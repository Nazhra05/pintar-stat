import {
  EPSS_INDICATORS,
  LEARNING_MODULES,
  LEARNING_OBJECTIVES,
} from "@/domain/curriculum/registry";
import type { EPSSIndicatorRef, RoleTier } from "@/domain/curriculum/types";
import { assertPrivacyGuardClean } from "@/domain/job-aids/privacy-guard";

export type JobAidId =
  | "JA-01"
  | "JA-02"
  | "JA-03"
  | "JA-04"
  | "JA-05"
  | "JA-06"
  | "JA-07"
  | "JA-08";

export type JobAidExportFormat = "CSV" | "Markdown" | "JSON" | "Print/PDF";

export interface JobAidChecklistItem {
  id: string;
  label: string;
  reference: string;
}

export interface JobAidTemplate {
  jaId: JobAidId;
  title: string;
  summary: string;
  targetRoles: string;
  contentVersion: string;
  changelog: readonly string[];
  exportFormats: readonly JobAidExportFormat[];
  mutasiHandoverFlag: boolean;
  checklistItems: readonly JobAidChecklistItem[];
}

export const CURRENT_JOB_AID_VERSION = "2026.1";

export const JOB_AIDS: readonly JobAidTemplate[] = [
  {
    jaId: "JA-01",
    title: "Kartu Saku Klasifikasi Data, Peran SDI, ROMANTIK, dan Serah Terima 10 Menit",
    summary:
      "Paspor kerja anti-amnesia mutasi yang merangkum identitas dataset, 4 peran Perpres 39/2019, pohon keputusan ROMANTIK, dan tautan folder dinas.",
    targetRoles: "Tier 1, Tier 2, Tier 3, Tier 4",
    contentVersion: CURRENT_JOB_AID_VERSION,
    changelog: [
      "2026.1: Menyelaraskan jalur ROMANTIK survei wajib PP 51/1999 vs kompromin strategis 5.2.1 dan menambahkan paspor serah terima 10 menit H-14 sampai H+30.",
    ],
    exportFormats: ["Markdown", "Print/PDF"],
    mutasiHandoverFlag: true,
    checklistItems: [
      {
        id: "ja01-folder",
        label: "Tautan folder dataset bersama plus draf dan final MS-Keg, MS-Var, MS-Ind tersimpan di folder dinas.",
        reference: "Lembar Kerja Metadata / 1.2.1",
      },
      {
        id: "ja01-pic",
        label: "Akun dan PIC penghubung di Walidata Diskominfo serta Pembina Data BPS Kab. Solok Selatan tercatat.",
        reference: "Perpres 39/2019",
      },
      {
        id: "ja01-romantic",
        label: "Status pendaftaran ROMANTIK, Daftar Data berjalan, dan tanggal rilis ARC berikutnya sudah diverifikasi.",
        reference: "5.2.1 / 2.3.2",
      },
      {
        id: "ja01-late",
        label: "Daftar unit penyedia (UPTD/Kecamatan/Nagari) yang paling sering terlambat melapor sudah ditandai.",
        reference: "GSBPM 4.4",
      },
    ],
  },
  {
    jaId: "JA-02",
    title: "Templat 5 Komponen Standar Data Statistik (SDS) dan Daftar Periksa KUC-USDS",
    summary:
      "Pembentuk 5 komponen baku SDS (Konsep, Definisi, Klasifikasi, Ukuran, Satuan) siap pakai untuk rujukan SDSN di INDAH dan Form KUC-USDS.",
    targetRoles: "Tier 1, Tier 2, Tier 3",
    contentVersion: CURRENT_JOB_AID_VERSION,
    changelog: [
      "2026.1: Memutakhirkan rujukan dari PerBPS 4/2021 ke PerBPS 10/2023 (SDSN) dan memisahkan secara tegas Ukuran vs Satuan.",
    ],
    exportFormats: ["CSV", "Print/PDF"],
    mutasiHandoverFlag: false,
    checklistItems: [
      {
        id: "ja02-sdsn",
        label: "Sudah dicek di SDSN (indah.bps.go.id); jika sudah tersedia, pakai ulang langsung tanpa membuat standar baru.",
        reference: "PerBPS 10/2023",
      },
      {
        id: "ja02-kuc",
        label: "Jika belum ada dan lintas instansi, isi Form KUC-USDS berjenjang ke Walidata hingga Pembina Pusat.",
        reference: "1.1.1 Level 3-5",
      },
      {
        id: "ja02-unit",
        label: "Ukuran (Jumlah/Persentase/Rasio) dan Satuan (Orang/Persen/Unit) dipisahkan tanpa mencampur kategori.",
        reference: "PerBPS 4/2020",
      },
    ],
  },
  {
    jaId: "JA-03",
    title: "Lembar Kerja Praktis 3 Jenis Metadata (MS-Keg, MS-Var, MS-Ind)",
    summary:
      "Templat baku PerBPS 5/2020 berisi 9 atribut MS-Kegiatan, 12 atribut MS-Variabel, dan 14 atribut MS-Indikator plus catatan ketahanan mutasi.",
    targetRoles: "Tier 1, Tier 2, Tier 3",
    contentVersion: CURRENT_JOB_AID_VERSION,
    changelog: [
      "2026.1: Menambahkan sinkronisasi data-metadata pra-rilis (6.1.1) dan catatan kontinuitas staf pengganti pasca-mutasi.",
    ],
    exportFormats: ["Markdown", "Print/PDF"],
    mutasiHandoverFlag: true,
    checklistItems: [
      {
        id: "ja03-draft",
        label: "Draf MS-Keg (9), MS-Var (12), dan MS-Ind (14) disusun sejak tahap perencanaan sebelum pengumpulan data.",
        reference: "GSBPM 3.2.3",
      },
      {
        id: "ja03-sync",
        label: "Definisi, rumus, dan cakupan wilayah disinkronkan ulang dengan berkas final sebelum rilis Portal SDI.",
        reference: "GSBPM 6.1.1",
      },
      {
        id: "ja03-handover",
        label: "Catatan teknis perhitungan tersimpan di folder bersama OPD sebagai memori institusi tahan-mutasi.",
        reference: "1.2.1 Level 5",
      },
    ],
  },
  {
    jaId: "JA-04",
    title: "Daftar Periksa 5 Hukum Tabel Rapi (Interoperabilitas) dan Kode Referensi Nasional",
    summary:
      "Panduan cepat membersihkan berkas XLSX/CSV sebelum dikirim ke Walidata agar terbaca mesin dan seragam menggunakan kode referensi resmi.",
    targetRoles: "Tier 1, Tier 2",
    contentVersion: CURRENT_JOB_AID_VERSION,
    changelog: [
      "2026.1: Menegaskan 5 hukum tabel rapi Permenkominfo 1/2023 dan jembatan kode wilayah Kemendagri-Wilkerstat di sig.bps.go.id.",
    ],
    exportFormats: ["Print/PDF"],
    mutasiHandoverFlag: false,
    checklistItems: [
      {
        id: "ja04-header",
        label: "1 Baris Judul Kolom Tunggal: Baris 1 mutlak nama kolom baku tanpa spasi berlebih atau judul surat di A1-D3.",
        reference: "1.3.1",
      },
      {
        id: "ja04-unmerge",
        label: "Nol Merge Cells: Seluruh sel yang digabung sudah dipecah (unmerge) dan nilainya diisi ulang di setiap baris.",
        reference: "1.3.1",
      },
      {
        id: "ja04-numeric",
        label: "Angka Terpisah dari Satuan: Kolom angka bersih dari teks satuan (tulis '25', bukan '25 orang').",
        reference: "Permenkominfo 1/2023",
      },
      {
        id: "ja04-subtotal",
        label: "Nol Baris Subtotal atau Total di Tengah Tabel: Tidak ada baris TOTAL menyusup di badan data mentah.",
        reference: "1.3.1",
      },
      {
        id: "ja04-openfmt",
        label: "Format File Terbuka: Tersedia dalam CSV UTF-8 atau XLSX standar dengan format tanggal YYYY-MM-DD.",
        reference: "2.4.3",
      },
      {
        id: "ja04-refcode",
        label: "Kode Referensi Seragam: Penduduk memakai NIK tertutup, wilayah cocok sig.bps.go.id, Fasyankes sesuai Kepmenkes 223/2022.",
        reference: "1.4.1",
      },
    ],
  },
  {
    jaId: "JA-05",
    title: "Kit Quality Gate 1-3 Kompromin Terkoreksi dan Templat 1-Halaman SOP Revisi Data",
    summary:
      "Gerbang kendali mutu pra-pengumpulan (koreksi salah cetak Modul 2 L507), audit kelengkapan unit 4.4, validasi kewajaran, dan log revisi terbuka.",
    targetRoles: "Tier 1, Tier 2, Tier 3",
    contentVersion: CURRENT_JOB_AID_VERSION,
    changelog: [
      "2026.1: Menegaskan aturan Lampu Merah Gate 1 (tahan & perbaiki sebelum sebar form) serta melarang pengisian angka 0 untuk unit belum lapor.",
    ],
    exportFormats: ["Print/PDF"],
    mutasiHandoverFlag: false,
    checklistItems: [
      {
        id: "ja05-g1",
        label: "Gate 1 Pra-Pengumpulan: Lampu Merah berarti TAHAN & PERBAIKI sebelum form disebar.",
        reference: "Kendali Mutu Gate 1",
      },
      {
        id: "ja05-g2",
        label: "Gate 2 Akhir Pengumpulan (4.4): Pisahkan BELUM_LAPOR/NA dari angka 0 riil; kejar hingga 100% unit melapor.",
        reference: "3.2.1 / 2.2.1",
      },
      {
        id: "ja05-g3",
        label: "Gate 3 Pasca-Olahan: Bebas baris ganda, bebas nilai mustahil, dan konsisten lintas sumber (2.5.2).",
        reference: "3.3.1 / 2.5.2",
      },
      {
        id: "ja05-revisi",
        label: "SOP Revisi Data: Setiap ralat pasca-rilis dicatat dengan versi baru, tanggal revisi, selisih, dan catatan kaki terbuka.",
        reference: "2.2.1 / 2.5.1",
      },
    ],
  },
  {
    jaId: "JA-06",
    title: "Daftar Periksa Uji Kerahasiaan (6.4 Disclosure Control) dan Klasifikasi Akses",
    summary:
      "Penyaringan 3 lapis perlindungan data warga (UU 16/1997 Ps. 21 dan UU 27/2022 PDP) untuk mencegah kebocoran NIK dan identifikasi sel kecil n <= 2.",
    targetRoles: "Tier 1, Tier 2, Tier 3, Tier 4",
    contentVersion: CURRENT_JOB_AID_VERSION,
    changelog: [
      "2026.1: Menegaskan ambang sel kecil n = 1 atau n = 2 pada tabulasi silang wilayah dan pemisahan 3 tingkat akses Terbuka/Terbatas/Tertutup.",
    ],
    exportFormats: ["Print/PDF"],
    mutasiHandoverFlag: false,
    checklistItems: [
      {
        id: "ja06-l1",
        label: "Lapis 1 Identifikasi Langsung: Nol NIK, No. KK, Nama Lengkap, Alamat Rumah, atau Nomor HP pada berkas publik.",
        reference: "UU 16/1997 Ps. 21",
      },
      {
        id: "ja06-l2",
        label: "Lapis 2 Sel Kecil (n <= 2): Naikkan ke level Kecamatan, gabung kategori langka, atau tekan dengan '<3' / '*'.",
        reference: "6.4 / 3.3.2",
      },
      {
        id: "ja06-l3",
        label: "Lapis 3 Klasifikasi Akses: Tandai tegas Terbuka (Open), Terbatas (Restricted NDA), atau Tertutup (Closed internal).",
        reference: "5.3.2 / 4.1.4",
      },
    ],
  },
  {
    jaId: "JA-07",
    title: "Matriks Audit Mandiri Eviden 38 Indikator EPSS dan Templat Reviu Tahunan",
    summary:
      "Peta lengkap 38 indikator EPSS beserta bobot IPS efektif, syarat Level 3-5 anti-downgrade TPB, aturan Domain 2 tahunan, dan Berita Acara Reviu.",
    targetRoles: "Tier 1, Tier 2, Tier 3, Tier 4",
    contentVersion: CURRENT_JOB_AID_VERSION,
    changelog: [
      "2026.1: Menghitung bobot IPS efektif per indikator (termasuk 4 indikator tunggal Domain 1 = 7.00%) dan menyoroti aturan tahunan Domain 2.",
    ],
    exportFormats: ["Print/PDF"],
    mutasiHandoverFlag: false,
    checklistItems: [
      {
        id: "ja07-n2",
        label: "Pilih 2 kegiatan statistik N-2 yang tuntas terpublikasi dan memiliki jejak eviden lengkap (bukan tahun t berjalan).",
        reference: "PerBPS 3/2022",
      },
      {
        id: "ja07-d2",
        label: "Untuk 10 indikator Domain 2, lampirkan bukti reviu dan evaluasi berkala minimal 1 (satu) kali dalam setahun.",
        reference: "Domain 2 Level 4",
      },
      {
        id: "ja07-l5",
        label: "Untuk Level 5 Optimum, lampirkan bukti tindak lanjut pemutakhiran SOP atau instrumen pasca-rapat evaluasi.",
        reference: "Level 5 EPSS",
      },
    ],
  },
  {
    jaId: "JA-08",
    title: "Ringkasan Eksekutif Pimpinan Daerah (2 Halaman Cetak)",
    summary:
      "Brief kebijakan 2 halaman untuk Kepala OPD dan Sekretaris Daerah mengenai 4 keputusan struktural yang tidak bisa digantikan diklat staf teknis.",
    targetRoles: "Tier 4, Tier 5",
    contentVersion: CURRENT_JOB_AID_VERSION,
    changelog: [
      "2026.1: Menyertakan keterkaitan IPS dalam RB General (PermenPANRB 3/2023 dan 9/2023) serta skema advokasi 20 JP ASN Corpu PerLAN 6/2023.",
    ],
    exportFormats: ["Print/PDF"],
    mutasiHandoverFlag: false,
    checklistItems: [
      {
        id: "ja08-perkada",
        label: "Keputusan 1: Tegakkan Perkada SDI, SK Forum SDI, SK Tim QA (4.1.3), dan SK Walidata Pendukung serta Agen Statistik OPD.",
        reference: "4.1.3 / 4.3.4",
      },
      {
        id: "ja08-mutasi",
        label: "Keputusan 2: Wajibkan penyelesaian Kartu Serah Terima 10 Menit dan Lembar Kerja Metadata sebelum SK mutasi pengelola data diterbitkan (SKP/IKU PerLAN 6/2023).",
        reference: "4.2.1",
      },
      {
        id: "ja08-apbd",
        label: "Keputusan 3: Sediakan sub-kegiatan APBD untuk verifikasi, audit keamanan TI (4.1.4), survei kepuasan (4.1.2), dan reviu tahunan.",
        reference: "Catatan Batas Pelatihan & Kebijakan",
      },
      {
        id: "ja08-jf",
        label: "Keputusan 4: Susun dokumen Anjab dan ABK formasi JF Statistisi bersama BPS selaku Instansi Pembina.",
        reference: "4.2.1 / PermenPANRB 12/2022",
      },
    ],
  },
];

export const DOMAIN_TITLES: Readonly<Record<1 | 2 | 3 | 4 | 5, string>> = {
  1: "Domain 1: Prinsip Satu Data Indonesia (28% IPS)",
  2: "Domain 2: Kualitas Data (24% IPS)",
  3: "Domain 3: Proses Bisnis Statistik (19% IPS)",
  4: "Domain 4: Kelembagaan (17% IPS)",
  5: "Domain 5: Statistik Nasional (12% IPS)",
};

export interface EpssMatrixRow extends EPSSIndicatorRef {
  effectiveIpsWeight: number;
  domainTitle: string;
  roleTiers: readonly RoleTier[];
  linkedJobAids: readonly string[];
}

export interface EpssMatrixFilter {
  query?: string;
  domainId?: 1 | 2 | 3 | 4 | 5 | "all";
  roleTier?: RoleTier | "all";
  sortByWeight?: "desc" | "asc" | "code";
}

function buildEpssMatrixRows(): EpssMatrixRow[] {
  const aspectCounts = new Map<string, number>();
  for (const ind of EPSS_INDICATORS) {
    const aspectCode = ind.indicator_code.split(".").slice(0, 2).join(".");
    aspectCounts.set(aspectCode, (aspectCounts.get(aspectCode) ?? 0) + 1);
  }

  const moduleTiers = new Map<string, readonly RoleTier[]>();
  for (const mod of LEARNING_MODULES) {
    moduleTiers.set(mod.module_id, mod.applicable_tiers);
  }

  const indicatorTierMap = new Map<string, Set<RoleTier>>();
  const indicatorJobAidMap = new Map<string, Set<string>>();

  for (const lo of LEARNING_OBJECTIVES) {
    // LO-18 spans all 38 indicators for TPB audit overview; derive primary role tiers from LO-01..17 and LO-19.
    const tiersForLo: readonly RoleTier[] =
      lo.module_id === "JA-08"
        ? ["Tier 5"]
        : (moduleTiers.get(lo.module_id) ?? ["Tier 2", "Tier 3", "Tier 4"]);

    for (const code of lo.mapped_epss_codes) {
      if (lo.lo_id !== "LO-18") {
        const tierSet = indicatorTierMap.get(code) ?? new Set<RoleTier>();
        for (const t of tiersForLo) tierSet.add(t);
        indicatorTierMap.set(code, tierSet);
      }

      const jaSet = indicatorJobAidMap.get(code) ?? new Set<string>();
      for (const ja of lo.linked_job_aids) jaSet.add(ja);
      indicatorJobAidMap.set(code, jaSet);
    }
  }

  const tierOrder: readonly RoleTier[] = [
    "Tier 1",
    "Tier 2",
    "Tier 3",
    "Tier 4",
    "Tier 5",
  ];

  return EPSS_INDICATORS.map((ind) => {
    const aspectCode = ind.indicator_code.split(".").slice(0, 2).join(".");
    const aspectCount = aspectCounts.get(aspectCode) ?? 1;
    const rawWeight =
      (ind.domain_weight * (ind.aspect_weight / 100)) / aspectCount;
    const effectiveIpsWeight = Math.round(rawWeight * 100) / 100;

    const rawTierSet =
      indicatorTierMap.get(ind.indicator_code) ??
      new Set<RoleTier>(["Tier 2", "Tier 3", "Tier 4"]);
    const roleTiers = tierOrder.filter((t) => rawTierSet.has(t));
    const linkedJobAids = Array.from(
      indicatorJobAidMap.get(ind.indicator_code) ?? new Set(["JA-07"]),
    ).sort();

    return {
      ...ind,
      effectiveIpsWeight,
      domainTitle: DOMAIN_TITLES[ind.domain_id],
      roleTiers,
      linkedJobAids,
    };
  });
}

export const EPSS_MATRIX_ROWS: readonly EpssMatrixRow[] = buildEpssMatrixRows();

export function filterEpssMatrix(filters: EpssMatrixFilter = {}): EpssMatrixRow[] {
  const normalizedQuery = (filters.query ?? "").trim().toLowerCase();

  const filtered = EPSS_MATRIX_ROWS.filter((row) => {
    if (
      filters.domainId !== undefined &&
      filters.domainId !== "all" &&
      row.domain_id !== filters.domainId
    ) {
      return false;
    }

    if (
      filters.roleTier !== undefined &&
      filters.roleTier !== "all" &&
      !row.roleTiers.includes(filters.roleTier)
    ) {
      return false;
    }

    if (normalizedQuery.length > 0) {
      const searchable = [
        row.indicator_code,
        row.official_name_id,
        row.domainTitle,
        row.scope,
        row.l3_rule,
        row.l4_annual_rule,
        row.l5_update_rule,
        ...row.required_eviden,
        ...row.regulatory_refs,
        ...row.linkedJobAids,
      ]
        .join(" ")
        .toLowerCase();

      if (!searchable.includes(normalizedQuery)) {
        return false;
      }
    }

    return true;
  });

  if (filters.sortByWeight === "desc") {
    return [...filtered].sort((a, b) => {
      if (Math.abs(b.effectiveIpsWeight - a.effectiveIpsWeight) > 1e-9) {
        return b.effectiveIpsWeight - a.effectiveIpsWeight;
      }
      return a.indicator_code.localeCompare(b.indicator_code);
    });
  }

  if (filters.sortByWeight === "asc") {
    return [...filtered].sort((a, b) => {
      if (Math.abs(a.effectiveIpsWeight - b.effectiveIpsWeight) > 1e-9) {
        return a.effectiveIpsWeight - b.effectiveIpsWeight;
      }
      return a.indicator_code.localeCompare(b.indicator_code);
    });
  }

  return [...filtered];
}

export interface Ja01MutasiInput {
  datasetTitle: string;
  opdName: string;
  walidataPendukung: string;
  contactPerson: string;
  collectionMethod: string;
  folderUrl: string;
  romanticStatus: string;
  arcReleaseDate: string;
  lateUnits: string;
  contentVersion?: string;
}

function sanitizeCleanCopy(text: string): string {
  return text.replace(/[\u00B7\u2022]/g, ",").trim();
}

export function exportJa01MutasiMarkdown(input: Ja01MutasiInput): string {
  const version = sanitizeCleanCopy(input.contentVersion ?? CURRENT_JOB_AID_VERSION);
  const lines = [
    `# JA-01: Paspor Serah Terima 10 Menit Anti-Amnesia Mutasi`,
    ``,
    `- Versi Konten: ${version}`,
    `- Nama Dataset / Indikator: ${sanitizeCleanCopy(input.datasetTitle)}`,
    `- OPD Produsen Data: ${sanitizeCleanCopy(input.opdName)}`,
    `- Walidata Pendukung OPD: ${sanitizeCleanCopy(input.walidataPendukung)}`,
    `- Kontak PIC OPD: ${sanitizeCleanCopy(input.contactPerson)}`,
    `- Cara Pengumpulan (UU 16/1997): ${sanitizeCleanCopy(input.collectionMethod)}`,
    ``,
    `## Peta Tugas 4 Peran Daerah (Perpres 39/2019)`,
    `1. Produsen Data / Agen Statistik OPD: Menyusun data, SDS 5 komponen, dan 3 jenis metadata; membersihkan tabel.`,
    `2. Walidata Pendukung (Sekretariat/Subbag Program OPD): Memeriksa tabel rapi, kode referensi, privasi 6.4, dan kelengkapan unit 4.4.`,
    `3. Walidata Daerah (Diskominfo): Satu pintu validasi 4 prinsip SDI serta publikasi ke Portal SDI dan e-Walidata SIPD-RI.`,
    `4. Pembina Data (BPS): Konsultasi Coaching Clinic, penerbit rekomendasi ROMANTIK, dan pemeriksaan Data Prioritas.`,
    ``,
    `## Keputusan ROMANTIK (PP 51/1999 Ps. 26 dan EPSS 5.2.1)`,
    `- Status ROMANTIK: ${sanitizeCleanCopy(input.romanticStatus)}`,
    `- Rujukan Jalur: Survei sampel lapangan wajib hukum ROMANTIK; Kompromin strategis sangat dianjurkan mendaftar untuk nilai EPSS 5.2.1 (3.96% IPS).`,
    ``,
    `## Kartu Serah Terima 10 Menit (Wajib Sebelum Staf Berpindah)`,
    `- [ ] Tautan folder dataset bersama plus draf dan final MS-Keg, MS-Var, MS-Ind (JA-03): ${sanitizeCleanCopy(input.folderUrl)}`,
    `- [ ] PIC penghubung Diskominfo Walidata dan BPS Pembina Data: ${sanitizeCleanCopy(input.contactPerson)}`,
    `- [ ] Status ROMANTIK dan jadwal rilis berikutnya (ARC): ${sanitizeCleanCopy(input.romanticStatus)} | Jadwal rilis: ${sanitizeCleanCopy(input.arcReleaseDate)}`,
    `- [ ] Daftar unit penyedia (UPTD/Kecamatan) yang sering terlambat lapor: ${sanitizeCleanCopy(input.lateUnits)}`,
  ];

  return lines.join("\n");
}

export interface Ja02SdsInput {
  indicatorName: string;
  konsep: string;
  definisi: string;
  klasifikasi: string;
  ukuran: string;
  satuan: string;
  sdsnReference?: string;
}

function neutralizeCsvFormula(raw: string): string {
  const trimmedStart = raw.trimStart();
  if (/^[=+\-@\t\r]/.test(raw) || /^[=+\-@]/.test(trimmedStart)) {
    return `'${raw}`;
  }
  return raw;
}

function escapeCsvCell(raw: string): string {
  const safe = neutralizeCsvFormula(raw);
  if (/[",\r\n]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export function exportJa02SdsCsv(input: Ja02SdsInput): string {
  const sdsnRef = input.sdsnReference?.trim() || "Belum ada di SDSN (siap KUC-USDS)";
  const rows: [string, string, string, string][] = [
    ["Indikator", "Komponen", "Isian", "Rujukan_SDSN"],
    [input.indicatorName, "Konsep", input.konsep, sdsnRef],
    [input.indicatorName, "Definisi", input.definisi, sdsnRef],
    [input.indicatorName, "Klasifikasi", input.klasifikasi, sdsnRef],
    [input.indicatorName, "Ukuran", input.ukuran, sdsnRef],
    [input.indicatorName, "Satuan", input.satuan, sdsnRef],
  ];

  return rows.map((row) => row.map(escapeCsvCell).join(",")).join("\n");
}

export interface Ja03MetadataInput {
  contentVersion?: string;
  turnoverContinuityNote: string;
  msKeg: {
    namaKegiatan: string;
    penyelenggara: string;
    tujuan: string;
    periode: string;
    cakupanWilayah: string;
    metodologiPengumpulan: string;
    rancanganPengolahan: string;
    levelEstimasi: string;
    analisis: string;
  };
  msVar: {
    kodeKegiatan: string;
    namaVariabel: string;
    alias: string;
    konsep: string;
    definisi: string;
    referensiPemilihan: string;
    referensiWaktu: string;
    tipeData: string;
    domainValue: string;
    aturanValidasi: string;
    sumberAdmin: string;
    aksesUmum: string;
  };
  msInd: {
    namaIndikator: string;
    konsep: string;
    definisi: string;
    interpretasi: string;
    metodePenghitungan: string;
    ukuran: string;
    satuan: string;
    klasifikasi: string;
    publikasiKetersediaan: string;
    namaIndikatorPembangun: string;
    kodeKegiatanPembangun: string;
    namaVariabelPembangun: string;
    levelEstimasi: string;
    aksesUmum: string;
  };
}

export function exportJa03MetadataMarkdown(input: Ja03MetadataInput): string {
  const version = sanitizeCleanCopy(input.contentVersion ?? CURRENT_JOB_AID_VERSION);
  const { msKeg, msVar, msInd } = input;

  const lines = [
    `# JA-03: Lembar Kerja 3 Jenis Metadata (PerBPS 5/2020)`,
    ``,
    `- Versi Konten: ${version}`,
    `- Catatan Kontinuitas Mutasi: ${sanitizeCleanCopy(input.turnoverContinuityNote)}`,
    ``,
    `## A. MS-Keg (9 Atribut Baku Metadata Kegiatan)`,
    `| No | Atribut | Isian |`,
    `|---|---|---|`,
    `| 1 | Nama Kegiatan Statistik | ${sanitizeCleanCopy(msKeg.namaKegiatan)} |`,
    `| 2 | Identifikasi Penyelenggara | ${sanitizeCleanCopy(msKeg.penyelenggara)} |`,
    `| 3 | Tujuan Pelaksanaan | ${sanitizeCleanCopy(msKeg.tujuan)} |`,
    `| 4 | Periode Pelaksanaan | ${sanitizeCleanCopy(msKeg.periode)} |`,
    `| 5 | Cakupan Wilayah | ${sanitizeCleanCopy(msKeg.cakupanWilayah)} |`,
    `| 6 | Rancangan Pengumpulan Data / Metodologi | ${sanitizeCleanCopy(msKeg.metodologiPengumpulan)} |`,
    `| 7 | Rancangan Pengolahan Data | ${sanitizeCleanCopy(msKeg.rancanganPengolahan)} |`,
    `| 8 | Level Estimasi | ${sanitizeCleanCopy(msKeg.levelEstimasi)} |`,
    `| 9 | Analisis | ${sanitizeCleanCopy(msKeg.analisis)} |`,
    ``,
    `## B. MS-Var (12 Atribut Baku Metadata Variabel)`,
    `| No | Atribut | Isian |`,
    `|---|---|---|`,
    `| 1 | Kode Kegiatan | ${sanitizeCleanCopy(msVar.kodeKegiatan)} |`,
    `| 2 | Nama Variabel | ${sanitizeCleanCopy(msVar.namaVariabel)} |`,
    `| 3 | Alias | ${sanitizeCleanCopy(msVar.alias)} |`,
    `| 4 | Konsep | ${sanitizeCleanCopy(msVar.konsep)} |`,
    `| 5 | Definisi | ${sanitizeCleanCopy(msVar.definisi)} |`,
    `| 6 | Referensi Pemilihan | ${sanitizeCleanCopy(msVar.referensiPemilihan)} |`,
    `| 7 | Referensi Waktu | ${sanitizeCleanCopy(msVar.referensiWaktu)} |`,
    `| 8 | Tipe Data | ${sanitizeCleanCopy(msVar.tipeData)} |`,
    `| 9 | Domain Value / Klasifikasi Isian | ${sanitizeCleanCopy(msVar.domainValue)} |`,
    `| 10 | Aturan Validasi | ${sanitizeCleanCopy(msVar.aturanValidasi)} |`,
    `| 11 | Sumber Administrasi / Pertanyaan | ${sanitizeCleanCopy(msVar.sumberAdmin)} |`,
    `| 12 | Dapat Diakses Umum? | ${sanitizeCleanCopy(msVar.aksesUmum)} |`,
    ``,
    `## C. MS-Ind (14 Atribut Baku Metadata Indikator)`,
    `| No | Atribut | Isian |`,
    `|---|---|---|`,
    `| 1 | Nama Indikator | ${sanitizeCleanCopy(msInd.namaIndikator)} |`,
    `| 2 | Konsep | ${sanitizeCleanCopy(msInd.konsep)} |`,
    `| 3 | Definisi | ${sanitizeCleanCopy(msInd.definisi)} |`,
    `| 4 | Interpretasi | ${sanitizeCleanCopy(msInd.interpretasi)} |`,
    `| 5 | Metode / Rumus Penghitungan | ${sanitizeCleanCopy(msInd.metodePenghitungan)} |`,
    `| 6 | Ukuran | ${sanitizeCleanCopy(msInd.ukuran)} |`,
    `| 7 | Satuan | ${sanitizeCleanCopy(msInd.satuan)} |`,
    `| 8 | Klasifikasi | ${sanitizeCleanCopy(msInd.klasifikasi)} |`,
    `| 9 | Publikasi Ketersediaan Indikator Pembangun | ${sanitizeCleanCopy(msInd.publikasiKetersediaan)} |`,
    `| 10 | Nama Indikator Pembangun | ${sanitizeCleanCopy(msInd.namaIndikatorPembangun)} |`,
    `| 11 | Kode Kegiatan Penghasil Variabel Pembangun | ${sanitizeCleanCopy(msInd.kodeKegiatanPembangun)} |`,
    `| 12 | Nama Variabel Pembangun | ${sanitizeCleanCopy(msInd.namaVariabelPembangun)} |`,
    `| 13 | Level Estimasi | ${sanitizeCleanCopy(msInd.levelEstimasi)} |`,
    `| 14 | Dapat Diakses Umum? | ${sanitizeCleanCopy(msInd.aksesUmum)} |`,
  ];

  return lines.join("\n");
}

export interface Tier3bCriterionSpec {
  index: number;
  id: string;
  title: string;
  epssRefs: string;
  isPrivacyFailSafe: boolean;
  levelDescriptions: readonly [string, string, string, string];
}

export const TIER_3B_RUBRIC_CRITERIA: readonly Tier3bCriterionSpec[] = [
  {
    index: 0,
    id: "C1",
    title: "1. Standar Data dan Metadata Terkait",
    epssRefs: "1.1.1, 1.2.1, 6.1.1",
    isPrivacyFailSafe: false,
    levelDescriptions: [
      "Skor 1: Tidak ada definisi baku atau hanya menyalin nama tabel tanpa Standar Data dan Metadata.",
      "Skor 2: Mengisi sebagian Standar Data atau metadata tetapi rumus tidak cocok atau satuan campur.",
      "Skor 3: Melengkapi 5 komponen Standar Data (PerBPS 4/2020), rujukan SDSN/INDAH, dan draf sinkron Metadata Kegiatan, Variabel, dan Indikator.",
      "Skor 4: Seluruh Standar Data dan 3 jenis metadata sinkron 100% dengan berkas rilis (6.1.1) plus catatan tahan-mutasi.",
    ],
  },
  {
    index: 1,
    id: "C2",
    title: "2. Interoperabilitas dan Kode Referensi",
    epssRefs: "1.3.1, 1.4.1, 2.4.3",
    isPrivacyFailSafe: false,
    levelDescriptions: [
      "Skor 1: File hanya PDF pindai atau Excel dengan gabungan sel dan kode kecamatan buatan sendiri.",
      "Skor 2: Berbentuk XLSX/CSV namun masih ada baris subtotal sisipan atau variasi nama wilayah.",
      "Skor 3: 100% tabel rapi (CSV + XLSX), nol gabungan sel, nol subtotal tengah, memakai kode Kemendagri-Wilkerstat seragam.",
      "Skor 4: Memenuhi Skor 3 plus kamus jembatan kode historis pemekaran dan siap konsumsi API Portal SDI.",
    ],
  },
  {
    index: 2,
    id: "C3",
    title: "3. Kendali Mutu Kelengkapan Unit dan Revisi",
    epssRefs: "4.4, 2.2.1, 2.5.1, 2.5.2",
    isPrivacyFailSafe: false,
    levelDescriptions: [
      "Skor 1: Tidak melacak unit belum lapor (membiarkan 0 palsu) dan tanpa cek kewajaran.",
      "Skor 2: Menandai sebagian unit terlambat secara lisan tanpa log risiko atau catatan perubahan.",
      "Skor 3: Melampirkan catatan kelengkapan 100% unit sasaran (nol 0 palsu), log pemeriksaan kewajaran, dan draf SOP Revisi Data.",
      "Skor 4: Memenuhi Skor 3 plus catatan kaki seri terputus, rekonsiliasi lintas sumber, dan aturan tahan Lampu Merah sebelum sebar form.",
    ],
  },
  {
    index: 3,
    id: "C4",
    title: "4. Kerahasiaan Data Warga dan Kelayakan Akses [SYARAT GUGUR]",
    epssRefs: "3.3.2, 4.1.4, 5.3.2",
    isPrivacyFailSafe: true,
    levelDescriptions: [
      "Skor 1 (GUGUR): Membocorkan NIK/Nama/Alamat atau sel sensitif n = 1..2 desa pada berkas berlabel Terbuka.",
      "Skor 2: Menghapus NIK tetapi belum mengecek identifikasi tidak langsung atau belum menandai tingkat akses.",
      "Skor 3: Lolos 100% daftar cek privasi data (nihil identitas langsung maupun sel n ≤ 2) dan tegas memisahkan Terbuka/Terbatas/Tertutup.",
      "Skor 4: Memenuhi Skor 3 plus mendokumentasikan teknik supresi sekunder dan kebijakan keamanan TI unit kerja (4.1.4).",
    ],
  },
  {
    index: 4,
    id: "C5",
    title: "5. Kesiapan Rilis dan Bundel Eviden Tahan-Mutasi",
    epssRefs: "2.3.2, 5.2.1, Level 3-5",
    isPrivacyFailSafe: false,
    levelDescriptions: [
      "Skor 1: Berkas tercecer di perangkat pribadi tanpa jadwal rilis, tanpa status ROMANTIK, dan tanpa kartu serah terima.",
      "Skor 2: Sebagian berkas di folder dinas namun belum diuji per indikator maupun dijadwalkan rapat evaluasi.",
      "Skor 3: Menyertakan usulan tanggal rilis, status ROMANTIK, Kartu Serah Terima 10 Menit, dan ceklis 38 indikator untuk kegiatan aktif.",
      "Skor 4: Memenuhi Skor 3 plus rancangan notulen Reviu dan Evaluasi Tahunan (Level 4) serta target pemutakhiran (Level 5).",
    ],
  },
];

export interface Tier3bRubricEvaluation {
  scores: [number, number, number, number, number];
  total: number;
  maxTotal: 20;
  privacyFailGatePassed: boolean;
  passed: boolean;
  jpCreditEligible: boolean;
}

export function evaluateTier3bRubric(
  scores: readonly number[],
): Tier3bRubricEvaluation {
  if (!Array.isArray(scores) || scores.length !== 5) {
    throw new Error("Rubrik Tier 3B wajib memuat tepat 5 skor kriteria (1..4).");
  }

  for (let i = 0; i < 5; i += 1) {
    const score = scores[i];
    if (
      typeof score !== "number" ||
      !Number.isInteger(score) ||
      score < 1 ||
      score > 4
    ) {
      throw new Error(
        `Skor kriteria ke-${i + 1} tidak valid (${String(score)}): wajib bilangan bulat 1 sampai 4.`,
      );
    }
  }

  const tuple = [
    scores[0]!,
    scores[1]!,
    scores[2]!,
    scores[3]!,
    scores[4]!,
  ] as [number, number, number, number, number];

  const total = tuple.reduce((sum, s) => sum + s, 0);
  const privacyFailGatePassed = tuple[3] >= 2;
  const passed = total >= 15 && privacyFailGatePassed;

  return {
    scores: tuple,
    total,
    maxTotal: 20,
    privacyFailGatePassed,
    passed,
    jpCreditEligible: passed,
  };
}

export interface BuildTier3bDossierInput {
  roleTier: 1 | 2 | 3 | 4 | 5;
  opdAnonymizedUnit: string;
  datasetTitle: string;
  scores: [number, number, number, number, number];
  arcReleaseDate: string;
  coachingClinicVerdict: string;
  mutasiDraft: Ja01MutasiInput;
  sdsDraft: Ja02SdsInput;
  metadataDraft: Ja03MetadataInput;
  sampleRows?: readonly Record<string, unknown>[];
  sampleCsvPreview?: string;
}

export function buildTier3bDossierJson(input: BuildTier3bDossierInput): string {
  assertPrivacyGuardClean(input);

  const rubric = evaluateTier3bRubric(input.scores);
  const mutasiMarkdown = exportJa01MutasiMarkdown(input.mutasiDraft);
  const sdsCsv = exportJa02SdsCsv(input.sdsDraft);
  const metadataMarkdown = exportJa03MetadataMarkdown(input.metadataDraft);

  const dossier = {
    schemaVersion: "tier-3b-dossier/v1",
    framework: "PerLAN 6/2023 ASN Corporate University (70:20:10)",
    jpTarget: 20,
    jpBreakdown: {
      formal10Percent: 6,
      social20Percent: 4,
      workplace70Percent: 10,
    },
    generatedAt: new Date().toISOString(),
    roleTier: input.roleTier,
    opdAnonymizedUnit: sanitizeCleanCopy(input.opdAnonymizedUnit),
    datasetTitle: sanitizeCleanCopy(input.datasetTitle),
    arcReleaseDate: sanitizeCleanCopy(input.arcReleaseDate),
    coachingClinicVerdict: sanitizeCleanCopy(input.coachingClinicVerdict),
    rubric,
    privacyGuard: {
      clean: true,
      legalBasis: ["UU 16/1997 Ps. 21", "UU 27/2022 PDP", "JA-06 Disclosure Control"],
    },
    artifacts: {
      mutasiMarkdown,
      sdsCsv,
      metadataMarkdown,
      anonymizedSampleRowCount: input.sampleRows?.length ?? 0,
    },
  };

  return JSON.stringify(dossier, null, 2);
}

export interface QualityGateRow {
  gate: string;
  timing: string;
  metric: string;
  green: string;
  yellow: string;
  red: string;
  signOff: string;
}

export const JA05_QUALITY_GATES: readonly QualityGateRow[] = [
  {
    gate: "Gate 1: Pra-Pengumpulan",
    timing: "Sebelum sebar form ke unit",
    metric: "Kesiapan dummy table, rumus, dan kode unit",
    green: "Struktur tabel rapi, rumus bebas error, kode unit dan definisi lengkap.",
    yellow: "Kekurangan minor label catatan kaki non-blokir.",
    red: "TAHAN & PERBAIKI: Ada error rumus, gabungan sel, kolom kode referensi hilang, atau kolom privasi bocor.",
    signOff: "Agen Statistik / Sign-off: Walidata Pendukung",
  },
  {
    gate: "Gate 2: Akhir Pengumpulan (4.4)",
    timing: "Penutupan periode setor unit",
    metric: "% unit melapor (status_laporan_unit) dan kepatuhan format",
    green: "100% unit melapor (LENGKAP) dan 0% melanggar format.",
    yellow: "90%-<100% unit melapor dengan target kejar dan <=20% rapikan format minor.",
    red: "<90% unit melapor atau >20% berkas rusak. DILARANG menjumlahkan BELUM_LAPOR menjadi 0!",
    signOff: "Agen Statistik / Sign-off: Walidata Pendukung",
  },
  {
    gate: "Gate 3: Pasca-Olahan (5.3 & 2.5.2)",
    timing: "Sebelum rilis ke Portal SDI",
    metric: "Kewajaran outlier, duplikasi ID (NIK tertutup), dan konsistensi",
    green: "0 baris ganda, 0 outlier tak terjelaskan, konsisten dengan tren dan sumber lain.",
    yellow: "Anomali minor sudah dikonfirmasi tertulis oleh unit sumber.",
    red: "TAHAN RILIS: Ditemukan baris ganda, nilai mustahil, atau lonjakan tanpa penjelasan logis.",
    signOff: "Walidata Pendukung / Diskominfo",
  },
];
