import Image from "next/image";

// Emblem file per title, in Kelas order 0 to 8 (FR-11, DESIGN.md 4.3); the title text comes from the database.
const EMBLEMS: Record<string, string> = {
  "Melek Data": "title-0-melek-data",
  "Penerjemah Kebutuhan": "title-1-penerjemah-kebutuhan",
  "Arsitek Data": "title-2-arsitek-data",
  "Perakit Instrumen": "title-3-perakit-instrumen",
  "Penjelajah Data": "title-4-penjelajah-data",
  "Penjernih Data": "title-5-penjernih-data",
  "Detektif Data": "title-6-detektif-data",
  "Pencerita Data": "title-7-pencerita-data",
  "Nakhoda Data": "title-8-nakhoda-data",
};

export function emblemFor(title: string) {
  const emblem = EMBLEMS[title];
  if (!emblem) throw new Error(`Unknown title: ${title}`);
  return `/icons/${emblem}.svg`;
}

// The title a Kelas awards, by Kelas position (FR-11 order).
export function titleForKelas(position: number) {
  const title = Object.keys(EMBLEMS)[position];
  if (!title) throw new Error(`No title for Kelas ${position}`);
  return title;
}

export function TitlePill({ title, tone }: { title: string; tone: "card" | "sky" }) {
  return (
    <span className={`title-pill title-pill--${tone}`}>
      <Image src={emblemFor(title)} alt="" width={24} height={24} unoptimized />
      <span>{title}</span>
    </span>
  );
}
