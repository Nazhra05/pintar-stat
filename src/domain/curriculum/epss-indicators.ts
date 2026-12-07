import type { EPSSIndicatorRef } from "@/domain/curriculum/types";

const DOMAIN_2_ANNUAL_RULE =
  "Reviu dan evaluasi formal atas prosedur dan pelaksanaan dilaksanakan secara berkala minimal 1 (satu) kali dalam setahun dengan berita acara, notulen, dan daftar hadir.";

export const EPSS_INDICATORS: readonly EPSSIndicatorRef[] = [
  // Domain 1: Prinsip Satu Data Indonesia (28% IPS | 4 Aspects | 4 Indicators)
  {
    indicator_code: "1.1.1",
    domain_id: 1,
    domain_weight: 28,
    aspect_weight: 25,
    official_name_id: "Tingkat Kematangan Penerapan Standar Data Statistik (SDS)",
    scope: "Activity A",
    l3_rule:
      "Penerapan 5 komponen wajib SDS (konsep, definisi, klasifikasi, ukuran, satuan) merujuk SDSN secara seragam lintas Produsen Data dan Walidata dengan penetapan formal.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala atas kepatuhan SDS serta pemetaan keselarasan dengan SDSN terdokumentasi.",
    l5_update_rule:
      "Pemutakhiran daftar dan standar data internal secara berkelanjutan melalui Form KUC-USDS berdasarkan hasil evaluasi.",
    required_eviden: [
      "Daftar Data / Data Prioritas",
      "Tabel pemetaan kesesuaian SDSN",
      "Formulir KUC-USDS",
      "SK/Perkada penetapan Standar Data",
      "Laporan reviu dan pemutakhiran SDS tahunan",
    ],
    regulatory_refs: [
      "Perpres 39/2019",
      "PerBPS 4/2020",
      "PerBPS 10/2023",
      "PerBPS 3/2022",
    ],
  },
  {
    indicator_code: "1.2.1",
    domain_id: 1,
    domain_weight: 28,
    aspect_weight: 25,
    official_name_id: "Tingkat Kematangan Penerapan Metadata Statistik",
    scope: "Activity A",
    l3_rule:
      "Penyusunan 3 jenis metadata baku (Kegiatan 9 atribut, Variabel 12 atribut, Indikator 14 atribut) secara seragam di instansi dan penyampaian ke INDAH serta Portal SDI.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala kelengkapan serta konsistensi metadata antar kegiatan statistik terdokumentasi.",
    l5_update_rule:
      "Pemutakhiran berkelanjutan berkas metadata (MS-Keg, MS-Var, MS-Ind) sebagai memori institusi terhadap mutasi pegawai.",
    required_eviden: [
      "Formulir MS-Keg, MS-Var, MS-Ind terisi lengkap",
      "Tangkapan layar verifikasi INDAH / Portal SDI",
      "Catatan pemeriksaan Walidata",
      "Laporan reviu dan pemutakhiran metadata",
    ],
    regulatory_refs: [
      "Perpres 39/2019",
      "PerBPS 5/2020",
      "PerBPS 3/2022",
    ],
  },
  {
    indicator_code: "1.3.1",
    domain_id: 1,
    domain_weight: 28,
    aspect_weight: 25,
    official_name_id: "Tingkat Kematangan Penerapan Interoperabilitas Data",
    scope: "Activity A",
    l3_rule:
      "Konsistensi sintaks, struktur/skema, dan semantik dalam format terbuka terbaca mesin (CSV/JSON/API) berdasarkan SOP/Perkada interoperabilitas yang mengikat.",
    l4_annual_rule:
      "Audit dan reviu berkala pertukaran data antar sistem elektronik melalui Walidata terdokumentasi.",
    l5_update_rule:
      "Pemutakhiran skema, API, atau layanan webservice Portal SDI berdasarkan temuan audit interoperabilitas.",
    required_eviden: [
      "SOP atau Perkada Interoperabilitas Data",
      "Berkas dataset terbuka terbaca mesin (CSV/JSON/API)",
      "Dokumentasi API/webservice Portal SDI",
      "Laporan audit dan pemutakhiran interoperabilitas",
    ],
    regulatory_refs: [
      "Perpres 39/2019",
      "Permenkominfo 1/2023",
      "PerBPS 3/2022",
    ],
  },
  {
    indicator_code: "1.4.1",
    domain_id: 1,
    domain_weight: 28,
    aspect_weight: 25,
    official_name_id: "Tingkat Kematangan Penerapan Kode Referensi",
    scope: "Activity A",
    l3_rule:
      "Seluruh Produsen Data dalam satu instansi wajib memakai satu kode referensi seragam yang merujuk kesepakatan Forum SDI (NIK, Wilkerstat-Kemendagri di sig.bps.go.id, atau Fasyankes).",
    l4_annual_rule:
      "Reviu berkala konsistensi kode referensi dan deteksi konflik kode antar unit atau lintas instansi.",
    l5_update_rule:
      "Eskalasi konflik kode ke Forum SDI dan pemutakhiran tabel referensi instansi secara berkelanjutan.",
    required_eviden: [
      "SK/Perkada penetapan standar kode referensi internal",
      "Tabel dataset menggunakan kode NIK/Kemendagri-Wilkerstat/Fasyankes",
      "Notulen eskalasi dan pemutakhiran kode ke Forum SDI",
    ],
    regulatory_refs: [
      "Perpres 39/2019",
      "Kepmenkes HK.01.07/MENKES/223/2022",
      "PerBPS 3/2022",
    ],
  },

  // Domain 2: Kualitas Data (24% IPS | 5 Aspects | 10 Indicators)
  {
    indicator_code: "2.1.1",
    domain_id: 2,
    domain_weight: 24,
    aspect_weight: 21,
    official_name_id: "Tingkat Kematangan Relevansi Data terhadap Pengguna",
    scope: "Activity A",
    l3_rule:
      "Keluaran statistik memenuhi daftar kebutuhan data prioritas pengguna utama (RKPD/RPJMD/LPPD/KAK) sesuai prosedur baku instansi.",
    l4_annual_rule: DOMAIN_2_ANNUAL_RULE,
    l5_update_rule:
      "Pemutakhiran ruang lingkup dan indikator keluaran berdasarkan pemantauan kepuasan pengguna secara berkelanjutan.",
    required_eviden: [
      "Tabel pemetaan indikator keluaran ke RKPD/Renstra/Daftar Data",
      "Laporan pemantauan dan evaluasi kepuasan pengguna",
      "Berita acara reviu dan tindak lanjut relevansi tahunan",
    ],
    regulatory_refs: ["PerBPS 3/2022", "Perka BPS 117/2023"],
  },
  {
    indicator_code: "2.1.2",
    domain_id: 2,
    domain_weight: 24,
    aspect_weight: 21,
    official_name_id: "Tingkat Kematangan Proses Identifikasi Kebutuhan Data",
    scope: "Activity A",
    l3_rule:
      "Tersedia aturan formal yang mewajibkan identifikasi, konsultasi terstruktur, dan prioritisasi kebutuhan data bersama pemangku kepentingan dengan dokumentasi lengkap.",
    l4_annual_rule: DOMAIN_2_ANNUAL_RULE,
    l5_update_rule:
      "Pemutakhiran mekanisme konsultasi kebutuhan data dan analisis kesenjangan kebutuhan secara berkelanjutan.",
    required_eviden: [
      "SOP/pedoman formal identifikasi kebutuhan data",
      "Undangan, notulen, dan daftar hadir Forum Data / konsultasi pengguna",
      "Laporan analisis kesenjangan kebutuhan data",
      "Catatan reviu dan pemutakhiran tahunan",
    ],
    regulatory_refs: ["PerBPS 3/2022", "Perpres 39/2019"],
  },
  {
    indicator_code: "2.2.1",
    domain_id: 2,
    domain_weight: 24,
    aspect_weight: 16,
    official_name_id: "Tingkat Kematangan Penilaian Akurasi Data",
    scope: "Activity A",
    l3_rule:
      "Tersedia SOP validasi sumber/integrasi/keluaran, mitigasi risiko Quality Gates, pengungkapan sampling dan non-sampling error di metadata, serta SOP Revisi Data terdokumentasi.",
    l4_annual_rule: DOMAIN_2_ANNUAL_RULE,
    l5_update_rule:
      "Pemutakhiran ambang toleransi Quality Gates, metode pengendalian galat, dan SOP Revisi Data berdasarkan hasil evaluasi.",
    required_eviden: [
      "Laporan validasi dan penyuntingan data",
      "Lembar Kerja Risk Assessment dan hasil implementasi Quality Gates",
      "Metadata catatan sampling error dan non-sampling error",
      "SOP Revisi Data resmi",
      "Catatan reviu dan pemutakhiran akurasi tahunan",
    ],
    regulatory_refs: ["PerBPS 3/2022", "Perka BPS 117/2023"],
  },
  {
    indicator_code: "2.3.1",
    domain_id: 2,
    domain_weight: 24,
    aspect_weight: 21,
    official_name_id: "Tingkat Kematangan Penjaminan Aktualitas Data",
    scope: "Activity A",
    l3_rule:
      "Jeda waktu referensi hingga rilis memenuhi kesepakatan pengguna dengan prosedur atau PKS/MoU resmi bersama penyedia data mengenai jadwal, frekuensi, dan format.",
    l4_annual_rule: DOMAIN_2_ANNUAL_RULE,
    l5_update_rule:
      "Pemutakhiran jadwal serah terima dan kesepakatan tingkat layanan (SLA/PKS) penyedia data berdasarkan evaluasi ketepatan pasokan.",
    required_eviden: [
      "PKS/MoU atau surat edaran SLA jadwal pengiriman penyedia data",
      "Matriks perbandingan target aktualitas terhadap kesepakatan pengguna",
      "Log pemantauan ketepatan pasokan unit pelapor",
      "Catatan reviu dan pemutakhiran tahunan",
    ],
    regulatory_refs: ["PerBPS 3/2022", "Perka BPS 117/2023"],
  },
  {
    indicator_code: "2.3.2",
    domain_id: 2,
    domain_weight: 24,
    aspect_weight: 21,
    official_name_id: "Tingkat Kematangan Pemantauan Ketepatan Waktu Diseminasi",
    scope: "Activity A",
    l3_rule:
      "Pemantauan ketepatan waktu rilis menggunakan Advanced Release Calendar (ARC / Senarai Rencana Terbit) yang dipublikasikan di awal beserta pemberitahuan keterlambatan.",
    l4_annual_rule: DOMAIN_2_ANNUAL_RULE,
    l5_update_rule:
      "Pemutakhiran kalender rilis dan prosedur pengendalian keterlambatan berdasarkan capaian ketepatan waktu tahunan.",
    required_eviden: [
      "Dokumen atau tautan ARC / Senarai Rencana Terbit publik",
      "Log perbandingan jadwal rencana terhadap realisasi rilis",
      "Laporan capaian ketepatan waktu atau pengumuman penundaan",
      "Catatan reviu dan pemutakhiran tahunan",
    ],
    regulatory_refs: ["PerBPS 3/2022"],
  },
  {
    indicator_code: "2.4.1",
    domain_id: 2,
    domain_weight: 24,
    aspect_weight: 21,
    official_name_id: "Tingkat Kematangan Ketersediaan Data untuk Pengguna Data",
    scope: "Activity A",
    l3_rule:
      "Setiap data dirilis bersama metadata dan catatan teknis, mencantumkan sumber dan pengecualian akses secara transparan, serta memiliki regulasi pengarsipan formal.",
    l4_annual_rule: DOMAIN_2_ANNUAL_RULE,
    l5_update_rule:
      "Pemutakhiran repositori arsip data/metadata dan kelengkapan catatan teknis publikasi secara berkelanjutan.",
    required_eviden: [
      "Dataset terpublikasi lengkap dengan metadata dan catatan teknis",
      "Pernyataan atribusi sumber dan dasar hukum pengecualian akses",
      "SOP/Perkada pengarsipan dan daftar inventaris arsip",
      "Catatan reviu dan pemutakhiran tahunan",
    ],
    regulatory_refs: ["PerBPS 3/2022", "Perpres 39/2019", "UU 16/1997"],
  },
  {
    indicator_code: "2.4.2",
    domain_id: 2,
    domain_weight: 24,
    aspect_weight: 21,
    official_name_id: "Tingkat Kematangan Akses Media Penyebarluasan Data",
    scope: "Activity A",
    l3_rule:
      "Tersedia katalog publikasi, penyebarluasan multi-kanal (Portal SDI dan situs OPD), kebijakan diseminasi dan penggunaan ulang, serta unit layanan pengguna khusus.",
    l4_annual_rule: DOMAIN_2_ANNUAL_RULE,
    l5_update_rule:
      "Pemutakhiran kanal diseminasi, katalog publikasi, dan standar layanan unit bantuan pengguna secara berkelanjutan.",
    required_eviden: [
      "Katalog publikasi atau tautan Portal SDI / situs OPD",
      "SOP kebijakan diseminasi dan penggunaan ulang data",
      "SK atau dokumentasi unit layanan pengguna (PST/Helpdesk)",
      "Catatan reviu dan pemutakhiran tahunan",
    ],
    regulatory_refs: ["PerBPS 3/2022", "Permendagri 5/2024"],
  },
  {
    indicator_code: "2.4.3",
    domain_id: 2,
    domain_weight: 24,
    aspect_weight: 21,
    official_name_id: "Tingkat Kematangan Penyediaan Format Data",
    scope: "Activity A",
    l3_rule:
      "Tersedia pedoman tata letak penyajian tabel, grafik, dan teks serta format diseminasi baku (xlsx, csv, pdf, html, API) sesuai kebutuhan pengguna.",
    l4_annual_rule: DOMAIN_2_ANNUAL_RULE,
    l5_update_rule:
      "Pemutakhiran pedoman penyajian dan ragam format unduhan terbuka berdasarkan umpan balik pengguna.",
    required_eviden: [
      "Pedoman tata letak publikasi, tabel, dan grafik instansi",
      "Berkas unduhan multi-format terbaca mesin dan manusia (xlsx, csv, pdf)",
      "Catatan reviu dan pemutakhiran format tahunan",
    ],
    regulatory_refs: ["PerBPS 3/2022", "Permenkominfo 1/2023"],
  },
  {
    indicator_code: "2.5.1",
    domain_id: 2,
    domain_weight: 24,
    aspect_weight: 21,
    official_name_id: "Tingkat Kematangan Keterbandingan Data",
    scope: "Activity A",
    l3_rule:
      "Penerapan standar statistik nasional/internasional untuk keterbandingan lintas waktu dan wilayah, serta catatan eksplisit jeda seri (break in series) saat definisi atau metode berubah.",
    l4_annual_rule: DOMAIN_2_ANNUAL_RULE,
    l5_update_rule:
      "Pemutakhiran tabel deret waktu, jembatan klasifikasi, dan catatan perubahan metodologi secara berkelanjutan.",
    required_eviden: [
      "Tabel deret waktu dan perbandingan lintas wilayah yang konsisten",
      "Pernyataan kepatuhan terhadap standar statistik baku",
      "Catatan kaki atau laporan khusus break in series",
      "Catatan reviu dan pemutakhiran tahunan",
    ],
    regulatory_refs: ["PerBPS 3/2022", "PerBPS 4/2020"],
  },
  {
    indicator_code: "2.5.2",
    domain_id: 2,
    domain_weight: 24,
    aspect_weight: 21,
    official_name_id: "Tingkat Kematangan Konsistensi Statistik",
    scope: "Activity A",
    l3_rule:
      "Tersedia SOP pemeriksaan konsistensi formal yang membandingkan keluaran terhadap sumber eksternal serta meneliti dan menjelaskan perbedaan secara terbuka kepada pengguna.",
    l4_annual_rule: DOMAIN_2_ANNUAL_RULE,
    l5_update_rule:
      "Pemutakhiran prosedur rekonsiliasi lintas sumber dan penjelasan metodologis perbedaan data secara berkelanjutan.",
    required_eviden: [
      "SOP Pemeriksaan Konsistensi resmi",
      "Lembar rekonsiliasi lintas sumber (misalnya administrasi vs survei)",
      "Penjelasan terbuka atas perbedaan metodologi untuk pengguna",
      "Catatan reviu dan pemutakhiran tahunan",
    ],
    regulatory_refs: ["PerBPS 3/2022"],
  },

  // Domain 3: Proses Bisnis Statistik (19% IPS | 4 Aspects | 7 Indicators)
  {
    indicator_code: "3.1.1",
    domain_id: 3,
    domain_weight: 19,
    aspect_weight: 32,
    official_name_id: "Tingkat Kematangan Pendefinisian Kebutuhan Statistik",
    scope: "Activity A",
    l3_rule:
      "Mencakup GSBPM 1.1-1.6 (identifikasi kebutuhan, konsultasi pemangku kepentingan, tujuan keluaran, pemetaan konsep, cek data eksisting di INDAH, KAK) secara baku lintas unit.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala atas dokumentasi pendefinisian kebutuhan dan pengecekan duplikasi data.",
    l5_update_rule:
      "Pemutakhiran templat KAK dan prosedur identifikasi kebutuhan berdasarkan evaluasi siklus GSBPM Fase 8.",
    required_eviden: [
      "KAK/TOR kegiatan statistik",
      "Notulen dan daftar hadir konsultasi kebutuhan pengguna",
      "Tangkapan layar pengecekan data eksisting di INDAH",
      "Catatan reviu dan pemutakhiran proses kebutuhan",
    ],
    regulatory_refs: ["PerBPS 3/2022", "UNECE GSBPM v5.1"],
  },
  {
    indicator_code: "3.1.2",
    domain_id: 3,
    domain_weight: 19,
    aspect_weight: 32,
    official_name_id: "Tingkat Kematangan Desain Statistik",
    scope: "Activity A",
    l3_rule:
      "Mencakup GSBPM 2.1-2.6 (rancangan keluaran dummy table, deskripsi variabel MS-Var/MS-Ind, metode pengumpulan, kerangka dan sampel bila survei, aturan olah, alur produksi) secara baku.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala atas kesesuaian desain statistik terhadap standar nasional dan efisiensi alur kerja.",
    l5_update_rule:
      "Pemutakhiran rancangan tabel, metadata desain, dan alur kerja statistik berdasarkan hasil evaluasi.",
    required_eviden: [
      "Dummy table keluaran statistik",
      "Rancangan formulir MS-Var dan MS-Ind",
      "Dokumen metodologi / desain kerangka dan sampel (bila survei)",
      "Diagram alur proses dan catatan reviu/pemutakhiran",
    ],
    regulatory_refs: ["PerBPS 3/2022", "PerBPS 5/2020", "UNECE GSBPM v5.1"],
  },
  {
    indicator_code: "3.1.3",
    domain_id: 3,
    domain_weight: 19,
    aspect_weight: 32,
    official_name_id: "Tingkat Kematangan Penyiapan Instrumen",
    scope: "Activity A",
    l3_rule:
      "Mencakup GSBPM 3.1-3.7: penyiapan instrumen (kuesioner survei atau lembar kerja kompromin), aplikasi olah, uji coba keandalan/validitas/alur kerja, dan finalisasi sistem secara baku.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala atas kesiapan instrumen dan efektivitas uji coba pra-pengumpulan (Gate 1).",
    l5_update_rule:
      "Pemutakhiran kuesioner, templat lembar kerja, atau aplikasi pengumpulan berdasarkan hasil uji coba dan evaluasi.",
    required_eviden: [
      "Kuesioner dan buku pedoman (survei) atau lembar kerja kompromin",
      "Templat/aplikasi pengolahan (Excel/basis data/web)",
      "Laporan uji coba instrumen / validitas-reliabilitas / UAT Gate 1",
      "Catatan reviu dan pemutakhiran instrumen",
    ],
    regulatory_refs: ["PerBPS 3/2022", "Perka BPS 117/2023", "UNECE GSBPM v5.1"],
  },
  {
    indicator_code: "3.2.1",
    domain_id: 3,
    domain_weight: 19,
    aspect_weight: 26,
    official_name_id:
      "Tingkat Kematangan Proses Pengumpulan Data / Akuisisi Data",
    scope: "Activity A",
    l3_rule:
      "Mencakup GSBPM 4.1-4.4: pemilihan sampel (dilewati pada sensus/kompromin), pembekalan petugas/operator (4.2), pengumpulan/akuisisi (4.3), dan finalisasi serta audit kelengkapan unit (4.4).",
    l4_annual_rule:
      "Reviu dan evaluasi berkala atas tingkat kelengkapan pelaporan unit, kepatuhan jadwal, dan pembekalan petugas.",
    l5_update_rule:
      "Pemutakhiran prosedur akuisisi, materi pembekalan, dan kendali kelengkapan unit berdasarkan evaluasi pasca-pengumpulan.",
    required_eviden: [
      "Materi pembekalan petugas/operator unit dan daftar hadir",
      "Log supervisi atau dasbor kemajuan pengumpulan data",
      "Berita acara serah terima / audit kelengkapan unit 4.4 (BAST)",
      "Catatan reviu dan pemutakhiran pengumpulan",
    ],
    regulatory_refs: ["PerBPS 3/2022", "UNECE GSBPM v5.1"],
  },
  {
    indicator_code: "3.3.1",
    domain_id: 3,
    domain_weight: 19,
    aspect_weight: 21,
    official_name_id: "Tingkat Kematangan Pengolahan Data",
    scope: "Activity A",
    l3_rule:
      "Mencakup GSBPM 5.1-5.8: integrasi data, klasifikasi dan pengodean, validasi, penyuntingan/imputasi, variabel turunan, penimbang (bila survei), agregasi, dan finalisasi arsip data baku.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala atas akurasi aturan validasi, pengodean baku, dan log penyuntingan data.",
    l5_update_rule:
      "Pemutakhiran SOP pengolahan, skema pengodean, dan skrip validasi berdasarkan temuan evaluasi.",
    required_eviden: [
      "SOP pengolahan data",
      "Log integrasi, penyuntingan, dan validasi data",
      "Skema klasifikasi/pengodean (KBLI/KBJI/referensi baku)",
      "Dokumentasi agregasi/penimbang dan catatan reviu/pemutakhiran",
    ],
    regulatory_refs: ["PerBPS 3/2022", "UNECE GSBPM v5.1"],
  },
  {
    indicator_code: "3.3.2",
    domain_id: 3,
    domain_weight: 19,
    aspect_weight: 21,
    official_name_id: "Tingkat Kematangan Analisis Data",
    scope: "Activity A",
    l3_rule:
      "Mencakup GSBPM 6.1-6.5: penyusunan tabulasi draf, penyahihan keluaran internal/eksternal, interpretasi naratif, kontrol kerahasiaan statistik (disclosure control), dan finalisasi keluaran.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala atas kelayakan interpretasi analisis dan kepatuhan kontrol kerahasiaan data.",
    l5_update_rule:
      "Pemutakhiran daftar periksa penyahihan dan aturan anonimisasi/disclosure control berdasarkan evaluasi.",
    required_eviden: [
      "Draf tabulasi dan daftar periksa penyahihan keluaran",
      "Narasi analisis/ringkasan temuan statistik",
      "SOP dan log kontrol kerahasiaan statistik (disclosure control)",
      "Berita acara persetujuan keluaran dan catatan reviu/pemutakhiran",
    ],
    regulatory_refs: ["PerBPS 3/2022", "UU 16/1997", "UNECE GSBPM v5.1"],
  },
  {
    indicator_code: "3.4.1",
    domain_id: 3,
    domain_weight: 19,
    aspect_weight: 21,
    official_name_id: "Tingkat Kematangan Diseminasi Data",
    scope: "Activity A",
    l3_rule:
      "Mencakup GSBPM 7.1-7.5: pemutakhiran sistem keluaran dan sinkronisasi metadata (6.1.1 ke INDAH/Portal SDI), produksi produk diseminasi, manajemen rilis, promosi, dan dukungan pengguna.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala atas efektivitas rilis, sinkronisasi data-metadata, dan kepuasan layanan pengguna.",
    l5_update_rule:
      "Pemutakhiran prosedur diseminasi, aksesibilitas disabilitas, dan format publikasi berdasarkan laporan evaluasi.",
    required_eviden: [
      "Bukti sinkronisasi data dan metadata di Portal SDI / INDAH",
      "Produk publikasi (buku, infografis, dataset terbuka)",
      "Jadwal rilis, siaran pers, dan bukti promosi",
      "Log layanan bantuan pengguna dan laporan evaluasi",
    ],
    regulatory_refs: ["PerBPS 3/2022", "Permendagri 5/2024", "UNECE GSBPM v5.1"],
  },

  // Domain 4: Kelembagaan (17% IPS | 3 Aspects | 10 Institutional I* Indicators)
  {
    indicator_code: "4.1.1",
    domain_id: 4,
    domain_weight: 17,
    aspect_weight: 35,
    official_name_id:
      "Tingkat Kematangan Penjaminan Transparansi Informasi Statistik",
    scope: "Institutional I*",
    l3_rule:
      "Tersedia prosedur kerahasiaan, akses terbuka publik atas sumber/konsep/metode/standar, pemberitahuan perubahan metodologi, kebijakan diseminasi, serta rencana dan progres kerja publik.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala keterbukaan informasi metodologi dan rencana kerja statistik instansi.",
    l5_update_rule:
      "Pemutakhiran halaman informasi metodologi, log perubahan konsep, dan kebijakan diseminasi secara berkelanjutan.",
    required_eviden: [
      "SOP kerahasiaan dan kebijakan diseminasi publik",
      "Halaman/dokumen metodologi dan standar terbuka",
      "Pemberitahuan perubahan konsep/metode kepada pengguna",
      "Program kerja dan laporan progres instansi serta catatan reviu",
    ],
    regulatory_refs: ["PerBPS 3/2022", "UU 16/1997"],
  },
  {
    indicator_code: "4.1.2",
    domain_id: 4,
    domain_weight: 17,
    aspect_weight: 35,
    official_name_id:
      "Tingkat Kematangan Penjaminan Netralitas dan Obyektivitas terhadap Penggunaan Sumber Data dan Metodologi",
    scope: "Institutional I*",
    l3_rule:
      "Keluaran objektif berbasis fenomena dan standar baku, aturan tata letak/logo non-politik K/L/D/I, pengukuran kepuasan pengguna, dan kebijakan respons klarifikasi media berimbang.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala kepatuhan netralitas publikasi serta hasil survei kepuasan pengguna.",
    l5_update_rule:
      "Pemutakhiran pedoman penjenamaan non-politik dan SOP klarifikasi media berdasarkan evaluasi.",
    required_eviden: [
      "Laporan survei kepuasan pengguna data",
      "Ketentuan tata letak dan logo publikasi non-politik",
      "SOP klarifikasi media dan arsip siaran pers objektif",
      "Catatan reviu dan pemutakhiran berkala",
    ],
    regulatory_refs: ["PerBPS 3/2022", "UN NQAF"],
  },
  {
    indicator_code: "4.1.3",
    domain_id: 4,
    domain_weight: 17,
    aspect_weight: 35,
    official_name_id: "Tingkat Kematangan Penjaminan Kualitas Data",
    scope: "Institutional I*",
    l3_rule:
      "Tersedia kebijakan dan pedoman penjaminan kualitas (QA) yang dipublikasikan, tim/unit penjaminan kualitas yang ditunjuk resmi, serta evaluasi pelaksanaan QA.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala efektivitas fungsi tim penjaminan kualitas dan hasil audit mutu.",
    l5_update_rule:
      "Pemutakhiran manual QA dan rencana tindak perbaikan mutu berdasarkan laporan audit QA.",
    required_eviden: [
      "SK/Kebijakan dan Pedoman Penjaminan Kualitas publik",
      "SK penunjukan Tim/Unit Penjaminan Kualitas",
      "Laporan audit atau evaluasi pelaksanaan QA",
      "Catatan reviu dan pemutakhiran manual QA",
    ],
    regulatory_refs: ["PerBPS 3/2022", "Perka BPS 117/2023"],
  },
  {
    indicator_code: "4.1.4",
    domain_id: 4,
    domain_weight: 17,
    aspect_weight: 35,
    official_name_id: "Tingkat Kematangan Penjaminan Konfidensialitas Data",
    scope: "Institutional I*",
    l3_rule:
      "Regulasi internal kerahasiaan data, pedoman perlindungan unit bagi semua Produsen Data, kebijakan keamanan TI/SPBE, audit keamanan rutin, dan dokumen manajemen risiko konfidensialitas.",
    l4_annual_rule:
      "Audit keamanan data dan reviu berkala kepatuhan perlindungan konfidensialitas responden/individu.",
    l5_update_rule:
      "Pemutakhiran register risiko kerahasiaan dan pengamanan sistem TI berdasarkan hasil audit keamanan.",
    required_eviden: [
      "Perkada/SK kerahasiaan data dan pedoman privasi Produsen Data",
      "Kebijakan keamanan TI/SPBE dan laporan audit keamanan rutin",
      "Register risiko konfidensialitas dan catatan pemutakhiran",
    ],
    regulatory_refs: ["PerBPS 3/2022", "UU 16/1997", "UU 27/2022"],
  },
  {
    indicator_code: "4.2.1",
    domain_id: 4,
    domain_weight: 17,
    aspect_weight: 30,
    official_name_id:
      "Tingkat Kematangan Penerapan Kompetensi Sumber Daya Manusia Bidang Statistik",
    scope: "Institutional I*",
    l3_rule:
      "Pemenuhan SDM statistik melalui JF Statistisi (ABK/PermenPANRB 12/2022), kualifikasi pendidikan, dan diklat/bimtek/coaching statistik yang dipantau terhadap perputaran staf (promosi, rotasi, mutasi).",
    l4_annual_rule:
      "Asesmen dan reviu berkala kesenjangan kompetensi SDM statistik serta dampak mutasi pegawai.",
    l5_update_rule:
      "Pemutakhiran rencana pengembangan kompetensi SDM dan mekanisme alih pengetahuan pasca-mutasi.",
    required_eviden: [
      "SK pengangkatan JF Statistisi atau dokumen ABK formasi",
      "Ijazah/sertifikat diklat, bimtek, atau coaching statistik staf OPD",
      "Pemetaan kompetensi dan pemantauan rotasi/mutasi SDM",
      "Rencana pemutakhiran pengembangan SDM tahunan",
    ],
    regulatory_refs: [
      "PerBPS 3/2022",
      "PermenPANRB 12/2022",
      "PerLAN 6/2023",
    ],
  },
  {
    indicator_code: "4.2.2",
    domain_id: 4,
    domain_weight: 17,
    aspect_weight: 30,
    official_name_id:
      "Tingkat Kematangan Penerapan Kompetensi Sumber Daya Manusia Bidang Manajemen Data",
    scope: "Institutional I*",
    l3_rule:
      "Pemenuhan dan evaluasi kompetensi manajemen data mencakup 8 komponen DAMA (arsitektur, pemodelan, administrasi basis data, integrasi/interoperabilitas, analisis/BI, kualitas, keamanan, tata kelola data).",
    l4_annual_rule:
      "Evaluasi dan reviu berkala pemenuhan kompetensi SDM manajemen data di seluruh 8 komponen DAMA.",
    l5_update_rule:
      "Pemutakhiran peta kompetensi dan program pelatihan manajemen data sesuai kesenjangan komponen DAMA.",
    required_eviden: [
      "Sertifikat/silabus pelatihan manajemen data (Prakom/tata kelola/interoperabilitas/keamanan)",
      "Matriks pemetaan kompetensi internal terhadap 8 komponen DAMA",
      "Laporan evaluasi dan rencana pemutakhiran SDM manajemen data",
    ],
    regulatory_refs: ["PerBPS 3/2022", "Perpres 39/2019"],
  },
  {
    indicator_code: "4.3.1",
    domain_id: 4,
    domain_weight: 17,
    aspect_weight: 35,
    official_name_id:
      "Tingkat Kematangan Kolaborasi Penyelenggaraan Kegiatan Statistik",
    scope: "Institutional I*",
    l3_rule:
      "Kolaborasi formal lintas unit/OPD (SK Tim Kerja, rencana kerja, laporan bersama) guna mencegah duplikasi jadwal, instrumen, dan alur Produsen-Walidata.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala efektivitas kolaborasi tim kerja statistik lintas unit/OPD.",
    l5_update_rule:
      "Pemutakhiran matriks jadwal gabungan dan mekanisme koordinasi kolaborasi berdasarkan hasil evaluasi.",
    required_eviden: [
      "SK Tim Kerja Statistik Sektoral",
      "Matriks jadwal kegiatan gabungan pencegah duplikasi",
      "Notulen penyusunan instrumen bersama dan laporan kegiatan",
      "Catatan reviu dan pemutakhiran kolaborasi",
    ],
    regulatory_refs: ["PerBPS 3/2022", "Perpres 39/2019"],
  },
  {
    indicator_code: "4.3.2",
    domain_id: 4,
    domain_weight: 17,
    aspect_weight: 35,
    official_name_id:
      "Tingkat Kematangan Penyelenggaraan Forum Satu Data Indonesia",
    scope: "Institutional I*",
    l3_rule:
      "Penetapan 1 unit Walidata (+ Walidata Pendukung), penyelenggaraan aktif Forum SDI (8 materi dan 6 program Renaksi SDI sesuai Kepmen PPN 115/2022), serta verifikasi tindak lanjut kesepakatan.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala atas pelaksanaan kesepakatan Forum SDI dan capaian Renaksi SDI.",
    l5_update_rule:
      "Pemutakhiran agenda koordinasi dan rencana aksi tindak lanjut Forum SDI secara berkelanjutan.",
    required_eviden: [
      "Perkada tata kelola SDI dan pembentukan Forum SDI",
      "Undangan, notulen, daftar hadir, dan berita acara kesepakatan Forum SDI",
      "Pelacakan tindak lanjut kesepakatan dan laporan evaluasi tahunan",
    ],
    regulatory_refs: [
      "PerBPS 3/2022",
      "Perpres 39/2019",
      "Kepmen PPN 115/2022",
    ],
  },
  {
    indicator_code: "4.3.3",
    domain_id: 4,
    domain_weight: 17,
    aspect_weight: 35,
    official_name_id:
      "Tingkat Kematangan Kolaborasi dengan Pembina Data Statistik",
    scope: "Institutional I*",
    l3_rule:
      "Kolaborasi formal bersama BPS sebagai Pembina Data (SK Tim, PKS/MoU, berita acara pendampingan, laporan kegiatan) menegakkan prinsip KISS dan akuntabilitas ilmiah.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala atas dampak pembinaan statistik sektoral bersama BPS.",
    l5_update_rule:
      "Pemutakhiran peta jalan kolaborasi dan fokus coaching clinic bersama Pembina Data.",
    required_eviden: [
      "SK Tim Pembinaan atau PKS/MoU Pemda dengan BPS",
      "Berita acara pendampingan/coaching dan daftar hadir",
      "Laporan evaluasi bersama dan peta jalan kolaborasi termutakhir",
    ],
    regulatory_refs: ["PerBPS 3/2022", "Perpres 39/2019", "UU 16/1997"],
  },
  {
    indicator_code: "4.3.4",
    domain_id: 4,
    domain_weight: 17,
    aspect_weight: 35,
    official_name_id: "Tingkat Kematangan Pelaksanaan Tugas sebagai Walidata",
    scope: "Institutional I*",
    l3_rule:
      "Pemenuhan tugas Walidata (1 instansi per Pemda sesuai Perkada): memeriksa kepatuhan SDI Produsen Data, menyebarluaskan Data dan Metadata di Portal SDI, dan membantu pembinaan OPD.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala atas kinerja pemeriksaan kepatuhan data OPD dan layanan Portal SDI oleh Walidata.",
    l5_update_rule:
      "Pemutakhiran daftar periksa verifikasi Walidata dan mekanisme pendampingan Produsen Data.",
    required_eviden: [
      "Perkada Penetapan Walidata (dan Walidata Pendukung)",
      "Daftar periksa verifikasi pengembalian data OPD yang belum sesuai SDI",
      "Log publikasi Portal SDI dan dokumentasi pembinaan OPD oleh Walidata",
      "Catatan reviu dan pemutakhiran tugas Walidata",
    ],
    regulatory_refs: ["PerBPS 3/2022", "Perpres 39/2019", "Permendagri 5/2024"],
  },

  // Domain 5: Statistik Nasional (12% IPS | 3 Aspects | 7 Indicators)
  {
    indicator_code: "5.1.1",
    domain_id: 5,
    domain_weight: 12,
    aspect_weight: 34,
    official_name_id:
      "Tingkat Kematangan Penggunaan Data Statistik Dasar untuk Perencanaan, Monitoring, Evaluasi, dan/atau Penyusunan Kebijakan",
    scope: "Institutional I*",
    l3_rule:
      "Pemanfaatan sistematis Statistik Dasar BPS (IPM, kemiskinan, inflasi, PDRB, TPAK) beserta atribusi sumber dalam perencanaan, pemantauan, evaluasi, dan kebijakan instansi.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala atas ketercakupan dan ketepatan sitasi Statistik Dasar dalam dokumen perencanaan/kebijakan.",
    l5_update_rule:
      "Pemutakhiran matriks indikator perencanaan berbasis Statistik Dasar sesuai rilis terbaru BPS.",
    required_eviden: [
      "Dokumen RPJMD/RKPD/Renstra/LKPJ/Naskah Akademik dengan sitasi sumber BPS",
      "Matriks indikator M&E berbasis Statistik Dasar",
      "Catatan reviu dan pemutakhiran pemanfaatan data",
    ],
    regulatory_refs: ["PerBPS 3/2022", "UU 16/1997"],
  },
  {
    indicator_code: "5.1.2",
    domain_id: 5,
    domain_weight: 12,
    aspect_weight: 34,
    official_name_id:
      "Tingkat Kematangan Penggunaan Data Statistik Sektoral untuk Perencanaan, Monitoring, Evaluasi, dan/atau Penyusunan Kebijakan",
    scope: "Institutional I*",
    l3_rule:
      "Pemanfaatan sistematis Statistik Sektoral OPD dalam dokumen perencanaan daerah, M&E kinerja (SAKIP), dan perumusan kebijakan lintas sektor.",
    l4_annual_rule:
      "Audit dan reviu berkala atas pemanfaatan data statistik sektoral dalam dokumen perencanaan dan evaluasi kebijakan.",
    l5_update_rule:
      "Pemutakhiran indikator kinerja perencanaan dan ringkasan kebijakan berbasis statistik sektoral terkini.",
    required_eviden: [
      "Policy brief, RKPD, Renja OPD, atau SAKIP yang mengutip statistik sektoral",
      "Laporan audit pemanfaatan statistik sektoral dalam M&E",
      "Catatan reviu dan pemutakhiran pemanfaatan",
    ],
    regulatory_refs: ["PerBPS 3/2022", "UU 16/1997", "Permendagri 5/2024"],
  },
  {
    indicator_code: "5.1.3",
    domain_id: 5,
    domain_weight: 12,
    aspect_weight: 34,
    official_name_id:
      "Tingkat Kematangan Sosialisasi dan Literasi Data Statistik",
    scope: "Institutional I*",
    l3_rule:
      "Penyelenggaraan literasi statistik terstruktur (bimtek, seminar, podcast, media sosial) serta fasilitas pelayanan data statistik dengan prosedur akses jelas dan survei kepuasan pengguna.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala atas jangkauan program literasi statistik dan hasil survei kepuasan layanan data.",
    l5_update_rule:
      "Pemutakhiran materi sosialisasi dan SOP pelayanan data berdasarkan hasil survei kepuasan masyarakat (SKM).",
    required_eviden: [
      "Dokumentasi kegiatan literasi (undangan, materi, publikasi, tautan media)",
      "SOP Pelayanan Data Statistik publik",
      "Laporan Survei Kepuasan Masyarakat (SKM) layanan data",
      "Catatan reviu dan pemutakhiran berkala",
    ],
    regulatory_refs: ["PerBPS 3/2022"],
  },
  {
    indicator_code: "5.2.1",
    domain_id: 5,
    domain_weight: 12,
    aspect_weight: 33,
    official_name_id:
      "Tingkat Kematangan Pelaksanaan Rekomendasi Kegiatan Statistik",
    scope: "Activity A",
    l3_rule:
      "Pengajuan rancangan kegiatan statistik ke BPS sebelum pelaksanaan (ROMANTIK / Form FS3), pencantuman rekomendasi teknis pada instrumen/metodologi, dan penyampaian hasil ke BPS.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala kepatuhan pengajuan ROMANTIK serta tindak lanjut rekomendasi teknis BPS.",
    l5_update_rule:
      "Pemutakhiran prosedur internal pengajuan rekomendasi statistik dan kepatuhan pelaporan hasil ke BPS.",
    required_eviden: [
      "Tanda terima pengajuan ROMANTIK (Form FS3)",
      "Surat Rekomendasi Kegiatan Statistik resmi dari BPS",
      "Bukti pencantuman kode rekomendasi pada kuesioner atau lembar kerja",
      "Bukti penyampaian hasil kegiatan statistik ke BPS dan catatan reviu",
    ],
    regulatory_refs: [
      "PerBPS 3/2022",
      "UU 16/1997 Ps. 17",
      "PP 51/1999 Ps. 26(2)",
      "PerBPS 4/2019",
      "PP 18/2016",
    ],
  },
  {
    indicator_code: "5.3.1",
    domain_id: 5,
    domain_weight: 12,
    aspect_weight: 33,
    official_name_id:
      "Tingkat Kematangan Perencanaan Pembangunan Statistik",
    scope: "Institutional I*",
    l3_rule:
      "Penyusunan peta jalan/rencana pembangunan statistik daerah yang selaras dengan 6 area Renaksi SDI (SDM, juknis, pengumpulan, pemeriksaan, penyebarluasan, pendukung) dan pemantauan realisasinya.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala atas ketercapaian target rencana pembangunan statistik dan keterkaitannya dengan anggaran.",
    l5_update_rule:
      "Pemutakhiran dokumen perencanaan pembangunan statistik dan penyelarasan DPA/RKA tahun berikutnya.",
    required_eviden: [
      "Dokumen Rencana Pembangunan Statistik Daerah / Renaksi SDI Daerah",
      "Keterkaitan program statistik pada dokumen anggaran (DPA/RKA)",
      "Laporan M&E realisasi dan pemutakhiran peta jalan statistik",
    ],
    regulatory_refs: ["PerBPS 3/2022", "Kepmen PPN 115/2022"],
  },
  {
    indicator_code: "5.3.2",
    domain_id: 5,
    domain_weight: 12,
    aspect_weight: 33,
    official_name_id: "Tingkat Kematangan Penyebarluasan Data",
    scope: "Institutional I*",
    l3_rule:
      "Penerapan penyebarluasan satu pintu melalui Walidata (Portal SDI) dengan klasifikasi kategori akses data konsisten (Terbuka, Terbatas, Tertutup) lintas unit.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala atas kepatuhan diseminasi satu pintu dan klasifikasi tingkat akses dataset.",
    l5_update_rule:
      "Pemutakhiran katalog klasifikasi akses dan kebijakan rilis satu pintu Portal SDI secara berkelanjutan.",
    required_eviden: [
      "Kebijakan/Perkada penyebarluasan data satu pintu via Walidata",
      "Katalog Portal SDI memuat klasifikasi akses (Terbuka/Terbatas/Tertutup)",
      "Log rilis Walidata dan catatan reviu/pemutakhiran tahunan",
    ],
    regulatory_refs: ["PerBPS 3/2022", "Perpres 39/2019", "UU 16/1997"],
  },
  {
    indicator_code: "5.3.3",
    domain_id: 5,
    domain_weight: 12,
    aspect_weight: 33,
    official_name_id: "Tingkat Kematangan Pemanfaatan Big Data",
    scope: "Institutional I*",
    l3_rule:
      "Pemenuhan 5 syarat kumulatif pemanfaatan Big Data: (1) kebijakan formal, (2) SOP/pedoman baku, (3) tim/unit khusus Big Data, (4) laporan evaluasi dan penjaminan kualitas, (5) keluaran statistik terpublikasi.",
    l4_annual_rule:
      "Reviu dan evaluasi berkala atas metodologi, penjaminan kualitas, dan tata kelola pemanfaatan Big Data.",
    l5_update_rule:
      "Pemutakhiran SOP pengolahan, pipa data, dan produk publikasi statistik berbasis Big Data secara berkelanjutan.",
    required_eviden: [
      "Kebijakan formal pemanfaatan Big Data instansi",
      "SOP/pedoman metodologi dan pengolahan Big Data",
      "SK Tim/Unit pengelola Big Data",
      "Laporan evaluasi dan QA pemanfaatan Big Data",
      "Dasbor atau publikasi statistik Big Data resmi",
    ],
    regulatory_refs: ["PerBPS 3/2022", "UN GWG Big Data 2014"],
  },
];
