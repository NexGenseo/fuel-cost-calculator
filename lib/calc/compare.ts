import {
  DistanceUnit,
  EconomyUnit,
  VolumeUnit,
  fromLitres,
  priceToPerLitre,
  toKm,
  toLPer100km,
} from "./units";

export interface CompareCarsInput {
  carAEconomy: number;
  carBEconomy: number;
  economyUnit: EconomyUnit;
  yearlyDistance: number;
  distanceUnit: DistanceUnit;
  price: number;
  priceUnit: VolumeUnit;
}

export interface CompareCarsResult {
  carAYearlyLitres: number;
  carBYearlyLitres: number;
  carAYearlyInPriceUnit: number;
  carBYearlyInPriceUnit: number;
  carAYearlyCost: number;
  carBYearlyCost: number;
  cheaperCar: "A" | "B" | "tie";
  yearlySavings: number;
  fiveYearSavings: number;
}

export function compareCars(input: CompareCarsInput): CompareCarsResult {
  if (!Number.isFinite(input.carAEconomy) || input.carAEconomy <= 0) {
    throw new Error("Car A economy must be greater than zero.");
  }
  if (!Number.isFinite(input.carBEconomy) || input.carBEconomy <= 0) {
    throw new Error("Car B economy must be greater than zero.");
  }
  if (!Number.isFinite(input.yearlyDistance) || input.yearlyDistance <= 0) {
    throw new Error("Yearly distance must be greater than zero.");
  }
  if (!Number.isFinite(input.price) || input.price <= 0) {
    throw new Error("Fuel price must be greater than zero.");
  }

  const yearlyKm = toKm(input.yearlyDistance, input.distanceUnit);
  const perLitre = priceToPerLitre(input.price, input.priceUnit);

  const l100A = toLPer100km(input.carAEconomy, input.economyUnit);
  const l100B = toLPer100km(input.carBEconomy, input.economyUnit);

  const carAYearlyLitres = (yearlyKm * l100A) / 100;
  const carBYearlyLitres = (yearlyKm * l100B) / 100;

  const carAYearlyCost = carAYearlyLitres * perLitre;
  const carBYearlyCost = carBYearlyLitres * perLitre;

  const diff = Math.abs(carAYearlyCost - carBYearlyCost);
  const cheaperCar: "A" | "B" | "tie" =
    diff < 1e-9 ? "tie" : carAYearlyCost < carBYearlyCost ? "A" : "B";

  return {
    carAYearlyLitres,
    carBYearlyLitres,
    carAYearlyInPriceUnit: fromLitres(carAYearlyLitres, input.priceUnit),
    carBYearlyInPriceUnit: fromLitres(carBYearlyLitres, input.priceUnit),
    carAYearlyCost,
    carBYearlyCost,
    cheaperCar,
    yearlySavings: diff,
    fiveYearSavings: diff * 5,
  };
}
