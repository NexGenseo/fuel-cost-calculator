import { HelpCircle } from "lucide-react";
import { Accordion, AccordionItem } from "@/components/ui";

export const FUEL_COST_FAQ_ITEMS: ReadonlyArray<{
  id: string;
  topic: string;
  question: string;
  answerText: string;
}> = [
  {
    id: "fc-faq-trip",
    topic: "Formula",
    question: "How to calculate gas for a trip?",
    answerText:
      "Divide the distance by your fuel economy to get the gallons. Multiply the gallons by the price per gallon. A 300-mile trip at 32 MPG and $3.60 a gallon costs $33.75. Double it for a round trip. Or enter your numbers in the fuel cost calculator above.",
  },
  {
    id: "fc-faq-cost",
    topic: "Trip Cost",
    question: "How much gas will it cost to drive?",
    answerText:
      "It depends on three things: distance, fuel economy and fuel price. At 32 MPG and $3.60 a gallon, 1,000 miles uses 31.3 gallons and costs $112.50. At 25 MPG, the same trip uses 40 gallons and costs $144.00.",
  },
  {
    id: "fc-faq-per-mile",
    topic: "Cost",
    question: "How to calculate cost per mile for fuel?",
    answerText:
      "Divide the price per gallon by your MPG. At $3.60 and 32 MPG, fuel costs $0.1125 per mile. In metric units, multiply the price per litre by L/100km, then divide by 100.",
  },
  {
    id: "fc-faq-need",
    topic: "Fuel",
    question: "How much gas do I need?",
    answerText:
      "Divide your distance by your MPG. For 500 miles at 32 MPG, you need 15.6 gallons. At 25 MPG, you need 20 gallons.",
  },
  {
    id: "fc-faq-20",
    topic: "Budget",
    question: "How many miles does 20 dollars of gas get you?",
    answerText:
      "Divide 20 dollars by the price per gallon, then multiply by your MPG. At $3.60 a gallon and 32 MPG, 20 dollars takes you about 178 miles.",
  },
  {
    id: "fc-faq-18gal",
    topic: "Volume",
    question: "How much is 18 gallons of gas?",
    answerText:
      "Multiply the gallons by the price per gallon. At $3.60 a gallon, 18 gallons costs $64.80. That is about 68 litres.",
  },
  {
    id: "fc-faq-full-tank",
    topic: "Fill-Up",
    question: "How much is gas for a full tank?",
    answerText:
      "Multiply your tank size by the price per gallon. At $3.60 a gallon, filling an empty 12-gallon tank costs $43.20. A 15-gallon tank costs $54.00 and a 20-gallon tank costs $72.00. You pay less if the tank is not empty. Your owner’s manual lists the tank size.",
  },
  {
    id: "fc-faq-60mi",
    topic: "Distance",
    question: "How much gas is 60 miles?",
    answerText:
      "At 32 MPG, 60 miles uses about 1.9 gallons and costs $6.75 at $3.60 a gallon. At 20 MPG, it uses 3 gallons and costs $10.80.",
  },
  {
    id: "fc-faq-2hr",
    topic: "Drive Time",
    question: "How much gas money for 2 hour drive?",
    answerText:
      "Two hours at 60 mph is 120 miles. At 32 MPG and $3.60 a gallon, that uses 3.8 gallons and costs $13.50. Slower traffic or higher speeds change the result.",
  },
  {
    id: "fc-faq-mpg",
    topic: "MPG",
    question: "How do you calculate gas mileage?",
    answerText:
      "Divide the miles you drove by the gallons you used. Fill the tank, reset the trip meter, drive, then refill. If you drove 300 miles and added 10 gallons, your mileage is 30 MPG. In metric units, divide litres by km and multiply by 100 to get L/100km.",
  },
  {
    id: "fc-faq-limits",
    topic: "Limits",
    question: "What can’t this fuel cost calculator do?",
    answerText:
      "It does not use live fuel prices, and it does not include tolls, parking or maintenance. It does not calculate electric vehicle costs. It estimates fuel cost from the numbers you enter, so real results vary with speed, load, weather and traffic.",
  },
  {
    id: "fc-faq-prices",
    topic: "Prices",
    question: "Where can I check official fuel prices?",
    answerText:
      "In the US, the Energy Information Administration publishes a weekly retail price survey, and AAA publishes daily averages. In other countries, check your national energy ministry or fuel price authority.",
  },
  {
    id: "fc-faq-privacy",
    topic: "Privacy",
    question: "Is my data saved?",
    answerText:
      "No. The calculator runs in your browser. Nothing you enter is sent to a server or stored.",
  },
];

export function FuelCostFaqSection() {
  const items: ReadonlyArray<AccordionItem> = FUEL_COST_FAQ_ITEMS.map((item) => ({
    id: item.id,
    topic: item.topic,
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

          <Accordion items={items} defaultOpenId="fc-faq-trip" variant="guide" />
        </div>
      </div>
    </section>
  );
}
