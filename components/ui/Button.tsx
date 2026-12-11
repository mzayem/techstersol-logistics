import Link from "next/link";
import { cn } from "./cn";

type Variant = "primary" | "ghost" | "link";

const base =
  "inline-flex items-center justify-center gap-2 font-semibold transition-colors duration-200 ease-[var(--ease-out-expo)] disabled:opacity-50 disabled:pointer-events-none";
const variants: Record<Variant, string> = {
  primary: "min-h-12 bg-amber px-6 text-ink hover:bg-amber-soft",
  ghost:
    "min-h-12 border border-paper/30 px-6 text-paper hover:border-amber hover:text-amber lt:border-ink/30 lt:text-ink lt:hover:border-ink lt:hover:text-amber-ink",
  link: "min-h-11 text-amber underline-offset-4 hover:underline lt:text-amber-ink",
};

type Common = { variant?: Variant; className?: string; children: React.ReactNode };

/** Renders a Link when `href` is given, otherwise a <button>. */
export function Button(
  props:
    | (Common & { href: string } & Omit<React.ComponentProps<typeof Link>, "href" | "className" | "children">)
    | (Common & { href?: undefined } & React.ButtonHTMLAttributes<HTMLButtonElement>),
) {
  const { variant = "primary", className, children, ...rest } = props;
  const cls = cn(base, variants[variant], className);
  if ("href" in rest && rest.href !== undefined) {
    return (
      <Link {...(rest as React.ComponentProps<typeof Link>)} className={cls}>
        {children}
      </Link>
    );
  }
  const { href: _h, ...btn } = rest as React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };
  void _h;
  return (
    <button type="button" {...btn} className={cls}>
      {children}
    </button>
  );
}
