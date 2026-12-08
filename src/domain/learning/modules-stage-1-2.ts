import { assertValidFeedbackPayload } from "@/domain/assessment/feedback-validator";
import type {
  FeedbackPayload,
  GsbpmRailMode,
  ModuleId,
  SDIStageTag,
} from "@/domain/curriculum/types";
import type { CaseId } from "@/domain/learning/case-bank";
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
      title: "Cek Data Lama Sebelum Mendata Ulang",
      estMinutes: 2,
      sdiSubtask: "Tahap Perencanaan: Cek Portal INDAH & Daftar Data",
      activeRail: "metadata",
      epssCodes: ["1.1.1", "1.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-15", term: "INDAH" },
      ],
      beat1Hook: {
        kind: "visual-hook",
        officeLabel: "Dinas Sosial Solok Selatan",
        visualTitle: "Rencana Survei Kemiskinan Baru (7 Kecamatan)",
        rows: [
          {
            label: "Rencana Tim",
            value: "Cetak 700 formulir turun lapangan",
            tone: "warn",
          },
          {
            label: "Di Portal INDAH",
            value: "Data kemiskinan terbaru sudah tersedia",
            tone: "accent",
          },
          {
            label: "Risiko",
            value: "Waktu & biaya lapangan terbuang",
            tone: "neutral",
          },
        ],
        question:
          "Sebelum formulir dicetak, langkah tercepat apa yang seharusnya dilakukan dulu?",
        choices: [
          {
            id: "cek-portal",
            label: "Cek portal data resmi dulu",
            reaction:
              "Tepat. Memeriksa portal resmi langsung memastikan data yang sudah ada cukup dipakai ulang tanpa survei ganda.",
            isExpected: true,
          },
          {
            id: "bagi-formulir",
            label: "Langsung bagi formulir ke nagari",
            reaction:
              "Formulir tetap menyebar ke lapangan, padahal angka kemiskinan yang sama sudah tersedia di portal resmi.",
          },
          {
            id: "tambah-petugas",
            label: "Tambah jumlah petugas lapangan",
            reaction:
              "Petugas bertambah, tetapi tenaga dan anggaran tetap habis untuk mendata ulang angka yang sudah rilis.",
          },
        ],
        inlineTerm: {
          term: "Portal INDAH",
          meaning:
            "Katalog resmi tempat mengecek apakah data statistik dasar atau sektoral sudah tersedia sebelum OPD mendata ulang.",
        },
      },
      visualCue: {
        kind: "live-rule-toggle",
        title: "Saring Rencana Pendataan dengan 2 Cek Wajib",
        prompt:
          "Nyalakan dua pemeriksaan awal ini untuk melihat dampaknya pada rencana pendataan OPD.",
        rules: [
          {
            id: "cek-indah",
            label: "Cek Portal INDAH dulu",
            defaultOn: false,
          },
          {
            id: "cek-daftar-data",
            label: "Cek Daftar Data Forum Satu Data",
            defaultOn: false,
          },
        ],
        states: [
          {
            activeRuleIds: [],
            headline: "Kerja Ganda & Boros Anggaran",
            metricLabel: "Risiko Pendataan Ulang",
            metricValue: "Tinggi (700 formulir cetak ulang)",
            status: "bermasalah",
            consequence:
              "Tanpa cek portal dan Daftar Data, dua bidang bisa mendata ulang angka yang sudah terbit.",
          },
          {
            activeRuleIds: ["cek-indah"],
            headline: "Sebagian Masih Berisiko Ganda",
            metricLabel: "Risiko Pendataan Ulang",
            metricValue: "Sedang (data lintas OPD belum tercek)",
            status: "perlu-perbaikan",
            consequence:
              "Angka di INDAH sudah tercek, tetapi rencana bidang lain di Daftar Data belum tersaring.",
          },
          {
            activeRuleIds: ["cek-daftar-data"],
            headline: "Sebagian Masih Berisiko Ganda",
            metricLabel: "Risiko Pendataan Ulang",
            metricValue: "Sedang (katalog INDAH belum tercek)",
            status: "perlu-perbaikan",
            consequence:
              "Rencana internal sudah tersaring, tetapi angka resmi di Portal INDAH bisa saja sudah tersedia.",
          },
          {
            activeRuleIds: ["cek-indah", "cek-daftar-data"],
            headline: "Hemat Waktu, Pakai Data Resmi",
            metricLabel: "Risiko Pendataan Ulang",
            metricValue: "Nol duplikasi (siap fokus data baru)",
            status: "rapi",
            consequence:
              "Dua saringan aktif: data yang sudah terbit dipakai ulang, tim fokus ke catatan baru.",
          },
        ],
        fallbackConsequence:
          "Aktifkan kedua pengecekan awal agar rencana pendataan terbebas dari kerja ganda.",
      },
      beat4Takeaway: {
        headline: "Cek INDAH dan Daftar Data dulu sebelum membuat formulir baru.",
        cues: [
          {
            avoid: "Langsung cetak formulir baru",
            doInstead: "Cek INDAH dan Daftar Data dulu",
          },
          {
            avoid: "Mendata ulang angka resmi",
            doInstead: "Fokus catat data operasional yang belum ada",
          },
        ],
        toolCta: {
          label: "Buka Panduan Perencanaan di Alat Kerja",
          jobAidCode: "JA-02",
        },
        nextBridge:
          "Setelah yakin data memang belum ada, di Langkah 2 kita samakan satuan dan kategorinya agar angka bisa dijumlah.",
      },
      coachReference: {
        epssIndicators: ["1.1.1", "1.2.1"],
        coachNote:
          "Pembina mendampingi pengecekan INDAH (GSBPM 3.1.5) dan penyusunan Daftar Data Forum SDI (Okt T-1 s.d. Jan T) untuk mencegah duplikasi kegiatan.",
      },
      masalahNyata: {
        headline: "Dinas Sosial Hendak Survei Ulang Kemiskinan",
        narrative:
          "Tim Dinas Sosial Solok Selatan siap mencetak 700 formulir survei kemiskinan, padahal angka dasarnya sudah tersedia resmi di Portal INDAH.",
      },
      contohTerpandu: {
        title: "Saring Rencana Pendataan dengan 2 Cek Wajib",
        stateAHint:
          "Bandingkan langkah awal pada kartu di atas agar tim OPD tidak mendata ulang angka yang sudah ada.",
        stateBHint:
          "Periksa portal INDAH dan Daftar Data Satu Data sebelum menyusun jadwal pengumpulan.",
        stateCHint:
          "Verifikasi status ketersediaan indikator di INDAH sebelum mengajukan kegiatan baru.",
        keyPoints: [
          "Periksa portal INDAH dan Daftar Data Forum Satu Data lebih dulu agar tidak terjadi pendataan ganda.",
          "Fokuskan pengumpulan baru hanya pada indikator yang belum tersedia atau perlu pembaruan periode.",
        ],
      },
      terapanLab: {
        title: "Rencana Pendataan OPD Bulan Ini",
        instruction:
          "Pilih 2 rencana pendataan yang sebaiknya dihentikan karena datanya sudah tersedia di portal resmi.",
        embed: {
          kind: "artifact-spot",
          spotSpec: {
            kind: "artifact-spot",
            artifactTitle: "Rencana Pendataan OPD Bulan Ini",
            prompt:
              "Pilih 2 rencana pendataan yang sebaiknya dihentikan karena datanya sudah tersedia di portal resmi.",
            items: [
              {
                id: "u1-spot-kemiskinan",
                tag: "Dinas Sosial",
                text: "Survei ulang angka penduduk miskin kabupaten per kecamatan",
                subtext:
                  "Angka kemiskinan kabupaten tahun berjalan sudah terbit di Portal INDAH",
                isTarget: true,
                fixedText:
                  "Pakai ulang data resmi Portal INDAH untuk profil kemiskinan kabupaten",
                wrongHint:
                  "Periksa lagi apakah indikator kemiskinan kabupaten sudah terbit di portal resmi.",
              },
              {
                id: "u1-spot-irigasi",
                tag: "Dinas PUPR",
                text: "Jadwal perbaikan saluran irigasi rusak per nagari minggu ini",
                subtext:
                  "Catatan harian petugas lapangan untuk giliran perbaikan fisik",
                isTarget: false,
                wrongHint:
                  "Jadwal perbaikan harian ini belum tersedia di portal resmi mana pun, jadi memang perlu dicatat tim.",
              },
              {
                id: "u1-spot-pdrb",
                tag: "Bagian Ekonomi",
                text: "Pengumpulan ulang angka laju pertumbuhan ekonomi daerah tahunan",
                subtext:
                  "Indikator strategis ini sudah masuk rilis resmi di Portal INDAH",
                isTarget: true,
                fixedText:
                  "Gunakan rilis resmi pertumbuhan ekonomi daerah dari Portal INDAH",
                wrongHint:
                  "Cek kembali ketersediaan indikator ekonomi makro ini di katalog portal resmi.",
              },
              {
                id: "u1-spot-posyandu",
                tag: "Dinas Kesehatan",
                text: "Daftar antrean kunjungan posyandu dan jadwal imunisasi minggu ini",
                subtext:
                  "Data operasional layanan berjalan yang dicatat langsung tiap kader",
                isTarget: false,
                wrongHint:
                  "Antrean layanan mingguan ini bersifat operasional baru dan belum tersedia di portal data resmi.",
              },
            ],
            solvedBanner: "Rencana Kerja Rapi, Bebas Pendataan Ganda",
            solvedSummary:
              "Tepat. Data yang sudah ada di INDAH atau Forum Satu Data cukup dipakai ulang, jadi tenaga OPD fokus ke data baru.",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-01",
        title: "Kartu Pegangan: Cek Data Resmi Sebelum Mendata",
        checklistSteps: [
          "Periksa katalog portal INDAH dan Daftar Data Satu Data untuk indikator yang diusulkan.",
          "Simpan bukti pengecekan di folder perencanaan agar tidak terjadi pendataan ulang.",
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
      beat1Hook: {
        kind: "visual-hook",
        officeLabel: "Dinas PUPR Solok Selatan",
        visualTitle: "Rekap Panjang Jalan 2 Kecamatan",
        rows: [
          {
            label: "Sangir",
            value: "14 km | Satuan: Baik / Rusak",
            tone: "warn",
          },
          {
            label: "Koto Parik Gadang Diateh",
            value: "12500 m | Satuan: Aspal",
            tone: "warn",
          },
          {
            label: "Hasil Jumlah",
            value: "Tidak bisa dijumlah otomatis",
            tone: "neutral",
          },
        ],
        question:
          "Mengapa dua laporan jalan ini gagal dijumlahkan oleh petugas rekap?",
        choices: [
          {
            id: "satuan-campur",
            label: "Satuan campur dan tertukar kategori",
            reaction:
              "Tepat. Kilometer tercampur meter, dan kolom Satuan malah diisi kategori kondisi atau jenis permukaan jalan.",
            isExpected: true,
          },
          {
            id: "kecamatan-kurang",
            label: "Jumlah kecamatannya masih kurang",
            reaction:
              "Dua kecamatan saja seharusnya bisa dijumlah, asalkan satuannya sama dan kategorinya tidak masuk kolom Satuan.",
          },
          {
            id: "nama-file",
            label: "Nama file Excel terlalu panjang",
            reaction:
              "Masalahnya bukan nama file, melainkan satuan km tercampur meter dan kategori masuk ke kolom Satuan.",
          },
        ],
        inlineTerm: {
          term: "Standar Data (Satuan vs Klasifikasi)",
          meaning:
            "Satuan adalah alat ukur angka (seperti Km atau Orang), sedangkan Klasifikasi adalah pengelompokan kategori (seperti Baik, Sedang, Rusak).",
        },
      },
      visualCue: {
        kind: "live-rule-toggle",
        title: "Rapikan Satuan dan Klasifikasi Jalan",
        prompt:
          "Nyalakan dua perbaikan Standar Data berikut untuk melihat hasil rekap jalan 2 kecamatan.",
        rules: [
          {
            id: "samakan-km",
            label: "Samakan satuan ukur ke Kilometer (Km)",
            defaultOn: false,
          },
          {
            id: "pisah-klasifikasi",
            label: "Pindahkan 'Baik / Sedang / Rusak' ke kolom Klasifikasi",
            defaultOn: false,
          },
        ],
        states: [
          {
            activeRuleIds: [],
            headline: "Rekap Jalan Gagal Dijumlahkan",
            metricLabel: "Total Panjang Jalan",
            metricValue: "Error (14 km + 12500 m)",
            status: "bermasalah",
            consequence:
              "Satuan km tercampur meter dan kolom Satuan terisi kategori kondisi sehingga rekap berhenti.",
          },
          {
            activeRuleIds: ["samakan-km"],
            headline: "Angka Sama, Kolom Masih Tertukar",
            metricLabel: "Total Panjang Jalan",
            metricValue: "26,5 Km (kategori belum terpisah)",
            status: "perlu-perbaikan",
            consequence:
              "Unit ukur sudah menjadi Km, tetapi kategori Baik atau Rusak masih bercampur di kolom Satuan.",
          },
          {
            activeRuleIds: ["pisah-klasifikasi"],
            headline: "Kolom Rapi, Unit Masih Beda",
            metricLabel: "Total Panjang Jalan",
            metricValue: "Error (14 km + 12500 m)",
            status: "perlu-perbaikan",
            consequence:
              "Kategori sudah pindah ke Klasifikasi, tetapi satuan km dan meter belum disamakan untuk dijumlah.",
          },
          {
            activeRuleIds: ["samakan-km", "pisah-klasifikasi"],
            headline: "Rekap Jalan Lintas Bidang Cocok",
            metricLabel: "Total Panjang Jalan",
            metricValue: "26,5 Km (Siap Dijumlah Lintas Bidang)",
            status: "rapi",
            consequence:
              "Semua angka memakai Kilometer dan kategori masuk Klasifikasi sehingga rekap langsung cocok.",
          },
        ],
        fallbackConsequence:
          "Samakan unit ukur ke Kilometer dan pisahkan kategori kondisi ke kolom Klasifikasi.",
      },
      beat4Takeaway: {
        headline:
          "Satuan adalah alat ukur (Km, Orang); Klasifikasi adalah kelompok kategori (Baik, Rusak).",
        cues: [
          {
            avoid: "Isi Satuan dengan label kondisi",
            doInstead: "Isi Satuan dengan unit ukur tunggal",
          },
          {
            avoid: "Gabung km dengan meter di satu kolom",
            doInstead: "Samakan satu unit ukur sebelum rekap",
          },
        ],
        toolCta: {
          label: "Buka Formulir Standar Data di Alat Kerja",
          jobAidCode: "JA-02",
        },
        nextBridge:
          "Setelah satuan dan kategorinya seragam, di Langkah 3 kita tulis catatan rumus agar tidak hilang saat pegawai mutasi.",
      },
      coachReference: {
        epssIndicators: ["1.1.1", "1.2.1"],
        coachNote:
          "Pembina mendampingi penyusunan 5 komponen SDS PerBPS 4/2020 (Konsep, Definisi, Klasifikasi, Ukuran, Satuan) serta usulan lintas instansi via KUC-USDS.",
      },
      masalahNyata: {
        headline: "Kolom Satuan Jalan Diisi 'Baik dan Rusak'",
        narrative:
          "Saat Dinas PUPR Solok Selatan menyusun tabel jalan, kolom Satuan diisi kategori kondisi dan satuannya campur meter serta kilometer.",
      },
      contohTerpandu: {
        title: "Pisahkan Satuan Ukur dari Klasifikasi Kategori",
        stateAHint:
          "Bandingkan kolom Bermasalah dan Rapi di atas untuk melihat beda Satuan ukur dan Klasifikasi kategori.",
        stateBHint:
          "Pastikan kelima unsur Standar Data terisi sebelum formulir pengumpulan dibuat.",
        stateCHint:
          "Verifikasi pemisahan Konsep, Definisi, Klasifikasi, Ukuran, dan Satuan pada indikator prioritas OPD.",
        keyPoints: [
          "Lengkapi lima komponen Standar Data: Konsep, Definisi, Klasifikasi, Ukuran, dan Satuan.",
          "Jangan mencampur kategori kondisi ke dalam kolom Satuan ukur.",
        ],
      },
      terapanLab: {
        title: "Draf Kartu Standar Data OPD",
        instruction:
          "Pilih 2 baris draf Standar Data yang masih mencampur satuan ukur dengan kategori atau belum seragam.",
        embed: {
          kind: "artifact-spot",
          spotSpec: {
            kind: "artifact-spot",
            artifactTitle: "Draf Kartu Standar Data OPD",
            prompt:
              "Pilih 2 baris draf Standar Data yang masih mencampur satuan ukur dengan kategori atau belum seragam.",
            items: [
              {
                id: "u2-spot-jalan",
                tag: "Panjang Jalan",
                text: "Satuan: Baik / Sedang / Rusak (campur km dan meter)",
                subtext:
                  "Kolom Satuan diisi kondisi jalan dan dua kecamatan memakai unit ukur berbeda",
                isTarget: true,
                fixedText:
                  "Satuan: Kilometer (Km) | Klasifikasi: Kondisi Jalan (Baik, Sedang, Rusak)",
                wrongHint:
                  "Periksa apakah kolom Satuan pada baris ini sudah berupa alat ukur tunggal.",
              },
              {
                id: "u2-spot-posyandu",
                tag: "Balita Ditimbang",
                text: "Satuan: Orang | Klasifikasi: Kelompok Umur dan Jenis Kelamin",
                subtext:
                  "Ukuran jumlah balita memakai unit Orang dan pengelompokan masuk Klasifikasi",
                isTarget: false,
                wrongHint:
                  "Baris ini sudah rapi karena alat ukur Orang terpisah jelas dari pengelompokan kategori.",
              },
              {
                id: "u2-spot-sampah",
                tag: "Volume Sampah",
                text: "Satuan: Organik dan Anorganik (gabung Ton dan Kg)",
                subtext:
                  "Jenis sampah diletakkan di kolom Satuan dan unit beratnya belum seragam",
                isTarget: true,
                fixedText:
                  "Satuan: Ton | Klasifikasi: Jenis Sampah (Organik, Anorganik)",
                wrongHint:
                  "Lihat kembali pemisahan unit ukur berat dan jenis kategorinya pada baris ini.",
              },
              {
                id: "u2-spot-irigasi",
                tag: "Luas Irigasi",
                text: "Satuan: Hektare (Ha) | Klasifikasi: Kewenangan Kabupaten dan Nagari",
                subtext:
                  "Alat ukur luas memakai Hektare dan pembagian kewenangan masuk Klasifikasi",
                isTarget: false,
                wrongHint:
                  "Baris ini sudah benar: Hektare adalah alat ukur, sedangkan kewenangan masuk kolom Klasifikasi.",
              },
            ],
            solvedBanner: "Standar Data Siap Dipakai Lintas Bidang",
            solvedSummary:
              "Tepat. Memisahkan alat ukur (Satuan) dari kelompok (Klasifikasi) membuat angka tiap bidang langsung cocok saat direkap.",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-02",
        title: "Kartu Pegangan: Pisahkan Satuan dan Klasifikasi",
        checklistSteps: [
          "Isi Konsep, Definisi, Klasifikasi, Ukuran, dan Satuan untuk satu indikator prioritas OPD.",
          "Pastikan kolom Satuan hanya berisi unit ukur (misal Orang, Kilometer, atau Persen).",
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
