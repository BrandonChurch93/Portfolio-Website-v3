import { LAYERS, REACH as HUNG_REACH } from './hung';

// The place Skills' desk stands in (src/components/Room.tsx): a floor of slabs with a kerb, a wall of rock at its
// left that the stream comes down along, the ledge's own face falling away at the lower right, and across the drop
// a far carved wall in warm haze, going down out of sight. It is one picture of the place, cut into sheets by how
// far away each thing in it is, and laid behind the desk's own picture. The desk, its things, the word on
// the floor and the stream are not in the sheets: they are drawn where they always were, over them.
// The sheets go by at paces of their own as the page scrolls, which is what makes the place deep: the fall under
// the ledge the slowest, the far wall a little faster, and the floor, the kerb and the left wall with the page, as
// the desk that stands on them does. The paces are the hung pieces' own (./hung.ts), so the rooms and the pieces
// agree. Nothing in the rock glows by itself, nothing here follows the pointer, and the room reads nothing of the
// stream: the stage brings it out of the dark with the desk, and says when the stream's end lights the slab it
// comes down onto (src/skills/stage.ts).

// Where the picture lies on Skills' board, in the board's units (1460 to the board's width, src/skills/plan.ts):
// its top left corner from the board's left and from the top of Skills, and how many units one of its pixels is.
// It was drawn over the desk's own view, so the desk stands on its slabs as it stood in it.
export const PICTURE = { w: 2752, h: 1536, x: 0.14, y: 3.587, unit: 0.531176 } as const;

// The sheets, each in the picture's own pixels: where its top left corner lies from the picture's, and its size,
// which is its file's. They reach past the picture where a window shows more than the picture has: the stone is
// carried on at the left, where it breaks up and dies away, and the haze at the right. pace: how fast it goes by
// against the page (1 is the page's own pace).
//   abyss  the fall under the ledge: the haze, the cliff under the far wall's lip and the dark it goes down into.
//          It is whole behind the two sheets before it, by more than they ever slide over it.
//   far    the far wall above its lip, and the dark column at its right.
//   near   the left wall, the floor, the kerb and the ledge's own face. It stands with the page and is not moved.
//          The desk is not in it, and what the desk does to the floor it stands on is: the dark under each
//          trestle's foot and the shade under the top, where the desk's own picture has them.
//   land   the same stone where the stream comes off the wall onto the slab, as the stream's end lights it. It
//          lies over the stone it is cut from and is seen only while the stream's end is there (LAND, below).
//   veil   the ground's own colour, clear in the middle: where the room ends, at its top, its foot and its two
//          sides, unevenly. It lies over all the others and is not moved, so no sheet that slides can show an edge.
export const SHEETS = {
  abyss: { x: 1150, y: -500, w: 2700, h: 2300, pace: LAYERS.deep.pace },
  far: { x: 1790, y: -440, w: 1110, h: 1840, pace: LAYERS.far.pace },
  near: { x: -420, y: -360, w: 3172, h: 1995, pace: 1 },
  land: { x: -150, y: 990, w: 760, h: 430, pace: 1 },
  veil: { x: -420, y: -360, w: 4270, h: 1995, pace: 1 },
} as const;
export type Sheet = keyof typeof SHEETS;
// The veil's file is an eighth of its size on the picture: it is one colour, and only how clear it is changes.
export const FILES: Record<Sheet, { w: number; h: number }> = {
  abyss: { w: 2700, h: 2300 },
  far: { w: 1110, h: 1840 },
  near: { w: 3172, h: 1995 },
  land: { w: 760, h: 430 },
  veil: { w: 533, h: 250 },
};
// Each is an AVIF with a WebP beside it for a browser that takes none.
export const DIR = '/media/room';

// The sheets that slide, from the furthest. Where the room rests, with the picture's middle in the middle of the
// window, each stands exactly where the picture has it: the slide is on the way in and on the way out.
export const MOVED = ['abyss', 'far'] as const;
// How far past each edge of the screen a sheet's pass begins and ends, as a share of the screen's height: the hung
// pieces' own reach (Room.module.css has the same number, as view(block -30%) and as 80vh).
export const REACH = HUNG_REACH;

// The room's foot, in the board's units from the top of Skills: a little above the rows (SKILLS.rows.t in
// src/skills/plan.ts), so nothing of the page but the desk and the stream is ever drawn over a sheet that moves.
export const FOOT = 868;

// A window wide enough for the desk (BOARD.least in src/skills/plan.ts): a narrower one has no room and is asked
// for none of its pictures.
export const WIDE = '(min-width: 1100px)';
// How near Skills has to be before anything of the room is in the page or asked for: within this much of the
// screen's height, above the screen or below it. And never before the visitor's first scroll.
export const AHEAD = 2;

// The stream's light on the slab. Nothing in the rock glows by itself: the stone where the stream meets the slab
// is lit only while the stream's end is there, which the stage says (src/skills/stage.ts). y: how far down Skills
// the stream comes off the wall onto the slab, in the board's units (the picture's y 1172), on the stream's own
// line down the section (SKILLS.spine in src/skills/plan.ts). ahead: how far above that the stream's end is, in
// the board's units, when its light comes on the slab. ease: how long the light takes to come or go, in ms, on
// the site's own curve; with reduced motion it is not eased.
export const LAND = { y: 626, ahead: 110, ease: 420 } as const;

// The stone's grain. Where a wide screen has two device pixels and more to a pixel the picture is drawn at 1.4 to
// 1.75 times its own size, and the grain of its stone is lost to that. There, and only there, a fine grain is laid
// over the stone that stands with the page: dark specks alone, which take a little light from the stone where it
// has light and leave its dark joints as they are. It is drawn from numbers in the stylesheet (Room.module.css):
// no file is sent for it, and it is still.
// outline: where the stone ends against the drop, in the picture's pixels, from the room's top to its foot: down
// the left wall's edge, along the kerb at the back of the floor and at its right, and down the ledge's own face.
// Every point is on the stone, a little in from its edge. The grain is cut to this line, so no speck lies on the
// far wall or in the haze.
export const GRAIN = {
  outline: [
    [1140, -360], [1140, -110], [1201, -86], [1185, -21], [1199, 64], [1183, 129], [1229, 565], [1940, 653], [2075, 784], [2425, 1026],
    [2468, 1070], [2475, 1120], [2515, 1155], [2526, 1197], [2508, 1238], [2531, 1310], [2477, 1392], [2455, 1491], [2456, 1634],
  ],
} as const;

// How much of the room's light is seen before the desk's lamp is lit, when the place is seen by the dark alone:
// darker than the picture. As the desk's lights come on it comes up to the picture's own.
export const REST = 0.58;
// The arrival. Nothing of the room is there to show until every sheet is read into memory, which is nearly always
// long before the stream reaches the desk: then it comes out of the dark with the desk. Where the sheets are read
// only after that, the room comes in as one, once, by how clear it is, over this many ms on the site's own curve
// (--ease-settle in src/styles/tokens.css). With reduced motion it is not eased.
export const ARRIVE = 300;
