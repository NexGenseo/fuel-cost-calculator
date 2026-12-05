import * as React from "react";

export type CalloutVariant = "tip" | "note" | "warning" | "highlight";

export interface CalloutProps {
  variant?: CalloutVariant;
  title: string;
  children: React.ReactNode;
  className?: string;
}

const BORDER_COLOR: Record<CalloutVariant, string> = {
  tip: "border-s-[var(--good)]",
  note: "border-s-[var(--line)]",
  warning: "border-s-[var(--average)]",
  highlight: "border-s-[var(--accent)]",
};

const TITLE_COLOR: Record<CalloutVariant, string> = {
  tip: "text-[var(--good)]",
  note: "text-[var(--ink)]",
  warning: "text-[var(--average)]",
  highlight: "text-[var(--accent)]",
};

export function Callout({
  variant = "note",
  title,
  children,
  className = "",
}: CalloutProps) {
  return (
    <div
      className={`border-s-[3px] py-1 ps-4 ${BORDER_COLOR[variant]} ${className}`}
    >
      <div className={`font-mono text-xs font-semibold uppercase tracking-[0.06em] ${TITLE_COLOR[variant]}`}>
        {title}
      </div>
      <div className="mt-1 text-sm leading-relaxed text-[var(--ink-2)]">{children}</div>
    </div>
  );
}
