import { HelpCircle } from "lucide-react";
import { Accordion, AccordionItem } from "@/components/ui";

export const CONSUMPTION_FAQ_ITEMS: ReadonlyArray<{
  id: string;
  question: string;
  answerText: string;
}> = [
  {
    id: "fc-cons-calc",
    question: "How do I calculate fuel consumption?",
    answerText:
      "Divide the fuel you used by the distance you drove. For L/100km, divide litres by km and multiply by 100. For km/L, divide km by litres. For MPG, divide miles by gallons.",
  },
  {
    id: "fc-cons-per-km",
    question: "How do I calculate fuel consumption per km?",
    answerText:
      "Divide your L/100km figure by 100. A car that uses 7.5 L/100km burns 0.075 litres per km.",
  },
  {
    id: "fc-cons-convert",
    question: "How do I convert L/100km to MPG?",
    answerText:
      "Divide 235.2 by the L/100km figure for US MPG. Divide 282.5 by it for UK MPG. A figure of 7.5 L/100km is 31.4 US MPG or 37.7 UK MPG.",
  },
  {
    id: "fc-cons-better",
    question: "Is a lower or higher L/100km better?",
    answerText:
      "Lower is better, because the car burns less fuel over the same distance. In km/L and MPG, higher is better.",
  },
  {
    id: "fc-cons-good",
    question: "How many litres per 100 km is good?",
    answerText:
      "It depends on the class. Small cars run about 5 to 6.5 L/100km, family sedans 6.5 to 8.5, SUVs 8 to 11, and pickups 10 to 15.",
  },
  {
    id: "fc-cons-higher",
    question: "Why is my real fuel consumption higher than the official figure?",
    answerText:
      "Official figures come from laboratory tests. Traffic, speed, weather, short trips and load add fuel use. The ICCT found that real-world CO2 emissions of European combustion-engine cars ran 19% above official values in 2023.",
  },
  {
    id: "fc-cons-limits",
    question: "What can’t this fuel consumption calculator do?",
    answerText:
      "It does not read data from your car or cover electric vehicles, and one tank can mislead. Average several tanks for a steadier result.",
  },
  {
    id: "fc-cons-official",
    question: "Where can I check official fuel consumption figures?",
    answerText:
      "In the US, use fueleconomy.gov, run by the Department of Energy and the EPA. In Europe, the brochure shows the WLTP figure. In the UK, the Vehicle Certification Agency publishes official figures.",
  },
  {
    id: "fc-cons-privacy",
    question: "Is my data saved?",
    answerText:
      "No. The calculator runs in your browser. Nothing you enter is sent to a server or stored.",
  },
];

export function FaqSection() {
  const items: ReadonlyArray<AccordionItem> = CONSUMPTION_FAQ_ITEMS.map((item) => ({
    id: item.id,
    question: item.question,
    answer: item.answerText,
  }));

  return (
    <section
      id="faq"
      className="guide-root scroll-mt-16 border-t border-[var(--guide-border)] bg-[var(--guide-bg)] py-14 sm:py-16"
    >
      <div className="container-app">
        <div className="max-w-[44rem] space-y-6">
          <div className="space-y-3">
            <div className="h-[3px] w-full bg-[var(--guide-violet)]" aria-hidden="true" />
            <h2 className="guide-heading flex items-center gap-2.5 text-[28px] font-bold leading-[1.2] tracking-[-0.015em] text-[var(--guide-ink)] sm:text-[32px]">
              <HelpCircle
                className="h-7 w-7 shrink-0 text-[var(--guide-violet)]"
                aria-hidden="true"
              />
              <span>Frequently asked questions</span>
            </h2>
          </div>

          <Accordion items={items} defaultOpenId="fc-cons-calc" variant="guide" />
        </div>
      </div>
    </section>
  );
}
