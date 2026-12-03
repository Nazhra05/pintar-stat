// Kelas 0 Langkah 1 "Satu angka, dua versi": three birth cases that reveal why Dinkes (412) and Dukcapil (389)
// differ, plus the meeting recommendation check and the 8 GSBPM phases anchored on Fase 1 (Identifikasi Kebutuhan).
// Grounding (checked 2026-11-29): Dukcapil records a birth where the family is domiciled (UU 24/2013 Pasal 27 ayat 1,
// as cited by dukcapil.kemendagri.go.id), within 60 days, late registration still possible; the health office's live
// births come from puskesmas reports per wilayah kerja, including births found in hospitals (profil kesehatan
// kabupaten). The numbers and Kecamatan X are fictional.
export type Source = "dinkes" | "dukcapil";
export type Bucket = Source | "both";
export type Recommendation = "412" | "389" | "both";

export const CASES = [
  {
    id: "belum-akta",
    text: "Bayi lahir November 2025 di puskesmas Kecamatan X, belum sempat dibuatkan akta.",
    expected: "dinkes",
    hint: "Dinkes mencatat bayi lahir hidup di 2025, sedangkan Dukcapil hanya menghitung yang sudah terbit aktanya.",
  },
  {
    id: "lintas-tahun",
    text: "Bayi lahir Desember 2024, aktanya baru terbit Februari 2025 dengan alamat KK Kecamatan X.",
    expected: "dukcapil",
    hint: "Di Dinkes bayi ini masuk hitungan 2024 (bulan lahir), sedangkan di Dukcapil masuk 2025 (tanggal akta terbit).",
  },
  {
    id: "lengkap",
    text: "Bayi lahir Mei 2025 dari ibu berdomisili dan ber-KK di Kecamatan X, aktanya terbit Juni 2025.",
    expected: "both",
    hint: "Lahir di 2025, tinggal dan ber-KK di Kecamatan X, serta aktanya terbit di 2025 sehingga masuk kedua angka.",
  },
] as const satisfies readonly { id: string; text: string; expected: Bucket; hint: string }[];

export type CaseId = (typeof CASES)[number]["id"];

/** Complete when every case is placed in its expected bucket; wrong lists mismatched cases. */
export function checkCases(answers: Partial<Record<CaseId, Bucket>>): { complete: boolean; wrong: CaseId[] } {
  const wrong = CASES.filter((c) => answers[c.id] !== undefined && answers[c.id] !== c.expected).map((c) => c.id);
  const complete = wrong.length === 0 && CASES.every((c) => answers[c.id] === c.expected);
  return { complete, wrong };
}

/** Evaluates whether the chosen number fits the posyandu & newborn service allocation need. */
export function evaluateRecommendation(choice: Recommendation): { fitsNeed: boolean; key: Recommendation } {
  return { fitsNeed: choice === "412", key: choice };
}

export const GSBPM_PHASES = [
  "Identifikasi Kebutuhan",
  "Perancangan",
  "Pembangunan",
  "Pengumpulan",
  "Proses",
  "Analisis",
  "Diseminasi",
  "Evaluasi",
] as const;
