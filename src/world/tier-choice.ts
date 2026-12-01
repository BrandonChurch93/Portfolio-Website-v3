import { TIER_PIXEL_BUDGET_AREA, TIER_PIXEL_RATIO, TIER_PROBE, type Tier } from '../config/site';

export interface TierInputs {
  reducedMotion: boolean;
  webgl: boolean;
  // Milliseconds per frame of the GPU timing test, or null when it could not run.
  probeMs: number | null;
  // navigator.deviceMemory in GB, or null when the browser does not say.
  memoryGb: number | null;
  width: number;
  height: number;
  dpr: number;
}

const ORDER: Exclude<Tier, 'static'>[] = ['high', 'mid', 'low'];
const lower = (t: Exclude<Tier, 'static'>) => ORDER[Math.min(ORDER.length - 1, ORDER.indexOf(t) + 1)];

// Pure: no DOM, no WebGL. The page measures the inputs and this decides.
export function chooseTier(i: TierInputs): Tier {
  if (i.reducedMotion || !i.webgl) return 'static';
  let tier: Exclude<Tier, 'static'>;
  if (i.probeMs === null) tier = 'mid';
  else if (i.probeMs <= TIER_PROBE.highMs) tier = 'high';
  else if (i.probeMs <= TIER_PROBE.midMs) tier = 'mid';
  else tier = 'low';
  if (i.memoryGb !== null && i.memoryGb < TIER_PROBE.lowMemoryGb) tier = lower(tier);
  if (i.width < TIER_PROBE.phoneWidth && tier === 'high') tier = 'mid';
  const fill = i.width * i.height * Math.min(i.dpr, TIER_PIXEL_RATIO[tier]) ** 2;
  if (fill >= TIER_PROBE.bigPixels && i.probeMs !== null && i.probeMs > TIER_PROBE.highMs * 0.5) tier = lower(tier);
  return tier;
}

// The pixel ratio a renderer uses at a tier: the device's, capped. Given the canvas area in CSS pixels, a canvas smaller
// than the budget area may go past the cap, keeping the same pixel count, but never past the device's ratio. Given a
// ceiling as well (most, a count of pixels: the trial behind ?ceiling=, TIER_PIXEL_CEILING) and the window's area in
// CSS pixels (view), a canvas of the budget area or more comes down to the ratio that fills the window with the
// ceiling's pixels, where its own would fill it with more. With no ceiling the ratio is as it was.
export function pixelRatioFor(tier: Tier, dpr: number, area?: number, view?: number, most?: number): number {
  const cap = tier === 'static' ? TIER_PIXEL_RATIO.mid : TIER_PIXEL_RATIO[tier];
  const room = area ? cap * Math.sqrt(TIER_PIXEL_BUDGET_AREA / Math.max(1, area)) : cap;
  let r = Math.min(dpr, Math.max(cap, room));
  if (most && view && area && area >= TIER_PIXEL_BUDGET_AREA && view * r * r > most) r = Math.min(r, Math.max(TIER_PIXEL_RATIO.mid, Math.sqrt(most / view)));
  return tier === 'static' ? r : Math.max(1, r);
}
