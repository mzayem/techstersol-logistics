const rows = [
  ["Finding loads", "You search boards and make calls between stops.", "Your dispatcher searches and sends options that fit."],
  ["Rates", "You take what is posted or negotiate on your own.", "We counter, using lane trends, broker reputation and freight urgency."],
  ["Broker setup packets", "You fill out each one yourself.", "We handle the setup packets and COI requests."],
  ["Detention & TONU", "You chase the broker after the fact.", "We pursue detention, layover and TONU pay for you."],
  ["Load approval", "You decide.", "You decide. Always."],
];

export function ComparisonTable({ company }: { company: string }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full min-w-[640px] border-collapse text-left">
        <caption className="mb-4 text-left font-display text-2xl uppercase">
          Dispatching alone vs. with {company}
        </caption>
        <thead>
          <tr className="hairline-b font-mono text-xs uppercase tracking-wider text-mute">
            <th scope="col" className="py-3 pr-4"><span className="sr-only">Topic</span></th>
            <th scope="col" className="py-3 pr-4">Dispatching alone</th>
            <th scope="col" className="py-3">With {company}</th>
          </tr>
        </thead>
        <tbody>
          {rows.map(([topic, alone, withUs]) => (
            <tr key={topic} className="hairline-b align-top">
              <th scope="row" className="py-4 pr-4 font-semibold">{topic}</th>
              <td className="py-4 pr-4 text-mute">{alone}</td>
              <td className="py-4">{withUs}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
