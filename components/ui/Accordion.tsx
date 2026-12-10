import * as React from "react";
import { ChevronDown, HelpCircle, Plus } from "lucide-react";

export interface AccordionItem {
  id: string;
  question: string;
  answer: React.ReactNode;
  topic?: string;
}

export interface AccordionProps {
  items: ReadonlyArray<AccordionItem>;
  defaultOpenId?: string;
  variant?: "default" | "guide";
}

export function Accordion({
  items,
  defaultOpenId,
  variant = "default",
}: AccordionProps) {
  if (variant === "guide") {
    return (
      <div className="divide-y divide-[var(--guide-border)] border-y border-[var(--guide-border)]">
        {items.map((item) => (
          <details
            key={item.id}
            open={item.id === defaultOpenId}
            className="group"
          >
            <summary className="flex min-h-[48px] w-full cursor-pointer list-none items-center justify-between gap-4 py-4 text-start font-heading text-[18px] font-semibold leading-snug text-[var(--guide-ink)] transition-colors hover:text-[var(--guide-violet)] [&::-webkit-details-marker]:hidden">
              <span className="flex items-center gap-3">
                <HelpCircle
                  className="h-5 w-5 shrink-0 text-[var(--guide-violet)]"
                  aria-hidden="true"
                />
                <span>{item.question}</span>
              </span>
              <span
                aria-hidden="true"
                className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--guide-chrome)] text-[var(--guide-muted)] transition-colors group-open:bg-[var(--guide-violet)] group-open:text-white"
              >
                <ChevronDown className="h-4 w-4 transition-transform duration-200 group-open:rotate-180" />
              </span>
            </summary>
            <div className="guide-prose pb-5 pl-8 text-[17px] leading-[1.65] text-[var(--guide-ink)] sm:text-[18px]">
              {item.answer}
            </div>
          </details>
        ))}
      </div>
    );
  }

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
