// Contact's night ridge on the home page: what stands behind the launch pad once the stream has found it
// (src/components/Ridge.tsx). It is the picture Brandon chose for Contact on Dec 11, built in three depths:
//
//   the sky     stars dealt by code, with one soft band of them across it and a breath of dust along that band;
//   the ridges  a far range of bare hills with a small lit city on its skyline, a low warm haze behind it, and
//               under it the ground the range stands on: one picture, cut along its own skyline;
//   the shelf   the flat of cracked rock the pad stands on, with its fall at the right: one picture, cut out.
//
// The sky goes by slower than the page and the ridges a little slower: the paces of the abyss and of the far wall
// in the room behind Skills (./room.ts), so the two sections have one depth. The shelf goes with the page, as the
// pad does. Both moving sheets go on to the foot of the page and are at rest there, where they stand as in the
// picture.
//
// None of it is shown before the stream is near, and it is whole only when the stone is lit (FOUND, read by
// src/contact/stage.ts): the place is found by the light, as the room behind Skills is.
//
// Everything is in the board's units from the section's corner (src/contact/board.ts, 1460 to the board's width).
import { BOARD, CONTACT, FAR } from '../contact/board';
import { LAYERS } from './hung';
import { ENDS, REST } from './room';

export const DIR = '/media/ridge';
// The set the pictures are: the first ten characters of the SHA-256 of all the files in public/media/ridge, one
// after another in the order of their names. Every picture is asked for by it, so a browser that kept an older
// set asks for this one. scripts/ridge-pictures.mjs says it when it has made the files, and
// scripts/check-ridge.mjs holds it against them.
export const VERSION = 'a025ef7159';
// A picture is kept at two sizes: as it was cut, for a screen of 1.5 pixels to a point or more or a window wide
// enough to show the board at its widest, and at half that for every other.
export const SIZES = [
  { name: 'sharp', when: '(min-resolution: 1.5dppx), (min-width: 2200px)', by: 1 },
  { name: 'plain', when: '', by: 2 },
] as const;

// How fast each sheet goes by against the page.
export const PACE = { sky: LAYERS.deep.pace, far: LAYERS.far.pace } as const;
// How far from the foot of the page the sheets are moved, in heights of the window, and how far ahead of the
// window the block is counted as near (it deals its stars and reads its pictures then), in heights too.
export const REACH = 2;
export const AHEAD = 1;

// The ridges. `px` is the picture as it was cut (its sharp size); it lies across the whole board with its upper
// edge `at` units down, and its skyline is between `sky[0]` and `sky[1]` units down. The picture is whole from its
// skyline down to `whole` and is eased out to nothing from there to its foot, so the range goes down into the
// dark. `ground` is where the ground under it begins: under the lowest of the skyline and over `whole`, so that
// no star is ever seen under the skyline, however the two sheets stand to each other.
export const RIDGES = { name: 'ridges', px: [2752, 534], at: 383.7, sky: [387, 466], whole: 527, ground: 500 } as const;
// The low haze behind the range: the last light of a sky that is otherwise as dark as the page. It is one soft
// long round of `tone`, drawn by the browser from these numbers and not a picture: its middle is `at`, under the
// skyline, it is `r` across and up from there, `much` of the tone lies at its middle and out to `full` of the way
// to its rim, and it is gone at the rim. So it is strongest along the skyline left of the middle of the board and
// thinner toward the right, as in the picture Brandon chose. `city` is the warmer glow behind the lit city, made
// the same way.
export const HAZE = {
  band: { tone: [39, 22, 12], at: [430, 520], r: [2000, 185], full: 0.31, much: 0.8 },
  city: { tone: [66, 35, 16], at: [596, 462], r: [330, 120], full: 0.12, much: 0.6 },
} as const;

// The shelf. `px` is the picture as it was cut; `unit` is how many of the board's units one of its pixels is;
// `stone` is the pixel of it that the middle of the pad's stone stands on (the pad is seated by the board,
// CONTACT.pad.x across and FAR.y down, where src/components/lab/ContactLab.tsx puts it on a wide screen).
export const SHELF = { name: 'shelf', px: [2694, 944], unit: 0.30461, stone: [1476, 354] } as const;
// Where its corner stands and how large it is, in units.
export const SHELF_AT = {
  x: Math.round((CONTACT.pad.x - SHELF.stone[0] * SHELF.unit) * 100) / 100,
  y: Math.round((FAR.y - SHELF.stone[1] * SHELF.unit) * 100) / 100,
  w: Math.round(SHELF.px[0] * SHELF.unit * 100) / 100,
  h: Math.round(SHELF.px[1] * SHELF.unit * 100) / 100,
} as const;

// The rock's own light. The picture is drawn at `dim` of its light: the shelf is seen by the stream's light and
// the stone's, and is nearly as dark as the page round it.
// The rocket's fire on the rock. While the rocket burns on its way up (between `from` and `to` seconds of the
// launch, src/pieces/pad/layout.ts) the rock is shown at `lit` of the picture's light. It comes over `in`
// milliseconds and goes over `out`. The ridges and the sky are too far off to take any of it. `lit` is never over
// 1: nothing is made lighter than the picture is, so nothing of the rock is ever lighter than pale gold.
export const LIGHT = { dim: 0.6 } as const;
export const FIRE = { from: 0, to: 3.3, in: 1000, out: 1500, lit: 1 } as const;

// How the place is found (src/contact/stage.ts). Nothing of it is seen until the stream is near. It comes up over
// the last `near` heights of the window that the page has to go before the stream lands, stands at `rest` of
// itself when the stream lands, and goes to whole as the stone fills: the way the room behind Skills is found,
// and the same share.
export const FOUND = { near: 0.6, rest: REST } as const;

// The block's edges, each eased into the page's ground by the steps of `ease` (the room's own), so that none can
// be read as a line. Its upper `top` units: the sky has no upper edge. Its lowest `foot` units: the rock's own
// face goes down into the dark, and the foot of the page begins under it on plain ground. A window wider than
// the board (2400 px and more) has bare ground at each side of it: there the range, its haze and the rock's left
// end are eased out toward the board's sides over as much as `side` units, and over less in a window with less to
// spare: over `rate` times what is spare.
export const EDGE = { top: 170, foot: 110, ease: ENDS.ease, side: 110, rate: 5 } as const;

// The dust along the band of stars: one soft long round of `tone`, `much` of it at its middle, `w` by `h` units,
// with its middle `at` and leaning as the band leans.
export const DUST = { tone: [46, 24, 10], much: 0.34, at: [592, 121], w: 1500, h: 150 } as const;

// The stars. They are dealt by code, by the law the hero's sky deals its own by (src/hero/sky/field.ts), and are
// the same every time: the sky is laid out in cells, each cell deals its own stars from where it lies, and a star
// is the same star in every window. Three things make the field:
//   its counts  a star's light is drawn as a real sky's is: half of them are of the faintest, and each step
//               brighter is rarer by the same share (`slope`), up to `most` times the faintest, where the
//               brightest are rounded off. So the many are fine and faint, and the bright are few;
//   its drifts  the field is not even. It is thin in one place and thick in the next (soft clumps of two sizes,
//               `clumps`, in units), and one soft band of it lies across the sky (`drift`: a place on its middle
//               line, how that line leans in degrees, and how far across it has thinned out);
//   its looks   a star is a dot of one of the site's own colours (./palette.ts), none of them white. `looks` has
//               a row for each step of light, from the faintest: the least light of the step (in times the
//               faintest), how wide its dot is in the board's units, how much of its colour is laid, and the
//               colour. One star in `warm` of a step is of the next lighter colour. The few of the last step
//               have a soft warm core in place of a dot: a round of their colour, whole at its middle and gone
//               at its rim, between the two sizes in `core` (radii, in units). Nothing is laid past that rim:
//               it is the star's own disc with a soft edge, and it throws no light on anything round it.
// A dot narrower than a pixel is drawn as faint as it is small, so the faintest are fainter still on a plain
// screen. `tries` is how many stars are tried for in a square unit, of which the field keeps some four in ten
// (`keep`). `from` and `to` are the corners of what is dealt: from a little over Contact's top to under the
// lowest the skyline stands while the place is shown, and `past` units past each side of the board, over which
// the field thins out to nothing: only a window wider than the board shows any of that. Low down at each side of
// the board, where the range ends in such a window, there is none: none under the second of `low` at a side and
// past it, thinning in from the first of `low` and over `by` units from the side.
// None is dealt in `clear`, where the title stands, and the field thins out toward it over `room` units. Between
// the two sides in `words`, where the title and the form stand, no star is lighter than copper and none has a
// core.
export const STARS = {
  cell: 256, tries: 0.0365, keep: 1.6, slope: 1.12, most: 420,
  clumps: [210, 90], drift: { at: DUST.at, lean: -14, wide: 55 },
  from: [-330, -20], to: [1790, 590], past: 330, low: [300, 380], by: 120,
  looks: [
    { from: 1, w: 0.5, much: 0.34, hue: 'bronze' },
    { from: 1.78, w: 0.6, much: 0.46, hue: 'bronze' },
    { from: 3.16, w: 0.7, much: 0.6, hue: 'bronze' },
    { from: 5.62, w: 0.82, much: 0.75, hue: 'copper' },
    { from: 10, w: 1, much: 0.9, hue: 'copper' },
    { from: 22.4, w: 1.25, much: 1, hue: 'copper' },
    { from: 56, w: 1.55, much: 1, hue: 'copper-light' },
    { from: 250, w: 1.7, much: 1, hue: 'copper-light' },
  ],
  warm: 0.25, core: [2.2, 3],
  clear: [780, -110, 1260, 212], room: 40,
  words: [780, 1340],
} as const;
// The colours a star may be, from the darkest.
export const STAR_HUES = ['bronze', 'copper', 'copper-light'] as const;
export type StarHue = (typeof STAR_HUES)[number];

// A row of numbers from 0 to 1 that is the same every time for the same first number.
const dealer = (seed: number) => (): number => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
// A cell's own first number, from where it lies; and soft clumps, 0 to 1, for how the field thickens and thins
// across the sky. Both are the hero's.
const cellSeed = (i: number, j: number, k: number): number => (Math.imul(i + 4099, 73856093) ^ Math.imul(j + 7919, 19349663) ^ Math.imul(k, 83492791)) >>> 0;
const lattice = (i: number, j: number): number => {
  let h = cellSeed(i, j, 7);
  h ^= h >>> 16; h = Math.imul(h, 0x7feb352d); h ^= h >>> 15; h = Math.imul(h, 0x846ca68b); h ^= h >>> 16;
  return (h >>> 0) / 4294967296;
};
const clump = (x: number, y: number): number => {
  const i = Math.floor(x), j = Math.floor(y), fx = x - i, fy = y - j, u = fx * fx * (3 - 2 * fx), v = fy * fy * (3 - 2 * fy);
  const a = lattice(i, j), b = lattice(i + 1, j), c = lattice(i, j + 1), d = lattice(i + 1, j + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
};
const smooth = (a: number, b: number, x: number): number => {
  const k = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return k * k * (3 - 2 * k);
};
// How much of the field is left at a place, 0 to 1: none where the title stands, none past the last of what is
// dealt at either side, none low down at a side of the board, and thinning toward each.
const left = (x: number, y: number): number => {
  const [l, t, r, b] = STARS.clear, away = Math.hypot(Math.max(0, l - x, x - r), Math.max(0, t - y, y - b));
  const side = Math.max(smooth(STARS.by, 0, x), smooth(BOARD.w - STARS.by, BOARD.w, x));
  return smooth(0, STARS.room, away) * smooth(-STARS.past, 0, x) * smooth(BOARD.w + STARS.past, BOARD.w, x) * (1 - side * smooth(STARS.low[0], STARS.low[1], y));
};
// How thick the field is at a place: its clumps, and the band that lies across it.
const LEAN = [Math.sin((STARS.drift.lean * Math.PI) / 180), Math.cos((STARS.drift.lean * Math.PI) / 180)];
const thick = (x: number, y: number): number => {
  const [big, small] = STARS.clumps, { at, wide } = STARS.drift, across = (y - at[1]) * LEAN[1] - (x - at[0]) * LEAN[0];
  return (0.45 + 1.1 * clump(x / big, y / big) * clump(x / small + 40, y / small)) * (0.75 + 0.9 * Math.exp(-((across / wide) ** 2)));
};

// The stars as they are dealt: the dots, as the pieces of a drawing in the board's units with the section's
// corner at its own, and the cores. The dots of one look and one colour in one row of cells are one piece: a
// browser draws a wide layer in strips, and so draws each strip from the rows that lie in it and not from all the
// sky. Every star is dealt all of its numbers whatever becomes of it, so one that is left out moves none of the
// others.
export interface Dealt {
  dots: { look: number; hue: StarHue; row: number; d: string; count: number }[];
  cores: { x: number; y: number; r: number; hue: StarHue }[];
}
// They are many, so they are dealt a cell at a time: `stars` hands the page back after each cell (a `yield`), and
// whoever deals them says how long to go on before the page has its turn (Ridge.tsx). `dealt` deals them all in
// one go, for a check.
export function* stars(): Generator<undefined, Dealt, undefined> {
  const { cell, tries, keep, slope, most, looks, warm, core, from, to, words } = STARS, last = looks.length - 1;
  // The lightest look a star may have where the title and the form stand: the last that is no lighter than copper.
  const calm = looks.findIndex((look) => look.hue === 'copper-light') - 1;
  const n = (v: number): string => String(Math.round(v * 10) / 10);
  const dots = new Map<string, Dealt['dots'][number]>(), cores: Dealt['cores'] = [];
  for (let j = Math.floor(from[1] / cell); j * cell < to[1]; j++) {
    for (let i = Math.floor(from[0] / cell); i * cell < to[0]; i++) {
      const deal = dealer(cellSeed(i, j, 1)), count = Math.round(tries * cell * cell * (0.85 + 0.3 * deal()));
      for (let k = 0; k < count; k++) {
        const x = (i + deal()) * cell, y = (j + deal()) * cell, raw = Math.max(1e-6, deal()) ** (-1 / slope), kept = deal(), tint = deal();
        if (x < from[0] || x > to[0] || y < from[1] || y > to[1]) continue;
        const room = left(x, y);
        if (room <= 0 || kept * keep > thick(x, y) * room) continue;
        // Its light, in times the faintest, with the brightest rounded off.
        const light = most * (1 - Math.exp(-raw / most)), plain = x > words[0] && x < words[1];
        let look = last;
        while (look > 0 && light < looks[look].from) look -= 1;
        // No lighter than copper where the title and the form stand, and no core there.
        if (plain) look = Math.min(look, calm);
        const own = STAR_HUES.indexOf(looks[look].hue), hue = STAR_HUES[Math.min(tint < warm ? own + 1 : own, plain ? 1 : 2)];
        if (look === last) { cores.push({ x, y, r: core[0] + (core[1] - core[0]) * Math.min(1, (light - looks[last].from) / (most - looks[last].from)), hue }); continue; }
        const key = `${j} ${look} ${hue}`, at = dots.get(key) ?? { look, hue, row: j, d: '', count: 0 };
        const down = n(y);
        at.d += `M${n(x)}${down.startsWith('-') ? '' : ' '}${down}h.01`;
        at.count += 1;
        dots.set(key, at);
      }
      yield;
    }
  }
  return { dots: [...dots.values()], cores };
}
export const dealt = (): Dealt => {
  const deal = stars();
  for (;;) { const step = deal.next(); if (step.done) return step.value; }
};
