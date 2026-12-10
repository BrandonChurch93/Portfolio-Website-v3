// The sky behind the far side of Contact (src/components/FarSky.tsx, Dec 9): a nebula and stars, with a moon at the
// upper left and a ringed planet at the upper right. It stands far behind the rock the pad stands on (./cliff.ts)
// and under everything else of Contact: the rock, the pad, the stream, the title and the form are drawn over it.
// It is the picture he chose for this room, held to the site's own colours: copper, bronze and gold on the page's
// ground, with no white in it, and all of it dimmer than the stream.
// It is not one flat picture. The nebula with its stars, the planet and the moon are each a layer, and each goes
// by at a pace of its own as the page is scrolled, the sky the slowest of all that is passed on the page. The moon
// and the planet can each be taken out by one switch here, and the sky is whole without them.
// Nothing of it glows, nothing of it follows the pointer, and nothing is read from the stream. It is built only
// where the far side is: on the home page's wide board, for a computer with a fine pointer that draws the live pad.
import { CONTACT } from '../contact/board';

// Where a thing stands is counted in the board's units (src/contact/board.ts), across and down from the top left
// corner of Contact's section, and is where it stands as Contact rests: with the foot of the section on the foot
// of the window, the screen that holds the title, the form, the rocket and the stone.
//
// How a layer goes by. pace: how fast it goes against the page (1 is the page's own pace; the slowest cut of the
// far side, the dust, keeps 0.65). stays: whether it holds against the page once Contact rests. One that does not
// goes on at its pace to the foot of the page, as the far side's cuts do: the page still has its foot's height to
// go from there, and a layer that held would be carried up with the page by as much, most of the moon out of the
// top of the window. With reduced motion every layer stands where it does as Contact rests and goes with the page.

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
//   planet  the ringed planet, at the upper right: past the title's last letter and over the form's right
//           corner, clear of both as Contact rests. It is the nearest of the sky and goes by the fastest: from
//           there to the foot of the page it falls behind the title by a fifth of the foot's height and no more,
//           so it never comes down beside the form. `at`, w and h are where it rests and how large it is in a
//           window tall enough to hold it whole there at the foot of the page. In a shorter one it rests where
//           the top of the window never cuts it there: it is whole in the window by then, or wholly out of it
//           (scripts/check-sky.mjs keeps that, and its room);
//   moon    the moon, behind the wall and the tower, lit from the right. The top of the window cuts it as Contact
//           rests, and its dark left side stands where the sky has gone into the ground (EDGE.side).
export const BODIES = [
  { name: 'planet', on: true, at: [1323, -46], w: 119, h: 89.9, pace: 0.8, stays: false, follows: true, px: { sharp: [392, 296], plain: [196, 148] } },
  { name: 'moon', on: true, at: [48, -175], w: 422, h: 422, pace: 0.35, stays: false, follows: false, px: { sharp: [1024, 1024], plain: [512, 512] } },
] as const;

// Where a body that follows the window rests, and how large it is there. A window is seldom tall enough for all
// of Contact, the site's foot under it and a planet over it, and a planet that kept one place on the board would
// be cut by the top of some window: as Contact rests, or at the foot of the page. So its place is worked out from
// three lengths, all in the board's units:
//   over   how far the top of the window stands over the section's corner as Contact rests (less than nothing in
//          a window shorter than the section);
//   foot   how far the page has still to go from there to its foot;
//   right  how far the right side of the window stands from the section's corner;
// and from its pace, which is 1 for a visitor who asked for less motion: it goes with the page then. What comes
// back is its box as Contact rests: how far its left side and its top stand from the section's corner, and how
// wide and how tall it is. In this order:
//   1. where `at` leaves it whole in the window at the foot of the page, it rests there, as large as w and h;
//   2. if not, it is whole at the foot of the page all the same, hard under the top of the window there, and as
//      Contact rests it stands lower by as much as it goes by on the way. It keeps its column or stands further
//      right, as far as the right side of the window lets it, and is as large as its room from the title and
//      from the form allows: w and h at the most, and never smaller than `least` units wide;
//   3. where that would take a smaller one, it is `least` units wide, is wholly out of the window by the foot of
//      the page and whole in it as Contact rests. It rests under the band the head of the page stands on when it
//      comes back (SiteNav.module.css), as far as that leaves it out at the foot of the page and no nearer the
//      title or the form than `rest`;
//   4. in a window too short for that it rests over the top of the window, out of sight, and is seen on the way in.
// In each of them its right side keeps `side` units from the right side of the window: where its column would
// bring it nearer, it stands as far left of its column as that takes.
// edge: how far inside the window counts as whole, and how far outside it as out. head: how tall the head's band
// is. rest, way: how near the title and the form it may come, as Contact rests and on the way to the foot of the
// page. The title's seven letters are no wider than `title` times its size.
export const SEAT = { edge: 4, head: 66, rest: 95, way: 72, title: 5.5, least: 110.5, side: 34 } as const;
type Body = (typeof BODIES)[number];
export interface Seat { x: number; y: number; w: number; h: number }
// The right end of the title and of the form, how far down the top of each stands, and whether a body may come
// down beside it: beside the title, which stands hard under the top of a short window at the foot of the page,
// and never beside the form.
const words = (): readonly (readonly [number, number, boolean])[] => {
  const { title, plate } = CONTACT;
  return [[title.l + SEAT.title * title.size, title.t, true], [plate.l + plate.w, plate.t, false]];
};
// How low a body `h` tall may rest with its left side at `x` and keep `room` from the title and from the form,
// when it falls `fall` further from there. It stands over them, at the title's right end or past it.
const lowest = (x: number, h: number, room: number, fall: number): number => {
  const over = ([right, top]: readonly [number, number, boolean]): number => {
    const across = Math.max(0, x - right);
    return across >= room ? Infinity : top - Math.sqrt(room * room - across * across);
  };
  return Math.min(...words().map(over)) - h - fall;
};
// How far right the left side of a body has to stand to keep `room` from the title and from the form, when its
// foot stands `foot` down: no further than their right ends where it is `room` over them, `room` past the title
// where it has come down beside it, and nowhere where it would come down beside the form.
const past = (foot: number, room: number): number => Math.max(...words().map(([right, top, beside]) => {
  const up = top - foot;
  return up >= room ? right : up > 0 ? right + Math.sqrt(room * room - up * up) : beside ? right + room : Infinity;
}));
export const seat = (body: Body, over: number, foot: number, right: number, pace: number = body.pace): Seat => {
  const [x, y] = body.at, { edge, head, rest, way, least, side } = SEAT, tall = body.h / body.w;
  // Its column, for a body so wide: its own, or as far left of it as keeps `side` from the right side of the window.
  const column = (w: number): number => Math.min(x, right - side - w);
  // The top of the window, down from the section's corner: as Contact rests, and at the foot of the page as the
  // body has it, which by then has fallen behind the page.
  const top = -over, end = top + pace * foot, fall = (1 - pace) * foot;
  if (y >= end + edge) return { x: column(body.w), y, w: body.w, h: body.h };
  // Whole at the foot of the page: its top `edge` under the top of the window there. Its left side, for a body so
  // wide: its column, or as far past it as keeps its room as Contact rests and at the foot of the page.
  const down = end + edge;
  const left = (w: number): number => Math.max(column(w), past(down + w * tall, rest), past(down + w * tall + fall, way));
  const fits = (w: number): boolean => left(w) + w <= right - side;
  if (fits(least)) {
    let w: number = least, most: number = body.w;
    if (fits(most)) w = most;
    else for (let n = 0; n < 24; n++) { const mid = (w + most) / 2; if (fits(mid)) w = mid; else most = mid; }
    return { x: left(w), y: down, w, h: w * tall };
  }
  // Out of the window by the foot of the page, and `least` wide.
  const h = least * tall, across = column(least);
  const far = lowest(across, h, way, fall), calm = Math.min(lowest(across, h, rest, 0), far);
  const at = Math.max(top + edge, Math.min(Math.max(y, Math.min(top + head + edge, calm)), end - h - edge));
  return { x: across, y: at <= far ? at : Math.min(y, top - h - edge), w: least, h };
};

// The stars are dealt by code and are the same every time. A star is a plain disc of one of the site's own
// colours (./palette.ts), none of them white: no halo and no strength of its own. A disc smaller than a pixel is
// drawn as faint as it is small, so the many faint stars are the many small ones. Sizes are radii in the board's
// units. rare: how fast stars grow rarer as they grow: the share of them over a size falls as that size to this
// power.
//   many   the small ones, bronze and copper (`copper` is the share that is copper). They are dealt over two small
//          fields, `count` in each, and each field is laid again and again over the whole sky. The two fields
//          are not one size, so the two never fall together the same way twice in a window and no repeat is seen;
//   few    the large ones, copper and copper-light (`light` is the share that is the lighter). They are dealt over
//          one field as wide as the board with its corner at the section's, laid again at each side and above,
//          which is as far as the sky is ever seen;
//   glints the largest, sixteen of them, each set by hand: where it stands, its radius, how far its glint reaches from
//          its middle, and its colour. A glint is four thin points, across and up and down, drawn with the disc
//          as one plain shape of the one colour: no blur and no halo. `thin` is how thick a point is where it
//          leaves the middle, as a share of the radius. None stands between the two sides in `words`, so none is
//          ever behind the title or the form, and none behind the moon or where the planet rests. Five of them
//          stand where only a wider or a taller window than 1728 by 1117 shows the sky.
// None is drawn inside `clear`, where the title stands as Contact rests: its left, top, right and foot. Between
// the two sides in `words`, where the title and the form stand all the way down the page, no star is lighter than
// copper.
export const STARS = {
  many: [
    { seed: 1209, tile: [410, 370], count: 1200 },
    { seed: 1210, tile: [330, 430], count: 1110 },
  ],
  r: [0.26, 0.85], rare: 2.2, copper: 0.4,
  few: { seed: 1211, tile: [1460, 1100], count: 320, r: [0.85, 1.8], rare: 2.4, light: 0.7 },
  glints: [
    { at: [524, -94], r: 3.9, reach: 19.5, hue: 'copper-light' },
    { at: [583, 62], r: 2.85, reach: 11.25, hue: 'copper' },
    { at: [497, 136], r: 3.3, reach: 15, hue: 'copper-light' },
    { at: [741, -58], r: 3.3, reach: 15, hue: 'copper-light' },
    { at: [752, 66], r: 2.85, reach: 11.25, hue: 'copper' },
    { at: [1404, 318], r: 3.6, reach: 17.25, hue: 'copper-light' },
    { at: [1431, 566], r: 2.85, reach: 11.25, hue: 'copper' },
    { at: [1566, -52], r: 3.3, reach: 15, hue: 'copper-light' },
    { at: [1712, 214], r: 3.9, reach: 19.5, hue: 'copper-light' },
    { at: [556, -252], r: 3.3, reach: 15, hue: 'copper' },
    { at: [716, 322], r: 3.3, reach: 15, hue: 'copper-light' },
    { at: [534, 286], r: 2.85, reach: 11.25, hue: 'copper-light' },
    { at: [742, 520], r: 2.85, reach: 11.25, hue: 'copper' },
    { at: [1386, 694], r: 3.3, reach: 15, hue: 'copper-light' },
    { at: [1481, 432], r: 3.3, reach: 15, hue: 'copper' },
    { at: [1655, 470], r: 3.6, reach: 17.25, hue: 'copper-light' },
  ],
  thin: 0.38,
  clear: [780, 112, 1260, 212],
  words: [780, 1340],
} as const;

// Where words stand over the sky. The title stands over it as Contact rests, and from there to the foot of the
// page it rises over the sky by nine tenths of the foot's height: some 215 units on the screens the board is drawn
// for. `box` is all of that, in the board's units from the section's corner (its left, top, right and foot) with
// room round it, and there the nebula's picture is no lighter than `light`, as a lightness of 100 (the L* of CIE
// Lab; the page's ground is 1.3 and the stream's core 92). For `under` units below it, where the title is on its
// last steps in, the picture is no lighter than `soft`. Between the title's and the form's sides (STARS.words) no
// star is lighter than `star`.
export const WORDS = { box: [780, -110, 1260, 212], light: 18, under: 60, soft: 34, star: 61 } as const;
// How light the sky may be where no words stand: the nebula, the planet and the moon at their lightest, and a
// star over the page's ground. All of it is dimmer than the stream.
export const LIGHT = { nebula: 45, planet: 55, moon: 68, star: 73 } as const;

// Where the sky ends. Over the section the board keeps room for the stream to come in (ContactLab.module.css),
// and the sky's block begins at the top of that room: the sky comes out of the page's ground down the first `top`
// of the room, as a share of it, which ends over the moon. At the foot of the section, where the site's foot
// begins, it goes back into the ground over the last `foot` units.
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
  top: 0.5, foot: 100, side: [150, 215], reach: 300,
  lumps: [
    [160, -475, 138, 120], [150, -330, 85, 70], [168, -215, 124, 85], [158, -72, 140, 82], [164, 142, 134, 86],
    [150, 285, 95, 75], [166, 430, 130, 100], [152, 590, 90, 70], [160, 715, 125, 90],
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
