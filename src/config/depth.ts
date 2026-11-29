import { ROCKS, type RockName } from './debris';

// A TRIAL, behind ?depth= in the address and not for a visitor (BRIEF.md, "Debris, added in two places and held
// back in six" held the desktop's falls back; this is the drawn proposal that asks him to rule on it again).
// Depth on a desktop as three layers of the planet's own pieces, as pictures the browser moves:
//   far   small and dim, behind everything on the page, passed more slowly than the page;
//   mid   at the stream's own depth, moving with the page, dark until the stream's leading end goes by;
//   near  large and dark, at the screen's edges only, passed faster than the page.
// Lengths are in the board's units (1460 to the board's width). This file imports nothing but the list of rocks.

// How fast a layer goes by against the page (1 is the page's own pace), how far the pointer shifts it at the
// screen's edge, in CSS pixels, and how much of its picture's light it keeps: a far piece is fainter, and a near one
// is darker, since it hangs in front of the stream's light and is seen against it.
export const LAYERS = {
  far: { pace: 0.82, lean: 5, dim: 0.6 },
  mid: { pace: 1, lean: 0, dim: 1 },
  near: { pace: 1.28, lean: 18, dim: 0.62 },
} as const;
export type LayerName = keyof typeof LAYERS;

// The pieces the stream lights: the iPad world's own pictures of them dark, and the same with the stream's share
// of the light raised, as for a piece hung nearer the stream (cut by a script from public/media/world). `side` is
// the side of the stream it hung on when its picture was taken: hung on the other side it is turned over, so its
// lit faces look at the stream.
export const LIT = {
  l1: { file: '/media/depth/lit-01', w: 163, h: 133, side: 1 },
  l2: { file: '/media/depth/lit-02', w: 121, h: 148, side: -1 },
  l3: { file: '/media/depth/lit-03', w: 114, h: 111, side: -1 },
  l4: { file: '/media/depth/lit-04', w: 107, h: 105, side: -1 },
  l5: { file: '/media/depth/lit-05', w: 94, h: 97, side: -1 },
  l6: { file: '/media/depth/lit-06', w: 85, h: 71, side: -1 },
} as const;
export type LitName = keyof typeof LIT;

// Where a piece is measured from: the top of Work (the hero's field and the open room over Work's title), the
// top of Skills (the fall from Work to the desk) or the top of Contact (the fall from About to the pad).
export type Anchor = 'work' | 'skills' | 'contact';

// One piece: x from the board's middle and y from its anchor, to the piece's middle; w its width. `s` is the least
// strength it hangs at: 1 a light hand, 2 the middle, 3 the full one.
export interface Hung { id: string; layer: LayerName; rock?: RockName; lit?: LitName; at: Anchor; x: number; y: number; w: number; s: 1 | 2 | 3; turn?: number; flip?: boolean }

// 1728 CSS pixels to 1460 units on his MacBook's screen: the places below were laid out there, in pixels of the
// page, and are kept in units.
const K = 1460 / 1728, WORK = 2424, SKILLS = 4787, CONTACT = 8203;
const u = (n: number): number => Math.round(n * K * 10) / 10;
const far = (id: string, rock: RockName, at: Anchor, top: number, x: number, y: number, w: number, turn = 0, flip = false): Hung => ({ id, layer: 'far', rock, at, x: u(x - 864), y: u(y - top), w: u(w), s: 1, turn, flip });
const mid = (id: string, lit: LitName, at: Anchor, top: number, x: number, y: number, s: 2 | 3, turn = 0): Hung => ({ id, layer: 'mid', lit, at, x: u(x - 864), y: u(y - top), w: u(LIT[lit].w / 2), s, turn });
const near = (id: string, rock: RockName, at: Anchor, top: number, x: number, y: number, w: number, turn = 0, flip = false): Hung => ({ id, layer: 'near', rock, at, x: u(x - 864), y: u(y - top), w: u(w), s: 3, turn, flip });

export const HUNG: readonly Hung[] = [
  // The open room before Work: the far pieces begin where the hero's own field has thinned out, and none of
  // them hangs over a piece of it.
  far('f1', 'wedge', 'work', WORK, 250, 2430, 46, 12),
  far('f2', 'block', 'work', WORK, 1505, 2405, 52, -8, true),
  far('f3', 'chip', 'work', WORK, 585, 2575, 34, 20),
  far('f4', 'flake', 'work', WORK, 1235, 2590, 40, -14),
  far('f5', 'tooth', 'work', WORK, 120, 2665, 30, 8, true),
  far('f6', 'wedge', 'work', WORK, 1590, 2640, 44, -22, true),
  far('f7', 'flake', 'work', WORK, 400, 2790, 30, 30, true),
  far('f8', 'chip', 'work', WORK, 1370, 2810, 34, -6),
  mid('m1', 'l1', 'work', WORK, 640, 2480, 3),
  mid('m2', 'l3', 'work', WORK, 1075, 2570, 3, 10),
  mid('m3', 'l5', 'work', WORK, 705, 2740, 3, -12),
  mid('m4', 'l6', 'work', WORK, 1015, 2370, 3, 6),
  near('n1', 'pair', 'work', WORK, -40, 2330, 460, 0),
  near('n2', 'slab', 'work', WORK, 1700, 2540, 170, -10, true),
  // From Work down to the desk.
  far('f9', 'block', 'skills', SKILLS, 1330, 4965, 42, 14),
  far('f10', 'tooth', 'skills', SKILLS, 1560, 5080, 28, -10),
  far('f11', 'wedge', 'skills', SKILLS, 300, 4975, 44, -18, true),
  far('f12', 'flake', 'skills', SKILLS, 180, 5120, 30, 10),
  mid('m5', 'l2', 'skills', SKILLS, 1010, 4930, 2, -6),
  mid('m6', 'l4', 'skills', SKILLS, 690, 4960, 2, 8),
  mid('m7', 'l1', 'skills', SKILLS, 965, 5160, 2, 14),
  mid('m8', 'l3', 'skills', SKILLS, 470, 5140, 2, -10),
  near('n3', 'slab', 'skills', SKILLS, 1722, 5120, 190, 8),
  // From About down to the pad.
  far('f13', 'block', 'contact', CONTACT, 1420, 8300, 46, -12, true),
  far('f14', 'wedge', 'contact', CONTACT, 1620, 8540, 36, 18),
  far('f15', 'chip', 'contact', CONTACT, 1150, 8590, 30, -20),
  far('f16', 'flake', 'contact', CONTACT, 380, 8210, 40, 8, true),
  far('f17', 'tooth', 'contact', CONTACT, 120, 8330, 26, -8),
  mid('m9', 'l1', 'contact', CONTACT, 1010, 8330, 2, -8),
  mid('m10', 'l3', 'contact', CONTACT, 590, 8250, 2, 12),
  mid('m11', 'l5', 'contact', CONTACT, 960, 8560, 2, 4),
  mid('m12', 'l6', 'contact', CONTACT, 1240, 8470, 2, -16),
  near('n4', 'pair', 'contact', CONTACT, 1760, 8420, 420, 0, true),
];

// Beside the board, on a screen wider than the board's 2400 CSS pixels: a column of pieces in each blank band, down
// the whole page. y is a share of the page's height, across is a share of the band from the board's edge outward,
// w is in units and never more than nine tenths of the band.
export interface Banded { id: string; layer: 'far' | 'near'; rock: RockName; side: -1 | 1; y: number; across: number; w: number; s: 1 | 2 | 3; turn?: number; flip?: boolean }
export const BANDS: readonly Banded[] = [
  { id: 'b1', layer: 'far', rock: 'wedge', side: -1, y: 0.17, across: 0.5, w: 30, s: 1, turn: 14 },
  { id: 'b2', layer: 'far', rock: 'chip', side: 1, y: 0.21, across: 0.45, w: 26, s: 1, turn: -10 },
  { id: 'b3', layer: 'near', rock: 'slab', side: -1, y: 0.265, across: 0.55, w: 110, s: 3, turn: -6 },
  { id: 'b4', layer: 'far', rock: 'flake', side: 1, y: 0.33, across: 0.6, w: 28, s: 1, turn: 22, flip: true },
  { id: 'b5', layer: 'far', rock: 'tooth', side: -1, y: 0.41, across: 0.4, w: 20, s: 1 },
  { id: 'b6', layer: 'near', rock: 'block', side: 1, y: 0.46, across: 0.5, w: 96, s: 3, turn: 12, flip: true },
  { id: 'b7', layer: 'far', rock: 'block', side: -1, y: 0.53, across: 0.55, w: 32, s: 1, turn: -16 },
  { id: 'b8', layer: 'far', rock: 'wedge', side: 1, y: 0.6, across: 0.5, w: 28, s: 1, turn: 8, flip: true },
  { id: 'b9', layer: 'far', rock: 'chip', side: -1, y: 0.62, across: 0.45, w: 24, s: 1, turn: 30 },
  { id: 'b10', layer: 'near', rock: 'slab', side: 1, y: 0.845, across: 0.55, w: 110, s: 3, turn: 6, flip: true },
  { id: 'b11', layer: 'far', rock: 'flake', side: -1, y: 0.8, across: 0.5, w: 30, s: 1, turn: -24 },
  { id: 'b12', layer: 'far', rock: 'tooth', side: 1, y: 0.9, across: 0.4, w: 20, s: 1, turn: 10 },
];

export const STRENGTHS = { light: 1, mid: 2, full: 3 } as const;
export type Strength = keyof typeof STRENGTHS;
export const picture = (p: { rock?: RockName; lit?: LitName }): { w: number; h: number } => (p.lit ? LIT[p.lit] : ROCKS[p.rock ?? 'chip']);
