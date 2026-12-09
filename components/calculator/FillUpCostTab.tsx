"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import {
  CurrencyCode,
  DistanceUnit,
  ECONOMY_UNIT_LABELS,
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
import { Button, Card, Input, SegmentedControl, Stat } from "@/components/ui";
import { CostHashState, encodeCostHash } from "./costTypes";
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
}: FillUpCostTabProps) {
  const defaultTank = defaultVolumeUnit === "L" ? "50" : "12";
  const defaultPrice = defaultVolumeUnit === "L" ? "1.80" : defaultVolumeUnit === "gal_uk" ? "6.50" : "3.95";
  const defaultEcon =
    defaultEconomyUnit === "mpg_us"
      ? "30"
      : defaultEconomyUnit === "mpg_uk"
        ? "36"
        : defaultEconomyUnit === "km_per_l"
          ? "12.8"
          : "7.8";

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
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="min-w-0 space-y-4">
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--ink-2)]">
              Tank size
            </span>
            <SegmentedControl
              ariaLabel="Tank volume unit"
              size="sm"
              options={VOLUME_OPTIONS}
              value={tankUnit}
              onChange={(u) => {
                setTankUnit(u);
                setPriceUnit(u);
                setUserEdited(true);
              }}
            />
          </div>
          <Input
            id="fu-tank"
            label="Tank capacity"
            inputMode="decimal"
            value={tankRaw}
            onChange={(e) => {
              setTankRaw(e.target.value);
              setUserEdited(true);
            }}
            unitSuffix={VOLUME_UNIT_LABELS[tankUnit]}
            error={!parsedTank.ok ? parsedTank.error : undefined}
          />
        </div>

        <div className="space-y-1.5">
          <span className="font-mono block text-xs font-medium uppercase tracking-[0.06em] text-[var(--ink-2)]">
            Fuel left now
          </span>
          <SegmentedControl
            ariaLabel="Fuel left in tank"
            options={TANK_LEVEL_OPTIONS}
            value={fuelLeft}
            onChange={setFuelLeft}
          />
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
            id="fu-price"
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
              Fuel economy (optional)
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
            id="fu-economy"
            label="Economy for range estimate"
            inputMode="decimal"
            value={economyRaw}
            onChange={(e) => {
              setEconomyRaw(e.target.value);
              setUserEdited(true);
            }}
            unitSuffix={ECONOMY_UNIT_LABELS[economyUnit]}
            error={!parsedEconomy.ok ? parsedEconomy.error : undefined}
            placeholder="Optional, e.g. 30"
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
        {result ? (
          <>
            <div className="space-y-1.5">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--display-muted)]">
                Cost to fill up
              </span>
              <div className="tabular-nums text-4xl font-extrabold tracking-tight text-[var(--accent)] sm:text-5xl">
                {formatCurrency(result.costToFill, currency, locale)}
              </div>
              <p className="font-mono text-xs text-[var(--display-muted)]">
                From {TANK_LEVEL_LABELS[debounced.fuelLeft]} to Full
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Stat
                value={`${formatNumber(result.fuelNeededInPriceUnit, { decimals: 2, locale })} ${
                  VOLUME_UNIT_LABELS[debounced.priceUnit]
                }`}
                label="Fuel needed"
                highlight
              />
              <Stat
                value={
                  result.rangeAfterFillMiles !== null && result.rangeAfterFillKm !== null
                    ? `${formatNumber(
                        preferMiles ? result.rangeAfterFillMiles : result.rangeAfterFillKm,
                        { decimals: 0, locale },
                      )} ${preferMiles ? "mi" : "km"}`
                    : "—"
                }
                label="Range after fill"
                hint={
                  result.rangeAfterFillMiles !== null && result.rangeAfterFillKm !== null
                    ? `${formatNumber(
                        preferMiles ? result.rangeAfterFillKm : result.rangeAfterFillMiles,
                        { decimals: 0, locale },
                      )} ${preferMiles ? "km" : "mi"}`
                    : "Add economy to estimate"
                }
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
              Enter valid positive numbers to estimate fill-up cost
            </p>
            <p className="mt-1 text-sm text-[var(--display-muted)]">
              Fix the highlighted field to update your fill-up breakdown.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
