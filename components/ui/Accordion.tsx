"use client";

import * as React from "react";
import { Minus, Plus } from "lucide-react";

export interface AccordionItem {
  id: string;
  question: string;
  answer: React.ReactNode;
  topic?: string;
}

export interface AccordionProps {
  items: ReadonlyArray<AccordionItem>;
  defaultOpenId?: string;
}

export function Accordion({ items, defaultOpenId }: AccordionProps) {
  const [openIds, setOpenIds] = React.useState<Set<string>>(() =>
    defaultOpenId ? new Set([defaultOpenId]) : new Set(),
  );

  const toggle = (id: string) => {
    setOpenIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {items.map((item) => {
        const isOpen = openIds.has(item.id);
        return (
          <div key={item.id}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={`acc-panel-${item.id}`}
              id={`acc-btn-${item.id}`}
              onClick={() => toggle(item.id)}
              className="flex min-h-[52px] w-full cursor-pointer items-center justify-between gap-4 py-4 text-start font-semibold text-[var(--ink)] transition-colors hover:text-[var(--accent)]"
            >
              <span className="text-base">{item.question}</span>
              <span className="flex shrink-0 items-center gap-3">
                {item.topic ? (
                  <span className="font-mono hidden text-[11px] uppercase tracking-[0.06em] text-[var(--muted)] sm:inline-block">
                    {item.topic}
                  </span>
                ) : null}
                {isOpen ? (
                  <Minus className="h-4 w-4 text-[var(--accent)]" aria-hidden="true" />
                ) : (
                  <Plus className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
                )}
              </span>
            </button>
            {isOpen ? (
              <div
                id={`acc-panel-${item.id}`}
                role="region"
                aria-labelledby={`acc-btn-${item.id}`}
                className="animate-fade-up pb-4 text-sm leading-relaxed text-[var(--ink-2)]"
              >
                {item.answer}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
