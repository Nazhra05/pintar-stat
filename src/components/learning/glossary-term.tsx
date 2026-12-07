"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { GLOSSARY_TERMS } from "@/domain/curriculum/registry";
import type { GlossaryTerm } from "@/domain/curriculum/types";
import "./learning-ui.css";

/**
 * Looks up an official DEC-016 plain-Indonesian glossary entry by term_id or term/acronym.
 */
export function lookupGlossaryTerm(termOrId: string): GlossaryTerm | undefined {
  const query = termOrId.trim().toLowerCase();
  if (!query) return undefined;

  const byId = GLOSSARY_TERMS.find((entry) => entry.term_id.toLowerCase() === query);
  if (byId) return byId;

  const byExactTerm = GLOSSARY_TERMS.find((entry) => entry.term.toLowerCase() === query);
  if (byExactTerm) return byExactTerm;

  return GLOSSARY_TERMS.find((entry) => {
    const lowerTerm = entry.term.toLowerCase();
    return (
      lowerTerm.includes(`(${query})`) ||
      lowerTerm.startsWith(`${query} `) ||
      lowerTerm.includes(query)
    );
  });
}

export interface GlossaryTermTriggerProps {
  termId?: string;
  term?: string;
  children?: ReactNode;
  className?: string;
}

export function GlossaryTermTrigger({
  termId,
  term,
  children,
  className,
}: GlossaryTermTriggerProps) {
  const [open, setOpen] = useState(false);
  const wrapRef = useRef<HTMLSpanElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const dialogId = useId();
  const titleId = useId();

  const lookupKey = termId ?? term ?? "";
  const entry = lookupKey ? lookupGlossaryTerm(lookupKey) : undefined;
  const label = children ?? entry?.term ?? term ?? termId ?? "";

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }

    function handlePointerDown(event: PointerEvent) {
      if (wrapRef.current && !wrapRef.current.contains(event.target as Node)) {
        setOpen(false);
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    document.addEventListener("pointerdown", handlePointerDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.removeEventListener("pointerdown", handlePointerDown);
    };
  }, [open]);

  if (!entry) {
    return <span className={className}>{label}</span>;
  }

  return (
    <span ref={wrapRef} className={`lui-glossary-wrap${className ? ` ${className}` : ""}`}>
      <button
        ref={triggerRef}
        type="button"
        className="lui-glossary-trigger"
        aria-expanded={open}
        aria-haspopup="dialog"
        aria-controls={open ? dialogId : undefined}
        onClick={() => setOpen((prev) => !prev)}
      >
        <span>{label}</span>
      </button>

      {open ? (
        <>
          <button
            type="button"
            className="lui-glossary-backdrop"
            aria-label="Tutup panel istilah"
            tabIndex={-1}
            onClick={() => setOpen(false)}
          />
          <div
            id={dialogId}
            role="dialog"
            aria-labelledby={titleId}
            className="lui-glossary-popover"
          >
            <div className="lui-glossary-head">
              <strong id={titleId} className="lui-glossary-term">
                {entry.term}
              </strong>
              <button
                type="button"
                className="lui-glossary-close"
                aria-label="Tutup definisi istilah"
                onClick={() => {
                  setOpen(false);
                  triggerRef.current?.focus();
                }}
              >
                Tutup
              </button>
            </div>
            <p className="lui-glossary-desc">{entry.plain_gloss_id}</p>
            <p className="lui-glossary-source">Dasar: {entry.regulatory_source}</p>
          </div>
        </>
      ) : null}
    </span>
  );
}
