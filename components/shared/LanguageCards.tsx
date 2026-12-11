import { languages } from "@/lib/languages";
import { cn } from "@/components/ui";

// TODO: Native speaker to proofread greetings (see TODO_CONTENT.md).
const cardGreeting: Record<string, { text: string; lang: string; dir: "ltr" | "rtl"; alt?: { text: string; lang: string; dir: "ltr" | "rtl" } }> = {
  en: { text: "Hello", lang: "en", dir: "ltr" },
  pa: { text: "ਸਤ ਸ੍ਰੀ ਅਕਾਲ", lang: "pa", dir: "ltr", alt: { text: "ست سری اکال", lang: "pa-Arab", dir: "rtl" } },
  hi: { text: "नमस्ते", lang: "hi", dir: "ltr" },
  ur: { text: "السلام علیکم", lang: "ur", dir: "rtl" },
};

/** Four language cards (2x2 on mobile). No required props. */
export function LanguageCards({ className }: { className?: string }) {
  return (
    <ul className={cn("grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4", className)}>
      {languages.map((l) => {
        const g = cardGreeting[l.code];
        return (
          <li
            key={l.code}
            className="hairline bg-white/[0.03] p-5 transition-colors duration-300 focus-within:border-amber hover:border-amber sm:p-6 lt:bg-white"
          >
            <p lang={g.lang} dir={g.dir} style={{ fontFamily: l.fontVar }} className="text-2xl leading-snug sm:text-3xl">
              {g.text}
            </p>
            {g.alt && (
              <p lang={g.alt.lang} dir={g.alt.dir} style={{ fontFamily: "var(--font-nastaliq)" }} className="mt-2 text-xl leading-loose text-mute lt:text-ink-mute">
                {g.alt.text}
              </p>
            )}
            <p lang={l.code} dir={l.dir} style={{ fontFamily: l.fontVar }} className="mt-4 text-lg text-amber lt:text-amber-ink">
              {l.native}
            </p>
            <p className="mt-1 font-mono text-xs uppercase tracking-wider text-mute lt:text-ink-mute">{l.name}</p>
          </li>
        );
      })}
    </ul>
  );
}
