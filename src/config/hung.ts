import type { RockName } from './debris';

// The planet broke, and its pieces hang in the dark all the way down the home page. They are pictures of the hero's
// own rock (./debris.ts) that the browser moves as the page scrolls, at two depths (src/components/Hung.tsx):
//   far   small and dim, behind everything on the page, passed more slowly than the page;
//   near  large and dark, at the screen's edges only, passed faster than the page.
// The page itself, with the hero's live field, is the depth between them and is not moved. Nothing here follows the
// pointer, and nothing is read from the stream: no piece hangs where the stream runs, the far ones lie under the
// whole page and the near ones under the stream's own drawing. This file imports nothing but the list of rocks.

// How fast a layer goes by against the page (1 is the page's own pace), and how much of its picture's light it
// keeps: a far piece is fainter.
export const LAYERS = {
  far: { pace: 0.85, dim: 0.7 },
  near: { pace: 1.2, dim: 1 },
} as const;
export type LayerName = keyof typeof LAYERS;

// Where a piece is measured from: the top of Work (the fall under the first screen and the open room over Work's
// title), the top of Skills or the top of Contact.
export type Anchor = 'work' | 'skills' | 'contact';

// One piece: x from the board's middle and y from its anchor, to the piece's middle; w its width. On a screen wide
// enough for the board the three are in the board's units (1460 to the board's width).
export interface Hung { id: string; layer: LayerName; rock: RockName; at: Anchor; x: number; y: number; w: number; turn?: number; flip?: boolean }

const far = (id: string, rock: RockName, at: Anchor, x: number, y: number, w: number, turn = 0, flip = false): Hung => ({ id, layer: 'far', rock, at, x, y, w, turn, flip });
const near = (id: string, rock: RockName, at: Anchor, x: number, y: number, w: number, turn = 0, flip = false): Hung => ({ id, layer: 'near', rock, at, x, y, w, turn, flip });

// A screen wide enough for the board (1100 px and wider).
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
];
