import { describe, expect, it } from "vitest";
import {
  calculateDriveCost,
  calculateFillupCost,
  calculateGasBudget,
  getPresetEconomy,
  parsePositiveInteger,
  parsePositiveNumber,
} from "./index";

describe("calculateDriveCost", () => {
  it("matches known case: 250 mi at 30 MPG, 3.95 -> 8.33 gal, 32.92 total, ~0.132/mi, round trip 65.83", () => {
    const res = calculateDriveCost({
      distance: 250,
      distanceUnit: "mi",
      roundTrip: false,
      economy: 30,
      economyUnit: "mpg_us",
      price: 3.95,
      priceUnit: "gal_us",
      people: 1,
    });

    expect(res.fuelUsedInPriceUnit).toBeCloseTo(8.33, 2);
    expect(res.totalCost).toBeCloseTo(32.92, 2);
    expect(res.costPerMile).toBeCloseTo(0.132, 3);
    expect(res.roundTripCost).toBeCloseTo(65.83, 2);
    expect(res.oneWayCost).toBeCloseTo(32.92, 2);
  });

  it("matches 100 mi trips at 3.95 across 35, 24, 18, and 50 MPG", () => {
    const cases: Array<[number, number]> = [
      [35, 11.29],
      [24, 16.46],
      [18, 21.94],
      [50, 7.9],
    ];
    for (const [mpg, expectedCost] of cases) {
      const res = calculateDriveCost({
        distance: 100,
        distanceUnit: "mi",
        roundTrip: false,
        economy: mpg,
        economyUnit: "mpg_us",
        price: 3.95,
        priceUnit: "gal_us",
      });
      expect(res.totalCost).toBeCloseTo(expectedCost, 2);
    }
  });

  it("matches metric case: 8 L/100km, 100 km, 1.80/L -> 8 L, 14.40", () => {
    const res = calculateDriveCost({
      distance: 100,
      distanceUnit: "km",
      roundTrip: false,
      economy: 8,
      economyUnit: "l_per_100km",
      price: 1.8,
      priceUnit: "L",
    });
    expect(res.fuelUsedLitres).toBeCloseTo(8, 4);
    expect(res.totalCost).toBeCloseTo(14.4, 2);
  });

  it("computes +10% / -10% sensitivity, round trip, people sharing, and annual projection", () => {
    const res = calculateDriveCost({
      distance: 10000 / 52,
      distanceUnit: "mi",
      roundTrip: false,
      economy: 30,
      economyUnit: "mpg_us",
      price: 3.95,
      priceUnit: "gal_us",
      people: 2,
    });
    expect(res.yearlyIfWeekly).toBeCloseTo(1316.67, 2);
    expect(res.monthlyIfWeekly).toBeCloseTo(1316.67 / 12, 2);
    expect(res.sensitivityPlus10).toBeCloseTo(res.totalCost * 1.1, 6);
    expect(res.sensitivityMinus10).toBeCloseTo(res.totalCost * 0.9, 6);
    expect(res.costPerPerson).toBeCloseTo(res.totalCost / 2, 6);

    const rt = calculateDriveCost({
      distance: 100,
      distanceUnit: "mi",
      roundTrip: true,
      economy: 30,
      economyUnit: "mpg_us",
      price: 3.95,
      priceUnit: "gal_us",
    });
    expect(rt.effectiveDistance).toBe(200);
    expect(rt.totalCost).toBeCloseTo(rt.roundTripCost, 6);
  });

  it("rejects zero, negative, and people = 0", () => {
    expect(() =>
      calculateDriveCost({
        distance: 0,
        distanceUnit: "mi",
        roundTrip: false,
        economy: 30,
        economyUnit: "mpg_us",
        price: 3.95,
        priceUnit: "gal_us",
      }),
    ).toThrow();
    expect(() =>
      calculateDriveCost({
        distance: 100,
        distanceUnit: "mi",
        roundTrip: false,
        economy: -30,
        economyUnit: "mpg_us",
        price: 3.95,
        priceUnit: "gal_us",
      }),
    ).toThrow();
    expect(() =>
      calculateDriveCost({
        distance: 100,
        distanceUnit: "mi",
        roundTrip: false,
        economy: 30,
        economyUnit: "mpg_us",
        price: 0,
        priceUnit: "gal_us",
      }),
    ).toThrow();
    expect(() =>
      calculateDriveCost({
        distance: 100,
        distanceUnit: "mi",
        roundTrip: false,
        economy: 30,
        economyUnit: "mpg_us",
        price: 3.95,
        priceUnit: "gal_us",
        people: 0,
      }),
    ).toThrow();
  });
});

describe("calculateGasBudget", () => {
  it("matches known case: budget 20 at 3.95 and 30 MPG -> ~5.06 gal, ~151.9 mi", () => {
    const res = calculateGasBudget({
      budget: 20,
      price: 3.95,
      priceUnit: "gal_us",
      economy: 30,
      economyUnit: "mpg_us",
    });

    expect(res.fuelBoughtInPriceUnit).toBeCloseTo(5.06, 2);
    expect(res.distanceMiles).toBeCloseTo(151.9, 1);
  });

  it("rejects invalid budget, price, or economy", () => {
    expect(() =>
      calculateGasBudget({
        budget: 0,
        price: 3.95,
        priceUnit: "gal_us",
        economy: 30,
        economyUnit: "mpg_us",
      }),
    ).toThrow();
    expect(() =>
      calculateGasBudget({
        budget: 20,
        price: -1,
        priceUnit: "gal_us",
        economy: 30,
        economyUnit: "mpg_us",
      }),
    ).toThrow();
    expect(() =>
      calculateGasBudget({
        budget: 20,
        price: 3.95,
        priceUnit: "gal_us",
        economy: 0,
        economyUnit: "mpg_us",
      }),
    ).toThrow();
  });
});

describe("calculateFillupCost", () => {
  it("matches known case: 12 gal tank, half left, 3.95 -> 6 gal, 23.70, range 360 mi", () => {
    const res = calculateFillupCost({
      tankSize: 12,
      tankUnit: "gal_us",
      fuelLeft: "half",
      price: 3.95,
      priceUnit: "gal_us",
      economy: 30,
      economyUnit: "mpg_us",
    });

    expect(res.fuelNeededInTankUnit).toBeCloseTo(6, 4);
    expect(res.costToFill).toBeCloseTo(23.7, 2);
    expect(res.rangeAfterFillMiles).toBeCloseTo(360, 0);
  });

  it("supports empty, quarter, three_quarters, and omitted economy", () => {
    const empty = calculateFillupCost({
      tankSize: 50,
      tankUnit: "L",
      fuelLeft: "empty",
      price: 1.8,
      priceUnit: "L",
    });
    expect(empty.fuelNeededLitres).toBeCloseTo(50, 4);
    expect(empty.costToFill).toBeCloseTo(90, 2);
    expect(empty.rangeAfterFillKm).toBeNull();

    const threeQuarters = calculateFillupCost({
      tankSize: 50,
      tankUnit: "L",
      fuelLeft: "three_quarters",
      price: 1.8,
      priceUnit: "L",
      economy: 8,
      economyUnit: "l_per_100km",
    });
    expect(threeQuarters.fuelNeededLitres).toBeCloseTo(12.5, 4);
    expect(threeQuarters.rangeAfterFillKm).toBeCloseTo(625, 1);
  });

  it("rejects non-positive tank size or price", () => {
    expect(() =>
      calculateFillupCost({
        tankSize: 0,
        tankUnit: "L",
        fuelLeft: "half",
        price: 1.8,
        priceUnit: "L",
      }),
    ).toThrow();
    expect(() =>
      calculateFillupCost({
        tankSize: 50,
        tankUnit: "L",
        fuelLeft: "half",
        price: 0,
        priceUnit: "L",
      }),
    ).toThrow();
  });
});

describe("vehicle presets & input parsing edge cases", () => {
  it("returns consistent presets across economy units", () => {
    expect(getPresetEconomy("sedan", "mpg_us")).toBeCloseTo(30, 1);
    expect(getPresetEconomy("compact", "mpg_us")).toBeCloseTo(35, 1);
    expect(getPresetEconomy("suv", "mpg_us")).toBeCloseTo(24, 1);
    expect(getPresetEconomy("pickup", "mpg_us")).toBeCloseTo(18, 1);
    expect(getPresetEconomy("hybrid", "mpg_us")).toBeCloseTo(50, 1);
  });

  it("matches Task 5 default & verification cases", () => {
    // Default: 300 mi, 32 MPG (US), $3.60/gal, one way, 1 person
    const def = calculateDriveCost({
      distance: 300,
      distanceUnit: "mi",
      roundTrip: false,
      economy: 32,
      economyUnit: "mpg_us",
      price: 3.6,
      priceUnit: "gal_us",
      people: 1,
    });
    expect(def.fuelUsedInPriceUnit).toBeCloseTo(9.375, 4);
    expect(def.totalCost).toBeCloseTo(33.75, 2);
    expect(def.costPerMile).toBeCloseTo(0.1125, 4);
    expect(def.roundTripCost).toBeCloseTo(67.5, 2);
    expect(def.sensitivityMinus10).toBeCloseTo(30.375, 3);
    expect(def.sensitivityPlus10).toBeCloseTo(37.125, 3);

    // a) 480 km, 7.4 L/100km, 1.80/L -> 35.52 L and 63.94 total
    const a = calculateDriveCost({
      distance: 480,
      distanceUnit: "km",
      roundTrip: false,
      economy: 7.4,
      economyUnit: "l_per_100km",
      price: 1.8,
      priceUnit: "L",
    });
    expect(a.fuelUsedLitres).toBeCloseTo(35.52, 4);
    expect(a.totalCost).toBeCloseTo(63.94, 2);

    // b) 500 miles at 32 MPG -> 15.625 gal
    const b = calculateDriveCost({
      distance: 500,
      distanceUnit: "mi",
      roundTrip: false,
      economy: 32,
      economyUnit: "mpg_us",
      price: 3.6,
      priceUnit: "gal_us",
    });
    expect(b.fuelUsedInPriceUnit).toBeCloseTo(15.625, 4);

    // c) 18 gal at $3.60 -> $64.80
    const c = calculateFillupCost({
      tankSize: 18,
      tankUnit: "gal_us",
      fuelLeft: "empty",
      price: 3.6,
      priceUnit: "gal_us",
    });
    expect(c.costToFill).toBeCloseTo(64.8, 2);

    // d) $20 at $3.60 and 32 MPG -> ~177.8 (~178 miles)
    const d = calculateGasBudget({
      budget: 20,
      price: 3.6,
      priceUnit: "gal_us",
      economy: 32,
      economyUnit: "mpg_us",
    });
    expect(d.distanceMiles).toBeCloseTo(177.78, 1);
  });

  it("handles edge-case strings cleanly", () => {
    expect(parsePositiveNumber("3,95", "Price")).toEqual({ ok: true, value: 3.95 });
    expect(parsePositiveNumber("", "Price").ok).toBe(false);
    expect(parsePositiveNumber("0", "Price").ok).toBe(false);
    expect(parsePositiveNumber("-10", "Price").ok).toBe(false);
    expect(parsePositiveNumber("999999999999", "Price").ok).toBe(false);
    expect(parsePositiveInteger("0", "People").ok).toBe(false);
  });
});
