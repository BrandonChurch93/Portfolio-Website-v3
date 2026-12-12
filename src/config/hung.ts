import type { RockName } from './debris';

// The planet broke, and its pieces hang in the dark all the way down the home page. They are pictures of the hero's
// own rock (./debris.ts) that the browser moves as the page scrolls, at four depths (src/components/Hung.tsx):
//   deep   small and the faintest, passed the most slowly;
//   far    dim, passed more slowly than the page;
//   near   large and dark, passed faster than the page: whole on the screen in a fall between two sections, at
//          the screen's edge beside one;
//   close  the largest, most of it out of the frame, in a fall between two sections only, passed the fastest.
// The page itself, with the hero's live field, is the depth between far and near and is not moved. What reads as
// depth is the grading: a piece's pace, its size and its light go together, and in a fall a near piece hangs
// beside a far one, so that as the page scrolls the one is seen to pass the other. Nothing here follows the
// pointer, and nothing is read from the stream: no piece hangs where the stream runs or where the page has
// anything to show, and all of them lie under the stream's own drawing. This file imports nothing but the list of
// rocks.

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

// Where a piece is measured from: the top of Work (the fall under the first screen, down to where the quarry
// begins at Work's word, ./walls.ts), the top of Skills or the top of Contact.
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
// screen 2560 px wide at scale 2, and go soft. In a fall the far and the deep pieces are drawn as large as their
// pictures stay sharp at, so that each is seen to move.
const deep = hung('deep'), far = hung('far'), near = hung('near'), close = hung('close');

// A screen wide enough for the board (1100 px and wider). A narrower one has no list: under the hero's own fall
// (FALL in src/components/lab/HeroLab.tsx) its page is one column of words and pictures from edge to edge with
// the stream down both sides, and the one open place, between Work's last button and the desk, is where the
// stream's sparks fall.
export const WIDE: readonly Hung[] = [
  // The fall under the first screen. The planet's own debris, drawn with the planet, hangs down it to about 160
  // units over Work's top at the sides, and goes by at the page's pace; these hang under it, and over the quarry
  // at Work's sides (./walls.ts), which begins at Work's word and no higher (ruled Dec 10).
  // On Dec 8 he saw the rocks here on his own screen and no depth in them: eight far pieces went by at one pace
  // with the two near ones out at the edges, so no piece passed its neighbour. Now the depths hang side by side
  // at each side of the stream: at the right a far slab with the near pair, whole on the screen and the largest
  // thing on it; at the left a far block with a near slab. For every screen the page scrolls a near piece gains
  // about a third of a screen on the far one beside it, and both go by the debris over them, which is neither's
  // pace.
  // A piece is ahead of its place or behind it for as long as it is in sight, so each rests where the whole of
  // its pass is clear: under the planet's debris, which a far piece would show through; 280 units or more from
  // the middle, where the stream falls; over the quarry's upper end, which is 382 units under Work's top at the
  // least, for a piece that came down past it would lie on the quarry's stone; and the two far ones, within
  // reach of the stream's arms round the title (440 units either side, from 377 under Work's top), high enough
  // never to come down on them. No deep piece hangs here: one is behind its place by a quarter of the screen's
  // height and more as it leaves, and the two that hung here (a tooth and a chip) were carried down past the
  // quarry's upper end in every window; the quarry, slower than any piece, is the deepest thing in sight. No
  // close piece hangs here: its pass is longer than the room. No rock is used twice on one side.
  far('f1', 'slab', 'work', 400, 170, 130, 14, true),
  near('n1', 'pair', 'work', 590, 116, 240, -6, true),
  far('f2', 'block', 'work', -420, 176, 96, -10),
  near('n2', 'slab', 'work', -600, 170, 150, -12),

  // Between Work and Skills, where the stream leaves Work's rail by the middle and bears left for the desk: the
  // open dark at its right, and the corner at its left over the desk's far end. The same again, a far piece with
  // a near one beside it and whole on the screen, at each side: a block with a slab at the right, a wedge with a
  // slab at the left. The four hang under the rail and over the desk, 440 units apart, so all rest at about one
  // height, where no step of their pass brings them to either; no deep piece hangs here, for there is not the
  // room for its pass. At the right edge is the close piece, most of it out of the frame.
  far('g1', 'block', 'skills', 500, 195, 96, -24, true),
  near('m3', 'slab', 'skills', 375, 225, 150, -12, true),
  far('g2', 'wedge', 'skills', -450, 200, 82, 64, true),
  near('m1', 'slab', 'skills', -575, 220, 130, -32, true),
  close('c1', 'pair', 'skills', 860, 250, 389, -14, true, true),

  // Beside Skills: the stream falls down the rows' left, so only the right margin is hung, and all of it in the
  // one column that is clear of the desk and of the rows from top to bottom. Down it the depths take turns, deep,
  // far, deep, near, so that any screen of it holds three and each is seen to go by at its own pace. On a computer
  // the room behind the desk (./room.ts) is the depth there, a far wall and a fall that go by more slowly than the
  // desk, and the three small pieces are not hung where it stands (ROOMED, below); the near pair stays, low beside
  // the last rows and at the screen's edge.
  deep('d1', 'flake', 'skills', 706, 640, 36, 40, true),
  far('g5', 'flake', 'skills', 672, 940, 50, 70),
  deep('d2', 'chip', 'skills', 704, 1210, 34, -60, true),
  near('m2', 'pair', 'skills', 792, 1470, 280, -18, true, true),

  // Nothing hangs beside About: that section is left as it is.

  // Between About and Contact, at the right of where the stream comes out from behind him, and on down the
  // right margin beside the form. A near pair hangs at the right edge and a deep piece further down the margin,
  // each low enough in the gap that no step of its pass brings it up beside him: a slow piece is ahead of its
  // place as it comes into sight, by about a quarter of a screen, and a fast one as it leaves. On a computer the
  // night ridge behind Contact (./ridge.ts) is the depth there, and none of the six is hung where it stands (ROOMED).
  far('g7', 'flake', 'contact', 250, 216, 60, 105),
  far('g8', 'tooth', 'contact', 480, 196, 52, 172, true),
  deep('d3', 'wedge', 'contact', 690, 460, 38, -35),
  near('m5', 'pair', 'contact', 770, 260, 170, 160),
  far('g9', 'chip', 'contact', 673, 504, 50, 40),
  near('m4', 'slab', 'contact', 745, 800, 104, -128, true, true),
];

// The pieces a room stands in for. Where a room is built behind a section it is the depth there, sheets of rock
// that go by at these same paces, and the small pieces that hung in its place are not hung (src/components/
// Hung.tsx). A room stands only on a computer: a handheld laid out wide has none, and there these hang as they
// always did. `at` says whose room: the one behind Skills (./room.ts) or the night ridge behind Contact (./ridge.ts).
export const ROOMED: readonly string[] = ['d1', 'g5', 'd2', 'g7', 'g8', 'd3', 'm5', 'g9', 'm4'];

// The pieces the Crucible stands in for (./crucible.ts). The four that hang between Work and Skills rest where
// its piers end, and each would go by over a pier's foot. They are hung as ever and carry a mark (data-yields,
// src/components/Hung.tsx): while the page carries the stone's own mark they are not shown (Hung.module.css), and
// where no stone stands, or while it is down, they hang as they always did. The close piece at the right edge
// hangs clear of the stone's outer block and stays.
export const STONED: readonly string[] = ['g1', 'm3', 'g2', 'm1'];
