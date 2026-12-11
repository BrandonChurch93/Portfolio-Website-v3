import { LAYERS } from './hung';
import { palette } from './palette';

// The far side of Contact (src/components/Cliff.tsx): the rock the pad stands on. A shelf of raw rock juts out of
// the dark, the pad stands on it, and it falls away under its lip, over the foot of the page. Behind it, at the
// left, a wall of the same rock goes up, and a band of dust lies far behind the rocket. It is the picture he chose
// for this room (Dec 8), its stone alone. The sky of that picture stands behind it since Dec 9, in a block of its
// own (./farsky.ts): it is what shows between the cuts.
// It is not one flat picture. It is cut in three, and two of the cuts go by at a pace of their own as the page
// comes down to Contact, by the scale the pieces hung down the page keep (./hung.ts): the dust the slowest, the
// wall slower than the page, the shelf with the page (the pad stands on it). At the foot of the page every cut
// stands where the picture has it: the sliding is all on the way in.
// Nothing floats beside the pad. Until Dec 10 a fourth cut hung a few loose rocks at the right of where the stream
// comes down: he found that they took away from the pad, and they are gone, with the rocks the pad itself hung
// round it here (src/pieces/pad/index.ts). Two small ones are left, low at the right end of the shelf's fall and
// part of its picture: the foot's rule comes out from behind the lower of them (RULE, below).
// It is seen at rest, dark and warm, and nothing of it glows. The launch's fire lights it for its moment, and it
// is dark again. Nothing here follows the pointer, and nothing is read from the stream.

// The picture's own measure. One of its pixels is `unit` of the pad's units (src/pieces/pad/layout.ts), and the
// middle of the stone's top face stands at `stone` in it, across and down. Laid so, the shelf fits the stone as it
// does in the picture.
export const PICTURE = { unit: 1.139, stone: [427.5, 625] } as const;
// What the cuts are counted in: grains, of which a cut's sharp picture has one to a pixel. `dense` grains are one
// of the pad's units, so a screen 1728 px wide at a scale of 2 draws a sharp cut on its own pixels (the pad is
// drawn at three quarters there, FAR in src/contact/board.ts).
export const GRAIN = { dense: ((2 * 1728) / 1460) * 0.75 } as const;
// The room the cuts stand in, in grains from the picture's top left corner: its left and right edges and its
// foot. Its top is the top of Contact's own section, wherever that stands over the picture (Cliff.tsx measures
// it): the far side is Contact's, and nothing of it is drawn over Contact's top edge, at any step of a cut's way.
// A cut that goes slower than the page stands higher on the way in, and the room cuts what of it would stand over
// that edge. Nothing of the far side is drawn outside the room. Its right edge is where the title and the form
// begin: all that is drawn in its last ten grains is the last loose rock, by the foot's rule, well under them both.
export const ROOM = { l: 0, r: 1696, b: 1718 } as const;

// The cuts, from the back to the front as they are laid. at: a cut's left and top in grains. w, h: its size in
// grains, which is its sharp picture's size in pixels. pace: how fast it goes by against the page (1 is the page's
// own pace, and such a cut is not moved).
//   shelf  the shelf, its face and its fall, and the two small rocks at the fall's right end, by the foot's rule;
//   dust   the band of dust, far behind the rocket. It is not drawn while the sky behind it is seen (./farsky.ts,
//          EDGE): it is soft all over, and over a lit sky it is a blur;
//   wall   the wall at the left, which stands behind the shelf's far edge.
// The shelf is laid first and has no pace of its own. Until Dec 9 it was part of the page's own ground. Since the
// night is a filter on the block (NIGHT, below), the browser keeps the block, the shelf in it, as one picture near
// Contact. Under the wall's foot the shelf runs on, out of sight, so that the wall may stand higher on its way in
// and show stone under it.
export const CUTS = [
  { name: 'shelf', at: [0, 964], w: 1696, h: 754, pace: 1 },
  { name: 'dust', at: [606, 546], w: 1080, h: 426, pace: LAYERS.deep.pace },
  { name: 'wall', at: [0, 88], w: 518, h: 1208, pace: LAYERS.far.pace },
] as const;
export type CutName = (typeof CUTS)[number]['name'];

// The pictures: `sharp` has a pixel to a grain, `plain` one to two grains each way. Each is an AVIF with a WebP
// beside it for a browser that takes none. The first size whose `when` holds is the one a browser takes, as in a
// <picture>: the sharp one on a dense screen and in a window so wide that it draws a grain on a pixel or more.
// The dust is soft and has one picture, at a pixel to two grains.
export const DIR = '/media/cliff';
export const SIZES = [
  { name: 'sharp', when: '(min-resolution: 1.5dppx), (min-width: 2200px)', by: 1 },
  { name: 'plain', when: '', by: 2 },
] as const;
export const SOFT: readonly CutName[] = ['dust'];

// How far from the foot of the page the cuts begin to slide, in screens: from there down each is passed at its own
// pace, and at the foot of the page each is where it rests. A cut comes into sight well inside that.
export const REACH = 2;

// At rest the night lies on all of it. What is seen is the picture at a little under half its light, dark and
// warm: as this much of the page's own ground, laid over the cuts, leaves it. Until Dec 9 the night was that: one
// sheet of the ground over the block. A sky stands behind the far side since (./farsky.ts), and such a sheet would
// darken the sky between the cuts as well. So the night is laid on the cuts themselves, as a filter on their block
// (Cliff.module.css), and what shows between them is left alone.
export const NIGHT = 0.55;
// The night as that filter has it. The light is first brought down to `dim` of itself, and then turned `lift` of
// the way to its opposite, which raises black to `lift`. Together that is the picture at (1 - NIGHT) of its
// light with NIGHT of the ground in it, but for the ground's own colour: the filter raises red, green and blue
// alike, by the mean of the ground's three, and the ground is a little red. No colour of a cut is then further
// than two levels of 255 from what the sheet left of it (scripts/check-far.mjs counts it).
const GROUND = [1, 3, 5].map((at) => parseInt(palette.bg.slice(at, at + 2), 16) / 255);
const LIFT = (NIGHT * (GROUND[0] + GROUND[1] + GROUND[2])) / 3;
export const SHADE = { dim: Math.round(((1 - NIGHT) / (1 - 2 * LIFT)) * 1e4) / 1e4, lift: Math.round(LIFT * 1e4) / 1e4 } as const;
// The fire. The far side is lit from the moment the engine lights until the rocket has climbed well away, in
// seconds of the launch (src/pieces/pad/layout.ts, LAUNCH: the rocket leaves its table at 1). `in` and `out`: how
// long the light takes to come and to go, in ms; it has gone by the launch's end. Lit, it is the picture as it
// is. While the launch runs backward, as the stream draws back, it is not lit.
export const FIRE = { from: 0, to: 3.3, in: 1000, out: 1500 } as const;

// The foot's rule passes behind the fall, and comes out from behind the last loose rock at its right: here, in
// grains from the picture's left edge (src/components/SiteFoot.module.css, its last block).
export const RULE = 1691;

// How near Contact has to be before any picture of the far side is in the page or asked for, and before any cut
// is moved: its section within this much of the screen's height, above the screen or below it.
export const AHEAD = 1;
