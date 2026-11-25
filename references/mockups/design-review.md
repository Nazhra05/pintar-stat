# Review 3 Arah Desain Anti-Slop: PINTAR-STAT (U-01 v2)

Tanggal: 2026-11-24
Status: Siap dipilih pemilik (`U-01c`)
Standar acuan: `.agents/skills/ui-design/SKILL.md` (anti-slop `taste-skill` + `impeccable`, *Refactoring UI*, *Laws of UX*)

Seluruh 3 mockup dibangun ulang dari nol dengan disiplin berikut:
- **Nol AI slop:** tanpa titik status berwarna (`â€¢` / `â-`), tanpa banjir `pill badge`, tanpa `border-left` side-stripe, tanpa kotak bersarang (*Cardocalypse*), tanpa deret 3 KPI donut seragam, dan tanpa jargon teknis PRD di layar pengguna.
- **Disiplin 1 aksen warna:** 90% sampai 95% layar memakai permukaan netral terkalibrasi dan tinta gelap; warna sekunder logo BPS hidup secara alami di logo dan ilustrasi karakter, tidak disebar ke chrome statis.
- **Progressive Disclosure & Hick's Law:** layar pertama fokus pada 1 aksi belajar utama; fitur lain (`Peringkat OPD`, `Pencapaian`, `Utilitas`) dibuka lewat navigasi yang benar-benar berfungsi saat diklik.
- **Verifikasi browser nyata (`agent-browser` + Microsoft Edge):** seluruh 3 opsi lulus `1440x900` (S1 Beranda dan S2 Microlearning Player) serta `390x844` (Mobile) dengan `0` horizontal overflow dan `0` gambar rusak.

---

## Perbandingan 3 Arah

| Dimensi | Opsi A: Jalur Taktil | Opsi B: Ruang Tenang Editorial | Opsi C: Studio Belajar Modern |
|---|---|---|---|
| **File interaktif** | `references/mockups/option-1.html` | `references/mockups/option-2.html` | `references/mockups/option-3.html` |
| **Screenshot Desktop S1** | `references/mockups/option-1-desktop.png` | `references/mockups/option-2-desktop.png` | `references/mockups/option-3-desktop.png` |
| **Screenshot Desktop S2** | `references/mockups/option-1-player-desktop.png` | `references/mockups/option-2-player-desktop.png` | `references/mockups/option-3-player-desktop.png` |
| **Screenshot Mobile** | `references/mockups/option-1-mobile.png` | `references/mockups/option-2-mobile.png` | `references/mockups/option-3-mobile.png` |
| **Jiwa & Referensi** | Semangat taktil asli Duolingo untuk dewasa (playful minimalism) | Quiet luxury workspace ala Notion / Linear / Readwise | Modern consumer learning app ala Brilliant.org / Apple |
| **Navigasi & Layout** | Left rail ramping (`232px`) + jalur stepping-stone vertikal 3D terbuka di tengah + 2 blok kanan hening | Top bar minimal (`64px`, tanpa sidebar) + kanvas terpusat (`960px`) + daftar kurikulum tanpa dinding card | Floating top segmented nav (`1120px`, tanpa sidebar) + hero spotlight elevated + 2 blok bawah lega |
| **Tipografi** | `Nunito` (700/800) + `Plus Jakarta Sans` | `Newsreader` (500/600) + `Plus Jakarta Sans` | `Bricolage Grotesque` (600/700) + `DM Sans` |
| **Permukaan & Aksen Tunggal** | Putih bersih `#FFFFFF` + BPS Blue `#0093DD` (lip `#0070AD`) | Paper alabaster `#FAF9F6` + Deep BPS Navy-Blue `#0B4F7A` | Cool neutral `#F4F6FA` + kartu putih soft-shadow + BPS Blue `#0093DD` |
| **Kehadiran Karakter** | **Pandu** berdiri bebas di ruang putih di samping jalur belajar | **Tani** duduk tenang di atas siluet warm-stone di kanan sapaan | **Susi** menyatu lembut di sisi kanan hero spotlight |
| **Kelebihan Utama** | Paling terasa progres langkah-demi-langkahnya dan paling kuat dorongan kebiasaannya | Paling nyaman dibaca lama, paling tenang di mata, terasa dewasa dan elegan | Paling modern, terang, langsung akrab di desktop maupun ponsel tanpa terasa kaku |

---

## Catatan Pengujian & Pilihan untuk Pemilik (`U-01c`)
Pemilik dapat membuka ketiga file `.html` langsung di browser untuk mengklik menu navigasi (`Peringkat OPD`, `Pencapaian`), membuka S2 Player (`Ringkasan`/`Bacaan`/`Materi`, `Video 3 mnt` + transkrip, dan `Latihan`/`Kuis`), lalu menentukan:
1. Memilih **Opsi A**, **Opsi B**, **Opsi C**, atau **kombinasi hybrid** (misalnya: permukaan dan navigasi Opsi C + jalur taktil Opsi A, atau ketenangan tipografi Opsi B + karakter Susi/Pandu).
2. Setelah pilihan ditetapkan, token warna, tipografi, spacing, dan aturan anti-slop terpilih akan dikunci ke `DESIGN.md` (`Status: Locked`).
