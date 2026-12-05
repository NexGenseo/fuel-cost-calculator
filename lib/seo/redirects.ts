const OLD_CONSUMPTION_HASHES = new Set([
  "#consumption",
  "#trip-cost",
  "#fuel-range",
  "#compare-cars",
]);

export function getOldConsumptionRedirectUrl(hash: string): string | null {
  if (!hash) return null;
  const normalized = hash.startsWith("#") ? hash : `#${hash}`;
  const lower = normalized.toLowerCase();

  if (OLD_CONSUMPTION_HASHES.has(lower)) {
    return `/fuel-consumption-calculator${normalized}`;
  }

  // Also redirect legacy shared hash payloads (e.g. #v=1&tab=consumption...)
  if (
    lower.includes("tab=consumption") ||
    lower.includes("tab=trip") ||
    lower.includes("tab=range") ||
    lower.includes("tab=compare")
  ) {
    return `/fuel-consumption-calculator${normalized}`;
  }

  return null;
}
