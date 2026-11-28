"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "@/components/home/dv-icons";

const STEP = 254; // one board (236) plus the gap (18)

// Horizontal strip of Langkah boards with hover arrows; brings the current Langkah into view on open.
export function BoardsScroller({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const scroll = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * STEP, behavior: "smooth" });

  useEffect(() => {
    const strip = ref.current;
    const current = strip?.querySelector<HTMLElement>(".dv-board--current");
    if (!strip || !current) return;
    const left = current.offsetLeft - strip.offsetLeft;
    // Only when the current Langkah sits outside the visible part (64px right padding is faded out).
    if (left + current.offsetWidth > strip.clientWidth - 64) strip.scrollLeft = Math.max(0, left - STEP - 4);
  }, []);

  return (
    <section className="dv-boards-wrap" aria-label="Langkah di Kelas ini">
      <div ref={ref} className="dv-boards">
        {children}
      </div>
      <div className="dv-boards-nav">
        <button type="button" className="dv-icon-btn" aria-label="Geser ke kiri" onClick={() => scroll(-1)}>
          <ChevronLeft size={18} />
        </button>
        <button type="button" className="dv-icon-btn" aria-label="Geser ke kanan" onClick={() => scroll(1)}>
          <ChevronRight size={18} />
        </button>
      </div>
    </section>
  );
}
