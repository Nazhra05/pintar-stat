# Course 0, cerita 1 "Satu angka, dua versi": script

Task: P-05. Written 2026-11-27 by the router. Status: **parked** until the course discussion (D-21); draft only. Structure in English, learner-facing copy in Indonesian (the copy that will appear in the app is in quotes or tables).
Sources: `docs/research/app-architecture-draft.md` section 6 row 1 and section 7 (roles); beats from `docs/research/app-skeleton-draft.md` section 4; bekal content from `docs/kurikulum/ringkasan-pembelajaran-pss.md` Hal. 3 (definitions of data and statistik) and `docs/kurikulum/modul-01-satu-data-indonesia.md` line 353 (definisi).
Marking: **[Doc]** from the curriculum, **[Story]** fiction written for the case, **[Proposal]** needs the owner's yes or no.

## 0. Frame
- Learner: an OPD data officer, addressed as "kamu". Pandu is a colleague who walks beside the learner. Susi is the head of division who asks for the number. Tani is the health centre officer who holds the register. (Owner, 2026-11-27)
- Goal of this cerita: the learner feels that two "correct" numbers can differ because they count different things, and leaves with three questions to ask of any number: **apa yang dihitung, kapan, di mana**. No terms to memorise.
- Size: about 8 screens, little text per screen, retry is free, no timer.
- [Story] All numbers and the kecamatan are fictional. [Proposal] Name the place only as "Kecamatan Sejahtera" (a clearly fictional name) so no real office is blamed for a made-up gap.

## 1. Entry from Beranda
Beranda shows Pandu's question as the hook and one action "Mulai cerita" (D-20). Screen 1 asks the question again and the learner answers with one tap: "412", "389", or "Belum tahu".

| Answer on screen 1 | Pandu says |
|---|---|
| 412 | "Kamu pilih 412. Simpan dulu pilihanmu. Sebelum rapat, kita cek dulu kenapa angkanya bisa beda." |
| 389 | "Kamu pilih 389. Simpan dulu pilihanmu. Sebelum rapat, kita cek dulu kenapa angkanya bisa beda." |
| Belum tahu | "Jujur itu bagus. Kita cari tahu bareng, ya." |

[Proposal] The answer is not scored and not stored beyond the session; it only sets this line. Screen 8 brings it back.

## 2. Situasi (screens 2 and 3)
**Screen 2: the request** (artefact: a chat message from Susi)
> Susi, Kabid: "Besok jam 8 Pak Kadis rapat soal layanan ibu dan anak. Beliau minta jumlah kelahiran di Kecamatan Sejahtera tahun 2025. Tolong siapkan satu angka ya."

**Screen 3: two numbers** (artefact: two small cards side by side)
| Card | Text |
|---|---|
| Dinas Kesehatan | "Kelahiran 2025, Kecamatan Sejahtera: **412**. Sumber: register persalinan puskesmas." |
| Dukcapil | "Kelahiran 2025, Kecamatan Sejahtera: **389**. Sumber: pencatatan akta kelahiran." |

Pandu: "Dua dinas, dua angka. Dua-duanya tidak asal. Jadi kenapa beda?"

## 3. Coba (screens 4 and 5)
**Screen 4: Tani explains the register.** Tani (petugas puskesmas): "Di register kami, setiap ibu yang bersalin di puskesmas ini dicatat, dari kecamatan mana pun asalnya. Tanggal yang kami tulis adalah tanggal lahir bayi."
Pandu: "Dukcapil mencatat kelahiran yang didaftarkan untuk akta, menurut alamat keluarga, pada tanggal didaftarkan."

[Story] These two recording rules are the case's assumptions, not a statement about how the real offices record. [Proposal] The owner checks that they are plausible for an OPD audience in Solok Selatan.

**Screen 5: the interaction "Pilih semua alasan yang masuk akal"** (multi-select, then "Cek"). Feedback appears under every option the learner picked, and the correct ones the learner missed are revealed with their feedback.

| Option (copy) | Right? | Feedback, Kenapa (copy) |
|---|---|---|
| "Yang dihitung berbeda: bayi yang lahir vs kelahiran yang didaftarkan" | Yes | "Betul. Bayi yang lahir tapi belum dibuatkan akta masuk register puskesmas, tapi belum masuk catatan Dukcapil." |
| "Waktunya berbeda: tanggal lahir vs tanggal didaftarkan" | Yes | "Betul. Bayi yang lahir Desember 2025 dan baru didaftarkan Januari 2026 masuk angka puskesmas 2025, tapi masuk angka Dukcapil 2026." |
| "Tempatnya berbeda: tempat bersalin vs alamat keluarga" | Yes | "Betul. Ibu dari kecamatan sebelah yang bersalin di puskesmas ini ikut terhitung di 412, tapi tidak di 389." |
| "Salah satu dinas pasti salah input" | No | "Bisa saja ada salah ketik, tapi itu bukan tebakan pertama. Di sini dua-duanya benar menurut aturan pencatatannya masing-masing." |
| "Dukcapil kurang teliti" | No | "Menyalahkan tidak menjelaskan bedanya. Dukcapil menghitung hal yang berbeda, bukan menghitung dengan buruk." |

Retry is free. The screen closes when the three right reasons are shown.

## 4. Kenapa (screens 6 and 7)
**Screen 6: the key idea.** Pandu: "Angka tidak pernah berdiri sendiri. Setiap angka menjawab tiga pertanyaan: **apa yang dihitung, kapan, di mana.** 412 dan 389 menjawab tiga pertanyaan itu dengan cara berbeda, jadi wajar kalau hasilnya beda."
Visual: the two cards from screen 3, now with three labelled rows under each (Apa / Kapan / Di mana) filled in.

| | Dinas Kesehatan (412) | Dukcapil (389) |
|---|---|---|
| Apa | Bayi lahir di puskesmas | Kelahiran yang didaftarkan untuk akta |
| Kapan | Tanggal lahir, 2025 | Tanggal didaftarkan, 2025 |
| Di mana | Tempat bersalin | Alamat keluarga |

**Screen 7: back to Susi** (choice, one answer). Prompt: "Apa yang kamu kirim ke Bu Susi?"
| Option | Feedback |
|---|---|
| "412, karena lebih besar" | "Besar kecilnya angka bukan alasan. Pak Kadis perlu tahu angka itu menghitung apa." |
| "389, karena dari Dukcapil" | "Asal dinas saja belum cukup. Angka mana yang cocok tergantung kebutuhan rapatnya." |
| "Kirim keduanya, masing-masing dengan apa, kapan, dan di mana yang dihitung" (right) | "Tepat. Rapatnya soal layanan ibu dan anak, jadi 412 (kelahiran yang dilayani puskesmas) mungkin lebih relevan, tapi keputusannya ada di Pak Kadis setelah tahu bedanya." |

## 5. Bawa ke kerja (screen 8)
Pandu brings back the answer from screen 1: "Tadi kamu pilih 412" (or 389, or "Tadi kamu belum tahu"). "Sekarang kamu tahu: pertanyaannya bukan angka mana yang benar, tapi angka itu menghitung apa."
Task for the learner's own desk: "Ambil satu angka yang terakhir kamu kirim dari OPD-mu. Bisakah kamu menjawab: apa yang dihitung, kapan, di mana?"
Closing: bekal "Data dan Statistik" opens and goes to Pustaka; the path node 1 is done; node 2 becomes current.

## 6. Bekal "Data dan Statistik" (1 to 2 minutes)
One idea, one small interaction, one line to remember.
- **Idea** [Doc, Hal. 3]: "Data adalah catatan atas kumpulan fakta: mentah, satu per satu, menggambarkan keadaan sebenarnya. Statistik adalah data yang sudah dikumpulkan, diolah, dan disajikan: ringkasan dari banyak catatan."
- **Interaction "Data atau statistik?"** (tap one of two per item):
  | Item (copy) | Answer |
  |---|---|
  | "Satu baris register: bayi perempuan, lahir 3 Mei 2025, di Puskesmas Sejahtera" | Data |
  | "412 kelahiran di Kecamatan Sejahtera tahun 2025" | Statistik |
  | "Satu akta kelahiran atas nama seorang bayi" | Data |
  | "Rata-rata 34 kelahiran per bulan" | Statistik |
- **Line to remember:** "Statistik lahir dari data. Supaya angkanya bisa dipercaya, definisinya harus jelas: apa yang dihitung dan apa yang tidak." [Doc] `modul-01` line 353: a definition sets the boundary and scope of the data.

## 7. Open points for the owner
1. [Proposal] Fictional place name "Kecamatan Sejahtera", or a real kecamatan of Solok Selatan with fictional numbers?
2. [Story] Are the recording rules on screen 4 plausible enough for OPD staff, or would a real data officer object?
3. [Proposal] The screen 1 answer is not scored and not stored, only echoed on screens 1 and 8.
4. [Proposal] Screen 7: is "kirim keduanya dengan penjelasan" the lesson you want, or should the learner pick one number for the meeting?
