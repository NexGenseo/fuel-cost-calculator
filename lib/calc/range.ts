import {
  EconomyUnit,
  KM_PER_MILE,
  VolumeUnit,
  priceToPerLitre,
  toLPer100km,
  toLitres,
} from "./units";

export interface RangeInput {
  tankSize: number;
  tankUnit: VolumeUnit;
  economy: number;
  economyUnit: EconomyUnit;
  price?: number | null;
  priceUnit?: VolumeUnit;
}

export interface RangeResult {
  tankLitres: number;
  rangeKm: number;
  rangeMiles: number;
  safeStopKm: number;
  safeStopMiles: number;
  fillUpCost: number | null;
}

export function calculateRange(input: RangeInput): RangeResult {
  if (!Number.isFinite(input.tankSize) || input.tankSize <= 0) {
    throw new Error("Tank size must be greater than zero.");
  }
  if (!Number.isFinite(input.economy) || input.economy <= 0) {
    throw new Error("Fuel economy must be greater than zero.");
  }

  const tankLitres = toLitres(input.tankSize, input.tankUnit);
  const lPer100km = toLPer100km(input.economy, input.economyUnit);
  const rangeKm = (tankLitres / lPer100km) * 100;
  const rangeMiles = rangeKm / KM_PER_MILE;

  let fillUpCost: number | null = null;
  if (input.price !== undefined && input.price !== null && input.price > 0) {
    const unitForPrice = input.priceUnit ?? input.tankUnit;
    fillUpCost = tankLitres * priceToPerLitre(input.price, unitForPrice);
  }

  return {
    tankLitres,
    rangeKm,
    rangeMiles,
    safeStopKm: rangeKm * 0.9,
    safeStopMiles: rangeMiles * 0.9,
    fillUpCost,
  };
}
