// The hero's world as pictures, for an iPad laid out wide (BRIEF.md, Open 36, his ruling of Nov 21): the planet as
// one picture, what broke away as many, each family of pieces a picture of its own that drifts as the live family
// does, and the stream's light on them as a second set that is uncovered as far as the stream has run.
// scripts/world/picture.mjs takes them from the live piece and writes them with this list of what is where
// (npm run picture). This file imports nothing, so the script reads it as it is.

export const PICTURE = {
  // Where the files are, under public.
  dir: '/media/world',
  planet: 'planet.webp',
  page: (i: number): string => `debris-${i + 1}.webp`,
  layers: 'layers.json',
  // The page a planet taken again by itself (npm run picture -- --only planet) puts what the stream lights of it on:
  // the rock under the core, the neck of light and the shards that ride it. The pages above are then left as they are.
  lit: 'lit.webp',
  // The world as picture 10 draws it (?look=d): where its files are, all of them. What broke away is the same in
  // both looks but is cut against the planet that hides it, and the two planets do not hide the same of it, so that
  // look has pages of its own. `bare` is its planet without the falling sand, which nothing asks for: it is there
  // to judge a moving sand over a still planet by. `riding` is how many shards ride its neck at once: each wears a
  // picture of one shard alone, where the other look's pictures hold several, so it takes more of them to be as
  // fine a scatter.
  drawn: { dir: '/media/world-d', bare: 'planet-no-sand.webp', riding: 48 },
  // How many of a file's pixels a unit of the board gets, and the moment on the clock the pictures are taken at.
  scale: 2,
  t: 9,
  // The most a page of pieces is across and down, in its pixels, and the clear room round each piece on it.
  most: 2048,
  gutter: 2,
  // How good each file is, 0 to 1.
  quality: { planet: 0.86, page: 0.9 },
  // How far the stream has to have run, in units, for the pictures taken with its light on to be of all of it.
  run: 1400,
  // Into how many depths a family is cut where a piece's drift turns on how far back it is.
  slabs: { ring: 2, whirl: 4, dust: 3 },
  // Cuts of one group nearer one another than this many units share a layer in the page.
  near: 70,
  // The neck of light under the core, cut from the planet with the stream's light on it: how bright a place of it
  // has to be, 0 to 255, to be the light itself, from none of it to all of it.
  neck: [120, 200],
  // The fewest pixels of a shard riding the neck that have to be seen for it to be kept. As many are kept as ride
  // at once in that look, so that no two wear the same picture.
  riders: 12,
  // How they are gathered. after: the moments they are taken at, in seconds after `t`. seen: how plainly a place has
  // to change the neck, 0 to 255, to be a shard's own. thin: one no wider or no taller than this many pixels is a
  // line and not a shard. most: the most pixels of one, so none is larger than the largest that rode before. fill:
  // the least share of the inside of its outline that has to be seen. dark: under what share of its own bright
  // places a pixel is dark, and the most of a shard that may be: a solid one's face is dark until it turns to the
  // light, and reads as an outline. alike: two as wide, as tall and as much seen as each other to within this
  // share are one shard twice, and one is kept: the share for a small one, and for a large one, whose shape is
  // plainer to see. mix: from how many pixels seen a shard is a large one, and the share of the kept that are
  // large, as in the live frame, where most are small.
  gather: { after: [0, 0.8, 1.6, 2.4, 3.2, 4, 4.8, 5.6, 6.4, 7.2, 8, 8.8, 9.6, 10.4, 11.2, 12, 12.8, 13.6, 14.4, 15.2], seen: 96, thin: 2, most: 160, fill: 0.45, dark: [0.6, 0.05], alike: [0.05, 0.12], mix: [60, 0.25] },
  // And how many ride at once, each wearing one of the kept pictures in turn. The look picture 10 draws has its
  // own count (drawn.riding).
  riding: 16,
  // Over how many units the stream's light gives way at its leading end.
  soft: 14,
} as const;

// A cut of a page of pieces: where it lies in the world's host, in units from its top left, and where it is on
// its page, in the page's pixels. `lit` is the same cut with the stream's light on it, where that differs.
export interface Sprite { box: [number, number, number, number]; at: [number, number, number]; lit?: [number, number, number] }
// Pieces that drift as one: their kind and family (src/pieces/world/parts/debris/motion.ts), the middle of them
// where they rest, in the world's units, the great piece a ring goes round, and how far an arm swings.
// Its cuts are laid in tiles, each a layer of its own in the page, and `lane` is whether any of it lies where the
// stream's light reaches.
export interface Tile { box: [number, number, number, number]; sprites: Sprite[] }
export interface Group { kind: number; family: number; at: [number, number, number]; plate?: { family: number; at: [number, number, number] }; extra: number; box: [number, number, number, number]; tiles: Tile[]; lane: boolean }
// A chip the stream carries: where it rests, its pace, its picture's size in units and its place on its page.
export interface Chip { at: [number, number, number]; pace: number; size: [number, number]; on: [number, number, number] }
// A shard that rides the neck of light: its picture's size in units and its place on its page.
export interface Rider { size: [number, number]; on: [number, number, number] }
// How they ride, as the live world's own numbers (src/pieces/world/parts/core/riders.ts and the neck's widths), in
// units down from the core's foot and seconds: where a run begins, how long it is and takes, how far out from the
// neck's edge and how fast round it, where the neck is cut and how far past that they are let go, and the neck's
// half width, as its narrowest and the two parts by which it is wider where it leaves.
export interface Ride { from: readonly number[]; run: readonly number[]; time: readonly number[]; out: readonly number[]; turn: readonly number[]; past: number; cut: number; rib: number; flare: readonly number[]; body: readonly number[] }
export interface Layers {
  // Each page's size in its pixels.
  pages: [number, number][];
  // Where each page is, under public, when they are not all its own folder's debris pages (PICTURE.lit).
  files?: string[];
  // The planet where the stream's light changes it: the rock under the core with that light on it, and the neck of
  // light alone, which lies over whatever is behind it.
  rock: Sprite | null;
  neck: Sprite | null;
  // Everything the stream's light changes lies inside this box of the host.
  lane: [number, number, number, number];
  groups: Group[];
  chips: Chip[];
  riders: Rider[];
  ride: Ride | null;
}
