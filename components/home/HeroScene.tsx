/**
 * PHASE 3 SLOT: replace this static poster with the pinned R3F scene
 * (Load. Negotiate. Roll.). Keep the same outer element and aria-hidden.
 */
export function HeroScene() {
  return (
    <div aria-hidden className="hairline relative mx-auto aspect-[16/9] w-full max-w-3xl overflow-hidden bg-navy-2">
      <svg viewBox="0 0 640 360" className="size-full" fill="none" stroke="currentColor">
        <g className="text-paper/30" strokeWidth="1.5">
          <rect x="90" y="150" width="300" height="100" />
          <rect x="396" y="180" width="70" height="70" />
          <circle cx="150" cy="262" r="16" /><circle cx="200" cy="262" r="16" />
          <circle cx="340" cy="262" r="16" /><circle cx="430" cy="262" r="16" />
        </g>
        <path d="M0 280H640" className="text-amber/60" strokeWidth="2" strokeDasharray="14 12" />
      </svg>
      <span className="mile-label absolute bottom-3 left-4">Mile 001</span>
    </div>
  );
}
