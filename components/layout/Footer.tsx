import Link from "next/link";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { MileLabel } from "@/components/ui/MileLabel";
import { equipment } from "@/lib/equipment";
import { footerCompany } from "@/lib/nav";
import { languagesLine } from "@/lib/languages";
import { authorityLine, contactLines, getSettings } from "@/lib/settings";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getYear();
  const s = await getSettings();
  const rows = contactLines(s).filter((r) => r.label !== "MC" && r.label !== "USDOT");
  const authority = authorityLine(s);
  const link = "text-mute transition-colors hover:text-amber";
  return (
    <footer className="tone-dark grain relative bg-charcoal text-paper pt-16 hairline-t">
      <Container className="relative z-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1.2fr]">
          <div>
            <Link href="/" aria-label={`${s.companyName} home`}>
              <Logo variant="full" tone="color-ondark" className="h-10 w-auto" />
            </Link>
            <p className="mt-5 max-w-xs text-mute">
              {s.companyName} is a truck dispatch service for owner-operators and small fleets with their own authority, running the lower 48.
            </p>
            <p className="mt-4 font-mono text-xs uppercase tracking-wider text-mute">A {s.parentName} company</p>
          </div>
          <nav aria-label="Services">
            <MileLabel className="mb-4">Services</MileLabel>
            <ul className="space-y-2">
              {equipment.map((e) => (
                <li key={e.slug}><Link className={link} href={`/services/${e.slug}`}>{e.name}</Link></li>
              ))}
            </ul>
          </nav>
          <nav aria-label="Company">
            <MileLabel className="mb-4">Company</MileLabel>
            <ul className="space-y-2">
              {footerCompany.map((l) => (
                <li key={l.href}><Link className={link} href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>
          <div>
            <MileLabel className="mb-4">Contact</MileLabel>
            <ul className="space-y-2">
              {rows.map((r) => (
                <li key={r.label} className="text-mute">
                  {r.href ? <a className="text-paper hover:text-amber" href={r.href}>{r.value}</a> : <span>{r.value}</span>}
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-mute">We speak {languagesLine}.</p>
          </div>
        </div>
        <div className="mt-14 flex flex-col gap-3 hairline-t py-6 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {s.companyName}. All rights reserved.
            {authority && <> {authority}</>}
          </p>
          <Link href="/privacy-policy" className={link}>Privacy policy</Link>
        </div>
      </Container>
    </footer>
  );
}
