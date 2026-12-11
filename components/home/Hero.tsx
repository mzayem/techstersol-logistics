import { Button, Chip, Container, MileLabel } from "@/components/ui";
import { HeroScene } from "./HeroScene";

const chips = ["No forced dispatch", "Direct broker setup", "Paperwork handled"];

export function Hero() {
  return (
    <section aria-labelledby="hero-title" className="tone-auto grain relative overflow-hidden bg-surface text-body pb-20 pt-32 sm:pb-28 sm:pt-40">
      <Container className="relative z-10">
        <MileLabel>Mile 001</MileLabel>
        <p className="mt-4 font-mono text-sm uppercase tracking-wider text-mute">
          Truck dispatch for carriers with their own authority
        </p>
        <h1 id="hero-title" className="mt-5 font-display text-6xl uppercase leading-[0.95] sm:text-8xl lg:text-9xl">
          Your truck.<br />Your lanes.<br />Your call.
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-mute">
          Techstersol Logistics finds loads, negotiates rates and handles the paperwork. You approve every load before it moves. Dispatch for owner-operators and small fleets across the lower 48.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Button href="#dispatch-fit">Find your dispatch fit</Button>
          <Button href="/services" variant="ghost">Explore services</Button>
        </div>
        <ul className="mt-8 flex flex-wrap gap-3">
          {chips.map((c) => (<li key={c}><Chip>{c}</Chip></li>))}
        </ul>
        <div className="keep-dark mt-14"><HeroScene /></div>
      </Container>
    </section>
  );
}
