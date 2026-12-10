import type { CurrencyCode } from "./format";
import type { DistanceUnit, EconomyUnit, VolumeUnit } from "./units";

export interface CurrencyConfig {
  examplePrice: string;
  priceUnit: VolumeUnit;
  distanceUnit: DistanceUnit;
  economyUnit: EconomyUnit;
  totalDecimals: number;
  perDistDecimals: number;
}

export const CURRENCY_CONFIG: Record<CurrencyCode, CurrencyConfig> = {
  USD: {
    examplePrice: "3.60",
    priceUnit: "gal_us",
    distanceUnit: "mi",
    economyUnit: "mpg_us",
    totalDecimals: 2,
    perDistDecimals: 4,
  },
  INR: {
    examplePrice: "105",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "km_per_l",
    totalDecimals: 0,
    perDistDecimals: 2,
  },
  PKR: {
    examplePrice: "275",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "km_per_l",
    totalDecimals: 0,
    perDistDecimals: 2,
  },
  GBP: {
    examplePrice: "1.45",
    priceUnit: "L",
    distanceUnit: "mi",
    economyUnit: "mpg_uk",
    totalDecimals: 2,
    perDistDecimals: 4,
  },
  EUR: {
    examplePrice: "1.75",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "l_per_100km",
    totalDecimals: 2,
    perDistDecimals: 3,
  },
  CAD: {
    examplePrice: "1.65",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "l_per_100km",
    totalDecimals: 2,
    perDistDecimals: 3,
  },
  AUD: {
    examplePrice: "1.95",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "l_per_100km",
    totalDecimals: 2,
    perDistDecimals: 3,
  },
  ZAR: {
    examplePrice: "23",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "l_per_100km",
    totalDecimals: 2,
    perDistDecimals: 2,
  },
  PHP: {
    examplePrice: "62",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "km_per_l",
    totalDecimals: 0,
    perDistDecimals: 2,
  },
  MYR: {
    examplePrice: "2.05",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "l_per_100km",
    totalDecimals: 2,
    perDistDecimals: 3,
  },
  AED: {
    examplePrice: "2.85",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "l_per_100km",
    totalDecimals: 2,
    perDistDecimals: 3,
  },
  SAR: {
    examplePrice: "2.33",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "l_per_100km",
    totalDecimals: 2,
    perDistDecimals: 3,
  },
  NZD: {
    examplePrice: "2.65",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "l_per_100km",
    totalDecimals: 2,
    perDistDecimals: 3,
  },
  SGD: {
    examplePrice: "2.85",
    priceUnit: "L",
    distanceUnit: "km",
    economyUnit: "km_per_l",
    totalDecimals: 2,
    perDistDecimals: 3,
  },
};
