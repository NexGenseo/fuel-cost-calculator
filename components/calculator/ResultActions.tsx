"use client";

import * as React from "react";
import { ChevronDown, Copy, Link2, Printer } from "lucide-react";

export interface ResultActionsProps {
  formulaText: string;
  onCopyLink: () => void;
  onCopySummary: () => void;
  onPrint: () => void;
  variant?: "default" | "cost";
}

export function ResultActions({
  formulaText,
  onCopyLink,
  onCopySummary,
  onPrint,
  variant = "default",
}: ResultActionsProps) {
  const [showFormula, setShowFormula] = React.useState(false);

  if (variant === "cost") {
    return (
      <div className="space-y-2 border-t border-[var(--calc-divider)] pt-3">
        <div>
          <button
            type="button"
            aria-expanded={showFormula}
            onClick={() => setShowFormula((s) => !s)}
            className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-[var(--calc-muted)] transition hover:text-[var(--calc-ink)]"
          >
            <span>How it is worked out</span>
            <ChevronDown
              className={`h-3.5 w-3.5 transition-transform ${showFormula ? "rotate-180" : ""}`}
              aria-hidden="true"
            />
          </button>
          {showFormula ? (
            <p className="mt-1.5 rounded-[8px] border border-[var(--calc-divider)] bg-[var(--calc-card-bg)] px-3 py-2 text-[13px] font-medium text-[var(--calc-ink)]">
              {formulaText}
            </p>
          ) : null}
        </div>

        <div className="no-print flex flex-wrap items-center gap-2 text-[13px] font-semibold">
          <button
            type="button"
            onClick={onCopyLink}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[8px] px-2.5 text-[var(--calc-ink)] transition hover:bg-[var(--calc-card-bg)] hover:text-[var(--calc-brand-violet)] active:scale-[0.98]"
          >
            <Link2 className="h-4 w-4" aria-hidden="true" />
            Copy link
          </button>
          <button
            type="button"
            onClick={onCopySummary}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[8px] px-2.5 text-[var(--calc-ink)] transition hover:bg-[var(--calc-card-bg)] hover:text-[var(--calc-brand-violet)] active:scale-[0.98]"
          >
            <Copy className="h-4 w-4" aria-hidden="true" />
            Copy summary
          </button>
          <button
            type="button"
            onClick={onPrint}
            className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-[8px] px-2.5 text-[var(--calc-ink)] transition hover:bg-[var(--calc-card-bg)] hover:text-[var(--calc-brand-violet)] active:scale-[0.98]"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            Print / PDF
          </button>
        </div>
      </div>
    );
  }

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
