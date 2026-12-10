"use client";

import * as React from "react";
import type { CurrencyCode } from "@/lib/calc";
import { SSR_DEFAULT_LOCALE, detectLocaleDefaults } from "@/lib/locale";
import { Card, Select, Tabs, Toast } from "@/components/ui";
import { DriveCostTab } from "./DriveCostTab";
import { GasBudgetTab } from "./GasBudgetTab";
import { FillUpCostTab } from "./FillUpCostTab";
import {
  COST_TAB_HASH_MAP,
  CostHashState,
  FuelCostTabId,
  decodeCostHash,
} from "./costTypes";
import { CURRENCY_OPTIONS } from "./types";

const TAB_ITEMS: ReadonlyArray<{ id: FuelCostTabId; label: string }> = [
  { id: "drive", label: "Drive cost" },
  { id: "budget", label: "Gas budget" },
  { id: "fillup", label: "Fill-up cost" },
];

export function FuelCostCalculatorShell() {
  const [activeTab, setActiveTab] = React.useState<FuelCostTabId>("drive");
  const [localeDefaults, setLocaleDefaults] = React.useState(SSR_DEFAULT_LOCALE);
  const [currency, setCurrency] = React.useState<CurrencyCode>(SSR_DEFAULT_LOCALE.currency);
  const [userChangedCurrency, setUserChangedCurrency] = React.useState(false);
  const [initialHash, setInitialHash] = React.useState<CostHashState | null>(null);
  const [toastMsg, setToastMsg] = React.useState<string | null>(null);

  React.useEffect(() => {
    const detected = detectLocaleDefaults();
    setLocaleDefaults(detected);
    if (!userChangedCurrency) {
      setCurrency(detected.currency);
    }
  }, [userChangedCurrency]);

  React.useEffect(() => {
    const syncFromHash = () => {
      const parsed = decodeCostHash(window.location.hash);
      if (parsed) {
        if (parsed.tab) setActiveTab(parsed.tab);
        if (parsed.cur) {
          setCurrency(parsed.cur);
          setUserChangedCurrency(true);
        }
        setInitialHash(parsed);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const handleTabChange = (nextTab: FuelCostTabId) => {
    setActiveTab(nextTab);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", COST_TAB_HASH_MAP[nextTab]);
    }
  };

  return (
    <section id="calculator" aria-label="Fuel cost calculator" className="container-app pb-12">
      <Card className="space-y-5 p-4 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <Tabs
            ariaLabel="Fuel cost modes"
            items={TAB_ITEMS}
            activeId={activeTab}
            onChange={handleTabChange}
            className="flex-1"
          />

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <Select
              id="cost-calc-currency"
              label="Currency"
              hideLabel
              value={currency}
              onChange={(e) => {
                setCurrency(e.target.value as CurrencyCode);
                setUserChangedCurrency(true);
              }}
              options={CURRENCY_OPTIONS}
              className="min-w-[120px]"
            />
          </div>
        </div>

        <div
          key={activeTab}
          id={`panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`tab-${activeTab}`}
          className="animate-fade-up pt-1"
        >
          {activeTab === "drive" ? (
            <DriveCostTab
              currency={currency}
              locale={localeDefaults.locale}
              defaultDistanceUnit={localeDefaults.distanceUnit}
              defaultVolumeUnit={localeDefaults.volumeUnit}
              defaultEconomyUnit={localeDefaults.economyUnit}
              initialHash={initialHash?.tab === "drive" ? initialHash : null}
              onToast={setToastMsg}
            />
          ) : null}
          {activeTab === "budget" ? (
            <GasBudgetTab
              currency={currency}
              locale={localeDefaults.locale}
              defaultDistanceUnit={localeDefaults.distanceUnit}
              defaultVolumeUnit={localeDefaults.volumeUnit}
              defaultEconomyUnit={localeDefaults.economyUnit}
              initialHash={initialHash?.tab === "budget" ? initialHash : null}
              onToast={setToastMsg}
            />
          ) : null}
          {activeTab === "fillup" ? (
            <FillUpCostTab
              currency={currency}
              locale={localeDefaults.locale}
              defaultDistanceUnit={localeDefaults.distanceUnit}
              defaultVolumeUnit={localeDefaults.volumeUnit}
              defaultEconomyUnit={localeDefaults.economyUnit}
              initialHash={initialHash?.tab === "fillup" ? initialHash : null}
              onToast={setToastMsg}
            />
          ) : null}
        </div>

        <div className="border-t border-[var(--line)] pt-3 text-xs text-[var(--muted)]">
          Runs in your browser. Nothing is sent or stored. Prices shown are example prices only.
        </div>
      </Card>

      <Toast message={toastMsg} onDismiss={() => setToastMsg(null)} />
    </section>
  );
}
