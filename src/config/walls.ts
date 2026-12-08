// The rock at Work's sides (src/components/Walls.tsx). Behind the two columns of cards the page was one flat dark:
// now a wall of broken rock stands at each side of the section, out past the stones, at two depths. The deep one is
// part of the page's own ground and never moves. The near one stands before it and goes by a little faster than the
// page, as the near pieces hung down the page do (./hung.ts). Both are dark, and nothing of them glows at rest.
// When the stream strikes on a side, that side's near wall takes its light for under half a second, as rock
// beside a spark would, and is dark again. Nothing here follows the pointer, and nothing is read from the stream
// but the event Work's section sends for a strike. This file imports nothing.

// One unit of a wall is the sun stone's width over this: 1 px in a window 1728 px wide, 1.24 px at 2560. A wall
// hangs on its stone and is measured in the stone's own size, so in every window it stands to the stone, to the
// cards and to the stream's way as it does at 1728.
export const STONE = 90.25;

// A wall, in units. tall: its height, with the stone at its middle; its two ends thin away to nothing. reach: how
// far in it comes past the stone's outer edge, at its furthest: about the stone's middle, and no further (the
// stream comes no nearer the screen's edge than the stone's inner side, and the cards stand further in again).
// notch: beside the stone the near wall stands back, 8 units clear of the stone's outer edge, for this far above
// the stone's middle and as far below it (the picture is drawn so: 194 and a half at the least). The deep wall,
// which never moves, stands back so beside the stone alone: for 66 either way at the least, and the stone is 45
// either way. slim and full: how much of its width a window is given, measured out from the reach: `slim` is all
// a window up to 1728 px wide can show, and a wider one has all of it, to where its outer side fades into the
// ground.
export const WALL = { tall: 1480, reach: 46, notch: 194, slim: 172, full: 344 } as const;

// How fast the near wall goes by against the page (1 is the page's own pace): the pace of the near pieces hung
// down the page, which it passes among. The deep wall is the page's own.
export const PACE = 1.2;
// How far past each edge of the screen its pass begins and ends, as a share of the screen's height: the hung
// pieces' own reach (REACH in ./hung.ts; Walls.module.css has the same number, as view(block -30%) and as 80vh).
export const REACH = 0.3;
// The notch goes by with the wall, and the stone stays with the page: while any of the stone is on the screen the
// two part by a tenth of the screen's height and of the stone's, at the most. In a window taller than this, in
// units, the notch's end would come level with the stone at the screen's top and bottom, so there the near wall
// is not moved and stands where it rests: 1398 px at 1728 px wide, 1731 at 2560, 2244 at 3840.
export const HOLDS = Math.floor((WALL.notch - STONE / 2) / ((PACE - 1) / 2) - STONE);

// A window wide enough for the two columns and the stones (WorkLab.module.css): a narrower one has no walls and is
// asked for none of their pictures.
export const BOARD = '(min-width: 1100px)';
// Wider than 1728 px a window shows the wall's whole width.
export const WHOLE = '(min-width: 1729px)';

// The pictures: drawn for this by a script, as cracked blocks of rock with a grain of their own, each cut along a
// broken line; two of the master's pixels are one unit. Three cuts of each, so a wall is drawn at about its own
// pixels on the screens it is seen on and none is sent more than it shows:
//   slim   the inner 172 units at two pixels a unit, 344 by 2960: a window up to 1728 px wide (at scale 2 there);
//   wide   all 344 units at 426 by 1833, the size a window 2560 px wide at scale 1 draws it;
//   sharp  all 344 units at two pixels a unit, 688 by 2960: a wide window on a dense screen, or one 3000 px wide
//          and more, which draws a unit larger.
// Each is an AVIF with a WebP beside it for a browser that takes none. A lit copy's WebP has half the pixels each
// way: its light is in how clear it is, which a WebP keeps dearly, and it is seen for under half a second over the
// sharp wall. The first cut whose `when` holds is the one a browser takes, as in a <picture>.
export const DIR = '/media/walls';
export const CUTS = [
  { name: 'sharp', when: '(min-width: 1729px) and (min-resolution: 1.25dppx), (min-width: 3000px)', w: 688, h: 2960 },
  { name: 'wide', when: WHOLE, w: 426, h: 1833 },
  { name: 'slim', when: '', w: 344, h: 2960 },
] as const;
// near: the near wall at rest. lit: the same wall as the stream's light falls on it, from the stream's side only:
// the faces turned to the stream catch it, the pits keep their shadows, and it is gone toward the screen's edge.
// It is laid over the wall and is clear where no light falls. deep: the wall behind.
export type Part = 'near' | 'lit' | 'deep';

// The strike. ms: how long a side stays lit, all of it; the light is at its strongest at once and has died away
// by the end. ease: how it dies away, fast at first. peaks: how strong it is at its strongest, as a share of the
// lit copy, for a light, a middling and a hard strike; hard: from which strength, as the stream tells it, a
// strike is the middling one and the hard one (in Work's two columns the stream tells of none under 0.7: one the
// visitor came to slowly is 0.7, one at full pace is 1). every: a side is lit again no sooner than this after it
// was last lit, in ms: the stream may tell of eight strikes a second on a side, and a wall that flashed as often
// would flicker. With it no side is lit more than three times in a second.
export const STRIKE = { ms: 420, ease: 'cubic-bezier(0.2, 0.7, 0.3, 1)', peaks: [0.42, 0.64, 0.86], hard: [0.8, 0.93], every: 350 } as const;

// How near Work has to be before anything of the walls is in the page or asked for: its section within this much
// of the screen's height, above the screen or below it. And never before the visitor's first scroll.
export const AHEAD = 0.5;

// The arrival. Nothing of the walls is shown until the deep and the near picture are both read into memory, on
// both sides: then all of it comes in as one, once, by how clear it is, over this many ms on the site's own curve
// (--ease-settle in src/styles/tokens.css). With reduced motion it is not eased: the walls are there at once,
// when both pictures are read. The lit copy comes when it comes, and until it is read a strike lights nothing.
export const ARRIVE = 300;
