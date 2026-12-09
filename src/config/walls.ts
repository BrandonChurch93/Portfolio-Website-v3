// The rock at Work's sides (src/components/Walls.tsx). Behind the two columns of cards the page was one flat dark:
// now each Sun stone stands in a place of its own, a pier of worked stone carved out of the rock, with a carved ring
// round the stone, a block and two courses under it, and rough rock round all of it. It is one painted picture, cut
// into what stands with the page and what stands before it. The deep wall is part of the page's own ground and
// never moves: the pier, the ring, the block, the courses and the dark rock behind them. The near pile is the
// picture's own front rock, boulders and rough rock at the pier's outer side: it stands before the deep wall and
// goes by a little faster than the page, as the near pieces hung down the page do (./hung.ts), so the wall has
// depth as the page scrolls. All of it is dark at rest, and nothing of it glows. While the stream stands on a
// side's Sun stone the picture's own light lies on that side's stone, steady; it comes up once as the stream
// arrives, lifts a little at each later strike, and goes out when the stream leaves. Nothing here follows the
// pointer, and nothing here can change the stream: the walls are told where its leading end is (src/whole/hub.ts)
// and hear the event Work's section sends for a strike. This file imports nothing.

// One unit of a wall is the sun stone's width over this: 1 px in a window 1728 px wide, 1.24 px at 2560. A wall
// hangs on its stone and is measured in the stone's own size, so in every window it stands to the stone, to the
// cards and to the stream's way as it does at 1728.
export const STONE = 90.25;

// The deep wall's box, in units. tall: its height, with the stone at its middle; its two ends thin away to
// nothing. reach: its box is measured from this far in past the stone's outer edge, about the stone's middle.
// slim and full: how much of its width a window is given, measured out from the reach: `slim` is all a window up
// to 1728 px wide can show, and a wider one has all of it, to where its outer side thins into the ground.
export const WALL = { tall: 1480, reach: 46, slim: 172, full: 344 } as const;

// The deep wall comes in past the reach, round its stone and above and below it. past: how far past the reach its
// picture goes, at the most: short of the cards in every window. The pier's head, its shaft and its ring stand
// where the picture has them, round the stone. Everything else of the wall is held row by row to the room the
// stream's way leaves at each height (scripts/check-walls.mjs). clear: under the stone's own disc the picture is
// clear, this far out from the stone's middle: the stone is 45.125 across its half, so the ring begins under the
// stone's rim and nothing of the wall shows through the stone.
export const DEEP = { past: 88, clear: 43.6 } as const;

// The lit copy: the picture's own light on the same stone, laid on the page over the deep wall and clear where no
// light falls. Its box is the picture's own: the deep wall's inner `wide` units, from `up` units above the stone's
// middle, `tall` units down, which is the deep wall's lower end. Every end of its light thins away inside the
// rock.
export const LIT = { wide: 260, up: 189, tall: 929 } as const;

// The near pile's box, in units. wide and tall: its picture's. slim: how much of its width, from its inner edge,
// a window up to 1728 px wide is given. out: its inner edge stands this far out from the stone's outer edge. up:
// its upper end is this far above the stone's middle. Where a window leaves less than `room` units from the
// screen's edge to the stone's middle, most of the pile would fall outside the window: there it is set further in
// by what is missing, and by `most` at the most, which brings it over the pier's dark side face and 5 units of
// its lit face.
export const NEAR = { wide: 182, slim: 72, tall: 680, out: 54, up: 9, room: 168, most: 37 } as const;

// How fast the near pile goes by against the page (1 is the page's own pace): the pace of the near pieces hung
// down the page, which it passes among. The deep wall is the page's own.
export const PACE = 1.2;
// How far past each edge of the screen its pass begins and ends, as a share of the screen's height: the hung
// pieces' own reach (REACH in ./hung.ts; Walls.module.css has the same number, as view(block -30%) and as 80vh).
export const REACH = 0.3;
// The pile stands to the pier as the picture has it when the picture's upper edge, which is the lit copy's, is at
// the top of the window. Lower on the screen it stands lower against the pier than the picture has it, and higher
// up it stands higher. In a very tall window its foot would so come into sight under the deep wall's own foot.
// spare: how far under, in units, it may. In a window taller than HOLDS, in units, it would be more: there the
// pile is not moved and stands where the picture has it. 1484 px at 1728 px wide, 1837 at 2560, 2382 at 3840.
export const SPARE = 35;
const FOOT = NEAR.tall - NEAR.up;
export const HOLDS = Math.floor(FOOT + LIT.up + ((SPARE + WALL.tall / 2 - FOOT) * PACE) / (PACE - 1));
// Through all of its pass the near pile's rock comes no nearer its stone's middle than this, in units: so it goes
// by beside the ring and never over it or the stone.
export const NEAREST = 64;

// A window wide enough for the two columns and the stones (WorkLab.module.css): a narrower one has no walls and is
// asked for none of their pictures.
export const BOARD = '(min-width: 1100px)';
// Wider than 1728 px a window shows the walls' whole width.
export const WHOLE = '(min-width: 1729px)';

// The pictures: cut by a script from the one painted picture, two of its pixels to a unit. Outward of the picture
// and above it the picture's own dark rock is used again, so the wall goes on to the screen's edge and to its
// upper end. Three cuts, so a wall is drawn at about its own pixels on the screens it is seen on and none is sent
// more than it shows:
//   slim   the inner part at two pixels a unit: a window up to 1728 px wide (at scale 2 there);
//   wide   all of the width at 1833 pixels of height, the size a window 2560 px wide at scale 1 draws it;
//   sharp  all of the width at two pixels a unit: a wide window on a dense screen, or one 3000 px wide and more,
//          which draws a unit larger.
// deep, lit and near: a part's own pixels in the cut, across and down. litIn: the lit copy has no outer part, so
// the slim cut takes the sharp one's file for it.
// Each is an AVIF with a WebP beside it for a browser that takes none. The first cut whose `when` holds is the one
// a browser takes, as in a <picture>.
export const DIR = '/media/walls';
export const CUTS = [
  { name: 'sharp', when: '(min-width: 1729px) and (min-resolution: 1.25dppx), (min-width: 3000px)', deep: [864, 2960], lit: [520, 1858], near: [364, 1360], litIn: 'sharp' },
  { name: 'wide', when: WHOLE, deep: [535, 1833], lit: [322, 1151], near: [225, 842], litIn: 'wide' },
  { name: 'slim', when: '', deep: [520, 2960], lit: [520, 1858], near: [144, 1360], litIn: 'sharp' },
] as const;
// deep: the deep wall at rest. deep-lit: its lit copy. near: the near pile at rest. near-lit: the near pile with
// the picture's light on it, as strong as the lit copy is at the hold: it is shown in the rest picture's place
// while the stream stands on the stone.
export type Part = 'deep' | 'deep-lit' | 'near' | 'near-lit';
type Cut = (typeof CUTS)[number];
// A part's own pixels in a cut, across and down, and the cut whose file it is.
export const pixels = (cut: Cut, part: Part): readonly [number, number] => (part === 'deep' ? cut.deep : part === 'deep-lit' ? cut.lit : cut.near);
export const fileOf = (cut: Cut, part: Part): string => (part === 'deep-lit' ? cut.litIn : cut.name);

// The light. The stream is away from a side's Sun stone until its leading end has come to the stone, and again
// when it has drawn back above it: the wall is at rest, dark. While the stream stands on the stone the lit copy
// lies on the wall at `hold`, steady, and the near pile shows its lit picture. peak: as the stream arrives the
// light comes up to this once, the picture's own light at its strongest here, and settles to the hold. arrive:
// how long that takes, all of it, in ms; `up` is the share of it in which the light rises, and it settles from
// the peak as a strike's light does (STRIKE.ease), fast at first. leave: when the stream leaves, the light goes
// out over this many ms. lead: the stone's place along the stream's route is asked by the stone's middle,
// which lies 2 to 11 units past where the stream lands on the stone; the leading end never rests within 22 units
// above a landing (src/stream/config.ts), so the stream counts as on the stone from this many units short of that
// place.
export const LIGHT = { hold: 0.65, peak: 0.86, arrive: 800, up: 0.15, leave: 650, lead: 16 } as const;

// The near pile's own light. It is one picture the browser keeps, and its light is changed on that picture by a
// filter, only while the light changes: at rest and at the hold it has none. dark: the filter that takes its lit
// picture down to its rest picture, so one can stand in the other's place unseen. peak: how much brighter than at
// the hold it is at the light's peak. Both are worked out by the script that cuts the pictures, for the pictures
// as they are cut.
export const PILE = { dark: { contrast: 0.78, brightness: 0.221, sepia: 1, saturate: 2.6, hue: -15 }, peak: 1.198 } as const;

// A strike on a side while the stream stands on its stone lifts the light from the hold toward the peak, and it
// falls back to the hold. ms: how long that takes, all of it; the light is at its strongest at once. ease: how it
// falls back, fast at first. lifts: how far toward the peak, for a light, a middling and a hard strike; hard:
// from which strength, as the stream tells it, a strike is the middling one and the hard one (in Work's two
// columns the stream tells of none under 0.7: one the visitor came to slowly is 0.7, one at full pace is 1).
// every: a side's light is lifted again no sooner than this after it last came up, in ms: the stream may tell of
// eight strikes a second on a side, and a wall that answered each would flicker. With it no side's light comes up
// more than three times in a second.
export const STRIKE = { ms: 420, ease: 'cubic-bezier(0.2, 0.7, 0.3, 1)', lifts: [0.5, 0.75, 1], hard: [0.8, 0.93], every: 350 } as const;

// How near Work has to be before anything of the walls is in the page or asked for: its section within this much
// of the screen's height, above the screen or below it. And never before the visitor's first scroll.
export const AHEAD = 0.5;

// The arrival. Nothing of the walls is shown until every picture of theirs is read into memory, on both sides:
// then all of it comes in as one, once, by how clear it is, over this many ms on the site's own curve
// (--ease-settle in src/styles/tokens.css). With reduced motion it is not eased: the walls are there at once,
// when the pictures are read.
export const ARRIVE = 300;
