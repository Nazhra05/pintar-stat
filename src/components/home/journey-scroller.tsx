"use client";

import { useEffect, useRef, type ReactNode } from "react";

// Vertical card scroller for Beranda Langkah cards; keeps the active Langkah visible on mount.
export function JourneyScroller({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const scroller = ref.current;
    const focus = scroller?.querySelector<HTMLElement>(".dv-pt.is-focus");
    if (!scroller || !focus) return;
    const top = focus.offsetTop - 8;
    if (top > 0) {
      scroller.scrollTop = top;
    }
  }, []);

  return (
    <div ref={ref} className="dv-vscroll" tabIndex={0} aria-label="Daftar langkah">
      {children}
    </div>
  );
}
