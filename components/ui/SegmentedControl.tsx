"use client";

import * as React from "react";

export interface SegmentedOption<T extends string> {
  value: T;
  label: string;
}

export interface SegmentedControlProps<T extends string> {
  options: ReadonlyArray<SegmentedOption<T>>;
  value: T;
  onChange: (value: T) => void;
  ariaLabel: string;
  size?: "sm" | "md";
  variant?: "default" | "cost";
  className?: string;
}

export function SegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  size = "md",
  variant = "default",
  className = "",
}: SegmentedControlProps<T>) {
  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const currentIndex = options.findIndex((o) => o.value === value);
    if (currentIndex === -1) return;

    if (e.key === "ArrowRight" || e.key === "ArrowDown") {
      e.preventDefault();
      const next = options[(currentIndex + 1) % options.length];
      if (next) onChange(next.value);
    } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
      e.preventDefault();
      const prev = options[(currentIndex - 1 + options.length) % options.length];
      if (prev) onChange(prev.value);
    }
  };

  if (variant === "cost") {
    return (
      <div
        role="radiogroup"
        aria-label={ariaLabel}
        onKeyDown={handleKeyDown}
        className={`inline-flex min-h-[44px] max-w-full items-center gap-1 overflow-x-auto rounded-[10px] border border-[var(--calc-input-border)] bg-[var(--calc-result-bg)] p-1 touch-pan-x ${className}`}
      >
        {options.map((opt) => {
          const selected = opt.value === value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={selected}
              onClick={() => onChange(opt.value)}
              className={`min-h-[36px] shrink-0 cursor-pointer whitespace-nowrap rounded-[8px] px-2.5 py-1 text-[13px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--calc-brand-violet)] ${
                selected
                  ? "bg-[var(--calc-brand-violet)] text-white"
                  : "text-[var(--calc-muted)] hover:text-[var(--calc-ink)]"
              }`}
            >
              {opt.label}
            </button>
          );
        })}
      </div>
    );
  }

  const pad =
    size === "sm" ? "px-2.5 py-1 text-xs min-h-[32px]" : "px-3 py-1.5 text-xs min-h-[36px]";

  return (
    <div
      role="radiogroup"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      className={`inline-flex max-w-full items-center gap-0.5 overflow-x-auto rounded-[var(--r-pill)] border border-[var(--line)] bg-[var(--surface-2)] p-0.5 touch-pan-x ${className}`}
    >
      {options.map((opt) => {
        const selected = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="radio"
            aria-checked={selected}
            onClick={() => onChange(opt.value)}
            className={`shrink-0 cursor-pointer whitespace-nowrap rounded-[var(--r-pill)] font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent)] ${pad} ${
              selected
                ? "bg-[var(--ink)] text-[var(--surface)]"
                : "text-[var(--ink-2)] hover:text-[var(--ink)]"
            }`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}
