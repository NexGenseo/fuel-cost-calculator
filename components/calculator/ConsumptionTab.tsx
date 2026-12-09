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
  calculateConsumption,
  evaluateMeter,
  formatCurrency,
  formatNumber,
  parseOptionalPositiveNumber,
  parsePositiveNumber,
} from "@/lib/calc";
import { Badge, Button, Card, Input, SegmentedControl, Stat } from "@/components/ui";
import { DISTANCE_OPTIONS, ECONOMY_OPTIONS, VOLUME_OPTIONS } from "./types";
import { useDebouncedValue } from "./useDebouncedValue";

export interface ConsumptionTabProps {
  currency: CurrencyCode;
  locale: string;
  defaultDistanceUnit: DistanceUnit;
  defaultVolumeUnit: VolumeUnit;
  defaultEconomyUnit: EconomyUnit;
}

function getDefaultInputs(distanceUnit: DistanceUnit, volumeUnit: VolumeUnit) {
  if (distanceUnit === "mi" && volumeUnit === "gal_us") {
    return { distance: "320", fuel: "10.9" };
  }
  if (distanceUnit === "mi" && volumeUnit === "gal_uk") {
    return { distance: "320", fuel: "9.1" };
  }
  return { distance: "520", fuel: "41.6" };
}

export function ConsumptionTab({
  currency,
  locale,
  defaultDistanceUnit,
  defaultVolumeUnit,
  defaultEconomyUnit,
}: ConsumptionTabProps) {
  const initialDefaults = getDefaultInputs(defaultDistanceUnit, defaultVolumeUnit);
  const [distanceRaw, setDistanceRaw] = React.useState(initialDefaults.distance);
  const [distanceUnit, setDistanceUnit] = React.useState<DistanceUnit>(defaultDistanceUnit);
  const [fuelRaw, setFuelRaw] = React.useState(initialDefaults.fuel);
  const [fuelUnit, setFuelUnit] = React.useState<VolumeUnit>(defaultVolumeUnit);
  const [priceRaw, setPriceRaw] = React.useState("");
  const [priceUnit, setPriceUnit] = React.useState<VolumeUnit>(defaultVolumeUnit);
  const [mainUnit, setMainUnit] = React.useState<EconomyUnit>(defaultEconomyUnit);
  const [userEdited, setUserEdited] = React.useState(false);

  React.useEffect(() => {
    if (!userEdited) {
      const next = getDefaultInputs(defaultDistanceUnit, defaultVolumeUnit);
      setDistanceRaw(next.distance);
      setDistanceUnit(defaultDistanceUnit);
      setFuelRaw(next.fuel);
      setFuelUnit(defaultVolumeUnit);
      setPriceUnit(defaultVolumeUnit);
      setMainUnit(defaultEconomyUnit);
    }
  }, [defaultDistanceUnit, defaultVolumeUnit, defaultEconomyUnit, userEdited]);

  const debounced = useDebouncedValue(
    { distanceRaw, distanceUnit, fuelRaw, fuelUnit, priceRaw, priceUnit },
    120,
  );

  const parsedDistance = parsePositiveNumber(debounced.distanceRaw, "Distance");
  const parsedFuel = parsePositiveNumber(debounced.fuelRaw, "Fuel used");
  const parsedPrice = parseOptionalPositiveNumber(debounced.priceRaw, "Fuel price");

  const canCompute = parsedDistance.ok && parsedFuel.ok && parsedPrice.ok;
  const result = canCompute
    ? calculateConsumption({
        distance: parsedDistance.value,
        distanceUnit: debounced.distanceUnit,
        fuel: parsedFuel.value,
        fuelUnit: debounced.fuelUnit,
        price: parsedPrice.value,
        priceUnit: debounced.priceUnit,
      })
    : null;

  const meter = result ? evaluateMeter(result.lPer100km) : null;

  const handleReset = () => {
    const next = getDefaultInputs(defaultDistanceUnit, defaultVolumeUnit);
    setDistanceRaw(next.distance);
    setDistanceUnit(defaultDistanceUnit);
    setFuelRaw(next.fuel);
    setFuelUnit(defaultVolumeUnit);
    setPriceRaw("");
    setPriceUnit(defaultVolumeUnit);
    setMainUnit(defaultEconomyUnit);
    setUserEdited(false);
  };

  return (
    <div className="grid gap-6 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="min-w-0 space-y-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--muted)]">
              Distance unit
            </span>
            <SegmentedControl
              ariaLabel="Distance unit"
              size="sm"
              options={DISTANCE_OPTIONS}
              value={distanceUnit}
              onChange={(u) => {
                setDistanceUnit(u);
                setUserEdited(true);
              }}
            />
          </div>
          <Input
            id="cons-distance"
            label="Distance driven"
            inputMode="decimal"
            value={distanceRaw}
            onChange={(e) => {
              setDistanceRaw(e.target.value);
              setUserEdited(true);
            }}
            unitSuffix={DISTANCE_UNIT_LABELS[distanceUnit]}
            error={!parsedDistance.ok ? parsedDistance.error : undefined}
            placeholder="e.g. 520"
          />
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--muted)]">
              Fuel unit
            </span>
            <SegmentedControl
              ariaLabel="Fuel volume unit"
              size="sm"
              options={VOLUME_OPTIONS}
              value={fuelUnit}
              onChange={(u) => {
                setFuelUnit(u);
                setPriceUnit(u);
                setUserEdited(true);
              }}
            />
          </div>
          <Input
            id="cons-fuel"
            label="Fuel used"
            inputMode="decimal"
            value={fuelRaw}
            onChange={(e) => {
              setFuelRaw(e.target.value);
              setUserEdited(true);
            }}
            unitSuffix={VOLUME_UNIT_LABELS[fuelUnit]}
            error={!parsedFuel.ok ? parsedFuel.error : undefined}
            placeholder="e.g. 41.6"
          />
        </div>

        <div className="space-y-2">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--muted)]">
              Price per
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
            id="cons-price"
            label="Fuel price (optional)"
            inputMode="decimal"
            value={priceRaw}
            onChange={(e) => {
              setPriceRaw(e.target.value);
              setUserEdited(true);
            }}
            unitSuffix={`${currency} / ${VOLUME_UNIT_LABELS[priceUnit]}`}
            error={!parsedPrice.ok ? parsedPrice.error : undefined}
            placeholder="Example price, e.g. 1.80"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
          <div className="space-y-1.5">
            <span className="font-mono block text-xs font-medium uppercase tracking-[0.06em] text-[var(--muted)]">
              Show main result in
            </span>
            <SegmentedControl
              ariaLabel="Show main result in"
              size="sm"
              options={ECONOMY_OPTIONS}
              value={mainUnit}
              onChange={(u) => {
                setMainUnit(u);
                setUserEdited(true);
              }}
            />
          </div>

          <Button variant="ghost" size="sm" onClick={handleReset} className="self-end">
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Reset
          </Button>
        </div>
      </div>

      <Card
        aria-live="polite"
        className="flex min-h-[300px] flex-col justify-between gap-5 border-[var(--display-line)] bg-[var(--display-bg)] text-[var(--display-ink)]"
      >
        {result && meter ? (
          <>
            <div className="space-y-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="font-mono text-xs font-medium uppercase tracking-[0.06em] text-[var(--display-muted)]">
                  Result
                </span>
                <Badge tone={meter.band}>{meter.label}</Badge>
              </div>
              <div className="flex flex-wrap items-baseline gap-2.5">
                <span className="tabular-nums text-5xl font-bold tracking-tight text-[var(--accent)] sm:text-6xl">
                  {formatNumber(result.getValueIn(mainUnit), { decimals: 2, locale })}
                </span>
                <span className="font-mono text-lg font-semibold text-[var(--display-ink)]">
                  {ECONOMY_UNIT_LABELS[mainUnit]}
                </span>
              </div>
              <p className="font-mono text-xs text-[var(--display-muted)]">
                From {formatNumber(parsedDistance.ok ? parsedDistance.value : 0, { decimals: 1, locale })}{" "}
                {DISTANCE_UNIT_LABELS[debounced.distanceUnit]} on{" "}
                {formatNumber(parsedFuel.ok ? parsedFuel.value : 0, { decimals: 2, locale })}{" "}
                {VOLUME_UNIT_LABELS[debounced.fuelUnit]}. {meter.summary}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Stat
                value={formatNumber(result.lPer100km, { decimals: 2, locale })}
                label="L/100km"
                highlight={mainUnit === "l_per_100km"}
              />
              <Stat
                value={formatNumber(result.kmPerL, { decimals: 2, locale })}
                label="km/L"
                highlight={mainUnit === "km_per_l"}
              />
              <Stat
                value={formatNumber(result.mpgUs, { decimals: 1, locale })}
                label="MPG (US)"
                highlight={mainUnit === "mpg_us"}
              />
              <Stat
                value={formatNumber(result.mpgUk, { decimals: 1, locale })}
                label="MPG (UK)"
                highlight={mainUnit === "mpg_uk"}
              />
            </div>

            {result.totalCost !== null &&
            result.costPerKm !== null &&
            result.costPerMile !== null ? (
              <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--display-line)] pt-3 text-xs">
                <span className="text-[var(--display-muted)]">
                  Total fuel cost:{" "}
                  <strong className="tabular-nums text-[var(--display-ink)]">
                    {formatCurrency(result.totalCost, currency, locale)}
                  </strong>
                </span>
                <span className="tabular-nums text-[var(--display-muted)]">
                  {formatCurrency(result.costPerKm, currency, locale, 3)} / km ·{" "}
                  {formatCurrency(result.costPerMile, currency, locale, 3)} / mi
                </span>
              </div>
            ) : (
              <p className="text-xs text-[var(--display-muted)]">
                Add an optional fuel price to see total cost and cost per km/mile.
              </p>
            )}
          </>
        ) : (
          <div className="flex flex-1 flex-col items-center justify-center text-center">
            <p className="text-base font-semibold text-[var(--display-ink)]">
              Enter valid positive numbers to calculate
            </p>
            <p className="mt-1 text-sm text-[var(--display-muted)]">
              Fix the highlighted input field to see your live result.
            </p>
          </div>
        )}
      </Card>
    </div>
  );
}
