"use client";

import * as React from "react";
import { ArrowUp, ChevronDown } from "lucide-react";
import { GuideSectionTone, TONE_CSS_VAR } from "./GuidePrimitives";

export interface GuideTocItem {
  id: string;
  label: string;
  tone: GuideSectionTone;
}

export interface GuideTocProps {
  items: ReadonlyArray<GuideTocItem>;
}

export function GuideTocDesktop({ items }: GuideTocProps) {
  const [activeId, setActiveId] = React.useState<string>(items[0]?.id ?? "");

  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;

    const visibleIds = new Set<string>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const id = entry.target.getAttribute("id");
          if (!id) continue;
          if (entry.isIntersecting) {
            visibleIds.add(id);
          } else {
            visibleIds.delete(id);
          }
        }
        const firstVisible = items.find((item) => visibleIds.has(item.id));
        if (firstVisible) {
          setActiveId(firstVisible.id);
        }
      },
      {
        rootMargin: "-15% 0px -70% 0px",
        threshold: 0,
      },
    );

    for (const item of items) {
      const el = document.getElementById(item.id);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [items]);

  return (
    <aside className="hidden lg:block">
      <div className="sticky top-24 space-y-4 rounded-[6px] border border-[var(--guide-border)] bg-[var(--guide-bg)] p-5">
        <p className="font-heading text-[14px] font-bold text-[var(--guide-ink)]">
          On this page
        </p>

        <nav aria-label="Table of contents">
          <ul className="space-y-1">
            {items.map((item) => {
              const isActive = item.id === activeId;
              const dotColor = TONE_CSS_VAR[item.tone];
              return (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    className={[
                      "flex min-h-[34px] items-center gap-2.5 rounded-[4px] px-2.5 py-1 font-heading text-[14px] leading-snug transition-colors",
                      isActive
                        ? "bg-[var(--guide-chrome)] font-bold text-[var(--guide-ink)]"
                        : "font-normal text-[var(--guide-muted)] hover:bg-[var(--guide-chrome)] hover:text-[var(--guide-ink)]",
                    ].join(" ")}
                  >
                    <span
                      aria-hidden="true"
                      className="h-2 w-2 shrink-0 rounded-full"
                      style={{ backgroundColor: dotColor }}
                    />
                    <span>{item.label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="border-t border-[var(--guide-border)] pt-3">
          <a
            href="#calculator"
            className="inline-flex min-h-[36px] items-center gap-1.5 font-heading text-[14px] font-semibold text-[var(--guide-violet)] hover:underline"
          >
            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Back to calculator</span>
          </a>
        </div>
      </div>
    </aside>
  );
}

export function GuideTocMobile({ items }: GuideTocProps) {
  return (
    <details className="group my-6 rounded-[6px] border border-[var(--guide-border)] bg-[var(--guide-bg)] lg:hidden">
      <summary className="flex min-h-[48px] cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 font-heading text-[15px] font-semibold text-[var(--guide-ink)] [&::-webkit-details-marker]:hidden">
        <span>Jump to a section</span>
        <ChevronDown
          className="h-4 w-4 text-[var(--guide-muted)] transition-transform duration-200 group-open:rotate-180"
          aria-hidden="true"
        />
      </summary>
      <nav
        aria-label="Guide sections"
        className="border-t border-[var(--guide-border)] px-3 py-2"
      >
        <ul className="space-y-0.5">
          {items.map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className="flex min-h-[44px] items-center gap-2.5 rounded-[4px] px-2 py-2 font-heading text-[15px] text-[var(--guide-ink)] hover:bg-[var(--guide-chrome)]"
              >
                <span
                  aria-hidden="true"
                  className="h-2 w-2 shrink-0 rounded-full"
                  style={{ backgroundColor: TONE_CSS_VAR[item.tone] }}
                />
                <span>{item.label}</span>
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </details>
  );
}
