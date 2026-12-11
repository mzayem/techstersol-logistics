import type { Metadata } from "next";
import { Container, MileLabel, Button } from "@/components/ui";

export const metadata: Metadata = {
  title: "Page Not Found",
  description: "This page is off the map. Head back home or start Dispatch Fit with Techstersol Logistics.",
  robots: { index: false, follow: false },
};

export default function NotFound() {
  return (
    <section className="tone-auto grain relative bg-surface text-body py-24 sm:py-32">
      <Container className="relative z-10">
        <MileLabel className="mb-5">WRONG EXIT</MileLabel>
        <h1 className="font-display text-6xl uppercase sm:text-8xl">Page not found</h1>
        <p className="mt-6 max-w-xl text-lg text-mute">
          This road does not lead anywhere. Let’s get you back on route.
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/dispatch-fit" variant="ghost">Find your dispatch fit</Button>
        </div>
      </Container>
    </section>
  );
}
