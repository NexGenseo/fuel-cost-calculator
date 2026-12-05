import { Accordion, AccordionItem } from "@/components/ui";

export const FUEL_COST_FAQ_ITEMS: ReadonlyArray<{
  id: string;
  topic: string;
  question: string;
  answerText: string;
}> = [
  {
    id: "fc-faq-calc",
    topic: "Formula",
    question: "How do I calculate the fuel cost for a trip?",
    answerText:
      "Divide your trip distance by your vehicle fuel economy to find how much fuel you will burn, then multiply by the fuel price per gallon or litre.",
  },
  {
    id: "fc-faq-100mi",
    topic: "Average",
    question: "What is the average fuel cost to drive 100 miles?",
    answerText:
      "Using a typical 30 MPG sedan and an example price of $3.95 per US gallon, a 100-mile drive costs about $13.17. Your real cost depends on your local pump price and vehicle.",
  },
  {
    id: "fc-faq-diesel",
    topic: "Diesel",
    question: "Does this calculator work for diesel cars and trucks?",
    answerText:
      "Yes. Distance, fuel economy, and pump price math is identical for petrol, diesel, and hybrid vehicles. Simply enter your diesel price and economy.",
  },
  {
    id: "fc-faq-moto",
    topic: "Motorcycles",
    question: "Can I use it for motorcycles or scooters?",
    answerText:
      "Yes. Enter your motorcycle fuel economy (such as 50 to 70 MPG or 3 to 4 L/100km) and tank size to estimate trip or fill-up costs.",
  },
  {
    id: "fc-faq-stops",
    topic: "Trips",
    question: "How do I calculate a road trip with multiple stops?",
    answerText:
      "Add up the total driving distance across all legs of your route and enter the combined distance in the Drive Cost tab.",
  },
  {
    id: "fc-faq-accuracy",
    topic: "Accuracy",
    question: "How accurate is the fuel cost estimate?",
    answerText:
      "The math is exact for the numbers you enter. Real-world costs can vary if traffic, hills, wind, or speed change your actual fuel economy.",
  },
  {
    id: "fc-faq-hwy",
    topic: "MPG",
    question: "Should I use city or highway MPG?",
    answerText:
      "Use highway MPG for long interstate trips, city MPG for stop-and-go errands, or combined MPG for mixed driving.",
  },
  {
    id: "fc-faq-ac",
    topic: "Efficiency",
    question: "Does air conditioning increase fuel cost?",
    answerText:
      "Yes. According to US Department of Energy guidance, running AC in hot weather increases fuel consumption slightly, especially in slow city traffic.",
  },
  {
    id: "fc-faq-metric",
    topic: "Units",
    question: "Can I calculate in km, litres, and L/100km?",
    answerText:
      "Yes. Every tab has built-in unit switches for km and miles, litres and US/UK gallons, and L/100km, km/L, MPG (US), and MPG (UK).",
  },
  {
    id: "fc-faq-tolls",
    topic: "Budgeting",
    question: "Are tolls and parking included in the result?",
    answerText:
      "No. The calculator estimates fuel cost only. Add tolls, parking fees, and snacks separately when planning your full trip budget.",
  },
  {
    id: "fc-faq-20",
    topic: "Budget",
    question: "How far will $20 of gas take me?",
    answerText:
      "At an example price of $3.95/gal and 30 MPG, $20 buys about 5.06 gallons and covers roughly 151.9 miles. Use the Gas Budget tab for your own numbers.",
  },
  {
    id: "fc-faq-fillup",
    topic: "Fill-Up",
    question: "How much does a full tank fill-up cost?",
    answerText:
      "Multiply the gallons or litres needed to reach full by the pump price. For example, filling half of a 12-gallon tank (6 gallons) at an example price of $3.95/gal costs $23.70.",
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
    <section id="faq" className="container-app py-14 sm:py-16">
      <div className="reading-col space-y-6">
        <div className="space-y-2">
          <h2 className="font-heading text-2xl font-extrabold tracking-tight text-[var(--ink)] sm:text-3xl">
            Fuel Cost Frequently Asked Questions
          </h2>
          <p className="text-sm text-[var(--muted)]">
            Answers on trip cost math, gas budgets, fill-ups, units, and real-world accuracy.
          </p>
        </div>

        <Accordion items={items} defaultOpenId="fc-faq-calc" />
      </div>
    </section>
  );
}
