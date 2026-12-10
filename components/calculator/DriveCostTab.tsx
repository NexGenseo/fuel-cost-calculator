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
  convertEconomy,
  formatCurrency,
  formatNumber,
  fromKm,
  getPresetEconomy,
  parseNonNegativeNumber,
  parsePositiveInteger,
  parsePositiveNumber,
  priceToPerLitre,
  toKm,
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

export interface DriveCostTabProps {
  currency: CurrencyCode;
  currencyChangeSeq: number;
  locale: string;
  defaultDistanceUnit: DistanceUnit;
  defaultVolumeUnit: VolumeUnit;
  defaultEconomyUnit: EconomyUnit;
  initialHash: CostHashState | null;
  onToast: (msg: string) => void;
  onLiveSummary?: (summary: LiveSummary | null) => void;
  resultRef?: React.RefObject<HTMLDivElement | null>;
}

function getDefaults(
  du: DistanceUnit,
  vu: VolumeUnit,
  eu: EconomyUnit,
  currency: CurrencyCode,
) {
  const distance = du === "mi" ? "300" : "480";
  const economy =
    eu === "mpg_us" ? "32" : eu === "mpg_uk" ? "38.4" : eu === "km_per_l" ? "13.5" : "7.4";
  const curCfg = CURRENCY_CONFIG[currency];
  const price = curCfg.priceUnit === vu ? curCfg.examplePrice : vu === "L" ? "1.80" : vu === "gal_uk" ? "6.50" : "3.60";
  return { distance, economy, price };
}

export function DriveCostTab({
  currency,
  currencyChangeSeq,
  locale,
  defaultDistanceUnit,
  defaultVolumeUnit,
  defaultEconomyUnit,
  initialHash,
  onToast,
  onLiveSummary,
  resultRef,
}: DriveCostTabProps) {
  const defs = getDefaults(defaultDistanceUnit, defaultVolumeUnit, defaultEconomyUnit, currency);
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
  const handledCurrencySeq = React.useRef(currencyChangeSeq);

  React.useEffect(() => {
    if (!userEdited) {
      const next = getDefaults(defaultDistanceUnit, defaultVolumeUnit, defaultEconomyUnit, currency);
      setDistanceRaw(next.distance);
      setDistanceUnit(defaultDistanceUnit);
      setEconomyRaw(next.economy);
      setEconomyUnit(defaultEconomyUnit);
      setPriceRaw(next.price);
      setPriceUnit(defaultVolumeUnit);
    }
  }, [defaultDistanceUnit, defaultVolumeUnit, defaultEconomyUnit, currency, userEdited]);

  React.useEffect(() => {
    if (currencyChangeSeq > handledCurrencySeq.current) {
      handledCurrencySeq.current = currencyChangeSeq;
      const curCfg = CURRENCY_CONFIG[currency];
      setPriceRaw(curCfg.examplePrice);
      setPriceUnit(curCfg.priceUnit);
      setUserEdited(true);
    }
  }, [currency, currencyChangeSeq]);

  const debounced = useDebouncedValue(
    { distanceRaw, distanceUnit, economyRaw, economyUnit, priceRaw, priceUnit, roundTrip, peopleRaw },
    120,
  );

  const parsedDistance = parsePositiveNumber(debounced.distanceRaw, "Distance");
  const parsedEconomy = parsePositiveNumber(debounced.economyRaw, "Fuel economy");
  const parsedPrice = parseNonNegativeNumber(debounced.priceRaw, "Fuel price");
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
    const val = getPresetEconomy(id, economyUnit);
    setEconomyRaw(Number(val.toFixed(2)).toString());
    setActivePreset(id);
    setUserEdited(true);
  };

  const handleDistanceUnitChange = (nextUnit: DistanceUnit) => {
    if (nextUnit === distanceUnit) return;
    const parsed = parsePositiveNumber(distanceRaw, "Distance");
    if (parsed.ok) {
      const converted = fromKm(toKm(parsed.value, distanceUnit), nextUnit);
      setDistanceRaw(Number(converted.toFixed(1)).toString());
    }
    setDistanceUnit(nextUnit);
    setUserEdited(true);
  };

  const handleEconomyUnitChange = (nextUnit: EconomyUnit) => {
    if (nextUnit === economyUnit) return;
    if (activePreset) {
      const val = getPresetEconomy(activePreset, nextUnit);
      setEconomyRaw(Number(val.toFixed(2)).toString());
    } else {
      const parsed = parsePositiveNumber(economyRaw, "Fuel economy");
      if (parsed.ok) {
        const converted = convertEconomy(parsed.value, economyUnit, nextUnit);
        setEconomyRaw(Number(converted.toFixed(2)).toString());
      }
    }
    setEconomyUnit(nextUnit);
    setUserEdited(true);
  };

  const handlePriceUnitChange = (nextUnit: VolumeUnit) => {
    if (nextUnit === priceUnit) return;
    const parsed = parseNonNegativeNumber(priceRaw, "Fuel price");
    if (parsed.ok) {
      const converted = priceToPerLitre(parsed.value, priceUnit) * toLitres(1, nextUnit);
      setPriceRaw(converted.toFixed(2));
    }
    setPriceUnit(nextUnit);
    setUserEdited(true);
  };

  const handleReset = () => {
    const next = getDefaults(defaultDistanceUnit, defaultVolumeUnit, defaultEconomyUnit, currency);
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

  const curCfg = CURRENCY_CONFIG[currency];
  const priceHint = `Example price (${formatCurrency(Number(curCfg.examplePrice), currency, locale)}/${
    VOLUME_UNIT_LABELS[curCfg.priceUnit]
  }). Enter what you pay.`;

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
          onChange={(e) => {
            setDistanceRaw(e.target.value);
            setUserEdited(true);
          }}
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
          onChange={(e) => {
            setEconomyRaw(e.target.value);
            setActivePreset(null);
            setUserEdited(true);
          }}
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
        />

        <Input
          variant="cost"
          id="dc-price"
          label="Fuel price"
          inputMode="decimal"
          value={priceRaw}
          onChange={(e) => {
            setPriceRaw(e.target.value);
            setUserEdited(true);
          }}
          hint={priceHint}
          labelRight={
            <SegmentedControl
              variant="cost"
              ariaLabel="Fuel price unit"
              options={VOLUME_OPTIONS}
              value={priceUnit}
              onChange={handlePriceUnitChange}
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
