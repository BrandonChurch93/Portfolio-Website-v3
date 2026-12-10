import { LAYERS, REACH as HUNG_REACH } from './hung';

// The place Skills' desk stands in (src/components/Room.tsx): a floor of slabs with a kerb, a wall of rock at its
// left that the stream comes down along, the ledge's own face falling away at the lower right, and across the drop
// a far carved wall in the dark, picked out by its torches, over a fall that a warm light comes up out of from
// far below. It is one picture of the place, cut into sheets by how far away each thing in it is, and laid behind
// the desk's own picture. The desk, its things, the word on the floor and the stream are not in the sheets: they
// are drawn where they always were, over them.
// The sheets go by at paces of their own as the page scrolls, which is what makes the place deep: the fall under
// the ledge the slowest, the far wall a little faster, and the floor, the kerb and the left wall with the page, as
// the desk that stands on them does. The paces are the hung pieces' own (./hung.ts), so the rooms and the pieces
// agree. The place is dark. Its own lights are the torches on the far wall and the light in the fall, and they
// are in the picture as it is painted: warm and still. Nothing here makes them, moves them or works them out,
// and the stream stays the brightest thing in the window. Nothing here follows the pointer, and the room reads
// nothing of the stream: the stage brings it out of the dark with the desk, and says when the stream's end lights
// the slab it comes down onto (src/skills/stage.ts).

// Where the picture lies on Skills' board, in the board's units (1460 to the board's width, src/skills/plan.ts):
// its top left corner from the board's left and from the top of Skills, and how many units one of its pixels is.
// It was drawn over the desk's own view, so the desk stands on its slabs as it stood in it.
export const PICTURE = { w: 2752, h: 1536, x: 0.14, y: 3.587, unit: 0.531176 } as const;

// The sheets, each in the picture's own pixels: where its top left corner lies from the picture's, and its size,
// which is its file's. They reach past the picture where a window shows more than the picture has: the wall goes
// on into the dark at the left, as far as a window 3840 px wide shows it, and at the right the lit rock goes on a
// way and dies into the dark by itself. pace: how fast it goes by against the page (1 is the page's own pace).
//   abyss  the fall under the ledge: the dark behind the kerb, the cliff under the far wall's lip with its four
//          torches, and the light that comes up from below. It is whole behind the two sheets before it, by more
//          than they ever slide over it, and its own four ends are the ground's colour.
//   far    the far wall above its lip, with its torches, and the dark column at its right.
//   near   the left wall, the floor, the kerb and the ledge's own face. It stands with the page and is not moved.
//          The desk is not in it, and what the desk does to the floor it stands on is: the dark under each
//          trestle's foot and the desk's shade, where the desk's own picture has them.
//   land   the same stone where the stream comes off the wall onto the slab, as the stream's end lights it. It
//          lies over the stone it is cut from and is seen only while the stream's end is there (LAND, below).
export const SHEETS = {
  abyss: { x: 1150, y: -500, w: 2700, h: 2300, pace: LAYERS.deep.pace },
  far: { x: 1790, y: -440, w: 1110, h: 1840, pace: LAYERS.far.pace },
  near: { x: -960, y: -360, w: 3712, h: 1995, pace: 1 },
  land: { x: -150, y: 990, w: 760, h: 430, pace: 1 },
} as const;
export type Sheet = keyof typeof SHEETS;
// Each sheet's file is its own size on the picture.
export const FILES: Record<Sheet, { w: number; h: number }> = {
  abyss: { w: 2700, h: 2300 },
  far: { w: 1110, h: 1840 },
  near: { w: 3712, h: 1995 },
  land: { w: 760, h: 430 },
};
// Each is an AVIF with a WebP beside it for a browser that takes none.
export const DIR = '/media/room';
// The name of the set the pictures are, made from the eight files' own bytes, which each of them is asked for by
// (scripts/check-room.mjs works it out, and says it when this is not it). A browser keeps a picture for an hour and
// may show the copy it kept for a week more, while it fetches a fresh one behind (next.config.ts). Were the
// pictures changed under the addresses they had, a visitor who came back could be shown some sheets of the room
// as it was and some as it is, once. By a new name every sheet is asked for anew, and all of them together.
export const VERSION = 'f4236ceda9';

// The room's four ends. The picture is not dark at its sides, and a carved place does not stop at a line: so the
// room goes into the page's ground at each end over a long way, evenly. The ends are no picture. They are the
// ground's own colour (--bg), which the browser draws from the numbers here over all the sheets (Room.tsx), and
// they are not moved: so no sheet that slides can show an edge. In the picture's pixels: the box they are drawn
// in, which is all the room, and for each end where it is the ground's colour (ground) and where it has become
// clear (clear).
//   top    the light dies away upward, so no outline of the room's block can be read.
//   foot   the last rows are the ground's own colour, and the lit slab's light is gone well before them.
//   fall   right of the ledge's face (from, the picture's x) the light in the fall is strongest low down. There
//          the foot's end is longer, so the light is seen to come up from far below and is not cut off.
//   left, right   past what a window 3840 px wide shows.
// ease: how much of the ground's colour lies there at nine even steps of the way from ground to clear. It is an
// eased step and not a ramp, so neither where an end begins nor where it is whole can be read as a line.
export const ENDS = {
  x: -960, y: -360, w: 4810, h: 1995,
  top: { ground: -360, clear: 120 },
  foot: { ground: 1615, clear: 1375 },
  fall: { ground: 1615, clear: 1220, from: 2400 },
  left: { ground: -960, clear: -825 },
  right: { ground: 3850, clear: 3573 },
  ease: [1, 0.957, 0.844, 0.684, 0.5, 0.316, 0.156, 0.043, 0],
} as const;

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

// The stream's light on the slab. The stone where the stream meets the slab is lit by the stream alone: only
// while the stream's end is there, which the stage says (src/skills/stage.ts). y: how far down Skills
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
// the left wall's edge, up along the kerb at the back of the floor, down the kerb at its right, and down the
// ledge's own face.
// Every point is on the stone, a little in from its edge. The grain is cut to this line, so no speck lies on the
// far wall or in the fall.
export const GRAIN = {
  outline: [
    [1195, -360], [1195, -235], [1214, -183], [1196, -147], [1198, -115], [1183, -79], [1189, 75], [1174, 111],
    [1176, 143], [1158, 178], [1177, 239], [1172, 342], [1162, 387], [1166, 418], [1179, 443], [1187, 509],
    [1169, 567], [1167, 632], [1205, 644], [1309, 604], [1439, 578], [1482, 580], [1521, 560], [1679, 534],
    [1711, 555], [1762, 539], [1868, 609], [1893, 641], [1947, 663], [2028, 724], [2072, 781], [2144, 815],
    [2268, 909], [2283, 935], [2304, 936], [2349, 966], [2469, 1072], [2479, 1096], [2482, 1142], [2536, 1178],
    [2535, 1219], [2552, 1238], [2543, 1266], [2525, 1288], [2533, 1325], [2506, 1359], [2509, 1399], [2475, 1485],
    [2475, 1634],
  ],
} as const;

// How much of the room's light is seen before the desk's lamp is lit: the near stone is nearly dark, the torches
// still read as flames, and the light in the fall is already there. As the desk's lights come on it comes up to
// the picture's own.
export const REST = 0.4;
// The arrival. Nothing of the room is there to show until every sheet is read into memory, which is nearly always
// long before the stream reaches the desk: then it comes out of the dark with the desk. Where the sheets are read
// only after that, the room comes in as one, once, by how clear it is, over this many ms on the site's own curve
// (--ease-settle in src/styles/tokens.css). With reduced motion it is not eased.
export const ARRIVE = 300;
