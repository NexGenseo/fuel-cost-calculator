import { EconomyUnit, fromLPer100km } from "./units";

export type VehiclePresetId = "compact" | "sedan" | "suv" | "pickup" | "hybrid";

export interface VehiclePreset {
  id: VehiclePresetId;
  label: string;
  lPer100km: number;
}

// Single source of truth in L/100km so all economy units stay consistent:
// Compact ~35 MPG US, Sedan ~30 MPG US, SUV ~24 MPG US, Pickup ~18 MPG US, Hybrid ~50 MPG US
export const VEHICLE_PRESETS: ReadonlyArray<VehiclePreset> = [
  { id: "compact", label: "Compact", lPer100km: 235.215 / 35 },
  { id: "sedan", label: "Sedan", lPer100km: 235.215 / 30 },
  { id: "suv", label: "SUV", lPer100km: 235.215 / 24 },
  { id: "pickup", label: "Pickup", lPer100km: 235.215 / 18 },
  { id: "hybrid", label: "Hybrid", lPer100km: 235.215 / 50 },
];

export function getPresetEconomy(presetId: VehiclePresetId, unit: EconomyUnit): number {
  const found = VEHICLE_PRESETS.find((p) => p.id === presetId);
  if (!found) {
    throw new Error(`Unknown vehicle preset: ${presetId}`);
  }
  return fromLPer100km(found.lPer100km, unit);
}
