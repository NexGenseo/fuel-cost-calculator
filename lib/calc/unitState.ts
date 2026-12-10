import {
  DistanceUnit,
  EconomyUnit,
  VolumeUnit,
  fromKm,
  fromLPer100km,
  fromLitres,
  toLitres,
} from "./units";

export function formatDistanceForUnit(km: number, unit: DistanceUnit): string {
  const val = fromKm(km, unit);
  return Number(val.toFixed(1)).toString();
}

export function formatEconomyForUnit(lPer100km: number, unit: EconomyUnit): string {
  const val = fromLPer100km(lPer100km, unit);
  return Number(val.toFixed(2)).toString();
}

export function formatPriceForUnit(pricePerLitre: number, unit: VolumeUnit): string {
  const val = pricePerLitre * toLitres(1, unit);
  if (unit === "L") {
    if (Math.abs(val - Math.round(val)) < 1e-9) {
      return Math.round(val).toString();
    }
    return val.toFixed(3);
  }
  if (Math.abs(val - Math.round(val)) < 1e-9) {
    return Math.round(val).toString();
  }
  return val.toFixed(2);
}

export function formatVolumeForUnit(litres: number, unit: VolumeUnit): string {
  const val = fromLitres(litres, unit);
  return Number(val.toFixed(1)).toString();
}

export function getEconomyPlausibilityWarning(
  value: number,
  unit: EconomyUnit,
): string | undefined {
  if (!Number.isFinite(value) || value <= 0) return undefined;
  switch (unit) {
    case "mpg_us":
    case "mpg_uk":
      if (value < 5 || value > 150) {
        return "Unusual fuel economy (typical range: 5–150 MPG). Check your unit.";
      }
      return undefined;
    case "l_per_100km":
      if (value < 2 || value > 40) {
        return "Unusual fuel economy (typical range: 2–40 L/100km). Check your unit.";
      }
      return undefined;
    case "km_per_l":
      if (value < 2 || value > 50) {
        return "Unusual fuel economy (typical range: 2–50 km/L). Check your unit.";
      }
      return undefined;
  }
}
