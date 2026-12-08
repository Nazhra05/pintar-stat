import { assertValidFeedbackPayload } from "@/domain/assessment/feedback-validator";
import type {
  GsbpmRailMode,
  ModuleId,
  SDIStageTag,
} from "@/domain/curriculum/types";
import type { UnitMasteryConfig } from "@/domain/learning/mastery-loop";
import type {
  GlossaryReference,
  MicroSessionEmbed,
} from "@/domain/learning/modules-stage-1-2";
import type {
  TakeawayCardSpec,
  UnitCoachReference,
  UnitVisualCue,
  VisualHookSpec,
} from "@/domain/learning/visual-primitives";

export type Stage56MicroSessionEmbed =
  | MicroSessionEmbed
  | {
      kind: "survey-precision-lab";
      initialTab?: "yamane-rse" | "bigdata";
    }
  | {
      kind: "simbatik-adjudicator-lab";
      initialPart?: "n2" | "eviden" | "tpb";
    };

export interface Stage56MicroSessionUnit {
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
    embed: Stage56MicroSessionEmbed;
  };
  aksiJa: {
    jobAidCode: string;
    title: string;
    checklistSteps: readonly string[];
    archiveNameTemplate: string;
  };
}

export interface Stage56ModuleDefinition {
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
  units: readonly Stage56MicroSessionUnit[];
}

export const MOD_05_DEFINITION: Stage56ModuleDefinition = {
  moduleId: "MOD-05",
  title: "Cabang Survei Lapangan & Pemanfaatan Data Modern",
  subtitle:
    "Kapan wajib mengajukan rekomendasi survei, cara menyusun daftar populasi acak, hitung jumlah responden dan batas ketelitian angka, pisahkan rekap rutin dari survei, serta 5 syarat memakai data modern.",
  sdiStageTag: "Survey Branch",
  activeRail: "both",
  estJp: 1.0,
  learningObjectiveIds: ["LO-13", "LO-14"],
  epssCodes: ["2.2.1", "3.1.2", "3.1.3", "3.2.1", "3.3.1", "5.2.1", "5.3.3"],
  misconceptionIds: ["M-03", "M-04"],
  nextModuleId: "MOD-06",
  units: [
    {
      unitId: "MOD-05-U1",
      unitNumber: 1,
      title: "Izin Survei Resmi, Daftar Populasi, & Pemilihan Responden Acak",
      estMinutes: 2,
      sdiSubtask: "Cabang Survei: Pengajuan Rekomendasi Survei & Rancangan Daftar Populasi",
      activeRail: "metadata",
      epssCodes: ["3.1.2", "5.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-14", term: "ROMANTIK" },
        { termId: "GLOSS-15", term: "INDAH" },
      ],
      visualCue: {
        kind: "before-after",
        title: "Survei Omzet UMKM: Wawancara di Loket vs Daftar Populasi & Izin Resmi",
        beforeLabel: "Cara Bermasalah",
        afterLabel: "Cara Rapi & Sah",
        beforeItems: [
          {
            label: "Izin & Daftar",
            value: "Turun lapangan tanpa izin ROMANTIK dan hanya tanya 50 pedagang di loket",
            issueNote: "Melanggar aturan statistik nasional dan pedagang nagari jauh tidak terwakili.",
          },
          {
            label: "Klaim Hasil",
            value: "Mengklaim 50 orang di loket mewakili seluruh 2.400 UMKM kabupaten",
            issueNote: "Rata-rata meleset karena tidak memakai penarikan acak terukur.",
          },
        ],
        afterItems: [
          {
            label: "Izin & Daftar",
            value: "Cek INDAH, ajukan ROMANTIK, dan siapkan direktori 2.400 UMKM aktif",
            benefitNote: "Nomor rekomendasi tercantum di kuesioner dan seluruh wilayah tercakup.",
          },
          {
            label: "Cara Pilih",
            value: "Tarik responden secara acak terukur (SRS, Sistematis, atau PPS)",
            benefitNote: "Batas kesalahan sampel dapat dihitung dan hasil sah mewakili kabupaten.",
          },
        ],
        panduNote:
          "Setiap survei lapangan OPD wajib mengantongi rekomendasi ROMANTIK dan menarik responden secara acak dari daftar populasi resmi.",
      },
      coachReference: {
        epssIndicators: ["3.1.2", "5.2.1", "3.1.1"],
        coachNote:
          "Pembina mendampingi kewajiban hukum ROMANTIK PP 51/1999 Ps. 26 (EPSS 5.2.1, bobot 3,96% IPS), cek duplikasi di INDAH (3.1.1), pemutakhiran List/Area Frame (3.1.2), dan pemisahan rancangan probabilistik vs non-probabilistik (Modul 3 Tabel 6, cegah M-04).",
      },
      masalahNyata: {
        headline: "Survei Omzet UMKM di Loket Dinas Tanpa Izin Survei dan Daftar Populasi",
        narrative:
          "Dinas Koperasi dan UMKM Solok Selatan mewawancarai 50 pedagang di loket dinas tanpa izin ROMANTIK dan daftar populasi resmi, lalu mengklaim hasilnya mewakili 2.400 UMKM kabupaten.",
      },
      contohTerpandu: {
        title: "Tiga Aturan Wajib Saat OPD Menjalankan Survei Sampel",
        stateAHint:
          "Bandingkan kolom Bermasalah dan Rapi pada kartu di atas untuk melihat mengapa wawancara di loket tidak sah.",
        stateBHint:
          "Pastikan survei memiliki daftar populasi lengkap dan memakai penarikan acak sebelum kuesioner dicetak.",
        stateCHint:
          "Verifikasi surat rekomendasi ROMANTIK, daftar populasi, dan rencana serah hasil ke BPS sebelum pencacahan.",
        keyPoints: [
          "Cek INDAH dulu lalu ajukan rekomendasi ROMANTIK (PP 51/1999 Ps. 26) dan cantumkan nomornya di kuesioner sebelum turun lapangan.",
          "Siapkan daftar populasi mutakhir dan tarik sampel secara acak terukur (SRS, Sistematis, atau PPS) agar hasilnya sah mewakili kabupaten.",
        ],
      },
      terapanLab: {
        title: "Pilah Langkah Sah Sebelum Turun Lapangan Survei Wisatawan",
        instruction:
          "Staf berencana mewawancarai 200 pengunjung pertama di gerbang wisata hari Minggu agar tidak menyusun daftar populasi. Pasangkan tiga temuan ke kelompok langkah yang tepat.",
        embed: {
          kind: "mini-role-sort",
          sortSpec: {
            kind: "mini-role-sort",
            title: "Kelompokkan Langkah Survei yang Sah vs Keliru",
            prompt:
              "Pilih kelompok yang paling sesuai untuk setiap rencana kegiatan survei OPD berikut.",
            buckets: [
              {
                id: "wajib-romantik-acak",
                label: "Wajib Izin & Sampel Acak",
                hint: "Syarat hukum dan pemilihan responden terukur untuk survei kabupaten",
              },
              {
                id: "cek-daftar-populasi",
                label: "Susun Daftar Populasi Resmi",
                hint: "Cek data yang sudah ada di INDAH lalu lengkapi daftar unit sasaran",
              },
              {
                id: "tidak-sah-generalisasi",
                label: "Tidak Sah Mewakili Kabupaten",
                hint: "Pemilihan asal temui di satu waktu tidak bisa diklaim untuk satu tahun",
              },
            ],
            items: [
              {
                id: "item-1",
                text: "Wawancara 200 pengunjung pertama di gerbang wisata hari Minggu lalu mengklaim hasil berlaku setahun penuh",
                correctBucketId: "tidak-sah-generalisasi",
                wrongHint:
                  "Mewawancarai pengunjung yang kebetulan lewat di satu hari libur tidak memakai penarikan acak sehingga peluang terpilihnya tidak terukur.",
              },
              {
                id: "item-2",
                text: "Mengecek portal INDAH terlebih dahulu lalu mendaftarkan rancangan survei APBD ke ROMANTIK sebelum lapangan",
                correctBucketId: "wajib-romantik-acak",
                wrongHint:
                  "Kegiatan pengumpulan sampel berdana APBD tetap harus mengecek INDAH dan mengantongi rekomendasi resmi sebelum petugas turun lapangan.",
              },
              {
                id: "item-3",
                text: "Menyiapkan daftar seluruh pengelola objek wisata aktif dan menjadwalkan kunjungan acak hari kerja serta akhir pekan",
                correctBucketId: "cek-daftar-populasi",
                wrongHint:
                  "Sebelum memilih responden, lengkapi dulu direktori seluruh unit sasaran dan atur jadwal kunjungan yang seimbang.",
              },
            ],
            solvedFeedback:
              "Tepat: cek INDAH dan ajukan rekomendasi ROMANTIK sebelum lapangan, bangun daftar populasi resmi, dan hindari klaim kabupaten dari wawancara kebetulan.",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-01",
        title: "Siapkan Daftar Populasi & Pengajuan Rekomendasi Survei",
        checklistSteps: [
          "Periksa portal INDAH terlebih dahulu agar kegiatan survei dinas tidak mengulang data yang sudah dirilis BPS.",
          "Susun daftar populasi resmi, tetapkan cara pemilihan acak, dan ajukan rekomendasi ROMANTIK 3 sampai 4 minggu sebelum turun lapangan.",
        ],
        archiveNameTemplate: "[NamaOPD]_05_Rancangan_Sampel_ROMANTIK",
      },
    },
    {
      unitId: "MOD-05-U2",
      unitNumber: 2,
      title: "Hitung Jumlah Sampel, Kuesioner Jelas, Penimbang, & Batas Ketelitian",
      estMinutes: 3,
      sdiSubtask: "Cabang Survei: Hitung Sampel Yamane, Kuesioner Bebas Bias, Penimbang & RSE",
      activeRail: "quality",
      epssCodes: ["2.2.1", "3.1.3", "3.2.1", "3.3.1"],
      glossaryTerms: [
        { termId: "GLOSS-03", term: "Metadata Statistik" },
        { termId: "GLOSS-12", term: "Quality Gates (QG)" },
      ],
      visualCue: {
        kind: "live-rule-toggle",
        title: "Lihat Efek Perhitungan Sampel & Pelaporan Ketelitian Angka",
        prompt:
          "Nyalakan dua aturan mutu survei pada contoh Survei UMKM (2.400 usaha) untuk melihat dampaknya pada keandalan angka.",
        rules: [
          {
            id: "hitung-yamane",
            label: "Hitung jumlah sampel dengan rumus Yamane + cadangan non-respons",
            defaultOn: false,
          },
          {
            id: "lapor-penimbang-rse",
            label: "Gunakan bobot penimbang & uji batas ketelitian RSE <= 25%",
            defaultOn: false,
          },
        ],
        states: [
          {
            activeRuleIds: [],
            headline: "Jumlah Responden Asal Tebak & Angka Kecamatan Meleset",
            metricLabel: "Keandalan Estimasi",
            metricValue: "RSE > 50% (Tidak Andal)",
            status: "bermasalah",
            consequence:
              "Tiga kecamatan kekurangan responden dan rata-rata tanpa bobot tidak dapat dipertanggungjawabkan.",
          },
          {
            activeRuleIds: ["hitung-yamane"],
            headline: "Jumlah Sampel Cukup, Tetapi Estimasi Belum Ditimbang",
            metricLabel: "Keandalan Estimasi",
            metricValue: "382 responden siap, ketelitian belum teruji",
            status: "perlu-perbaikan",
            consequence:
              "Cadangan penolakan 10% sudah masuk, tetapi pembaca tidak tahu ketelitiannya tanpa bobot dan RSE.",
          },
          {
            activeRuleIds: ["lapor-penimbang-rse"],
            headline: "Ketelitian Diuji, Tetapi Sampel Lapangan Terlanjur Kurang",
            metricLabel: "Keandalan Estimasi",
            metricValue: "25% < RSE <= 50% (Hati-hati)",
            status: "perlu-perbaikan",
            consequence:
              "Uji RSE memperingatkan variasi lebar, sehingga rincian kecamatan terpaksa digabung karena sampel kurang.",
          },
          {
            activeRuleIds: ["hitung-yamane", "lapor-penimbang-rse"],
            headline: "Sampel Terukur & Batas Ketelitian Terbuka di Metadata",
            metricLabel: "Keandalan Estimasi",
            metricValue: "RSE <= 25% (Aman / Andal)",
            status: "rapi",
            consequence:
              "Rumus Yamane menghasilkan 382 sampel, penimbang menjaga keterwakilan, dan SE/RSE dicatat di metadata.",
          },
        ],
        fallbackConsequence:
          "Gabungkan perhitungan jumlah sampel sebelum lapangan dengan pelaporan penimbang dan RSE saat rilis.",
      },
      coachReference: {
        epssIndicators: ["2.2.1", "3.1.3", "3.2.1", "3.3.1", "3.3.3"],
        coachNote:
          "Pembina mendampingi formula Yamane (1967) n0 = N/(1+N*e^2) + antisipasi non-respons, 6 aturan desain kuesioner + pilot test (3.1.3/3.3.1/3.3.3), penghitungan penimbang w=1/f, dan klasifikasi RSE (<=25% Aman, 25-50% Hati-hati, >50% Tidak Andal) di MS-Keg untuk EPSS 2.2.1.",
      },
      masalahNyata: {
        headline: "Jumlah Sampel Asal Tebak, Pertanyaan Ganda, & Angka Kecamatan Tanpa Batas Ketelitian",
        narrative:
          "Survei UMKM Solok Selatan kekurangan responden di tiga kecamatan karena jumlah sampel asal tebak, kuesioner memuat pertanyaan ganda, dan rata-rata dihitung tanpa penimbang maupun batas ketelitian RSE.",
      },
      contohTerpandu: {
        title: "Rumus Sampel Yamane, 6 Aturan Pertanyaan Kuesioner, & Batas Ketelitian RSE",
        stateAHint:
          "Nyalakan dua sakelar aturan di atas, lalu uji contoh UMKM (2.400 usaha, toleransi 5%, respons 90%) pada kalkulator.",
        stateBHint:
          "Amati bagaimana perubahan toleransi kesalahan dan penyebaran memengaruhi status Aman, Hati-hati, atau Tidak Andal.",
        stateCHint:
          "Pastikan rumus sampel, penimbang, serta nilai SE, RSE, dan selang kepercayaan 95% tercatat di metadata kegiatan.",
        keyPoints: [
          "Hitung sampel Yamane dengan cadangan respons (misal 90%) dan hindari 6 cacat pertanyaan kuesioner (ganda, mengarahkan, sensitif, menekan, tanpa batas waktu, tanpa alur loncat).",
          "Gunakan bobot penimbang dan uji RSE: <= 25% Aman, 25% sampai 50% Hati-hati (beri catatan), dan > 50% Tidak Andal (tahan atau gabung wilayah).",
        ],
      },
      terapanLab: {
        title: "Kalkulator Sampel Yamane & Pemeriksa Ketelitian RSE",
        instruction:
          "Uji contoh bawaan Survei UMKM (2.400 usaha) maupun angka kegiatan dinas Anda pada kalkulator di bawah untuk mengecek ukuran sampel dan keandalan angkanya.",
        embed: {
          kind: "survey-precision-lab",
          initialTab: "yamane-rse",
        },
      },
      aksiJa: {
        jobAidCode: "JA-03",
        title: "Catat Ukuran Sampel, Penimbang, & Ketelitian di Metadata Kegiatan",
        checklistSteps: [
          "Catat populasi sasaran, batas kesalahan, perkiraan tingkat respons, dan hasil hitungan sampel Yamane di dokumen rancangan.",
          "Laporkan nilai bobot penimbang, Standard Error (SE), RSE, dan selang kepercayaan 95% pada Metadata Kegiatan di portal INDAH.",
        ],
        archiveNameTemplate: "[NamaOPD]_05_Yamane_Penimbang_RSE",
      },
    },
    {
      unitId: "MOD-05-U3",
      unitNumber: 3,
      title: "Kasus Gabungan Dinas Pertanian: Rekap Kios Pupuk & Survei Panen Padi",
      estMinutes: 3,
      sdiSubtask: "Cabang Survei: Memisahkan Aturan Rekap Rutin & Survei Lapangan",
      activeRail: "both",
      epssCodes: ["1.3.1", "2.2.1", "3.1.2", "3.1.3", "3.2.1", "3.3.1", "5.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-10", term: "Kompilasi Produk Administrasi (Kompromin)" },
        { termId: "GLOSS-14", term: "ROMANTIK" },
      ],
      visualCue: {
        kind: "before-after",
        title: "Dua Kegiatan Dinas Pertanian: Campur Aduk vs Jalur Terpisah Rapi",
        beforeLabel: "Kondisi Bermasalah",
        afterLabel: "Perbaikan Jalur Gabungan",
        beforeItems: [
          {
            label: "Rekap Kios Pupuk",
            value: "Header 2 baris digabung, teks '14 ton', dan baris subtotal kuning",
            issueNote: "Gagal dibaca sistem Portal Satu Data saat diunggah.",
          },
          {
            label: "Survei 160 Petani",
            value: "Pilih petani pinggir jalan tanpa ROMANTIK, penimbang, dan nilai RSE",
            issueNote: "Melanggar aturan survei dan ketelitian produksi padi tidak terukur.",
          },
        ],
        afterItems: [
          {
            label: "Rekap Kios Pupuk",
            value: "Format memanjang 1 baris judul kolom, angka murni, bebas subtotal",
            benefitNote: "Rekap 42 kios langsung lolos portal dan dianjurkan daftar sukarela.",
          },
          {
            label: "Survei 160 Petani",
            value: "Cek INDAH, ajukan ROMANTIK, pakai daftar RDKK, penimbang, dan RSE",
            benefitNote: "Peluang terpilih terukur dan angka panen tercatat akurat.",
          },
        ],
        panduNote:
          "Saat dinas menjalankan rekap administrasi dan survei sekaligus, pisahkan daftar periksa tabel rapi dari aturan sampel acak dan ROMANTIK.",
      },
      coachReference: {
        epssIndicators: ["1.3.1", "2.2.1", "3.1.2", "3.1.3", "3.2.1", "3.3.1", "5.2.1"],
        coachNote:
          "Pembina memandu penyelesaian CASE-03 (State B 30% terisi): pemisahan kewajiban hukum ROMANTIK 5.2.1 (Survei wajib PP 51/1999 Ps. 26(2) vs Kompromin sukarela), perbaikan tabel rapi 1.3.1 kegiatan kios pupuk, List Frame RDKK/Simluhtan + Stratified Systematic Sampling (3.1.2), konversi GKP/GKG, bobot w_i=1/pi_i, serta SE/RSE (2.2.1).",
      },
      masalahNyata: {
        headline: "Dinas Pertanian Mencampur Aturan Rekap Kios Pupuk dengan Survei Petani Padi",
        narrative:
          "Dinas Pertanian menggabung judul tabel rekap 42 kios pupuk dengan subtotal kuning, sekaligus mewawancarai 160 petani pinggir jalan tanpa izin ROMANTIK, daftar RDKK, penimbang, maupun hitungan RSE.",
      },
      contohTerpandu: {
        title: "Memilah Tugas Rekap Kios dan Survei Petani (Latihan Pelengkapan)",
        stateAHint:
          "Bandingkan kartu Sebelum dan Sesudah di atas untuk memisahkan perbaikan berkas kios dari rancangan survei petani.",
        stateBHint:
          "Sebagian fakta awal (3.800 rumah tangga tani dan 42 kios) sudah terisi; lengkapi 5 perbaikan pada papan kasus.",
        stateCHint:
          "Pastikan izin survei, kerapian tabel angka murni, daftar RDKK, serta penimbang dan RSE terverifikasi.",
        keyPoints: [
          "Pisahkan aturan: survei 160 petani berdana APBD wajib mengantongi rekomendasi ROMANTIK, sedangkan rekap rutin 42 kios cukup merapikan tabel memanjang tanpa sel gabungan atau subtotal.",
          "Untuk survei petani, cek INDAH dulu, pakai daftar RDKK/Simluhtan acak berstrata, samakan konversi GKP/GKG, gunakan penimbang, dan laporkan SE/RSE.",
        ],
      },
      terapanLab: {
        title: "Papan Latihan Kasus Gabungan Dinas Pertanian",
        instruction:
          "Tinjau cuplikan berkas Dinas Pertanian di bawah ini lalu lengkapi 5 perbaikan agar rekap kios dan survei panen memenuhi standar.",
        embed: {
          kind: "case-workbench",
          caseId: "CASE-03",
        },
      },
      aksiJa: {
        jobAidCode: "JA-01",
        title: "Pisahkan Daftar Periksa Rekap Rutin vs Survei di OPD",
        checklistSteps: [
          "Tandai sejak awal kegiatan mana yang murni rekap administrasi dan mana yang turun lapangan mengambil sampel.",
          "Pastikan setiap kegiatan survei mengecek data BPS di portal INDAH terlebih dahulu sebelum mengajukan ROMANTIK.",
        ],
        archiveNameTemplate: "[NamaOPD]_05_Audit_Gabungan_Distan",
      },
    },
    {
      unitId: "MOD-05-U4",
      unitNumber: 4,
      title: "Memanfaatkan Data Modern (Big Data): 5 Syarat Mutlak Sebelum Klaim",
      estMinutes: 2,
      sdiSubtask: "Cabang Survei: Uji Kesiapan 5 Syarat Resmi Pemanfaatan Data Modern",
      activeRail: "quality",
      epssCodes: ["5.3.3"],
      glossaryTerms: [
        { termId: "GLOSS-01", term: "Satu Data Indonesia (SDI)" },
        { termId: "GLOSS-12", term: "Quality Gates (QG)" },
      ],
      visualCue: {
        kind: "live-rule-toggle",
        title: "Simulasi Kesiapan Memakai Sumber Data Modern (Big Data)",
        prompt:
          "Uji apakah dasbor komentar media sosial atau pemantauan harga pasar daring sudah layak diklaim matang atau baru uji coba internal.",
        rules: [
          {
            id: "sk-sop-tim",
            label: "Ada kebijakan resmi Pemda, SOP metodologi tertulis, dan SK tim khusus",
            defaultOn: false,
          },
          {
            id: "qa-dan-rilis",
            label: "Ada laporan uji bias platform (QA) dan keluaran terbuka plus reviu berkala",
            defaultOn: false,
          },
        ],
        states: [
          {
            activeRuleIds: [],
            headline: "Sekadar Dasbor Vendor Gratis: Ditolak Saat Verifikasi",
            metricLabel: "Kesiapan Data Modern",
            metricValue: "Belum layak klaim Level 3 ke atas",
            status: "bermasalah",
            consequence:
              "Tangkapan layar dasbor tanpa aturan, tim, dan uji bias hanya diakui pada tahap awal.",
          },
          {
            activeRuleIds: ["sk-sop-tim"],
            headline: "Dokumen Dasar Ada, Tetapi Belum Teruji dan Belum Dirilis",
            metricLabel: "Kesiapan Data Modern",
            metricValue: "3 dari 5 syarat terpenuhi",
            status: "perlu-perbaikan",
            consequence:
              "Kebijakan, SOP, dan tim sudah sah, tetapi tanpa laporan uji bias dan rilis berkala skor tetap tertahan.",
          },
          {
            activeRuleIds: ["qa-dan-rilis"],
            headline: "Keluaran Ada, Tetapi Payung Kebijakan & Tim Belum Sah",
            metricLabel: "Kesiapan Data Modern",
            metricValue: "2 dari 5 syarat terpenuhi",
            status: "perlu-perbaikan",
            consequence:
              "Produk dan uji kualitas belum mengikat tanpa kebijakan Pemda, SOP baku, dan SK tim pengelola.",
          },
          {
            activeRuleIds: ["sk-sop-tim", "qa-dan-rilis"],
            headline: "Seluruh 5 Syarat Kumulatif Terpenuhi Lengkap",
            metricLabel: "Kesiapan Data Modern",
            metricValue: "5 dari 5 syarat lengkap",
            status: "rapi",
            consequence:
              "Kebijakan, SOP, tim khusus, laporan uji bias, dan rilis publik berevaluasi berkala siap diverifikasi.",
          },
        ],
        fallbackConsequence:
          "Semua 5 syarat harus terpenuhi sekaligus; jika belum lengkap, prioritaskan dulu kerapian data rutin OPD.",
      },
      coachReference: {
        epssIndicators: ["5.3.3"],
        coachNote:
          "Pembina mendampingi evaluasi 5 syarat kumulatif EPSS 5.3.3 (Modul 5 Bab 4.3.3): (1) Kebijakan resmi, (2) SOP/pedoman metodologi, (3) Unit/tim khusus, (4) Laporan QA atas bias representasi platform, (5) Produk statistik publik + reviu berkala. Ingatkan prioritas anggaran Pemda pada 71% indikator inti Domain 1-3 sebelum klaim 5.3.3.",
      },
      masalahNyata: {
        headline: "Klaim Tinggi Pemanfaatan Big Data Bermodal Tangkapan Layar Dasbor Media Sosial",
        narrative:
          "Sebuah dinas mengklaim capaian tinggi Big Data hanya bermodal tangkapan layar dasbor media sosial vendor gratis, tanpa aturan resmi Pemda, SOP, tim khusus, maupun uji bias pengguna.",
      },
      contohTerpandu: {
        title: "Lima Syarat Kumulatif Pemanfaatan Big Data & Prioritas Kerja Pemda",
        stateAHint:
          "Nyalakan dua sakelar kesiapan di atas untuk melihat mengapa kurang satu syarat menahan skor.",
        stateBHint:
          "Centang bukti nyata yang dimiliki instansi pada daftar periksa 5 syarat di bawah.",
        stateCHint:
          "Bandingkan biaya memenuhi 5 syarat data modern dengan penguatan mutu data rutin OPD lebih dulu.",
        keyPoints: [
          "5 syarat wajib sekaligus: Kebijakan Pemda, SOP metodologi, Tim khusus, Laporan QA uji bias pengguna internet, serta Produk terbuka dengan reviu berkala.",
          "Bila kelima syarat belum lengkap utuh, prioritaskan lebih dulu standar data, metadata, tabel rapi, dan kelengkapan data rutin OPD.",
        ],
      },
      terapanLab: {
        title: "Pemeriksa 5 Syarat Kesiapan Big Data",
        instruction:
          "Centang bukti yang benar-benar dimiliki dinas di bawah untuk menguji apakah klaim pemanfaatan data modern sudah layak diajukan.",
        embed: {
          kind: "survey-precision-lab",
          initialTab: "bigdata",
        },
      },
      aksiJa: {
        jobAidCode: "JA-07",
        title: "Cek Kelengkapan 5 Syarat Data Modern Sebelum Pengajuan Nilai",
        checklistSteps: [
          "Cocokkan inisiatif pemanfaatan data modern di dinas dengan seluruh 5 syarat wajib secara jujur.",
          "Bila belum seluruhnya sah dan belum punya laporan uji bias tertulis, jangan paksakan klaim tinggi di aplikasi penilaian.",
        ],
        archiveNameTemplate: "[NamaOPD]_05_Audit_BigData",
      },
    },
  ],
};

export const MOD_06_DEFINITION: Stage56ModuleDefinition = {
  moduleId: "MOD-06",
  title: "Tata Kelola Walidata, Pemilihan Kegiatan Unggulan, & Audit Bukti Dukung",
  subtitle:
    "Kewenangan Walidata dan pengelolaan SDM pasca-mutasi, syarat memilih 2 kegiatan unggulan dua tahun terakhir, pemeriksaan 3 lapis bukti dukung agar nilai tidak anjlok saat evaluasi, serta persiapan wawancara tim penilai.",
  sdiStageTag: "Governance",
  activeRail: "both",
  estJp: 1.5,
  learningObjectiveIds: ["LO-15", "LO-16", "LO-17", "LO-18"],
  epssCodes: [
    "2.2.1",
    "4.1.1",
    "4.1.2",
    "4.1.3",
    "4.1.4",
    "4.2.1",
    "4.2.2",
    "4.3.1",
    "4.3.2",
    "4.3.3",
    "4.3.4",
    "5.1.1",
    "5.1.2",
    "5.1.3",
    "5.2.1",
    "5.3.1",
    "5.3.2",
    "5.3.3",
  ],
  misconceptionIds: ["M-02", "M-10", "M-13"],
  units: [
    {
      unitId: "MOD-06-U1",
      unitNumber: 1,
      title: "Mandat Walidata Diskominfo, Kesiapan SDM, & Pelacakan Mutasi",
      estMinutes: 2,
      sdiSubtask: "Tata Kelola: Peran Walidata, Forum Satu Data, & Pengelolaan SDM",
      activeRail: "both",
      epssCodes: [
        "4.1.1",
        "4.1.2",
        "4.1.3",
        "4.1.4",
        "4.2.1",
        "4.2.2",
        "4.3.1",
        "4.3.2",
        "4.3.3",
        "4.3.4",
      ],
      glossaryTerms: [
        { termId: "GLOSS-07", term: "Walidata" },
        { termId: "GLOSS-08", term: "Walidata Pendukung" },
        { termId: "GLOSS-09", term: "Pembina Data" },
      ],
      visualCue: {
        kind: "before-after",
        title: "Mengawal Mutu Lintas OPD: Ragu Menolak Berkas vs Mandat Resmi",
        beforeLabel: "Kebuntuan Lapangan",
        afterLabel: "Tata Kelola Berjalan",
        beforeItems: [
          {
            label: "Mandat Walidata",
            value: "Ragu menolak Excel rusak dinas lain karena segan jabatan setara",
            issueNote: "Berkas bermasalah lolos ke portal atau diedit diam-diam oleh Diskominfo.",
          },
          {
            label: "SDM & Layanan",
            value: "Pakai sertifikat staf yang sudah mutasi tanpa survei kepuasan maupun audit keamanan",
            issueNote: "Klaim nilai tinggi gugur saat diperiksa bukti staf aktif dan layanan.",
          },
        ],
        afterItems: [
          {
            label: "Mandat Walidata",
            value: "Perkada Satu Data memberi wewenang mengembalikan berkas tidak baku",
            benefitNote: "Diskominfo mengembalikan berkas ke Walidata Pendukung OPD plus pembinaan.",
          },
          {
            label: "SDM & Layanan",
            value: "Catat mutasi staf, usul JF Statistisi, serta pasang survei kepuasan dan audit TI",
            benefitNote: "Kapasitas data terjaga dan bukti kelembagaan sah dipertahankan.",
          },
        ],
        panduNote:
          "Kewenangan Walidata bersumber dari Perkada Satu Data dan Forum Satu Data, bukan kedudukan jabatan pribadi.",
      },
      coachReference: {
        epssIndicators: [
          "4.1.1",
          "4.1.2",
          "4.1.3",
          "4.1.4",
          "4.2.1",
          "4.2.2",
          "4.3.1",
          "4.3.2",
          "4.3.3",
          "4.3.4",
        ],
        coachNote:
          "Pembina menjelaskan anatomi Domain 4 (bobot 17% IPS: 4.1=5,95%, 4.2=5,10%, 4.3=5,95%), pencegahan downgrade 4.1.2/4.1.3/4.1.4/4.2.1 (mutasi & ABK JF Statistisi)/4.2.2 (8 komponen DAMA)/4.3.2 (8 agenda Forum SDI), serta 3 pengungkit mandat Walidata 4.3.4 (Perkada SDI, Forum SDI/e-Walidata SIPD-RI, Walidata Pendukung OPD; cegah M-02).",
      },
      masalahNyata: {
        headline: "Nilai Kelembagaan Anjlok & Staf Diskominfo Ragu Menolak Berkas Rusak OPD Lain",
        narrative:
          "Pemda mengklaim skor kelembagaan tinggi tanpa survei kepuasan dan pelacakan mutasi staf, sementara staf Diskominfo ragu mengembalikan Excel rusak Dinas Pendidikan karena segan jabatan setara.",
      },
      contohTerpandu: {
        title: "Tiga Pilar Kelembagaan Pemda & Tiga Pengungkit Kewenangan Walidata",
        stateAHint:
          "Bandingkan kolom Kebuntuan dan Tata Kelola pada kartu di atas untuk melihat cara memecah rasa segan antar-OPD.",
        stateBHint:
          "Fokus pada titik rawan penurunan skor: survei kepuasan, keamanan data, pelacakan mutasi, dan notulen Forum.",
        stateCHint:
          "Pastikan tiga pengungkit Walidata berjalan bersama: Perkada, gerbang Forum/SIPD-RI, dan Walidata Pendukung OPD.",
        keyPoints: [
          "Lengkapi prosedur keterbukaan, survei kepuasan pengguna, SK Tim QA, audit keamanan data, pelacakan mutasi staf, pemetaan 8 keahlian, dan usulan JF Statistisi.",
          "Tiga pengungkit mandat Walidata: Perkada Satu Data, gerbang Forum Satu Data dan SIPD-RI, serta Walidata Pendukung di setiap dinas.",
        ],
      },
      terapanLab: {
        title: "Pilah Jalur Kewenangan Walidata Mengatasi Berkas Rusak Lintas OPD",
        instruction:
          "Staf Diskominfo ragu mengembalikan Excel rusak Dinas Pendidikan karena merasa jabatannya setara. Pasangkan tiga solusi berikut ke peran resminya.",
        embed: {
          kind: "mini-role-sort",
          sortSpec: {
            kind: "mini-role-sort",
            title: "Kelompokkan Mekanisme Mandat Walidata",
            prompt:
              "Pilih kelompok peran yang paling tepat agar pemeriksaan berkas antar-OPD berjalan sah tanpa konflik pribadi.",
            buckets: [
              {
                id: "payung-perkada",
                label: "Payung Hukum Kepala Daerah",
                hint: "Dasar tertulis yang mewajibkan pengembalian berkas cacat sebelum tayang",
              },
              {
                id: "gerbang-forum-sdi",
                label: "Gerbang Forum Satu Data",
                hint: "Kesepakatan lintas dinas bersama Bappeda sebelum masuk perencanaan",
              },
              {
                id: "walidata-pendukung-opd",
                label: "Pemeriksa Internal OPD",
                hint: "Sekretariat atau Subbag Program yang menyaring berkas di dalam dinas",
              },
            ],
            items: [
              {
                id: "item-1",
                text: "Perkada Satu Data Daerah memberi hak dan tugas kepada Diskominfo untuk menerbitkan Nota Pengembalian Verifikasi resmi",
                correctBucketId: "payung-perkada",
                wrongHint:
                  "Kewenangan Diskominfo mengembalikan berkas cacat berasal dari aturan tertulis yang mengikat seluruh dinas, bukan kemauan pribadi staf.",
              },
              {
                id: "item-2",
                text: "Menjadikan pemeriksaan kelengkapan data di Forum Satu Data dan e-Walidata SIPD-RI sebagai syarat masuk dokumen perencanaan Bappeda",
                correctBucketId: "gerbang-forum-sdi",
                wrongHint:
                  "Pemeriksaan kelengkapan data bersama Bappeda menjadi syarat kesepakatan lintas dinas sebelum usulan program masuk dokumen perencanaan.",
              },
              {
                id: "item-3",
                text: "Subbag Program di Dinas Pendidikan meninjau tabel bersama Diskominfo lewat klinik pendampingan sebelum dikirim ulang",
                correctBucketId: "walidata-pendukung-opd",
                wrongHint:
                  "Sekretariat atau Subbag Program dinas bertugas menapis mutu tabel bidang sekaligus menjadi mitra pembinaan Diskominfo.",
              },
            ],
            solvedFeedback:
              "Tepat: Perkada Satu Data, gerbang Forum Satu Data bersama Bappeda, dan Walidata Pendukung di setiap OPD membuat peran pemeriksaan berjalan sah tanpa menebak atau mengedit angka OPD secara sepihak.",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-08",
        title: "Kunci Mandat Perkada, Pelacakan Mutasi SDM, & Dukungan Forum",
        checklistSteps: [
          "Pastikan Perkada Satu Data menegaskan kewenangan Diskominfo mengembalikan berkas, peran pemeriksa internal OPD, dan serah terima staf saat mutasi.",
          "Petakan kebutuhan 8 keahlian pengelolaan data dan usulkan formasi JF Statistisi bersama BKPSDM dan Bappeda.",
        ],
        archiveNameTemplate: "[NamaPemda]_06_TataKelola_Kelembagaan",
      },
    },
    {
      unitId: "MOD-06-U2",
      unitNumber: 2,
      title: "Pemanfaatan Data & Memilih 2 Kegiatan Unggulan Dua Tahun Terakhir",
      estMinutes: 2,
      sdiSubtask: "Tata Kelola: Pemanfaatan Data & Kurasi 2 Kegiatan Tuntas (N-2)",
      activeRail: "metadata",
      epssCodes: ["5.1.1", "5.1.2", "5.1.3", "5.2.1", "5.3.1", "5.3.2"],
      glossaryTerms: [
        { termId: "GLOSS-01", term: "Satu Data Indonesia (SDI)" },
        { termId: "GLOSS-16", term: "Advanced Release Calendar (ARC)" },
      ],
      visualCue: {
        kind: "before-after",
        title: "Memilih 2 Kegiatan Penilaian Daerah: Proyek Berjalan vs Kegiatan Tuntas",
        beforeLabel: "Pilihan Gugur",
        afterLabel: "Portofolio Sah & Kuat",
        beforeItems: [
          {
            label: "Pilihan Kegiatan",
            value: "Survei tahun berjalan dipilih karena dianggap proyek unggulan baru",
            issueNote: "Belum tuntas publikasi sehingga ditolak dan belasan indikator kehilangan bukti.",
          },
          {
            label: "Pemanfaatan Data",
            value: "Data hanya disimpan di folder internal tanpa layanan atau jadwal rilis",
            issueNote: "Tidak terbaca dipakai untuk perencanaan daerah maupun layanan publik.",
          },
        ],
        afterItems: [
          {
            label: "Pilihan Kegiatan",
            value: "Pilih maksimal 2 kegiatan 1-2 tahun lalu yang tuntas 100% sampai terbit",
            benefitNote: "Skor < 2,60 boleh perbaiki judul lama; >= 2,60 dorong OPD baru.",
          },
          {
            label: "Pemanfaatan Data",
            value: "Terpakai di RPJMD/RKPD, punya layanan dan survei kepuasan, serta rilis satu pintu",
            benefitNote: "Pemanfaatan data di Pemda terbukti lengkap dari hulu ke hilir.",
          },
        ],
        panduNote:
          "Jangan mengajukan kegiatan yang masih berjalan tahun ini; pilih tepat 2 kegiatan 1-2 tahun lalu yang sudah tuntas 100%.",
      },
      coachReference: {
        epssIndicators: ["5.1.1", "5.1.2", "5.1.3", "5.2.1", "5.3.1", "5.3.2"],
        coachNote:
          "Pembina menjelaskan Domain 5 (bobot 12% IPS: 5.1.1-5.1.3, 5.2.1, 5.3.1-5.3.2) serta strategi kurasi maksimal 2 kegiatan N-2 (PerBPS 3/2022, IP-07 Bagian 1) yang memegang 8 indikator aspek tunggal (44,73% bobot IPS), dan aturan kontinuitas skor IPS tahun lalu (< 2,60 vs >= 2,60).",
      },
      masalahNyata: {
        headline: "Memilih Survei Tahun Berjalan Membuat Belasan Indikator Kehilangan Bukti Sah",
        narrative:
          "Tim daerah memilih survei yang baru berjalan tahun ini sebagai kegiatan unggulan evaluasi. Tim penilai BPS menggugurkannya karena belum tuntas terbit, sehingga belasan indikator kehilangan bukti sah.",
      },
      contohTerpandu: {
        title: "Pemanfaatan Data Pemda & Aturan Emas Pemilihan 2 Kegiatan Tuntas (N-2)",
        stateAHint:
          "Pelajari perbandingan di atas untuk memahami batas waktu 1-2 tahun sebelum evaluasi serta aturan skor < 2,60 dan >= 2,60.",
        stateBHint:
          "Uji ketiga kandidat kegiatan pada simulator di bawah dan amati dampak rentang skor daerah tahun lalu.",
        stateCHint:
          "Kunci 2 kegiatan dengan dokumen terlengkap hingga terbit dan pastikan datanya dipakai di dokumen perencanaan.",
        keyPoints: [
          "Pilih maksimal 2 kegiatan yang tuntas 100% sampai terbit dalam 1-2 tahun terakhir; skor daerah < 2,60 boleh memperbaiki judul lama, sedangkan >= 2,60 diarahkan ke OPD baru.",
          "Buktikan pemanfaatan data di RPJMD/RKPD/SAKIP beserta prosedur layanan permintaan data, survei kepuasan, ROMANTIK, rencana aksi, dan rilis satu pintu.",
        ],
      },
      terapanLab: {
        title: "Simulator Kurasi 2 Kegiatan Tuntas (N-2)",
        instruction:
          "Periksa tiga kandidat kegiatan daerah di bawah lalu pilih tepat 2 kegiatan yang sah sesuai aturan kurasi.",
        embed: {
          kind: "simbatik-adjudicator-lab",
          initialPart: "n2",
        },
      },
      aksiJa: {
        jobAidCode: "JA-07",
        title: "Kunci Portofolio 2 Kegiatan Paling Lengkap Bukti Dukungnya",
        checklistSteps: [
          "Pastikan kedua kegiatan terpilih sudah selesai 100% sampai tayang di Portal Satu Data dan memiliki dokumen lengkap dari standar data sampai publikasi.",
          "Cek kesesuaian pilihan judul dengan ketentuan nilai IPS daerah tahun lalu (< 2,60 vs >= 2,60).",
        ],
        archiveNameTemplate: "[NamaPemda]_06_Kurasi_N2_SIMBATIK",
      },
    },
    {
      unitId: "MOD-06-U3",
      unitNumber: 3,
      title: "Uji 3 Lapis Bukti Dukung SIMBATIK & Latihan Wawancara Tim Penilai",
      estMinutes: 3,
      sdiSubtask: "Tata Kelola: Pemeriksaan Bukti Dukung & Persiapan Wawancara TPB",
      activeRail: "quality",
      epssCodes: ["2.2.1", "4.2.1", "4.3.2", "4.3.4", "5.2.1", "5.3.3"],
      glossaryTerms: [
        { termId: "GLOSS-07", term: "Walidata" },
        { termId: "GLOSS-14", term: "ROMANTIK" },
      ],
      visualCue: {
        kind: "live-rule-toggle",
        title: "Uji 3 Lapis Gerbang Nilai: Mengapa Klaim Level 4-5 Sering Turun",
        prompt:
          "Nyalakan tiga lapis bukti dukung untuk melihat batas nyata nilai yang diakui tim penilai BPS.",
        rules: [
          {
            id: "gate-a-aturan",
            label: "Gerbang A: Aturan atau SOP baku berlaku seragam lintas semua OPD",
            defaultOn: true,
          },
          {
            id: "gate-b-pelaksanaan",
            label: "Gerbang B: Bukti pelaksanaan nyata pada 2 kegiatan tuntas terpilih",
            defaultOn: true,
          },
          {
            id: "gate-c-reviu",
            label: "Gerbang C: Berita Acara & Notulen evaluasi tahunan + tindak lanjut",
            defaultOn: false,
          },
        ],
        states: [
          {
            activeRuleIds: [],
            headline: "Tanpa Aturan Lintas OPD & Tanpa Bukti Kegiatan",
            metricLabel: "Prediksi Nilai Sah",
            metricValue: "Level 1 sampai Level 2",
            status: "bermasalah",
            consequence:
              "Foto rapat atau draf yang belum disahkan untuk semua OPD langsung ditahan di Level 1-2.",
          },
          {
            activeRuleIds: ["gate-a-aturan"],
            headline: "Ada SOP, Tetapi Belum Terbukti Dipakai di Kegiatan Nyata",
            metricLabel: "Prediksi Nilai Sah",
            metricValue: "Maksimal Level 2",
            status: "perlu-perbaikan",
            consequence:
              "SOP hanya di atas kertas tanpa log pengerjaan pada 2 kegiatan terpilih gagal naik ke Level 3.",
          },
          {
            activeRuleIds: ["gate-a-aturan", "gate-b-pelaksanaan"],
            headline: "Aturan & Pelaksanaan Lengkap, Belum Ada Reviu Tahunan",
            metricLabel: "Prediksi Nilai Sah",
            metricValue: "Realistis di Level 3",
            status: "perlu-perbaikan",
            consequence:
              "Klaim Level 4 turun ke Level 3 bila rapat evaluasi belum berberita acara minimal 1 (satu) kali dalam setahun.",
          },
          {
            activeRuleIds: ["gate-a-aturan", "gate-b-pelaksanaan", "gate-c-reviu"],
            headline: "Tiga Gerbang Lulus Penuh & Siap Dipertahankan di Wawancara",
            metricLabel: "Prediksi Nilai Sah",
            metricValue: "Layak Level 4 (atau Level 5 dengan revisi)",
            status: "rapi",
            consequence:
              "Aturan lintas dinas, bukti kegiatan terpilih, berita acara reviu minimal 1 (satu) kali dalam setahun, dan revisi nyata lengkap.",
          },
        ],
        fallbackConsequence:
          "Klaim nilai mandiri secara jujur sesuai gerbang bukti yang benar-benar ada agar kredibilitas terjaga saat wawancara.",
      },
      coachReference: {
        epssIndicators: ["2.2.1", "4.2.1", "4.3.2", "4.3.4", "5.2.1", "5.3.3"],
        coachNote:
          "Pembina mendampingi simulasi IP-07 Bagian 2 & 3 (Gate A/B/C Level 1..5, aturan minimal 1 (satu) kali dalam setahun Domain 2 Level 4, rantai 3 bukti 5.2.1, mitigasi mutasi 4.2.1, 5 syarat 5.3.3, serta kartu pertahanan wawancara TPB anti-downgrade M-13).",
      },
      masalahNyata: {
        headline: "Klaim Tinggi Level 4-5 di SIMBATIK Runtuh Saat Pleno & Wawancara Penilai",
        narrative:
          "Tim penilai internal mengklaim skor tinggi bermodal peraturan umum dan foto rapat. Saat bukti keakuratan, mutasi staf, ROMANTIK, dan Big Data diperiksa berantai, nilai daerah langsung turun.",
      },
      contohTerpandu: {
        title: "Tiga Gerbang Pemeriksaan Bukti: Aturan, Pelaksanaan, & Reviu Tahunan",
        stateAHint:
          "Uji sakelar tiga gerbang di atas: gugurnya Berita Acara evaluasi tahunan langsung menahan skor di Level 3.",
        stateBHint:
          "Periksa tiap berkas klaim daerah pada tab Audit Klaim Eviden, lalu latih jawaban pada tab Kartu Interviu TPB.",
        stateCHint:
          "Kunci aturan tegas: reviu minimal 1 (satu) kali dalam setahun, rantai 3 bukti ROMANTIK, dan klaim jujur sesuai bukti.",
        keyPoints: [
          "Gerbang A & B (Level 3): SOP harus mengikat seluruh OPD dan terbukti dipakai di 2 kegiatan terpilih (termasuk staf aktif, 3 bukti ROMANTIK, dan 5 syarat Big Data).",
          "Gerbang C (Level 4-5): Wajib ada Berita Acara, Daftar Hadir, dan Notulen evaluasi minimal 1 (satu) kali dalam setahun untuk Level 4 serta tindak lanjut pembaruan nyata untuk Level 5.",
        ],
      },
      terapanLab: {
        title: "Simulator Pemeriksa Bukti SIMBATIK & Kartu Wawancara Penilai",
        instruction:
          "Periksa empat berkas klaim melalui Gerbang A, B, dan C, tentukan prediksi nilai realistisnya, lalu latih jawaban di tab Kartu Interviu TPB.",
        embed: {
          kind: "simbatik-adjudicator-lab",
          initialPart: "eviden",
        },
      },
      aksiJa: {
        jobAidCode: "JA-07",
        title: "Jalankan Pra-Audit 1 Jam Empat Minggu Sebelum Tutup SIMBATIK",
        checklistSteps: [
          "Periksa setiap klaim Level 3 sampai Level 5 terhadap 3 gerbang bukti (Aturan, Pelaksanaan, Reviu minimal 1 (satu) kali dalam setahun beserta Tindak Lanjut).",
          "Siapkan juru bicara tim penilai internal dan Walidata dengan bukti rapat Forum Satu Data, Nota Pengembalian Verifikasi, serta kejujuran pengisian nilai.",
        ],
        archiveNameTemplate: "[NamaPemda]_06_PraAudit_SIMBATIK_TPB",
      },
    },
    {
      unitId: "MOD-06-U4",
      unitNumber: 4,
      title: "Latihan Audit Mandiri TPI & Diskominfo: Kasus Kabupaten Q",
      estMinutes: 3,
      sdiSubtask: "Tata Kelola: Audit Mandiri Menyeluruh Sebelum Wawancara Penilai",
      activeRail: "both",
      epssCodes: ["2.2.1", "3.1.2", "4.2.1", "4.3.2", "4.3.4", "5.2.1", "5.3.3"],
      glossaryTerms: [
        { termId: "GLOSS-07", term: "Walidata" },
        { termId: "GLOSS-14", term: "ROMANTIK" },
      ],
      visualCue: {
        kind: "before-after",
        title: "Paket Draf Kabupaten Q: 5 Klaim Rapuh vs Perbaikan Sebelum Tutup Unggah",
        beforeLabel: "Draf Awal Bermasalah",
        afterLabel: "Langkah Perbaikan Cepat",
        beforeItems: [
          {
            label: "Kegiatan & Mutu",
            value: "Ajukan survei tahun berjalan dan klaim Level 4 tanpa berita acara evaluasi",
            issueNote: "Gugur batas waktu N-2 dan langsung turun nilai karena tanpa bukti evaluasi.",
          },
          {
            label: "SDM, Izin & Big Data",
            value: "8 dari 12 staf mutasi, hanya draf ROMANTIK, dan dasbor cabai tanpa aturan",
            issueNote: "Gagal verifikasi karena staf tak aktif, tanpa surat terbit, dan kurang 5 syarat.",
          },
        ],
        afterItems: [
          {
            label: "Kegiatan & Mutu",
            value: "Ganti kegiatan 1-2 tahun lalu yang tuntas dan gelar rapat evaluasi berberita acara",
            benefitNote: "Bukti kegiatan lengkap dan skor terjaga dari penurunan mendadak.",
          },
          {
            label: "SDM, Izin & Big Data",
            value: "Data staf aktif, lengkapi surat terbit + serah hasil, dan utamakan data rutin",
            benefitNote: "Paket bukti siap diaudit empat minggu sebelum penutupan unggah.",
          },
        ],
        panduNote:
          "Pra-audit jujur empat minggu sebelum batas unggah memberi waktu mengganti kegiatan gugur dan menggelar rapat evaluasi sah.",
      },
      coachReference: {
        epssIndicators: ["2.2.1", "3.1.2", "4.2.1", "4.3.2", "4.3.4", "5.2.1", "5.3.3"],
        coachNote:
          "Pembina mendampingi CASE-06 (State C audit mandiri penuh Kabupaten Q, IPS 2,18): kurasi N-2 PerBPS 3/2022, syarat reviu minimal 1 (satu) kali dalam setahun pada 2.2.1, mutasi 8/12 SDM 4.2.1, rantai 3 bukti ROMANTIK 5.2.1, 5 syarat Big Data 5.3.3, serta pengecoh 6.4 yang bukan fokus kasus.",
      },
      masalahNyata: {
        headline: "Kabupaten Q (IPS 2,18) Menumpuk 5 Klaim Rapuh Menjelang Wawancara Penilai",
        narrative:
          "Kabupaten Q menumpuk lima klaim rapuh dalam draf evaluasi: survei tahun berjalan, klaim tinggi tanpa rapat tahunan, sertifikat staf mutasi, draf ROMANTIK tanpa surat terbit, dan dasbor cabai tanpa aturan.",
      },
      contohTerpandu: {
        title: "Audit Mandiri Menyeluruh Tanpa Petunjuk Awal: Kasus Kabupaten Q",
        stateAHint:
          "Periksa kelima celah pada kartu Sebelum dan Sesudah di atas sebelum memulai papan audit kasus.",
        stateBHint:
          "Tandai pelanggaran nyata pada paket Kabupaten Q dan pisahkan butir pengalih kerahasiaan mikro.",
        stateCHint:
          "Susun rencana perbaikan cepat 4 minggu sebelum batas unggah bersama TPI, Diskominfo, dan Bappeda.",
        keyPoints: [
          "Ganti survei tahun berjalan dengan kegiatan tuntas 1-2 tahun lalu, gelar rapat evaluasi berberita acara (atau klaim jujur Level 3), dan perbarui daftar staf aktif plus usulan JF Statistisi.",
          "Lengkapi surat terbit ROMANTIK, nomor di kuesioner, dan serah hasil ke BPS, serta dahulukan data rutin sebelum mengklaim Big Data.",
        ],
      },
      terapanLab: {
        title: "Papan Audit Mandiri Tim Penilai & Diskominfo",
        instruction:
          "Tanpa petunjuk awal, pilih kelemahan klaim pada berkas Kabupaten Q di bawah dan tetapkan langkah perbaikan cepat sebelum wawancara penilai.",
        embed: {
          kind: "case-workbench",
          caseId: "CASE-06",
        },
      },
      aksiJa: {
        jobAidCode: "JA-07",
        title: "Terbitkan Nota Audit Pra-Unggah & Ringkasan Kepala Daerah",
        checklistSteps: [
          "Kunci daftar perbaikan cepat untuk 2 kegiatan unggulan tuntas dan bukti kelembagaan bersama pemeriksa internal seluruh OPD.",
          "Serahkan ringkasan dukungan kepada Sekda dan Bappeda menjelang rapat Forum Satu Data untuk mengunci Perkada, serah terima mutasi, dan pendampingan BPS.",
        ],
        archiveNameTemplate: "[NamaPemda]_06_Nota_Audit_PraTPB",
      },
    },
  ],
};

export const STAGE_5_6_MODULES: Readonly<Record<string, Stage56ModuleDefinition>> = {
  "MOD-05": MOD_05_DEFINITION,
  "MOD-06": MOD_06_DEFINITION,
};

export function getStage56Module(
  moduleId: string,
): Stage56ModuleDefinition | undefined {
  return STAGE_5_6_MODULES[moduleId];
}

// Validate all embedded quick-check FeedbackPayloads at module load.
for (const mod of Object.values(STAGE_5_6_MODULES)) {
  for (const unit of mod.units) {
    if (unit.terapanLab.embed.kind === "quick-check") {
      assertValidFeedbackPayload(unit.terapanLab.embed.correctFeedback);
      assertValidFeedbackPayload(unit.terapanLab.embed.incorrectFeedback);
    }
  }
}
