import type { ReactNode } from "react";

// Line icons for the Beranda dashboard, drawn on a 24-unit grid.
function Icon({ size, width = 1.8, children }: { size: number; width?: number; children: ReactNode }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

type P = { size?: number; width?: number };

export const ChevronLeft = ({ size = 17, width }: P) => (
  <Icon size={size} width={width}>
    <path d="M14.6 6.2 8.8 12l5.8 5.8" />
  </Icon>
);

export const ChevronRight = ({ size = 17, width }: P) => (
  <Icon size={size} width={width}>
    <path d="M9.4 6.2 15.2 12l-5.8 5.8" />
  </Icon>
);

export const ArrowUpRight = ({ size = 16, width = 2.2 }: P) => (
  <Icon size={size} width={width}>
    <path d="M7.2 16.8 16.6 7.4M9 7.2h7.8V15" />
  </Icon>
);

export const ArrowRight = ({ size = 15, width }: P) => (
  <Icon size={size} width={width}>
    <path d="M4.8 12h14m-5.4-5.6L19 12l-5.6 5.6" />
  </Icon>
);

export const Play = ({ size = 20 }: P) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M8.2 5.6c0-.8.9-1.3 1.6-.9l9.3 5.9c.7.4.7 1.4 0 1.8l-9.3 5.9c-.7.4-1.6-.1-1.6-.9V5.6Z" />
  </svg>
);

export const Stairs = ({ size = 17, width = 2 }: P) => (
  <Icon size={size} width={width}>
    <path d="M3.8 19.6h4.6v-4.4h4.4v-4.4h4.4V6.4h3" />
  </Icon>
);

export const Building = ({ size = 17, width = 2 }: P) => (
  <Icon size={size} width={width}>
    <path d="M3.6 20h16.8M5.4 20V9.6L12 5l6.6 4.6V20M9.6 20v-5h4.8v5" />
  </Icon>
);

export const CalendarIcon = ({ size = 17, width = 2 }: P) => (
  <Icon size={size} width={width}>
    <rect x="4.2" y="5.6" width="15.6" height="14.4" rx="3" />
    <path d="M4.2 10.2h15.6M8.6 3.6v3.6m6.8-3.6v3.6" />
  </Icon>
);

export const Medal = ({ size = 17, width = 2 }: P) => (
  <Icon size={size} width={width}>
    <circle cx="12" cy="9.4" r="5.4" />
    <path d="m9 14 -1.6 6.4 4.6-2.4 4.6 2.4L15 14" />
  </Icon>
);

export const Check = ({ size = 18, width }: P) => (
  <Icon size={size} width={width}>
    <path d="m5.4 12.6 4.2 4.2 9-9.4" />
  </Icon>
);

export const Flag = ({ size = 18, width }: P) => (
  <Icon size={size} width={width}>
    <path d="M5.8 20.4V4.4m0 .8h10.6l-2.2 4.2 2.2 4.2H5.8" />
  </Icon>
);

export const Up = ({ size = 12 }: P) => (
  <Icon size={size} width={2.4}>
    <path d="M12 18.4V5.8M6.6 11.2 12 5.8l5.4 5.4" />
  </Icon>
);
