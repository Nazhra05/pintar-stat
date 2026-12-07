export const NAV_ITEMS = [
  { key: "beranda", label: "Beranda", mobileLabel: "Beranda", href: "/beranda" },
  { key: "modul", label: "Belajar", mobileLabel: "Belajar", href: "/belajar" },
  { key: "alat-bantu", label: "Alat Kerja", mobileLabel: "Alat Kerja", href: "/alat-bantu" },
  { key: "kesiapan", label: "Kesiapan Tim", mobileLabel: "Kesiapan", href: "/kesiapan" },
] as const;

export type NavItem = (typeof NAV_ITEMS)[number];
export type NavKey = NavItem["key"];

export const SAYA_HREF = "/saya";

const NAV_BY_KEY: Readonly<Record<NavKey, NavItem>> = {
  beranda: NAV_ITEMS[0],
  modul: NAV_ITEMS[1],
  "alat-bantu": NAV_ITEMS[2],
  kesiapan: NAV_ITEMS[3],
};

// Role-aware primary navigation per Section 4.2 of docs/UI_UX_DESIGN_SPEC.md.
export function getNavItemsForRole(roleTier?: number | null): readonly NavItem[] {
  if (roleTier === 1) {
    return [NAV_BY_KEY.beranda, NAV_BY_KEY.modul, NAV_BY_KEY["alat-bantu"]];
  }
  if (roleTier === 5) {
    return [NAV_BY_KEY.beranda, NAV_BY_KEY.kesiapan, NAV_BY_KEY["alat-bantu"]];
  }
  return NAV_ITEMS;
}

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
