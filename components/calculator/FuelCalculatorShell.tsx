"use client";

import * as React from "react";
import type { CurrencyCode } from "@/lib/calc";
import { SSR_DEFAULT_LOCALE, detectLocaleDefaults } from "@/lib/locale";
import { Card, Select, Tabs } from "@/components/ui";
import { ConsumptionTab } from "./ConsumptionTab";
import { TripCostTab } from "./TripCostTab";
import { RangeTab } from "./RangeTab";
import { CompareCarsTab } from "./CompareCarsTab";
import {
  CURRENCY_OPTIONS,
  CalculatorTabId,
  TAB_HASH_MAP,
  tabFromHash,
} from "./types";

const TAB_ITEMS: ReadonlyArray<{ id: CalculatorTabId; label: string }> = [
  { id: "consumption", label: "Fuel consumption" },
  { id: "trip", label: "Trip cost" },
  { id: "range", label: "Fuel range" },
  { id: "compare", label: "Compare cars" },
];

export function FuelCalculatorShell() {
  const [activeTab, setActiveTab] = React.useState<CalculatorTabId>("consumption");
  const [localeDefaults, setLocaleDefaults] = React.useState(SSR_DEFAULT_LOCALE);
  const [currency, setCurrency] = React.useState<CurrencyCode>(SSR_DEFAULT_LOCALE.currency);
  const [userChangedCurrency, setUserChangedCurrency] = React.useState(false);

  React.useEffect(() => {
    const detected = detectLocaleDefaults();
    setLocaleDefaults(detected);
    if (!userChangedCurrency) {
      setCurrency(detected.currency);
    }
  }, [userChangedCurrency]);

  React.useEffect(() => {
    const syncFromHash = () => {
      const fromHash = tabFromHash(window.location.hash);
      if (fromHash) {
        setActiveTab(fromHash);
      }
    };
    syncFromHash();
    window.addEventListener("hashchange", syncFromHash);
    return () => window.removeEventListener("hashchange", syncFromHash);
  }, []);

  const handleTabChange = (nextTab: CalculatorTabId) => {
    setActiveTab(nextTab);
    if (typeof window !== "undefined") {
      window.history.replaceState(null, "", TAB_HASH_MAP[nextTab]);
    }
  };

  return (
    <section id="calculator" aria-label="Fuel calculator" className="container-app pb-12">
      <Card className="space-y-5 p-4 sm:p-6">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
          <Tabs
            ariaLabel="Calculator modes"
            items={TAB_ITEMS}
            activeId={activeTab}
            onChange={handleTabChange}
            className="flex-1"
          />

          <div className="flex items-center gap-2 self-end sm:self-auto">
            <Select
              id="calc-currency"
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
          {activeTab === "consumption" ? (
            <ConsumptionTab
              currency={currency}
              locale={localeDefaults.locale}
              defaultDistanceUnit={localeDefaults.distanceUnit}
              defaultVolumeUnit={localeDefaults.volumeUnit}
              defaultEconomyUnit={localeDefaults.economyUnit}
            />
          ) : null}
          {activeTab === "trip" ? (
            <TripCostTab
              currency={currency}
              locale={localeDefaults.locale}
              defaultDistanceUnit={localeDefaults.distanceUnit}
              defaultVolumeUnit={localeDefaults.volumeUnit}
              defaultEconomyUnit={localeDefaults.economyUnit}
            />
          ) : null}
          {activeTab === "range" ? (
            <RangeTab currency={currency} locale={localeDefaults.locale} />
          ) : null}
          {activeTab === "compare" ? (
            <CompareCarsTab currency={currency} locale={localeDefaults.locale} />
          ) : null}
        </div>

        <div className="border-t border-[var(--line)] pt-3 text-xs text-[var(--muted)]">
          Runs in your browser. Nothing is sent or stored.
        </div>
      </Card>
    </section>
  );
}
