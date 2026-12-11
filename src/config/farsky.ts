// The sky behind the far side of Contact (src/components/FarSky.tsx, Dec 9): a nebula and stars, with a moon at the
// upper left and a ringed planet at the upper right. It stands far behind the rock the pad stands on (./cliff.ts)
// and under everything else of Contact: the rock, the pad, the stream, the title and the form are drawn over it.
// It is the picture he chose for this room, held to the site's own colours: copper, bronze and gold on the page's
// ground, with no white in it, and all of it dimmer than the stream.
// It is Contact's own, as the room behind Skills is that section's (./room.ts). Its block begins at the top of
// Contact's section and nothing of it is drawn over that edge, at any step of the way down the page: the section
// before it is left as it is. Inside Contact it comes out of the page's ground over a long way, by the steps the
// room behind Skills ends by (EDGE, below).
// It is not one flat picture. The nebula with its stars, the planet and the moon are each a layer, and each goes
// by at a pace of its own as the page comes down to Contact, the sky the slowest of all that is passed on the page.
// The moon and the planet can each be taken out by one switch here, and the sky is whole without them.
// Nothing of it glows, nothing of it follows the pointer, and nothing is read from the stream. It is built only
// where the far side is: on the home page's wide board, for a computer with a fine pointer that draws the live pad.
import { CONTACT } from '../contact/board';
import { ENDS, PICTURE as ROOM } from './room';

// Where a thing stands is counted in the board's units (src/contact/board.ts), across and down from the top left
// corner of Contact's section, and is where it stands as Contact rests: with the foot of the section on the foot
// of the window, the screen that holds the title, the form, the rocket and the stone.
//
// How a layer goes by. pace: how fast it goes against the page (1 is the page's own pace; the slowest cut of the
// far side, the dust, keeps 0.65). stays: whether it holds against the page once Contact rests. One that does
// stands in one place in Contact from there to the foot of the page, which still has its foot's height to go. One
// that does not goes on at its pace to the foot of the page, as the far side's cuts do. With reduced motion every
// layer stands where it does as Contact rests and goes with the page.

export const DIR = '/media/sky';

// The nebula and the stars: one layer.
export const FIELD = { pace: 0.1, stays: false } as const;

// The nebula's picture: its box, and its pixels at the two sizes a picture of the far side comes in (./cliff.ts,
// SIZES). Its dark is the page's own ground, and it dies into that ground before each edge of its box, so the box
// is never seen. As Contact rests it fills a window 1728 px wide and 1117 tall, and it is passed so slowly that
// from there to the foot of the page it rises by a tenth of the foot's height.
export const NEBULA = { name: 'nebula', at: [-120, -152], w: 1700, h: 949, px: { sharp: [2752, 1536], plain: [1376, 768] } } as const;

// The planet and the moon, from the back to the front as they are laid. on: the switch; a body that is off is not
// in the page and its picture is never asked for. follows: whether where it rests, and how large it is, follow
// the window (`seat`, below); one that does not rests where `at` has it in every window, as large as w and h.
// Both stand wholly inside Contact as it rests, and hold against the page from there to the foot of the page: so
// neither is ever over Contact's top edge where it rests, and on the way in, where each is still higher than its
// place, the block cuts it at that edge under the ground's own colour (EDGE.top), so no cut is seen.
//   planet  the ringed planet, at the upper right: past the title's last letter and over the form's right
//           corner. `at`, w and h are where it rests and how large it is in a window tall enough to show it
//           whole there at the foot of the page;
//   moon    the moon, behind the wall and the tower, lit from the right. Its disc is whole inside Contact: its
//           top stands at Contact's own (the clear rim of its box is 4 units), where the sky is still coming out
//           of the ground, and its dark left side where the sky has gone into the ground (EDGE.side).
export const BODIES = [
  { name: 'planet', on: true, at: [1334, 129.5], w: 96, h: 72.5, pace: 0.8, stays: true, follows: true, px: { sharp: [392, 296], plain: [196, 148] } },
  { name: 'moon', on: true, at: [48, -4], w: 422, h: 422, pace: 0.35, stays: true, follows: false, px: { sharp: [1024, 1024], plain: [512, 512] } },
] as const;

// Where a body that follows the window rests, and how large it is there. It holds against the page once Contact
// rests, so it has one place in Contact, and that place has to serve two moments: as Contact rests, and at the
// foot of the page, where the top of the window has come down Contact by the height of the site's foot. Its place
// is worked out from three lengths, all in the board's units:
//   over   how far the top of the window stands over the section's corner as Contact rests (less than nothing in
//          a window shorter than the section);
//   foot   how far the page has still to go from there to its foot;
//   right  how far the right side of the window stands from the section's corner.
// What comes back is its box: how far its left side and its top stand from the section's corner, and how wide and
// how tall it is. In this order:
//   1. over the form's right corner, `clear` units over the form's top, where that leaves it whole in the window
//      at the foot of the page with `lead` units or more over it: as large as w, or smaller if it must be, and
//      never smaller than `least` units wide;
//   2. if not, beside the form's top corner where the window has the room at its right: `beside` units from the
//      form, `lead` units under the top of the window at the foot of the page, and as large as w;
//   3. if not, where it is in sight as Contact rests and wholly out of the window by the foot of the page: over
//      the form's corner or as much higher as that takes, and where it would then stand over `low`, where the
//      sky has hardly come out of the ground, `least` wide. In a window so short that its top would cut it as
//      Contact rests, it stands over the top of the window then, and is seen on the way in.
// In each of them it is wholly inside Contact, its right side keeps `side` units from the right side of the
// window, and the top of the window never cuts it at the foot of the page.
// edge: how far inside the window counts as whole, and how far outside it as out. deep: how far down the form's
// side it may rest beside it.
export const SEAT = { edge: 4, lead: 30, clear: 28, beside: 48, deep: 100, side: 30, least: 72, low: 110 } as const;
type Body = (typeof BODIES)[number];
export interface Seat { x: number; y: number; w: number; h: number }
export const seat = (body: Body, over: number, foot: number, right: number): Seat => {
  const { edge, lead, clear, beside, deep, side, least, low } = SEAT, { plate } = CONTACT, tall = body.h / body.w;
  // The top of the window, down from the section's corner: as Contact rests, and at the foot of the page.
  const top = -over, end = top + foot;
  // Its column, for a body so wide: its own, or as far left of it as keeps `side` from the right side of the window.
  const column = (w: number): number => Math.min(body.at[0], right - side - w);
  // Its top where it rests over the form's corner, for a body so wide: `clear` units over the form's top.
  const corner = (w: number): number => plate.t - clear - w * tall;
  const box = (x: number, y: number, w: number): Seat => ({ x, y, w, h: w * tall });
  // 1. Over the form's corner, whole at the foot of the page: the widest that keeps `lead` over it there.
  const widest = Math.min(body.w, (plate.t - clear - lead - end) / tall);
  if (widest >= least) return box(column(widest), corner(widest), widest);
  // 2. Beside the form's top corner.
  const past = plate.l + plate.w + beside;
  if (right - side - body.w >= past && end + lead <= plate.t + deep) return box(past, Math.max(corner(body.w), end + lead), body.w);
  // 3. In sight as Contact rests, and wholly out of the window by the foot of the page.
  const out = (w: number): number => Math.min(corner(w), end - edge - w * tall);
  const w = out(body.w) >= low ? body.w : least, y = Math.max(0, out(w));
  return box(column(w), top > y - edge && top < y + w * tall + edge ? Math.max(0, top - edge - w * tall) : y, w);
};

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
// (`keep`): as many to a pixel as the hero tries for in a window 1728 px wide, where a unit is 1.18 px. `from`
// and `to` are the corners of what is dealt, in units from the section's corner: from where the
// sky comes out of the ground at the left (EDGE.side) to past the right side of a window 3840 px wide, and from as
// far over Contact's top as the field stands at the foot of the page to Contact's foot. Past `thin` across, which
// only a window wider than that shows, the field thins out to nothing at `to`.
// None is dealt in `clear`: where the title stands as Contact rests, and all it passes over from there to the foot
// of the page (WORDS.box). The field thins out toward it over `room` units. Between the two sides in `words`,
// where the title and the form stand all the way down the page, no star is lighter than copper and none has a
// core.
export const STARS = {
  cell: 256, tries: 0.0365, keep: 1.6, slope: 1.12, most: 420,
  clumps: [210, 90], drift: { at: [1000, 70], lean: -6, wide: 120 },
  from: [150, -280], to: [2300, 806], thin: 1900,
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
// How much of the field is left at a place, 0 to 1: none where the title stands and passes, none past the last
// of what is dealt, and thinning toward both.
const left = (x: number, y: number): number => {
  const [l, t, r, b] = STARS.clear, away = Math.hypot(Math.max(0, l - x, x - r), Math.max(0, t - y, y - b));
  return smooth(0, STARS.room, away) * smooth(STARS.to[0], STARS.thin, x);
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
// whoever deals them says how long to go on before the page has its turn (FarSky.tsx). `dealt` deals them all in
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

// Where words stand over the sky. The title stands over it as Contact rests, and from there to the foot of the
// page it rises over the sky by nine tenths of the foot's height: some 215 units on the screens the board is drawn
// for. `box` is all of that, in the board's units from the section's corner (its left, top, right and foot) with
// room round it, and there the nebula's picture is no lighter than `light`, as a lightness of 100 (the L* of CIE
// Lab; the page's ground is 1.3 and the stream's core 92), and no star is dealt (STARS.clear). For `under` units
// below it, where the title is on its last steps in, the picture is no lighter than `soft`. Between the title's
// and the form's sides (STARS.words) no star is lighter than `star`.
export const WORDS = { box: [780, -110, 1260, 212], light: 12, under: 60, soft: 22, star: 61 } as const;
// How light the sky may be where no words stand: the nebula, the planet and the moon at their lightest, and a
// star over the page's ground. The sky is as dark as the room behind Skills is at rest (Dec 10: he found it too
// bright), so the form and the pad are what the eye goes to. All of it is far dimmer than the stream.
export const LIGHT = { nebula: 30, planet: 38, moon: 45, star: 73 } as const;

// Where the sky ends. Its block begins at the top of Contact's section, and the sky comes out of the page's
// ground down the first `top` units of Contact: the ground's colour is whole at that edge and has gone by the end
// of them, by the steps in `ease` (how much of it lies there at nine even steps of the way). Both are the room's
// behind Skills (./room.ts, ENDS): how long its own top end is on the board, and its steps. So the two rooms come
// out of the dark the same way, evenly and on no line. At the foot of the section, where the site's foot begins,
// the sky goes back into the ground over the last `foot` units, by the same steps.
// At the left it ends before the far side's wall. The wall and the shelf were cut for a dark page: their left
// sides are soft, and over a lit sky a soft side is a blur. So there is no sky under them: the page's ground is
// whole from the left of the window to the first of `side`, in units from the section's corner, and the sky has
// come out of it by the second. That side is not straight. `lumps` are soft rounds of the ground laid along it:
// where the middle of each stands, across and down from the section's corner, and how far it reaches either way
// and up and down. A lump is the ground whole at its middle and nothing at its rim, so where one lies the sky
// comes out of the ground further right and over a longer way, and between two of them sooner. None reaches
// further than `reach` units from the section's corner. They are part of the block and go with the page, so the
// moon and the stars are passed behind them at their own paces.
// The far side's dust (./cliff.ts) is soft all over and lies where the nebula is lightest, so it is not drawn
// while the sky is seen (FarSky.module.css); without the sky it is there as before.
export const EDGE = {
  top: Math.round((ENDS.top.clear - ENDS.top.ground) * ROOM.unit), ease: ENDS.ease, foot: 100, side: [150, 215], reach: 300,
  lumps: [
    [158, -72, 140, 82], [164, 142, 134, 86], [150, 285, 95, 75], [166, 430, 130, 100], [152, 590, 90, 70], [160, 715, 125, 90],
  ],
} as const;

// At the right the nebula's picture ends past the board, further out than the right side of a window as wide as
// the board at its largest: his MacBook's screen and his monitor at 1440p never show that end. A wider window
// does, and there the picture dies into the ground over a few units, straight down, which reads as the side of a
// picture. So in such a window the cloud thins out over a long way before it: one more sheet of the ground, in
// the nebula's own layer and under the stars, clear at its left, its right side the picture's. It is `rate` times
// as wide as the window reaches past `from` (units from the section's corner: the right side of a window 2560 px
// wide stands at 1509), and `most` units at most. So it is 0 wide in every window that shows nothing of the end,
// and at its widest before the end comes into one.
export const THIN = { from: 1510, rate: 5, most: 330 } as const;
