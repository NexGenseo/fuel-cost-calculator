"use client";

import * as React from "react";
import { ArrowDown, Lock } from "lucide-react";
import {
  CURRENCY_CONFIG,
  CurrencyCode,
  VolumeUnit,
  formatPriceForUnit,
  parseNonNegativeNumber,
  priceToPerLitre,
} from "@/lib/calc";
import { SSR_DEFAULT_LOCALE, detectLocaleDefaults } from "@/lib/locale";
import { Select, Toast } from "@/components/ui";
import { DriveCostTab, type LiveSummary, type SharedPriceState } from "./DriveCostTab";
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
  const initialCfg = CURRENCY_CONFIG[SSR_DEFAULT_LOCALE.currency];

  const [activeTab, setActiveTab] = React.useState<FuelCostTabId>("drive");
  const [localeDefaults, setLocaleDefaults] = React.useState(SSR_DEFAULT_LOCALE);
  const [currency, setCurrency] = React.useState<CurrencyCode>(SSR_DEFAULT_LOCALE.currency);
  const [userChangedCurrency, setUserChangedCurrency] = React.useState(false);
  const [initialHash, setInitialHash] = React.useState<CostHashState | null>(null);
  const [toastMsg, setToastMsg] = React.useState<string | null>(null);
  const [liveSummary, setLiveSummary] = React.useState<LiveSummary | null>(null);
  const [isResultInView, setIsResultInView] = React.useState(true);
  const [isCalcInView, setIsCalcInView] = React.useState(true);

  // Shared manual fuel price state across Drive cost, Gas budget, and Fill-up tabs
  const [priceRaw, setPriceRaw] = React.useState(initialCfg.examplePrice);
  const [priceUnit, setPriceUnit] = React.useState<VolumeUnit>(initialCfg.priceUnit);
  const [basePricePerLitre, setBasePricePerLitre] = React.useState(() =>
    priceToPerLitre(Number(initialCfg.examplePrice), initialCfg.priceUnit),
  );
  const [priceEdited, setPriceEdited] = React.useState(false);
  const [priceResetNotice, setPriceResetNotice] = React.useState<string | null>(null);

  const calcSectionRef = React.useRef<HTMLElement>(null);
  const resultRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    const detected = detectLocaleDefaults();
    setLocaleDefaults(detected);
    if (!userChangedCurrency) {
      setCurrency(detected.currency);
      if (!priceEdited) {
        const cfg = CURRENCY_CONFIG[detected.currency];
        setPriceRaw(cfg.examplePrice);
        setPriceUnit(cfg.priceUnit);
        setBasePricePerLitre(priceToPerLitre(Number(cfg.examplePrice), cfg.priceUnit));
      }
    }
  }, [userChangedCurrency, priceEdited]);

  React.useEffect(() => {
    const syncFromHash = () => {
      const parsed = decodeCostHash(window.location.hash);
      if (parsed) {
        if (parsed.tab) setActiveTab(parsed.tab);
        if (parsed.cur) {
          setCurrency(parsed.cur);
          setUserChangedCurrency(true);
        }
        if (parsed.p) {
          const unit = parsed.pu ?? CURRENCY_CONFIG[parsed.cur ?? SSR_DEFAULT_LOCALE.currency].priceUnit;
          setPriceRaw(parsed.p);
          setPriceUnit(unit);
          const pNum = parseNonNegativeNumber(parsed.p, "Fuel price", "decimal");
          if (pNum.ok) {
            setBasePricePerLitre(priceToPerLitre(pNum.value, unit));
          }
          setPriceEdited(true);
          setPriceResetNotice(null);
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

  const handleCurrencyChange = (nextCurrency: CurrencyCode) => {
    setCurrency(nextCurrency);
    setUserChangedCurrency(true);
    const cfg = CURRENCY_CONFIG[nextCurrency];
    setPriceRaw(cfg.examplePrice);
    setPriceUnit(cfg.priceUnit);
    setBasePricePerLitre(priceToPerLitre(Number(cfg.examplePrice), cfg.priceUnit));
    setPriceEdited(false);
    setPriceResetNotice(`Price reset to the example for ${nextCurrency}. Enter what you pay.`);
  };

  const handlePriceRawChange = (raw: string) => {
    setPriceRaw(raw);
    setPriceEdited(true);
    setPriceResetNotice(null);
    const parsed = parseNonNegativeNumber(raw, "Fuel price", "decimal");
    if (parsed.ok) {
      setBasePricePerLitre(priceToPerLitre(parsed.value, priceUnit));
    }
  };

  const handlePriceUnitChange = (nextUnit: VolumeUnit) => {
    if (nextUnit === priceUnit) return;
    const parsed = parseNonNegativeNumber(priceRaw, "Fuel price", "decimal");
    if (parsed.ok) {
      setPriceRaw(formatPriceForUnit(basePricePerLitre, nextUnit));
    }
    setPriceUnit(nextUnit);
  };

  const handleResetPriceToExample = () => {
    const cfg = CURRENCY_CONFIG[currency];
    setPriceRaw(cfg.examplePrice);
    setPriceUnit(cfg.priceUnit);
    setBasePricePerLitre(priceToPerLitre(Number(cfg.examplePrice), cfg.priceUnit));
    setPriceEdited(false);
    setPriceResetNotice(null);
  };

  const sharedPriceState: SharedPriceState = {
    priceRaw,
    priceUnit,
    basePricePerLitre,
    priceEdited,
    priceResetNotice,
    onPriceRawChange: handlePriceRawChange,
    onPriceUnitChange: handlePriceUnitChange,
    onResetPrice: handleResetPriceToExample,
  };

  const handleTabChange = (nextTab: FuelCostTabId) => {
    setActiveTab(nextTab);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", COST_TAB_HASH_MAP[nextTab]);
    }
  };

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = TAB_ITEMS.findIndex((i) => i.id === activeTab);
    if (idx === -1) return;
    if (e.key === "ArrowRight") {
      e.preventDefault();
      const next = TAB_ITEMS[(idx + 1) % TAB_ITEMS.length];
      if (next) handleTabChange(next.id);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      const prev = TAB_ITEMS[(idx - 1 + TAB_ITEMS.length) % TAB_ITEMS.length];
      if (prev) handleTabChange(prev.id);
    }
  };

  const showStickyBar = Boolean(liveSummary) && isCalcInView && !isResultInView;

  return (
    <section
      ref={calcSectionRef}
      id="calculator"
      aria-label="Fuel cost calculator"
      className="mt-8 mb-8 scroll-mt-20 border-y border-[var(--calc-band-border)] bg-[var(--calc-band-bg)] px-[12px] py-[24px] sm:px-6 lg:py-[40px]"
    >
      <div className="mx-auto max-w-[var(--container)]">
        {/* Distinct white calculator card */}
        <div className="space-y-4 rounded-[var(--calc-card-radius)] border-[1.5px] border-[var(--calc-card-border)] bg-[var(--calc-card-bg)] p-[16px] text-[var(--calc-ink)] shadow-[var(--calc-card-shadow)] min-[430px]:p-[20px] lg:p-[32px]">
          {/* Header row: segmented mode tabs + currency selector */}
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div
              role="tablist"
              aria-label="Fuel cost modes"
              onKeyDown={handleTabKeyDown}
              className="inline-flex min-h-[44px] w-full items-center gap-1 overflow-x-auto rounded-[12px] border border-[var(--calc-input-border)] bg-[var(--calc-result-bg)] p-1 touch-pan-x sm:w-auto"
            >
              {TAB_ITEMS.map((item) => {
                const selected = item.id === activeTab;
                return (
                  <button
                    key={item.id}
                    role="tab"
                    type="button"
                    aria-selected={selected}
                    id={`tab-${item.id}`}
                    aria-controls={`panel-${item.id}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => handleTabChange(item.id)}
                    className={`min-h-[36px] flex-1 cursor-pointer whitespace-nowrap rounded-[9px] px-3 py-1.5 text-[14px] font-semibold transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--calc-brand-violet)] sm:flex-initial sm:px-4 ${
                      selected
                        ? "bg-[var(--calc-brand-violet)] text-white"
                        : "text-[var(--calc-muted)] hover:text-[var(--calc-ink)]"
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-end sm:shrink-0">
              <Select
                id="cost-calc-currency"
                label="Currency"
                hideLabel
                value={currency}
                onChange={(e) => handleCurrencyChange(e.target.value as CurrencyCode)}
                options={CURRENCY_OPTIONS}
                className="min-w-[120px]"
              />
            </div>
          </div>

          <p className="text-[14px] leading-snug text-[var(--calc-muted)]">
            Pick a mode, then enter your numbers. Results update as you type.
          </p>

          <div
            key={activeTab}
            id={`panel-${activeTab}`}
            role="tabpanel"
            aria-labelledby={`tab-${activeTab}`}
            className="calc-tab-panel min-h-[480px]"
          >
            {activeTab === "drive" ? (
              <DriveCostTab
                currency={currency}
                locale={localeDefaults.locale}
                defaultDistanceUnit={localeDefaults.distanceUnit}
                defaultEconomyUnit={localeDefaults.economyUnit}
                priceState={sharedPriceState}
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
                defaultEconomyUnit={localeDefaults.economyUnit}
                priceState={sharedPriceState}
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
                priceState={sharedPriceState}
                initialHash={initialHash?.tab === "fillup" ? initialHash : null}
                onToast={setToastMsg}
                onLiveSummary={setLiveSummary}
                resultRef={resultRef}
              />
            ) : null}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--calc-divider)] pt-3 text-[13px] text-[var(--calc-muted)]">
            <span className="inline-flex items-center gap-1.5">
              <Lock className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>Runs in your browser. Nothing is sent or stored. Prices shown are examples.</span>
            </span>
            <a
              href="#guide"
              className="font-semibold text-[var(--calc-brand-violet)] underline underline-offset-2 hover:text-[var(--calc-brand-violet-hover)]"
            >
              See fuel cost formulas &amp; example tables
            </a>
          </div>
        </div>
      </div>

      {/* Mobile-only Sticky Live Result Bar (<768px, hidden when full result is on screen) */}
      {showStickyBar && liveSummary ? (
        <div className="no-print fixed inset-x-0 bottom-0 z-40 border-t border-[var(--calc-band-border)] bg-[var(--calc-card-bg)] px-4 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] text-[var(--calc-ink)] shadow-[0_-4px_20px_rgba(20,24,31,0.12)] md:hidden">
          <button
            type="button"
            onClick={() =>
              resultRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" })
            }
            className="flex w-full cursor-pointer items-center justify-between gap-3 text-start"
          >
            <div className="min-w-0">
              <div className="text-[12px] font-medium text-[var(--calc-muted)]">
                {liveSummary.label}
              </div>
              <div className="flex items-baseline gap-2">
                <span className="tabular-nums text-[20px] font-bold text-[var(--calc-brand-violet)]">
                  {liveSummary.primary}
                </span>
                <span className="tabular-nums text-[13px] font-medium text-[var(--calc-muted)]">
                  {liveSummary.secondary}
                </span>
              </div>
            </div>
            <span className="inline-flex min-h-[36px] shrink-0 items-center gap-1 rounded-[9px] bg-[var(--calc-brand-violet)] px-3 py-1.5 text-[13px] font-semibold text-white">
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
