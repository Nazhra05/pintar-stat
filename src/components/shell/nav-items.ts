export const NAV_ITEMS = [
  { key: "beranda", label: "Beranda", href: "/" },
  { key: "belajar", label: "Belajar", href: "/belajar" },
  { key: "pustaka", label: "Pustaka", href: "/pustaka" },
  { key: "peringkat", label: "Peringkat", href: "/peringkat" },
] as const;

export const SAYA_HREF = "/saya";

export function initialsOf(fullName: string): string {
  return fullName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

// OPD name without the regency suffix every OPD shares.
export function shortOpdName(name: string): string {
  return name.replace(/ Kabupaten Solok Selatan$/, "");
}
