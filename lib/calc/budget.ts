import { EconomyUnit, KM_PER_MILE, VolumeUnit, toLPer100km, toLitres } from "./units";

export interface BudgetInput {
  budget: number;
  price: number;
  priceUnit: VolumeUnit;
  economy: number;
  economyUnit: EconomyUnit;
}

export interface BudgetResult {
  fuelBoughtInPriceUnit: number;
  fuelBoughtLitres: number;
  distanceKm: number;
  distanceMiles: number;
}

export function calculateGasBudget(input: BudgetInput): BudgetResult {
  if (!Number.isFinite(input.budget) || input.budget <= 0) {
    throw new Error("Budget must be greater than zero.");
  }
  if (!Number.isFinite(input.price) || input.price <= 0) {
    throw new Error("Fuel price must be greater than zero.");
  }
  if (!Number.isFinite(input.economy) || input.economy <= 0) {
    throw new Error("Fuel economy must be greater than zero.");
  }

  const fuelBoughtInPriceUnit = input.budget / input.price;
  const fuelBoughtLitres = toLitres(fuelBoughtInPriceUnit, input.priceUnit);
  const lPer100km = toLPer100km(input.economy, input.economyUnit);

  const distanceKm = (fuelBoughtLitres / lPer100km) * 100;
  const distanceMiles = distanceKm / KM_PER_MILE;

  return {
    fuelBoughtInPriceUnit,
    fuelBoughtLitres,
    distanceKm,
    distanceMiles,
  };
}
