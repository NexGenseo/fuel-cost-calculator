import * as React from "react";

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  id: string;
  unitSuffix?: string;
  error?: string;
  hint?: string;
  hideLabel?: boolean;
  labelRight?: React.ReactNode;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      id,
      unitSuffix,
      error,
      hint,
      hideLabel = false,
      labelRight,
      className = "",
      ...props
    },
    ref,
  ) => {
    const errorId = error ? `${id}-error` : undefined;
    const hintId = hint ? `${id}-hint` : undefined;
    const describedBy = [errorId, hintId].filter(Boolean).join(" ") || undefined;

    return (
      <div className="flex flex-col gap-1.5">
        {!hideLabel ? (
          <div className="flex flex-wrap items-center justify-between gap-2">
            <label
              htmlFor={id}
              className="text-[14px] font-medium leading-snug tracking-normal text-[var(--ink)] sm:text-[15px]"
            >
              {label}
            </label>
            {labelRight}
          </div>
        ) : null}
        <div
          className={`flex min-h-[48px] items-center rounded-[var(--r-control)] border bg-[var(--surface)] transition-colors focus-within:border-[var(--accent)] focus-within:outline-2 focus-within:outline-offset-2 focus-within:outline-[var(--accent)] ${
            error ? "border-[var(--high)]" : "border-[var(--line)]"
          }`}
        >
          <input
            ref={ref}
            id={id}
            aria-invalid={Boolean(error)}
            aria-describedby={describedBy}
            className={`tabular-nums w-full bg-transparent px-3.5 py-2.5 text-[16px] font-medium text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none ${className}`}
            {...props}
          />
          {unitSuffix ? (
            <span className="shrink-0 select-none border-s border-[var(--line)] px-3 text-xs font-medium text-[var(--ink-2)]">
              {unitSuffix}
            </span>
          ) : null}
        </div>
        {error ? (
          <p id={errorId} role="alert" className="text-xs font-medium text-[var(--high)]">
            {error}
          </p>
        ) : hint ? (
          <p id={hintId} className="text-xs text-[var(--muted)]">
            {hint}
          </p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";
