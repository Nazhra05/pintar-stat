import type { EpssDomainId } from "@/domain/curriculum/epss-domains";

export type LearningVectorName =
  | "desk-data"
  | "decision-compass"
  | "metric-lens"
  | "metadata-tag"
  | "gsbpm-flow"
  | "romantik-seal"
  | "sdi-bridge"
  | "quality-gate"
  | "period-slider"
  | "walidata-sync";

export type LearningNodeStatus = "completed" | "current" | "upcoming";
export type StandingPeriod = "week" | "all";
export type OpdRankingPeriod = StandingPeriod;

export interface QuickCheckOption {
  readonly id: string;
  readonly label: string;
  readonly isCorrect: boolean;
  readonly feedback: string;
}

export interface NodeQuickCheck {
  readonly question: string;
  readonly options: readonly QuickCheckOption[];
}

export interface LearningNode {
  readonly id: string;
  readonly slug: string;
  readonly title: string;
  readonly durationMinutes: number;
  readonly vectorName: LearningVectorName;
  readonly status: LearningNodeStatus;
  readonly bestScore: number | null;
  readonly oneMinuteHook: string;
  readonly quickCheck: NodeQuickCheck;
}

export interface LearningUnit {
  readonly id: string;
  readonly unitNumber: 1 | 2 | 3;
  readonly label: string;
  readonly title: string;
  readonly subtitle: string;
  readonly guideSummary: string;
  readonly nodes: readonly LearningNode[];
}

export interface DemoUserProfile {
  readonly fullName: string;
  readonly opdShortName: string;
  readonly opdSlug: string;
  readonly initials: string;
  readonly activeDaysThisWeek: number;
  readonly weeklyTargetDays: number;
  readonly totalPoints: number;
}

export interface OpdStandingInput {
  readonly opdSlug: string;
  readonly shortName: string;
  readonly fullName: string;
  readonly averageMasteryPercent: number;
  readonly activeParticipants: number;
  readonly isMentorReference?: boolean;
}

export interface RankedOpdStanding extends OpdStandingInput {
  readonly rank: number;
  readonly hasStarted: boolean;
  readonly statusLabel: string;
}

export interface CredentialItem {
  readonly code: string;
  readonly title: string;
  readonly domainId: EpssDomainId;
  readonly domainLabel: string;
  readonly skillDescription: string;
  readonly isUnlocked: boolean;
  readonly awardedDateLabel: string | null;
  readonly warkopSyncLabel: string;
  readonly unlockRequirement: string;
}

export interface ChecklistItemDefinition {
  readonly id: string;
  readonly title: string;
  readonly hint: string;
  readonly defaultChecked: boolean;
}

export interface ChecklistItemState {
  readonly id: string;
  readonly checked: boolean;
}

export interface ChecklistReadiness {
  readonly checkedCount: number;
  readonly totalCount: number;
  readonly percent: number;
  readonly isReady: boolean;
  readonly readinessLabel: string;
}

export interface ExcelTemplateItem {
  readonly id: string;
  readonly title: string;
  readonly description: string;
  readonly guideNote: string;
  readonly recommendedFormat: string;
}

export interface WeeklyRhythmSummary {
  readonly activeDaysCount: number;
  readonly targetDays: number;
  readonly percent: number;
  readonly isTargetMet: boolean;
  readonly remainingDays: number;
  readonly supportiveMessage: string;
}

export interface UnitProgressSummary {
  readonly completedCount: number;
  readonly totalCount: number;
  readonly percent: number;
  readonly activeNodeId: string | null;
}

export interface ClinicTicketEligibility {
  readonly isUnlocked: boolean;
  readonly unit1Remaining: number;
  readonly coreRemaining: number;
  readonly statusSummary: string;
}

export const DEMO_PROFILE: DemoUserProfile = {
  fullName: "Rani Puspita",
  opdShortName: "Diskominfo",
  opdSlug: "diskominfo-solsel",
  initials: "RP",
  activeDaysThisWeek: 2,
  weeklyTargetDays: 3,
  totalPoints: 170,
};

export const LEARNING_UNITS: readonly LearningUnit[] = [
  {
    id: "unit-1",
    unitNumber: 1,
    label: "UNIT 1 · FONDASI",
    title: "Sadar Data di Meja Kerja",
    subtitle:
      "Melihat dampak langsung kerapian catatan data harian terhadap ketepatan rapat pimpinan OPD.",
    guideSummary:
      "Unit pembuka ini berangkat dari situasi nyata di kantor OPD Solok Selatan: tabel tanpa satuan, perbedaan istilah antarbidang, dan alur pemakaian data hingga Bappeda.",
    nodes: [
      {
        id: "u1-desk-data",
        slug: "data-meja-kerja",
        title: "Data di Meja Kerja Harian",
        durationMinutes: 3,
        vectorName: "desk-data",
        status: "completed",
        bestScore: 100,
        oneMinuteHook:
          "Satu kolom angka tanpa satuan bisa menunda keputusan rapat pimpinan karena peserta menebak apakah nilainya rupiah, persen, atau orang. Membiasakan label jelas di meja kerja menghemat waktu klarifikasi lintas bidang.",
        quickCheck: {
          question:
            "Saat mengirim rekap capaian program ke pimpinan OPD, apa hal pertama yang mencegah salah baca di ruang rapat?",
          options: [
            {
              id: "u1-n1-a",
              label: "Menuliskan satuan dan tahun data langsung pada judul atau kepala kolom",
              isCorrect: true,
              feedback:
                "Tepat. Satuan dan tahun di kepala kolom membuat siapa pun langsung memahami konteks angka tanpa bertanya ulang.",
            },
            {
              id: "u1-n1-b",
              label: "Menggabungkan beberapa baris judul agar tampilan tabel lebih sempit",
              isCorrect: false,
              feedback:
                "Sel yang digabung sering membingungkan pembaca dan menyulitkan pengolahan ulang saat data dikumpulkan Walidata.",
            },
            {
              id: "u1-n1-c",
              label: "Menghapus angka nol dan membiarkannya kosong tanpa keterangan",
              isCorrect: false,
              feedback:
                "Sel kosong membuat pembaca ragu apakah nilainya benar-benar nol atau datanya memang belum tersedia.",
            },
          ],
        },
      },
      {
        id: "u1-decision-compass",
        slug: "pemakai-data-opd",
        title: "Siapa Pemakai Data OPD Anda",
        durationMinutes: 3,
        vectorName: "decision-compass",
        status: "completed",
        bestScore: 100,
        oneMinuteHook:
          "Data yang Anda susun hari ini tidak berhenti di arsip bidang, melainkan menjadi dasar rencana anggaran Bappeda dan publikasi daerah. Mengenali pemakai data membantu Anda memilih rincian wilayah dan waktu yang paling dibutuhkan.",
        quickCheck: {
          question:
            "Ketika Bappeda meminta data layanan dasar kecamatan untuk penyusunan RKPD, rincian mana yang paling membantu?",
          options: [
            {
              id: "u1-n2-a",
              label: "Angka total kabupaten saja agar file lebih ringkas",
              isCorrect: false,
              feedback:
                "Angka total kabupaten belum cukup untuk melihat kecamatan mana yang perlu diprioritaskan dalam perencanaan.",
            },
            {
              id: "u1-n2-b",
              label: "Rincian per kecamatan beserta catatan cakupan layanan yang dihitung",
              isCorrect: true,
              feedback:
                "Benar. Rincian per kecamatan dengan catatan cakupan memudahkan Bappeda memetakan sasaran program secara adil.",
            },
            {
              id: "u1-n2-c",
              label: "Tangkapan layar grafik tanpa tabel angka pendukung",
              isCorrect: false,
              feedback:
                "Grafik baik untuk presentasi, tetapi perencana tetap membutuhkan tabel angka agar bisa diolah dan diverifikasi.",
            },
          ],
        },
      },
      {
        id: "u1-metric-lens",
        slug: "satu-angka-dua-tafsir",
        title: "Satu Angka, Dua Tafsir",
        durationMinutes: 3,
        vectorName: "metric-lens",
        status: "completed",
        bestScore: 95,
        oneMinuteHook:
          "Dua bidang di satu OPD bisa melaporkan angka kunjungan yang berbeda hanya karena definisi 'peserta aktif' tidak ditulis sejak awal. Menyamakan definisi operasional menghindarkan OPD dari revisi laporan berulang.",
        quickCheck: {
          question:
            "Dua laporan dari OPD yang sama menunjukkan jumlah fasilitas berbeda untuk tahun yang sama. Langkah awal paling tepat adalah:",
          options: [
            {
              id: "u1-n3-a",
              label: "Memilih angka yang lebih tinggi supaya capaian terlihat baik",
              isCorrect: false,
              feedback:
                "Memilih angka tanpa memeriksa definisi justru berisiko memicu koreksi saat audit atau evaluasi daerah.",
            },
            {
              id: "u1-n3-b",
              label: "Memeriksa definisi operasional dan tanggal potong data pada kedua laporan",
              isCorrect: true,
              feedback:
                "Tepat. Perbedaan sering berasal dari definisi kategori atau batas waktu pencatatan yang berbeda.",
            },
            {
              id: "u1-n3-c",
              label: "Menghitung rata-rata dari kedua angka yang berbeda tersebut",
              isCorrect: false,
              feedback:
                "Merata-ratakan dua definisi yang berbeda menghasilkan angka baru yang tidak mewakili kondisi nyata di lapangan.",
            },
          ],
        },
      },
    ],
  },
  {
    id: "unit-2",
    unitNumber: 2,
    label: "UNIT 2 · DOKUMENTASI",
    title: "Metadata & Dokumentasi",
    subtitle:
      "Menjaga pengetahuan tetap utuh di OPD meski terjadi mutasi pegawai atau pergantian pengelola data.",
    guideSummary:
      "Unit ini membahas tiga tulang punggung dokumentasi statistik sektoral: unsur metadata indikator, alur kerja GSBPM yang ringkas, serta peran rekomendasi ROMANTIK sebelum survei atau kompilasi baru.",
    nodes: [
      {
        id: "u2-metadata-tag",
        slug: "metadata-statistik",
        title: "Metadata Statistik Sektoral",
        durationMinutes: 4,
        vectorName: "metadata-tag",
        status: "completed",
        bestScore: 100,
        oneMinuteHook:
          "Tanpa keterangan satuan, cakupan wilayah, dan definisi operasional, angka puskesmas atau sekolah mudah keliru dibaca saat rapat evaluasi. Pahami tiga unsur metadata inti agar tabel OPD Anda langsung dipercaya.",
        quickCheck: {
          question:
            "Unsur metadata mana yang paling penting ditulis saat melaporkan indikator 'Persentase Jalan Kondisi Baik'?",
          options: [
            {
              id: "u2-n1-a",
              label: "Nama pembuat file dan warna tema presentasi",
              isCorrect: false,
              feedback:
                "Informasi tampilan tidak membantu pembaca memastikan cara pengukuran indikator di lapangan.",
            },
            {
              id: "u2-n1-b",
              label: "Definisi 'kondisi baik', satuan ukur, serta cakupan ruas jalan kabupaten",
              isCorrect: true,
              feedback:
                "Benar. Definisi, satuan, dan cakupan menjelaskan batas perhitungan indikator secara transparan.",
            },
            {
              id: "u2-n1-c",
              label: "Ukuran file spreadsheet dalam kilobyte",
              isCorrect: false,
              feedback:
                "Metadata statistik menjelaskan makna dan cara penghitungan data, bukan atribut teknis berkas.",
            },
          ],
        },
      },
      {
        id: "u2-gsbpm-flow",
        slug: "dokumentasi-proses-data",
        title: "Dokumentasi Proses Bisnis GSBPM",
        durationMinutes: 4,
        vectorName: "gsbpm-flow",
        status: "current",
        bestScore: null,
        oneMinuteHook:
          "Saat petugas pengolah data dimutasi, penggantinya sering bingung dari mana angka tahun lalu diambil dan rumus apa yang dipakai. Catatan ringkas alur kerja GSBPM menjaga proses pengumpulan data tetap berjalan mulus.",
        quickCheck: {
          question:
            "Mengapa dokumentasi alur proses pengumpulan hingga penyajian data penting disimpan oleh OPD?",
          options: [
            {
              id: "u2-n2-a",
              label: "Agar staf pengganti tetap bisa mengulang metode yang konsisten saat ada mutasi",
              isCorrect: true,
              feedback:
                "Tepat. Dokumentasi proses menjaga kesinambungan pengetahuan sehingga kualitas data OPD tidak bergantung pada satu orang saja.",
            },
            {
              id: "u2-n2-b",
              label: "Untuk menambah jumlah halaman lampiran laporan akhir tahun",
              isCorrect: false,
              feedback:
                "Dokumentasi proses yang baik justru ringkas dan praktis agar mudah diikuti oleh rekan satu tim.",
            },
            {
              id: "u2-n2-c",
              label: "Supaya OPD tidak perlu melakukan pemeriksaan ulang data mentah",
              isCorrect: false,
              feedback:
                "Pemeriksaan data tetap diperlukan; dokumentasi memastikan cara pemeriksaannya jelas dan seragam.",
            },
          ],
        },
      },
      {
        id: "u2-romantik-seal",
        slug: "rekomendasi-romantik",
        title: "Sistem Statistik Nasional dan ROMANTIK",
        durationMinutes: 4,
        vectorName: "romantik-seal",
        status: "upcoming",
        bestScore: null,
        oneMinuteHook:
          "Sebelum OPD mengadakan survei atau pendataan sektoral baru, pengajuan rekomendasi lewat ROMANTIK membantu mencegah pendataan ganda antarinstansi. Selain hemat anggaran, hasilnya juga diakui lebih kuat secara resmi.",
        quickCheck: {
          question:
            "Kapan OPD perlu mengajukan rekomendasi kegiatan statistik melalui layanan ROMANTIK?",
          options: [
            {
              id: "u2-n3-a",
              label: "Setelah laporan dicetak dan dibagikan kepada publik",
              isCorrect: false,
              feedback:
                "Rekomendasi diajukan sebelum kegiatan pendataan dimulai agar rancangan instrumen dan metodenya dapat ditelaah.",
            },
            {
              id: "u2-n3-b",
              label: "Sebelum melaksanakan survei atau pengumpulan data sektoral yang hasilnya dipublikasikan",
              isCorrect: true,
              feedback:
                "Benar. Pengajuan sejak tahap perencanaan menghindarkan tumpang tindih pendataan dan memperkuat metodologi OPD.",
            },
            {
              id: "u2-n3-c",
              label: "Hanya ketika OPD membeli perangkat komputer baru",
              isCorrect: false,
              feedback:
                "ROMANTIK berfokus pada kegiatan pengumpulan data statistik sektoral, bukan pengadaan perangkat keras.",
            },
          ],
        },
      },
    ],
  },
  {
    id: "unit-3",
    unitNumber: 3,
    label: "UNIT 3 · STANDAR & KOLABORASI",
    title: "Standar, Kualitas & Kolaborasi Data",
    subtitle:
      "Menyelaraskan kode wilayah, menyaring anomali sebelum rilis, dan berkoordinasi rapi bersama Walidata.",
    guideSummary:
      "Pada unit lanjutan ini Anda mempraktikkan standar kode referensi Satu Data Indonesia, menyaring data janggal sebelum dikirim, membaca dampak perubahan periode, dan memahami pembagian peran Produsen Data dengan Walidata.",
    nodes: [
      {
        id: "u3-sdi-bridge",
        slug: "standar-data-sdi",
        title: "Standar Data dan Kode Referensi",
        durationMinutes: 4,
        vectorName: "sdi-bridge",
        status: "upcoming",
        bestScore: 70,
        oneMinuteHook:
          "Penulisan nama kecamatan yang berbeda ejaan antar-OPD membuat penggabungan peta daerah gagal otomatis. Memakai kode referensi wilayah dan standar data membuat tabel antar-OPD langsung nyambung tanpa edit manual.",
        quickCheck: {
          question:
            "Apa manfaat utama memakai kode wilayah kecamatan resmi dibanding hanya menulis nama kecamatan bebas?",
          options: [
            {
              id: "u3-n1-a",
              label: "Tabel dari berbagai OPD bisa digabungkan otomatis tanpa salah ejaan",
              isCorrect: true,
              feedback:
                "Tepat. Kode referensi baku menghilangkan perbedaan penulisan huruf atau singkatan antarinstansi.",
            },
            {
              id: "u3-n1-b",
              label: "Membuat kolom tabel menjadi lebih lebar saat dicetak",
              isCorrect: false,
              feedback:
                "Kode referensi justru ringkas dan terstandar untuk memudahkan pertukaran data antar-sistem.",
            },
            {
              id: "u3-n1-c",
              label: "Menggantikan perlunya nama kecamatan di laporan narasi",
              isCorrect: false,
              feedback:
                "Laporan narasi tetap memakai nama wilayah yang jelas; kode referensi bekerja di tabel agar integrasi akurat.",
            },
          ],
        },
      },
      {
        id: "u3-quality-gate",
        slug: "validasi-kualitas-data",
        title: "Penjaminan Kualitas dan Quality Gates",
        durationMinutes: 4,
        vectorName: "quality-gate",
        status: "upcoming",
        bestScore: null,
        oneMinuteHook:
          "Angka persentase di atas 100% atau total kecamatan yang tidak cocok dengan rinciannya sering baru ketahuan saat paparan publik. Pemeriksaan sederhana sebelum kirim membantu OPD menangkap kejanggalan lebih dini.",
        quickCheck: {
          question:
            "Saat memeriksa tabel rekap bulanan, tanda mana yang wajib ditelusuri ulang sebelum dikirim ke Walidata?",
          options: [
            {
              id: "u3-n2-a",
              label: "Urutan nama kecamatan disusun berdasarkan kode wilayah",
              isCorrect: false,
              feedback:
                "Urutan berdasarkan kode wilayah justru praktik yang rapi dan mempermudah verifikasi lintas tabel.",
            },
            {
              id: "u3-n2-b",
              label: "Jumlah rincian per kecamatan lebih besar daripada total kabupaten",
              isCorrect: true,
              feedback:
                "Benar. Selisih antara penjumlahan rincian dan total menunjukkan salah rumus atau baris terlewat.",
            },
            {
              id: "u3-n2-c",
              label: "Seluruh kolom angka memakai format pemisah ribuan yang konsisten",
              isCorrect: false,
              feedback:
                "Format pemisah ribuan yang seragam merupakan ciri tabel bersih dan mudah dibaca.",
            },
          ],
        },
      },
      {
        id: "u3-period-slider",
        slug: "sensitivitas-cakupan-periode",
        title: "Sensitivitas Cakupan dan Periode Rujukan",
        durationMinutes: 5,
        vectorName: "period-slider",
        status: "upcoming",
        bestScore: null,
        oneMinuteHook:
          "Membandingkan data semester I dengan angka setahun penuh tahun lalu bisa membuat capaian tampak turun drastis padahal waktunya belum sebanding. Mencatat periode rujukan dan cakupan melindungi analisis dari kesimpulan keliru.",
        quickCheck: {
          question:
            "Bagaimana cara paling adil membaca tren capaian triwulan II tahun ini dibandingkan tahun sebelumnya?",
          options: [
            {
              id: "u3-n3-a",
              label: "Membandingkan capaian triwulan II tahun ini dengan triwulan II tahun lalu",
              isCorrect: true,
              feedback:
                "Tepat. Membandingkan periode yang sepadan menjaga keterbandingan tren tanpa bias musiman atau lama waktu.",
            },
            {
              id: "u3-n3-b",
              label: "Membandingkan triwulan II tahun ini dengan total penuh tahun lalu",
              isCorrect: false,
              feedback:
                "Durasi enam bulan dan dua belas bulan tidak sepadan sehingga terlihat turun secara semu.",
            },
            {
              id: "u3-n3-c",
              label: "Mengabaikan perubahan jumlah kecamatan yang melapor",
              isCorrect: false,
              feedback:
                "Perubahan jumlah wilayah pelapor memengaruhi total dan perlu dicatat pada catatan kaki tabel.",
            },
          ],
        },
      },
      {
        id: "u3-walidata-sync",
        slug: "tata-kelola-walidata",
        title: "Peran Produsen Data dan Walidata",
        durationMinutes: 4,
        vectorName: "walidata-sync",
        status: "upcoming",
        bestScore: null,
        oneMinuteHook:
          "OPD bertugas menyiapkan data terverifikasi sebagai Produsen Data, sementara Diskominfo sebagai Walidata memeriksa kesesuaian standar sebelum dipublikasikan ke portal daerah. Pembagian peran yang jelas membuat rilis data tepat waktu.",
        quickCheck: {
          question:
            "Dalam tata kelola Satu Data Kabupaten Solok Selatan, apa tanggung jawab utama OPD sebagai Produsen Data?",
          options: [
            {
              id: "u3-n4-a",
              label: "Menghasilkan data sesuai standar, melengkapi metadata, dan memverifikasi isinya",
              isCorrect: true,
              feedback:
                "Benar. Produsen Data memastikan kebenaran substansi dan kelengkapan metadata sebelum diserahkan ke Walidata.",
            },
            {
              id: "u3-n4-b",
              label: "Menyerahkan seluruh berkas mentah tanpa penjelasan agar diperbaiki Walidata",
              isCorrect: false,
              feedback:
                "Walidata memeriksa kesesuaian standar dan menyebarluaskan data, sedangkan isi teknis tetap tanggung jawab OPD pengampu.",
            },
            {
              id: "u3-n4-c",
              label: "Menentukan jadwal rilis statistik nasional BPS pusat",
              isCorrect: false,
              feedback:
                "Statistik dasar nasional dikelola oleh BPS, sedangkan OPD mengelola statistik sektoral sesuai kewenangannya.",
            },
          ],
        },
      },
    ],
  },
];

export const OPD_STANDINGS_BY_PERIOD: Record<
  StandingPeriod,
  readonly OpdStandingInput[]
> = {
  week: [
    {
      opdSlug: "bps-solsel",
      shortName: "BPS Solsel",
      fullName: "BPS Kabupaten Solok Selatan",
      averageMasteryPercent: 92,
      activeParticipants: 4,
      isMentorReference: true,
    },
    {
      opdSlug: "diskominfo-solsel",
      shortName: "Diskominfo",
      fullName: "Dinas Komunikasi dan Informatika Kabupaten Solok Selatan",
      averageMasteryPercent: 84,
      activeParticipants: 5,
    },
    {
      opdSlug: "bappeda-solsel",
      shortName: "Bappeda",
      fullName: "Badan Perencanaan Pembangunan Daerah Kabupaten Solok Selatan",
      averageMasteryPercent: 76,
      activeParticipants: 4,
    },
    {
      opdSlug: "dinkes-solsel",
      shortName: "Dinkes",
      fullName: "Dinas Kesehatan Kabupaten Solok Selatan",
      averageMasteryPercent: 62,
      activeParticipants: 3,
    },
    {
      opdSlug: "disdik-solsel",
      shortName: "Disdik",
      fullName: "Dinas Pendidikan Kabupaten Solok Selatan",
      averageMasteryPercent: 48,
      activeParticipants: 2,
    },
    {
      opdSlug: "disparbud-solsel",
      shortName: "Disparbud",
      fullName: "Dinas Pariwisata dan Kebudayaan Kabupaten Solok Selatan",
      averageMasteryPercent: 0,
      activeParticipants: 0,
    },
  ],
  all: [
    {
      opdSlug: "bps-solsel",
      shortName: "BPS Solsel",
      fullName: "BPS Kabupaten Solok Selatan",
      averageMasteryPercent: 95,
      activeParticipants: 5,
      isMentorReference: true,
    },
    {
      opdSlug: "diskominfo-solsel",
      shortName: "Diskominfo",
      fullName: "Dinas Komunikasi dan Informatika Kabupaten Solok Selatan",
      averageMasteryPercent: 88,
      activeParticipants: 6,
    },
    {
      opdSlug: "bappeda-solsel",
      shortName: "Bappeda",
      fullName: "Badan Perencanaan Pembangunan Daerah Kabupaten Solok Selatan",
      averageMasteryPercent: 81,
      activeParticipants: 5,
    },
    {
      opdSlug: "dinkes-solsel",
      shortName: "Dinkes",
      fullName: "Dinas Kesehatan Kabupaten Solok Selatan",
      averageMasteryPercent: 74,
      activeParticipants: 4,
    },
    {
      opdSlug: "disdik-solsel",
      shortName: "Disdik",
      fullName: "Dinas Pendidikan Kabupaten Solok Selatan",
      averageMasteryPercent: 61,
      activeParticipants: 3,
    },
    {
      opdSlug: "disparbud-solsel",
      shortName: "Disparbud",
      fullName: "Dinas Pariwisata dan Kebudayaan Kabupaten Solok Selatan",
      averageMasteryPercent: 38,
      activeParticipants: 2,
    },
  ],
};

export const CREDENTIAL_CATALOG: readonly CredentialItem[] = [
  {
    code: "sdi-metadata-practitioner",
    title: "Praktisi Metadata Statistik Sektoral",
    domainId: "sdi",
    domainLabel: "Prinsip SDI",
    skillDescription:
      "Mampu melengkapi metadata indikator, satuan, cakupan, dan definisi operasional sesuai standar Satu Data Indonesia.",
    isUnlocked: true,
    awardedDateLabel: "25 Nov 2026",
    warkopSyncLabel: "Tersinkron ke Warkop",
    unlockRequirement: "Selesaikan konsep Metadata Statistik Sektoral",
  },
  {
    code: "quality-table-guardian",
    title: "Penjaga Kualitas Tabel OPD",
    domainId: "kualitas-data",
    domainLabel: "Kualitas Data",
    skillDescription:
      "Terampil memeriksa konsistensi penjumlahan rincian kecamatan, satuan, dan perbandingan periode sebelum data dikirim.",
    isUnlocked: false,
    awardedDateLabel: null,
    warkopSyncLabel: "Terbuka otomatis setelah syarat terpenuhi",
    unlockRequirement:
      "Selesaikan 2 konsep Kualitas Data untuk membuka badge Penjaga Kualitas Tabel",
  },
  {
    code: "gsbpm-process-steward",
    title: "Pengelola Dokumentasi Proses Data",
    domainId: "proses-bisnis",
    domainLabel: "Proses Bisnis",
    skillDescription:
      "Menjaga catatan alur kerja pengumpulan dan pengolahan data OPD tetap terdokumentasi rapi bagi seluruh tim.",
    isUnlocked: false,
    awardedDateLabel: null,
    warkopSyncLabel: "Terbuka otomatis setelah syarat terpenuhi",
    unlockRequirement:
      "Selesaikan modul Dokumentasi Proses Bisnis GSBPM pada Unit 2",
  },
  {
    code: "walidata-collab-partner",
    title: "Mitra Kolaborasi Walidata",
    domainId: "kelembagaan",
    domainLabel: "Kelembagaan",
    skillDescription:
      "Memahami pembagian tanggung jawab Produsen Data dan Walidata serta pengajuan rekomendasi kegiatan statistik.",
    isUnlocked: false,
    awardedDateLabel: null,
    warkopSyncLabel: "Terbuka otomatis setelah syarat terpenuhi",
    unlockRequirement:
      "Selesaikan modul Peran Produsen Data dan Walidata serta ROMANTIK",
  },
];

export const CHECKLIST_ITEMS: readonly ChecklistItemDefinition[] = [
  {
    id: "chk-unit-satuan",
    title: "Satuan ukur tertulis jelas pada setiap kolom indikator",
    hint: "Contoh: orang, unit, kilometer, persen, atau rupiah.",
    defaultChecked: true,
  },
  {
    id: "chk-kode-wilayah",
    title: "Nama dan kode kecamatan Solok Selatan memakai referensi baku",
    hint: "Hindari singkatan bebas agar tabel mudah digabungkan Walidata.",
    defaultChecked: true,
  },
  {
    id: "chk-periode-rujukan",
    title: "Periode rujukan dan tanggal potong data dicantumkan",
    hint: "Bedakan kondisi per tanggal tertentu dengan akumulasi satu tahun.",
    defaultChecked: false,
  },
  {
    id: "chk-definisi-operasional",
    title: "Definisi operasional istilah kunci dilampirkan pada lembar metadata",
    hint: "Memastikan pembaca lintas bidang menafsirkan angka dengan cara yang sama.",
    defaultChecked: false,
  },
  {
    id: "chk-no-merge",
    title: "Tabel disusun datar tanpa sel gabung (merge cell) di area data",
    hint: "Satu baris mewakili satu wilayah atau satu periode pengamatan.",
    defaultChecked: true,
  },
  {
    id: "chk-romantik",
    title: "Pendataan baru sudah dicek kebutuhannya untuk rekomendasi ROMANTIK",
    hint: "Berkoordinasi dengan Pembina BPS Solok Selatan sebelum pengumpulan lapangan.",
    defaultChecked: false,
  },
];

export const EXCEL_TEMPLATES: readonly ExcelTemplateItem[] = [
  {
    id: "tpl-tabel-datar",
    title: "Template Tabel Data Rapi OPD",
    description:
      "Struktur kolom datar siap olah tanpa sel gabung, lengkap dengan kode 7 kecamatan Solok Selatan.",
    guideNote: "Cocok untuk rekap bulanan atau tahunan sebelum dikirim ke Walidata.",
    recommendedFormat: "XLSX · 2 Sheet (Data + Petunjuk)",
  },
  {
    id: "tpl-kartu-metadata",
    title: "Lembar Ringkas Metadata Indikator",
    description:
      "Daftar isian ringkas satuan, definisi operasional, sumber data, dan periode rujukan per indikator.",
    guideNote: "Membantu pegawai baru langsung memahami konteks angka bidang.",
    recommendedFormat: "XLSX · 1 Sheet Terstruktur",
  },
  {
    id: "tpl-reviu-triwulan",
    title: "Log Pemeriksaan Kualitas Triwulanan",
    description:
      "Lembar kontrol silang jumlah kecamatan, kelengkapan sel kosong, dan catatan perubahan metode.",
    guideNote: "Dipakai 10 menit sebelum rapat evaluasi triwulanan OPD.",
    recommendedFormat: "XLSX · Siap Cetak A4",
  },
];

/** Computes supportive, non-punitive weekly rhythm summary for adult ASN learners. */
export function computeWeeklyRhythm(
  activeDaysCount: number,
  targetDays: number,
): WeeklyRhythmSummary {
  if (!Number.isFinite(activeDaysCount) || activeDaysCount < 0) {
    throw new RangeError("activeDaysCount must be a non-negative finite number.");
  }
  if (!Number.isFinite(targetDays)) {
    throw new RangeError("targetDays must be a positive finite number.");
  }

  const normalizedActive = Math.floor(activeDaysCount);
  const normalizedTarget = Math.floor(targetDays);
  if (normalizedTarget <= 0) {
    throw new RangeError("targetDays must be at least 1.");
  }

  const rawPercent = Math.round((normalizedActive / normalizedTarget) * 100);
  const percent = Math.min(Math.max(rawPercent, 0), 100);
  const remainingDays = Math.max(normalizedTarget - normalizedActive, 0);
  const isTargetMet = normalizedActive >= normalizedTarget;

  let supportiveMessage: string;
  if (isTargetMet) {
    supportiveMessage =
      "Target ritme minggu ini tercapai. Luangkan waktu lagi kapan pun jadwal kerja di OPD senggang.";
  } else if (normalizedActive === 0) {
    supportiveMessage = `Mulai ${normalizedTarget} sesi singkat minggu ini di sela pekerjaan meja kerja Anda.`;
  } else {
    supportiveMessage = `Cukup ${remainingDays} hari aktif lagi (3-5 menit) untuk melengkapi ritme minggu ini.`;
  }

  return {
    activeDaysCount: normalizedActive,
    targetDays: normalizedTarget,
    percent,
    isTargetMet,
    remainingDays,
    supportiveMessage,
  };
}

/** Calculates node completion progress and active node pointer inside a learning unit. */
export function computeUnitProgress(
  nodes: readonly LearningNode[],
): UnitProgressSummary {
  const totalCount = nodes.length;
  if (totalCount === 0) {
    return {
      completedCount: 0,
      totalCount: 0,
      percent: 0,
      activeNodeId: null,
    };
  }

  const completedCount = nodes.filter((node) => node.status === "completed").length;
  const activeNode = nodes.find((node) => node.status === "current") ?? null;
  const percent = Math.round((completedCount / totalCount) * 100);

  return {
    completedCount,
    totalCount,
    percent,
    activeNodeId: activeNode ? activeNode.id : null,
  };
}

/** Deterministically ranks Solok Selatan OPDs without punitive labels for 0% entries. */
export function rankOpdStandings(
  entries: readonly OpdStandingInput[],
  period: OpdRankingPeriod = "week",
): readonly RankedOpdStanding[] {
  const sorted = [...entries].sort((a, b) => {
    if (b.averageMasteryPercent !== a.averageMasteryPercent) {
      return b.averageMasteryPercent - a.averageMasteryPercent;
    }
    if (b.activeParticipants !== a.activeParticipants) {
      return b.activeParticipants - a.activeParticipants;
    }
    return a.shortName.localeCompare(b.shortName, "id");
  });

  const activeLabel =
    period === "all" ? "Aktif berpartisipasi" : "Aktif minggu ini";
  const idleLabel =
    period === "all" ? "Belum ada sesi" : "Belum mulai minggu ini";

  return sorted.map((entry, index) => {
    const hasStarted = entry.averageMasteryPercent > 0;
    const statusLabel = hasStarted
      ? entry.isMentorReference
        ? "Pembina Statistik"
        : activeLabel
      : idleLabel;

    return {
      ...entry,
      rank: index + 1,
      hasStarted,
      statusLabel,
    };
  });
}

/** Summarizes readiness from the interactive quarterly OPD documentation checklist. */
export function computeChecklistReadiness(
  items: readonly ChecklistItemState[],
): ChecklistReadiness {
  const totalCount = items.length;
  if (totalCount === 0) {
    return {
      checkedCount: 0,
      totalCount: 0,
      percent: 0,
      isReady: false,
      readinessLabel: "Belum ada butir ceklis",
    };
  }

  const checkedCount = items.filter((item) => item.checked).length;
  const percent = Math.round((checkedCount / totalCount) * 100);
  const isReady = checkedCount === totalCount;
  const readinessLabel = isReady
    ? "Siap dikirim ke Walidata"
    : `${checkedCount} dari ${totalCount} butir siap kirim`;

  return {
    checkedCount,
    totalCount,
    percent,
    isReady,
    readinessLabel,
  };
}

/** Unlocks BPS consultation clinic ticket after all 3 Unit 1 nodes and 2 core concepts. */
export function evaluateClinicTicketEligibility(
  completedUnit1Count: number,
  completedCoreCount: number,
): ClinicTicketEligibility {
  const unit1Target = 3;
  const coreTarget = 2;

  const safeUnit1 = Math.max(0, Math.floor(completedUnit1Count));
  const safeCore = Math.max(0, Math.floor(completedCoreCount));

  const unit1Remaining = Math.max(unit1Target - safeUnit1, 0);
  const coreRemaining = Math.max(coreTarget - safeCore, 0);
  const isUnlocked = unit1Remaining === 0 && coreRemaining === 0;

  let statusSummary: string;
  if (isUnlocked) {
    statusSummary =
      "Terbuka · Siap jadwalkan sesi 15 menit bersama Pembina BPS.";
  } else if (unit1Remaining > 0) {
    statusSummary = `Selesaikan ${unit1Remaining} materi Sadar Data lagi untuk membuka tiket konsultasi.`;
  } else {
    statusSummary = `Selesaikan ${coreRemaining} konsep inti lagi untuk membuka tiket konsultasi.`;
  }

  return {
    isUnlocked,
    unit1Remaining,
    coreRemaining,
    statusSummary,
  };
}
