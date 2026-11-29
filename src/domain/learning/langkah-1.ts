// Kelas 0 Langkah 1 "Satu angka, dua versi": the facts the learner sorts under the office that counts them, so the
// explanation for Pak Sekda answers what, when, and where each birth number counts.
// Grounding (checked 2026-11-29): Dukcapil records a birth where the family is domiciled (UU 24/2013 Pasal 27 ayat 1,
// as cited by dukcapil.kemendagri.go.id), within 60 days, late registration still possible; the health office's live
// births come from puskesmas reports per wilayah kerja, including births found in hospitals (profil kesehatan
// kabupaten). The numbers and Kecamatan X are fictional.
export type Source = "dinkes" | "dukcapil";
export type Aspect = "apa" | "kapan" | "dimana";

export const FACTS = [
  { id: "apa-dinkes", aspect: "apa", source: "dinkes", text: "Bayi lahir hidup yang dilaporkan puskesmas" },
  { id: "apa-dukcapil", aspect: "apa", source: "dukcapil", text: "Kelahiran yang sudah dibuatkan akta" },
  { id: "kapan-dinkes", aspect: "kapan", source: "dinkes", text: "Menurut bulan bayi lahir" },
  { id: "kapan-dukcapil", aspect: "kapan", source: "dukcapil", text: "Menurut tanggal akta terbit" },
  { id: "dimana-dinkes", aspect: "dimana", source: "dinkes", text: "Menurut tempat tinggal ibu" },
  { id: "dimana-dukcapil", aspect: "dimana", source: "dukcapil", text: "Menurut alamat di Kartu Keluarga" },
] as const satisfies readonly { id: string; aspect: Aspect; source: Source; text: string }[];

export type FactId = (typeof FACTS)[number]["id"];

// Complete when every fact sits under the office that counts it; wrong lists the facts placed under the other one.
export function checkPlacement(placed: Partial<Record<FactId, Source>>): { complete: boolean; wrong: FactId[] } {
  const wrong = FACTS.filter((f) => placed[f.id] !== undefined && placed[f.id] !== f.source).map((f) => f.id);
  const complete = wrong.length === 0 && FACTS.every((f) => placed[f.id] === f.source);
  return { complete, wrong };
}
