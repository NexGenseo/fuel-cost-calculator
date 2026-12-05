import { describe, expect, it } from "vitest";
import {
  calculateCo2,
  calculateConsumption,
  calculateRange,
  calculateTripCost,
  calculateWeightedFillups,
  compareCars,
  compareToVehicleClasses,
  convertEconomy,
  evaluateMeter,
  formatCurrency,
  formatNumber,
  fromKm,
  fromLPer100km,
  fromLitres,
  normalizeNumericString,
  parseOptionalPositiveNumber,
  parsePositiveInteger,
  parsePositiveNumber,
  toKm,
  toLPer100km,
  toLitres,
} from "./index";

describe("units conversions", () => {
  it("converts distance between km and miles", () => {
    expect(toKm(1, "km")).toBe(1);
    expect(toKm(1, "mi")).toBeCloseTo(1.609344, 6);
    expect(fromKm(1.609344, "mi")).toBeCloseTo(1, 6);
    expect(fromKm(100, "km")).toBe(100);
  });

  it("converts volume between L, US gal, and UK gal", () => {
    expect(toLitres(1, "L")).toBe(1);
    expect(toLitres(1, "gal_us")).toBeCloseTo(3.785411784, 6);
    expect(toLitres(1, "gal_uk")).toBeCloseTo(4.54609, 5);
    expect(fromLitres(3.785411784, "gal_us")).toBeCloseTo(1, 6);
    expect(fromLitres(4.54609, "gal_uk")).toBeCloseTo(1, 5);
    expect(fromLitres(10, "L")).toBe(10);
  });

  it("converts economy units accurately", () => {
    expect(convertEconomy(8, "l_per_100km", "km_per_l")).toBeCloseTo(12.5, 4);
    expect(convertEconomy(8, "l_per_100km", "mpg_us")).toBeCloseTo(29.401875, 4);
    expect(convertEconomy(8, "l_per_100km", "mpg_uk")).toBeCloseTo(35.310125, 4);
    expect(convertEconomy(12.5, "km_per_l", "l_per_100km")).toBeCloseTo(8, 4);
    expect(convertEconomy(29.401875, "mpg_us", "l_per_100km")).toBeCloseTo(8, 3);
    expect(convertEconomy(35.310125, "mpg_uk", "l_per_100km")).toBeCloseTo(8, 3);
    expect(convertEconomy(8, "l_per_100km", "l_per_100km")).toBe(8);
  });

  it("throws on non-positive economy conversions", () => {
    expect(() => toLPer100km(0, "mpg_us")).toThrow();
    expect(() => toLPer100km(-5, "l_per_100km")).toThrow();
    expect(() => fromLPer100km(0, "km_per_l")).toThrow();
    expect(() => fromLPer100km(Number.NaN, "mpg_uk")).toThrow();
  });
});

describe("calculateConsumption", () => {
  it("matches known case: 520 km / 41.6 L -> 8.0 L/100km, 12.5 km/L, ~29.4 US MPG", () => {
    const res = calculateConsumption({
      distance: 520,
      distanceUnit: "km",
      fuel: 41.6,
      fuelUnit: "L",
    });

    expect(res.lPer100km).toBeCloseTo(8.0, 5);
    expect(res.kmPerL).toBeCloseTo(12.5, 5);
    expect(res.mpgUs).toBeCloseTo(29.4, 1);
    expect(res.mpgUk).toBeCloseTo(35.31, 2);
    expect(res.getValueIn("l_per_100km")).toBeCloseTo(8.0, 5);
    expect(res.totalCost).toBeNull();
    expect(res.costPerKm).toBeNull();
  });

  it("computes total cost and cost per km/mile when price is provided", () => {
    const res = calculateConsumption({
      distance: 520,
      distanceUnit: "km",
      fuel: 41.6,
      fuelUnit: "L",
      price: 1.8,
      priceUnit: "L",
    });

    expect(res.totalCost).toBeCloseTo(74.88, 2);
    expect(res.costPerKm).toBeCloseTo(0.144, 4);
    expect(res.costPerMile).toBeCloseTo(0.144 * 1.609344, 4);
  });

  it("throws on invalid distance or fuel", () => {
    expect(() =>
      calculateConsumption({ distance: 0, distanceUnit: "km", fuel: 10, fuelUnit: "L" }),
    ).toThrow();
    expect(() =>
      calculateConsumption({ distance: 100, distanceUnit: "km", fuel: -2, fuelUnit: "L" }),
    ).toThrow();
  });
});

describe("calculateTripCost", () => {
  it("matches known case: 450 km at 7.5 L/100km at 1.80/L -> 33.75 L, 60.75", () => {
    const res = calculateTripCost({
      distance: 450,
      distanceUnit: "km",
      roundTrip: false,
      economy: 7.5,
      economyUnit: "l_per_100km",
      price: 1.8,
      priceUnit: "L",
      people: 1,
    });

    expect(res.fuelNeededLitres).toBeCloseTo(33.75, 4);
    expect(res.totalCost).toBeCloseTo(60.75, 4);
    expect(res.costPerPerson).toBeCloseTo(60.75, 4);
  });

  it("matches known case: 300 mi at 28 MPG at $3.50/gal -> 10.71 gal, $37.50, $0.125/mi", () => {
    const res = calculateTripCost({
      distance: 300,
      distanceUnit: "mi",
      roundTrip: false,
      economy: 28,
      economyUnit: "mpg_us",
      price: 3.5,
      priceUnit: "gal_us",
      people: 3,
    });

    // Using 235.215 / 28 = 8.4005357 L/100km -> 10.714 gal -> ~$37.50
    expect(res.fuelNeededInPriceUnit).toBeCloseTo(10.71, 2);
    expect(res.totalCost).toBeCloseTo(37.5, 1);
    expect(res.costPerMile).toBeCloseTo(0.125, 3);
    expect(res.costPerPerson).toBeCloseTo(res.totalCost / 3, 4);
  });

  it("doubles distance for round trips", () => {
    const oneWay = calculateTripCost({
      distance: 100,
      distanceUnit: "km",
      roundTrip: false,
      economy: 8,
      economyUnit: "l_per_100km",
      price: 2,
      priceUnit: "L",
    });
    const roundTrip = calculateTripCost({
      distance: 100,
      distanceUnit: "km",
      roundTrip: true,
      economy: 8,
      economyUnit: "l_per_100km",
      price: 2,
      priceUnit: "L",
    });

    expect(roundTrip.effectiveDistance).toBe(200);
    expect(roundTrip.totalCost).toBeCloseTo(oneWay.totalCost * 2, 5);
  });

  it("rejects non-positive inputs", () => {
    expect(() =>
      calculateTripCost({
        distance: 0,
        distanceUnit: "km",
        roundTrip: false,
        economy: 8,
        economyUnit: "l_per_100km",
        price: 2,
        priceUnit: "L",
      }),
    ).toThrow();
    expect(() =>
      calculateTripCost({
        distance: 100,
        distanceUnit: "km",
        roundTrip: false,
        economy: 0,
        economyUnit: "l_per_100km",
        price: 2,
        priceUnit: "L",
      }),
    ).toThrow();
    expect(() =>
      calculateTripCost({
        distance: 100,
        distanceUnit: "km",
        roundTrip: false,
        economy: 8,
        economyUnit: "l_per_100km",
        price: -1,
        priceUnit: "L",
      }),
    ).toThrow();
  });
});

describe("calculateRange", () => {
  it("matches known case: 50 L tank at 7 L/100km -> ~714 km", () => {
    const res = calculateRange({
      tankSize: 50,
      tankUnit: "L",
      economy: 7,
      economyUnit: "l_per_100km",
      price: 1.9,
      priceUnit: "L",
    });

    expect(res.rangeKm).toBeCloseTo(714.29, 1);
    expect(res.safeStopKm).toBeCloseTo(714.29 * 0.9, 1);
    expect(res.fillUpCost).toBeCloseTo(95, 2);
  });

  it("matches known case: 14 gal at 28 MPG -> ~392 mi", () => {
    const res = calculateRange({
      tankSize: 14,
      tankUnit: "gal_us",
      economy: 28,
      economyUnit: "mpg_us",
    });

    expect(res.rangeMiles).toBeCloseTo(392, 0);
    expect(res.safeStopMiles).toBeCloseTo(392 * 0.9, 0);
    expect(res.fillUpCost).toBeNull();
  });

  it("throws on invalid tank size or economy", () => {
    expect(() =>
      calculateRange({ tankSize: 0, tankUnit: "L", economy: 7, economyUnit: "l_per_100km" }),
    ).toThrow();
    expect(() =>
      calculateRange({ tankSize: 50, tankUnit: "L", economy: -7, economyUnit: "l_per_100km" }),
    ).toThrow();
  });
});

describe("compareCars", () => {
  it("computes yearly and 5-year savings accurately", () => {
    const res = compareCars({
      carAEconomy: 6,
      carBEconomy: 9,
      economyUnit: "l_per_100km",
      yearlyDistance: 15000,
      distanceUnit: "km",
      price: 2,
      priceUnit: "L",
    });

    expect(res.carAYearlyLitres).toBeCloseTo(900, 4);
    expect(res.carBYearlyLitres).toBeCloseTo(1350, 4);
    expect(res.carAYearlyCost).toBeCloseTo(1800, 4);
    expect(res.carBYearlyCost).toBeCloseTo(2700, 4);
    expect(res.cheaperCar).toBe("A");
    expect(res.yearlySavings).toBeCloseTo(900, 4);
    expect(res.fiveYearSavings).toBeCloseTo(4500, 4);
  });

  it("detects Car B cheaper or tie", () => {
    const tie = compareCars({
      carAEconomy: 8,
      carBEconomy: 8,
      economyUnit: "l_per_100km",
      yearlyDistance: 10000,
      distanceUnit: "km",
      price: 1.5,
      priceUnit: "L",
    });
    expect(tie.cheaperCar).toBe("tie");
    expect(tie.yearlySavings).toBe(0);

    const bCheaper = compareCars({
      carAEconomy: 25,
      carBEconomy: 35,
      economyUnit: "mpg_us",
      yearlyDistance: 12000,
      distanceUnit: "mi",
      price: 3.5,
      priceUnit: "gal_us",
    });
    expect(bCheaper.cheaperCar).toBe("B");
  });

  it("throws on non-positive inputs", () => {
    expect(() =>
      compareCars({
        carAEconomy: 0,
        carBEconomy: 8,
        economyUnit: "l_per_100km",
        yearlyDistance: 10000,
        distanceUnit: "km",
        price: 1.5,
        priceUnit: "L",
      }),
    ).toThrow();
    expect(() =>
      compareCars({
        carAEconomy: 8,
        carBEconomy: 0,
        economyUnit: "l_per_100km",
        yearlyDistance: 10000,
        distanceUnit: "km",
        price: 1.5,
        priceUnit: "L",
      }),
    ).toThrow();
    expect(() =>
      compareCars({
        carAEconomy: 8,
        carBEconomy: 9,
        economyUnit: "l_per_100km",
        yearlyDistance: 0,
        distanceUnit: "km",
        price: 1.5,
        priceUnit: "L",
      }),
    ).toThrow();
    expect(() =>
      compareCars({
        carAEconomy: 8,
        carBEconomy: 9,
        economyUnit: "l_per_100km",
        yearlyDistance: 10000,
        distanceUnit: "km",
        price: 0,
        priceUnit: "L",
      }),
    ).toThrow();
  });
});

describe("calculateWeightedFillups", () => {
  it("computes weighted average (total fuel / total distance), not average of averages", () => {
    const res = calculateWeightedFillups([
      { distance: 200, distanceUnit: "km", fuel: 20, fuelUnit: "L" }, // 10 L/100km
      { distance: 600, distanceUnit: "km", fuel: 36, fuelUnit: "L" }, // 6 L/100km
      { distance: 200, distanceUnit: "km", fuel: 14, fuelUnit: "L" }, // 7 L/100km
    ]);
    // Total = 70 L / 1000 km = 7.0 L/100km (unweighted avg of [10, 6, 7] would be 7.67!)
    expect(res.totalKm).toBe(1000);
    expect(res.totalLitres).toBe(70);
    expect(res.weightedLPer100km).toBeCloseTo(7.0, 5);
    expect(res.weightedKmPerL).toBeCloseTo(100 / 7, 4);
    expect(res.entries).toHaveLength(3);
    expect(res.getWeightedIn("l_per_100km")).toBeCloseTo(7.0, 5);
  });

  it("throws on empty list or invalid entry", () => {
    expect(() => calculateWeightedFillups([])).toThrow();
    expect(() =>
      calculateWeightedFillups([{ distance: 0, distanceUnit: "km", fuel: 10, fuelUnit: "L" }]),
    ).toThrow();
    expect(() =>
      calculateWeightedFillups([{ distance: 100, distanceUnit: "km", fuel: -5, fuelUnit: "L" }]),
    ).toThrow();
  });
});

describe("meter and vehicle classes", () => {
  it("evaluates good, average, and high bands", () => {
    expect(evaluateMeter(5.5).band).toBe("good");
    expect(evaluateMeter(7.0).band).toBe("average");
    expect(evaluateMeter(10.0).band).toBe("average");
    expect(evaluateMeter(11.2).band).toBe("high");
    expect(() => evaluateMeter(0)).toThrow();
  });

  it("compares against vehicle class benchmarks", () => {
    const classes = compareToVehicleClasses(8.0);
    expect(classes).toHaveLength(5);
    expect(classes.find((c) => c.id === "hybrid")?.position).toBe("above");
    expect(classes.find((c) => c.id === "sedan")?.position).toBe("within");
    expect(classes.find((c) => c.id === "pickup")?.position).toBe("below");
    expect(() => compareToVehicleClasses(-1)).toThrow();
  });
});

describe("calculateCo2", () => {
  it("computes petrol and diesel CO2 estimates", () => {
    const petrol = calculateCo2(8.0, "petrol");
    expect(petrol.kgPerLitre).toBe(2.31);
    expect(petrol.kgPer100km).toBeCloseTo(18.48, 4);
    expect(petrol.kgPerKm).toBeCloseTo(0.1848, 5);

    const diesel = calculateCo2(6.0, "diesel");
    expect(diesel.kgPerLitre).toBe(2.68);
    expect(diesel.kgPer100km).toBeCloseTo(16.08, 4);
    expect(() => calculateCo2(0, "petrol")).toThrow();
  });
});

describe("format and parsing", () => {
  it("accepts decimals, comma decimals, and rejects invalid inputs", () => {
    expect(normalizeNumericString(" 41,6 ")).toBe("41.6");
    expect(normalizeNumericString("1,234.56")).toBe("1234.56");
    expect(parsePositiveNumber("41,6", "Fuel")).toEqual({ ok: true, value: 41.6 });
    expect(parsePositiveNumber("", "Fuel").ok).toBe(false);
    expect(parsePositiveNumber("0", "Fuel").ok).toBe(false);
    expect(parsePositiveNumber("-12", "Fuel").ok).toBe(false);
    expect(parsePositiveNumber("abc", "Fuel").ok).toBe(false);
    expect(parsePositiveNumber("999999999999", "Fuel").ok).toBe(false);
    expect(parseOptionalPositiveNumber("", "Price")).toEqual({ ok: true, value: null });
    expect(parseOptionalPositiveNumber("1,85", "Price")).toEqual({ ok: true, value: 1.85 });
    expect(parsePositiveInteger("3", "People")).toEqual({ ok: true, value: 3 });
    expect(parsePositiveInteger("2.5", "People").ok).toBe(false);
  });

  it("never outputs NaN or Infinity in formatters", () => {
    expect(formatNumber(Number.NaN)).toBe("—");
    expect(formatNumber(Number.POSITIVE_INFINITY)).toBe("—");
    expect(formatNumber(29.4018, { decimals: 1 })).toBe("29.4");
    expect(formatCurrency(Number.NaN, "USD")).toBe("—");
    expect(formatCurrency(37.5, "USD", "en-US")).toBe("$37.50");
  });
});
