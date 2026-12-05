"use client";

import * as React from "react";
import { Bell, Info, X } from "lucide-react";

export interface NoticeAndHowItWorksProps {
  howItWorksText?: string;
}

export function NoticeAndHowItWorks({
  howItWorksText = "Enter distance and fuel used to see L/100km, km/L, MPG (US), and MPG (UK) side by side, or switch tabs for Trip Cost, Fuel Range, and Compare Cars.",
}: NoticeAndHowItWorksProps) {
  const [dismissed, setDismissed] = React.useState(false);

  React.useEffect(() => {
    if (window.sessionStorage.getItem("fm-notice-dismissed") === "1") {
      setDismissed(true);
    }
  }, []);

  const handleDismiss = () => {
    setDismissed(true);
    window.sessionStorage.setItem("fm-notice-dismissed", "1");
  };

  return (
    <div className="container-app space-y-4 pb-5">
      {!dismissed ? (
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-[14px] border border-[var(--line)] bg-[var(--surface)] px-4 py-3 shadow-[var(--shadow-card)]">
          <div className="flex items-center gap-2.5 text-xs font-medium text-[var(--ink-2)] sm:text-sm">
            <Bell className="h-4 w-4 shrink-0 text-[var(--average)]" aria-hidden="true" />
            <span>
              Calculations run locally in your browser. Bookmark or share your URL hash anytime.
            </span>
          </div>
          <div className="flex items-center gap-2">
            <a
              href="#calculator"
              className="rounded-[var(--r-pill)] bg-[var(--surface-2)] px-3.5 py-1.5 text-xs font-bold text-[var(--accent)] transition hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
            >
              Open Calculator
            </a>
            <button
              type="button"
              onClick={handleDismiss}
              aria-label="Dismiss notice"
              className="cursor-pointer rounded-full p-1 text-[var(--muted)] hover:bg-[var(--surface-2)] hover:text-[var(--ink)]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}

      <div className="flex items-start gap-3.5 rounded-[18px] border border-[var(--line)] bg-[var(--surface-2)]/70 px-5 py-4">
        <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--accent)] text-[var(--accent-ink)]">
          <Info className="h-4 w-4" aria-hidden="true" />
        </div>
        <div className="space-y-0.5">
          <div className="text-xs font-extrabold uppercase tracking-wider text-[var(--accent)]">
            How it works
          </div>
          <p className="text-sm text-[var(--ink-2)]">{howItWorksText}</p>
        </div>
      </div>
    </div>
  );
}
