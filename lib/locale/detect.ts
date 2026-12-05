import type { CurrencyCode } from "@/lib/calc/format";
import type { DistanceUnit, EconomyUnit, VolumeUnit } from "@/lib/calc/units";

export interface LocaleDefaults {
  locale: string;
  distanceUnit: DistanceUnit;
  volumeUnit: VolumeUnit;
  economyUnit: EconomyUnit;
  currency: CurrencyCode;
}

export const SSR_DEFAULT_LOCALE: LocaleDefaults = {
  locale: "en-US",
  distanceUnit: "mi",
  volumeUnit: "gal_us",
  economyUnit: "mpg_us",
  currency: "USD",
};

const REGION_MAP: Record<string, Omit<LocaleDefaults, "locale">> = {
  US: { distanceUnit: "mi", volumeUnit: "gal_us", economyUnit: "mpg_us", currency: "USD" },
  GB: { distanceUnit: "mi", volumeUnit: "gal_uk", economyUnit: "mpg_uk", currency: "GBP" },
  UK: { distanceUnit: "mi", volumeUnit: "gal_uk", economyUnit: "mpg_uk", currency: "GBP" },
  IN: { distanceUnit: "km", volumeUnit: "L", economyUnit: "km_per_l", currency: "INR" },
  PK: { distanceUnit: "km", volumeUnit: "L", economyUnit: "km_per_l", currency: "PKR" },
  CA: { distanceUnit: "km", volumeUnit: "L", economyUnit: "l_per_100km", currency: "CAD" },
  AU: { distanceUnit: "km", volumeUnit: "L", economyUnit: "l_per_100km", currency: "AUD" },
  NZ: { distanceUnit: "km", volumeUnit: "L", economyUnit: "l_per_100km", currency: "NZD" },
  ZA: { distanceUnit: "km", volumeUnit: "L", economyUnit: "l_per_100km", currency: "ZAR" },
  PH: { distanceUnit: "km", volumeUnit: "L", economyUnit: "km_per_l", currency: "PHP" },
  MY: { distanceUnit: "km", volumeUnit: "L", economyUnit: "l_per_100km", currency: "MYR" },
  SG: { distanceUnit: "km", volumeUnit: "L", economyUnit: "km_per_l", currency: "SGD" },
  AE: { distanceUnit: "km", volumeUnit: "L", economyUnit: "l_per_100km", currency: "AED" },
  SA: { distanceUnit: "km", volumeUnit: "L", economyUnit: "l_per_100km", currency: "SAR" },
};

const EURO_LANGS = new Set([
  "de",
  "fr",
  "es",
  "it",
  "nl",
  "pt",
  "fi",
  "el",
  "sk",
  "sl",
  "et",
  "lv",
  "lt",
  "ga",
  "mt",
]);

export function detectLocaleDefaults(languageTag?: string): LocaleDefaults {
  const tag =
    languageTag ??
    (typeof navigator !== "undefined" && navigator.language ? navigator.language : "en-US");

  const parts = tag.replace("_", "-").split("-");
  const lang = (parts[0] ?? "en").toLowerCase();
  const region = (parts[1] ?? "").toUpperCase();

  if (region && REGION_MAP[region]) {
    return { locale: tag, ...REGION_MAP[region] };
  }

  if (lang === "ur") {
    return { locale: tag, ...REGION_MAP.PK };
  }
  if (lang === "hi") {
    return { locale: tag, ...REGION_MAP.IN };
  }
  if (EURO_LANGS.has(lang)) {
    return {
      locale: tag,
      distanceUnit: "km",
      volumeUnit: "L",
      economyUnit: "l_per_100km",
      currency: "EUR",
    };
  }
  if (lang === "ar") {
    return { locale: tag, ...REGION_MAP.AE };
  }

  return { ...SSR_DEFAULT_LOCALE, locale: tag };
}
