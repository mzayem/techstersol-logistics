import { Logo, type LogoProps } from "./Logo";

interface Asset {
  name: string;
  file: string; // base name in /brand
  png?: string; // png file name
  bg: "dark" | "light" | "checker";
  render: React.ReactNode;
  note?: string;
}

const checker =
  "bg-[#cfd2d6] [background-image:linear-gradient(45deg,#e9ebee_25%,transparent_25%,transparent_75%,#e9ebee_75%),linear-gradient(45deg,#e9ebee_25%,transparent_25%,transparent_75%,#e9ebee_75%)] [background-position:0_0,10px_10px] [background-size:20px_20px]";
const backdrops = {
  dark: "bg-[#0B0F14]",
  light: "bg-[#F4F2EE]",
  checker,
};

const L = (p: LogoProps & { c?: string }) => <Logo {...p} className={p.c ?? "h-14 w-auto max-w-full"} />;

const assets: Asset[] = [
  { name: "Full logo, colour", file: "logo-color.svg", png: "logo-color.png", bg: "light", render: <L variant="full" tone="color" />, note: "For light backgrounds" },
  { name: "Full logo, colour on dark", file: "logo-color-ondark.svg", png: "logo-color-ondark.png", bg: "dark", render: <img src="/brand/logo-color-ondark.svg" alt="Techstersol Logistics logo, colour for dark backgrounds" className="h-14 w-auto max-w-full" />, note: "For dark backgrounds" },
  { name: "Full logo, white", file: "logo-white.svg", png: "logo-white.png", bg: "dark", render: <L variant="full" tone="white" /> },
  { name: "Full logo, dark", file: "logo-dark.svg", png: "logo-dark.png", bg: "light", render: <L variant="full" tone="dark" /> },
  { name: "Mark, colour", file: "mark-color.svg", png: "mark-color.png", bg: "light", render: <L variant="mark" tone="color" c="h-16 w-auto" /> },
  { name: "Mark, colour on dark", file: "mark-color-ondark.svg", png: "mark-color-ondark.png", bg: "dark", render: <img src="/brand/mark-color-ondark.svg" alt="Techstersol Logistics mark, colour for dark backgrounds" className="h-16 w-auto" /> },
  { name: "Mark, white", file: "mark-white.svg", png: "mark-white.png", bg: "checker", render: <L variant="mark" tone="white" c="h-16 w-auto" />, note: "Transparent (shown on grid)" },
  { name: "Mark, dark", file: "mark-dark.svg", png: "mark-dark.png", bg: "light", render: <L variant="mark" tone="dark" c="h-16 w-auto" /> },
];

const squares = [
  { name: "Square logo, colour", file: "logo-square-color.svg", png: "logo-square-color-1024.png", alt: "Techstersol Logistics square logo on charcoal" },
  { name: "Square logo, white on navy", file: "logo-square-white.svg", png: "logo-square-white-1024.png", alt: "Techstersol Logistics white square logo on navy" },
  { name: "App / favicon icon", file: "icon-square.svg", png: "icon-square-1024.png", alt: "Techstersol Logistics app icon" },
];

const swatches = [
  { name: "Charcoal", hex: "#0B0F14" },
  { name: "Navy", hex: "#0F1B2D" },
  { name: "Off-white", hex: "#E8EAED" },
  { name: "Light", hex: "#F4F2EE" },
  { name: "Highway amber", hex: "#F5A524" },
  { name: "Amber light", hex: "#FFC24D" },
  { name: "Amber deep", hex: "#E8860C" },
  { name: "Status green", hex: "#1F8A4C" },
];

const link =
  "rounded border border-white/15 px-3 py-1.5 text-xs font-semibold uppercase tracking-wider text-[#E8EAED] transition-colors hover:border-[#F5A524] hover:text-[#F5A524] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F5A524]";

function Downloads({ name, svg, png }: { name: string; svg: string; png?: string }) {
  return (
    <div className="flex gap-2">
      <a className={link} href={`/brand/${svg}`} download aria-label={`Download ${name} as SVG`}>SVG</a>
      {png && <a className={link} href={`/brand/${png}`} download aria-label={`Download ${name} as PNG`}>PNG</a>}
    </div>
  );
}

export function BrandKit() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-16 text-[#E8EAED] sm:px-6">
      <header className="mb-12">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-[#F5A524]">Brand kit</p>
        <h1 className="mt-2 text-5xl font-bold uppercase tracking-wide [font-family:var(--font-display)]">Techstersol Logistics logo</h1>
        <p className="mt-3 max-w-2xl text-[#E8EAED]/70">
          A bold truck silhouette with an angled windshield and an angled cut on the trailer, trailed by three speed lines that end in round nodes, a nod to the Techstersol circuit family.
        </p>
      </header>

      <section aria-labelledby="logos">
        <h2 id="logos" className="mb-4 text-2xl font-semibold uppercase tracking-wide [font-family:var(--font-display)]">Logos and marks</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {assets.map((a) => (
            <li key={a.file} className="overflow-hidden rounded-lg border border-white/10 bg-[#0F1B2D]">
              <div className={`flex h-44 items-center justify-center p-6 ${backdrops[a.bg]}`}>{a.render}</div>
              <div className="flex items-center justify-between gap-3 p-4">
                <div>
                  <p className="text-sm font-semibold">{a.name}</p>
                  {a.note && <p className="text-xs text-[#E8EAED]/60">{a.note}</p>}
                </div>
                <Downloads name={a.name} svg={a.file} png={a.png} />
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="squares" className="mt-14">
        <h2 id="squares" className="mb-4 text-2xl font-semibold uppercase tracking-wide [font-family:var(--font-display)]">Square and icon</h2>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {squares.map((s) => (
            <li key={s.file} className="overflow-hidden rounded-lg border border-white/10 bg-[#0F1B2D]">
              <div className="flex items-center justify-center bg-[#0B0F14] p-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={`/brand/${s.file}`} alt={s.alt} width={180} height={180} className="h-44 w-44" />
              </div>
              <div className="flex items-center justify-between gap-3 p-4">
                <p className="text-sm font-semibold">{s.name}</p>
                <Downloads name={s.name} svg={s.file} png={s.png} />
              </div>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-sm text-[#E8EAED]/60">
          Also available: favicon PNGs{" "}
          {[16, 32, 48, 180, 512].map((n) => (
            <a key={n} className="mr-2 underline hover:text-[#F5A524]" href={`/brand/favicon-${n}.png`} download>{n}px</a>
          ))}
          <a className="underline hover:text-[#F5A524]" href="/brand/favicon.ico" download>favicon.ico</a>
        </p>
      </section>

      <section aria-labelledby="sizes" className="mt-14">
        <h2 id="sizes" className="mb-4 text-2xl font-semibold uppercase tracking-wide [font-family:var(--font-display)]">Small-size check</h2>
        <div className="flex flex-wrap items-end gap-8 rounded-lg bg-[#0B0F14] p-6">
          {([[16, "h-4"], [24, "h-6"], [32, "h-8"], [48, "h-12"], [64, "h-16"]] as const).map(([h, cls]) => (
            <div key={h} className="text-center text-xs text-[#E8EAED]/60">
              <img src="/brand/mark-color-ondark.svg" alt={`Mark at ${h}px`} className={`mx-auto mb-2 w-auto ${cls}`} />
              {h}px
            </div>
          ))}
        </div>
      </section>

      <section aria-labelledby="usage" className="mt-14 grid gap-8 md:grid-cols-2">
        <div>
          <h2 id="usage" className="mb-4 text-2xl font-semibold uppercase tracking-wide [font-family:var(--font-display)]">Usage</h2>
          <ul className="space-y-2 text-sm text-[#E8EAED]/80">
            <li><strong className="text-[#E8EAED]">Clear space:</strong> keep at least the height of one wheel (about 25% of the mark height) free on all sides.</li>
            <li><strong className="text-[#E8EAED]">Minimum size:</strong> full logo 24px tall (digital) or 12 mm (print); truck mark alone 20px wide.</li>
            <li><strong className="text-[#E8EAED]">Colour:</strong> use the colour logo on light backgrounds and the on-dark colour logo on charcoal or navy; use the dark logo for one-colour print; use white on photos.</li>
          </ul>
        </div>
        <div>
          <h2 className="mb-4 text-2xl font-semibold uppercase tracking-wide [font-family:var(--font-display)]">Do not</h2>
          <ul className="list-disc space-y-2 pl-5 text-sm text-[#E8EAED]/80">
            <li>Stretch, rotate or skew the logo.</li>
            <li>Recolour it outside the approved tones.</li>
            <li>Place the colour logo on dark backgrounds (use the on-dark version), or on amber, red or busy imagery.</li>
            <li>Add shadows, outlines or effects.</li>
            <li>Retype the wordmark, remove the speed lines or add more wheels.</li>
          </ul>
        </div>
      </section>

      <section aria-labelledby="palette" className="mt-14">
        <h2 id="palette" className="mb-4 text-2xl font-semibold uppercase tracking-wide [font-family:var(--font-display)]">Colour palette</h2>
        <ul className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {swatches.map((s) => (
            <li key={s.hex} className="overflow-hidden rounded-lg border border-white/10">
              <div className="h-20" style={{ backgroundColor: s.hex }} role="img" aria-label={`${s.name} swatch ${s.hex}`} />
              <div className="bg-[#0F1B2D] p-3">
                <p className="text-sm font-semibold">{s.name}</p>
                <p className="font-mono text-xs text-[#E8EAED]/60">{s.hex}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
