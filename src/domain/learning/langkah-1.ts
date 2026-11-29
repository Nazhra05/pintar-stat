// Kelas 0 Langkah 1 "Satu angka, dua versi": the facts the learner sorts under the office that counts them, so the
// explanation for Pak Sekda answers what, when, and where each birth number counts.
export type Source = "dinkes" | "dukcapil";
export type Aspect = "apa" | "kapan" | "dimana";

export const FACTS = [
  { id: "apa-dinkes", aspect: "apa", source: "dinkes", text: "Bayi yang lahir di puskesmas" },
  { id: "apa-dukcapil", aspect: "apa", source: "dukcapil", text: "Kelahiran yang didaftarkan untuk akta" },
  { id: "kapan-dinkes", aspect: "kapan", source: "dinkes", text: "Menurut tanggal lahir" },
  { id: "kapan-dukcapil", aspect: "kapan", source: "dukcapil", text: "Menurut tanggal didaftarkan" },
  { id: "dimana-dinkes", aspect: "dimana", source: "dinkes", text: "Menurut tempat bersalin" },
  { id: "dimana-dukcapil", aspect: "dimana", source: "dukcapil", text: "Menurut alamat keluarga" },
] as const satisfies readonly { id: string; aspect: Aspect; source: Source; text: string }[];

export type FactId = (typeof FACTS)[number]["id"];

// Complete when every fact sits under the office that counts it; wrong lists the facts placed under the other one.
export function checkPlacement(placed: Partial<Record<FactId, Source>>): { complete: boolean; wrong: FactId[] } {
  const wrong = FACTS.filter((f) => placed[f.id] !== undefined && placed[f.id] !== f.source).map((f) => f.id);
  const complete = wrong.length === 0 && FACTS.every((f) => placed[f.id] === f.source);
  return { complete, wrong };
}
