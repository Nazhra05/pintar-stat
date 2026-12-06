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

export const ChevronUp = ({ size = 18, width = 2.2 }: P) => (
  <Icon size={size} width={width}>
    <path d="M6.2 14.6 12 8.8l5.8 5.8" />
  </Icon>
);

export const ChevronDown = ({ size = 18, width = 2.2 }: P) => (
  <Icon size={size} width={width}>
    <path d="M6.2 9.4 12 15.2l5.8-5.8" />
  </Icon>
);

export const CheckIcon = ({ size = 14, width = 2.6 }: P) => (
  <Icon size={size} width={width}>
    <path d="m5.5 12.6 4.2 4.2 8.8-9.2" />
  </Icon>
);

export const ArrowRight = ({ size = 16, width = 2.2 }: P) => (
  <Icon size={size} width={width}>
    <path d="M5 12h14m-5.5-5.5L19 12l-5.5 5.5" />
  </Icon>
);

export const ArrowUpRight = ({ size = 16, width = 2.2 }: P) => (
  <Icon size={size} width={width}>
    <path d="M7.2 16.8 16.6 7.4M9 7.2h7.8V15" />
  </Icon>
);

export const LockIcon = ({ size = 11, width = 2.4 }: P) => (
  <Icon size={size} width={width}>
    <rect x="5" y="11" width="14" height="9" rx="2.5" />
    <path d="M8.5 11V8a3.5 3.5 0 0 1 7 0v3" />
  </Icon>
);
