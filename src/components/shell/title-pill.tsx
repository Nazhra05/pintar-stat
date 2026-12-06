// Emblem file and 1-line skill summary per title, in Kelas order 0 to 8 (FR-11); the title text comes from the database.
const ORDERED_TITLES = [
  {
    title: "Melek Data",
    file: "title-0-melek-data",
    description:
      "Kenali 8 tahap kerja statistik sektoral (GSBPM), peran OPD bersama Diskominfo dan BPS dalam Satu Data Indonesia (SDI), serta cara mengelola data rutin tanpa kerja ganda.",
  },
  {
    title: "Penerjemah Kebutuhan",
    file: "title-1-penerjemah-kebutuhan",
    description: "Mampu merumuskan kebutuhan data sebelum survei atau kompilasi dimulai.",
  },
  {
    title: "Arsitek Data",
    file: "title-2-arsitek-data",
    description: "Merancang struktur dan definisi data agar selaras lintas unit kerja.",
  },
  {
    title: "Perakit Instrumen",
    file: "title-3-perakit-instrumen",
    description: "Menyusun kuesioner dan formulir pengumpulan data yang jelas dan teruji.",
  },
  {
    title: "Penjelajah Data",
    file: "title-4-penjelajah-data",
    description: "Mengumpulkan dan menelusuri data lapangan secara tertib dan terdokumentasi.",
  },
  {
    title: "Penjernih Data",
    file: "title-5-penjernih-data",
    description: "Memeriksa konsistensi, kelengkapan, dan kebersihan data sebelum diolah.",
  },
  {
    title: "Detektif Data",
    file: "title-6-detektif-data",
    description: "Menganalisis pola dan kejanggalan angka untuk menghasilkan informasi yang sahih.",
  },
  {
    title: "Pencerita Data",
    file: "title-7-pencerita-data",
    description: "Menyajikan hasil statistik menjadi ringkasan dan grafik yang mudah dipahami.",
  },
  {
    title: "Nakhoda Data",
    file: "title-8-nakhoda-data",
    description: "Mengarahkan tata kelola data sektoral yang terpadu dan berkelanjutan di OPD.",
  },
] as const;

export type TitleSummary = {
  title: string;
  emblem: string;
  description: string;
};

const EMBLEMS: Record<string, string> = Object.fromEntries(
  ORDERED_TITLES.map((entry) => [entry.title, entry.file]),
);

export function emblemFor(title: string) {
  const emblem = EMBLEMS[title];
  if (!emblem) throw new Error(`Unknown title: ${title}`);
  return `/icons/${emblem}.svg`;
}

export function targetTitleForKelas(position: number): TitleSummary {
  const entry = ORDERED_TITLES[position] ?? ORDERED_TITLES[0];
  return {
    title: entry.title,
    emblem: `/icons/${entry.file}.svg`,
    description: entry.description,
  };
}

export function titleInfoFor(title: string | null): TitleSummary {
  const entry = ORDERED_TITLES.find((item) => item.title === title) ?? ORDERED_TITLES[0];
  return {
    title: entry.title,
    emblem: `/icons/${entry.file}.svg`,
    description: entry.description,
  };
}
