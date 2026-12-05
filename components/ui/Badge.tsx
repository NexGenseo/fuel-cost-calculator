import * as React from "react";

export type BadgeTone = "good" | "average" | "high" | "info" | "primary" | "neutral";

export interface BadgeProps {
  tone?: BadgeTone;
  children: React.ReactNode;
  icon?: React.ReactNode;
  size?: "sm" | "md";
  className?: string;
}

const DOT_COLOR: Record<BadgeTone, string> = {
  good: "bg-[var(--good)]",
  average: "bg-[var(--average)]",
  high: "bg-[var(--high)]",
  info: "bg-[var(--ink-2)]",
  primary: "bg-[var(--accent)]",
  neutral: "bg-[var(--muted)]",
};

const TEXT_COLOR: Record<BadgeTone, string> = {
  good: "text-[var(--good)]",
  average: "text-[var(--average)]",
  high: "text-[var(--high)]",
  info: "text-[var(--ink-2)]",
  primary: "text-[var(--accent)]",
  neutral: "text-[var(--muted)]",
};

export function Badge({
  tone = "neutral",
  children,
  icon,
  size = "sm",
  className = "",
}: BadgeProps) {
  const sizeClass = size === "md" ? "px-2.5 py-1 text-xs" : "px-2 py-0.5 text-[11px]";
  return (
    <span
      className={`font-mono inline-flex items-center gap-1.5 rounded-[var(--r-control)] border border-[var(--line)] bg-[var(--surface)] font-semibold uppercase tracking-[0.06em] ${sizeClass} ${TEXT_COLOR[tone]} ${className}`}
    >
      <span className={`h-1.5 w-1.5 rounded-full ${DOT_COLOR[tone]}`} aria-hidden="true" />
      {icon}
      {children}
    </span>
  );
}
