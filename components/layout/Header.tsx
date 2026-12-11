import Link from "next/link";
import { HomeLink } from "./HomeLink";
import { ThemedLogo } from "@/components/brand/Logo";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { getSettings, telHref } from "@/lib/settings";
import { headerCta, primaryNav, mobileNav } from "@/lib/nav";
import { ThemeToggle } from "@/components/theme/ThemeToggle";
import { MobileMenu } from "./MobileMenu";

export async function Header() {
  const s = await getSettings();
  const tel = telHref(s.phone);
  return (
    <header className="sticky top-0 z-50 tone-auto hairline-b bg-surface/85 text-body backdrop-blur-md supports-[not(backdrop-filter:blur(1px))]:bg-surface">
      <Container className="flex h-[var(--header-h)] items-center justify-between gap-6">
        <HomeLink label={`${s.companyName} home`} className="shrink-0">
          <ThemedLogo variant="full" className="h-9 w-auto" />
        </HomeLink>
        <nav aria-label="Primary" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {primaryNav.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="text-sm font-medium text-paper/85 transition-colors hover:text-accent-text">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="hidden items-center gap-5 lg:flex">
          <a href={tel} className="font-mono text-sm text-paper hover:text-accent-text">{s.phone}</a>
          <ThemeToggle />
          <Button href={headerCta.href} className="min-h-10 px-5 text-sm">{headerCta.label}</Button>
        </div>
        <MobileMenu links={mobileNav} phone={s.phone} tel={tel} email={s.email} />
      </Container>
    </header>
  );
}
