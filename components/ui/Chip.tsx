import * as React from "react";

export interface ChipProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  selected?: boolean;
  interactive?: boolean;
  icon?: React.ReactNode;
}

export function Chip({
  selected = false,
  interactive = false,
  icon,
  children,
  className = "",
  ...props
}: ChipProps) {
  const base =
    "font-mono inline-flex items-center gap-1.5 rounded-[var(--r-control)] border px-2.5 py-1 text-xs font-medium transition-colors duration-150";

  if (!interactive) {
    return (
      <span
        className={`${base} border-[var(--line)] bg-[var(--surface)] text-[var(--ink-2)] ${className}`}
      >
        {icon}
        {children}
      </span>
    );
  }

  return (
    <button
      type="button"
      aria-pressed={selected}
      className={`${base} min-h-[36px] cursor-pointer transition-[transform,colors] duration-150 ${
        selected
          ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
          : "border-[var(--line)] bg-[var(--surface)] text-[var(--ink)] hover:-translate-y-px hover:border-[var(--accent)]"
      } ${className}`}
      {...props}
    >
      {icon}
      {children}
    </button>
  );
}
