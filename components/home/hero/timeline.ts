/** Shared scroll-timeline helpers for the hero journey (progress 0..1). */
export type Progress = { current: number };

export const clamp01 = (v: number) => Math.min(1, Math.max(0, v));
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/** Scene boundaries (fractions of the pinned scroll length). */
export const SCENE = { loadEnd: 0.33, negotiateEnd: 0.62, rollStart: 0.66 } as const;

/** Distance (m) the rig has travelled from the dock. */
export function truckX(p: number) {
  const s = clamp01((p - SCENE.rollStart) / (1 - SCENE.rollStart));
  return 170 * Math.pow(s, 1.8);
}

type Key = { p: number; pos: [number, number, number]; look: [number, number, number] };
const KEYS: Key[] = [
  { p: 0, pos: [-13, 5, 12], look: [1, 2.4, 0] },
  { p: 0.3, pos: [-7, 3.4, 6.5], look: [1, 2.4, 0] },
  { p: 0.45, pos: [2, 2.6, 10], look: [9, 2.6, -1] },
  { p: 0.62, pos: [6, 2.4, 13], look: [8, 2.2, 0] },
];

/** Cinematic camera path: dock establishing -> loading -> negotiation -> tracking. */
export function cameraAt(p: number, pos: number[], look: number[]) {
  if (p <= 0.62) {
    let i = 0;
    while (i < KEYS.length - 2 && p > KEYS[i + 1].p) i++;
    const a = KEYS[i];
    const b = KEYS[i + 1];
    const t = smooth(a.p, b.p, p);
    for (let k = 0; k < 3; k++) {
      pos[k] = lerp(a.pos[k], b.pos[k], t);
      look[k] = lerp(a.look[k], b.look[k], t);
    }
    return;
  }
  const c = truckX(p) + 11;
  const w = smooth(0.64, 0.86, p);
  const t2 = smooth(0.8, 1, p);
  pos[0] = lerp(6, c - 5, w) - 19 * t2;
  pos[1] = 2.4 + 2.1 * t2;
  pos[2] = 13 - 2 * t2;
  look[0] = lerp(8, c - 3, w) + 4 * t2;
  look[1] = 2.2;
  look[2] = 0;
}
