import * as React from "react";
import { ChevronDown } from "lucide-react";

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label: string;
  id: string;
  options: ReadonlyArray<SelectOption>;
  hideLabel?: boolean;
}

export const Select = React.forwardRef<HTMLSelectElement, SelectProps>(
  ({ label, id, options, hideLabel = false, className = "", ...props }, ref) => {
    return (
      <div className="flex flex-col gap-1.5">
        <label
          htmlFor={id}
          className={
            hideLabel
              ? "sr-only"
              : "font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--ink-2)]"
          }
        >
          {label}
        </label>
        <div className="relative">
          <select
            ref={ref}
            id={id}
            className={`font-mono min-h-[38px] w-full cursor-pointer appearance-none rounded-[var(--r-control)] border border-[var(--line)] bg-[var(--surface)] py-1.5 ps-3 pe-8 text-xs font-medium text-[var(--ink)] transition-colors focus:border-[var(--accent)] focus:outline-none ${className}`}
            {...props}
          >
            {options.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
          <ChevronDown
            aria-hidden="true"
            className="pointer-events-none absolute end-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-[var(--muted)]"
          />
        </div>
      </div>
    );
  },
);

Select.displayName = "Select";
