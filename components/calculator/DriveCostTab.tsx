"use client";

import * as React from "react";
import { ChevronDown, RotateCcw } from "lucide-react";
import {
  CurrencyCode,
  DISTANCE_UNIT_LABELS,
  DistanceUnit,
  EconomyUnit,
  VEHICLE_PRESETS,
  VOLUME_UNIT_LABELS,
  VolumeUnit,
  VehiclePresetId,
  calculateDriveCost,
  formatCurrency,
  formatNumber,
  getPresetEconomy,
  parsePositiveInteger,
  parsePositiveNumber,
} from "@/lib/calc";
import { Button, Card, Chip, Input, SegmentedControl, Stat } from "@/components/ui";
import { CostHashState, encodeCostHash } from "./costTypes";
import { ResultActions } from "./ResultActions";
import { DISTANCE_OPTIONS, ECONOMY_OPTIONS, VOLUME_OPTIONS } from "./types";
import { useDebouncedValue } from "./useDebouncedValue";

export interface LiveSummary {
  label: string;
  primary: string;
  secondary: string;
}

export interface DriveCostTabProps {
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

function getDefaults(du: DistanceUnit, vu: VolumeUnit, eu: EconomyUnit) {
  const distance = du === "mi" ? "300" : "480";
  const economy =
    eu === "mpg_us" ? "32" : eu === "mpg_uk" ? "38.4" : eu === "km_per_l" ? "13.5" : "7.4";
  const price = vu === "L" ? "1.80" : vu === "gal_uk" ? "6.50" : "3.60";
  return { distance, economy, price };
}

export function DriveCostTab({
  currency,
  locale,
  defaultDistanceUnit,
  defaultVolumeUnit,
  defaultEconomyUnit,
  initialHash,
  onToast,
  onLiveSummary,
  resultRef,
}: DriveCostTabProps) {
  const defs = getDefaults(defaultDistanceUnit, defaultVolumeUnit, defaultEconomyUnit);
  const [distanceRaw, setDistanceRaw] = React.useState(initialHash?.d ?? defs.distance);
  const [distanceUnit, setDistanceUnit] = React.useState<DistanceUnit>(
    initialHash?.du ?? defaultDistanceUnit,
  );
  const [economyRaw, setEconomyRaw] = React.useState(initialHash?.e ?? defs.economy);
  const [economyUnit, setEconomyUnit] = React.useState<EconomyUnit>(
    initialHash?.eu ?? defaultEconomyUnit,
  );
  const [priceRaw, setPriceRaw] = React.useState(initialHash?.p ?? defs.price);
  const [priceUnit, setPriceUnit] = React.useState<VolumeUnit>(
    initialHash?.pu ?? defaultVolumeUnit,
  );
  const [roundTrip, setRoundTrip] = React.useState<"one_way" | "round_trip">(
    initialHash?.rt === "1" ? "round_trip" : "one_way",
  );
  const [peopleRaw, setPeopleRaw] = React.useState(initialHash?.ppl ?? "1");
  const [activePreset, setActivePreset] = React.useState<VehiclePresetId | null>(null);
  const [showWeekly, setShowWeekly] = React.useState(false);
  const [userEdited, setUserEdited] = React.useState(Boolean(initialHash?.d));

  React.useEffect(() => {
    if (!userEdited) {
      const next = getDefaults(defaultDistanceUnit, defaultVolumeUnit, defaultEconomyUnit);
      setDistanceRaw(next.distance);
      setDistanceUnit(defaultDistanceUnit);
      setEconomyRaw(next.economy);
      setEconomyUnit(defaultEconomyUnit);
      setPriceRaw(next.price);
      setPriceUnit(defaultVolumeUnit);
    }
  }, [defaultDistanceUnit, defaultVolumeUnit, defaultEconomyUnit, userEdited]);

  const debounced = useDebouncedValue(
    { distanceRaw, distanceUnit, economyRaw, economyUnit, priceRaw, priceUnit, roundTrip, peopleRaw },
    120,
  );

  const parsedDistance = parsePositiveNumber(debounced.distanceRaw, "Distance");
  const parsedEconomy = parsePositiveNumber(debounced.economyRaw, "Fuel economy");
  const parsedPrice = parsePositiveNumber(debounced.priceRaw, "Fuel price");
  const parsedPeople = parsePositiveInteger(debounced.peopleRaw, "People sharing");

  const canCompute =
    parsedDistance.ok && parsedEconomy.ok && parsedPrice.ok && parsedPeople.ok;

  const result = canCompute
    ? calculateDriveCost({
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

  const perDistValue = result
    ? debounced.distanceUnit === "mi"
      ? result.costPerMile
      : result.costPerKm
    : null;
  const perDistUnit = debounced.distanceUnit === "mi" ? "mi" : "km";

  // Debounced screen-reader announcement (~450ms) so aria-live is not flooded while typing
  const liveAnnouncement = useDebouncedValue(
    result && perDistValue !== null
      ? `Total gas cost ${formatCurrency(result.totalCost, currency, locale)}, ${formatCurrency(
          perDistValue,
          currency,
          locale,
          4,
        )} per ${perDistUnit}.`
      : "Enter valid positive numbers to calculate drive cost.",
    450,
  );

  React.useEffect(() => {
    if (!onLiveSummary) return;
    if (!result || perDistValue === null) {
      onLiveSummary(null);
      return;
    }
    onLiveSummary({
      label: "Total cost",
      primary: formatCurrency(result.totalCost, currency, locale),
      secondary: `${formatCurrency(perDistValue, currency, locale, 4)} / ${perDistUnit}`,
    });
  }, [result, perDistValue, perDistUnit, currency, locale, onLiveSummary]);

  const handleSelectPreset = (id: VehiclePresetId) => {
    const val = getPresetEconomy(id, economyUnit);
    setEconomyRaw(val.toFixed(1));
    setActivePreset(id);
    setUserEdited(true);
  };

  const handleReset = () => {
    const next = getDefaults(defaultDistanceUnit, defaultVolumeUnit, defaultEconomyUnit);
    setDistanceRaw(next.distance);
    setDistanceUnit(defaultDistanceUnit);
    setEconomyRaw(next.economy);
    setEconomyUnit(defaultEconomyUnit);
    setPriceRaw(next.price);
    setPriceUnit(defaultVolumeUnit);
    setRoundTrip("one_way");
    setPeopleRaw("1");
    setActivePreset(null);
    setUserEdited(false);
  };

  const handleCopyLink = async () => {
    const hash = encodeCostHash({
      tab: "drive",
      cur: currency,
      d: distanceRaw,
      du: distanceUnit,
      e: economyRaw,
      eu: economyUnit,
      p: priceRaw,
      pu: priceUnit,
      rt: roundTrip === "round_trip" ? "1" : "0",
      ppl: peopleRaw,
    });
    const url = `${window.location.origin}${window.location.pathname}${hash}`;
    window.history.replaceState(null, "", hash);
    await navigator.clipboard?.writeText(url);
    onToast("Shareable link copied");
  };

  const handleCopySummary = async () => {
    if (!result) return;
    const summary = `Drive Cost: ${formatCurrency(result.totalCost, currency, locale)} for ${formatNumber(
      result.effectiveDistance,
      { decimals: 1, locale },
    )} ${DISTANCE_UNIT_LABELS[debounced.distanceUnit]} (${formatNumber(
      result.fuelUsedInPriceUnit,
      { decimals: 2, locale },
    )} ${VOLUME_UNIT_LABELS[debounced.priceUnit]}).`;
    await navigator.clipboard?.writeText(summary);
    onToast("Summary copied");
  };

  const formulaText = result
    ? `${formatNumber(result.effectiveDistance, { decimals: 1, locale })} ${
        DISTANCE_UNIT_LABELS[debounced.distanceUnit]
      } -> ${formatNumber(result.fuelUsedInPriceUnit, { decimals: 2, locale })} ${
        VOLUME_UNIT_LABELS[debounced.priceUnit]
      } x ${formatCurrency(parsedPrice.ok ? parsedPrice.value : 0, currency, locale)} = ${formatCurrency(
        result.totalCost,
        currency,
        locale,
      )}`
    : "";

  return (
    <div className="grid gap-5 lg:grid-cols-[1.05fr_0.95fr]">
      <div className="min-w-0 space-y-3">
        <Input
          id="dc-distance"
          label="Distance"
          inputMode="decimal"
          value={distanceRaw}
          onChange={(e) => {
            setDistanceRaw(e.target.value);
            setUserEdited(true);
          }}
          labelRight={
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
          }
          error={!parsedDistance.ok ? parsedDistance.error : undefined}
        />

        <div className="space-y-2">
          <Input
            id="dc-economy"
            label="Fuel economy"
            inputMode="decimal"
            value={economyRaw}
            onChange={(e) => {
              setEconomyRaw(e.target.value);
              setActivePreset(null);
              setUserEdited(true);
            }}
            labelRight={
              <SegmentedControl
                ariaLabel="Fuel economy unit"
                size="sm"
                options={ECONOMY_OPTIONS}
                value={economyUnit}
                onChange={(u) => {
                  setEconomyUnit(u);
                  if (activePreset) {
                    setEconomyRaw(getPresetEconomy(activePreset, u).toFixed(1));
                  }
                  setUserEdited(true);
                }}
              />
            }
            error={!parsedEconomy.ok ? parsedEconomy.error : undefined}
          />
          <div className="flex flex-wrap items-center gap-1.5">
            {VEHICLE_PRESETS.map((preset) => (
              <Chip
                key={preset.id}
                interactive
                selected={activePreset === preset.id}
                onClick={() => handleSelectPreset(preset.id)}
              >
                {preset.label}
              </Chip>
            ))}
            <span className="text-xs text-[var(--muted)]">Typical, edit as needed</span>
          </div>
        </div>

        <Input
          id="dc-price"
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
              ariaLabel="Fuel price unit"
              size="sm"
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

        {/* Trip type and People sharing side by side on one row */}
        <div className="grid grid-cols-2 items-start gap-3">
          <div className="flex flex-col gap-1.5">
            <span className="text-[14px] font-medium leading-snug text-[var(--ink)] sm:text-[15px]">
              Trip type
            </span>
            <SegmentedControl
              ariaLabel="Trip type"
              size="md"
              options={[
                { value: "one_way", label: "One way" },
                { value: "round_trip", label: "Round trip" },
              ]}
              value={roundTrip}
              onChange={setRoundTrip}
            />
          </div>

          <Input
            id="dc-people"
            label="People sharing"
            inputMode="numeric"
            value={peopleRaw}
            onChange={(e) => setPeopleRaw(e.target.value)}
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

      <div ref={resultRef} id="calc-result-panel" className="scroll-mt-24">
        <span className="sr-only" aria-live="polite">
          {liveAnnouncement}
        </span>

        <Card className="flex min-h-[320px] flex-col justify-between gap-4 border-[var(--display-line)] bg-[var(--display-bg)] text-[var(--display-ink)]">
          {result ? (
            <>
              <div className="space-y-1">
                <span className="text-xs font-medium uppercase tracking-wider text-[var(--display-muted)]">
                  Total gas cost
                </span>
                <div className="tabular-nums text-4xl font-extrabold tracking-tight text-[var(--accent)] sm:text-5xl">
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
                  value={`${formatNumber(result.fuelUsedInPriceUnit, { decimals: 2, locale })} ${
                    VOLUME_UNIT_LABELS[debounced.priceUnit]
                  }`}
                  label="Fuel used"
                />
                <Stat
                  value={formatCurrency(
                    debounced.distanceUnit === "mi" ? result.costPerMile : result.costPerKm,
                    currency,
                    locale,
                    4,
                  )}
                  label={`Cost per ${perDistUnit}`}
                />
                <Stat
                  value={formatCurrency(result.oneWayCost, currency, locale)}
                  label="One way"
                  highlight={debounced.roundTrip === "one_way"}
                />
                <Stat
                  value={formatCurrency(result.roundTripCost, currency, locale)}
                  label="Round trip"
                  highlight={debounced.roundTrip === "round_trip"}
                />
              </div>

              {result.people > 1 ? (
                <div className="flex items-center justify-between rounded-[var(--r-control)] border border-[var(--display-line)] bg-white/5 px-3.5 py-2 text-xs">
                  <span className="text-[var(--display-muted)]">
                    Split between {result.people} people
                  </span>
                  <strong className="tabular-nums text-sm text-[var(--display-ink)]">
                    {formatCurrency(result.costPerPerson, currency, locale)} / person
                  </strong>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--r-control)] border border-[var(--display-line)] bg-white/5 px-3.5 py-2 text-xs">
                <span className="text-[var(--display-muted)]">If fuel price changes:</span>
                <div className="font-mono flex items-center gap-3 tabular-nums">
                  <span className="text-[var(--good)]">
                    -10%: {formatCurrency(result.sensitivityMinus10, currency, locale)}
                  </span>
                  <span className="text-[var(--high)]">
                    +10%: {formatCurrency(result.sensitivityPlus10, currency, locale)}
                  </span>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  aria-expanded={showWeekly}
                  onClick={() => setShowWeekly((s) => !s)}
                  className="inline-flex cursor-pointer items-center gap-1.5 text-xs font-semibold text-[var(--display-muted)] hover:text-[var(--display-ink)]"
                >
                  <span>If you drive this every week</span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${showWeekly ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                {showWeekly ? (
                  <div className="mt-2 grid grid-cols-2 gap-3">
                    <Stat
                      value={formatCurrency(result.monthlyIfWeekly, currency, locale, 0)}
                      label="Estimated monthly"
                    />
                    <Stat
                      value={formatCurrency(result.yearlyIfWeekly, currency, locale, 0)}
                      label="Estimated yearly"
                    />
                  </div>
                ) : null}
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
                Enter valid positive numbers to calculate drive cost
              </p>
              <p className="mt-1 text-sm text-[var(--display-muted)]">
                Fix the highlighted field to see your live result.
              </p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
}
