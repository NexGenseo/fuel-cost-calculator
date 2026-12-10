import * as React from "react";
import { Plus } from "lucide-react";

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
  return (
    <div className="divide-y divide-[var(--line)] border-y border-[var(--line)]">
      {items.map((item) => (
        <details
          key={item.id}
          open={item.id === defaultOpenId}
          className="group"
        >
          <summary className="flex min-h-[52px] w-full cursor-pointer list-none items-center justify-between gap-4 py-4 text-start font-semibold text-[var(--ink)] transition-colors hover:text-[var(--accent)] [&::-webkit-details-marker]:hidden">
            <span className="text-base">{item.question}</span>
            <span className="flex shrink-0 items-center gap-3">
              {item.topic ? (
                <span className="hidden text-xs font-medium text-[var(--muted)] sm:inline-block">
                  {item.topic}
                </span>
              ) : null}
              <Plus
                className="h-4 w-4 text-[var(--muted)] transition-transform duration-200 group-open:rotate-45 group-open:text-[var(--accent)]"
                aria-hidden="true"
              />
            </span>
          </summary>
          <div className="pb-4 text-sm leading-relaxed text-[var(--ink-2)]">
            {item.answer}
          </div>
        </details>
      ))}
    </div>
  );
}
