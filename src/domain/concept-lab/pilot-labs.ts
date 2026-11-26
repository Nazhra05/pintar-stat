import type { ConceptLabDefinition } from "@/domain/concept-lab/types";

export const METADATA_PILOT_LAB: ConceptLabDefinition = {
  concept: {
    id: "concept-metadata-statistik",
    slug: "metadata-statistik",
    domainId: "sdi",
    title: "Metadata Statistik Sektoral",
    summary:
      "Mengungkap satuan, cakupan wilayah, dan definisi operasional agar tabel data OPD tidak menimbulkan salah tafsir lintas bidang maupun saat rapat pimpinan.",
    estimatedMinutes: 4,
  },
  learningObjective: {
    actionVerb: "Mengidentifikasi dan melengkapi",
    statement:
      "unsur Metadata Statistik Sektoral (MS-Keg, MS-Var, MS-Ind) pada data yang diproduksi OPD agar bermakna konsisten sepanjang waktu.",
    opdContext:
      "Pengelola data OPD Solok Selatan menyiapkan rekap layanan untuk Bappeda, Walidata Diskominfo, dan evaluasi PSS.",
  },
  primaryArchetype: "reveal",
  steps: [
    {
      id: "meta-step-1-trigger",
      stage: "trigger",
      kind: "reveal",
      archetype: "reveal",
      headline: "Angka di Meja Rapat yang Membingungkan",
      prompt:
        "Rekan bidang mengirim rekap capaian layanan kesehatan seperti di bawah ini. Buka minimal 2 lapisan keterangan di bawah untuk melihat mengapa angka mentah saja membuat pimpinan OPD ragu mengambil keputusan.",
      baseArtifact: {
        title: "Rekap Layanan Kesehatan Kecamatan Sangir",
        rawPreview: [
          { label: "Total Kunjungan Tercatat", value: "1.420" },
          { label: "Cakupan Kecamatan", value: "Sangir" },
          { label: "Status Catatan", value: "Belum ada keterangan tambahan" },
        ],
      },
      layers: [
        {
          id: "meta-layer-satuan",
          label: "Buka Lapisan 1: Satuan & Unit Observasi",
          revealedValue: "1.420 kunjungan pasien rawat jalan (bukan jumlah penduduk unik)",
          impactExplanation:
            "Tanpa satuan dan unit observasi, angka 1.420 sering disangka jumlah orang, padahal satu pasien bisa berkunjung lebih dari sekali.",
          isKeyInsight: true,
        },
        {
          id: "meta-layer-periode",
          label: "Buka Lapisan 2: Periode Rujukan",
          revealedValue: "Akumulasi Triwulan I (1 Januari sampai 31 Maret 2026)",
          impactExplanation:
            "Mengetahui periode rujukan mencegah kesalahan membandingkan angka tiga bulan ini dengan angka setahun penuh tahun lalu.",
        },
        {
          id: "meta-layer-sumber",
          label: "Buka Lapisan 3: Sumber & Penanggung Jawab",
          revealedValue: "Kompilasi register harian Puskesmas oleh OPD pengampu kesehatan",
          impactExplanation:
            "Sumber yang jelas membantu Walidata dan Bappeda memastikan angka berasal dari kompilasi administrasi resmi, bukan estimasi survei.",
        },
      ],
      requiredRevealCount: 2,
      synthesisNote:
        "Angka yang sama menjadi langsung dapat dibaca begitu satuan, periode, dan sumbernya dibuka.",
    },
    {
      id: "meta-step-2-explore",
      stage: "explore",
      kind: "compare_manipulate",
      archetype: "manipulate",
      headline: "Satu Objek, Makna Berubah Saat Batasannya Bergeser",
      prompt:
        "Aktifkan parameter definisi atau periode di bawah, lalu amati bagaimana dua bidang di OPD yang sama bisa melaporkan angka berbeda padahal datanya berasal dari sumber yang sama.",
      cases: [
        {
          id: "meta-case-bidang-a",
          title: "Versi Bidang A (Sebelum Parameter Disamakan)",
          caption: "Menghitung seluruh pendaftar layanan sepanjang tahun berjalan.",
          rows: [
            { label: "Jumlah Tercatat", value: "480 berkas", highlight: true },
            { label: "Batas Pengukuran", value: "Semua permohonan masuk" },
            { label: "Periode Potong", value: "Januari s.d. November" },
          ],
        },
        {
          id: "meta-case-bidang-b",
          title: "Versi Bidang B (Setelah Batas Operasional Jelas)",
          caption: "Hanya menghitung permohonan yang terverifikasi lengkap per triwulan.",
          rows: [
            { label: "Jumlah Tercatat", value: "315 pemohon terverifikasi", highlight: true },
            { label: "Batas Pengukuran", value: "Status lolos verifikasi teknis" },
            { label: "Periode Potong", value: "Triwulan III (cut-off 30 September)" },
          ],
        },
      ],
      parameters: [
        {
          id: "meta-param-definisi",
          label: "Samakan Definisi Operasional",
          offLabel: "Definisi bebas per bidang",
          onLabel: "Hanya hitung berkas lolos verifikasi",
          effectLabel: "Selisih 165 angka langsung terjawab",
          effectExplanation:
            "Begitu definisi operasional dituliskan, perbedaan antara 480 dan 315 bukan kesalahan hitung, melainkan perbedaan kriteria yang sebelumnya tidak tercatat.",
        },
        {
          id: "meta-param-cakupan",
          label: "Kunci Periode & Cakupan Wilayah",
          offLabel: "Tanggal potong tidak seragam",
          onLabel: "Cut-off 30 September di 7 kecamatan",
          effectLabel: "Tabel siap dibandingkan antarwaktu",
          effectExplanation:
            "Mengunci tanggal potong dan cakupan kecamatan menjaga keterbandingan data saat digabungkan untuk laporan kinerja daerah.",
        },
      ],
      question:
        "Mengapa angka yang dilaporkan Bidang A (480) dan Bidang B (315) bisa terpaut jauh meski memakai register yang sama?",
      options: [
        {
          id: "meta-exp-opt-a",
          label: "Karena salah satu bidang pasti memanipulasi angka agar terlihat lebih tinggi",
          isCorrect: false,
          conceptualFeedback:
            "Selisih angka di OPD paling sering terjadi karena perbedaan kriteria inklusi dan tanggal potong yang tidak ditulis, bukan manipulasi.",
          consequenceSummary: "Menuduh salah hitung tanpa memeriksa definisi justru memperlambat rekonsiliasi.",
        },
        {
          id: "meta-exp-opt-b",
          label: "Karena definisi kriteria yang dihitung dan periode potong datanya berbeda tanpa keterangan tertulis",
          isCorrect: true,
          conceptualFeedback:
            "Tepat! Ketika kriteria operasional dan tanggal potong tidak dicantumkan, dua laporan sah terlihat bertentangan.",
          consequenceSummary:
            "Mencatat definisi dan periode sejak awal menghindarkan OPD dari revisi mendadak saat rapat.",
        },
        {
          id: "meta-exp-opt-c",
          label: "Karena format file spreadsheet berbeda versi aplikasi",
          isCorrect: false,
          conceptualFeedback:
            "Perbedaan versi aplikasi tidak mengubah substansi nilai; akar masalahnya ada pada definisi dan periode rujukan.",
          consequenceSummary: "Mengganti format berkas saja tidak menyamakan makna indikator.",
        },
      ],
    },
    {
      id: "meta-step-3-observe",
      stage: "observe",
      kind: "compare_manipulate",
      archetype: "compare",
      headline: "Enam Bulan Kemudian di Rapat Pimpinan OPD",
      prompt:
        "Bandingkan kondisi dua berkas OPD berikut saat pegawai penyusun awalnya dimutasi dan data harus dipaparkan kembali 6 bulan kemudian.",
      cases: [
        {
          id: "meta-case-tanpa-ms",
          title: "Berkas A: Hanya Angka Rekap di Spreadsheet",
          caption: "Tidak disertai catatan kegiatan, variabel, maupun rumus indikator.",
          rows: [
            { label: "Judul File", value: "Rekap_Final_Fix2.xlsx" },
            { label: "Keterangan Rumus", value: "Tidak ada (hanya nilai jadi)", highlight: true },
            { label: "Dampak Rapat", value: "Rapat ditunda karena staf baru tidak tahu cara hitung ulang", highlight: true },
          ],
        },
        {
          id: "meta-case-lengkap-ms",
          title: "Berkas B: Dilengkapi Lembar Ringkas Metadata",
          caption: "Menyertakan keterangan kegiatan, variabel pembentuk, dan rumus indikator.",
          rows: [
            { label: "Judul File", value: "Rekap_Layanan_2026_Dengan_Metadata.xlsx" },
            { label: "Keterangan Rumus", value: "Pembilang, penyebut, satuan, dan sumber tertulis jelas", highlight: true },
            { label: "Dampak Rapat", value: "Staf pengganti langsung percaya diri menjawab pertanyaan pimpinan", highlight: true },
          ],
        },
      ],
      question:
        "Apa dampak nyata bagi OPD ketika berkas data dilengkapi catatan metadata sejak hari pertama penyusunan?",
      options: [
        {
          id: "meta-obs-opt-a",
          label: "Pengetahuan cara menghitung dan menafsirkan angka tetap terjaga meski pengelola data berganti",
          isCorrect: true,
          conceptualFeedback:
            "Benar! Metadata menjaga memori kelembagaan OPD sehingga mutasi pegawai tidak menghapus pemahaman atas data tahun sebelumnya.",
          consequenceSummary:
            "OPD hemat waktu klarifikasi saat rapat maupun saat verifikasi Walidata.",
        },
        {
          id: "meta-obs-opt-b",
          label: "OPD tidak lagi perlu melakukan pemeriksaan kualitas data mentah",
          isCorrect: false,
          conceptualFeedback:
            "Metadata menjelaskan konteks dan cara pengukuran, tetapi pemeriksaan kewajaran angka mentah tetap wajib dilakukan.",
          consequenceSummary: "Metadata dan validasi angka saling melengkapi, bukan saling menggantikan.",
        },
      ],
    },
    {
      id: "meta-step-4-understand",
      stage: "understand",
      kind: "formal_concept",
      archetype: "formal",
      headline: "Mengenal Tiga Jenis Metadata Statistik Sektoral",
      term: "Metadata Statistik Sektoral (MS-Keg, MS-Var, MS-Ind)",
      plainDefinition:
        "Sesuai Peraturan BPS Nomor 5 Tahun 2020 dan prinsip Satu Data Indonesia, metadata adalah informasi terstruktur yang menjelaskan identitas kegiatan, rincian variabel, dan cara penghitungan indikator agar data OPD akurat, konsisten, dan mudah dipahami siapa pun.",
      keyTakeaways: [
        "MS-Keg (Metadata Kegiatan): menjelaskan siapa penyelenggara, tujuan, cara pengumpulan (survei atau kompromin), dan jadwal kegiatan statistik.",
        "MS-Var (Metadata Variabel): menjelaskan konsep, definisi, klasifikasi, dan satuan dari setiap kolom data mentah yang dikumpulkan.",
        "MS-Ind (Metadata Indikator): menjelaskan definisi indikator, rumus pembilang-penyebut, interpretasi, dan periode rujukan angka ringkasan.",
      ],
      opdDocumentationAnchor:
        "Simpan ringkasan MS-Keg, MS-Var, dan MS-Ind satu halaman di folder kerja OPD untuk mempermudah pemeriksaan Walidata, review triwulanan PSS, serta pemenuhan standar kompetensi di Warkop.",
    },
    {
      id: "meta-step-5-transfer",
      stage: "transfer",
      kind: "diagnose",
      archetype: "diagnose",
      headline: "Uji Kasus Baru: Periksa Grafik Kondisi Jalan OPD",
      prompt:
        "Sekarang Anda berpindah ke konteks infrastruktur daerah. Periksa kartu ringkasan grafik 'Kondisi Jalan Kabupaten' di bawah dan tandai 2 elemen metadata kritis yang hilang atau bermasalah.",
      artifactTitle: "Kartu Publikasi: Grafik Persentase Jalan Kondisi Baik",
      artifactSubtitle: "Draf bahan paparan Musrenbang Kecamatan Kabupaten Solok Selatan",
      items: [
        {
          id: "meta-diag-judul",
          field: "Nama Indikator",
          value: "Persentase Panjang Jalan Kabupaten dalam Kondisi Baik",
          isDefect: false,
          conceptualFeedback:
            "Nama indikator ini sudah jelas menyebutkan objek (jalan kabupaten) dan kondisi yang diukur.",
        },
        {
          id: "meta-diag-rumus",
          field: "Rumus Pembilang & Penyebut (MS-Ind)",
          value: "Kosong (tidak menjelaskan apakah penyebut hanya jalan kewenangan kabupaten atau termasuk jalan provinsi)",
          isDefect: true,
          conceptualFeedback:
            "Tepat! Tanpa rumus pembilang-penyebut dan batas kewenangan ruas jalan, pembaca tidak tahu persentase 74% dihitung dari total jalan mana.",
        },
        {
          id: "meta-diag-periode",
          field: "Periode Rujukan & Tanggal Kondisi",
          value: "Tidak tercantum tahun pengukuran maupun status semester",
          isDefect: true,
          conceptualFeedback:
            "Benar! Tanpa periode rujukan pada grafik, pembaca tidak bisa membedakan apakah itu kondisi akhir 2025 atau triwulan berjalan 2026.",
        },
        {
          id: "meta-diag-penyelenggara",
          field: "Produsen Data (MS-Keg)",
          value: "OPD Pengampu Pekerjaan Umum dan Penataan Ruang Kab. Solok Selatan",
          isDefect: false,
          conceptualFeedback:
            "Identitas Produsen Data sudah tercatat jelas sehingga kontak klarifikasi langsung diketahui.",
        },
      ],
      requiredDefectCount: 2,
      resolutionSummary:
        "Dengan melengkapi pembilang-penyebut MS-Ind dan periode rujukan pada grafik infrastruktur, pembaca lintas OPD langsung menafsirkan persentase kondisi jalan secara akurat.",
    },
  ],
};

export const DOKUMENTASI_PILOT_LAB: ConceptLabDefinition = {
  concept: {
    id: "concept-dokumentasi-proses-data",
    slug: "dokumentasi-proses-data",
    domainId: "proses-bisnis",
    title: "Dokumentasi Proses Bisnis GSBPM",
    summary:
      "Mencatat jejak kerja pengumpulan hingga diseminasi data OPD secara ringkas agar review PSS berjalan mulus dan pegawai pengganti tidak kehilangan alur kerja.",
    estimatedMinutes: 4,
  },
  learningObjective: {
    actionVerb: "Menyusun dan memeriksa",
    statement:
      "dokumentasi ringkas tahapan penyelenggaraan data OPD yang selaras dengan fase inti GSBPM tanpa membebani rutinitas kerja harian.",
    opdContext:
      "Pengelola data OPD Solok Selatan menghadapi mutasi pegawai sekaligus persiapan bukti dukung review triwulanan dan tahunan PSS bersama BPS.",
  },
  primaryArchetype: "diagnose",
  steps: [
    {
      id: "dok-step-1-trigger",
      stage: "trigger",
      kind: "compare_manipulate",
      archetype: "compare",
      headline: "Saat Petugas Data Harus Mutasi Mendadak",
      prompt:
        "Bandingkan dua OPD berikut ketika pegawai yang biasa mengolah data bulanan dimutasi ke unit kerja lain dan penggantinya harus menyiapkan laporan triwulanan.",
      cases: [
        {
          id: "dok-case-opd-a",
          title: "OPD A: Proses Kerja Hanya Ada di Kepala & Chat WA",
          caption: "Semua file tersimpan acak di laptop pribadi tanpa catatan urutan langkah.",
          rows: [
            { label: "Sumber Data Awal", value: "Harus menghubungi pegawai lama lewat pesan pribadi", highlight: true },
            { label: "Aturan Pembersihan Data", value: "Tidak tercatat; rumus Excel berbeda di tiap bulan", highlight: true },
            { label: "Waktu Serah Terima", value: "Menghabiskan 2 minggu hanya untuk menebak alur lama" },
          ],
        },
        {
          id: "dok-case-opd-b",
          title: "OPD B: Memiliki Catatan Proses Ringkas 1 Lembar",
          caption: "Menulis urutan sumber, cek kewajaran, hingga tanggal rilis di folder bersama.",
          rows: [
            { label: "Sumber Data Awal", value: "Daftar kontak dan format formulir tercatat di log", highlight: true },
            { label: "Aturan Pembersihan Data", value: "Daftar periksa validasi konsisten antarbulan", highlight: true },
            { label: "Waktu Serah Terima", value: "Pegawai baru langsung jalan di hari kedua" },
          ],
        },
      ],
      question:
        "Apa perbedaan paling menentukan antara OPD A dan OPD B ketika terjadi pergantian pengelola data?",
      options: [
        {
          id: "dok-trig-opt-a",
          label: "OPD B memiliki banyak pegawai bergelar statistika dibanding OPD A",
          isCorrect: false,
          conceptualFeedback:
            "Di banyak OPD, kendala utama bukan gelar akademik, melainkan apakah langkah kerja harian pernah dituliskan secara ringkas.",
          consequenceSummary: "Tim kecil pun bisa sangat tangguh bila alur kerjanya terdokumentasi rapi.",
        },
        {
          id: "dok-trig-opt-b",
          label: "OPD B menyimpan catatan alur proses dari pengumpulan hingga penyajian sehingga pengetahuan tidak ikut pindah bersama individu",
          isCorrect: true,
          conceptualFeedback:
            "Tepat! Catatan proses menjaga kesinambungan organisasi sehingga pergantian petugas tidak memutus kualitas data.",
          consequenceSummary:
            "OPD terhindar dari kehilangan pengetahuan saat mutasi pegawai.",
        },
      ],
    },
    {
      id: "dok-step-2-explore",
      stage: "explore",
      kind: "reveal",
      archetype: "reveal",
      headline: "Sebenarnya OPD Sudah Mengerjakannya, Hanya Belum Dicatat",
      prompt:
        "Banyak pengelola data mengira dokumentasi proses bisnis adalah pekerjaan tambahan yang rumit. Buka minimal 3 lapisan di bawah untuk melihat bahwa aktivitas harian Anda sebenarnya sudah mencakup tahapan utama proses bisnis statistik.",
      baseArtifact: {
        title: "Rutinitas Pengolahan Data Bulanan OPD",
        rawPreview: [
          { label: "Kebiasaan Harian", value: "Sudah dikerjakan rutin setiap bulan" },
          { label: "Masalah Saat Review PSS", value: "Sulit menunjukkan bukti tertulis saat ditanya pembina" },
        ],
      },
      layers: [
        {
          id: "dok-layer-kebutuhan",
          label: "Buka Lapisan 1: Identifikasi Kebutuhan",
          revealedValue: "Nota permintaan data dari Bappeda atau pimpinan OPD",
          impactExplanation:
            "Menyimpan notulensi rapat atau surat permintaan data sudah menjadi bukti fase Identifikasi Kebutuhan (Perencanaan).",
        },
        {
          id: "dok-layer-pengumpulan",
          label: "Buka Lapisan 2: Pengumpulan Data",
          revealedValue: "Formulir input atau log pengiriman dari unit pelaksana kecamatan",
          impactExplanation:
            "Mencatat kapan formulir disebar dan daftar unit yang sudah menyetor adalah inti dokumentasi fase Pengumpulan.",
          isKeyInsight: true,
        },
        {
          id: "dok-layer-pemeriksaan",
          label: "Buka Lapisan 3: Pemeriksaan & Validasi",
          revealedValue: "Catatan koreksi saat menemukan angka ganda atau kecamatan kosong",
          impactExplanation:
            "Menulis 2 baris alasan koreksi angka saat mengecek tabel sudah memenuhi bukti fase Proses dan Analisis.",
        },
        {
          id: "dok-layer-diseminasi",
          label: "Buka Lapisan 4: Penyebarluasan Data",
          revealedValue: "Tanggal unggah ke portal Satu Data daerah atau rilis laporan resmi",
          impactExplanation:
            "Mencatat tanggal rilis dan versi file final melengkapi dokumentasi fase Diseminasi agar tidak ada versi ganda.",
        },
      ],
      requiredRevealCount: 3,
      synthesisNote:
        "Dokumentasi proses bukan mengarang laporan tebal, melainkan menyimpan jejak kerja yang memang sudah OPD lakukan.",
    },
    {
      id: "dok-step-3-observe",
      stage: "observe",
      kind: "compare_manipulate",
      archetype: "manipulate",
      headline: "Simulasi Saat Review Triwulanan PSS Bersama BPS",
      prompt:
        "Nyalakan tombol bukti dokumentasi di bawah untuk mengamati bagaimana kesiapan review PSS OPD berubah tanpa perlu membongkar ulang file lama.",
      cases: [
        {
          id: "dok-case-tanpa-log",
          title: "Kondisi Awal: Tanpa Log Validasi & Catatan Sumber",
          caption: "Saat petugas PSS menanyakan alur pemeriksaan data kuartal lalu.",
          rows: [
            { label: "Pencarian Bukti", value: "Membuka puluhan chat dan lampiran email satu per satu", highlight: true },
            { label: "Status Verifikasi", value: "Tertunda karena alasan perubahan angka tidak terlacak" },
          ],
        },
        {
          id: "dok-case-dengan-log",
          title: "Kondisi Siap: Log Ringkas 4 Tahap Tersedia",
          caption: "Setiap tahapan memiliki catatan 1-2 kalimat dan tautan berkas final.",
          rows: [
            { label: "Pencarian Bukti", value: "Ditunjukkan langsung dari satu lembar indeks proses", highlight: true },
            { label: "Status Verifikasi", value: "Review berjalan cepat dan skor kematangan naik terukur" },
          ],
        },
      ],
      parameters: [
        {
          id: "dok-param-validasi",
          label: "Sertakan Log Pemeriksaan & Koreksi",
          offLabel: "Koreksi dilakukan tanpa catatan",
          onLabel: "Log perubahan angka tercatat 1 baris per temuan",
          effectLabel: "Jejak audit kualitas langsung terlihat",
          effectExplanation:
            "Pembina statistik dan Walidata langsung melihat bahwa OPD melakukan quality gates sebelum data dirilis.",
        },
        {
          id: "dok-param-sumber",
          label: "Sertakan Jadwal & Penanggung Jawab Rilis",
          offLabel: "Tidak ada daftar versi final",
          onLabel: "Versi final dan tanggal rilis dikunci",
          effectLabel: "Risiko kirim file lama hilang",
          effectExplanation:
            "Mengunci versi final memastikan seluruh bidang memakai angka yang sama saat paparan maupun unggah portal SDI.",
        },
      ],
      question:
        "Mengapa menyimpan log ringkas di setiap tahap jauh lebih efektif dibanding menyusun laporan dokumentasi sekaligus di akhir tahun?",
      options: [
        {
          id: "dok-obs-opt-a",
          label: "Karena catatan yang ditulis saat kejadian berlangsung jauh lebih akurat dan tidak membebani saat review triwulanan",
          isCorrect: true,
          conceptualFeedback:
            "Betul! Mencatat 1-2 baris seiring proses berjalan mencegah lupa detail koreksi dan menghemat tenaga saat review PSS.",
          consequenceSummary:
            "Review triwulanan dan tahunan menjadi ringan karena bukti sudah terkumpul alami.",
        },
        {
          id: "dok-obs-opt-b",
          label: "Karena catatan harian membuat OPD tidak perlu berkoordinasi dengan Walidata",
          isCorrect: false,
          conceptualFeedback:
            "Koordinasi dengan Walidata tetap diperlukan; log proses justru membuat pemeriksaan oleh Walidata jauh lebih cepat.",
          consequenceSummary: "Dokumentasi memperkuat kolaborasi antara Produsen Data dan Walidata.",
        },
      ],
    },
    {
      id: "dok-step-4-understand",
      stage: "understand",
      kind: "formal_concept",
      archetype: "formal",
      headline: "Menamai Kerangka Dokumentasi: GSBPM dan 4 Tahapan SDI",
      term: "Dokumentasi Proses Bisnis Statistik (GSBPM)",
      plainDefinition:
        "Generic Statistical Business Process Model (GSBPM) adalah peta standar tahapan produksi statistik yang selaras dengan 4 tahapan Satu Data Indonesia (Perencanaan, Pengumpulan, Pemeriksaan, Penyebarluasan) agar proses kerja OPD terukur, konsisten, dan tahan terhadap mutasi pegawai.",
      keyTakeaways: [
        "Perencanaan (Specify Needs, Design, Build): catat dasar kebutuhan data, definisi variabel, dan instrumen pengumpulan.",
        "Pengumpulan (Collect): simpan jadwal pengumpulan, sumber kompromin/survei, dan status kelengkapan wilayah.",
        "Pemeriksaan & Penyebarluasan (Process, Analyse, Disseminate, Evaluate): catat aturan validasi, versi final, tanggal rilis, serta bahan evaluasi berikutnya.",
      ],
      opdDocumentationAnchor:
        "Gunakan lembar ringkas 4 tahapan ini sebagai jangkar bukti dukung Domain Proses Bisnis pada evaluasi EPSS serta catatan portofolio pelatihan di Warkop.",
    },
    {
      id: "dok-step-5-transfer",
      stage: "transfer",
      kind: "diagnose",
      archetype: "diagnose",
      headline: "Uji Kasus Baru: Audit Berkas Serah Terima Bidang Pendidikan",
      prompt:
        "Anda diminta membantu memeriksa berkas serah terima data tahunan dari pengelola data bidang pendidikan sebelum pegawai tersebut mutasi. Tandai 2 celah dokumentasi yang akan menyulitkan pegawai pengganti.",
      artifactTitle: "Berita Acara & Folder Serah Terima Data Sekolah Tahunan",
      artifactSubtitle: "Pemeriksaan kesiapan serah terima antar-pengelola data OPD",
      items: [
        {
          id: "dok-diag-kebutuhan",
          field: "Tahap Perencanaan: Daftar Indikator & Peminta Data",
          value: "Tercatat surat permintaan Bappeda untuk 12 indikator sarana sekolah per kecamatan",
          isDefect: false,
          conceptualFeedback:
            "Bagian perencanaan sudah rapi karena tujuan dan daftar indikator rujukan tertulis jelas.",
        },
        {
          id: "dok-diag-validasi",
          field: "Tahap Pemeriksaan: Aturan Cek Anomali & Pembersihan",
          value: "Kosong (hanya tertulis 'data sudah dirapikan secara manual di Excel')",
          isDefect: true,
          conceptualFeedback:
            "Tepat! Keterangan 'dirapikan manual' tanpa menuliskan aturan pengecekan membuat pegawai pengganti tidak tahu bagaimana menangani data ganda atau sel kosong tahun depan.",
        },
        {
          id: "dok-diag-versi",
          field: "Tahap Penyebarluasan: Identifikasi File Final & Tanggal Rilis",
          value: "Terdapat 3 file bernama 'Final_Revisi', 'Final_OK', dan 'Fix_Banget' tanpa log rilis",
          isDefect: true,
          conceptualFeedback:
            "Benar! Tanpa penanda versi final dan tanggal rilis yang dikirim ke Walidata, pegawai pengganti berisiko mengambil angka yang keliru.",
        },
        {
          id: "dok-diag-kontak",
          field: "Tahap Pengumpulan: Daftar Operator Kecamatan",
          value: "Daftar nama operator 7 kecamatan dan tautan formulir input tersedia lengkap",
          isDefect: false,
          conceptualFeedback:
            "Jalur pengumpulan data sudah terdokumentasi dengan baik sehingga mudah dilanjutkan.",
        },
      ],
      requiredDefectCount: 2,
      resolutionSummary:
        "Menuliskan aturan validasi dan mengunci satu versi file final lengkap dengan tanggal rilis memastikan serah terima data OPD berlangsung tanpa kehilangan pengetahuan.",
    },
  ],
};

export const PILOT_CONCEPT_LABS: readonly ConceptLabDefinition[] = [
  METADATA_PILOT_LAB,
  DOKUMENTASI_PILOT_LAB,
];

/** Finds a pilot Concept Lab definition by its concept slug. */
export function getPilotLabBySlug(slug: string): ConceptLabDefinition | undefined {
  return PILOT_CONCEPT_LABS.find((lab) => lab.concept.slug === slug);
}
