import {
  DistanceUnit,
  EconomyUnit,
  KM_PER_MILE,
  VolumeUnit,
  fromLitres,
  priceToPerLitre,
  toKm,
  toLPer100km,
} from "./units";

export interface DriveCostInput {
  distance: number;
  distanceUnit: DistanceUnit;
  roundTrip: boolean;
  economy: number;
  economyUnit: EconomyUnit;
  price: number;
  priceUnit: VolumeUnit;
  people?: number;
}

export interface DriveCostResult {
  oneWayDistance: number;
  effectiveDistance: number;
  oneWayFuelLitres: number;
  oneWayFuelInPriceUnit: number;
  fuelUsedLitres: number;
  fuelUsedInPriceUnit: number;
  oneWayCost: number;
  roundTripCost: number;
  totalCost: number;
  costPerKm: number;
  costPerMile: number;
  costPerPerson: number;
  people: number;
  sensitivityMinus10: number;
  sensitivityPlus10: number;
  monthlyIfWeekly: number;
  yearlyIfWeekly: number;
}

export function calculateDriveCost(input: DriveCostInput): DriveCostResult {
  if (!Number.isFinite(input.distance) || input.distance <= 0) {
    throw new Error("Distance must be greater than zero.");
  }
  if (!Number.isFinite(input.economy) || input.economy <= 0) {
    throw new Error("Fuel economy must be greater than zero.");
  }
  if (!Number.isFinite(input.price) || input.price <= 0) {
    throw new Error("Fuel price must be greater than zero.");
  }

  const people = input.people ?? 1;
  if (!Number.isFinite(people) || people < 1 || Math.floor(people) !== people) {
    throw new Error("People sharing must be a whole number of at least 1.");
  }

  const oneWayKm = toKm(input.distance, input.distanceUnit);
  const lPer100km = toLPer100km(input.economy, input.economyUnit);
  const perLitre = priceToPerLitre(input.price, input.priceUnit);

  const oneWayFuelLitres = (oneWayKm * lPer100km) / 100;
  const oneWayFuelInPriceUnit = fromLitres(oneWayFuelLitres, input.priceUnit);
  const oneWayCost = oneWayFuelLitres * perLitre;
  const roundTripCost = oneWayCost * 2;

  const multiplier = input.roundTrip ? 2 : 1;
  const effectiveDistance = input.distance * multiplier;
  const fuelUsedLitres = oneWayFuelLitres * multiplier;
  const fuelUsedInPriceUnit = oneWayFuelInPriceUnit * multiplier;
  const totalCost = oneWayCost * multiplier;

  const costPerKm = oneWayCost / oneWayKm;
  const costPerMile = oneWayCost / (oneWayKm / KM_PER_MILE);
  const costPerPerson = totalCost / people;

  const sensitivityMinus10 = totalCost * 0.9;
  const sensitivityPlus10 = totalCost * 1.1;

  const yearlyIfWeekly = totalCost * 52;
  const monthlyIfWeekly = yearlyIfWeekly / 12;

  return {
    oneWayDistance: input.distance,
    effectiveDistance,
    oneWayFuelLitres,
    oneWayFuelInPriceUnit,
    fuelUsedLitres,
    fuelUsedInPriceUnit,
    oneWayCost,
    roundTripCost,
    totalCost,
    costPerKm,
    costPerMile,
    costPerPerson,
    people,
    sensitivityMinus10,
    sensitivityPlus10,
    monthlyIfWeekly,
    yearlyIfWeekly,
  };
}
