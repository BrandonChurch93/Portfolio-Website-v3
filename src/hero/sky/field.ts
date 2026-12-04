import { palette, type PaletteName } from '../../config/palette';
import { seeded } from '../../world/build';
import type { SkyPlan } from './index';

// Everything in the sky that is placed rather than worked out per pixel: the stars, the bright few with four
// points, the meteors and the craters of the moons. All of it seeded, so it is the same sky on every visit.

export type V3 = [number, number, number];

const toLinear = (c: number) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4);
export function linear(name: PaletteName): V3 {
  const n = parseInt(palette[name].slice(1), 16);
  return [toLinear(((n >> 16) & 255) / 255), toLinear(((n >> 8) & 255) / 255), toLinear((n & 255) / 255)];
}
const unit = (c: V3): V3 => {
  const m = Math.max(c[0], c[1], c[2]);
  return [c[0] / m, c[1] / m, c[2] / m];
};
export const mix3 = (a: V3, b: V3, k: number): V3 => [a[0] + (b[0] - a[0]) * k, a[1] + (b[1] - a[1]) * k, a[2] + (b[2] - a[2]) * k];
export const scale3 = (a: V3, k: number): V3 => [a[0] * k, a[1] * k, a[2] * k];

// The palette's light as hues, each at full strength in its brightest channel, in linear light.
export const TINT = {
  text: unit(linear('text')),
  pale: unit(linear('pale')),
  hot: unit(linear('hot')),
  flame: unit(linear('flame')),
  ember: unit(linear('ember')),
  copper: unit(linear('copper')),
  bronze: unit(linear('bronze')),
} as const;

// The field of fine stars: how many are tried per CSS pixel, the faintest, how fast they grow rarer as they
// brighten (a real sky's counts), and where the brightest are rounded off.
export const FIELD = { cell: 128, density: 0.026, faint: 0.0019, slope: 1.12, most: 420, sigma: 0.24, haloFrom: 22 } as const;
// The stars the band is resolved into, besides its own grain.
export const BAND_STARS = { tries: 70000, faint: 0.0013, slope: 1.15, most: 140 } as const;
// The bright few with four points.
export const SPARKS = { count: 18, big: 4, apart: 135, flux: [5, 10], bigFlux: [16, 24], len: [9, 14], bigLen: [22, 30] } as const;
// Every bright star's spikes lie the same way, as one lens draws them, a little off square.
export const TILT = 0.21;
// A meteor often: the first after so many seconds, then one every so many. He found the hero too static (Nov 16:
// "more stuff going on in the sky"): one every 20 to 40 seconds was a sky a visitor never saw move. No path comes
// nearer a side of the sky than `side`: some fell down its very edge (Nov 28). A path that did is drawn again, in
// at most `again` tries, from a start found on a grid of `grid`.
export const METEORS = { count: 700, first: 2.5, every: [4, 11], dur: [0.38, 0.7], len: [80, 230], after: 0.32, side: 36, again: 4000, grid: 12 } as const;
// The head of the home page lies over the top of the sky, his name at its left and one link at its right
// (SiteNav.module.css): a bar 1160 units wide and 66 tall, never under 68 pixels. `name` and `link` are how wide
// the two stand, with room to spare, in units and never under so many pixels, and `clear` is the room kept beside
// them. A path that is drawn again keeps out from behind both.
export const HEAD = { bar: 1160, tall: [66, 68], name: [136, 128], link: [96, 90], clear: 10 } as const;
// Whether a place in a plan's sky is behind the head's name or its link, with the room kept beside them.
const behindHead = (p: SkyPlan): ((x: number, y: number) => boolean) => {
  const most = (v: readonly [number, number]) => Math.max(v[0] * p.u, v[1]), l = (p.w - HEAD.bar * p.u) / 2, c = HEAD.clear * p.u;
  return (x, y) => y < most(HEAD.tall) && ((x > l - c && x < l + most(HEAD.name) + c) || (x > p.w - l - most(HEAD.link) - c && x < p.w - l + c));
};
// Whether a whole path passes behind the head's name or its link, with the same room: the path itself and not
// places along it, so that none slips between two of them. Each test cuts the path down to the stretch of it that
// is right of a side, left of the other and above the bar's foot, as shares of its length; some of it is left.
const crossesHead = (p: SkyPlan): ((m: { x0: number; y0: number; x1: number; y1: number }) => boolean) => {
  const most = (v: readonly [number, number]) => Math.max(v[0] * p.u, v[1]), l = (p.w - HEAD.bar * p.u) / 2, c = HEAD.clear * p.u;
  const foot = most(HEAD.tall), sides = [[l - c, l + most(HEAD.name) + c], [p.w - l - most(HEAD.link) - c, p.w - l + c]];
  return (m) => sides.some(([a, b]) => {
    let from = 0, to = 1;
    const cut = (d: number, room: number): boolean => {
      if (d === 0) return room > 0;
      if (d > 0) to = Math.min(to, room / d); else from = Math.max(from, room / d);
      return from < to;
    };
    return cut(m.x0 - m.x1, m.x0 - a) && cut(m.x1 - m.x0, b - m.x0) && cut(m.y1 - m.y0, foot - m.y0);
  });
};

export const smooth = (a: number, b: number, x: number) => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};

export const moonReach = (p: SkyPlan) => (p.moon.with === 'ring' ? 2.45 : p.moon.with === 'moon' ? 2.45 : 1.3);
// Where the small second moon stands from the first, in the first one's radii, and its size.
export const SECOND = { dx: 1.55, dy: 1.3, r: 0.25 } as const;

// How thick the sky is at a place: none behind the words, thinning toward them, fewer toward the city's glow and
// none below where the sky ends. limit is how much brighter than the faintest a star has to be to show there. open
// and moon are two of its parts: how much sky there is with the words and the moon left out, and how clear of the moon.
// past: the same law beside the board's two sides, where the sky's own canvas has nothing (beside, below).
export function weigh(p: SkyPlan, x: number, y: number, past = false): { dens: number; limit: number; dim: number; open: number; moon: number; glow: number } {
  if (y < 0 || y > p.end || (!past && (x < 0 || x > p.w))) return { dens: 0, limit: Infinity, dim: 0, open: 0, moon: 0, glow: 0 };
  const e = Math.hypot((x - p.words.x) / p.words.rx, (y - p.words.y) / p.words.ry);
  const clear = smooth(1, 1.38, e);
  const f = p.fade ?? p.glow, gd = Math.hypot((x - f.x) / f.rx, (y - f.y) / f.ry);
  const g = Math.max(0, 1 - gd);
  const foot = smooth(p.end, p.end - 0.12 * p.h, y);
  const m = Math.hypot(x - p.moon.x, y - p.moon.y) / (p.moon.r * moonReach(p));
  const moon = smooth(1, 1.12, m);
  return { dens: clear * foot * moon * (1 - g) ** 2, limit: 1 + 9 * g * g, dim: 1 - 0.55 * g, open: foot * (1 - g) ** 2, moon, glow: g };
}

const power = (r: () => number, faint: number, slope: number, most: number) => {
  const f = faint * Math.max(1e-6, r()) ** (-1 / slope), m = most * faint;
  return m * (1 - Math.exp(-f / m));
};

function tint(r: () => number): V3 {
  const k = r();
  if (k < 0.3) return mix3(TINT.text, TINT.pale, r() * 0.6);
  if (k < 0.72) return mix3(TINT.pale, TINT.hot, r() * 0.3);
  if (k < 0.9) return mix3(TINT.pale, TINT.hot, 0.3 + r() * 0.7);
  return mix3(TINT.hot, TINT.flame, 0.2 + r() * 0.7);
}

// Smooth value noise, 0 to 1, for how the field clumps across the sky.
const lattice = (i: number, j: number) => {
  let h = cellSeed(i, j, 7);
  h ^= h >>> 16; h = Math.imul(h, 0x7feb352d); h ^= h >>> 15; h = Math.imul(h, 0x846ca68b); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
};
export function clump(x: number, y: number): number {
  const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = lattice(i, j), b = lattice(i + 1, j), c = lattice(i, j + 1), d = lattice(i + 1, j + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}

export const cellSeed = (i: number, j: number, k: number) => (Math.imul(i + 4099, 73856093) ^ Math.imul(j + 7919, 19349663) ^ Math.imul(k, 83492791)) >>> 0;

// The band in its own frame: across its length in rx, across it in ry.
export function bandFrame(p: SkyPlan, x: number, y: number): { a: number; b: number } {
  const t = (p.band.turn * Math.PI) / 180, c = Math.cos(t), s = Math.sin(t), dx = x - p.band.x, dy = y - p.band.y;
  return { a: (dx * c + dy * s) / p.band.rx, b: (-dx * s + dy * c) / p.band.ry };
}
const bandBody = (a: number, b: number) =>
  Math.exp(-1.5 * b * b) * smooth(1.85, 0.95, Math.abs(a)) + 0.8 * Math.exp(-(((a - 0.05) / 0.3) ** 2) - (b / 1.5) ** 2);

// One splat for each star: where it is in device pixels, its light, and its shape.
export const SPLAT = 8;
// A star's splat, added to a list. Answers with how many times the faintest it is.
const splat = (out: number[], s: number, x: number, y: number, f: number, col: V3): number => {
  const k = f / FIELD.faint, e = f * s * s, sig = Math.max(0.45, FIELD.sigma * s) * (1 + 0.1 * Math.log10(Math.max(1, k)));
  const lit = Math.log10(Math.max(1, k / FIELD.haloFrom));
  const halo = k > FIELD.haloFrom ? 0.05 + 0.07 * Math.min(1, lit) : 0;
  out.push(x * s, y * s, col[0] * e, col[1] * e, col[2] * e, sig, halo, halo ? (3 + 6 * lit) * s : 0);
  return k;
};
// The field of fine stars, cell by cell: the columns of cells from one to another, counted from the board's middle,
// and every star the law keeps in them, each a place, a light and a hue. One loop for the sky and for what stands
// beside it (beside, below), so a star is the same star in both. past: the law goes on beside the board's sides.
function field(p: SkyPlan, from: number, to: number, past: boolean, each: (x: number, y: number, f: number, col: V3) => void): void {
  const C = FIELD.cell, mid = p.w / 2;
  for (let i = from; i < to; i++) {
    for (let j = 0; j * C < p.end; j++) {
      const r = seeded(cellSeed(i, j, 1)), n = Math.round(FIELD.density * C * C * (0.85 + 0.3 * r()));
      for (let k = 0; k < n; k++) {
        const x = mid + (i + r()) * C, y = (j + r()) * C, f = power(r, FIELD.faint, FIELD.slope, FIELD.most), keep = r(), col = tint(r);
        const w = weigh(p, x, y, past), bf = bandFrame(p, x, y);
        const thick = (0.45 + 1.1 * clump(x / 210, y / 210) * clump(x / 90 + 40, y / 90)) * (0.75 + 0.9 * Math.exp(-((bf.b / 4.5) ** 2)));
        if (keep * 1.6 > w.dens * thick || f < FIELD.faint * w.limit) continue;
        each(x, y, f * w.dim, col);
      }
    }
  }
}
export function stars(p: SkyPlan, s: number): { data: Float32Array; count: number; counts: { faint: number; clear: number; bright: number } } {
  const out: number[] = [];
  const counts = { faint: 0, clear: 0, bright: 0 };
  const push = (x: number, y: number, f: number, col: V3) => {
    const k = splat(out, s, x, y, f, col);
    if (k < 8) counts.faint++;
    else if (k < 60) counts.clear++;
    else counts.bright++;
  };
  const C = FIELD.cell, mid = p.w / 2;
  field(p, Math.floor(-mid / C) - 1, Math.ceil(mid / C), false, push);
  const r = seeded(2024);
  for (let i = 0; i < BAND_STARS.tries; i++) {
    const a = -1.9 + 3.8 * r(), b = -3 + 6 * r(), t = (p.band.turn * Math.PI) / 180;
    const x = p.band.x + a * p.band.rx * Math.cos(t) - b * p.band.ry * Math.sin(t);
    const y = p.band.y + a * p.band.rx * Math.sin(t) + b * p.band.ry * Math.cos(t);
    const f = power(r, BAND_STARS.faint, BAND_STARS.slope, BAND_STARS.most), keep = r(), col = tint(r);
    if (keep * 1.8 > bandBody(a, b) * weigh(p, x, y).dens) continue;
    push(x, y, f, col);
  }
  return { data: new Float32Array(out), count: out.length / SPLAT, counts };
}

// The fine stars beside the board, on a screen wider than it (sides.ts). The field's cells are counted from the
// board's middle, so they go on past its two sides by the same law, and the cells that lie over the sky's two
// faded sides give the stars the sky itself has there, each in its own place. side: how far past the board, in CSS
// pixels. fade: how far into it. room: how far a star's light can reach, so one whose middle is just outside is not
// lost. The field only: the band's own stars are the band's, and end with it.
export function beside(p: SkyPlan, s: number, side: number, fade: number, room = 16): { data: Float32Array; count: number } {
  const out: number[] = [], C = FIELD.cell, mid = p.w / 2;
  const spans = [[-side - room, fade + room], [p.w - fade - room, p.w + side + room]];
  for (const [a, b] of spans) {
    field(p, Math.floor((a - mid) / C), Math.floor((b - mid) / C) + 1, true, (x, y, f, col) => { if (x >= a && x <= b) splat(out, s, x, y, f, col); });
  }
  return { data: new Float32Array(out), count: out.length / SPLAT };
}

// The bright few: placed on the board, so they keep their places from one screen to the next.
export const SPARK = 12;
export function sparks(p: SkyPlan, s: number): { data: Float32Array; count: number; at: { x: number; y: number; big: boolean }[] } {
  const r = seeded(9157), out: number[] = [], at: { x: number; y: number; big: boolean }[] = [];
  for (let i = 0; i < 6000 && at.length < SPARKS.count; i++) {
    const x = r() * p.w, y = r() * Math.min(p.end * 0.9, (p.fade ?? p.glow).y);
    if (x < 24 * p.u || x > p.w - 24 * p.u || y < 22 * p.u) continue;
    if (weigh(p, x, y).dens < 0.7) continue;
    const bf = bandFrame(p, x, y);
    if (Math.abs(bf.a) < 1.7 && Math.abs(bf.b) < 1.8) continue;
    if (at.some((q) => Math.hypot(q.x - x, q.y - y) < SPARKS.apart * p.u)) continue;
    at.push({ x, y, big: at.length < SPARKS.big });
  }
  for (const q of at) {
    const fl = q.big ? SPARKS.bigFlux : SPARKS.flux, ln = q.big ? SPARKS.bigLen : SPARKS.len;
    const f = fl[0] + (fl[1] - fl[0]) * r(), len = (ln[0] + (ln[1] - ln[0]) * r()) * p.u * s;
    const col = r() < 0.7 ? mix3(TINT.pale, TINT.text, r() * 0.5) : mix3(TINT.pale, TINT.hot, 0.2 + r() * 0.4);
    out.push(q.x * s, q.y * s, col[0], col[1], col[2], f * s * s, len, 0.13 + 0.12 * r(), 0.29 + 0.2 * r(), r() * 6.283, r() * 6.283, 0);
  }
  return { data: new Float32Array(out), count: at.length, at };
}

export interface Meteor { at: number; dur: number; x0: number; y0: number; x1: number; y1: number; bright: number }

// When and where each meteor crosses, worked out from the plan alone. Never across the words, never over the moon,
// only where the sky is thick, and never down the sky's very edge.
export function meteors(p: SkyPlan, avoid: { x: number; y: number }[]): Meteor[] {
  const r = seeded(31337), out: Meteor[] = [];
  let t: number = METEORS.first;
  // The same four tests as ever, the light ones first: most places tried are behind the words.
  const low = Math.min(p.end * 0.6, p.words.y + p.words.ry), foot = Math.min(p.end * 0.75, p.words.y + p.words.ry);
  const ok = (x: number, y: number) =>
    y < foot && Math.hypot((x - p.words.x) / p.words.rx, (y - p.words.y) / p.words.ry) > 1.3 && weigh(p, x, y).dens > 0.35 && avoid.every((q) => Math.hypot(q.x - x, q.y - y) > 40 * p.u);
  const words = behindHead(p);
  // One try at a path from a start, kept `far` in from both sides: a slope and a length, clear at every point. A
  // `shy` one keeps out from behind the head's words as well.
  const path = (r: () => number, x0: number, y0: number, far: number, shy = false): { x0: number; y0: number; x1: number; y1: number } | null => {
    const clear = shy ? (x: number, y: number) => ok(x, y) && !words(x, y) : ok;
    if (!clear(x0, y0)) return null;
    const ang = (0.12 + 0.76 * r()) * Math.PI, len = (METEORS.len[0] + (METEORS.len[1] - METEORS.len[0]) * r()) * p.u;
    const dir = x0 < p.w / 2 ? 1 : -1, dx = Math.cos(ang) * len * (r() < 0.75 ? -dir : dir), dy = Math.sin(ang) * len;
    if (x0 + dx < far || x0 + dx > p.w - far) return null;
    for (let k = 12; k > 0; k--) if (!clear(x0 + (dx * k) / 12, y0 + (dy * k) / 12)) return null;
    return { x0, y0, x1: x0 + dx, y1: y0 + dy };
  };
  for (let i = 0; i < METEORS.count; i++) {
    let made: Meteor | null = null;
    for (let tries = 0; tries < 200 && !made; tries++) {
      const at = path(r, r() * p.w, r() * low, 0);
      if (at) made = { at: t, dur: METEORS.dur[0] + (METEORS.dur[1] - METEORS.dur[0]) * r(), ...at, bright: 0.6 + 0.4 * r() };
    }
    // A meteor that found no clear path keeps its time for the next try: left to pass, most times went by with no
    // meteor at all, and the first came after twenty seconds.
    if (!made) continue;
    out.push(made);
    t += METEORS.every[0] + (METEORS.every[1] - METEORS.every[0]) * r();
  }
  // The plan above is the one the sky has always had, and it stays: when each meteor falls, how long it lives and
  // how bright it is. Only a path that came nearer a side than `side` is drawn again, by the same rules, on its own
  // side of the sky and from a stream of that meteor's own, so no other meteor moves with it. On a short, wide
  // window little of the sky is clear enough to start in, so the starts are found first, on a grid, each side's
  // apart. The room that is left is mostly in the top corners, where the head of the home page stands: for the
  // first half of its tries a path keeps out from behind the head's name and its link. A meteor that finds no path
  // even so is left out.
  // And no path passes behind the head's name or its link: one that does, as the plan had it or as it was drawn
  // again, is drawn again in the same way from a second stream of its own, and is taken only if the whole of it is
  // clear of both. A meteor that finds no such path keeps the one it had.
  const far = METEORS.side * p.u, g = METEORS.grid * p.u, starts: number[][] = [[], []];
  const edged = (m: Meteor) => Math.min(m.x0, m.x1) < far || Math.max(m.x0, m.x1) > p.w - far, hidden = crossesHead(p);
  if (out.some((m) => edged(m) || hidden(m))) for (let y = g / 2; y < low; y += g) for (let x = far; x <= p.w - far; x += g) if (ok(x, y)) starts[x < p.w / 2 ? 0 : 1].push(x, y);
  return out.flatMap((m, i) => {
    const from = starts[m.x0 < p.w / 2 ? 0 : 1];
    // Another path for this meteor, by the stream `k` of its own: `shy` says which tries keep out from behind the
    // head, and a `whole` one is taken only if no part of it is behind the head.
    const again = (k: number, shy: (tries: number) => boolean, whole: boolean): Meteor | null => {
      const own = seeded(cellSeed(i, 31337, k));
      for (let tries = 0; tries < METEORS.again && from.length; tries++) {
        const j = 2 * Math.floor((own() * from.length) / 2);
        const x0 = Math.min(p.w - far, Math.max(far, from[j] + (own() - 0.5) * g)), y0 = Math.min(low, Math.max(0, from[j + 1] + (own() - 0.5) * g));
        const at = path(own, x0, y0, far, shy(tries));
        if (at && !(whole && hidden(at))) return { ...m, ...at };
      }
      return null;
    };
    const sided = edged(m) ? again(21, (tries) => tries < METEORS.again / 2, false) : m;
    if (!sided) return [];
    return [hidden(sided) ? again(206, () => true, true) ?? sided : sided];
  });
}

// Where a meteor is at a time: its tail and head as shares of its path, how bright it is, and how bright its head.
export function meteorAt(m: Meteor, t: number): { tail: number; head: number; light: number; spark: number } | null {
  const x = (t - m.at) / m.dur;
  if (x < 0 || x > 1 + METEORS.after / m.dur) return null;
  const head = Math.min(1, 1 - (1 - Math.min(1, x)) ** 1.15);
  const trail = 0.42;
  if (x <= 1) {
    const light = smooth(0, 0.12, x) * (0.7 + 0.55 * Math.exp(-(((x - 0.74) / 0.11) ** 2)));
    return { tail: Math.max(0, head - trail), head, light, spark: light };
  }
  const k = (x - 1) / (METEORS.after / m.dur);
  return { tail: Math.max(0, 1 - trail) + trail * k, head: 1, light: 0.62 * (1 - k) ** 2, spark: 0 };
}

// One long meteor, once a visit, when the visitor has been at rest for `rest` seconds. It is as bright as the
// plan's meteors can be and no brighter, crosses `speed` units a second, is at most `most` units long, and keeps
// `room` seconds from the plan's own meteors, so that none of them is lost. It falls from the top of the sky away
// from the moon's side, nearer level than upright (`low`, in half turns), on the longest path the upper sky
// leaves: above the words and outside their own area by `far`, clear of the moon and of the bright few, as far in
// from the sides as every meteor, and out from behind the head's name and its link. It is looked for from places
// `step` apart along a few rows near the top (`rows`, in units down from it), `walk` at a time, in `turns`
// directions. Of two as long the more level is taken, then the lower, then the one whose middle is nearer the
// middle of the sky: the same path on every visit to a window of one size.
export const LONG = { rest: 8, speed: 430, bright: 1, most: 800, far: 1.04, room: 0.3, step: 48, walk: 12, turns: 8, low: [0.03, 0.25], rows: [132, 108, 84, 60, 36, 12] } as const;

export function longMeteor(p: SkyPlan, avoid: { x: number; y: number }[]): Meteor | null {
  const side = METEORS.side * p.u, walk = LONG.walk * p.u, step = LONG.step * p.u, head = behindHead(p), away = p.moon.x < p.w / 2 ? 1 : -1;
  const ok = (x: number, y: number) => {
    if (x < side || x > p.w - side || y < 0 || y > p.words.y || head(x, y)) return false;
    const w = weigh(p, x, y), e = Math.hypot((x - p.words.x) / p.words.rx, (y - p.words.y) / p.words.ry);
    return e > LONG.far && w.open * w.moon > 0.35 && avoid.every((q) => Math.hypot(q.x - x, q.y - y) > 40 * p.u);
  };
  let best: Meteor | null = null, most = 0, turn = 0, off = 0;
  for (let i = 0; i < LONG.turns; i++) {
    const ang = (LONG.low[0] + ((LONG.low[1] - LONG.low[0]) * (i + 0.5)) / LONG.turns) * Math.PI, cx = away * Math.cos(ang), sy = Math.sin(ang);
    for (const row of LONG.rows) {
      const y = row * p.u;
      for (let x = step / 2; x < p.w; x += step) {
        if (!ok(x, y)) continue;
        let n = 0;
        while ((n + 1) * LONG.walk <= LONG.most && ok(x + cx * walk * (n + 1), y + sy * walk * (n + 1))) n++;
        // Whole steps, so two paths as long have the same count. The turns go from the most level on, and the rows
        // from the lowest up.
        const len = n * walk, d = Math.abs(x + (cx * len) / 2 - p.w / 2);
        if (n < most || (n === most && (i > turn || (best !== null && (y < best.y0 || d >= off))))) continue;
        most = n;
        turn = i;
        off = d;
        best = { at: 0, dur: (n * LONG.walk) / LONG.speed, x0: x, y0: y, x1: x + cx * len, y1: y + sy * len, bright: LONG.bright };
      }
      // As long as any may be: nothing looked at after this row is longer, more level or lower.
      if ((most + 1) * LONG.walk > LONG.most) return best;
    }
  }
  // Where the sky leaves no path half as long again as the plan's longest, there is no long one.
  return most * LONG.walk > 1.5 * METEORS.len[1] ? best : null;
}

// The moons' craters, two texels each: where on the sphere, how wide, how deep, and what kind.
// Kinds: 0 old, 1 young with rays, 2 a basin with rings.
export const CRATER = 8;
export function craters(seed: number, count: number, big: { at: [number, number]; r: number; kind: number; peak: number }[]): Float32Array {
  const r = seeded(seed), out: number[] = [];
  for (const b of big) {
    const z = Math.sqrt(Math.max(0, 1 - b.at[0] ** 2 - b.at[1] ** 2));
    out.push(b.at[0], b.at[1], z, b.r, b.kind === 2 ? 0.1 : 0.17, b.kind, b.peak, r());
  }
  for (let i = 0; i < count; i++) {
    let x = 0, y = 0, z = -1;
    while (z < -0.12) {
      const u = 2 * r() - 1, a = 6.2831853 * r(), q = Math.sqrt(1 - u * u);
      x = q * Math.cos(a); y = q * Math.sin(a); z = u;
    }
    const rad = Math.min(0.15, 0.035 * Math.max(1e-4, r()) ** -0.5);
    const young = rad > 0.04 && rad < 0.08 && r() < 0.18 ? 1 : 0;
    const depth = rad > 0.08 ? 0.11 : rad > 0.04 ? 0.15 : 0.2;
    out.push(x, y, z, rad, depth * (0.8 + 0.4 * r()), young, rad > 0.035 ? 0.25 + 0.3 * r() : 0, r());
  }
  return new Float32Array(out);
}
