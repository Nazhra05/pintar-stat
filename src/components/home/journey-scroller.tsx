"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "@/components/home/dv-icons";

// Horizontal card strip with hover arrows (from 153a859); opens centred on the active Langkah
// and each arrow scrolls smoothly by one card width + gap.
export function JourneyScroller({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);

  const scroll = (dir: 1 | -1) => {
    const strip = ref.current;
    const stops = strip?.querySelectorAll<HTMLElement>(".dv-pt");
    if (!strip || !stops || stops.length < 2) return;
    strip.scrollBy({ left: dir * (stops[1].offsetLeft - stops[0].offsetLeft), behavior: "smooth" });
  };

  useEffect(() => {
    const strip = ref.current;
    const focus = strip?.querySelector<HTMLElement>(".dv-pt.is-focus");
    if (!strip || !focus) return;
    strip.scrollLeft = focus.offsetLeft - (strip.clientWidth - focus.offsetWidth) / 2;
  }, []);

  return (
    <div className="dv-strip-wrap">
      <div ref={ref} className="dv-strip">
        {children}
      </div>
      <div className="dv-strip-nav">
        <button type="button" className="dv-strip-btn" aria-label="Geser ke kiri" onClick={() => scroll(-1)}>
          <ChevronLeft size={18} />
        </button>
        <button type="button" className="dv-strip-btn" aria-label="Geser ke kanan" onClick={() => scroll(1)}>
          <ChevronRight size={18} />
        </button>
      </div>
    </div>
  );
}
