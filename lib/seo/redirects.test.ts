import { describe, expect, it } from "vitest";
import { getOldConsumptionRedirectUrl } from "./redirects";

describe("getOldConsumptionRedirectUrl", () => {
  it("redirects old consumption calculator hashes to /fuel-consumption-calculator", () => {
    expect(getOldConsumptionRedirectUrl("#consumption")).toBe(
      "/fuel-consumption-calculator#consumption",
    );
    expect(getOldConsumptionRedirectUrl("#trip-cost")).toBe(
      "/fuel-consumption-calculator#trip-cost",
    );
    expect(getOldConsumptionRedirectUrl("#fuel-range")).toBe(
      "/fuel-consumption-calculator#fuel-range",
    );
    expect(getOldConsumptionRedirectUrl("#compare-cars")).toBe(
      "/fuel-consumption-calculator#compare-cars",
    );
  });

  it("redirects legacy shared state hashes containing consumption tab params", () => {
    expect(getOldConsumptionRedirectUrl("#v=1&tab=trip&d=450")).toBe(
      "/fuel-consumption-calculator#v=1&tab=trip&d=450",
    );
  });

  it("returns null for empty, section, or new fuel-cost hashes", () => {
    expect(getOldConsumptionRedirectUrl("")).toBeNull();
    expect(getOldConsumptionRedirectUrl("#guide")).toBeNull();
    expect(getOldConsumptionRedirectUrl("#faq")).toBeNull();
    expect(getOldConsumptionRedirectUrl("#drive-cost")).toBeNull();
    expect(getOldConsumptionRedirectUrl("#gas-budget")).toBeNull();
    expect(getOldConsumptionRedirectUrl("#fill-up")).toBeNull();
  });
});
