"use client";

import * as React from "react";
import { Check, X } from "lucide-react";

export interface ToastProps {
  message: string | null;
  onDismiss: () => void;
}

export function Toast({ message, onDismiss }: ToastProps) {
  React.useEffect(() => {
    if (!message) return;
    const timer = window.setTimeout(onDismiss, 2800);
    return () => window.clearTimeout(timer);
  }, [message, onDismiss]);

  if (!message) return null;

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed bottom-5 end-5 z-50 flex items-center gap-2.5 rounded-[var(--r-control)] border border-[var(--line)] bg-[var(--display-bg)] px-4 py-2.5 text-sm font-medium text-[var(--display-ink)] shadow-sm"
    >
      <Check className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
      <span>{message}</span>
      <button
        type="button"
        onClick={onDismiss}
        aria-label="Dismiss notification"
        className="ms-1 cursor-pointer rounded-[var(--r-control)] p-1 text-[var(--display-muted)] hover:text-[var(--display-ink)]"
      >
        <X className="h-3.5 w-3.5" aria-hidden="true" />
      </button>
    </div>
  );
}
