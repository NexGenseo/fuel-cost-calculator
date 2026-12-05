import { describe, expect, it } from "vitest";
import { detectLocaleDefaults } from "./detect";

describe("detectLocaleDefaults", () => {
  it("maps en-US to miles, US gal, mpg_us, USD", () => {
    expect(detectLocaleDefaults("en-US")).toMatchObject({
      distanceUnit: "mi",
      volumeUnit: "gal_us",
      economyUnit: "mpg_us",
      currency: "USD",
    });
  });

  it("maps en-GB to miles, UK gal, mpg_uk, GBP", () => {
    expect(detectLocaleDefaults("en-GB")).toMatchObject({
      distanceUnit: "mi",
      volumeUnit: "gal_uk",
      economyUnit: "mpg_uk",
      currency: "GBP",
    });
  });

  it("maps en-IN and ur-PK to km, litres, km_per_l, INR/PKR", () => {
    expect(detectLocaleDefaults("en-IN")).toMatchObject({
      distanceUnit: "km",
      volumeUnit: "L",
      economyUnit: "km_per_l",
      currency: "INR",
    });
    expect(detectLocaleDefaults("ur-PK")).toMatchObject({
      distanceUnit: "km",
      volumeUnit: "L",
      economyUnit: "km_per_l",
      currency: "PKR",
    });
  });

  it("maps European locales to km, litres, l_per_100km, EUR", () => {
    expect(detectLocaleDefaults("de-DE")).toMatchObject({
      distanceUnit: "km",
      volumeUnit: "L",
      economyUnit: "l_per_100km",
      currency: "EUR",
    });
  });
});
