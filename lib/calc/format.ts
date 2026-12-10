export type CurrencyCode =
  | "USD"
  | "INR"
  | "PKR"
  | "GBP"
  | "EUR"
  | "CAD"
  | "AUD"
  | "ZAR"
  | "PHP"
  | "MYR"
  | "AED"
  | "SAR"
  | "NZD"
  | "SGD";

export const SUPPORTED_CURRENCIES: readonly CurrencyCode[] = [
  "USD",
  "INR",
  "PKR",
  "GBP",
  "EUR",
  "CAD",
  "AUD",
  "ZAR",
  "PHP",
  "MYR",
  "AED",
  "SAR",
  "NZD",
  "SGD",
] as const;

export type ParseResult =
  | { ok: true; value: number }
  | { ok: false; error: string };

const MAX_SAFE_INPUT = 1_000_000_000;

export function normalizeNumericString(raw: string | number): string {
  if (typeof raw === "number") {
    return Number.isFinite(raw) ? String(raw) : "";
  }
  const trimmed = raw.trim().replace(/\s+/g, "");
  // Strip English thousands separators such as "1,000", "5,000", or "1,234.56"
  if (/^\d{1,3}(,\d{3})+(\.\d+)?$/.test(trimmed)) {
    return trimmed.replace(/,/g, "");
  }
  // Accept comma decimals (e.g. "41,6" or "7,4")
  if (trimmed.includes(",") && !trimmed.includes(".")) {
    return trimmed.replace(",", ".");
  }
  return trimmed.replace(/,/g, "");
}

export function parseNonNegativeNumber(raw: string | number, label = "Value"): ParseResult {
  const normalized = normalizeNumericString(raw);
  if (!normalized) {
    return { ok: false, error: `${label} is required.` };
  }
  const num = Number(normalized);
  if (!Number.isFinite(num)) {
    return { ok: false, error: `Enter a valid number for ${label.toLowerCase()}.` };
  }
  if (num < 0) {
    return { ok: false, error: `${label} cannot be negative.` };
  }
  if (num > MAX_SAFE_INPUT) {
    return { ok: false, error: `${label} is too large.` };
  }
  return { ok: true, value: num };
}

export function parsePositiveNumber(raw: string | number, label = "Value"): ParseResult {
  const normalized = normalizeNumericString(raw);
  if (!normalized) {
    return { ok: false, error: `${label} is required.` };
  }
  const num = Number(normalized);
  if (!Number.isFinite(num)) {
    return { ok: false, error: `Enter a valid number for ${label.toLowerCase()}.` };
  }
  if (num <= 0) {
    return { ok: false, error: `${label} must be greater than zero.` };
  }
  if (num > MAX_SAFE_INPUT) {
    return { ok: false, error: `${label} is too large.` };
  }
  return { ok: true, value: num };
}

export function parseOptionalPositiveNumber(
  raw: string | number | undefined,
  label = "Value",
): { ok: true; value: number | null } | { ok: false; error: string } {
  if (raw === undefined) return { ok: true, value: null };
  const normalized = normalizeNumericString(raw);
  if (!normalized) return { ok: true, value: null };
  const parsed = parsePositiveNumber(normalized, label);
  return parsed.ok ? { ok: true, value: parsed.value } : parsed;
}

export function parsePositiveInteger(raw: string | number, label = "Count"): ParseResult {
  const parsed = parsePositiveNumber(raw, label);
  if (!parsed.ok) return parsed;
  const rounded = Math.floor(parsed.value);
  if (rounded !== parsed.value || rounded < 1) {
    return { ok: false, error: `${label} must be a whole number of at least 1.` };
  }
  return { ok: true, value: rounded };
}

export function formatNumber(
  value: number,
  options?: { decimals?: number; locale?: string },
): string {
  if (!Number.isFinite(value)) return "—";
  const decimals = options?.decimals ?? 2;
  const locale = options?.locale ?? "en-US";
  try {
    return new Intl.NumberFormat(locale, {
      minimumFractionDigits: 0,
      maximumFractionDigits: decimals,
    }).format(value);
  } catch {
    return value.toFixed(decimals);
  }
}

const ZERO_DECIMAL_CURRENCIES = new Set<CurrencyCode>(["PKR", "INR", "PHP"]);

export function formatCurrency(
  value: number,
  currency: CurrencyCode,
  locale = "en-US",
  decimals?: number,
): string {
  if (!Number.isFinite(value)) return "—";
  const resolvedDecimals =
    decimals !== undefined ? decimals : ZERO_DECIMAL_CURRENCIES.has(currency) ? 0 : 2;
  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency,
      minimumFractionDigits: resolvedDecimals,
      maximumFractionDigits: resolvedDecimals,
    }).format(value);
  } catch {
    return `${currency} ${value.toFixed(resolvedDecimals)}`;
  }
}
