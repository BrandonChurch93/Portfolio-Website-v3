import type { RockName } from './debris';

// The planet broke, and its pieces hang in the dark all the way down the home page. They are pictures of the hero's
// own rock (./debris.ts) that the browser moves as the page scrolls, at four depths (src/components/Hung.tsx):
//   deep   the smallest and the faintest, passed the most slowly;
//   far    small and dim, passed more slowly than the page;
//   near   large and dark, at the screen's edges only, passed faster than the page;
//   close  the largest, most of it out of the frame, in a gap between two sections only, passed the fastest.
// The page itself, with the hero's live field, is the depth between far and near and is not moved. What reads as
// depth is the grading: a piece's pace, its size and its light go together, and where three depths are on the
// screen at once they pass one another. Nothing here follows the pointer, and nothing is read from the stream: no
// piece hangs where the stream runs or where the page has anything to show, and all of them lie under the
// stream's own drawing. This file imports nothing but the list of rocks.

// How fast a depth goes by against the page (1 is the page's own pace), and how much of its picture's light it
// keeps: the deeper a piece hangs the fainter it is.
export const LAYERS = {
  deep: { pace: 0.65, dim: 0.45 },
  far: { pace: 0.85, dim: 0.7 },
  near: { pace: 1.2, dim: 1 },
  close: { pace: 1.45, dim: 1 },
} as const;
export type LayerName = keyof typeof LAYERS;

// How far past each edge of the screen a piece's pass begins and ends, as a share of the screen's height
// (Hung.module.css has the same number, as view(block -30%) and as 80vh). A deep piece gains about 0.27 of a
// screen on the page before it comes into sight, so with this reach it is at its pace by then.
export const REACH = 0.3;

// Where a piece is measured from: the top of Work (the fall under the first screen and the open room over Work's
// title), the top of Skills or the top of Contact.
export type Anchor = 'work' | 'skills' | 'contact';

// One piece: x from the board's middle and y from its anchor, to the piece's middle; w its width. On a screen wide
// enough for the board the three are in the board's units (1460 to the board's width). `side` marks a near piece
// that hangs beside a section and not in the gap between two, and any piece whose pass takes it along a section's
// side: on a screen under 1280 px wide the margins are too narrow for it to stand clear of the page, and it is not
// shown (Hung.module.css).
export interface Hung { id: string; layer: LayerName; rock: RockName; at: Anchor; x: number; y: number; w: number; turn?: number; flip?: boolean; side?: boolean }

const hung = (layer: LayerName) => (id: string, rock: RockName, at: Anchor, x: number, y: number, w: number, turn = 0, flip = false, side = false): Hung => ({ id, layer, rock, at, x, y, w, turn, flip, side });
// A deep piece is one of the small rocks, drawn small. A near or a close one is drawn large, so it takes a picture
// that has the pixels for it, `pair` or `slab`: a smaller one would be drawn at up to 1.7 times its own size on a
// screen 2560 px wide at scale 2, and go soft.
const deep = hung('deep'), far = hung('far'), near = hung('near'), close = hung('close');

// A screen wide enough for the board (1100 px and wider). A narrower one has no list: under the hero's own fall
// (FALL in src/components/lab/HeroLab.tsx) its page is one column of words and pictures from edge to edge with
// the stream down both sides, and the one open place, between Work's last button and the desk, is where the
// stream's sparks fall.
export const WIDE: readonly Hung[] = [
  // The fall under the first screen, from where the hero's own field thins out down to Work's title. The far
  // pieces hang at both sides of the stream and well clear of it, and none so low that it could come down on the
  // title or on the stream's way round it; the two near ones hang at the screen's edges, half out of it. The same
  // rock is never used twice on one side, and where it is used twice it is mirrored and turned.
  far('f1', 'wedge', 'work', -520, 30, 72, 12),
  far('f2', 'block', 'work', 545, -10, 82, -8, true),
  far('f3', 'chip', 'work', -315, 120, 54, 20),
  far('f4', 'flake', 'work', 335, 150, 62, -14),
  far('f5', 'tooth', 'work', -535, 215, 50, 8, true),
  far('f6', 'wedge', 'work', 640, 190, 68, -112, true),
  far('f7', 'flake', 'work', -430, 175, 48, 150, true),
  far('f8', 'chip', 'work', 455, 60, 52, -96),
  near('n1', 'pair', 'work', -775, 150, 389, 0),
  near('n2', 'slab', 'work', 700, 20, 150, -10, true),

  // Between Work and Skills, where the stream leaves Work's rail by the middle and bears left for the desk: the
  // open dark at its right, and the corner at its left over the desk's far end. Four depths pass here at once: the
  // far pieces at both sides, a near slab at the left edge, well above where the stream comes down on the desk,
  // and at the right edge the one close piece, most of it out of the frame, with a deep one below it
  // that it passes on its way up.
  far('g1', 'tooth', 'skills', 330, 172, 56, -24),
  far('g2', 'wedge', 'skills', 520, 232, 64, 64, true),
  far('g3', 'chip', 'skills', -440, 172, 58, -150, true),
  far('g4', 'block', 'skills', -548, 240, 60, 14),
  near('m1', 'slab', 'skills', -742, 200, 118, -32, true),
  close('c1', 'pair', 'skills', 845, 250, 389, -14, true, true),

  // Beside Skills: the stream falls down the rows' left, so only the right margin is hung, and all of it in the
  // one column that is clear of the desk and of the rows from top to bottom. Down it the depths take turns, deep,
  // far, deep, near, so that any screen of it holds three and each is seen to go by at its own pace.
  deep('d1', 'flake', 'skills', 706, 640, 36, 40, true),
  far('g5', 'flake', 'skills', 672, 940, 50, 70),
  deep('d2', 'chip', 'skills', 704, 1210, 34, -60, true),
  near('m2', 'pair', 'skills', 792, 1470, 280, -18, true, true),

  // Nothing hangs beside About: that section is left as it is.

  // Between About and Contact, at the right of where the stream comes out from behind him, and on down the
  // right margin beside the form. A near pair hangs at the right edge and a deep piece further down the margin,
  // each low enough in the gap that no step of its pass brings it up beside him: a slow piece is ahead of its
  // place as it comes into sight, by about a quarter of a screen, and a fast one as it leaves.
  far('g7', 'flake', 'contact', 250, 216, 60, 105),
  far('g8', 'tooth', 'contact', 480, 196, 52, 172, true),
  deep('d3', 'wedge', 'contact', 690, 460, 38, -35),
  near('m5', 'pair', 'contact', 770, 260, 170, 160),
  far('g9', 'chip', 'contact', 673, 504, 50, 40),
  near('m4', 'slab', 'contact', 745, 800, 104, -128, true, true),
];
