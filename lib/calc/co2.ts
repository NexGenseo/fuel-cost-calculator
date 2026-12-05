import { FuelType, KM_PER_MILE } from "./units";

export const CO2_KG_PER_LITRE: Record<FuelType, number> = {
  petrol: 2.31,
  diesel: 2.68,
};

export interface Co2Result {
  fuelType: FuelType;
  kgPerLitre: number;
  kgPer100km: number;
  kgPerKm: number;
  kgPer100Miles: number;
}

export function calculateCo2(lPer100km: number, fuelType: FuelType): Co2Result {
  if (!Number.isFinite(lPer100km) || lPer100km <= 0) {
    throw new Error("L/100km must be greater than zero.");
  }
  const kgPerLitre = CO2_KG_PER_LITRE[fuelType];
  const kgPer100km = lPer100km * kgPerLitre;
  const kgPerKm = kgPer100km / 100;
  const kgPer100Miles = kgPer100km * KM_PER_MILE;

  return {
    fuelType,
    kgPerLitre,
    kgPer100km,
    kgPerKm,
    kgPer100Miles,
  };
}
