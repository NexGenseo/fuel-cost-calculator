import * as React from "react";

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  padded?: boolean;
  elevated?: boolean;
}

export function Card({
  padded = true,
  className = "",
  children,
  ...props
}: CardProps) {
  return (
    <div
      className={`rounded-[var(--r-panel)] border border-[var(--line)] bg-[var(--surface)] ${
        padded ? "p-5 sm:p-6" : ""
      } ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}
