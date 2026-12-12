import { Card, Section, SectionHeading } from "@/components/ui";

const cards = [
  ["No forced dispatch.", "You approve every rate, lane and schedule. If a load does not fit, you pass and we keep looking."],
  ["Rate negotiation.", "We counter instead of accepting posted load-board rates. We weigh lane trends, broker reputation and how urgent the freight is."],
  ["A dedicated dispatcher.", "You work with one person who learns your habits, home-time needs and preferred lanes. You are not starting over on every call."],
  ["Paperwork handled.", "We take care of broker setup packets, certificate of insurance requests, rate confirmations, invoicing and BOL processing. You drive. We file."],
  ["Factoring and fast-pay support.", "We send clean rate confirmations and signed BOLs to your factoring company promptly. Clean paperwork helps payment move."],
  ["Detention, layover and TONU.", "When a broker owes you for waiting time, a layover or a truck order not used, we pursue it. You are paid directly by the broker or factoring company, and we never handle your freight money."],
];
const rows = [
  ["Finding loads", "You search boards and make calls between stops.", "Your dispatcher searches and sends options that fit."],
  ["Rates", "You take what is posted or negotiate on your own.", "We counter, using lane trends, broker reputation and freight urgency."],
  ["Broker setup packets", "You fill out each one yourself.", "We handle the setup packets and COI requests."],
  ["Detention & TONU", "You chase the broker after the fact.", "We pursue detention, layover and TONU pay for you."],
  ["Load approval", "You decide.", "You decide. Always."],
];

export function WhyUs() {
  return (
    <Section tone="auto" id="why-us" label="07 · Why us" labelledBy="why-title">
      <SectionHeading id="why-title" title="Why carriers dispatch with Techstersol Logistics" intro="Dispatch should make your week easier and your decisions clearer. Here is what that looks like." />
      <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map(([t, d]) => (
          <li key={t}><Card className="h-full"><h3 className="font-display text-2xl uppercase">{t}</h3><p className="mt-3 text-mute">{d}</p></Card></li>
        ))}
      </ul>
      <h3 className="mt-16 font-display text-3xl uppercase">Dispatching alone vs. with Techstersol Logistics</h3>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full border-collapse text-left">
          <thead className="max-sm:sr-only">
            <tr className="hairline-b">
              <td className="p-4"><span className="sr-only">Topic</span></td>
              <th scope="col" className="p-4 font-mono text-xs uppercase tracking-wider text-mute">Dispatching alone</th>
              <th scope="col" className="p-4 font-mono text-xs uppercase tracking-wider text-accent-text">With Techstersol Logistics</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([a, b, c]) => (
              <tr key={a} className="hairline-b align-top max-sm:block max-sm:py-4">
                <th scope="row" className="p-4 font-semibold max-sm:block max-sm:p-0">{a}</th>
                <td className="p-4 text-mute max-sm:block max-sm:px-0 max-sm:pb-0 max-sm:pt-2"><span className="block font-mono text-xs uppercase tracking-wider  sm:hidden">Alone</span>{b}</td>
                <td className="p-4 max-sm:block max-sm:px-0 max-sm:pb-0 max-sm:pt-2"><span className="block font-mono text-xs uppercase tracking-wider text-accent-text sm:hidden">With us</span>{c}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </Section>
  );
}
