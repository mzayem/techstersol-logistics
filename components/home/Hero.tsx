import { Button, Chip, Container, MileLabel } from "@/components/ui";
import { HeroScene } from "./HeroScene";

const chips = ["No forced dispatch", "Direct broker setup", "Paperwork handled"];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="tone-auto grain relative bg-surface text-body">
      <div className="overflow-hidden pb-2 pt-10 sm:pb-2 sm:pt-14">
        <Container className="relative z-10">
          <MileLabel>Mile 001 · Truck dispatch for carriers with their own authority</MileLabel>
          <div className="mt-5 grid items-end gap-x-12 gap-y-6 lg:grid-cols-[1.35fr_1fr]">
            <h1 id="hero-title" className="font-display text-5xl uppercase leading-[0.95] sm:text-7xl lg:text-8xl">
              Your truck.{" "}<br />Your lanes.{" "}<br /><span className="text-amber-text">Your call.</span>
            </h1>
            <div>
              <p className="text-lg text-mute">
                Techstersol Logistics finds loads, negotiates rates and handles the paperwork. You approve every load before it moves. Dispatch for owner-operators and small fleets across the lower 48.
              </p>
              <div className="mt-6 flex flex-wrap gap-4">
                <Button href="/dispatch-fit">Find your dispatch fit</Button>
                <Button href="/services" variant="ghost">Explore services</Button>
              </div>
              <ul className="mt-5 flex flex-wrap gap-3">
                {chips.map((c) => (<li key={c}><Chip>{c}</Chip></li>))}
              </ul>
            </div>
          </div>
        </Container>
      </div>
      <HeroScene />
    </section>
  );
}
