# DESIGN.md: UI dan design system untuk PINTAR-STAT

Terakhir diperbarui: 2026-11-24. Status: **Proposed (awaiting 3-mockup gate)**.
Router dan designer memperbarui file ini pada 3-mockup design gate; begitu statusnya `Locked`, worker wajib memakai token dan component yang sudah dikunci di bawah dan dilarang mengarang warna hex baru, font family baru, atau gaya card baru di setiap ticket.

## 1. Archetype produk dan mode ruang kerja
- **Kategori produk:** Aplikasi web mandiri (PWA) microlearning profesional dan Coach Dashboard analitik pembinaan statistik sektoral ("Gamifikasi Profesional": profesional, tenang, kredibel, tanpa elemen arcade/kartun).
- **Kepadatan informasi:** Hibrida terukur. Lega, terfokus, dan mudah dibaca untuk alur belajar (Beranda, Microlearning Player, Feedback, Dompet Kredensial, Reward Vault); ringkas dan terstruktur untuk tabel/heatmap pemantauan di Coach Dashboard.
- **Viewport utama:** Responsif ganda, `desktop 1440x900` (staf senior/Gen-X kantor & Coach BPS) dan `mobile 390x844` (pengelola data Milenial mobile-first di jaringan 4G).
- **Mode tema:** Light mode sebagai default.
- **Arah warna brand:** Belum ada file logo, namun palet wajib bertumpu pada empat warna identitas BPS (**Navy, Blue, Green, Orange**) dengan rasio netral 92% sampai 95% dan accent <= 3%. **Kode hex resmi BPS belum dikunci**: wajib diverifikasi terlebih dahulu dari pedoman identitas visual BPS / file vektor logo resmi BPS (lihat `DECISIONS.md` bagian C) sebelum token dikunci pada 3-mockup gate.

## 2. Standar kualitas numerik (99.99% proportional fidelity)
Setiap mockup dan ticket UI dinilai menggunakan angka keras, bukan kata sifat yang kabur:
- **Rasio warna:** 92% sampai 95% permukaan netral (`--bg`, `--surface`, `--surface-subtle`), 4% sampai 6% ink dan garis batas (`1px solid` pada opasitas ink 10% sampai 14%), dan maksimal 3% accent (`--accent`, hanya dipakai pada tombol aksi utama dan indikator state aktif). Jangan pernah memakai warna ungu/lavender generik AI (OKLCH hue 270 sampai 330) kecuali diwajibkan oleh logo brand pemilik.
- **Skala spacing:** hanya `4, 8, 12, 16, 24, 32, 48, 64px` (`--s-1` sampai `--s-8`). Batas kiri dan kanan container harus sama rata di setiap viewport.
- **Tipografi dan kontras:** teks isi dan data `14px` sampai `16px` (`line-height: 1.5`, kontras `>= 7:1`; khusus PINTAR-STAT per `PRD.md` NFR: teks bacaan utama `>= 16px` dan dapat diperbesar), label muted dan metadata `12px` sampai `13px` (`font-weight: 500`, kontras `>= 4.5:1`), lebar bacaan `<= 65ch`, tinggi elemen interaktif `40px` sampai `44px`.
- **Batas bawah dan batas atas (floor & ceiling):** setiap layar menampilkan data domain realistis dari `PRD.md` (5 sampai 8 baris atau item, dilarang `Lorem ipsum`), maksimal 4 kelompok component utama per layar, maksimal 2 tingkat box nesting, dan 0 widget dekoratif yang tidak diminta.

## 3. Design tokens yang dikunci
Akan dikunci setelah kode hex resmi warna BPS (Navy, Blue, Green, Orange) diverifikasi dan pemilik memilih dari 3 mockup di `references/mockups/` (plus aset brand apa pun yang ditambahkan ke `references/brand/`).

## 4. Layout shell dan base components yang dikunci
Akan dikunci pada 3-mockup gate dan diimplementasikan pada ticket pondasi UI pertama (mencakup pola layout untuk 8 layar target di `PRD.md`: Auth Bridge, Beranda, Microlearning Player, Feedback, Dompet Kredensial, Reward Vault, Coach Dashboard, dan Pengaturan Notifikasi).

## 5. Inventaris referensi dan mockup (`references/`)
File disimpan di `references/brand/` (logo, aset brand), `references/inspiration/` (referensi pemilik atau screenshot yang diambil `designer` lewat `agent-browser`), dan `references/mockups/` (`option-1.html`, `option-2.html`, `option-3.html` beserta screenshot browser-nya).

| ID | Path atau URL | Jenis | Apa yang diambil / status |
|---|---|---|---|
| REF-01 | `references/brand/` | brand | Menunggu verifikasi kode hex resmi warna BPS (Navy, Blue, Green, Orange) dan/atau file vektor logo resmi BPS sebelum 3-mockup gate |
| REF-02 | `references/inspiration/` | inspiration | Akan diisi oleh `designer` lewat `agent-browser` sebelum 3-mockup gate |
