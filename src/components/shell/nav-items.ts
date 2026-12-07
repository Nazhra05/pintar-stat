export const NAV_ITEMS = [
  { key: "beranda", label: "Beranda", href: "/" },
  { key: "modul", label: "Modul", href: "/belajar" },
  { key: "alat-bantu", label: "Alat Bantu", href: "/alat-bantu" },
  { key: "kesiapan", label: "Kesiapan", href: "/kesiapan" },
] as const;

export type NavKey = (typeof NAV_ITEMS)[number]["key"];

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
