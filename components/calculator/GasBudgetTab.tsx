"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import {
  CURRENCY_CONFIG,
  CurrencyCode,
  DistanceUnit,
  EconomyUnit,
  VOLUME_UNIT_LABELS,
  calculateGasBudget,
  formatCurrency,
  formatEconomyForUnit,
  formatNumber,
  getEconomyPlausibilityWarning,
  parsePositiveNumber,
  toLPer100km,
  toLitres,
} from "@/lib/calc";
import { Button, Chip, Input, SegmentedControl } from "@/components/ui";
import { CostHashState, encodeCostHash } from "./costTypes";
import type { LiveSummary, SharedPriceState } from "./DriveCostTab";
import { ResultActions } from "./ResultActions";
import { ECONOMY_OPTIONS, VOLUME_OPTIONS } from "./types";
import { useDebouncedValue } from "./useDebouncedValue";

export interface GasBudgetTabProps {
  currency: CurrencyCode;
  locale: string;
  defaultDistanceUnit: DistanceUnit;
  defaultEconomyUnit: EconomyUnit;
  priceState: SharedPriceState;
  initialHash: CostHashState | null;
  onToast: (msg: string) => void;
  onLiveSummary?: (summary: LiveSummary | null) => void;
  resultRef?: React.RefObject<HTMLDivElement | null>;
}

const BUDGET_PRESETS = [10, 20, 30, 50, 100] as const;

export function GasBudgetTab({
  currency,
  locale,
  defaultDistanceUnit,
  defaultEconomyUnit,
  priceState,
  initialHash,
  onToast,
  onLiveSummary,
  resultRef,
}: GasBudgetTabProps) {
  const defaultEcon =
    defaultEconomyUnit === "mpg_us"
      ? "32"
      : defaultEconomyUnit === "mpg_uk"
        ? "38.4"
        : defaultEconomyUnit === "km_per_l"
          ? "13.5"
          : "7.4";

  const initEconUnit = initialHash?.eu ?? defaultEconomyUnit;
  const initEconRaw = initialHash?.e ?? defaultEcon;

  const [budgetRaw, setBudgetRaw] = React.useState(initialHash?.b ?? "20");
  const [economyRaw, setEconomyRaw] = React.useState(initEconRaw);
  const [economyUnit, setEconomyUnit] = React.useState<EconomyUnit>(initEconUnit);
  const [baseLPer100km, setBaseLPer100km] = React.useState(() => {
    const p = parsePositiveNumber(initEconRaw, "Fuel economy", "decimal");
    return p.ok ? toLPer100km(p.value, initEconUnit) : toLPer100km(32, "mpg_us");
  });
  const [userEdited, setUserEdited] = React.useState(Boolean(initialHash?.b));

  React.useEffect(() => {
    if (!userEdited) {
      const econ =
        defaultEconomyUnit === "mpg_us"
          ? "32"
          : defaultEconomyUnit === "mpg_uk"
            ? "38.4"
            : defaultEconomyUnit === "km_per_l"
              ? "13.5"
              : "7.4";
      setEconomyRaw(econ);
      setEconomyUnit(defaultEconomyUnit);
      setBaseLPer100km(toLPer100km(Number(econ), defaultEconomyUnit));
    }
  }, [defaultEconomyUnit, userEdited]);

  const {
    priceRaw,
    priceUnit,
    basePricePerLitre,
    priceEdited,
    priceResetNotice,
    onPriceRawChange,
    onPriceUnitChange,
    onResetPrice,
  } = priceState;

  const debounced = useDebouncedValue(
    {
      budgetRaw,
      priceRaw,
      priceUnit,
      basePricePerLitre,
      economyRaw,
      economyUnit,
    },
    120,
  );

  const parsedBudget = parsePositiveNumber(debounced.budgetRaw, "Budget", "thousands");
  const parsedPrice = parsePositiveNumber(debounced.priceRaw, "Fuel price", "decimal");
  const parsedEconomy = parsePositiveNumber(debounced.economyRaw, "Fuel economy", "decimal");

  const economyWarning = parsedEconomy.ok
    ? getEconomyPlausibilityWarning(parsedEconomy.value, debounced.economyUnit)
    : undefined;

  const canCompute = parsedBudget.ok && parsedPrice.ok && parsedEconomy.ok;
  const effectivePrice = debounced.basePricePerLitre * toLitres(1, debounced.priceUnit);

  const result = canCompute
    ? calculateGasBudget({
        budget: parsedBudget.value,
        price: effectivePrice,
        priceUnit: debounced.priceUnit,
        economy: parsedEconomy.value,
        economyUnit: debounced.economyUnit,
      })
    : null;

  const preferMiles = defaultDistanceUnit === "mi";

  const liveAnnouncement = useDebouncedValue(
    result && parsedBudget.ok
      ? `${formatCurrency(parsedBudget.value, currency, locale)} covers ${formatNumber(
          preferMiles ? result.distanceMiles : result.distanceKm,
          { decimals: 1, locale },
        )} ${preferMiles ? "miles" : "km"}.`
      : "Enter your numbers to see the cost.",
    450,
  );

  React.useEffect(() => {
    if (!onLiveSummary) return;
    if (!result || !parsedBudget.ok) {
      onLiveSummary(null);
      return;
    }
    onLiveSummary({
      label: "Distance covered",
      primary: `${formatNumber(preferMiles ? result.distanceMiles : result.distanceKm, {
        decimals: 1,
        locale,
      })} ${preferMiles ? "mi" : "km"}`,
      secondary: `${formatNumber(result.fuelBoughtInPriceUnit, { decimals: 2, locale })} ${
        VOLUME_UNIT_LABELS[debounced.priceUnit]
      }`,
    });
  }, [result, parsedBudget.ok, preferMiles, debounced.priceUnit, currency, locale, onLiveSummary]);

  const handleEconomyChange = (raw: string) => {
    setEconomyRaw(raw);
    setUserEdited(true);
    const parsed = parsePositiveNumber(raw, "Fuel economy", "decimal");
    if (parsed.ok) {
      setBaseLPer100km(toLPer100km(parsed.value, economyUnit));
    }
  };

  const handleEconomyUnitChange = (nextUnit: EconomyUnit) => {
    if (nextUnit === economyUnit) return;
    const parsed = parsePositiveNumber(economyRaw, "Fuel economy", "decimal");
    if (parsed.ok) {
      setEconomyRaw(formatEconomyForUnit(baseLPer100km, nextUnit));
    }
    setEconomyUnit(nextUnit);
    setUserEdited(true);
  };

  const handleReset = () => {
    setBudgetRaw("20");
    const econ =
      defaultEconomyUnit === "mpg_us"
        ? "32"
        : defaultEconomyUnit === "mpg_uk"
          ? "38.4"
          : defaultEconomyUnit === "km_per_l"
            ? "13.5"
            : "7.4";
    setEconomyRaw(econ);
    setEconomyUnit(defaultEconomyUnit);
    setBaseLPer100km(toLPer100km(Number(econ), defaultEconomyUnit));
    setUserEdited(false);
    onResetPrice();
  };

  const handleCopyLink = async () => {
    const hash = encodeCostHash({
      tab: "budget",
      cur: currency,
      b: budgetRaw,
      p: priceRaw,
      pu: priceUnit,
      e: economyRaw,
      eu: economyUnit,
    });
    const url = `${window.location.origin}${window.location.pathname}${hash}`;
    window.history.replaceState(null, "", hash);
    await navigator.clipboard?.writeText(url);
    onToast("Shareable link copied");
  };

  const handleCopySummary = async () => {
    if (!result || !parsedBudget.ok) return;
    const primaryDist = preferMiles
      ? `${formatNumber(result.distanceMiles, { decimals: 1, locale })} miles`
      : `${formatNumber(result.distanceKm, { decimals: 1, locale })} km`;
    const summary = `${formatCurrency(parsedBudget.value, currency, locale)} buys ${formatNumber(
      result.fuelBoughtInPriceUnit,
      { decimals: 2, locale },
    )} ${VOLUME_UNIT_LABELS[debounced.priceUnit]} and covers ${primaryDist}.`;
    await navigator.clipboard?.writeText(summary);
    onToast("Summary copied");
  };

  const formulaText =
    result && parsedBudget.ok && parsedPrice.ok
      ? `${formatCurrency(parsedBudget.value, currency, locale)} / ${formatCurrency(
          effectivePrice,
          currency,
          locale,
        )} = ${formatNumber(result.fuelBoughtInPriceUnit, { decimals: 2, locale })} ${
          VOLUME_UNIT_LABELS[debounced.priceUnit]
        } -> ${formatNumber(result.distanceMiles, { decimals: 1, locale })} mi (${formatNumber(
          result.distanceKm,
          { decimals: 1, locale },
        )} km)`
      : "";

  const curCfg = CURRENCY_CONFIG[currency];
  const priceHint = priceResetNotice ? (
    <span className="font-medium text-[var(--guide-rust)]">{priceResetNotice}</span>
  ) : priceEdited ? (
    <span className="inline-flex flex-wrap items-center gap-2">
      <span>Your price</span>
      <button
        type="button"
        onClick={onResetPrice}
        className="cursor-pointer font-semibold text-[var(--calc-brand-violet)] underline underline-offset-2"
      >
        Reset to example
      </button>
    </span>
  ) : (
    <span>
      Example price ({formatCurrency(Number(curCfg.examplePrice), currency, locale)}/
      {VOLUME_UNIT_LABELS[curCfg.priceUnit]}). Enter what you pay.
    </span>
  );

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8">
      <div className="min-w-0 max-w-[720px] space-y-3.5">
        <div className="space-y-2">
          <Input
            variant="cost"
            id="gb-budget"
            label="Your gas budget"
            inputMode="decimal"
            value={budgetRaw}
            onChange={(e) => {
              setBudgetRaw(e.target.value);
              setUserEdited(true);
            }}
            unitSuffix={currency}
            error={!parsedBudget.ok ? parsedBudget.error : undefined}
          />
          <div className="flex flex-nowrap items-center gap-1.5 overflow-x-auto pb-0.5 touch-pan-x">
            {BUDGET_PRESETS.map((amt) => (
              <Chip
                key={amt}
                interactive
                selected={budgetRaw === String(amt)}
                onClick={() => {
                  setBudgetRaw(String(amt));
                  setUserEdited(true);
                }}
                className="shrink-0"
              >
                {formatCurrency(amt, currency, locale, 0)}
              </Chip>
            ))}
          </div>
        </div>

        <Input
          variant="cost"
          id="gb-price"
          label="Fuel price"
          inputMode="decimal"
          value={priceRaw}
          onChange={(e) => onPriceRawChange(e.target.value)}
          hint={priceHint}
          labelRight={
            <SegmentedControl
              variant="cost"
              ariaLabel="Fuel price unit"
              options={VOLUME_OPTIONS}
              value={priceUnit}
              onChange={onPriceUnitChange}
            />
          }
          error={!parsedPrice.ok ? parsedPrice.error : undefined}
        />

        <Input
          variant="cost"
          id="gb-economy"
          label="Fuel economy"
          inputMode="decimal"
          value={economyRaw}
          onChange={(e) => handleEconomyChange(e.target.value)}
          labelRight={
            <SegmentedControl
              variant="cost"
              ariaLabel="Fuel economy unit"
              options={ECONOMY_OPTIONS}
              value={economyUnit}
              onChange={handleEconomyUnitChange}
            />
          }
          error={!parsedEconomy.ok ? parsedEconomy.error : undefined}
          warning={economyWarning}
        />

        <div className="flex justify-end">
          <Button variant="ghost" size="sm" onClick={handleReset}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </Button>
        </div>
      </div>

      <div
        ref={resultRef}
        id="calc-result-panel"
        className="scroll-mt-24 border-t border-[var(--calc-divider)] pt-5 lg:border-t-0 lg:pt-0"
      >
        <span className="sr-only" aria-live="polite">
          {liveAnnouncement}
        </span>

        <div className="flex min-h-[320px] flex-col justify-between gap-4 rounded-[var(--calc-result-radius)] bg-[var(--calc-result-bg)] p-[16px] text-[var(--calc-ink)]">
          {result && parsedBudget.ok ? (
            <>
              <div className="space-y-1">
                <span className="text-[13px] font-semibold text-[var(--calc-muted)]">
                  Distance your budget covers
                </span>
                <div className="flex flex-wrap items-baseline gap-2">
                  <span className="tabular-nums text-[36px] font-bold leading-[1.15] tracking-tight text-[var(--calc-brand-violet)]">
                    {formatNumber(preferMiles ? result.distanceMiles : result.distanceKm, {
                      decimals: 1,
                      locale,
                    })}
                  </span>
                  <span className="text-[18px] font-bold text-[var(--calc-ink)]">
                    {preferMiles ? "miles" : "km"}
                  </span>
                </div>
                <p className="text-[14px] text-[var(--calc-muted)]">
                  On {formatCurrency(parsedBudget.value, currency, locale)} at{" "}
                  {formatCurrency(effectivePrice, currency, locale)} /{" "}
                  {VOLUME_UNIT_LABELS[debounced.priceUnit]}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-[8px] border border-[var(--calc-divider)] bg-[var(--calc-card-bg)] p-3">
                  <div className="text-[12px] font-medium text-[var(--calc-muted)]">
                    Fuel bought
                  </div>
                  <div className="tabular-nums mt-0.5 text-[16px] font-bold text-[var(--calc-ink)]">
                    {formatNumber(result.fuelBoughtInPriceUnit, { decimals: 2, locale })}{" "}
                    {VOLUME_UNIT_LABELS[debounced.priceUnit]}
                  </div>
                </div>
                <div className="rounded-[8px] border border-[var(--calc-divider)] bg-[var(--calc-card-bg)] p-3">
                  <div className="text-[12px] font-medium text-[var(--calc-muted)]">
                    {preferMiles ? "In kilometres" : "In miles"}
                  </div>
                  <div className="tabular-nums mt-0.5 text-[16px] font-bold text-[var(--calc-ink)]">
                    {formatNumber(preferMiles ? result.distanceKm : result.distanceMiles, {
                      decimals: 1,
                      locale,
                    })}{" "}
                    {preferMiles ? "km" : "mi"}
                  </div>
                </div>
              </div>

              <ResultActions
                variant="cost"
                formulaText={formulaText}
                onCopyLink={handleCopyLink}
                onCopySummary={handleCopySummary}
                onPrint={() => window.print()}
              />
            </>
          ) : (
            <div className="flex flex-1 flex-col items-center justify-center text-center">
              <div className="tabular-nums text-[36px] font-bold text-[var(--calc-muted)]">—</div>
              <p className="mt-1 text-[16px] font-semibold text-[var(--calc-ink)]">
                Enter your numbers to see the cost
              </p>
              <p className="mt-1 text-[14px] text-[var(--calc-muted)]">
                Fix the highlighted field to see how far your money goes.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
