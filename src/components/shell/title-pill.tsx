// Emblem file per title, in Kelas order 0 to 8 (FR-11); the title text comes from the database.
const ORDERED_TITLES = [
  { title: "Melek Data", file: "title-0-melek-data" },
  { title: "Penerjemah Kebutuhan", file: "title-1-penerjemah-kebutuhan" },
  { title: "Arsitek Data", file: "title-2-arsitek-data" },
  { title: "Perakit Instrumen", file: "title-3-perakit-instrumen" },
  { title: "Penjelajah Data", file: "title-4-penjelajah-data" },
  { title: "Penjernih Data", file: "title-5-penjernih-data" },
  { title: "Detektif Data", file: "title-6-detektif-data" },
  { title: "Pencerita Data", file: "title-7-pencerita-data" },
  { title: "Nakhoda Data", file: "title-8-nakhoda-data" },
] as const;

const EMBLEMS: Record<string, string> = Object.fromEntries(
  ORDERED_TITLES.map((entry) => [entry.title, entry.file]),
);

export function emblemFor(title: string) {
  const emblem = EMBLEMS[title];
  if (!emblem) throw new Error(`Unknown title: ${title}`);
  return `/icons/${emblem}.svg`;
}

export function targetTitleForKelas(position: number): { title: string; emblem: string } {
  const entry = ORDERED_TITLES[position] ?? ORDERED_TITLES[0];
  return { title: entry.title, emblem: `/icons/${entry.file}.svg` };
}
