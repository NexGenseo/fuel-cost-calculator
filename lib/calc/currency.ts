import type { CurrencyCode } from "./format";
import type { DistanceUnit, EconomyUnit, VolumeUnit } from "./units";

export interface CurrencyConfig {
  examplePrice: string;
  priceUnit: VolumeUnit;
  distanceUnit: DistanceUnit;
  economyUnit: EconomyUnit;
  totalDecimals: number;
  perDistDecimals: number;
  /** ISO date when the example price was verified, or null if unverified placeholder. */
  priceUpdated: string | null;
  priceSource?: string;
}

export const CURRENCY_CONFIG: Record<CurrencyCode, CurrencyConfig> = {
  USD: {
    examplePrice: "3.60",
    priceUnit: "gal_us",
    distanceUnit: "mi",
    economyUnit: "mpg_us",
    totalDecimals: 2,
    perDistDecimals: 4,
    priceUpdated: null,
  },
  INR: {
    examplePrice: "105",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "km_per_l",
    totalDecimals: 0,
    perDistDecimals: 2,
    priceUpdated: null,
  },
  PKR: {
    examplePrice: "315",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "km_per_l",
    totalDecimals: 0,
    perDistDecimals: 2,
    priceUpdated: "2026-12-09",
    priceSource: "OGRA",
  },
  GBP: {
    examplePrice: "1.45",
    priceUnit: "L",
    distanceUnit: "mi",
    economyUnit: "mpg_uk",
    totalDecimals: 2,
    perDistDecimals: 4,
    priceUpdated: null,
  },
  EUR: {
    examplePrice: "1.75",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "l_per_100km",
    totalDecimals: 2,
    perDistDecimals: 3,
    priceUpdated: null,
  },
  CAD: {
    examplePrice: "1.65",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "l_per_100km",
    totalDecimals: 2,
    perDistDecimals: 3,
    priceUpdated: null,
  },
  AUD: {
    examplePrice: "1.95",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "l_per_100km",
    totalDecimals: 2,
    perDistDecimals: 3,
    priceUpdated: null,
  },
  ZAR: {
    examplePrice: "23",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "l_per_100km",
    totalDecimals: 2,
    perDistDecimals: 2,
    priceUpdated: null,
  },
  PHP: {
    examplePrice: "62",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "km_per_l",
    totalDecimals: 0,
    perDistDecimals: 2,
    priceUpdated: null,
  },
  MYR: {
    examplePrice: "2.05",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "l_per_100km",
    totalDecimals: 2,
    perDistDecimals: 3,
    priceUpdated: null,
  },
  AED: {
    examplePrice: "2.85",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "l_per_100km",
    totalDecimals: 2,
    perDistDecimals: 3,
    priceUpdated: null,
  },
  SAR: {
    examplePrice: "2.33",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "l_per_100km",
    totalDecimals: 2,
    perDistDecimals: 3,
    priceUpdated: null,
  },
  NZD: {
    examplePrice: "2.65",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "l_per_100km",
    totalDecimals: 2,
    perDistDecimals: 3,
    priceUpdated: null,
  },
  SGD: {
    examplePrice: "2.85",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "km_per_l",
    totalDecimals: 2,
    perDistDecimals: 3,
    priceUpdated: null,
  },
};
