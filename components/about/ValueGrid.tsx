import { Card } from "@/components/ui";

const values = [
  ["No forced dispatch.", "You approve every rate, lane and schedule."],
  ["Rate negotiation.", "We counter instead of taking posted rates."],
  ["A dedicated dispatcher.", "One person who knows your habits and home-time needs."],
  ["Paperwork handled.", "Packets, COIs, rate cons, invoices and BOLs."],
  ["Factoring and fast-pay support.", "Clean paperwork sent promptly to your factoring company."],
  ["Detention, layover and TONU.", "We pursue what brokers owe you."],
];

export function ValueGrid() {
  return (
    <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {values.map(([t, d]) => (
        <Card as="li" key={t}>
          <h3 className="font-display text-2xl uppercase">{t}</h3>
          <p className="mt-2 text-mute">{d}</p>
        </Card>
      ))}
    </ul>
  );
}
