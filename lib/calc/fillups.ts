import {
  DistanceUnit,
  EconomyUnit,
  VolumeUnit,
  fromLPer100km,
  toKm,
  toLitres,
} from "./units";

export interface FillupEntry {
  distance: number;
  distanceUnit: DistanceUnit;
  fuel: number;
  fuelUnit: VolumeUnit;
}

export interface FillupItemSummary {
  index: number;
  km: number;
  litres: number;
  lPer100km: number;
  kmPerL: number;
  mpgUs: number;
  mpgUk: number;
}

export interface FillupsWeightedResult {
  totalKm: number;
  totalLitres: number;
  weightedLPer100km: number;
  weightedKmPerL: number;
  weightedMpgUs: number;
  weightedMpgUk: number;
  entries: FillupItemSummary[];
  getWeightedIn: (unit: EconomyUnit) => number;
}

export function calculateWeightedFillups(entries: FillupEntry[]): FillupsWeightedResult {
  if (entries.length === 0) {
    throw new Error("Add at least one fill-up entry.");
  }

  let totalKm = 0;
  let totalLitres = 0;

  const summaries: FillupItemSummary[] = entries.map((entry, index) => {
    const km = toKm(entry.distance, entry.distanceUnit);
    const litres = toLitres(entry.fuel, entry.fuelUnit);
    if (!Number.isFinite(km) || km <= 0) {
      throw new Error(`Fill-up #${index + 1} distance must be greater than zero.`);
    }
    if (!Number.isFinite(litres) || litres <= 0) {
      throw new Error(`Fill-up #${index + 1} fuel must be greater than zero.`);
    }

    totalKm += km;
    totalLitres += litres;

    const lPer100km = (litres / km) * 100;
    return {
      index,
      km,
      litres,
      lPer100km,
      kmPerL: fromLPer100km(lPer100km, "km_per_l"),
      mpgUs: fromLPer100km(lPer100km, "mpg_us"),
      mpgUk: fromLPer100km(lPer100km, "mpg_uk"),
    };
  });

  const weightedLPer100km = (totalLitres / totalKm) * 100;

  return {
    totalKm,
    totalLitres,
    weightedLPer100km,
    weightedKmPerL: fromLPer100km(weightedLPer100km, "km_per_l"),
    weightedMpgUs: fromLPer100km(weightedLPer100km, "mpg_us"),
    weightedMpgUk: fromLPer100km(weightedLPer100km, "mpg_uk"),
    entries: summaries,
    getWeightedIn: (unit: EconomyUnit) => fromLPer100km(weightedLPer100km, unit),
  };
}
