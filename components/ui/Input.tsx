import * as React from "react";
import { AlertCircle, AlertTriangle } from "lucide-react";

export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  id: string;
  unitSuffix?: string;
  error?: string;
  warning?: string;
  hint?: React.ReactNode;
  hideLabel?: boolean;
  labelRight?: React.ReactNode;
  variant?: "default" | "cost";
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      label,
      id,
      unitSuffix,
      error,
      warning,
      hint,
      hideLabel = false,
      labelRight,
      variant = "default",
      className = "",
      ...props
    },
    ref,
  ) => {
    const errorId = error ? `${id}-error` : undefined;
    const warningId = !error && warning ? `${id}-warning` : undefined;
    const hintId = hint ? `${id}-hint` : undefined;
    const describedBy = [errorId, warningId, hintId].filter(Boolean).join(" ") || undefined;

    if (variant === "cost") {
      return (
        <div className="flex flex-col gap-1.5">
          {!hideLabel ? (
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label
                htmlFor={id}
                className="text-[14px] font-semibold leading-snug tracking-normal text-[var(--calc-ink)]"
              >
                {label}
              </label>
              {labelRight}
            </div>
          ) : null}
          <div
            className={`flex min-h-[48px] items-center rounded-[var(--calc-input-radius)] border-[1.5px] bg-[var(--calc-input-bg)] transition-colors focus-within:border-[var(--calc-brand-violet)] focus-within:ring-2 focus-within:ring-[var(--calc-brand-violet)] ${
              error ? "border-[var(--calc-error)]" : "border-[var(--calc-input-border)]"
            }`}
          >
            <input
              ref={ref}
              id={id}
              aria-invalid={Boolean(error)}
              aria-describedby={describedBy}
              className={`tabular-nums w-full bg-transparent px-3.5 py-2.5 text-[16px] font-medium text-[var(--calc-ink)] placeholder:text-[var(--calc-muted)] focus:outline-none ${className}`}
              {...props}
            />
            {unitSuffix ? (
              <span className="shrink-0 select-none border-s border-[var(--calc-divider)] px-3 text-[13px] font-semibold text-[var(--calc-muted)]">
                {unitSuffix}
              </span>
            ) : null}
          </div>
          {error ? (
            <p
              id={errorId}
              role="alert"
              className="flex items-center gap-1.5 text-[13px] font-medium text-[var(--calc-error)]"
            >
              <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{error}</span>
            </p>
          ) : (
            <>
              {warning ? (
                <p
                  id={warningId}
                  className="flex items-center gap-1.5 text-[13px] font-medium text-[var(--guide-rust)]"
                >
                  <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  <span>{warning}</span>
                </p>
              ) : null}
              {hint ? (
                <div id={hintId} className="text-[13px] text-[var(--calc-muted)]">
                  {hint}
                </div>
              ) : null}
            </>
          )}
        </div>
      );
    }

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
