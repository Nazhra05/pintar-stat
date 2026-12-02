"use client";

import { useCallback, useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronDown, ChevronUp } from "@/components/home/dv-icons";

// Vertical card scroller with hidden native scrollbar and clean up/down controls;
// keeps the active Langkah visible on mount and scrolls smoothly by one card row.
export function JourneyScroller({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(false);

  const sync = useCallback(() => {
    const scroller = ref.current;
    if (!scroller) return;
    const top = scroller.scrollTop;
    const maxScroll = scroller.scrollHeight - scroller.clientHeight;
    setCanPrev(top > 6);
    setCanNext(maxScroll - top > 6);
  }, []);

  const scroll = (dir: 1 | -1) => {
    const scroller = ref.current;
    if (!scroller) return;
    const stops = scroller.querySelectorAll<HTMLElement>(".dv-pt");
    let step = Math.round(scroller.clientHeight * 0.5);
    if (stops.length >= 2) {
      const firstTop = stops[0].offsetTop;
      for (let i = 1; i < stops.length; i++) {
        const diff = stops[i].offsetTop - firstTop;
        if (diff > 4) {
          step = diff;
          break;
        }
      }
    }
    scroller.scrollBy({ top: dir * step, behavior: "smooth" });
  };

  useEffect(() => {
    const scroller = ref.current;
    if (!scroller) return;

    const focus = scroller.querySelector<HTMLElement>(".dv-pt.is-focus");
    if (focus) {
      const padTop = parseFloat(getComputedStyle(scroller).paddingTop) || 8;
      const bottom = focus.offsetTop + focus.offsetHeight;
      if (bottom > scroller.clientHeight - 10) {
        scroller.scrollTop = Math.max(0, focus.offsetTop - padTop);
      }
    }

    sync();

    scroller.addEventListener("scroll", sync, { passive: true });
    const ro = new ResizeObserver(sync);
    ro.observe(scroller);
    if (scroller.firstElementChild) {
      ro.observe(scroller.firstElementChild);
    }

    return () => {
      scroller.removeEventListener("scroll", sync);
      ro.disconnect();
    };
  }, [sync]);

  return (
    <div className="dv-vscroll-wrap">
      <div ref={ref} className="dv-vscroll" tabIndex={0} aria-label="Daftar langkah">
        {children}
      </div>
      <button
        type="button"
        className={`dv-vscroll-btn is-up${canPrev ? " is-visible" : ""}`}
        aria-label="Geser ke atas"
        disabled={!canPrev}
        tabIndex={canPrev ? 0 : -1}
        onClick={() => scroll(-1)}
      >
        <ChevronUp size={18} width={2.2} />
      </button>
      <button
        type="button"
        className={`dv-vscroll-btn is-down${canNext ? " is-visible" : ""}`}
        aria-label="Geser ke bawah"
        disabled={!canNext}
        tabIndex={canNext ? 0 : -1}
        onClick={() => scroll(1)}
      >
        <ChevronDown size={18} width={2.2} />
      </button>
    </div>
  );
}
