"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import {
  CurrencyCode,
  ECONOMY_UNIT_LABELS,
  EconomyUnit,
  VOLUME_UNIT_LABELS,
  VolumeUnit,
  calculateRange,
  formatCurrency,
  formatNumber,
  parseOptionalPositiveNumber,
  parsePositiveNumber,
} from "@/lib/calc";
import { Button, Callout, Card, Input, SegmentedControl, Stat } from "@/components/ui";
import { ECONOMY_OPTIONS, VOLUME_OPTIONS } from "./types";
import { useDebouncedValue } from "./useDebouncedValue";

export interface RangeTabProps {
  currency: CurrencyCode;
  locale: string;
}

export function RangeTab({ currency, locale }: RangeTabProps) {
  const [tankRaw, setTankRaw] = React.useState("50");
  const [tankUnit, setTankUnit] = React.useState<VolumeUnit>("L");
  const [economyRaw, setEconomyRaw] = React.useState("7.0");
  const [economyUnit, setEconomyUnit] = React.useState<EconomyUnit>("l_per_100km");
  const [priceRaw, setPriceRaw] = React.useState("");
  const [priceUnit, setPriceUnit] = React.useState<VolumeUnit>("L");

  const debounced = useDebouncedValue(
    { tankRaw, tankUnit, economyRaw, economyUnit, priceRaw, priceUnit },
    120,
  );

  const parsedTank = parsePositiveNumber(debounced.tankRaw, "Tank size");
  const parsedEconomy = parsePositiveNumber(debounced.economyRaw, "Fuel economy");
  const parsedPrice = parseOptionalPositiveNumber(debounced.priceRaw, "Fuel price");

  const canCompute = parsedTank.ok && parsedEconomy.ok && parsedPrice.ok;

  const result = canCompute
    ? calculateRange({
        tankSize: parsedTank.value,
        tankUnit: debounced.tankUnit,
        economy: parsedEconomy.value,
        economyUnit: debounced.economyUnit,
        price: parsedPrice.value,
        priceUnit: debounced.priceUnit,
      })
    : null;

  const handleReset = () => {
    setTankRaw("50");
    setTankUnit("L");
    setEconomyRaw("7.0");
    setEconomyUnit("l_per_100km");
    setPriceRaw("");
    setPriceUnit("L");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="min-w-0 space-y-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--muted)]">
              Tank unit
            </span>
            <SegmentedControl
              ariaLabel="Tank volume unit"
              size="sm"
              options={VOLUME_OPTIONS}
              value={tankUnit}
              onChange={(u) => {
                setTankUnit(u);
                setPriceUnit(u);
              }}
            />
          </div>
          <Input
            id="range-tank"
            label="Fuel tank capacity"
            inputMode="decimal"
            value={tankRaw}
            onChange={(e) => setTankRaw(e.target.value)}
            unitSuffix={VOLUME_UNIT_LABELS[tankUnit]}
            error={!parsedTank.ok ? parsedTank.error : undefined}
          />
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--muted)]">
              Economy unit
            </span>
            <SegmentedControl
              ariaLabel="Range economy unit"
              size="sm"
              options={ECONOMY_OPTIONS}
              value={economyUnit}
              onChange={setEconomyUnit}
            />
          </div>
          <Input
            id="range-economy"
            label="Vehicle fuel economy"
            inputMode="decimal"
            value={economyRaw}
            onChange={(e) => setEconomyRaw(e.target.value)}
            unitSuffix={ECONOMY_UNIT_LABELS[economyUnit]}
            error={!parsedEconomy.ok ? parsedEconomy.error : undefined}
          />
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--muted)]">
              Price per
            </span>
            <SegmentedControl
              ariaLabel="Fill-up price unit"
              size="sm"
              options={VOLUME_OPTIONS}
              value={priceUnit}
              onChange={setPriceUnit}
            />
          </div>
          <Input
            id="range-price"
            label="Fuel price (optional)"
            inputMode="decimal"
            value={priceRaw}
            onChange={(e) => setPriceRaw(e.target.value)}
            unitSuffix={`${currency} / ${VOLUME_UNIT_LABELS[priceUnit]}`}
            error={!parsedPrice.ok ? parsedPrice.error : undefined}
            placeholder="Example price, e.g. 1.90"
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
        className="flex min-h-[300px] flex-col justify-between gap-5 border-[var(--display-line)] bg-[var(--display-bg)] text-[var(--display-ink)]"
      >
        {result ? (
          <>
            <div className="space-y-1.5">
              <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--display-muted)]">
                Estimated Range
              </span>
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="tabular-nums text-5xl font-bold tracking-tight text-[var(--accent)] sm:text-6xl">
                  {formatNumber(result.rangeKm, { decimals: 0, locale })}
                </span>
                <span className="font-mono text-lg font-semibold text-[var(--display-ink)]">km</span>
                <span className="tabular-nums text-sm text-[var(--display-muted)]">
                  ({formatNumber(result.rangeMiles, { decimals: 0, locale })} mi)
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Stat
                value={`${formatNumber(result.safeStopKm, { decimals: 0, locale })} km`}
                label="Refuel stop (~90%)"
                hint={`${formatNumber(result.safeStopMiles, { decimals: 0, locale })} miles`}
                highlight
              />
              <Stat
                value={
                  result.fillUpCost !== null
                    ? formatCurrency(result.fillUpCost, currency, locale)
                    : "—"
                }
                label="Full tank cost"
                hint={result.fillUpCost !== null ? "Empty to full" : "Add price to estimate"}
              />
            </div>

            <Callout variant="warning" title="Refuel around 90%">
              <span className="text-[var(--display-muted)]">
                Aim to refuel by{" "}
                <strong className="tabular-nums text-[var(--display-ink)]">
                  {formatNumber(result.safeStopKm, { decimals: 0, locale })} km (
                  {formatNumber(result.safeStopMiles, { decimals: 0, locale })} mi)
                </strong>
                .
              </span>
            </Callout>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <p className="text-base font-semibold text-[var(--display-ink)]">
              Enter valid positive numbers to estimate range
            </p>
            <p className="mt-1 text-sm text-[var(--display-muted)]">
              Fix the highlighted field to update your full-tank distance.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
