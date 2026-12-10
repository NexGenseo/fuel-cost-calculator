"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import {
  CURRENCY_CONFIG,
  CurrencyCode,
  DistanceUnit,
  EconomyUnit,
  TANK_LEVEL_LABELS,
  TankLevelKey,
  VOLUME_UNIT_LABELS,
  VolumeUnit,
  calculateFillupCost,
  formatCurrency,
  formatEconomyForUnit,
  formatNumber,
  formatVolumeForUnit,
  getEconomyPlausibilityWarning,
  parseNonNegativeNumber,
  parseOptionalPositiveNumber,
  parsePositiveNumber,
  toLPer100km,
  toLitres,
} from "@/lib/calc";
import { Button, Input, SegmentedControl } from "@/components/ui";
import { CostHashState, encodeCostHash } from "./costTypes";
import type { LiveSummary, SharedPriceState } from "./DriveCostTab";
import { ResultActions } from "./ResultActions";
import { ECONOMY_OPTIONS, VOLUME_OPTIONS } from "./types";
import { useDebouncedValue } from "./useDebouncedValue";

export interface FillUpCostTabProps {
  currency: CurrencyCode;
  locale: string;
  defaultDistanceUnit: DistanceUnit;
  defaultVolumeUnit: VolumeUnit;
  defaultEconomyUnit: EconomyUnit;
  priceState: SharedPriceState;
  initialHash: CostHashState | null;
  onToast: (msg: string) => void;
  onLiveSummary?: (summary: LiveSummary | null) => void;
  resultRef?: React.RefObject<HTMLDivElement | null>;
}

const TANK_LEVEL_OPTIONS: ReadonlyArray<{ value: TankLevelKey; label: string }> = [
  { value: "empty", label: "Empty" },
  { value: "quarter", label: "1/4 full" },
  { value: "half", label: "1/2 full" },
  { value: "three_quarters", label: "3/4 full" },
];

export function FillUpCostTab({
  currency,
  locale,
  defaultDistanceUnit,
  defaultVolumeUnit,
  defaultEconomyUnit,
  priceState,
  initialHash,
  onToast,
  onLiveSummary,
  resultRef,
}: FillUpCostTabProps) {
  const defaultTank = defaultVolumeUnit === "L" ? "50" : "12";
  const defaultEcon =
    defaultEconomyUnit === "mpg_us"
      ? "32"
      : defaultEconomyUnit === "mpg_uk"
        ? "38.4"
        : defaultEconomyUnit === "km_per_l"
          ? "13.5"
          : "7.4";

  const initTankUnit = initialHash?.tu ?? defaultVolumeUnit;
  const initTankRaw = initialHash?.t ?? defaultTank;
  const initEconUnit = initialHash?.eu ?? defaultEconomyUnit;
  const initEconRaw = initialHash?.e ?? defaultEcon;

  const [tankRaw, setTankRaw] = React.useState(initTankRaw);
  const [tankUnit, setTankUnit] = React.useState<VolumeUnit>(initTankUnit);
  const [baseTankLitres, setBaseTankLitres] = React.useState(() => {
    const p = parsePositiveNumber(initTankRaw, "Tank size", "thousands");
    return p.ok ? toLitres(p.value, initTankUnit) : toLitres(12, "gal_us");
  });

  const [fuelLeft, setFuelLeft] = React.useState<TankLevelKey>(initialHash?.fl ?? "half");

  const [economyRaw, setEconomyRaw] = React.useState(initEconRaw);
  const [economyUnit, setEconomyUnit] = React.useState<EconomyUnit>(initEconUnit);
  const [baseLPer100km, setBaseLPer100km] = React.useState(() => {
    const p = parsePositiveNumber(initEconRaw, "Fuel economy", "decimal");
    return p.ok ? toLPer100km(p.value, initEconUnit) : toLPer100km(32, "mpg_us");
  });

  const [userEdited, setUserEdited] = React.useState(Boolean(initialHash?.t));

  React.useEffect(() => {
    if (!userEdited) {
      const tank = defaultVolumeUnit === "L" ? "50" : "12";
      const econ =
        defaultEconomyUnit === "mpg_us"
          ? "32"
          : defaultEconomyUnit === "mpg_uk"
            ? "38.4"
            : defaultEconomyUnit === "km_per_l"
              ? "13.5"
              : "7.4";
      setTankRaw(tank);
      setTankUnit(defaultVolumeUnit);
      setBaseTankLitres(toLitres(Number(tank), defaultVolumeUnit));
      setEconomyRaw(econ);
      setEconomyUnit(defaultEconomyUnit);
      setBaseLPer100km(toLPer100km(Number(econ), defaultEconomyUnit));
    }
  }, [defaultVolumeUnit, defaultEconomyUnit, userEdited]);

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
      tankRaw,
      tankUnit,
      fuelLeft,
      priceRaw,
      priceUnit,
      basePricePerLitre,
      economyRaw,
      economyUnit,
    },
    120,
  );

  const parsedTank = parsePositiveNumber(debounced.tankRaw, "Tank size", "thousands");
  const parsedPrice = parseNonNegativeNumber(debounced.priceRaw, "Fuel price", "decimal");
  const parsedEconomy = parseOptionalPositiveNumber(
    debounced.economyRaw,
    "Fuel economy",
    "decimal",
  );

  const economyWarning =
    parsedEconomy.ok && parsedEconomy.value !== null
      ? getEconomyPlausibilityWarning(parsedEconomy.value, debounced.economyUnit)
      : undefined;

  const canCompute = parsedTank.ok && parsedPrice.ok && parsedEconomy.ok;
  const effectivePrice = debounced.basePricePerLitre * toLitres(1, debounced.priceUnit);

  const result = canCompute
    ? calculateFillupCost({
        tankSize: parsedTank.value,
        tankUnit: debounced.tankUnit,
        fuelLeft: debounced.fuelLeft,
        price: effectivePrice,
        priceUnit: debounced.priceUnit,
        economy: parsedEconomy.value,
        economyUnit: debounced.economyUnit,
      })
    : null;

  const liveAnnouncement = useDebouncedValue(
    result
      ? `Fill-up cost ${formatCurrency(result.costToFill, currency, locale)} for ${formatNumber(
          result.fuelNeededInPriceUnit,
          { decimals: 2, locale },
        )} ${VOLUME_UNIT_LABELS[debounced.priceUnit]}.`
      : "Enter your numbers to see the cost.",
    450,
  );

  React.useEffect(() => {
    if (!onLiveSummary) return;
    if (!result) {
      onLiveSummary(null);
      return;
    }
    onLiveSummary({
      label: "Cost to fill up",
      primary: formatCurrency(result.costToFill, currency, locale),
      secondary: `${formatNumber(result.fuelNeededInPriceUnit, { decimals: 2, locale })} ${
        VOLUME_UNIT_LABELS[debounced.priceUnit]
      }`,
    });
  }, [result, debounced.priceUnit, currency, locale, onLiveSummary]);

  const handleTankChange = (raw: string) => {
    setTankRaw(raw);
    setUserEdited(true);
    const parsed = parsePositiveNumber(raw, "Tank size", "thousands");
    if (parsed.ok) {
      setBaseTankLitres(toLitres(parsed.value, tankUnit));
    }
  };

  const handleTankUnitChange = (nextUnit: VolumeUnit) => {
    if (nextUnit === tankUnit) return;
    const parsed = parsePositiveNumber(tankRaw, "Tank size", "thousands");
    if (parsed.ok) {
      setTankRaw(formatVolumeForUnit(baseTankLitres, nextUnit));
    }
    setTankUnit(nextUnit);
    setUserEdited(true);
  };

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
    const tank = defaultVolumeUnit === "L" ? "50" : "12";
    const econ =
      defaultEconomyUnit === "mpg_us"
        ? "32"
        : defaultEconomyUnit === "mpg_uk"
          ? "38.4"
          : defaultEconomyUnit === "km_per_l"
            ? "13.5"
            : "7.4";
    setTankRaw(tank);
    setTankUnit(defaultVolumeUnit);
    setBaseTankLitres(toLitres(Number(tank), defaultVolumeUnit));
    setFuelLeft("half");
    setEconomyRaw(econ);
    setEconomyUnit(defaultEconomyUnit);
    setBaseLPer100km(toLPer100km(Number(econ), defaultEconomyUnit));
    setUserEdited(false);
    onResetPrice();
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
    const summary = `Fill-Up Cost (${TANK_LEVEL_LABELS[debounced.fuelLeft]}): ${formatCurrency(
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
          effectivePrice,
          currency,
          locale,
        )} = ${formatCurrency(result.costToFill, currency, locale)}`
      : "";

  const preferMiles = defaultDistanceUnit === "mi";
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
        <Input
          variant="cost"
          id="fu-tank"
          label="Tank size"
          inputMode="decimal"
          value={tankRaw}
          onChange={(e) => handleTankChange(e.target.value)}
          labelRight={
            <SegmentedControl
              variant="cost"
              ariaLabel="Tank volume unit"
              options={VOLUME_OPTIONS}
              value={tankUnit}
              onChange={handleTankUnitChange}
            />
          }
          error={!parsedTank.ok ? parsedTank.error : undefined}
        />

        <div className="flex flex-col gap-1.5">
          <span className="text-[14px] font-semibold leading-snug text-[var(--calc-ink)]">
            Tank is currently
          </span>
          <SegmentedControl
            variant="cost"
            ariaLabel="Tank is currently"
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
          id="fu-economy"
          label="Fuel economy (optional)"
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
              <div className="tabular-nums text-[36px] font-bold text-[var(--calc-muted)]">—</div>
              <p className="mt-1 text-[16px] font-semibold text-[var(--calc-ink)]">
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
