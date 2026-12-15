import * as React from "react";
import { Info, Lock, ShieldAlert, Sparkles, Zap } from "lucide-react";

export type GuideSectionTone = "violet" | "teal" | "rust" | "green";

export const TONE_CSS_VAR: Record<GuideSectionTone, string> = {
  violet: "var(--guide-violet)",
  teal: "var(--guide-teal)",
  rust: "var(--guide-rust)",
  green: "var(--guide-green)",
};

export interface GuideTableColumn {
  key: string;
  header: string;
  align?: "left" | "right";
}

export type GuideTableRow = Record<string, React.ReactNode> & {
  _highlight?: boolean;
};

export interface GuideTableProps {
  caption: string;
  note?: string;
  tone: GuideSectionTone;
  columns: ReadonlyArray<GuideTableColumn>;
  rows: ReadonlyArray<GuideTableRow>;
  stickyFirstCol?: boolean;
}

export function GuideTable({
  caption,
  note,
  tone,
  columns,
  rows,
  stickyFirstCol = true,
}: GuideTableProps) {
  const toneColor = TONE_CSS_VAR[tone];
  const headBg = `color-mix(in srgb, ${toneColor} 10%, transparent)`;
  const highlightBg = `color-mix(in srgb, ${toneColor} 8%, transparent)`;

  return (
    <figure className="my-6 space-y-2.5">
      <figcaption className="font-heading text-[16px] font-semibold leading-snug text-[var(--guide-ink)]">
        {caption}
      </figcaption>

      <div className="relative overflow-x-auto rounded-[6px] border border-[var(--guide-border)] bg-[var(--guide-bg)] max-sm:shadow-[inset_-12px_0_14px_-12px_rgba(20,24,31,0.18)]">
        <table className="w-full border-collapse text-left font-heading text-[15px] leading-snug sm:text-[16px]">
          <caption className="sr-only">{caption}</caption>
          <thead>
            <tr
              style={{
                backgroundColor: headBg,
                borderBottom: `2px solid ${toneColor}`,
              }}
            >
              {columns.map((col, idx) => (
                <th
                  key={col.key}
                  scope="col"
                  className={[
                    "min-h-[44px] whitespace-nowrap px-3.5 py-3 text-[14px] font-semibold text-[var(--guide-ink)]",
                    col.align === "right" ? "text-right" : "text-left",
                    stickyFirstCol && idx === 0
                      ? "max-sm:sticky max-sm:left-0 max-sm:z-10 max-sm:bg-[var(--guide-chrome)]"
                      : "",
                  ]
                    .filter(Boolean)
                    .join(" ")}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-[var(--guide-border)]">
            {rows.map((row, rIdx) => {
              const isHighlighted = Boolean(row._highlight);
              return (
                <tr
                  key={rIdx}
                  className={
                    isHighlighted
                      ? "font-semibold"
                      : rIdx % 2 === 1
                        ? "bg-[var(--guide-zebra)]"
                        : "bg-[var(--guide-bg)]"
                  }
                  style={
                    isHighlighted
                      ? {
                          backgroundColor: highlightBg,
                          boxShadow: `inset 3px 0 0 ${toneColor}`,
                        }
                      : undefined
                  }
                >
                  {columns.map((col, cIdx) => (
                    <td
                      key={col.key}
                      className={[
                        "min-h-[44px] px-3.5 py-2.5 text-[var(--guide-ink)]",
                        col.align === "right" ? "text-right tabular-nums" : "text-left",
                        stickyFirstCol && cIdx === 0
                          ? "max-sm:sticky max-sm:left-0 max-sm:z-10 max-sm:bg-inherit max-sm:font-semibold"
                          : "",
                      ]
                        .filter(Boolean)
                        .join(" ")}
                    >
                      {row[col.key]}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {note ? (
        <p className="font-heading text-[14px] leading-snug text-[var(--guide-muted)]">
          {note}
        </p>
      ) : null}
    </figure>
  );
}

export interface FuelPumpReceiptProps {
  title: string;
  subtitle?: string;
  lines: ReadonlyArray<{ label: string; value: string; bold?: boolean }>;
  totalLabel: string;
  totalValue: string;
  footnote?: string;
}

export function FuelPumpReceipt({
  title,
  subtitle,
  lines,
  totalLabel,
  totalValue,
  footnote,
}: FuelPumpReceiptProps) {
  return (
    <div className="receipt-paper px-5 py-6 text-[var(--guide-ink)]">
      <div className="border-b border-dashed border-[var(--guide-border)] pb-3">
        <p className="font-heading text-[16px] font-bold leading-snug text-[var(--guide-ink)]">
          {title}
        </p>
        {subtitle ? (
          <p className="mt-0.5 font-heading text-[13px] text-[var(--guide-muted)]">
            {subtitle}
          </p>
        ) : null}
      </div>

      <dl className="mt-3.5 space-y-2 font-heading text-[15px]">
        {lines.map((line, i) => (
          <div key={i} className="flex items-baseline gap-1">
            <dt
              className={
                line.bold
                  ? "shrink-0 font-semibold text-[var(--guide-ink)]"
                  : "shrink-0 text-[var(--guide-muted)]"
              }
            >
              {line.label}
            </dt>
            <span
              aria-hidden="true"
              className="mx-1.5 mb-1 flex-1 border-b border-dotted border-[var(--guide-border)]"
            />
            <dd
              className={
                line.bold
                  ? "shrink-0 font-bold tabular-nums text-[var(--guide-ink)]"
                  : "shrink-0 font-medium tabular-nums text-[var(--guide-ink)]"
              }
            >
              {line.value}
            </dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 flex items-baseline justify-between border-t border-dashed border-[var(--guide-border)] pt-3 font-heading">
        <span className="text-[15px] font-bold text-[var(--guide-ink)]">{totalLabel}</span>
        <span className="text-[20px] font-extrabold tabular-nums text-[var(--guide-violet)]">
          {totalValue}
        </span>
      </div>

      {footnote ? (
        <p className="mt-2 font-heading text-[13px] text-[var(--guide-muted)]">{footnote}</p>
      ) : null}
    </div>
  );
}

export type GuideCalloutVariant =
  | "quick-answer"
  | "privacy"
  | "example-price"
  | "warning"
  | "ev-note";

const CALLOUT_CONFIG: Record<
  GuideCalloutVariant,
  { color: string; Icon: React.ComponentType<{ className?: string; "aria-hidden"?: boolean }> }
> = {
  "quick-answer": { color: "var(--guide-violet)", Icon: Sparkles },
  privacy: { color: "var(--guide-green)", Icon: Lock },
  "example-price": { color: "var(--guide-muted)", Icon: Info },
  warning: { color: "var(--guide-rust)", Icon: ShieldAlert },
  "ev-note": { color: "var(--guide-teal)", Icon: Zap },
};

export interface GuideCalloutProps {
  variant: GuideCalloutVariant;
  title: string;
  children: React.ReactNode;
}

export function GuideCallout({ variant, title, children }: GuideCalloutProps) {
  const { color, Icon } = CALLOUT_CONFIG[variant];
  const bg = `color-mix(in srgb, ${color} 6%, transparent)`;

  return (
    <aside
      className="my-6 rounded-[4px] border-l-4 px-4 py-3.5"
      style={{
        borderLeftColor: color,
        backgroundColor: bg,
      }}
    >
      <div className="flex items-start gap-2.5">
        <span className="mt-0.5 shrink-0" style={{ color }}>
          <Icon className="h-4 w-4" aria-hidden={true} />
        </span>
        <div className="min-w-0 space-y-1">
          <p className="font-heading text-[15px] font-bold leading-snug text-[var(--guide-ink)]">
            {title}
          </p>
          <div className="guide-prose text-[16px] leading-[1.6] text-[var(--guide-ink)]">
            {children}
          </div>
        </div>
      </div>
    </aside>
  );
}

export interface GuideInfographicFigureProps {
  src: string;
  alt: string;
  caption: string;
  tone: GuideSectionTone;
}

export function GuideInfographicFigure({
  src,
  alt,
  caption,
  tone,
}: GuideInfographicFigureProps) {
  const toneColor = TONE_CSS_VAR[tone];

  return (
    <figure className="my-7 overflow-hidden rounded-[10px] border border-[var(--guide-border)] bg-[#ffffff] shadow-[0_2px_10px_rgba(20,24,31,0.04)]">
      <div className="h-[3px] w-full" style={{ backgroundColor: toneColor }} aria-hidden="true" />
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={src}
        alt={alt}
        width={1280}
        height={720}
        loading="lazy"
        decoding="async"
        className="block aspect-[16/9] h-auto w-full bg-[#ffffff] object-contain"
      />
      <figcaption className="border-t border-[var(--guide-border)] bg-[var(--guide-chrome)] px-4 py-2.5 font-heading text-[13px] font-medium text-[var(--guide-muted)]">
        {caption}
      </figcaption>
    </figure>
  );
}
