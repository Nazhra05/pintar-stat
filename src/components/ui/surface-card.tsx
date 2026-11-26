import type { ReactNode } from "react";

export interface SurfaceCardProps {
  children: ReactNode;
  className?: string;
  padding?: "sm" | "md" | "lg";
  as?: "div" | "section" | "article";
}

const PADDING_CLASSES: Record<NonNullable<SurfaceCardProps["padding"]>, string> = {
  sm: "p-4",
  md: "p-5",
  lg: "p-6",
};

export function SurfaceCard({
  children,
  className = "",
  padding = "md",
  as: Component = "div",
}: SurfaceCardProps) {
  return (
    <Component
      className={[
        "rounded-[var(--radius-lg)] border-[1.5px] border-[var(--border)] bg-[var(--surface)]",
        PADDING_CLASSES[padding],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </Component>
  );
}
