"use client";

import * as React from "react";
import { ChevronDown, RotateCcw } from "lucide-react";
import {
  CURRENCY_CONFIG,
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
  formatDistanceForUnit,
  formatEconomyForUnit,
  formatNumber,
  getEconomyPlausibilityWarning,
  getPresetEconomy,
  parseNonNegativeNumber,
  parsePositiveInteger,
  parsePositiveNumber,
  toKm,
  toLPer100km,
  toLitres,
} from "@/lib/calc";
import { Button, Chip, Input, SegmentedControl } from "@/components/ui";
import { CostHashState, encodeCostHash } from "./costTypes";
import { ResultActions } from "./ResultActions";
import { DISTANCE_OPTIONS, ECONOMY_OPTIONS, VOLUME_OPTIONS } from "./types";
import { useDebouncedValue } from "./useDebouncedValue";

export interface LiveSummary {
  label: string;
  primary: string;
  secondary: string;
}

export interface SharedPriceState {
  priceRaw: string;
  priceUnit: VolumeUnit;
  basePricePerLitre: number;
  priceEdited: boolean;
  priceResetNotice: string | null;
  onPriceRawChange: (raw: string) => void;
  onPriceUnitChange: (unit: VolumeUnit) => void;
  onResetPrice: () => void;
}

export interface DriveCostTabProps {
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

function getDefaults(du: DistanceUnit, eu: EconomyUnit) {
  const distance = du === "mi" ? "300" : "480";
  const economy =
    eu === "mpg_us" ? "32" : eu === "mpg_uk" ? "38.4" : eu === "km_per_l" ? "13.5" : "7.4";
  return { distance, economy };
}

export function DriveCostTab({
  currency,
  locale,
  defaultDistanceUnit,
  defaultEconomyUnit,
  priceState,
  initialHash,
  onToast,
  onLiveSummary,
  resultRef,
}: DriveCostTabProps) {
  const defs = getDefaults(defaultDistanceUnit, defaultEconomyUnit);
  const initDistUnit = initialHash?.du ?? defaultDistanceUnit;
  const initDistRaw = initialHash?.d ?? defs.distance;
  const initEconUnit = initialHash?.eu ?? defaultEconomyUnit;
  const initEconRaw = initialHash?.e ?? defs.economy;

  const [distanceRaw, setDistanceRaw] = React.useState(initDistRaw);
  const [distanceUnit, setDistanceUnit] = React.useState<DistanceUnit>(initDistUnit);
  const [baseKm, setBaseKm] = React.useState(() => {
    const p = parsePositiveNumber(initDistRaw, "Distance", "thousands");
    return p.ok ? toKm(p.value, initDistUnit) : toKm(300, "mi");
  });

  const [economyRaw, setEconomyRaw] = React.useState(initEconRaw);
  const [economyUnit, setEconomyUnit] = React.useState<EconomyUnit>(initEconUnit);
  const [baseLPer100km, setBaseLPer100km] = React.useState(() => {
    const p = parsePositiveNumber(initEconRaw, "Fuel economy", "decimal");
    return p.ok ? toLPer100km(p.value, initEconUnit) : toLPer100km(32, "mpg_us");
  });

  const [roundTrip, setRoundTrip] = React.useState<"one_way" | "round_trip">(
    initialHash?.rt === "1" ? "round_trip" : "one_way",
  );
  const [peopleRaw, setPeopleRaw] = React.useState(initialHash?.ppl ?? "1");
  const [activePreset, setActivePreset] = React.useState<VehiclePresetId | null>(null);
  const [showWeekly, setShowWeekly] = React.useState(false);
  const [userEdited, setUserEdited] = React.useState(Boolean(initialHash?.d));

  React.useEffect(() => {
    if (!userEdited) {
      const next = getDefaults(defaultDistanceUnit, defaultEconomyUnit);
      setDistanceRaw(next.distance);
      setDistanceUnit(defaultDistanceUnit);
      setBaseKm(toKm(Number(next.distance), defaultDistanceUnit));
      setEconomyRaw(next.economy);
      setEconomyUnit(defaultEconomyUnit);
      setBaseLPer100km(toLPer100km(Number(next.economy), defaultEconomyUnit));
    }
  }, [defaultDistanceUnit, defaultEconomyUnit, userEdited]);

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
      distanceRaw,
      distanceUnit,
      baseKm,
      economyRaw,
      economyUnit,
      baseLPer100km,
      priceRaw,
      priceUnit,
      basePricePerLitre,
      roundTrip,
      peopleRaw,
    },
    120,
  );

  const parsedDistance = parsePositiveNumber(debounced.distanceRaw, "Distance", "thousands");
  const parsedEconomy = parsePositiveNumber(debounced.economyRaw, "Fuel economy", "decimal");
  const parsedPrice = parseNonNegativeNumber(debounced.priceRaw, "Fuel price", "decimal");
  const parsedPeople = parsePositiveInteger(debounced.peopleRaw, "People sharing");

  const economyWarning = parsedEconomy.ok
    ? getEconomyPlausibilityWarning(parsedEconomy.value, debounced.economyUnit)
    : undefined;

  const canCompute =
    parsedDistance.ok && parsedEconomy.ok && parsedPrice.ok && parsedPeople.ok;

  const effectivePrice = debounced.basePricePerLitre * toLitres(1, debounced.priceUnit);

  const result = canCompute
    ? calculateDriveCost({
        distance: parsedDistance.value,
        distanceUnit: debounced.distanceUnit,
        roundTrip: debounced.roundTrip === "round_trip",
        economy: parsedEconomy.value,
        economyUnit: debounced.economyUnit,
        price: effectivePrice,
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
  const perDistDecimals = CURRENCY_CONFIG[currency].perDistDecimals;

  const liveAnnouncement = useDebouncedValue(
    result && perDistValue !== null
      ? `Total gas cost ${formatCurrency(result.totalCost, currency, locale)}, ${formatCurrency(
          perDistValue,
          currency,
          locale,
          perDistDecimals,
        )} per ${perDistUnit}.`
      : "Enter your numbers to see the cost.",
    450,
  );

  React.useEffect(() => {
    if (!onLiveSummary) return;
    if (!result || perDistValue === null) {
      onLiveSummary(null);
      return;
    }
    onLiveSummary({
      label: "Total gas cost",
      primary: formatCurrency(result.totalCost, currency, locale),
      secondary: `${formatCurrency(perDistValue, currency, locale, perDistDecimals)} / ${perDistUnit}`,
    });
  }, [result, perDistValue, perDistUnit, perDistDecimals, currency, locale, onLiveSummary]);

  const handleSelectPreset = (id: VehiclePresetId) => {
    const presetL100 = toLPer100km(getPresetEconomy(id, "l_per_100km"), "l_per_100km");
    setBaseLPer100km(presetL100);
    setEconomyRaw(formatEconomyForUnit(presetL100, economyUnit));
    setActivePreset(id);
    setUserEdited(true);
  };

  const handleDistanceChange = (raw: string) => {
    setDistanceRaw(raw);
    setUserEdited(true);
    const parsed = parsePositiveNumber(raw, "Distance", "thousands");
    if (parsed.ok) {
      setBaseKm(toKm(parsed.value, distanceUnit));
    }
  };

  const handleDistanceUnitChange = (nextUnit: DistanceUnit) => {
    if (nextUnit === distanceUnit) return;
    const parsed = parsePositiveNumber(distanceRaw, "Distance", "thousands");
    if (parsed.ok) {
      setDistanceRaw(formatDistanceForUnit(baseKm, nextUnit));
    }
    setDistanceUnit(nextUnit);
    setUserEdited(true);
  };

  const handleEconomyChange = (raw: string) => {
    setEconomyRaw(raw);
    setActivePreset(null);
    setUserEdited(true);
    const parsed = parsePositiveNumber(raw, "Fuel economy", "decimal");
    if (parsed.ok) {
      setBaseLPer100km(toLPer100km(parsed.value, economyUnit));
    }
  };

  const handleEconomyUnitChange = (nextUnit: EconomyUnit) => {
    if (nextUnit === economyUnit) return;
    if (activePreset) {
      const presetL100 = toLPer100km(getPresetEconomy(activePreset, "l_per_100km"), "l_per_100km");
      setBaseLPer100km(presetL100);
      setEconomyRaw(formatEconomyForUnit(presetL100, nextUnit));
    } else {
      const parsed = parsePositiveNumber(economyRaw, "Fuel economy", "decimal");
      if (parsed.ok) {
        setEconomyRaw(formatEconomyForUnit(baseLPer100km, nextUnit));
      }
    }
    setEconomyUnit(nextUnit);
    setUserEdited(true);
  };

  const handleReset = () => {
    const next = getDefaults(defaultDistanceUnit, defaultEconomyUnit);
    setDistanceRaw(next.distance);
    setDistanceUnit(defaultDistanceUnit);
    setBaseKm(toKm(Number(next.distance), defaultDistanceUnit));
    setEconomyRaw(next.economy);
    setEconomyUnit(defaultEconomyUnit);
    setBaseLPer100km(toLPer100km(Number(next.economy), defaultEconomyUnit));
    setRoundTrip("one_way");
    setPeopleRaw("1");
    setActivePreset(null);
    setUserEdited(false);
    onResetPrice();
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
      } x ${formatCurrency(effectivePrice, currency, locale)} = ${formatCurrency(
        result.totalCost,
        currency,
        locale,
      )}`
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
        <div className="space-y-1.5">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <span className="text-[14px] font-semibold text-[var(--calc-ink)]">
              Vehicle preset
            </span>
            <span className="text-[13px] text-[var(--calc-muted)]">
              Typical values, edit as needed
            </span>
          </div>
          <div className="flex flex-nowrap gap-1.5 overflow-x-auto pb-0.5 touch-pan-x">
            {VEHICLE_PRESETS.map((preset) => (
              <Chip
                key={preset.id}
                interactive
                selected={activePreset === preset.id}
                onClick={() => handleSelectPreset(preset.id)}
                className="shrink-0"
              >
                {preset.label}
              </Chip>
            ))}
          </div>
        </div>

        <Input
          variant="cost"
          id="dc-distance"
          label="Distance"
          inputMode="decimal"
          value={distanceRaw}
          onChange={(e) => handleDistanceChange(e.target.value)}
          labelRight={
            <SegmentedControl
              variant="cost"
              ariaLabel="Distance unit"
              options={DISTANCE_OPTIONS}
              value={distanceUnit}
              onChange={handleDistanceUnitChange}
            />
          }
          error={!parsedDistance.ok ? parsedDistance.error : undefined}
        />

        <Input
          variant="cost"
          id="dc-economy"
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

        <Input
          variant="cost"
          id="dc-price"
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

        <div className="grid grid-cols-1 items-start gap-3 min-[350px]:grid-cols-[1fr_120px]">
          <div className="flex flex-col gap-1.5">
            <span className="text-[14px] font-semibold leading-snug text-[var(--calc-ink)]">
              Trip type
            </span>
            <SegmentedControl
              variant="cost"
              ariaLabel="Trip type"
              options={[
                { value: "one_way", label: "One way" },
                { value: "round_trip", label: "Round trip" },
              ]}
              value={roundTrip}
              onChange={setRoundTrip}
            />
          </div>

          <Input
            variant="cost"
            id="dc-people"
            label="People sharing"
            inputMode="decimal"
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
                  Total gas cost
                </span>
                <div className="tabular-nums text-[36px] font-bold leading-[1.15] tracking-tight text-[var(--calc-brand-violet)]">
                  {formatCurrency(result.totalCost, currency, locale)}
                </div>
                <p className="text-[14px] text-[var(--calc-muted)]">
                  For {formatNumber(result.effectiveDistance, { decimals: 1, locale })}{" "}
                  {DISTANCE_UNIT_LABELS[debounced.distanceUnit]},{" "}
                  {debounced.roundTrip === "round_trip" ? "round trip" : "one way"}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-[8px] border border-[var(--calc-divider)] bg-[var(--calc-card-bg)] p-3">
                  <div className="text-[12px] font-medium text-[var(--calc-muted)]">Fuel used</div>
                  <div className="tabular-nums mt-0.5 text-[16px] font-bold text-[var(--calc-ink)]">
                    {formatNumber(result.fuelUsedInPriceUnit, { decimals: 2, locale })}{" "}
                    {VOLUME_UNIT_LABELS[debounced.priceUnit]}
                  </div>
                </div>
                <div className="rounded-[8px] border border-[var(--calc-divider)] bg-[var(--calc-card-bg)] p-3">
                  <div className="text-[12px] font-medium text-[var(--calc-muted)]">
                    Cost per {perDistUnit}
                  </div>
                  <div className="tabular-nums mt-0.5 text-[16px] font-bold text-[var(--calc-ink)]">
                    {formatCurrency(
                      debounced.distanceUnit === "mi" ? result.costPerMile : result.costPerKm,
                      currency,
                      locale,
                      perDistDecimals,
                    )}
                  </div>
                </div>
                <div
                  className={`rounded-[8px] border p-3 ${
                    debounced.roundTrip === "one_way"
                      ? "border-[var(--calc-brand-violet)] bg-[var(--calc-card-bg)]"
                      : "border-[var(--calc-divider)] bg-[var(--calc-card-bg)]"
                  }`}
                >
                  <div className="text-[12px] font-medium text-[var(--calc-muted)]">One way</div>
                  <div className="tabular-nums mt-0.5 text-[16px] font-bold text-[var(--calc-ink)]">
                    {formatCurrency(result.oneWayCost, currency, locale)}
                  </div>
                </div>
                <div
                  className={`rounded-[8px] border p-3 ${
                    debounced.roundTrip === "round_trip"
                      ? "border-[var(--calc-brand-violet)] bg-[var(--calc-card-bg)]"
                      : "border-[var(--calc-divider)] bg-[var(--calc-card-bg)]"
                  }`}
                >
                  <div className="text-[12px] font-medium text-[var(--calc-muted)]">Round trip</div>
                  <div className="tabular-nums mt-0.5 text-[16px] font-bold text-[var(--calc-ink)]">
                    {formatCurrency(result.roundTripCost, currency, locale)}
                  </div>
                </div>
              </div>

              {result.people > 1 ? (
                <div className="flex items-center justify-between rounded-[8px] border border-[var(--calc-divider)] bg-[var(--calc-card-bg)] px-3.5 py-2 text-[13px]">
                  <span className="text-[var(--calc-muted)]">
                    Split between {result.people} people
                  </span>
                  <strong className="tabular-nums text-[15px] text-[var(--calc-ink)]">
                    {formatCurrency(result.costPerPerson, currency, locale)} / person
                  </strong>
                </div>
              ) : null}

              <div className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] border border-[var(--calc-divider)] bg-[var(--calc-card-bg)] px-3.5 py-2 text-[13px]">
                <span className="text-[var(--calc-muted)]">If fuel price changes:</span>
                <div className="flex items-center gap-3 font-semibold tabular-nums">
                  <span className="text-[var(--calc-good)]">
                    -10% {formatCurrency(result.sensitivityMinus10, currency, locale)}
                  </span>
                  <span className="text-[var(--calc-error)]">
                    +10% {formatCurrency(result.sensitivityPlus10, currency, locale)}
                  </span>
                </div>
              </div>

              <div>
                <button
                  type="button"
                  aria-expanded={showWeekly}
                  onClick={() => setShowWeekly((s) => !s)}
                  className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 text-[13px] font-semibold text-[var(--calc-muted)] hover:text-[var(--calc-ink)]"
                >
                  <span>
                    If you drive this every week (
                    {debounced.roundTrip === "round_trip" ? "round trip" : "one way"})
                  </span>
                  <ChevronDown
                    className={`h-3.5 w-3.5 transition-transform ${showWeekly ? "rotate-180" : ""}`}
                    aria-hidden="true"
                  />
                </button>
                {showWeekly ? (
                  <div className="mt-2 grid grid-cols-2 gap-2.5">
                    <div className="rounded-[8px] border border-[var(--calc-divider)] bg-[var(--calc-card-bg)] p-3">
                      <div className="text-[12px] font-medium text-[var(--calc-muted)]">
                        Estimated monthly
                      </div>
                      <div className="tabular-nums mt-0.5 text-[16px] font-bold text-[var(--calc-ink)]">
                        {formatCurrency(result.monthlyIfWeekly, currency, locale, 0)}
                      </div>
                    </div>
                    <div className="rounded-[8px] border border-[var(--calc-divider)] bg-[var(--calc-card-bg)] p-3">
                      <div className="text-[12px] font-medium text-[var(--calc-muted)]">
                        Estimated yearly
                      </div>
                      <div className="tabular-nums mt-0.5 text-[16px] font-bold text-[var(--calc-ink)]">
                        {formatCurrency(result.yearlyIfWeekly, currency, locale, 0)}
                      </div>
                    </div>
                  </div>
                ) : null}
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
                Fix the highlighted field to see your live result.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
