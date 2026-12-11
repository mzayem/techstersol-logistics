import Link from "next/link";
import { HomeLink } from "./HomeLink";
import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/brand/Logo";
import { Container } from "@/components/ui/Container";
import { MileLabel } from "@/components/ui/MileLabel";
import { equipment } from "@/lib/equipment";
import { footerCompany } from "@/lib/nav";
import { languages } from "@/lib/languages";
import { authorityLine, getSettings, telHref } from "@/lib/settings";

async function getYear() {
  "use cache";
  return new Date().getFullYear();
}

export async function Footer() {
  const year = await getYear();
  const s = await getSettings();
  const authority = authorityLine(s);
  const link = "text-mute transition-colors hover:text-amber";
  const hours = s.hours.replace(/\s*\(placeholder\)/i, "");
  return (
    <footer className="tone-dark grain relative bg-charcoal text-paper">
      <div aria-hidden className="h-1 bg-gradient-to-r from-amber via-amber/40 to-transparent" />
      <Container className="relative z-10">
        {/* Link columns */}
        <div className="grid gap-12 py-16 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1.3fr]">
          <div>
            <HomeLink label={`${s.companyName} home`} className="inline-block">
              <Logo variant="full" tone="color-ondark" className="h-11 w-auto" />
            </HomeLink>
            <p className="mt-5 max-w-sm text-mute">
              {s.companyName} is a truck dispatch service for owner-operators and small fleets with their own authority, running the lower 48.
            </p>
            <ul className="mt-5 flex flex-wrap gap-2">
              {["No forced dispatch", "Direct broker setup", "Paperwork handled"].map((c) => (
                <li key={c} className="border border-white/15 px-2.5 py-1 font-mono text-[0.65rem] uppercase tracking-wider text-mute">
                  {c}
                </li>
              ))}
            </ul>
          </div>

          <nav aria-label="Services">
            <MileLabel className="mb-5">Services</MileLabel>
            <ul className="space-y-3">
              {equipment.map((e) => (
                <li key={e.slug}><Link className={link} href={`/services/${e.slug}`}>{e.name}</Link></li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Company">
            <MileLabel className="mb-5">Company</MileLabel>
            <ul className="space-y-3">
              {footerCompany.map((l) => (
                <li key={l.href}><Link className={link} href={l.href}>{l.label}</Link></li>
              ))}
            </ul>
          </nav>

          <div>
            <MileLabel className="mb-5">Dispatch desk</MileLabel>
            <ul className="space-y-4">
              <li className="flex gap-3">
                <Phone className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden />
                <a className="font-semibold hover:text-amber" href={telHref(s.phone)}>{s.phone}</a>
              </li>
              <li className="flex gap-3">
                <Mail className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden />
                <a className="break-all hover:text-amber" href={`mailto:${s.email}`}>{s.email}</a>
              </li>
              <li className="flex gap-3">
                <Clock className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden />
                <span className="text-mute">{hours}</span>
              </li>
              {s.address.trim() && (
                <li className="flex gap-3">
                  <MapPin className="mt-0.5 size-4 shrink-0 text-amber" aria-hidden />
                  <span className="text-mute">{s.address.trim()}</span>
                </li>
              )}
            </ul>
            <p className="mb-2 mt-6 font-mono text-[0.65rem] uppercase tracking-wider text-mute">We speak</p>
            <ul className="flex flex-wrap gap-2">
              {languages.map((l) => (
                <li key={l.code} className="bg-white/5 px-2.5 py-1 text-sm">{l.name}</li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col gap-3 border-t border-white/10 py-6 text-sm text-mute sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {s.companyName}. A {s.parentName} company.
            {authority && <> {authority}</>}
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy-policy" className={link}>Privacy policy</Link>
            <Link href="/contact" className={link}>Contact</Link>
          </div>
        </div>
      </Container>
    </footer>
  );
}
