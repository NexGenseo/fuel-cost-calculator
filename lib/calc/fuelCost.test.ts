import { describe, expect, it } from "vitest";
import {
  CURRENCY_CONFIG,
  calculateDriveCost,
  calculateFillupCost,
  calculateGasBudget,
  convertEconomy,
  formatCurrency,
  formatDistanceForUnit,
  formatEconomyForUnit,
  formatPriceForUnit,
  fromKm,
  fromLitres,
  getEconomyPlausibilityWarning,
  getPresetEconomy,
  parseNonNegativeNumber,
  parsePositiveInteger,
  parsePositiveNumber,
  priceToPerLitre,
  toKm,
  toLPer100km,
  toLitres,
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
        price: -1,
        priceUnit: "gal_us",
      }),
    ).toThrow();
    expect(
      calculateDriveCost({
        distance: 100,
        distanceUnit: "mi",
        roundTrip: false,
        economy: 30,
        economyUnit: "mpg_us",
        price: 0,
        priceUnit: "gal_us",
      }).totalCost,
    ).toBe(0);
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
        price: -1,
        priceUnit: "L",
      }),
    ).toThrow();
    expect(
      calculateFillupCost({
        tankSize: 50,
        tankUnit: "L",
        fuelLeft: "half",
        price: 0,
        priceUnit: "L",
      }).costToFill,
    ).toBe(0);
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
    expect(parsePositiveNumber("1,000", "Distance")).toEqual({ ok: true, value: 1000 });
    expect(parsePositiveNumber("5,000", "Budget")).toEqual({ ok: true, value: 5000 });
    expect(parseNonNegativeNumber("0", "Price")).toEqual({ ok: true, value: 0 });
    expect(parseNonNegativeNumber("-1", "Price").ok).toBe(false);
    expect(parsePositiveNumber("", "Price").ok).toBe(false);
    expect(parsePositiveNumber("0", "Price").ok).toBe(false);
    expect(parsePositiveNumber("-10", "Price").ok).toBe(false);
    expect(parsePositiveNumber("999999999999", "Price").ok).toBe(false);
    expect(parsePositiveInteger("0", "People").ok).toBe(false);
  });

  it("round-trips toLitres and fromLitres in L, US gal, and UK gal", () => {
    for (const unit of ["L", "gal_us", "gal_uk"] as const) {
      expect(fromLitres(toLitres(12.5, unit), unit)).toBeCloseTo(12.5, 9);
    }
  });

  it("verifies unit conversions, presets, currency formatting, and acceptance scenarios", () => {
    // Sedan preset
    expect(getPresetEconomy("sedan", "mpg_us")).toBeCloseTo(30, 4);
    expect(getPresetEconomy("sedan", "l_per_100km")).toBeCloseTo(7.84, 2);

    // Unit conversions on change
    expect(fromKm(toKm(300, "mi"), "km")).toBeCloseTo(482.8, 1);
    expect(convertEconomy(32, "mpg_us", "l_per_100km")).toBeCloseTo(7.35, 2);
    expect(priceToPerLitre(3.6, "gal_us") * toLitres(1, "L")).toBeCloseTo(0.95, 2);

    // US: 300 mi, 32 MPG (US), $3.60/gal
    const us = calculateDriveCost({
      distance: 300,
      distanceUnit: "mi",
      roundTrip: false,
      economy: 32,
      economyUnit: "mpg_us",
      price: 3.6,
      priceUnit: "gal_us",
      people: 1,
    });
    expect(us.fuelUsedInPriceUnit).toBeCloseTo(9.375, 3);
    expect(us.totalCost).toBeCloseTo(33.75, 2);
    expect(us.costPerMile).toBeCloseTo(0.1125, 4);
    expect(us.roundTripCost).toBeCloseTo(67.5, 2);

    // US: round trip, 3 people
    const usSplit = calculateDriveCost({
      distance: 300,
      distanceUnit: "mi",
      roundTrip: true,
      economy: 32,
      economyUnit: "mpg_us",
      price: 3.6,
      priceUnit: "gal_us",
      people: 3,
    });
    expect(usSplit.costPerPerson).toBeCloseTo(22.5, 2);

    // UK: 300 mi, 32 MPG (UK), $4.00 per UK gal -> $37.50
    const uk = calculateDriveCost({
      distance: 300,
      distanceUnit: "mi",
      roundTrip: false,
      economy: 32,
      economyUnit: "mpg_uk",
      price: 4.0,
      priceUnit: "gal_uk",
    });
    expect(uk.totalCost).toBeCloseTo(37.5, 2);

    // Mixed: 300 mi, 32 MPG (US), $0.95 per L -> $33.71
    const mixed = calculateDriveCost({
      distance: 300,
      distanceUnit: "mi",
      roundTrip: false,
      economy: 32,
      economyUnit: "mpg_us",
      price: 0.95,
      priceUnit: "L",
    });
    expect(mixed.totalCost).toBeCloseTo(33.71, 2);

    // PKR: 375 km, 12 km/L, Rs 315/L -> 31.25 L, 9,843.75 (0 dec = 9,844), 26.25/km
    const pkr = calculateDriveCost({
      distance: 375,
      distanceUnit: "km",
      roundTrip: false,
      economy: 12,
      economyUnit: "km_per_l",
      price: 315,
      priceUnit: "L",
    });
    expect(pkr.fuelUsedLitres).toBeCloseTo(31.25, 2);
    expect(pkr.totalCost).toBeCloseTo(9843.75, 2);
    expect(pkr.costPerKm).toBeCloseTo(26.25, 2);
    expect(formatCurrency(pkr.totalCost, "PKR", "en-US")).toContain("9,844");
    expect(formatCurrency(pkr.costPerKm, "PKR", "en-US", CURRENCY_CONFIG.PKR.perDistDecimals)).toContain(
      "26.25",
    );

    // PKR: round trip, 4 people -> 19,688 total, 4,922 each
    const pkrSplit = calculateDriveCost({
      distance: 375,
      distanceUnit: "km",
      roundTrip: true,
      economy: 12,
      economyUnit: "km_per_l",
      price: 315,
      priceUnit: "L",
      people: 4,
    });
    expect(formatCurrency(pkrSplit.totalCost, "PKR", "en-US")).toContain("19,688");
    expect(formatCurrency(pkrSplit.costPerPerson, "PKR", "en-US")).toContain("4,922");

    // PKR: gas budget Rs 5,000 at 12 km/L and Rs 315/L -> 190.5 km
    const pkrBudget = calculateGasBudget({
      budget: 5000,
      price: 315,
      priceUnit: "L",
      economy: 12,
      economyUnit: "km_per_l",
    });
    expect(pkrBudget.distanceKm).toBeCloseTo(190.5, 1);

    // PKR: fill-up, 35 L tank, 1/4 full, Rs 315/L -> Rs 8,269
    const pkrFill = calculateFillupCost({
      tankSize: 35,
      tankUnit: "L",
      fuelLeft: "quarter",
      price: 315,
      priceUnit: "L",
    });
    expect(formatCurrency(pkrFill.costToFill, "PKR", "en-US")).toContain("8,269");
  });

  it("enforces PKR 315 example price, commaMode parsing, 5-toggle round-trips, and plausibility warnings", () => {
    expect(CURRENCY_CONFIG.PKR.examplePrice).toBe("315");
    expect(CURRENCY_CONFIG.PKR.priceUpdated).toBe("2026-12-09");
    expect(CURRENCY_CONFIG.USD.priceUpdated).toBeNull();

    // Comma decimal vs thousands separator
    expect(parseNonNegativeNumber("1,659", "Price", "decimal")).toEqual({ ok: true, value: 1.659 });
    expect(parseNonNegativeNumber("0,950", "Price", "decimal")).toEqual({ ok: true, value: 0.95 });
    expect(parseNonNegativeNumber("3,95", "Price", "decimal")).toEqual({ ok: true, value: 3.95 });
    expect(parsePositiveNumber("1,000", "Distance", "thousands")).toEqual({ ok: true, value: 1000 });

    // EUR price typed as "1,659" per litre
    const eurParsed = parseNonNegativeNumber("1,659", "Price", "decimal");
    expect(eurParsed.ok).toBe(true);
    if (eurParsed.ok) {
      const eurRes = calculateDriveCost({
        distance: 480,
        distanceUnit: "km",
        roundTrip: false,
        economy: 7.4,
        economyUnit: "l_per_100km",
        price: eurParsed.value,
        priceUnit: "L",
      });
      expect(eurRes.totalCost).toBeCloseTo(58.93, 2);
    }

    // 5-toggle base-value round-trips
    const basePriceUsd = priceToPerLitre(3.95, "gal_us");
    expect(formatPriceForUnit(basePriceUsd, "L")).toBe("1.043");
    for (let i = 0; i < 5; i++) {
      expect(formatPriceForUnit(basePriceUsd, "L")).toBe("1.043");
      expect(formatPriceForUnit(basePriceUsd, "gal_us")).toBe("3.95");
    }

    const basePricePkr = priceToPerLitre(320, "L");
    for (let i = 0; i < 5; i++) {
      formatPriceForUnit(basePricePkr, "gal_us");
      expect(formatPriceForUnit(basePricePkr, "L")).toBe("320");
    }

    const baseEcon = toLPer100km(14, "km_per_l");
    for (let i = 0; i < 5; i++) {
      formatEconomyForUnit(baseEcon, "l_per_100km");
      expect(formatEconomyForUnit(baseEcon, "km_per_l")).toBe("14");
    }

    const baseDist = toKm(300, "mi");
    for (let i = 0; i < 5; i++) {
      expect(formatDistanceForUnit(baseDist, "km")).toBe("482.8");
      expect(formatDistanceForUnit(baseDist, "mi")).toBe("300");
    }

    // Soft plausibility warnings
    expect(getEconomyPlausibilityWarning(4, "mpg_us")).toBeDefined();
    expect(getEconomyPlausibilityWarning(151, "mpg_us")).toBeDefined();
    expect(getEconomyPlausibilityWarning(32, "mpg_us")).toBeUndefined();
    expect(getEconomyPlausibilityWarning(1.5, "l_per_100km")).toBeDefined();
    expect(getEconomyPlausibilityWarning(41, "l_per_100km")).toBeDefined();
    expect(getEconomyPlausibilityWarning(7.4, "l_per_100km")).toBeUndefined();
    expect(getEconomyPlausibilityWarning(1.5, "km_per_l")).toBeDefined();
    expect(getEconomyPlausibilityWarning(51, "km_per_l")).toBeDefined();
    expect(getEconomyPlausibilityWarning(14, "km_per_l")).toBeUndefined();
  });
});
