import {
  DistanceUnit,
  EconomyUnit,
  VolumeUnit,
  fromLPer100km,
  priceToPerLitre,
  toKm,
  toLitres,
} from "./units";

export interface ConsumptionInput {
  distance: number;
  distanceUnit: DistanceUnit;
  fuel: number;
  fuelUnit: VolumeUnit;
  price?: number | null;
  priceUnit?: VolumeUnit;
}

export interface ConsumptionResult {
  km: number;
  litres: number;
  lPer100km: number;
  kmPerL: number;
  mpgUs: number;
  mpgUk: number;
  totalCost: number | null;
  costPerKm: number | null;
  costPerMile: number | null;
  getValueIn: (unit: EconomyUnit) => number;
}

export function calculateConsumption(input: ConsumptionInput): ConsumptionResult {
  const km = toKm(input.distance, input.distanceUnit);
  const litres = toLitres(input.fuel, input.fuelUnit);

  if (!Number.isFinite(km) || km <= 0) {
    throw new Error("Distance must be greater than zero.");
  }
  if (!Number.isFinite(litres) || litres <= 0) {
    throw new Error("Fuel amount must be greater than zero.");
  }

  const lPer100km = (litres / km) * 100;
  const kmPerL = fromLPer100km(lPer100km, "km_per_l");
  const mpgUs = fromLPer100km(lPer100km, "mpg_us");
  const mpgUk = fromLPer100km(lPer100km, "mpg_uk");

  let totalCost: number | null = null;
  let costPerKm: number | null = null;
  let costPerMile: number | null = null;

  if (input.price !== undefined && input.price !== null && input.price > 0) {
    const unitForPrice = input.priceUnit ?? input.fuelUnit;
    const perLitre = priceToPerLitre(input.price, unitForPrice);
    totalCost = litres * perLitre;
    costPerKm = totalCost / km;
    const miles = km / 1.609344;
    costPerMile = totalCost / miles;
  }

  return {
    km,
    litres,
    lPer100km,
    kmPerL,
    mpgUs,
    mpgUk,
    totalCost,
    costPerKm,
    costPerMile,
    getValueIn: (unit: EconomyUnit) => fromLPer100km(lPer100km, unit),
  };
}
