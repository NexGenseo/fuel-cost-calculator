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
  calculateTripCost,
  formatCurrency,
  formatNumber,
  parsePositiveInteger,
  parsePositiveNumber,
} from "@/lib/calc";
import { Button, Card, Input, SegmentedControl, Stat } from "@/components/ui";
import { DISTANCE_OPTIONS, ECONOMY_OPTIONS, VOLUME_OPTIONS } from "./types";
import { useDebouncedValue } from "./useDebouncedValue";

export interface TripCostTabProps {
  currency: CurrencyCode;
  locale: string;
  defaultDistanceUnit: DistanceUnit;
  defaultVolumeUnit: VolumeUnit;
  defaultEconomyUnit: EconomyUnit;
}

export function TripCostTab({
  currency,
  locale,
  defaultDistanceUnit,
  defaultVolumeUnit,
  defaultEconomyUnit,
}: TripCostTabProps) {
  const [distanceRaw, setDistanceRaw] = React.useState("450");
  const [distanceUnit, setDistanceUnit] = React.useState<DistanceUnit>(defaultDistanceUnit);
  const [roundTrip, setRoundTrip] = React.useState<"one_way" | "round_trip">("one_way");
  const [economyRaw, setEconomyRaw] = React.useState(
    defaultEconomyUnit === "mpg_us" ? "30" : defaultEconomyUnit === "km_per_l" ? "13.3" : "7.5",
  );
  const [economyUnit, setEconomyUnit] = React.useState<EconomyUnit>(defaultEconomyUnit);
  const [priceRaw, setPriceRaw] = React.useState("3.50");
  const [priceUnit, setPriceUnit] = React.useState<VolumeUnit>(defaultVolumeUnit);
  const [peopleRaw, setPeopleRaw] = React.useState("1");

  const debounced = useDebouncedValue(
    { distanceRaw, distanceUnit, roundTrip, economyRaw, economyUnit, priceRaw, priceUnit, peopleRaw },
    120,
  );

  const parsedDistance = parsePositiveNumber(debounced.distanceRaw, "Distance");
  const parsedEconomy = parsePositiveNumber(debounced.economyRaw, "Fuel economy");
  const parsedPrice = parsePositiveNumber(debounced.priceRaw, "Fuel price");
  const parsedPeople = parsePositiveInteger(debounced.peopleRaw, "People sharing");

  const canCompute =
    parsedDistance.ok && parsedEconomy.ok && parsedPrice.ok && parsedPeople.ok;

  const result = canCompute
    ? calculateTripCost({
        distance: parsedDistance.value,
        distanceUnit: debounced.distanceUnit,
        roundTrip: debounced.roundTrip === "round_trip",
        economy: parsedEconomy.value,
        economyUnit: debounced.economyUnit,
        price: parsedPrice.value,
        priceUnit: debounced.priceUnit,
        people: parsedPeople.value,
      })
    : null;

  const handleReset = () => {
    setDistanceRaw("450");
    setDistanceUnit(defaultDistanceUnit);
    setRoundTrip("one_way");
    setEconomyRaw(
      defaultEconomyUnit === "mpg_us" ? "30" : defaultEconomyUnit === "km_per_l" ? "13.3" : "7.5",
    );
    setEconomyUnit(defaultEconomyUnit);
    setPriceRaw(defaultVolumeUnit === "L" ? "1.80" : "3.50");
    setPriceUnit(defaultVolumeUnit);
    setPeopleRaw("1");
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="min-w-0 space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <SegmentedControl
            ariaLabel="Trip type"
            size="sm"
            options={[
              { value: "one_way", label: "One way" },
              { value: "round_trip", label: "Round trip (×2)" },
            ]}
            value={roundTrip}
            onChange={setRoundTrip}
          />
          <SegmentedControl
            ariaLabel="Trip distance unit"
            size="sm"
            options={DISTANCE_OPTIONS}
            value={distanceUnit}
            onChange={setDistanceUnit}
          />
        </div>

        <Input
          id="trip-distance"
          label="Trip distance"
          inputMode="decimal"
          value={distanceRaw}
          onChange={(e) => setDistanceRaw(e.target.value)}
          unitSuffix={DISTANCE_UNIT_LABELS[distanceUnit]}
          error={!parsedDistance.ok ? parsedDistance.error : undefined}
        />

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--muted)]">
              Economy unit
            </span>
            <SegmentedControl
              ariaLabel="Trip economy unit"
              size="sm"
              options={ECONOMY_OPTIONS}
              value={economyUnit}
              onChange={setEconomyUnit}
            />
          </div>
          <Input
            id="trip-economy"
            label="Vehicle fuel economy"
            inputMode="decimal"
            value={economyRaw}
            onChange={(e) => setEconomyRaw(e.target.value)}
            unitSuffix={ECONOMY_UNIT_LABELS[economyUnit]}
            error={!parsedEconomy.ok ? parsedEconomy.error : undefined}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-2">
            <Input
              id="trip-price"
              label="Fuel price (example)"
              inputMode="decimal"
              value={priceRaw}
              onChange={(e) => setPriceRaw(e.target.value)}
              unitSuffix={`${currency} / ${VOLUME_UNIT_LABELS[priceUnit]}`}
              error={!parsedPrice.ok ? parsedPrice.error : undefined}
            />
            <SegmentedControl
              ariaLabel="Trip price unit"
              size="sm"
              options={VOLUME_OPTIONS}
              value={priceUnit}
              onChange={setPriceUnit}
            />
          </div>

          <Input
            id="trip-people"
            label="People sharing cost"
            inputMode="numeric"
            value={peopleRaw}
            onChange={(e) => setPeopleRaw(e.target.value)}
            unitSuffix="people"
            error={!parsedPeople.ok ? parsedPeople.error : undefined}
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
                Estimated Trip Cost
              </span>
              <div className="tabular-nums text-5xl font-bold tracking-tight text-[var(--accent)] sm:text-6xl">
                {formatCurrency(result.totalCost, currency, locale)}
              </div>
              <p className="font-mono text-xs text-[var(--display-muted)]">
                For {formatNumber(result.effectiveDistance, { decimals: 1, locale })}{" "}
                {DISTANCE_UNIT_LABELS[debounced.distanceUnit]}{" "}
                {debounced.roundTrip === "round_trip" ? "(round trip)" : "(one way)"}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Stat
                value={`${formatNumber(result.fuelNeededInPriceUnit, { decimals: 2, locale })} ${
                  VOLUME_UNIT_LABELS[debounced.priceUnit]
                }`}
                label="Fuel needed"
              />
              <Stat
                value={formatCurrency(result.costPerPerson, currency, locale)}
                label={`Per person (${result.people})`}
                highlight={result.people > 1}
              />
              <Stat
                value={formatCurrency(result.costPerKm, currency, locale, 3)}
                label="Cost per km"
              />
              <Stat
                value={formatCurrency(result.costPerMile, currency, locale, 3)}
                label="Cost per mile"
              />
            </div>
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <p className="text-base font-semibold text-[var(--display-ink)]">
              Enter valid positive numbers to estimate trip cost
            </p>
            <p className="mt-1 text-sm text-[var(--display-muted)]">
              Fix the highlighted field to update your trip breakdown.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
