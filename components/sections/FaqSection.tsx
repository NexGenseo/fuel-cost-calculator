import { Accordion, AccordionItem } from "@/components/ui";

const FAQ_ITEMS: ReadonlyArray<AccordionItem> = [
  {
    id: "faq-calc",
    topic: "Formula",
    question: "How do I calculate fuel consumption manually?",
    answer:
      "Divide the fuel you added (in litres) by the distance driven (in kilometres), then multiply by 100 to get L/100km. For MPG, divide miles driven by gallons used.",
  },
  {
    id: "faq-per-km",
    topic: "Cost",
    question: "How do I find my fuel cost per km or per mile?",
    answer:
      "Enter an optional fuel price in the Fuel Consumption or Trip Cost tab. The calculator multiplies your fuel used by the price and divides by the total distance.",
  },
  {
    id: "faq-better",
    topic: "Units",
    question: "Is a lower or higher number better?",
    answer:
      "Lower is better for L/100km because it means less fuel is burned every 100 km. Higher is better for km/L and MPG because you travel farther per litre or gallon.",
  },
  {
    id: "faq-diesel",
    topic: "Diesel",
    question: "Does this calculator work for diesel and hybrid vehicles?",
    answer:
      "Yes. Distance-over-fuel math is identical for petrol, diesel, and hybrid cars. Diesel cars typically achieve lower L/100km figures on highway trips.",
  },
  {
    id: "faq-range",
    topic: "Range",
    question: "How far can I drive on a full tank?",
    answer:
      "Use the Fuel Range tab with your tank capacity and average economy. As a practical safety margin, plan to refuel around 90% of your maximum estimated range.",
  },
  {
    id: "faq-official",
    topic: "Benchmarks",
    question: "Why is my real-world consumption higher than the manufacturer rating?",
    answer:
      "Official WLTP or EPA tests run in controlled lab cycles. Real-world driving includes cold starts, short trips, traffic stops, AC/heating load, wind, and cargo weight.",
  },
];

export function FaqSection() {
  return (
    <section id="faq" className="container-app py-14 sm:py-16">
      <div className="reading-col space-y-6">
        <div className="space-y-2">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl">
            Frequently Asked Questions
          </h2>
          <p className="text-sm text-[var(--muted)]">
            Quick answers on formulas, units, diesel, range, and real-world accuracy.
          </p>
        </div>

        <Accordion items={FAQ_ITEMS} defaultOpenId="faq-calc" />
      </div>
    </section>
  );
}
