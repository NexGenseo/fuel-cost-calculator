import {
  EconomyUnit,
  KM_PER_MILE,
  VolumeUnit,
  fromLitres,
  priceToPerLitre,
  toLPer100km,
  toLitres,
} from "./units";

export type TankLevelKey = "empty" | "quarter" | "half" | "three_quarters";

export const TANK_LEVEL_FRACTIONS: Record<TankLevelKey, number> = {
  empty: 0,
  quarter: 0.25,
  half: 0.5,
  three_quarters: 0.75,
};

export const TANK_LEVEL_LABELS: Record<TankLevelKey, string> = {
  empty: "Empty",
  quarter: "1/4",
  half: "1/2",
  three_quarters: "3/4",
};

export interface FillupCostInput {
  tankSize: number;
  tankUnit: VolumeUnit;
  fuelLeft: TankLevelKey;
  price: number;
  priceUnit: VolumeUnit;
  economy?: number | null;
  economyUnit?: EconomyUnit;
}

export interface FillupCostResult {
  fractionLeft: number;
  fuelNeededLitres: number;
  fuelNeededInTankUnit: number;
  fuelNeededInPriceUnit: number;
  costToFill: number;
  rangeAfterFillKm: number | null;
  rangeAfterFillMiles: number | null;
}

export function calculateFillupCost(input: FillupCostInput): FillupCostResult {
  if (!Number.isFinite(input.tankSize) || input.tankSize <= 0) {
    throw new Error("Tank size must be greater than zero.");
  }
  if (!Number.isFinite(input.price) || input.price <= 0) {
    throw new Error("Fuel price must be greater than zero.");
  }

  const fractionLeft = TANK_LEVEL_FRACTIONS[input.fuelLeft];
  const tankLitres = toLitres(input.tankSize, input.tankUnit);
  const fuelNeededLitres = tankLitres * (1 - fractionLeft);
  const fuelNeededInTankUnit = fromLitres(fuelNeededLitres, input.tankUnit);
  const fuelNeededInPriceUnit = fromLitres(fuelNeededLitres, input.priceUnit);
  const costToFill = fuelNeededLitres * priceToPerLitre(input.price, input.priceUnit);

  let rangeAfterFillKm: number | null = null;
  let rangeAfterFillMiles: number | null = null;

  if (input.economy !== undefined && input.economy !== null && input.economy > 0) {
    const unit = input.economyUnit ?? "l_per_100km";
    const lPer100km = toLPer100km(input.economy, unit);
    rangeAfterFillKm = (tankLitres / lPer100km) * 100;
    rangeAfterFillMiles = rangeAfterFillKm / KM_PER_MILE;
  }

  return {
    fractionLeft,
    fuelNeededLitres,
    fuelNeededInTankUnit,
    fuelNeededInPriceUnit,
    costToFill,
    rangeAfterFillKm,
    rangeAfterFillMiles,
  };
}
