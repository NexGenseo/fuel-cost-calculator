"use client";

import * as React from "react";
import { ArrowDown } from "lucide-react";
import type { CurrencyCode } from "@/lib/calc";
import { SSR_DEFAULT_LOCALE, detectLocaleDefaults } from "@/lib/locale";
import { Select, Tabs, Toast } from "@/components/ui";
import { DriveCostTab, type LiveSummary } from "./DriveCostTab";
import { GasBudgetTab } from "./GasBudgetTab";
import { FillUpCostTab } from "./FillUpCostTab";
import {
  COST_TAB_HASH_MAP,
  CostHashState,
  FuelCostTabId,
  decodeCostHash,
} from "./costTypes";
import { CURRENCY_OPTIONS } from "./types";

const TAB_ITEMS: ReadonlyArray<{ id: FuelCostTabId; label: string }> = [
  { id: "drive", label: "Drive cost" },
  { id: "budget", label: "Gas budget" },
  { id: "fillup", label: "Fill-up cost" },
];

export function FuelCostCalculatorShell() {
  const [activeTab, setActiveTab] = React.useState<FuelCostTabId>("drive");
  const [localeDefaults, setLocaleDefaults] = React.useState(SSR_DEFAULT_LOCALE);
  const [currency, setCurrency] = React.useState<CurrencyCode>(SSR_DEFAULT_LOCALE.currency);
  const [userChangedCurrency, setUserChangedCurrency] = React.useState(false);
  const [initialHash, setInitialHash] = React.useState<CostHashState | null>(null);
  const [toastMsg, setToastMsg] = React.useState<string | null>(null);
  const [liveSummary, setLiveSummary] = React.useState<LiveSummary | null>(null);
  const [isResultInView, setIsResultInView] = React.useState(true);
  const [isCalcInView, setIsCalcInView] = React.useState(true);

  const calcSectionRef = React.useRef<HTMLElement>(null);
  const resultRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const detected = detectLocaleDefaults();
    setLocaleDefaults(detected);
    if (!userChangedCurrency) {
      setCurrency(detected.currency);
    }
  }, [userChangedCurrency]);

  React.useEffect(() => {
    const syncFromHash = () => {
      const parsed = decodeCostHash(window.location.hash);
      if (parsed) {
        if (parsed.tab) setActiveTab(parsed.tab);
        if (parsed.cur) {
          setCurrency(parsed.cur);
          setUserChangedCurrency(true);
        }
        setInitialHash(parsed);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  React.useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const calcEl = calcSectionRef.current;
    const resEl = resultRef.current;
    if (!calcEl || !resEl) return;

    const calcObs = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setIsCalcInView(entries[0].isIntersecting);
      },
      { threshold: 0.05 },
    );
    const resObs = new IntersectionObserver(
      (entries) => {
        if (entries[0]) setIsResultInView(entries[0].isIntersecting);
      },
      { threshold: 0.15 },
    );

    calcObs.observe(calcEl);
    resObs.observe(resEl);
    return () => {
      calcObs.disconnect();
      resObs.disconnect();
    };
  }, [activeTab]);

  const handleTabChange = (nextTab: FuelCostTabId) => {
    setActiveTab(nextTab);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", COST_TAB_HASH_MAP[nextTab]);
    }
  };

  const showStickyBar = Boolean(liveSummary) && isCalcInView && !isResultInView;

  return (
    <section
      ref={calcSectionRef}
      id="calculator"
      aria-label="Fuel cost calculator"
      className="container-app scroll-mt-20 pb-8"
    >
      {/* Elevated tool card: white surface, 1.5px border, soft shadow, 16px radius, 16-20px padding */}
      <div className="space-y-4 rounded-[16px] border-[1.5px] border-[var(--line)] bg-[var(--surface)] p-4 shadow-[var(--shadow-card)] sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <Tabs
            ariaLabel="Fuel cost modes"
            items={TAB_ITEMS}
            activeId={activeTab}
            onChange={handleTabChange}
            className="flex-1"
          />

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <Select
              id="cost-calc-currency"
              label="Currency"
              hideLabel
              value={currency}
              onChange={(e) => {
                setCurrency(e.target.value as CurrencyCode);
                setUserChangedCurrency(true);
              }}
              options={CURRENCY_OPTIONS}
              className="min-w-[120px]"
            />
          </div>
        </div>

        <p className="text-sm text-[var(--ink-2)]">
          Pick a mode, then enter your numbers. Results update as you type.
        </p>

        <div
          key={activeTab}
          id={`panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          className="animate-fade-up"
        >
          {activeTab === "drive" ? (
            <DriveCostTab
              currency={currency}
              locale={localeDefaults.locale}
              defaultDistanceUnit={localeDefaults.distanceUnit}
              defaultVolumeUnit={localeDefaults.volumeUnit}
              defaultEconomyUnit={localeDefaults.economyUnit}
              initialHash={initialHash?.tab === "drive" ? initialHash : null}
              onToast={setToastMsg}
              onLiveSummary={setLiveSummary}
              resultRef={resultRef}
            />
          ) : null}
          {activeTab === "budget" ? (
            <GasBudgetTab
              currency={currency}
              locale={localeDefaults.locale}
              defaultDistanceUnit={localeDefaults.distanceUnit}
              defaultVolumeUnit={localeDefaults.volumeUnit}
              defaultEconomyUnit={localeDefaults.economyUnit}
              initialHash={initialHash?.tab === "budget" ? initialHash : null}
              onToast={setToastMsg}
              onLiveSummary={setLiveSummary}
              resultRef={resultRef}
            />
          ) : null}
          {activeTab === "fillup" ? (
            <FillUpCostTab
              currency={currency}
              locale={localeDefaults.locale}
              defaultDistanceUnit={localeDefaults.distanceUnit}
              defaultVolumeUnit={localeDefaults.volumeUnit}
              defaultEconomyUnit={localeDefaults.economyUnit}
              initialHash={initialHash?.tab === "fillup" ? initialHash : null}
              onToast={setToastMsg}
              onLiveSummary={setLiveSummary}
              resultRef={resultRef}
            />
          ) : null}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--line)] pt-3 text-xs text-[var(--muted)]">
          <span>Runs in your browser. Nothing is sent or stored.</span>
          <a
            href="#guide"
            className="font-semibold text-[var(--accent)] underline underline-offset-2 hover:text-[var(--accent-hover)]"
          >
            See fuel cost formulas &amp; example tables
          </a>
        </div>
      </div>

      {/* Mobile-only Sticky Live Result Bar (hidden when full result card is on screen) */}
      {showStickyBar && liveSummary ? (
        <div className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-[var(--display-line)] bg-[var(--display-bg)] px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-[var(--display-ink)] shadow-[var(--shadow-pop)] lg:hidden">
          <button
            type="button"
            onClick={() =>
              resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
            }
            className="flex w-full cursor-pointer items-center justify-between gap-3 text-start"
          >
            <div className="min-w-0">
              <div className="text-[11px] font-medium uppercase tracking-wider text-[var(--display-muted)]">
                {liveSummary.label}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="tabular-nums text-lg font-extrabold text-[var(--accent)]">
                  {liveSummary.primary}
                </span>
                <span className="font-mono text-xs text-[var(--display-muted)]">
                  {liveSummary.secondary}
                </span>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1 rounded-[var(--r-pill)] bg-[var(--accent)] px-3 py-1.5 text-xs font-bold text-[var(--accent-ink)]">
              Full result
              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </span>
          </button>
        </div>
      ) : null}

      <Toast message={toastMsg} onDismiss={() => setToastMsg(null)} />
    </section>
  );
}
