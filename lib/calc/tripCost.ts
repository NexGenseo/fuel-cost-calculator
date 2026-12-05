import {
  DistanceUnit,
  EconomyUnit,
  VolumeUnit,
  fromLitres,
  priceToPerLitre,
  toKm,
  toLPer100km,
} from "./units";

export interface TripCostInput {
  distance: number;
  distanceUnit: DistanceUnit;
  roundTrip: boolean;
  economy: number;
  economyUnit: EconomyUnit;
  price: number;
  priceUnit: VolumeUnit;
  people?: number;
}

export interface TripCostResult {
  effectiveDistance: number;
  effectiveKm: number;
  fuelNeededLitres: number;
  fuelNeededInPriceUnit: number;
  totalCost: number;
  costPerPerson: number;
  costPerKm: number;
  costPerMile: number;
  people: number;
}

export function calculateTripCost(input: TripCostInput): TripCostResult {
  if (!Number.isFinite(input.distance) || input.distance <= 0) {
    throw new Error("Distance must be greater than zero.");
  }
  if (!Number.isFinite(input.economy) || input.economy <= 0) {
    throw new Error("Fuel economy must be greater than zero.");
  }
  if (!Number.isFinite(input.price) || input.price <= 0) {
    throw new Error("Fuel price must be greater than zero.");
  }

  const people = input.people !== undefined && input.people >= 1 ? Math.floor(input.people) : 1;
  const effectiveDistance = input.roundTrip ? input.distance * 2 : input.distance;
  const effectiveKm = toKm(effectiveDistance, input.distanceUnit);
  const lPer100km = toLPer100km(input.economy, input.economyUnit);

  const fuelNeededLitres = (effectiveKm * lPer100km) / 100;
  const fuelNeededInPriceUnit = fromLitres(fuelNeededLitres, input.priceUnit);
  const totalCost = fuelNeededLitres * priceToPerLitre(input.price, input.priceUnit);
  const costPerPerson = totalCost / people;
  const costPerKm = totalCost / effectiveKm;
  const costPerMile = totalCost / (effectiveKm / 1.609344);

  return {
    effectiveDistance,
    effectiveKm,
    fuelNeededLitres,
    fuelNeededInPriceUnit,
    totalCost,
    costPerPerson,
    costPerKm,
    costPerMile,
    people,
  };
}
