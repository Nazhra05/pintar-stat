"use client";

import { type HTMLMotionProps, motion, useReducedMotion } from "motion/react";
import type { ReactNode } from "react";
import { tactilePress } from "@/components/motion/presets";

export type TactileButtonVariant = "primary" | "secondary" | "ghost" | "correct";
export type TactileButtonSize = "sm" | "md" | "lg";

export interface TactileButtonProps
  extends Omit<HTMLMotionProps<"button">, "children"> {
  children: ReactNode;
  variant?: TactileButtonVariant;
  size?: TactileButtonSize;
}

const VARIANT_CLASSES: Record<TactileButtonVariant, string> = {
  primary: [
    "bg-[var(--accent)] text-white border-2 border-[var(--accent-deep)]",
    "shadow-[0_4px_0_var(--accent-deep)]",
    "hover:bg-[var(--accent-hover)]",
    "enabled:active:shadow-[0_1px_0_var(--accent-deep)]",
  ].join(" "),
  secondary: [
    "bg-[var(--surface)] text-[var(--ink)] border-2 border-[var(--border-strong)]",
    "shadow-[0_4px_0_var(--border-strong)]",
    "hover:bg-[var(--bg-subtle)]",
    "enabled:active:shadow-[0_1px_0_var(--border-strong)]",
  ].join(" "),
  correct: [
    "bg-[var(--correct)] text-white border-2 border-[var(--correct-deep)]",
    "shadow-[0_4px_0_var(--correct-deep)]",
    "hover:brightness-95",
    "enabled:active:shadow-[0_1px_0_var(--correct-deep)]",
  ].join(" "),
  ghost: [
    "bg-transparent text-[var(--ink-secondary)] border-2 border-transparent",
    "hover:bg-[var(--surface-muted)] hover:text-[var(--ink)]",
  ].join(" "),
};

const SIZE_CLASSES: Record<TactileButtonSize, string> = {
  sm: "min-h-[44px] px-4 text-[14px] leading-[1.3]",
  md: "min-h-[46px] px-5 text-[15px] leading-[1.3]",
  lg: "min-h-[52px] px-6 text-[16px] leading-[1.3]",
};

export function TactileButton({
  children,
  variant = "primary",
  size = "md",
  className = "",
  disabled = false,
  type = "button",
  ...props
}: TactileButtonProps) {
  const shouldReduceMotion = useReducedMotion();

  return (
    <motion.button
      type={type}
      disabled={disabled}
      whileTap={
        disabled || shouldReduceMotion
          ? undefined
          : { y: variant === "ghost" ? 1 : 3 }
      }
      transition={shouldReduceMotion ? { duration: 0 } : tactilePress}
      className={[
        "focus-ring inline-flex items-center justify-center gap-2 rounded-[var(--radius-md)] font-bold select-none",
        "transition-colors duration-150",
        "disabled:cursor-not-allowed disabled:opacity-55",
        VARIANT_CLASSES[variant],
        SIZE_CLASSES[size],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...props}
    >
      {children}
    </motion.button>
  );
}
