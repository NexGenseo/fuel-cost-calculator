import type { CurrencyCode, DistanceUnit, EconomyUnit, TankLevelKey, VolumeUnit } from "@/lib/calc";

export type FuelCostTabId = "drive" | "budget" | "fillup";

export const COST_TAB_HASH_MAP: Record<FuelCostTabId, string> = {
  drive: "#drive-cost",
  budget: "#gas-budget",
  fillup: "#fill-up",
};

export interface CostHashState {
  tab?: FuelCostTabId;
  cur?: CurrencyCode;
  d?: string;
  du?: DistanceUnit;
  e?: string;
  eu?: EconomyUnit;
  p?: string;
  pu?: VolumeUnit;
  rt?: "0" | "1";
  ppl?: string;
  b?: string;
  t?: string;
  tu?: VolumeUnit;
  fl?: TankLevelKey;
}

export function decodeCostHash(hash: string): CostHashState | null {
  if (!hash) return null;
  const clean = hash.startsWith("#") ? hash.slice(1) : hash;
  const lower = clean.toLowerCase();

  if (lower === "drive-cost") return { tab: "drive" };
  if (lower === "gas-budget") return { tab: "budget" };
  if (lower === "fill-up") return { tab: "fillup" };

  if (!clean.includes("=")) return null;

  const params = new URLSearchParams(clean);
  const tab = params.get("tab");
  if (tab !== "drive" && tab !== "budget" && tab !== "fillup") return null;

  return {
    tab,
    cur: (params.get("cur") as CurrencyCode) || undefined,
    d: params.get("d") || undefined,
    du: (params.get("du") as DistanceUnit) || undefined,
    e: params.get("e") || undefined,
    eu: (params.get("eu") as EconomyUnit) || undefined,
    p: params.get("p") || undefined,
    pu: (params.get("pu") as VolumeUnit) || undefined,
    rt: (params.get("rt") as "0" | "1") || undefined,
    ppl: params.get("ppl") || undefined,
    b: params.get("b") || undefined,
    t: params.get("t") || undefined,
    tu: (params.get("tu") as VolumeUnit) || undefined,
    fl: (params.get("fl") as TankLevelKey) || undefined,
  };
}

export function encodeCostHash(state: CostHashState): string {
  const params = new URLSearchParams();
  if (state.tab) params.set("tab", state.tab);
  if (state.cur) params.set("cur", state.cur);
  if (state.d) params.set("d", state.d);
  if (state.du) params.set("du", state.du);
  if (state.e) params.set("e", state.e);
  if (state.eu) params.set("eu", state.eu);
  if (state.p) params.set("p", state.p);
  if (state.pu) params.set("pu", state.pu);
  if (state.rt) params.set("rt", state.rt);
  if (state.ppl) params.set("ppl", state.ppl);
  if (state.b) params.set("b", state.b);
  if (state.t) params.set("t", state.t);
  if (state.tu) params.set("tu", state.tu);
  if (state.fl) params.set("fl", state.fl);
  return `#${params.toString()}`;
}
