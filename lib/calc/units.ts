export type DistanceUnit = "km" | "mi";
export type VolumeUnit = "L" | "gal_us" | "gal_uk";
export type EconomyUnit = "l_per_100km" | "km_per_l" | "mpg_us" | "mpg_uk";
export type FuelType = "petrol" | "diesel";

export const KM_PER_MILE = 1.609344;
export const LITRES_PER_US_GAL = 3.785411784;
export const LITRES_PER_UK_GAL = 4.54609;
export const MPG_US_L100_FACTOR = 235.215;
export const MPG_UK_L100_FACTOR = 282.481;

export function toKm(value: number, unit: DistanceUnit): number {
  return unit === "km" ? value : value * KM_PER_MILE;
}

export function fromKm(km: number, unit: DistanceUnit): number {
  return unit === "km" ? km : km / KM_PER_MILE;
}

export function toLitres(value: number, unit: VolumeUnit): number {
  if (unit === "L") return value;
  return unit === "gal_us" ? value * LITRES_PER_US_GAL : value * LITRES_PER_UK_GAL;
}

export function fromLitres(litres: number, unit: VolumeUnit): number {
  if (unit === "L") return litres;
  return unit === "gal_us" ? litres / LITRES_PER_US_GAL : litres / LITRES_PER_UK_GAL;
}

export function toLPer100km(value: number, unit: EconomyUnit): number {
  if (value <= 0 || !Number.isFinite(value)) {
    throw new Error("Economy value must be a positive finite number.");
  }
  switch (unit) {
    case "l_per_100km":
      return value;
    case "km_per_l":
      return 100 / value;
    case "mpg_us":
      return MPG_US_L100_FACTOR / value;
    case "mpg_uk":
      return MPG_UK_L100_FACTOR / value;
  }
}

export function fromLPer100km(lPer100km: number, unit: EconomyUnit): number {
  if (lPer100km <= 0 || !Number.isFinite(lPer100km)) {
    throw new Error("L/100km value must be a positive finite number.");
  }
  switch (unit) {
    case "l_per_100km":
      return lPer100km;
    case "km_per_l":
      return 100 / lPer100km;
    case "mpg_us":
      return MPG_US_L100_FACTOR / lPer100km;
    case "mpg_uk":
      return MPG_UK_L100_FACTOR / lPer100km;
  }
}

export function convertEconomy(value: number, from: EconomyUnit, to: EconomyUnit): number {
  if (from === to) return value;
  return fromLPer100km(toLPer100km(value, from), to);
}

export function priceToPerLitre(price: number, unit: VolumeUnit): number {
  return price / toLitres(1, unit);
}

export const ECONOMY_UNIT_LABELS: Record<EconomyUnit, string> = {
  l_per_100km: "L/100km",
  km_per_l: "km/L",
  mpg_us: "MPG (US)",
  mpg_uk: "MPG (UK)",
};

export const DISTANCE_UNIT_LABELS: Record<DistanceUnit, string> = {
  km: "km",
  mi: "miles",
};

export const VOLUME_UNIT_LABELS: Record<VolumeUnit, string> = {
  L: "litres",
  gal_us: "US gal",
  gal_uk: "UK gal",
};
