"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import {
  CurrencyCode,
  DistanceUnit,
  ECONOMY_UNIT_LABELS,
  EconomyUnit,
  VOLUME_UNIT_LABELS,
  VolumeUnit,
  calculateGasBudget,
  formatCurrency,
  formatNumber,
  parsePositiveNumber,
} from "@/lib/calc";
import { Button, Card, Chip, Input, SegmentedControl, Stat } from "@/components/ui";
import { CostHashState, encodeCostHash } from "./costTypes";
import { ResultActions } from "./ResultActions";
import { ECONOMY_OPTIONS, VOLUME_OPTIONS } from "./types";
import { useDebouncedValue } from "./useDebouncedValue";

export interface GasBudgetTabProps {
  currency: CurrencyCode;
  locale: string;
  defaultDistanceUnit: DistanceUnit;
  defaultVolumeUnit: VolumeUnit;
  defaultEconomyUnit: EconomyUnit;
  initialHash: CostHashState | null;
  onToast: (msg: string) => void;
}

const BUDGET_PRESETS = [10, 20, 30, 50, 100] as const;

export function GasBudgetTab({
  currency,
  locale,
  defaultDistanceUnit,
  defaultVolumeUnit,
  defaultEconomyUnit,
  initialHash,
  onToast,
}: GasBudgetTabProps) {
  const defaultPrice = defaultVolumeUnit === "L" ? "1.80" : defaultVolumeUnit === "gal_uk" ? "6.50" : "3.95";
  const defaultEcon =
    defaultEconomyUnit === "mpg_us"
      ? "30"
      : defaultEconomyUnit === "mpg_uk"
        ? "36"
        : defaultEconomyUnit === "km_per_l"
          ? "12.8"
          : "7.8";

  const [budgetRaw, setBudgetRaw] = React.useState(initialHash?.b ?? "20");
  const [priceRaw, setPriceRaw] = React.useState(initialHash?.p ?? defaultPrice);
  const [priceUnit, setPriceUnit] = React.useState<VolumeUnit>(
    initialHash?.pu ?? defaultVolumeUnit,
  );
  const [economyRaw, setEconomyRaw] = React.useState(initialHash?.e ?? defaultEcon);
  const [economyUnit, setEconomyUnit] = React.useState<EconomyUnit>(
    initialHash?.eu ?? defaultEconomyUnit,
  );
  const [userEdited, setUserEdited] = React.useState(Boolean(initialHash?.b));

  React.useEffect(() => {
    if (!userEdited) {
      setPriceRaw(defaultVolumeUnit === "L" ? "1.80" : defaultVolumeUnit === "gal_uk" ? "6.50" : "3.95");
      setPriceUnit(defaultVolumeUnit);
      setEconomyRaw(
        defaultEconomyUnit === "mpg_us"
          ? "30"
          : defaultEconomyUnit === "mpg_uk"
            ? "36"
            : defaultEconomyUnit === "km_per_l"
              ? "12.8"
              : "7.8",
      );
      setEconomyUnit(defaultEconomyUnit);
    }
  }, [defaultVolumeUnit, defaultEconomyUnit, userEdited]);

  const debounced = useDebouncedValue(
    { budgetRaw, priceRaw, priceUnit, economyRaw, economyUnit },
    120,
  );

  const parsedBudget = parsePositiveNumber(debounced.budgetRaw, "Budget");
  const parsedPrice = parsePositiveNumber(debounced.priceRaw, "Fuel price");
  const parsedEconomy = parsePositiveNumber(debounced.economyRaw, "Fuel economy");

  const canCompute = parsedBudget.ok && parsedPrice.ok && parsedEconomy.ok;

  const result = canCompute
    ? calculateGasBudget({
        budget: parsedBudget.value,
        price: parsedPrice.value,
        priceUnit: debounced.priceUnit,
        economy: parsedEconomy.value,
        economyUnit: debounced.economyUnit,
      })
    : null;

  const handleReset = () => {
    setBudgetRaw("20");
    setPriceRaw(defaultPrice);
    setPriceUnit(defaultVolumeUnit);
    setEconomyRaw(defaultEcon);
    setEconomyUnit(defaultEconomyUnit);
    setUserEdited(false);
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
    const primaryDist =
      defaultDistanceUnit === "mi"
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
          parsedPrice.value,
          currency,
          locale,
        )} = ${formatNumber(result.fuelBoughtInPriceUnit, { decimals: 2, locale })} ${
          VOLUME_UNIT_LABELS[debounced.priceUnit]
        } -> ${formatNumber(result.distanceMiles, { decimals: 1, locale })} mi (${formatNumber(
          result.distanceKm,
          { decimals: 1, locale },
        )} km)`
      : "";

  const preferMiles = defaultDistanceUnit === "mi";

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="min-w-0 space-y-4">
        <div className="space-y-2">
          <Input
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
          <div className="flex flex-wrap items-center gap-1.5">
            {BUDGET_PRESETS.map((amt) => (
              <Chip
                key={amt}
                interactive
                selected={budgetRaw === String(amt)}
                onClick={() => {
                  setBudgetRaw(String(amt));
                  setUserEdited(true);
                }}
              >
                {formatCurrency(amt, currency, locale, 0)}
              </Chip>
            ))}
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--ink-2)]">
              Fuel price (example price)
            </span>
            <SegmentedControl
              ariaLabel="Fuel price unit"
              size="sm"
              options={VOLUME_OPTIONS}
              value={priceUnit}
              onChange={(u) => {
                setPriceUnit(u);
                setUserEdited(true);
              }}
            />
          </div>
          <Input
            id="gb-price"
            label="Example fuel price"
            inputMode="decimal"
            value={priceRaw}
            onChange={(e) => {
              setPriceRaw(e.target.value);
              setUserEdited(true);
            }}
            unitSuffix={`${currency} / ${VOLUME_UNIT_LABELS[priceUnit]}`}
            error={!parsedPrice.ok ? parsedPrice.error : undefined}
          />
        </div>

        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--ink-2)]">
              Fuel economy
            </span>
            <SegmentedControl
              ariaLabel="Fuel economy unit"
              size="sm"
              options={ECONOMY_OPTIONS}
              value={economyUnit}
              onChange={(u) => {
                setEconomyUnit(u);
                setUserEdited(true);
              }}
            />
          </div>
          <Input
            id="gb-economy"
            label="Vehicle fuel economy"
            inputMode="decimal"
            value={economyRaw}
            onChange={(e) => {
              setEconomyRaw(e.target.value);
              setUserEdited(true);
            }}
            unitSuffix={ECONOMY_UNIT_LABELS[economyUnit]}
            error={!parsedEconomy.ok ? parsedEconomy.error : undefined}
          />
        </div>

        <div className="flex justify-end">
          <Button variant="ghost" size="sm" onClick={handleReset}>
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </Button>
        </div>
      </div>

      <Card
        aria-live="polite"
        className="flex min-h-[340px] flex-col justify-between gap-4 border-[var(--display-line)] bg-[var(--display-bg)] text-[var(--display-ink)]"
      >
        {result && parsedBudget.ok ? (
          <>
            <div className="space-y-1.5">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--display-muted)]">
                Distance your budget covers
              </span>
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="tabular-nums text-4xl font-extrabold tracking-tight text-[var(--accent)] sm:text-5xl">
                  {formatNumber(preferMiles ? result.distanceMiles : result.distanceKm, {
                    decimals: 1,
                    locale,
                  })}
                </span>
                <span className="font-mono text-lg font-semibold text-[var(--display-ink)]">
                  {preferMiles ? "miles" : "km"}
                </span>
              </div>
              <p className="font-mono text-xs text-[var(--display-muted)]">
                On {formatCurrency(parsedBudget.value, currency, locale)} at{" "}
                {formatCurrency(parsedPrice.ok ? parsedPrice.value : 0, currency, locale)} /{" "}
                {VOLUME_UNIT_LABELS[debounced.priceUnit]}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Stat
                value={`${formatNumber(result.fuelBoughtInPriceUnit, { decimals: 2, locale })} ${
                  VOLUME_UNIT_LABELS[debounced.priceUnit]
                }`}
                label="Fuel bought"
                highlight
              />
              <Stat
                value={`${formatNumber(preferMiles ? result.distanceKm : result.distanceMiles, {
                  decimals: 1,
                  locale,
                })} ${preferMiles ? "km" : "mi"}`}
                label={preferMiles ? "In kilometres" : "In miles"}
              />
            </div>

            <ResultActions
              formulaText={formulaText}
              onCopyLink={handleCopyLink}
              onCopySummary={handleCopySummary}
              onPrint={() => window.print()}
            />
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <p className="text-base font-semibold text-[var(--display-ink)]">
              Enter valid positive numbers to check budget range
            </p>
            <p className="mt-1 text-sm text-[var(--display-muted)]">
              Fix the highlighted field to see how far your money goes.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
