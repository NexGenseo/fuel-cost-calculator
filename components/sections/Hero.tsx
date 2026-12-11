import { ArrowRight, Scale } from "lucide-react";
import { SITE_CONFIG } from "@/lib/seo/site";
import { Chip } from "@/components/ui";

export function Hero() {
  return (
    <section id="top" className="container-app pb-3 pt-3 md:pb-6 md:pt-8">
      <div className="grid items-center gap-6 md:grid-cols-[1.1fr_0.9fr] md:gap-10">
        <div className="space-y-3">
          <h1 className="font-heading text-[clamp(1.75rem,3.6vw,2.75rem)] font-extrabold leading-[1.12] tracking-tight text-[var(--ink)]">
            Fuel Consumption{" "}
            <span className="text-[var(--accent)] underline decoration-[var(--secondary)] decoration-[3px] underline-offset-[6px]">
              Calculator
            </span>
            : Find What Your Car Really Uses
          </h1>

          <p className="max-w-xl text-sm leading-relaxed text-[var(--ink-2)] sm:text-base">
            Enter the distance and the fuel it took to refill. The result shows in every common
            unit at once. Use km or miles, litres or gallons.
          </p>

          <div className="flex flex-wrap items-center gap-3 pt-0.5">
            <a
              href="#calculator"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--r-pill)] bg-[var(--accent)] px-5 py-2 text-sm font-bold text-[var(--accent-ink)] shadow-[var(--shadow-pop)] transition hover:-translate-y-px hover:bg-[var(--accent-hover)]"
            >
              Calculate now
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </a>
            <a
              href="#compare-cars"
              className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-[var(--r-pill)] border border-[var(--line)] bg-[var(--surface-2)] px-4 py-2 text-sm font-bold text-[var(--accent)] transition hover:-translate-y-px hover:border-[var(--accent)]"
            >
              <Scale className="h-4 w-4" aria-hidden="true" />
              Compare cars
            </a>
            <span className="text-xs text-[var(--muted)]">
              Updated {SITE_CONFIG.lastUpdatedFormatted}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-1.5 pt-0.5">
            <Chip>Free</Chip>
            <Chip>Private</Chip>
            <Chip>Runs in your browser</Chip>
          </div>
        </div>

        <div className="hidden md:flex md:justify-end">
          <div className="group relative w-full max-w-[460px] overflow-hidden rounded-[24px] border border-[var(--line)] bg-[#ffffff] shadow-[var(--shadow-card)] transition-shadow duration-300 hover:shadow-[var(--shadow-pop)]">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/hero-car.webp"
              alt="White sedan car with fuel efficiency and cost trend icons"
              width={960}
              height={640}
              fetchPriority="high"
              className="aspect-[3/2] h-auto w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
