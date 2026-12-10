"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import {
  CurrencyCode,
  DistanceUnit,
  EconomyUnit,
  TANK_LEVEL_LABELS,
  TankLevelKey,
  VOLUME_UNIT_LABELS,
  VolumeUnit,
  calculateFillupCost,
  formatCurrency,
  formatNumber,
  parseOptionalPositiveNumber,
  parsePositiveNumber,
} from "@/lib/calc";
import { Button, Input, SegmentedControl } from "@/components/ui";
import { CostHashState, encodeCostHash } from "./costTypes";
import type { LiveSummary } from "./DriveCostTab";
import { ResultActions } from "./ResultActions";
import { ECONOMY_OPTIONS, VOLUME_OPTIONS } from "./types";
import { useDebouncedValue } from "./useDebouncedValue";

export interface FillUpCostTabProps {
  currency: CurrencyCode;
  locale: string;
  defaultDistanceUnit: DistanceUnit;
  defaultVolumeUnit: VolumeUnit;
  defaultEconomyUnit: EconomyUnit;
  initialHash: CostHashState | null;
  onToast: (msg: string) => void;
  onLiveSummary?: (summary: LiveSummary | null) => void;
  resultRef?: React.RefObject<HTMLDivElement | null>;
}

const TANK_LEVEL_OPTIONS: ReadonlyArray<{ value: TankLevelKey; label: string }> = [
  { value: "empty", label: "Empty" },
  { value: "quarter", label: "1/4" },
  { value: "half", label: "1/2" },
  { value: "three_quarters", label: "3/4" },
];

export function FillUpCostTab({
  currency,
  locale,
  defaultDistanceUnit,
  defaultVolumeUnit,
  defaultEconomyUnit,
  initialHash,
  onToast,
  onLiveSummary,
  resultRef,
}: FillUpCostTabProps) {
  const defaultTank = defaultVolumeUnit === "L" ? "50" : "12";
  const defaultPrice = defaultVolumeUnit === "L" ? "1.80" : defaultVolumeUnit === "gal_uk" ? "6.50" : "3.60";
  const defaultEcon =
    defaultEconomyUnit === "mpg_us"
      ? "32"
      : defaultEconomyUnit === "mpg_uk"
        ? "38.4"
        : defaultEconomyUnit === "km_per_l"
          ? "13.5"
          : "7.4";

  const [tankRaw, setTankRaw] = React.useState(initialHash?.t ?? defaultTank);
  const [tankUnit, setTankUnit] = React.useState<VolumeUnit>(initialHash?.tu ?? defaultVolumeUnit);
  const [fuelLeft, setFuelLeft] = React.useState<TankLevelKey>(initialHash?.fl ?? "half");
  const [priceRaw, setPriceRaw] = React.useState(initialHash?.p ?? defaultPrice);
  const [priceUnit, setPriceUnit] = React.useState<VolumeUnit>(
    initialHash?.pu ?? defaultVolumeUnit,
  );
  const [economyRaw, setEconomyRaw] = React.useState(initialHash?.e ?? defaultEcon);
  const [economyUnit, setEconomyUnit] = React.useState<EconomyUnit>(
    initialHash?.eu ?? defaultEconomyUnit,
  );
  const [userEdited, setUserEdited] = React.useState(Boolean(initialHash?.t));

  React.useEffect(() => {
    if (!userEdited) {
      setTankRaw(defaultVolumeUnit === "L" ? "50" : "12");
      setTankUnit(defaultVolumeUnit);
      setPriceRaw(defaultVolumeUnit === "L" ? "1.80" : defaultVolumeUnit === "gal_uk" ? "6.50" : "3.60");
      setPriceUnit(defaultVolumeUnit);
      setEconomyRaw(
        defaultEconomyUnit === "mpg_us"
          ? "32"
          : defaultEconomyUnit === "mpg_uk"
            ? "38.4"
            : defaultEconomyUnit === "km_per_l"
              ? "13.5"
              : "7.4",
      );
      setEconomyUnit(defaultEconomyUnit);
    }
  }, [defaultVolumeUnit, defaultEconomyUnit, userEdited]);

  const debounced = useDebouncedValue(
    { tankRaw, tankUnit, fuelLeft, priceRaw, priceUnit, economyRaw, economyUnit },
    120,
  );

  const parsedTank = parsePositiveNumber(debounced.tankRaw, "Tank size");
  const parsedPrice = parsePositiveNumber(debounced.priceRaw, "Fuel price");
  const parsedEconomy = parseOptionalPositiveNumber(debounced.economyRaw, "Fuel economy");

  const canCompute = parsedTank.ok && parsedPrice.ok && parsedEconomy.ok;

  const result = canCompute
    ? calculateFillupCost({
        tankSize: parsedTank.value,
        tankUnit: debounced.tankUnit,
        fuelLeft: debounced.fuelLeft,
        price: parsedPrice.value,
        priceUnit: debounced.priceUnit,
        economy: parsedEconomy.value,
        economyUnit: debounced.economyUnit,
      })
    : null;

  const liveAnnouncement = useDebouncedValue(
    result
      ? `Cost to fill up ${formatCurrency(result.costToFill, currency, locale)} for ${formatNumber(
          result.fuelNeededInPriceUnit,
          { decimals: 2, locale },
        )} ${VOLUME_UNIT_LABELS[debounced.priceUnit]}.`
      : "Enter valid positive numbers to estimate fill-up cost.",
    450,
  );

  React.useEffect(() => {
    if (!onLiveSummary) return;
    if (!result) {
      onLiveSummary(null);
      return;
    }
    onLiveSummary({
      label: "Cost to fill",
      primary: formatCurrency(result.costToFill, currency, locale),
      secondary: `${formatNumber(result.fuelNeededInPriceUnit, { decimals: 2, locale })} ${
        VOLUME_UNIT_LABELS[debounced.priceUnit]
      }`,
    });
  }, [result, currency, locale, debounced.priceUnit, onLiveSummary]);

  const handleReset = () => {
    setTankRaw(defaultTank);
    setTankUnit(defaultVolumeUnit);
    setFuelLeft("half");
    setPriceRaw(defaultPrice);
    setPriceUnit(defaultVolumeUnit);
    setEconomyRaw(defaultEcon);
    setEconomyUnit(defaultEconomyUnit);
    setUserEdited(false);
  };

  const handleCopyLink = async () => {
    const hash = encodeCostHash({
      tab: "fillup",
      cur: currency,
      t: tankRaw,
      tu: tankUnit,
      fl: fuelLeft,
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
    if (!result) return;
    const summary = `Fill-Up Cost (${TANK_LEVEL_LABELS[debounced.fuelLeft]} left): ${formatCurrency(
      result.costToFill,
      currency,
      locale,
    )} for ${formatNumber(result.fuelNeededInPriceUnit, { decimals: 2, locale })} ${
      VOLUME_UNIT_LABELS[debounced.priceUnit]
    }.`;
    await navigator.clipboard?.writeText(summary);
    onToast("Summary copied");
  };

  const formulaText =
    result && parsedTank.ok && parsedPrice.ok
      ? `${formatNumber(parsedTank.value, { decimals: 1, locale })} ${
          VOLUME_UNIT_LABELS[debounced.tankUnit]
        } x (1 - ${result.fractionLeft}) = ${formatNumber(result.fuelNeededInPriceUnit, {
          decimals: 2,
          locale,
        })} ${VOLUME_UNIT_LABELS[debounced.priceUnit]} x ${formatCurrency(
          parsedPrice.value,
          currency,
          locale,
        )} = ${formatCurrency(result.costToFill, currency, locale)}`
      : "";

  const preferMiles = defaultDistanceUnit === "mi";

  return (
    <div className="grid gap-5 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-8">
      <div className="min-w-0 max-w-[720px] space-y-3.5">
        <Input
          variant="cost"
          id="fu-tank"
          label="Tank size"
          inputMode="decimal"
          value={tankRaw}
          onChange={(e) => {
            setTankRaw(e.target.value);
            setUserEdited(true);
          }}
          labelRight={
            <SegmentedControl
              variant="cost"
              ariaLabel="Tank volume unit"
              options={VOLUME_OPTIONS}
              value={tankUnit}
              onChange={(u) => {
                setTankUnit(u);
                setPriceUnit(u);
                setUserEdited(true);
              }}
            />
          }
          error={!parsedTank.ok ? parsedTank.error : undefined}
        />

        <div className="flex flex-col gap-1.5">
          <span className="text-[14px] font-semibold leading-snug text-[var(--calc-ink)]">
            Fuel left now
          </span>
          <SegmentedControl
            variant="cost"
            ariaLabel="Fuel left in tank"
            options={TANK_LEVEL_OPTIONS}
            value={fuelLeft}
            onChange={setFuelLeft}
          />
        </div>

        <Input
          variant="cost"
          id="fu-price"
          label="Fuel price"
          inputMode="decimal"
          value={priceRaw}
          onChange={(e) => {
            setPriceRaw(e.target.value);
            setUserEdited(true);
          }}
          hint="Example price. Enter what you pay."
          labelRight={
            <SegmentedControl
              variant="cost"
              ariaLabel="Fuel price unit"
              options={VOLUME_OPTIONS}
              value={priceUnit}
              onChange={(u) => {
                setPriceUnit(u);
                setUserEdited(true);
              }}
            />
          }
          error={!parsedPrice.ok ? parsedPrice.error : undefined}
        />

        <Input
          variant="cost"
          id="fu-economy"
          label="Fuel economy (optional)"
          inputMode="decimal"
          value={economyRaw}
          onChange={(e) => {
            setEconomyRaw(e.target.value);
            setUserEdited(true);
          }}
          labelRight={
            <SegmentedControl
              variant="cost"
              ariaLabel="Fuel economy unit"
              options={ECONOMY_OPTIONS}
              value={economyUnit}
              onChange={(u) => {
                setEconomyUnit(u);
                setUserEdited(true);
              }}
            />
          }
          error={!parsedEconomy.ok ? parsedEconomy.error : undefined}
          placeholder="Optional, e.g. 32"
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
          {result ? (
            <>
              <div className="space-y-1">
                <span className="text-[13px] font-semibold text-[var(--calc-muted)]">
                  Cost to fill up
                </span>
                <div className="tabular-nums text-[36px] font-bold leading-[1.15] tracking-tight text-[var(--calc-brand-violet)]">
                  {formatCurrency(result.costToFill, currency, locale)}
                </div>
                <p className="text-[14px] text-[var(--calc-muted)]">
                  From {TANK_LEVEL_LABELS[debounced.fuelLeft]} to Full
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-[8px] border border-[var(--calc-divider)] bg-[var(--calc-card-bg)] p-3">
                  <div className="text-[12px] font-medium text-[var(--calc-muted)]">
                    Fuel needed
                  </div>
                  <div className="tabular-nums mt-0.5 text-[16px] font-bold text-[var(--calc-ink)]">
                    {formatNumber(result.fuelNeededInPriceUnit, { decimals: 2, locale })}{" "}
                    {VOLUME_UNIT_LABELS[debounced.priceUnit]}
                  </div>
                </div>
                <div className="rounded-[8px] border border-[var(--calc-divider)] bg-[var(--calc-card-bg)] p-3">
                  <div className="text-[12px] font-medium text-[var(--calc-muted)]">
                    Range after fill
                  </div>
                  <div className="tabular-nums mt-0.5 text-[16px] font-bold text-[var(--calc-ink)]">
                    {result.rangeAfterFillMiles !== null && result.rangeAfterFillKm !== null
                      ? `${formatNumber(
                          preferMiles ? result.rangeAfterFillMiles : result.rangeAfterFillKm,
                          { decimals: 0, locale },
                        )} ${preferMiles ? "mi" : "km"}`
                      : "—"}
                  </div>
                  <div className="mt-0.5 text-[12px] text-[var(--calc-muted)]">
                    {result.rangeAfterFillMiles !== null && result.rangeAfterFillKm !== null
                      ? `${formatNumber(
                          preferMiles ? result.rangeAfterFillKm : result.rangeAfterFillMiles,
                          { decimals: 0, locale },
                        )} ${preferMiles ? "km" : "mi"}`
                      : "Add economy to estimate"}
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
              <p className="text-[16px] font-semibold text-[var(--calc-ink)]">
                Enter your numbers to see the cost
              </p>
              <p className="mt-1 text-[14px] text-[var(--calc-muted)]">
                Fix the highlighted field to update your fill-up breakdown.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
