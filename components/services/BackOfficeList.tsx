import { backOfficeItems } from "@/lib/equipment";

export function BackOfficeList() {
  return (
    <ol className="grid gap-x-10 sm:grid-cols-2">
      {backOfficeItems.map((item, i) => (
        <li key={item} className="hairline-b flex items-baseline gap-4 py-4">
          <span className="mile-label !text-xs">{String(i + 1).padStart(2, "0")}</span>
          <span className="text-lg">{item}</span>
        </li>
      ))}
    </ol>
  );
}
