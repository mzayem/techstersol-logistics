/**
 * UI kit index. Import everything from "@/components/ui".
 *
 *  Container      max-width wrapper with page gutters
 *  Section        tone dark|navy|light, id, label ("01 / 09 · WHO WE ARE"), mile
 *  SectionHeading eyebrow, title, intro, as h1|h2|h3
 *  MileLabel      amber mono small-caps label
 *  Button         variant primary|ghost|link; Link when href given, else <button>
 *  Chip           small outlined tag
 *  Hairline       1px divider
 *  Card           bordered panel
 *  PageHero       inner-page hero: label, h1 title, intro, crumbs, ctas
 *  CtaBand        shared "Next exit" CTA (async, reads settings)
 *  FaqAccordion   native <details> accordion, items {id, question, answer}
 *  Breadcrumbs    items [{label, href?}], Home auto-added
 *  cn             class merge helper
 *
 * Layout (Header, Footer) lives in "@/components/layout" and is mounted by
 * app/layout.tsx; pages do not render it.
 */
export { Container } from "./Container";
export { Section, type Tone } from "./Section";
export { SectionHeading } from "./SectionHeading";
export { MileLabel } from "./MileLabel";
export { Button } from "./Button";
export { Chip } from "./Chip";
export { Hairline } from "./Hairline";
export { Card } from "./Card";
export { PageHero, type HeroCta } from "./PageHero";
export { CtaBand } from "./CtaBand";
export { FaqAccordion, type FaqItem } from "./FaqAccordion";
export { Breadcrumbs, type Crumb } from "./Breadcrumbs";
export { cn } from "./cn";
