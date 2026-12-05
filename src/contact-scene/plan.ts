import { palette } from '../config/palette';

// The scene behind the Contact page's form, as data. The machine (./scene.ts) knows painted layers that can
// slide under a mouse, a sky it draws once, a light at the pointer and a still that stands until the layers are in. Which
// picture it shows is all here and in the files this names: where its things stand, what its sky is made of, where
// its light lands and how that light answers the form. Another picture is another plan and other files.
//
// The picture: copper dishes in dunes at night, each sending a soft ray of light toward a small star above the
// word.

export type Rgb = readonly [number, number, number];

// A painted layer: its file, the file with what the pointer's light adds to it, its box in the stage's units (x, y,
// wide, tall), and how far it slides under a mouse, as a share of the frame's width.
export interface Sprite {
  file: string;
  lit: string;
  box: readonly [number, number, number, number];
  slide: number;
}

export interface Sky {
  // The stage's row the far ground ends at, and the column the haze is brightest at.
  horizon: number;
  middle: number;
  // Each haze is brightest at the horizon. tall: the height, in the stage's units, it falls to about a third over.
  // wide: how far to the sides it reaches, in half widths of the stage.
  haze: readonly { color: Rgb; tall: number; wide: number }[];
  // Under the horizon the haze goes out: from so far under it, over so much more.
  sink: readonly [number, number];
}

export interface Cut {
  // The picture's own size. Every place below is in these units.
  stage: readonly [number, number];
  // The row that never rises out of the frame's top: the dishes' tops. And how far under the frame's top it
  // stays, in pixels: in a frame too short for the whole picture, the picture's foot is cut off.
  keep: number;
  head: number;
  still: string;
  plate: Sprite;
  dune: Sprite;
  sky: Sky;
  // Where the picture has its point of light: used where the form's block is not found.
  point: readonly [number, number];
  // Where each dish's feed is, which its ray rises from, and how strong that ray is beside the strongest.
  lands: readonly (readonly [number, number, number])[];
}

export const hexRgb = (hex: string): Rgb => [parseInt(hex.slice(1, 3), 16), parseInt(hex.slice(3, 5), 16), parseInt(hex.slice(5, 7), 16)];

const SKY: Sky = {
  horizon: 940,
  middle: 1376,
  haze: [
    { color: [148, 87, 38], tall: 97, wide: 2.05 },
    { color: [8.4, 4.7, 2.7], tall: 700, wide: 0.6 },
  ],
  sink: [80, 160],
};

// A phone held upright: the same dishes, the two groups brought together, the near dune larger under them.
const SKY_PHONE: Sky = {
  horizon: 1100,
  middle: 1030,
  haze: [
    { color: [148, 87, 38], tall: 97, wide: 2.74 },
    { color: [8.4, 4.7, 2.7], tall: 300, wide: 0.8 },
  ],
  sink: [80, 160],
};

export const SCENE = {
  dir: '/media/contact-scene',
  // The sky's darkest is the site's own ground.
  ground: hexRgb(palette.bg),
  // The layers are wider than the frame by this share at each side, and hang under its foot by the second, so a
  // layer that slides never shows a bare strip. No slide below may be greater than either.
  over: 0.01,
  sink: 0.006,
  // Whether the layers slide against each other under a mouse. They hold still: the pointer here is a light, and
  // the ground behind a form does not move with the hand that reaches for a field. The slide's own numbers below
  // are kept whole, so one word here brings it back.
  depth: false as boolean,
  // A layer slides up and down by this share of what it slides to the sides.
  lift: 0.5,
  // How fast the layers follow the pointer, and the light follows it: the share of the way left that is covered
  // in a second is 1 - e^-rate.
  ease: { depth: 6, light: 16 },
  // The sky slides least of all. The rays slide with the dishes they rise from.
  slide: { sky: 0.001 },
  // The pointer's light: its reach as a share of the frame's width, and the least and most that is, in pixels.
  reach: { share: 0.17, least: 150, most: 400 },
  // The stars: how many in a million square pixels of sky, their radius in pixels (least, most), how bright (least,
  // most), and the first number of the row they are dealt from. They thin out over the last pixels above the dishes.
  stars: { per: 95, size: [0.5, 1.5], bright: [0.2, 1], seed: 41, thin: 150 },
  // The point of light stands over the block's top, above it by a share of the frame's height or of its width,
  // whichever is less, held between a least and a most, and never nearer the frame's top than its edge. Where the
  // block begins close under the site's bar it stands between the two: so far down the room from the bar's foot
  // to the block's top (a half: its middle), and never higher.
  point: { rise: [0.055, 0.09], least: 22, most: 72, edge: 18, between: 0.5 },
  // The scene dies into the page's ground over its last pixels, so it meets the page's foot with no edge: so many
  // pixels, or this share of the frame's width where that is less.
  foot: { most: 120, share: 0.125 },
  // On a narrow screen the form's block would hide the dishes, so the frame is asked to keep more room under the
  // block there (./signal.ts hands it on): so many hundredths of the window's width. It is what the phone's
  // picture is tall from its dishes' tops to the frame's foot (49 in 100), less the room the frame keeps under the
  // block anyway (32 pixels), and a little over so the tops stand clear of the block's foot from 320 to 600 wide.
  under: 45,
  // How lit the dishes' feeds and the star stand at rest: 0 is a bare star and dark feeds, 1 is as lit as when a
  // message is on its way.
  rest: 0.6,
  // The rays. Every ray is the one picture, its narrow end on the dish's feed, turned toward the point. How far
  // toward the point a ray reaches at the most (a share of the way), how wide it is laid (a share of its length,
  // and at the least so much), and under what length there is none (a ray comes to its whole strength at twice
  // that): the last two in the small things' unit, a pixel on a laptop. How strong the picture is shown at rest
  // and when a message is on its way: its brightest part stands that share of the way from what is under it to
  // the palette's hot. A dish fainter than faint beside the strongest has no ray: the small far ones, whose rays
  // would stand side by side like a comb. And how clear of the form's block every ray stays, as a share of the
  // block's width: no ray's light is ever behind the word or the fields.
  rays: { file: 'ray.webp', reach: 0.56, spread: 0.16, least: 12, short: 24, faint: 0.73, rest: 0.09, lit: 0.3, clear: 0.03 },
  // How the light answers the form. A key: one dish's ray is so much brighter (more) while a soft light rises
  // along it, so long on its way (seconds), never sooner than gap after the one before, never more than most on
  // their way, with at most queue waiting. Sent: a light up every ray, the rays at their full light (lit) while
  // they rise, and when the light would have come to the point the star flares once and fades. Idle: with the
  // pointer at rest and nobody typing, one light of the array's own up one ray, so many seconds apart (least,
  // most). Null: none, and this picture has none: nothing moves behind a form that nobody asked to move.
  script: {
    typed: { run: 1.2, gap: 0.12, most: 1, queue: 1, more: 1 },
    sent: { run: 1.05, spread: 0.14, lit: 1, fade: 1.3, rise: 0.14, flare: 1.7 },
    idle: null as { every: readonly [number, number]; run: number; more: number } | null,
    // The light that rises along a ray: how long it is beside the ray's width, how small it leaves the feed (a
    // share of its full size), over what share of its way it comes up and from what share it dissolves, and how
    // strong it is for a key, for a message and for the array's own.
    glow: { long: 2.2, small: 0.5, rise: 0.2, hold: 0.4, key: 0.5, all: 0.8, own: 0.3 },
  },
  cuts: {
    desk: {
      stage: [2752, 1536],
      keep: 540,
      head: 24,
      still: 'still.webp',
      plate: { file: 'plate.webp', lit: 'plate-lit.webp', box: [0, 577, 2752, 846], slide: 0.003 },
      dune: { file: 'dune.webp', lit: 'dune-lit.webp', box: [0, 1134, 2752, 402], slide: 0.008 },
      sky: SKY,
      point: [1375, 88],
      lands: [
        [2416, 751, 1], [2125, 812, 0.85], [1961, 843, 0.75], [1849, 856, 0.72], [1783, 871, 0.72], [1727, 881, 0.68], [1702, 886, 0.55],
        [1050, 886, 0.55], [1022, 887, 0.66], [967, 872, 0.7], [901, 857, 0.72], [790, 843, 0.74], [626, 812, 0.84], [337, 750, 1],
      ],
    },
    phone: {
      stage: [2060, 1743],
      keep: 700,
      head: 24,
      still: 'phone-still.webp',
      plate: { file: 'phone-plate.webp', lit: 'phone-plate-lit.webp', box: [0, 737, 2060, 846], slide: 0.003 },
      dune: { file: 'phone-dune.webp', lit: 'phone-dune-lit.webp', box: [0, 1100, 2060, 643], slide: 0.008 },
      sky: SKY_PHONE,
      point: [1030, 260],
      lands: [
        [1874, 911, 1], [1583, 972, 0.85], [1419, 1003, 0.75], [1307, 1016, 0.72], [1241, 1031, 0.72], [1185, 1041, 0.68], [1160, 1046, 0.55],
        [900, 1046, 0.55], [872, 1047, 0.66], [817, 1032, 0.7], [751, 1017, 0.72], [640, 1003, 0.74], [476, 972, 0.84], [187, 910, 1],
      ],
    },
  } satisfies Record<string, Cut>,
} as const;

export type CutName = keyof typeof SCENE.cuts;
