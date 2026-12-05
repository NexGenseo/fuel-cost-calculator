export type MeterBand = "good" | "average" | "high";

export interface MeterEvaluation {
  band: MeterBand;
  label: string;
  summary: string;
  /** 0 to 100 position along a 3 L/100km (0%) to 15 L/100km (100%) scale */
  markerPercent: number;
}

export interface VehicleClassBenchmark {
  id: "hybrid" | "small_hatchback" | "sedan" | "suv" | "pickup";
  label: string;
  minL100: number;
  maxL100: number;
  position: "below" | "within" | "above";
  note: string;
}

export const VEHICLE_CLASS_BENCHMARKS: ReadonlyArray<{
  id: VehicleClassBenchmark["id"];
  label: string;
  minL100: number;
  maxL100: number;
  note: string;
}> = [
  {
    id: "hybrid",
    label: "Hybrid",
    minL100: 3.8,
    maxL100: 5.5,
    note: "Full hybrids in mixed driving",
  },
  {
    id: "small_hatchback",
    label: "Small Hatchback",
    minL100: 5.0,
    maxL100: 7.0,
    note: "Compact city cars & superminis",
  },
  {
    id: "sedan",
    label: "Midsize Sedan",
    minL100: 6.5,
    maxL100: 9.0,
    note: "Everyday family petrol sedans",
  },
  {
    id: "suv",
    label: "Crossover / SUV",
    minL100: 8.0,
    maxL100: 11.5,
    note: "Midsize & AWD SUVs",
  },
  {
    id: "pickup",
    label: "Pickup / 4×4",
    minL100: 10.5,
    maxL100: 15.0,
    note: "Body-on-frame trucks & heavy towing",
  },
];

export function evaluateMeter(lPer100km: number): MeterEvaluation {
  if (!Number.isFinite(lPer100km) || lPer100km <= 0) {
    throw new Error("L/100km must be greater than zero.");
  }

  const clamped = Math.min(15, Math.max(3, lPer100km));
  const markerPercent = ((clamped - 3) / (15 - 3)) * 100;

  if (lPer100km < 7) {
    return {
      band: "good",
      label: "Good",
      summary: "Efficient consumption (< 7 L/100km) for a regular car.",
      markerPercent,
    };
  }
  if (lPer100km <= 10) {
    return {
      band: "average",
      label: "Average",
      summary: "Typical consumption (7–10 L/100km) for mixed driving.",
      markerPercent,
    };
  }
  return {
    band: "high",
    label: "High",
    summary: "Above 10 L/100km — common for SUVs, pickups, or heavy city traffic.",
    markerPercent,
  };
}

export function compareToVehicleClasses(lPer100km: number): VehicleClassBenchmark[] {
  if (!Number.isFinite(lPer100km) || lPer100km <= 0) {
    throw new Error("L/100km must be greater than zero.");
  }

  return VEHICLE_CLASS_BENCHMARKS.map((cls) => {
    let position: VehicleClassBenchmark["position"] = "within";
    if (lPer100km < cls.minL100) position = "below";
    else if (lPer100km > cls.maxL100) position = "above";

    return {
      ...cls,
      position,
    };
  });
}
