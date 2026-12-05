"use client";

import * as React from "react";
import { ChevronDown, Copy, Link2, Printer } from "lucide-react";

export interface ResultActionsProps {
  formulaText: string;
  onCopyLink: () => void;
  onCopySummary: () => void;
  onPrint: () => void;
}

export function ResultActions({
  formulaText,
  onCopyLink,
  onCopySummary,
  onPrint,
}: ResultActionsProps) {
  const [showFormula, setShowFormula] = React.useState(false);

  return (
    <div className="space-y-2.5 border-t border-[var(--display-line)] pt-3">
      <div>
        <button
          type="button"
          aria-expanded={showFormula}
          onClick={() => setShowFormula((s) => !s)}
          className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[var(--display-muted)] transition hover:text-[var(--display-ink)]"
        >
          <span>How it is worked out</span>
          <ChevronDown
            className={`h-3.5 w-3.5 transition-transform ${showFormula ? "rotate-180" : ""}`}
            aria-hidden="true"
          />
        </button>
        {showFormula ? (
          <p className="font-mono mt-1.5 rounded-[var(--r-control)] bg-white/5 px-3 py-2 text-xs text-[var(--display-ink)]">
            {formulaText}
          </p>
        ) : null}
      </div>

      <div className="no-print flex flex-wrap items-center gap-4 text-xs font-semibold">
        <button
          type="button"
          onClick={onCopyLink}
          className="inline-flex cursor-pointer items-center gap-1.5 text-[var(--display-muted)] transition hover:text-[var(--accent)]"
        >
          <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
          Copy link
        </button>
        <button
          type="button"
          onClick={onCopySummary}
          className="inline-flex cursor-pointer items-center gap-1.5 text-[var(--display-muted)] transition hover:text-[var(--accent)]"
        >
          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
          Copy summary
        </button>
        <button
          type="button"
          onClick={onPrint}
          className="inline-flex cursor-pointer items-center gap-1.5 text-[var(--display-muted)] transition hover:text-[var(--accent)]"
        >
          <Printer className="h-3.5 w-3.5" aria-hidden="true" />
          Print / PDF
        </button>
      </div>
    </div>
  );
}
