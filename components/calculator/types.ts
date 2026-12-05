import type { CurrencyCode } from "@/lib/calc/format";
import type { DistanceUnit, EconomyUnit, VolumeUnit } from "@/lib/calc/units";

export type CalculatorTabId = "consumption" | "trip" | "range" | "compare";

export const TAB_HASH_MAP: Record<CalculatorTabId, string> = {
  consumption: "#consumption",
  trip: "#trip-cost",
  range: "#fuel-range",
  compare: "#compare-cars",
};

export function tabFromHash(hash: string): CalculatorTabId | null {
  const clean = hash.toLowerCase();
  if (clean === "#consumption") return "consumption";
  if (clean === "#trip-cost") return "trip";
  if (clean === "#fuel-range") return "range";
  if (clean === "#compare-cars") return "compare";
  return null;
}

export const CURRENCY_OPTIONS: ReadonlyArray<{ value: CurrencyCode; label: string }> = [
  { value: "USD", label: "USD ($)" },
  { value: "INR", label: "INR (₹)" },
  { value: "PKR", label: "PKR (Rs)" },
  { value: "GBP", label: "GBP (£)" },
  { value: "EUR", label: "EUR (€)" },
  { value: "CAD", label: "CAD (C$)" },
  { value: "AUD", label: "AUD (A$)" },
  { value: "ZAR", label: "ZAR (R)" },
  { value: "PHP", label: "PHP (₱)" },
  { value: "MYR", label: "MYR (RM)" },
  { value: "AED", label: "AED (د.إ)" },
  { value: "SAR", label: "SAR (﷼)" },
  { value: "NZD", label: "NZD (NZ$)" },
  { value: "SGD", label: "SGD (S$)" },
];

export const DISTANCE_OPTIONS: ReadonlyArray<{ value: DistanceUnit; label: string }> = [
  { value: "km", label: "km" },
  { value: "mi", label: "miles" },
];

export const VOLUME_OPTIONS: ReadonlyArray<{ value: VolumeUnit; label: string }> = [
  { value: "L", label: "L" },
  { value: "gal_us", label: "US gal" },
  { value: "gal_uk", label: "UK gal" },
];

export const ECONOMY_OPTIONS: ReadonlyArray<{ value: EconomyUnit; label: string }> = [
  { value: "l_per_100km", label: "L/100km" },
  { value: "km_per_l", label: "km/L" },
  { value: "mpg_us", label: "MPG (US)" },
  { value: "mpg_uk", label: "MPG (UK)" },
];
