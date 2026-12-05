import * as React from "react";

export interface StatProps {
  value: string;
  label: string;
  hint?: string;
  highlight?: boolean;
}

export function Stat({ value, label, hint, highlight = false }: StatProps) {
  return (
    <div className="rounded-[var(--r-control)] border border-[var(--line)] bg-[var(--surface)] p-3.5">
      <div
        className={`tabular-nums text-xl font-bold tracking-tight sm:text-2xl ${
          highlight ? "text-[var(--accent)]" : "text-[var(--ink)]"
        }`}
      >
        {value}
      </div>
      <div className="font-mono mt-1 text-[11px] font-medium uppercase tracking-[0.06em] text-[var(--muted)]">
        {label}
      </div>
      {hint ? <div className="mt-0.5 text-xs text-[var(--muted)]">{hint}</div> : null}
    </div>
  );
}
