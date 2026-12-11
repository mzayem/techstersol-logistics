# Components convention

## Where things live
- `components/ui/*`: small reusable kit, import from `@/components/ui` (see the comment block in `components/ui/index.ts`).
- `components/layout/*`: Header, Footer (mounted once in `app/layout.tsx`; pages never render them).
- `components/brand/*`: Logo (owned by brand work, do not edit).
- `components/<feature>/*`: page-specific pieces (e.g. `components/home/`, `components/dispatch-fit/`).
- `lib/*`: typed data (equipment, regions, faq, nav, languages) and settings. Never hardcode these values in pages.

## Rules
- Server components by default. Add `"use client"` only for state, effects, GSAP or R3F; keep the client part small.
- Props are plain typed objects; no global state. Copy comes from the copy doc word for word.
- Pages compose `PageHero` -> `Section`s -> `CtaBand`. Exactly one `<h1>` per page (PageHero provides it).
- Section tone alternates `dark` / `navy` / `light`; label format `"01 / 09 · WHO WE ARE"`, optional `mile="MILE 014"`.
- Light sections get class `tone-light`, which flips amber and muted text to AA-safe colours. Use `text-mute` on dark and `text-ink-mute` on light; never raw amber for small text on paper.
- Use the data helpers: `getSettings()` for phone/email, `telHref()`, `contactLines()`, `formatFee()`; FAQ answers go through `resolveFaqs(list, settings)` before `FaqAccordion`.
- Fee: never write a percentage in copy. Use `{{fee}}` or `formatFee(settings)`.
- Equipment links to Dispatch Fit: `dispatchFitHref(slug)`.
- Motion: respect `prefers-reduced-motion`; Lenis and GSAP arrive in Phase 3 via `components/providers`.

## Metadata
Each page exports `metadata` from the copy-doc SEO fields (the layout adds ` | Company` via the title template, so give only the part before the pipe):

```ts
export const metadata: Metadata = {
  title: "Truck Dispatch Services by Equipment Type",
  description: "Dispatch for dry van, reefer, ...",
  alternates: { canonical: "/services" },
};
```
For detail pages use `generateMetadata` and `equipment.metaDescription(phone)` with `getSettings()`. Home uses an absolute title: `title: { absolute: "..." }`.

## Skeleton
```tsx
export default async function Page() {
  return (<>
    <PageHero label="Services" title="..." intro="..." crumbs={[{ label: "Services" }]} />
    <Section tone="light" id="x" label="01 / 03 · ..."><SectionHeading title="..." />...</Section>
    <CtaBand />
  </>);
}
```
