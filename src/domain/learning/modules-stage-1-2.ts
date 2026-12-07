import { assertValidFeedbackPayload } from "@/domain/assessment/feedback-validator";
import type {
  FeedbackPayload,
  GsbpmRailMode,
  ModuleId,
  SDIStageTag,
} from "@/domain/curriculum/types";
import type { CaseId } from "@/domain/learning/case-bank";
import type {
  MiniRoleSortSpec,
  UnitCoachReference,
  UnitVisualCue,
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
  visualCue?: UnitVisualCue;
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
      title: "Cek Data Lama, Kunci Standar Data, & Tulis Metadata Awal",
      estMinutes: 10,
      sdiSubtask: "Tahap Perencanaan: Daftar Data, Standar Data & Metadata Awal",
      activeRail: "metadata",
      epssCodes: ["1.1.1", "1.2.1", "3.1.1", "3.1.2", "4.3.2"],
      glossaryTerms: [
        { termId: "GLOSS-15", term: "INDAH" },
        { termId: "GLOSS-02", term: "Standar Data Statistik (SDS)" },
        { termId: "GLOSS-03", term: "Metadata Statistik" },
      ],
      visualCue: {
        kind: "before-after",
        title: "Rancangan Indikator Dinsos & PUPR: Asal Jalan vs Rapi",
        beforeLabel: "Contoh Bermasalah",
        afterLabel: "Contoh Rapi",
        beforeItems: [
          {
            label: "Cek Data Ada",
            value: "Langsung buat formulir baru tanpa cek portal INDAH",
            issueNote: "Data dasar ternyata sudah tersedia sehingga kerja lapangan berulang.",
          },
          {
            label: "Kolom Satuan",
            value: "Diisi kategori 'Baik / Sedang / Rusak'",
            issueNote: "Kelompok kondisi tercampur ke satuan ukur, padahal satuan panjang adalah Kilometer.",
          },
          {
            label: "Catatan Rumus",
            value: "Dikejar akhir tahun setelah staf lama mutasi",
            issueNote: "Pegawai pengganti bingung siapa penerima yang dihitung.",
          },
        ],
        afterItems: [
          {
            label: "Cek Data Ada",
            value: "Periksa INDAH & Daftar Data Forum Satu Data lebih dulu",
            benefitNote: "Hindari pendataan ulang untuk angka yang sudah dirilis.",
          },
          {
            label: "5 Komponen SDS",
            value: "Konsep, Definisi jelas, Klasifikasi kondisi, Ukuran Panjang, Satuan Km",
            benefitNote: "Dua bidang berbeda langsung membaca angka dengan arti yang sama.",
          },
          {
            label: "Draf Metadata",
            value: "Siapkan ringkasan Kegiatan, Variabel, dan Indikator sejak awal",
            benefitNote: "Asal-usul angka tetap utuh meski ada pergantian pegawai.",
          },
        ],
        panduNote:
          "Kunci definisi, pisahkan satuan dari klasifikasi, dan tulis draf metadata sebelum formulir dibagikan.",
      },
      coachReference: {
        epssIndicators: ["1.1.1", "1.2.1", "3.1.1", "3.1.2", "4.3.2"],
        coachNote:
          "Pembina mendampingi penyusunan Daftar Data Forum SDI (Okt T-1 s.d. Jan T), pengecekan INDAH (GSBPM 3.1.5), 5 komponen SDS PerBPS 4/2020 (usulan lintas instansi via KUC-USDS), dan draf MS-Keg (9), MS-Var (12), MS-Ind (14) PerBPS 5/2020 sejak tahap desain (cegah M-09).",
      },
      masalahNyata: {
        headline: "Kebingungan Akhir Tahun Pak Dani di Dinas Sosial",
        narrative:
          "Menjelang laporan Desember, dua bidang di Dinas Sosial memakai definisi disabilitas yang berbeda (penghuni panti vs warga desa). Padahal data dasar sudah ada di portal INDAH dan catatan rumus belum pernah ditulis sehingga staf pengganti harus menebak ulang.",
      },
      contohTerpandu: {
        title: "Tiga Langkah Wajib Sebelum Membuat Tabel Pengumpulan",
        stateAHint:
          "Bandingkan kolom Bermasalah dan Rapi pada kartu di atas, lalu cek apakah rancangan di unit kerja Anda sudah memisahkan Satuan dari Klasifikasi.",
        stateBHint:
          "Pastikan pengecekan INDAH dilakukan lebih dulu sebelum merancang Standar Data dan draf metadata awal.",
        stateCHint:
          "Verifikasi lima unsur Standar Data serta ringkasan kegiatan, variabel, dan indikator sebelum lembar edaran dibuka.",
        keyPoints: [
          "Periksa katalog INDAH dan Daftar Data Satu Data terlebih dahulu agar OPD tidak mengumpul ulang data yang sudah ada.",
          "Lengkapi lima komponen Standar Data: Konsep, Definisi objektif, Klasifikasi kategori, Ukuran besaran, dan Satuan ukur baku.",
          "Tulis draf metadata kegiatan, variabel, dan indikator sejak awal agar catatan rumus tidak hilang saat pegawai mutasi.",
        ],
      },
      terapanLab: {
        title: "Kelompokkan Tugas Perencanaan OPD",
        instruction:
          "Pasangkan tiga tugas harian staf OPD berikut ke kelompok perencanaan yang tepat.",
        embed: {
          kind: "mini-role-sort",
          sortSpec: {
            kind: "mini-role-sort",
            title: "Pilah Tugas Tahap Perencanaan",
            prompt: "Pilih kelompok yang paling tepat untuk tiap langkah kerja OPD berikut.",
            buckets: [
              {
                id: "cek-indah",
                label: "Cek Data di INDAH",
                hint: "Pastikan data belum tersedia sebelum mendata ulang",
              },
              {
                id: "standar-data",
                label: "Kunci Standar Data",
                hint: "Samakan definisi, klasifikasi, ukuran, dan satuan",
              },
              {
                id: "metadata-awal",
                label: "Catat Metadata Awal",
                hint: "Dokumentasikan rumus, sumber, dan cara hitung",
              },
            ],
            items: [
              {
                id: "u1-card-indah",
                text: "Mengecek portal INDAH sebelum membuat survei kemiskinan baru di kecamatan",
                correctBucketId: "cek-indah",
                wrongHint:
                  "Memeriksa ketersediaan data di portal sebelum membuat formulir baru termasuk langkah Cek Data di INDAH.",
              },
              {
                id: "u1-card-sds",
                text: "Memisahkan satuan 'Kilometer' dari kategori kondisi jalan 'Baik, Sedang, Rusak'",
                correctBucketId: "standar-data",
                wrongHint:
                  "Menentukan satuan ukur dan klasifikasi kategori adalah bagian dari Kunci Standar Data.",
              },
              {
                id: "u1-card-meta",
                text: "Menulis rumus pembilang dan penyebut indikator agar tetap jelas meski staf mutasi",
                correctBucketId: "metadata-awal",
                wrongHint:
                  "Mencatat rumus dan asal-usul indikator sejak awal termasuk Catat Metadata Awal.",
              },
            ],
            solvedFeedback:
              "Tepat. Urutan cek data tersedia, samakan Standar Data, lalu tulis metadata awal mencegah salah tafsir dan kerja ganda.",
          },
        },
      },
      aksiJa: {
        jobAidCode: "JA-02",
        title: "Kunci Standar Data & Draf Metadata Awal",
        checklistSteps: [
          "Periksa ketersediaan indikator serupa di portal INDAH dan Portal Satu Data sebelum membuat kegiatan baru.",
          "Isi lima komponen Standar Data untuk satu indikator utama di unit kerja Anda.",
          "Catat draf ringkas metadata kegiatan, variabel, dan indikator sebelum pengumpulan dimulai.",
        ],
        archiveNameTemplate: "[NamaOPD]_01_Perencanaan_SDS_Metadata",
      },
    },
    {
      unitId: "MOD-01-U2",
      unitNumber: 2,
      title: "Kapan Kegiatan OPD Wajib Ajukan ROMANTIK?",
      estMinutes: 8,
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
        prompt: "Ubah dua kondisi kegiatan OPD di bawah ini untuk melihat kewajiban hukum dan anjuran tata kelolanya.",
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
            metricValue: "Sangat Dianjurkan Sukarela",
            status: "rapi",
            consequence:
              "Tidak kena wajib hukum survei, tetapi sangat dianjurkan daftar sukarela agar didampingi pembina dan aman sebagai bukti tata kelola.",
          },
          {
            activeRuleIds: ["survei-sampel"],
            headline: "Survei Statistik Sektoral",
            metricLabel: "Jalur ROMANTIK",
            metricValue: "Wajib Hukum Sebelum Turun",
            status: "bermasalah",
            consequence:
              "Berdasarkan PP 51/1999 Ps. 26(2), kegiatan dengan kuesioner atau sampel wajib mengantongi rekomendasi BPS sebelum turun lapangan.",
          },
          {
            activeRuleIds: ["survei-sampel", "data-strategis"],
            headline: "Survei Strategis Daerah",
            metricLabel: "Jalur ROMANTIK",
            metricValue: "Wajib Hukum & Prioritas Pembinaan",
            status: "rapi",
            consequence:
              "Wajib hukum diajukan ke BPS melalui portal ROMANTIK dan mendapat prioritas pendampingan metodologi sebelum pengumpulan dimulai.",
          },
        ],
        fallbackConsequence:
          "Pilih jenis pengumpulan dan peran data untuk melihat jalur pendaftaran yang sesuai.",
      },
      coachReference: {
        epssIndicators: ["3.1.1", "4.3.2", "5.2.1"],
        coachNote:
          "Tekankan pembedaan DEC-012: kewajiban hukum ketat PP 51/1999 Ps. 26(2) berlaku untuk Survei (cegah M-04), sementara Kompromin strategis/unggulan EPSS (PP 18/2016) sangat dianjurkan daftar sukarela untuk bukti 5.2.1 (3,96% IPS).",
      },
      masalahNyata: {
        headline: "Salah Paham Soal Izin ROMANTIK di Meja OPD",
        narrative:
          "Sebagian OPD mengira semua rekap harian wajib daftar ROMANTIK, sedangkan OPD lain menyebar kuesioner kepuasan warga tanpa rekomendasi BPS karena dianggap urusan internal. Kedua kekeliruan ini kerap membuat kegiatan ditolak saat pemeriksaan tata kelola.",
      },
      contohTerpandu: {
        title: "Bedakan Kewajiban Hukum Survei dan Jalur Sukarela Kompromin",
        stateAHint:
          "Uji sakelar di atas untuk membedakan kegiatan yang memakai kuesioner lapangan dengan rekap catatan administrasi kantor.",
        stateBHint:
          "Fokus pada perbedaan antara aturan hukum survei dan anjuran pendaftaran sukarela bagi data strategis daerah.",
        stateCHint:
          "Pastikan wilayah cakupan pengumpulan dan hasil cek INDAH sudah jelas sebelum mengirim pengajuan ke BPS.",
        keyPoints: [
          "Survei yang memakai sampel atau kuesioner responden wajib hukum mengajukan rekomendasi ROMANTIK ke BPS sebelum turun lapangan (PP 51/1999 Ps. 26(2)).",
          "Rekap administrasi rutin (Kompromin) tidak wajib hukum, tetapi data strategis daerah sangat dianjurkan daftar sukarela demi pendampingan metadata.",
          "Cakupan satu kabupaten diajukan ke BPS Kabupaten, lintas kabupaten ke BPS Provinsi, dan lintas provinsi ke BPS Pusat.",
        ],
      },
      terapanLab: {
        title: "Simulator Keputusan ROMANTIK",
        instruction:
          "Ubah tiga sakelar kondisi kegiatan OPD di bawah ini untuk melihat penentuan hukum dan langkah pendampingan yang sesuai.",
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
          "Pastikan apakah kegiatan termasuk Survei (wajib hukum) atau Kompromin (dianjurkan daftar untuk indikator strategis daerah).",
          "Simpan bukti pengecekan INDAH dan tanda daftar dari romantik.web.bps.go.id ke folder kerja OPD.",
        ],
        archiveNameTemplate: "[NamaOPD]_01_Keputusan_ROMANTIK",
      },
    },
    {
      unitId: "MOD-01-U3",
      unitNumber: 3,
      title: "Uji Templat Sebelum Disebar & Aturan Tahan Lampu Merah",
      estMinutes: 10,
      sdiSubtask: "Tahap Perencanaan: Kesiapan Templat & Pemeriksaan Awal",
      activeRail: "quality",
      epssCodes: ["1.3.1", "1.4.1", "2.2.1", "3.1.3"],
      glossaryTerms: [
        { termId: "GLOSS-12", term: "Quality Gates (QG)" },
        { termId: "GLOSS-05", term: "Kode Referensi" },
      ],
      visualCue: {
        kind: "before-after",
        title: "Templat Pengumpulan Sekolah: Sebelum vs Siap Sebar",
        beforeLabel: "Contoh Bermasalah",
        afterLabel: "Contoh Rapi",
        beforeItems: [
          {
            label: "Baris Judul",
            value: "Judul Excel digabung (merge) 2 baris dengan warna-warni",
            issueNote: "Gagal dibaca otomatis saat file sekolah digabung di dinas.",
          },
          {
            label: "Pengenal Unit",
            value: "Hanya nama sekolah diketik manual tanpa kolom NPSN",
            issueNote: "Nama sekolah yang mirip sering tertukar atau ganda.",
          },
          {
            label: "Persetujuan Awal",
            value: "Langsung dikirim ke 20 sekolah meski banyak kolom belum jelas",
            issueNote: "Kesalahan menyebar ke semua sekolah dan harus diulang.",
          },
        ],
        afterItems: [
          {
            label: "Baris Judul",
            value: "Tepat 1 baris judul kolom datar tanpa sel digabung",
            benefitNote: "Siap digabungkan langsung dari seluruh sekolah pelapor.",
          },
          {
            label: "Pengenal Unit",
            value: "Kolom wajib NPSN dan kode wilayah resmi",
            benefitNote: "Setiap sekolah punya kunci unik yang seragam.",
          },
          {
            label: "Pemeriksaan Awal",
            value: "Ditahan jika cacat di atas 5%, disetujui Walidata Pendukung dulu",
            benefitNote: "Hanya templat bersih dan berizin yang masuk ke lapangan.",
          },
        ],
        panduNote:
          "Jika pemeriksaan awal menyalakan Lampu Merah, tahan penyebaran templat dan perbaiki dulu bersama Walidata Pendukung.",
      },
      coachReference: {
        epssIndicators: ["1.3.1", "1.4.1", "2.2.1", "3.1.3"],
        coachNote:
          "Fokus pada karantina erratum M-14 (Modul 2 Kualitas Data Jan 2024 hal. 51 L505-507): teks Lampu Merah sempat salah cetak menyalin Lampu Hijau. Tegaskan aturan terkoreksi: Lampu Merah wajib TAHAN dan eskalasi ke Sign-off Person (Walidata Pendukung).",
      },
      masalahNyata: {
        headline: "Templat Cacat Nyaris Disebar ke 20 Sekolah",
        narrative:
          "Sesaat sebelum dikirim ke 20 sekolah, staf menemukan kolom NPSN belum ada dan judul Excel masih digabung dua baris. Saat mengecek buku pedoman cetak lama, ia sempat bingung karena ada baris salah cetak yang justru menyuruh lanjut walau statusnya Lampu Merah.",
      },
      contohTerpandu: {
        title: "Ciri Templat Siap Edar & Tindakan Tepat Saat Lampu Merah",
        stateAHint:
          "Lihat perbedaan kolom templat pada kartu di atas, lalu uji batas kesalahan di simulator dengan menaikkan persentase di atas 5%.",
        stateBHint:
          "Perhatikan pengaruh paraf persetujuan Walidata Pendukung terhadap status Lampu Hijau dan Lampu Kuning.",
        stateCHint:
          "Pastikan langkah tahan-dan-eskalasi saat Lampu Merah sudah dipahami seluruh tim pengumpul data.",
        keyPoints: [
          "Templat pengumpulan harus datar: 1 baris judul kolom tunggal, punya kolom kode unit resmi, angka murni, satuan terpisah, dan status laporan unit.",
          "Abaikan salah cetak pedoman lama: pada Lampu Merah, penyebaran templat wajib ditahan dan dieskalasi ke Sign-off Person (Walidata Pendukung) untuk perbaikan.",
          "Lampu Hijau tercapai hanya bila kolom wajib lengkap 0% kosong, kode baku 100% valid, dan persetujuan Sign-off Person sudah tercatat.",
        ],
      },
      terapanLab: {
        title: "Uji Batas Pemeriksaan Awal Templat",
        instruction:
          "Geser tingkat kekosongan kolom, kode tidak baku, dan status persetujuan Sign-off Person untuk menguji Lampu Hijau, Kuning, dan Merah.",
        embed: {
          kind: "gate1-simulator",
          initialMissingRatePercent: 8,
          initialInvalidCodePercent: 2,
          initialHasSignOffApproval: false,
        },
      },
      aksiJa: {
        jobAidCode: "JA-05",
        title: "Lakukan Pemeriksaan Awal Sebelum Templat Diedarkan",
        checklistSteps: [
          "Pastikan templat hanya memiliki satu baris judul kolom dan sudah memuat kolom kode unit resmi.",
          "Catat persetujuan Sign-off Person (Walidata Pendukung) sebelum berkas dikirim ke unit pelapor.",
        ],
        archiveNameTemplate: "[NamaOPD]_01_Gate1_SignOff",
      },
    },
    {
      unitId: "MOD-01-U4",
      unitNumber: 4,
      title: "Contoh Nyata Dinas Pendidikan: Dari Rekap Grup ke Data Rapi",
      estMinutes: 10,
      sdiSubtask: "Tahap Perencanaan: Contoh Lengkap Kasus Dinas Pendidikan",
      activeRail: "both",
      epssCodes: ["1.1.1", "1.2.1", "1.3.1", "1.4.1", "2.2.1", "5.2.1"],
      glossaryTerms: [
        { termId: "GLOSS-08", term: "Walidata Pendukung" },
        { termId: "GLOSS-04", term: "Interoperabilitas Data" },
      ],
      visualCue: {
        kind: "before-after",
        title: "Rekap Putus Sekolah 214 SD: Cara Lama vs Cara Rapi",
        beforeLabel: "Rekap Lama",
        afterLabel: "Sesudah Penataan",
        beforeItems: [
          {
            label: "Definisi Siswa",
            value: "Anak pindah ke Madrasah (MI) ikut tercatat putus sekolah",
            issueNote: "Angka putus sekolah membengkak tidak sesuai kondisi nyata.",
          },
          {
            label: "Kecamatan Terlambat",
            value: "2 kecamatan gangguan sinyal langsung diisi angka 0",
            issueNote: "Terbaca seolah nol anak putus sekolah padahal laporan belum masuk.",
          },
          {
            label: "Privasi Lampiran",
            value: "Nama siswa dan dusun dengan 1 kasus ikut dibuka ke publik",
            issueNote: "Melanggar perlindungan data pribadi warga.",
          },
        ],
        afterItems: [
          {
            label: "Definisi Siswa",
            value: "Mutasi resmi ke MI dikecualikan dan direkonsiliasi bersama Kemenag",
            benefitNote: "Definisi sama di semua 12 korwil kecamatan.",
          },
          {
            label: "Kecamatan Terlambat",
            value: "Ditandai status BELUM_LAPOR dengan nilai NA hingga berkas masuk",
            benefitNote: "Tidak menyamarkan laporan tertunda sebagai nol.",
          },
          {
            label: "Privasi Lampiran",
            value: "Identitas dihapus dan sel kecil digabung ke tingkat Kecamatan",
            benefitNote: "Aman dirilis di Portal Satu Data.",
          },
        ],
        panduNote:
          "Satu kasus utuh dari hulu ke hilir membuktikan perencanaan rapi mencegah kesalahan di akhir tahun.",
      },
      coachReference: {
        epssIndicators: ["1.1.1", "1.2.1", "1.3.1", "1.4.1", "2.2.1", "5.2.1"],
        coachNote:
          "Worked Example State A (IP-02) Disdik: gunakan 4 pin untuk menunjukkan kausalitas Tahap 1 s.d. Tahap 4 (SDS, Gate 1 + M-14, GSBPM 4.4 anti false-zero, disclosure control 6.4, dan reviu tahunan Level 4 Domain 2).",
      },
      masalahNyata: {
        headline: "Rekap 214 SD Sebelum Penataan Satu Data",
        narrative:
          "Sebelumnya rekap putus sekolah di Dinas Pendidikan dikirim lewat grup pesan sebagai Excel warna-warni dengan sel digabung. Tidak ada kesepakatan soal siswa yang pindah ke madrasah, dan dua kecamatan terpencil yang terlambat selalu dibiarkan bernilai nol.",
      },
      contohTerpandu: {
        title: "Bedah Perubahan Tahap Demi Tahap pada Kasus Disdik",
        stateAHint:
          "Buka keempat pin pada meja kerja di langkah berikut secara berurutan agar hubungan antar tahap terlihat jelas.",
        stateBHint:
          "Perhatikan pin pertama dan kedua sebagai bekal utama sebelum masuk ke tahap pengumpulan data.",
        stateCHint:
          "Gunakan contoh Disdik ini sebagai pembanding cepat saat meninjau berkas rutin OPD Anda.",
        keyPoints: [
          "Pada tahap awal, Disdik mengunci definisi siswa putus sekolah agar tidak tercampur siswa pindah resmi ke madrasah dan mendaftar ROMANTIK.",
          "Pada tahap pengumpulan dan rilis, sel digabung dihapus, kode NPSN dipakai, unit terlambat diberi status tertunda, dan identitas anak dilindungi.",
        ],
      },
      terapanLab: {
        title: "Meja Kerja Kasus Dinas Pendidikan",
        instruction:
          "Klik Pin 1 hingga Pin 4 pada panel sebelah kanan untuk membandingkan kondisi awal, perbaikan rapi, dan alasannya.",
        embed: {
          kind: "case-workbench",
          caseId: "CASE-01",
        },
      },
      aksiJa: {
        jobAidCode: "JA-03",
        title: "Cocokkan Berkas Unit Anda dengan Contoh Disdik",
        checklistSteps: [
          "Bandingkan draf Standar Data dan metadata variabel unit Anda dengan pola perbaikan di Pin 1.",
          "Simpan paket arsip perencanaan Tahap 1 untuk dibawa saat pendampingan bersama pembina data.",
        ],
        archiveNameTemplate: "[NamaOPD]_01_Arsip_Tahap1_Lengkap",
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
      estMinutes: 9,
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
            value: "Foto PDF miring dikirim via WhatsApp tanpa tenggat jelas",
            issueNote: "Staf dinas harus mengetik ulang puluhan angka dan rawan salah ketik.",
          },
          {
            label: "Isi Sel Angka",
            value: "Tertulis '142 anak' atau '98%' dengan judul merge 3 baris",
            issueNote: "Rumus penjumlahan gagal berjalan dan tabel sulit diimpor.",
          },
          {
            label: "Klaim Judul",
            value: "Menyebut 'Seluruh UMKM Kabupaten' dari daftar pemohon izin saja",
            issueNote: "Usaha mikro tanpa izin tidak tercatat sehingga judul menyesatkan.",
          },
        ],
        afterItems: [
          {
            label: "Kesepakatan Kirim",
            value: "File XLSX atau CSV dikirim lewat jalur resmi sebelum tanggal batas",
            benefitNote: "Data masuk serentak dalam format yang langsung bisa diolah.",
          },
          {
            label: "5 Aturan Rapi",
            value: "1 baris judul, tanpa merge, angka murni '142', satuan di kolom terpisah",
            benefitNote: "Seluruh tabel 14 Puskesmas bisa digabungkan dalam hitungan detik.",
          },
          {
            label: "Judul Jujur",
            value: "Ditulis 'UMKM Terdaftar Pemohon Izin Usaha'",
            benefitNote: "Pembaca langsung paham batas cakupan data layanan.",
          },
        ],
        panduNote:
          "Sepakati format XLSX atau CSV sejak awal, terapkan lima aturan tabel rapi, dan beri judul sesuai cakupan data layanan.",
      },
      coachReference: {
        epssIndicators: ["1.3.1", "2.3.1", "2.4.3", "3.2.1"],
        coachNote:
          "Gabungkan SLA penyedia data 2.3.1 (cut-off date, format XLSX/CSV, jalur resmi, panduan operator 4.2) dengan 5 hukum tabel rapi 1.3.1 (7,00% IPS) serta antisipasi bias cakupan register administrasi (M-05).",
      },
      masalahNyata: {
        headline: "Rekap WhatsApp 14 Puskesmas di Dinas Kesehatan",
        narrative:
          "Ibu Rina meminta data imunisasi dasar dari 14 Puskesmas lewat grup pesan. Tiga hari kemudian yang masuk adalah foto PDF miring, sel berisi tulisan '142 anak', dan judul tabel digabung tiga baris sehingga staf harus mengetik ulang satu per satu.",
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
          "Tetapkan kesepakatan kirim: tanggal batas setor, templat XLSX atau CSV baku, saluran resmi, serta panduan ringkas satu halaman bagi petugas pengisi.",
          "Terapkan lima aturan tabel rapi: satu baris judul kolom, tanpa sel digabung, satu angka murni per sel terpisah dari satuan, tanpa subtotal di tengah tabel, serta kode unit dan tanggal baku.",
          "Pastikan judul tabel dari buku izin atau register layanan menyebut cakupan pemohon layanan saja, bukan seluruh populasi kabupaten.",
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
                  "Mengatur tanggal batas, format XLSX/CSV, dan saluran resmi termasuk Jadwal & Saluran Kirim.",
              },
              {
                id: "u2-card-tidy",
                text: "Memisahkan angka '142' dari teks 'anak' dan menghapus baris subtotal di tengah tabel",
                correctBucketId: "tabel-rapi",
                wrongHint:
                  "Membersihkan sel campuran teks-angka serta baris subtotal termasuk Struktur Tabel Rapi.",
              },
              {
                id: "u2-card-bias",
                text: "Mengubah judul daftar pemohon NIB menjadi 'UMKM Pemohon Izin Usaha', bukan seluruh UMKM daerah",
                correctBucketId: "batas-cakupan",
                wrongHint:
                  "Menyesuaikan judul agar tidak mengklaim populasi di luar catatan layanan termasuk Batas Cakupan Data.",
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
          "Siapkan panduan satu halaman berisi batas tanggal kirim dan saluran resmi bagi unit pelapor.",
        ],
        archiveNameTemplate: "[NamaOPD]_02_Templat_Rapi_SLA",
      },
    },
    {
      unitId: "MOD-02-U2",
      unitNumber: 2,
      title: "Pisahkan Unit Belum Melapor (NA) dari Angka Nol Nyata",
      estMinutes: 9,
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
        prompt: "Nyalakan aturan pemeriksaan kelengkapan pada rekap 10 Puskesmas (8 sudah lapor total 220 kasus, 2 belum kirim karena gangguan jaringan).",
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
              "Dua sel kosong terbaca sebagai angka 0 sehingga rata-rata turun palsu 18% dan dikira kasus benar-benar nihil.",
          },
          {
            activeRuleIds: ["status-belum-lapor"],
            headline: "Data Hilang Terpisah, Tapi Unit Belum Dikejar",
            metricLabel: "Kelengkapan unit",
            metricValue: "80% (Butuh Penagihan)",
            status: "perlu-perbaikan",
            consequence:
              "Nilai NA menjaga rata-rata 8 unit tidak terdistorsi, namun karena belum 90%, total kabupaten wajib ditahan sementara.",
          },
          {
            activeRuleIds: ["kejar-ambang"],
            headline: "Penagihan Berjalan, Angka 0 Masih Menipu",
            metricLabel: "Risiko tafsir",
            metricValue: "Masih bercampur nol palsu",
            status: "perlu-perbaikan",
            consequence:
              "Meski unit dihubungi, sel 0 di lembar rekap tetap merusak hitungan bila belum diganti NA dengan status BELUM_LAPOR.",
          },
          {
            activeRuleIds: ["status-belum-lapor", "kejar-ambang"],
            headline: "Audit Kelengkapan Bersih & Terkendali",
            metricLabel: "Status rilis",
            metricValue: "Terkendali (NA terpisah)",
            status: "rapi",
            consequence:
              "Nol nyata tetap tercatat sebagai LENGKAP, unit tertunda berstatus BELUM_LAPOR dengan nilai NA, dan progres susulan terekam.",
          },
        ],
        fallbackConsequence:
          "Aktifkan status BELUM_LAPOR dan penagihan unit untuk memisahkan data tertunda dari nol nyata.",
      },
      coachReference: {
        epssIndicators: ["2.2.1", "2.3.1", "3.2.1"],
        coachNote:
          "Audit kelengkapan unit GSBPM 4.4 (status_laporan_unit: LENGKAP, BELUM_LAPOR dengan NA, TIDAK_BERLAKU) dan ambang Gate 2 (Hijau 100%, Kuning 90% s.d. <100%, Merah <90% atau unit besar absen) untuk cegah error non-respons (M-06) dan dukung bukti 3.2.1 (4,94% IPS).",
      },
      masalahNyata: {
        headline: "Angka Turun Palsu 18% Karena Dua Puskesmas Belum Lapor",
        narrative:
          "Saat dua Puskesmas sibuk audit internal dan terlambat mengirim laporan bulanan, sel kosongnya langsung dihitung sebagai angka 0 di Excel. Grafik kabupaten mendadak terlihat turun 18% padahal datanya hanya belum masuk.",
      },
      contohTerpandu: {
        title: "Tiga Status Laporan Unit & Batas Kelengkapan Sebelum Rilis",
        stateAHint:
          "Coba nyalakan sakelar di atas untuk melihat bagaimana sel kosong yang diubah menjadi 0 menipu angka rata-rata.",
        stateBHint:
          "Pastikan tabel selalu punya kolom status agar angka 0 terverifikasi tidak tertukar dengan unit yang terlambat.",
        stateCHint:
          "Jika kelengkapan di bawah 90% atau unit besar belum setor, tahan rilis angka resmi hingga susulan masuk.",
        keyPoints: [
          "Gunakan tiga kode status laporan unit: LENGKAP (angka 0 berarti benar-benar nol kejadian), BELUM_LAPOR (nilai wajib NA, dilarang diisi 0), dan TIDAK_BERLAKU.",
          "Bila laporan masuk baru mencapai 90% sampai di bawah 100%, tandai sebagai status perlu susulan dan kejar unit tertunda; di bawah 90%, tahan rilis resmi.",
        ],
      },
      terapanLab: {
        title: "Cegah Jebakan Nol Palsu Saat Rekap Bulanan",
        instruction:
          "Dari 10 kecamatan pada rekap bulanan kasus DBD, Kecamatan IX belum melapor karena gangguan internet sehingga total sementara 9 kecamatan adalah 270 kasus. Pilih langkah terbaik:",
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
          "Tambahkan kolom status laporan unit pada tabel masuk sebelum data dijumlahkan.",
          "Catat daftar unit yang berstatus belum melapor beserta bukti penagihan dan pengarahan petugas.",
        ],
        archiveNameTemplate: "[NamaOPD]_02_Audit_Kelengkapan_Gate2",
      },
    },
    {
      unitId: "MOD-02-U3",
      unitNumber: 3,
      title: "Lengkapi Perbaikan Draf Semester I Dinas Kesehatan",
      estMinutes: 10,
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
            label: "Privasi & Rilis",
            value: "Ada nomor rujukan pasien, sel 1 balita per dusun, dan diunggah ke web dinas pribadi",
            issueNote: "Identitas warga berisiko dikenali dan rilis melewati portal resmi.",
          },
          {
            label: "Koreksi Rumus",
            value: "Angka keliru ditimpa diam-diam tanpa catatan revisi",
            issueNote: "Pengguna data bingung mengapa angka berubah tiba-tiba.",
          },
        ],
        afterItems: [
          {
            label: "Kode & Status",
            value: "Kode resmi Fasyankes & Kemendagri, unit telat berstatus BELUM_LAPOR (NA)",
            benefitNote: "Konsisten lintas instansi dan bebas angka nol palsu.",
          },
          {
            label: "Privasi & Rilis",
            value: "Kolom identitas dihapus, sel kecil digabung ke Kecamatan, rilis via Portal Satu Data",
            benefitNote: "Data warga terlindungi dan terbit di gerbang resmi daerah.",
          },
          {
            label: "Koreksi Rumus",
            value: "Perbaikan dicatat lengkap di log revisi resmi",
            benefitNote: "Jejak perbaikan transparan bagi Walidata dan publik.",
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
          "Judul kolom berkas Dinas Kesehatan sudah rapi satu baris, namun masih tersisa lima masalah: klaim cakupan keliru, Puskesmas belum lapor diisi 0, kode buatan PKM-01, identitas pasien plus kasus langka 1 anak terbuka, dan perbaikan rumus dilakukan diam-diam.",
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
          "Tiga puluh persen struktur dasar berkas sudah benar, sehingga fokus Anda diarahkan langsung pada lima celah yang paling sering membuat data ditolak.",
          "Periksa sekaligus kesesuaian kode unit resmi, status unit belum melapor, perlindungan identitas warga, dan keterbukaan catatan revisi.",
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
          "Pastikan berkas unit Anda tidak lagi memakai kode buatan sendiri atau angka nol untuk unit yang belum melapor.",
          "Catat setiap perubahan perbaikan berkas dalam arsip kerja bersama Walidata Pendukung.",
        ],
        archiveNameTemplate: "[NamaOPD]_02_Pelengkapan_Akuisisi",
      },
    },
    {
      unitId: "MOD-02-U4",
      unitNumber: 4,
      title: "Praktik Bersihkan Spreadsheet & Ekspor CSV Siap Portal",
      estMinutes: 10,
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
              "Kolom tidak bisa dibaca mesin karena sel digabung dan angka bercampur teks, ditambah risiko bocornya identitas pasien.",
          },
          {
            activeRuleIds: ["rapikan-tabel"],
            headline: "Bentuk Tabel Rapi, Tapi Isi Masih Berisiko",
            metricLabel: "Kesiapan CSV",
            metricValue: "Masih ada celah kode & privasi",
            status: "perlu-perbaikan",
            consequence:
              "Kolom sudah terbaca rapi, namun kode PKM-01, nol palsu, dan identitas individu masih menghalangi rilis resmi.",
          },
          {
            activeRuleIds: ["jaga-kode-privasi"],
            headline: "Kode & Privasi Aman, Tapi Struktur Masih Rusak",
            metricLabel: "Kesiapan CSV",
            metricValue: "Masih gagal impor kolom",
            status: "perlu-perbaikan",
            consequence:
              "Isi sudah aman, tetapi judul digabung dan baris subtotal di tengah data tetap membuat proses impor portal gagal.",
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
          "Aktifkan perbaikan struktur tabel dan perlindungan kode serta privasi agar CSV siap diunggah.",
      },
      coachReference: {
        epssIndicators: ["1.3.1", "1.4.1", "2.2.1", "2.5.1", "3.2.1"],
        coachNote:
          "Defect-Spotter Lab (IP-03) mencakup 6 arketipe cacat inti: judul merge/subtotal (1.3.1), satuan campur teks (1.3.1), nol palsu GSBPM 4.4 (2.2.1), kode internal (1.4.1), NIK/sel kecil n=1 (6.4 / 4.1.4), dan drift penyebut MS-Var (6.1.1 / 3.4.1).",
      },
      masalahNyata: {
        headline: "Mengubah Excel Berantakan Menjadi CSV Siap Portal Satu Data",
        narrative:
          "Dalam satu file kiriman lapangan dari Dinkes dan Distan, sering berkumpul beberapa masalah sekaligus: judul digabung, angka bercampur teks satuan, unit belum lapor ditulis 0, kode buatan sendiri, hingga rumus metadata yang tidak cocok.",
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
          "Klik sel, judul gabungan, atau bidang metadata yang bermasalah pada kedua tab lalu pilih jenis pelanggaran yang paling tepat hingga enam temuan selesai.",
        embed: {
          kind: "defect-spotter",
        },
      },
      aksiJa: {
        jobAidCode: "JA-04",
        title: "Gunakan Struktur CSV Bersih sebagai Templat Baku Unit",
        checklistSteps: [
          "Unduh atau salin susunan kolom dari Pratinjau CSV Bersih untuk dipakai bidang atau UPTD pengirim.",
          "Periksa setiap berkas masuk terhadap enam pola cacat di atas sebelum dikirim ke tahap pengolahan.",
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
