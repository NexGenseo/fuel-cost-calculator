"use client";

import * as React from "react";
import { RotateCcw } from "lucide-react";
import {
  CurrencyCode,
  DISTANCE_UNIT_LABELS,
  DistanceUnit,
  ECONOMY_UNIT_LABELS,
  EconomyUnit,
  VOLUME_UNIT_LABELS,
  VolumeUnit,
  compareCars,
  formatCurrency,
  formatNumber,
  parsePositiveNumber,
} from "@/lib/calc";
import { Badge, Button, Card, Input, SegmentedControl, Stat } from "@/components/ui";
import { DISTANCE_OPTIONS, ECONOMY_OPTIONS, VOLUME_OPTIONS } from "./types";
import { useDebouncedValue } from "./useDebouncedValue";

export interface CompareCarsTabProps {
  currency: CurrencyCode;
  locale: string;
}

export function CompareCarsTab({ currency, locale }: CompareCarsTabProps) {
  const [carARaw, setCarARaw] = React.useState("6.5");
  const [carBRaw, setCarBRaw] = React.useState("9.5");
  const [economyUnit, setEconomyUnit] = React.useState<EconomyUnit>("l_per_100km");
  const [yearlyDistRaw, setYearlyDistRaw] = React.useState("15000");
  const [distanceUnit, setDistanceUnit] = React.useState<DistanceUnit>("km");
  const [priceRaw, setPriceRaw] = React.useState("1.80");
  const [priceUnit, setPriceUnit] = React.useState<VolumeUnit>("L");

  const debounced = useDebouncedValue(
    { carARaw, carBRaw, economyUnit, yearlyDistRaw, distanceUnit, priceRaw, priceUnit },
    120,
  );

  const parsedA = parsePositiveNumber(debounced.carARaw, "Car A economy");
  const parsedB = parsePositiveNumber(debounced.carBRaw, "Car B economy");
  const parsedDist = parsePositiveNumber(debounced.yearlyDistRaw, "Yearly distance");
  const parsedPrice = parsePositiveNumber(debounced.priceRaw, "Fuel price");

  const canCompute = parsedA.ok && parsedB.ok && parsedDist.ok && parsedPrice.ok;

  const result = canCompute
    ? compareCars({
        carAEconomy: parsedA.value,
        carBEconomy: parsedB.value,
        economyUnit: debounced.economyUnit,
        yearlyDistance: parsedDist.value,
        distanceUnit: debounced.distanceUnit,
        price: parsedPrice.value,
        priceUnit: debounced.priceUnit,
      })
    : null;

  const handleReset = () => {
    setCarARaw("6.5");
    setCarBRaw("9.5");
    setEconomyUnit("l_per_100km");
    setYearlyDistRaw("15000");
    setDistanceUnit("km");
    setPriceRaw("1.80");
    setPriceUnit("L");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="min-w-0 space-y-4">
        <div className="space-y-2">
          <span className="font-mono block text-xs font-medium uppercase tracking-[0.06em] text-[var(--muted)]">
            Shared economy unit
          </span>
          <SegmentedControl
            ariaLabel="Shared vehicle economy unit"
            size="sm"
            options={ECONOMY_OPTIONS}
            value={economyUnit}
            onChange={setEconomyUnit}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <Input
            id="cmp-car-a"
            label="Car A economy"
            inputMode="decimal"
            value={carARaw}
            onChange={(e) => setCarARaw(e.target.value)}
            unitSuffix={ECONOMY_UNIT_LABELS[economyUnit]}
            error={!parsedA.ok ? parsedA.error : undefined}
          />
          <Input
            id="cmp-car-b"
            label="Car B economy"
            inputMode="decimal"
            value={carBRaw}
            onChange={(e) => setCarBRaw(e.target.value)}
            unitSuffix={ECONOMY_UNIT_LABELS[economyUnit]}
            error={!parsedB.ok ? parsedB.error : undefined}
          />
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--muted)]">
              Annual distance unit
            </span>
            <SegmentedControl
              ariaLabel="Annual distance unit"
              size="sm"
              options={DISTANCE_OPTIONS}
              value={distanceUnit}
              onChange={setDistanceUnit}
            />
          </div>
          <Input
            id="cmp-yearly-dist"
            label="Yearly driving distance"
            inputMode="decimal"
            value={yearlyDistRaw}
            onChange={(e) => setYearlyDistRaw(e.target.value)}
            unitSuffix={`${DISTANCE_UNIT_LABELS[distanceUnit]}/yr`}
            error={!parsedDist.ok ? parsedDist.error : undefined}
          />
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--muted)]">
              Price per
            </span>
            <SegmentedControl
              ariaLabel="Comparison price unit"
              size="sm"
              options={VOLUME_OPTIONS}
              value={priceUnit}
              onChange={setPriceUnit}
            />
          </div>
          <Input
            id="cmp-price"
            label="Fuel price (example)"
            inputMode="decimal"
            value={priceRaw}
            onChange={(e) => setPriceRaw(e.target.value)}
            unitSuffix={`${currency} / ${VOLUME_UNIT_LABELS[priceUnit]}`}
            error={!parsedPrice.ok ? parsedPrice.error : undefined}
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
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--display-muted)]">
                  Comparison Verdict
                </span>
                <Badge tone={result.cheaperCar === "tie" ? "info" : "good"}>
                  {result.cheaperCar === "tie"
                    ? "Equal Cost"
                    : `Car ${result.cheaperCar} is cheaper`}
                </Badge>
              </div>
              <div className="tabular-nums text-5xl font-bold tracking-tight text-[var(--accent)] sm:text-6xl">
                {formatCurrency(result.yearlySavings, currency, locale, 0)}
                <span className="font-mono text-base font-medium text-[var(--display-muted)]">
                  {" "}
                  / yr saved
                </span>
              </div>
              <p className="font-mono text-xs text-[var(--display-muted)]">
                Over 5 years:{" "}
                <strong className="tabular-nums text-[var(--display-ink)]">
                  {formatCurrency(result.fiveYearSavings, currency, locale, 0)}
                </strong>{" "}
                saved.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Stat
                value={formatCurrency(result.carAYearlyCost, currency, locale, 0)}
                label="Car A / year"
                hint={`${formatNumber(result.carAYearlyInPriceUnit, { decimals: 0, locale })} ${
                  VOLUME_UNIT_LABELS[debounced.priceUnit]
                }`}
                highlight={result.cheaperCar === "A"}
              />
              <Stat
                value={formatCurrency(result.carBYearlyCost, currency, locale, 0)}
                label="Car B / year"
                hint={`${formatNumber(result.carBYearlyInPriceUnit, { decimals: 0, locale })} ${
                  VOLUME_UNIT_LABELS[debounced.priceUnit]
                }`}
                highlight={result.cheaperCar === "B"}
              />
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <p className="text-base font-semibold text-[var(--display-ink)]">
              Enter valid positive numbers to compare cars
            </p>
            <p className="mt-1 text-sm text-[var(--display-muted)]">
              Fix the highlighted field to update the 1-year and 5-year savings.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
