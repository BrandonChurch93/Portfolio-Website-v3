// The Crucible at Work's foot (src/components/Crucible.tsx): two stone channels under the stream's line, each on a
// block at its outer end and on two stone piers, and between their inner ends a bronze bowl hung on chains under
// the button. The stream comes down the outer sides of the second row of cards, lands in the channels, runs down
// them to the middle and pours into the bowl. The bowl fills as the page is scrolled on, stands full for a little
// more of the scroll, and then the stream leaves by its foot for Skills. Where the stone stands the stream draws
// no bronze rail, no finial and no bracket (src/stream/stream.ts reads the mark below): down to the meeting its
// route is the one it had, to the pixel, and the stone lies under it.
// All of it is cut from two painted plates of one view, 1671 by 941 (the files are cut from the same two plates
// at twice that, which lie on them dot for dot): one cold and empty, one lit and full. Every place here is a
// place in that plate, in its own dots, unless it says units, which are the stream's (unitFor in
// src/stream/config.ts): the unit Work's foot is laid out by.

import { GATES } from './gates';

// The pieces: the box of the plate each is cut to, where its top left corner lies and its size.
//   channel  the left channel alone, from its outer end to its inner. The ring on its face, the chains and the
//            pier under it are not in it.
//   block    the block the channel's outer end lies on, whole behind the channel.
//   pier     one free pier, from the channel's own underside down. It is the picture of both piers of a side.
//   bowl     the bowl and its four chains, up to where they go under the channels' ends.
// The right side is the left side turned over.
export const PIECES = {
  channel: { x: 130, y: 272, w: 592, h: 228 },
  block: { x: 20, y: 250, w: 198, h: 248 },
  pier: { x: 313, y: 436, w: 136, h: 504 },
  bowl: { x: 526, y: 410, w: 619, h: 452 },
} as const;

// The pictures. Four are the pieces, cold: brought down to the night the quarry and the room behind Skills keep,
// dry and empty. Three are the stream's light alone, clear wherever the lit plate adds none: the run in the
// channel's groove with its light on the lips and on the inner end, the light on a pier's inner face, and the
// full bowl with its light on the rim and the chains. The block has no light of its own. Each is an AVIF with a
// WebP beside it, in two cuts: `full`, the larger plate's dots (the bowl at 0.65 of them, which is what a screen
// of two dots to the pixel draws it at), and `slim`, half of that. w and h: the full cut's size. No dot of any of
// them lays more than 199 of 255 on the page, as it is read back from its file: the quarry's line is 200, and
// scripts/check-crucible.mjs holds these to it. Where a lit copy is cut its green is held to 0.72 of its red, and
// read back no block of 16 by 16 dots has more: gold, never yellow.
export const FILES = {
  channel: { w: 1184, h: 456 },
  'channel-lit': { w: 1184, h: 456 },
  block: { w: 396, h: 496 },
  pier: { w: 272, h: 1008 },
  'pier-lit': { w: 272, h: 1008 },
  bowl: { w: 805, h: 588 },
  'bowl-lit': { w: 805, h: 588 },
} as const;
export type Name = keyof typeof FILES;
export const DIR = '/media/crucible';
// The first cut whose `when` holds is the one a browser takes, as in a <picture>: the quarry's own rule
// (src/config/walls.ts).
export const CUTS = [
  { name: 'full', when: '(min-width: 1440px), (min-resolution: 1.25dppx)' },
  { name: 'slim', when: '' },
] as const;
// The name of the set the pictures are, made from the 28 files' own bytes, which each of them is asked for by
// (scripts/check-crucible.mjs works it out, and says it when this is not it). A browser keeps a picture for an
// hour and may show the copy it kept for a week more (next.config.ts): by a new name every picture is asked for
// anew, and all of them together.
export const VERSION = 'e29c855cdd';

// The channel on the stream's line. run: the lit run in the groove, a place on it and how steeply it falls in the
// plate. The stream's own line falls less steeply (0.119 in a window 1728 px wide), so the channel is sheared,
// never turned: its run lies on the stream's line from end to end and its joints stay plumb. land and end: the
// columns of the plate at which the stream lands in the groove and at which the groove ends; the first is laid
// where the stream lands on its rail, and the second `past` units beyond where the stream leaves the rail's
// line. That gives the size of a dot of the plate on the page, for every piece but the bowl. stop: the column at
// which the channel's stone ends.
export const CHANNEL = { run: { x: 190, y: 310, slope: 0.2021 }, land: 192, end: 708, past: 2.4, stop: 713.5 } as const;

// The block stands plumb. on: the column at which it is hung on the stream's line, under the channel's outer end.
// foot: the row its last step ends at there.
export const BLOCK = { on: 156, foot: 490 } as const;

// The piers stand plumb and go with the page, as every piece does. A channel has two: the plate's own, under
// the channel, and the same picture again under the block, so nothing of the Crucible leans on the far wall,
// which goes by more slowly than the page. at and seat: the column and the row of the pier's picture at which its
// top meets what it carries. tuck: how far that row is put up behind the channel's underside, so no ground shows
// between them. outer: how far to the left the second pier stands, and under: how far its seat is put up behind
// the block's foot.
export const PIER = { at: 445, seat: 460.6, tuck: 4, outer: -249, under: 2 } as const;

// The bowl hangs under the meeting, where the two sides of the stream become one (STREAM.work.meet in
// src/stream/config.ts, which is not changed). axis: the column of its middle line. rim, melt and foot: the rows
// of its rim's top, of the middle of the full bowl's surface, and of its foot's end. chain: how far from the axis
// a rear chain goes up out of the picture. The bowl is sized so each rear chain goes up `tuck` dots of the
// channel's scale inside the channel's inner end: its chains come out from under the channels. under: how far
// under the meeting its rim's top hangs, in units. spout: the column of the middle of its foot's end, where the
// stream leaves it. The bowl is hung by that column on the button's middle line, which the one stream falls
// plumb down from the meeting to Skills wherever a bowl may hang (routeThroughWork, `plumb`): so the stream
// comes out of the middle of the foot. edge: the front of the bowl lies over the stream's drawing from the row
// `melt`, eased in over this many dots each way.
export const BOWL = { axis: 835.5, rim: 510, melt: 553, foot: 855.5, chain: 213.5, tuck: 16, under: 14, spout: 834.54, edge: 4 } as const;

// The bowl's opening, as the plates show it: the middle of its round, half its width and half its height. The
// far edge of the rim is its top and the near edge its foot. What is in the bowl is not a picture: the stream
// draws it there (the pool, src/stream/shaders.ts), and the lit copies and the bowl's front are open over it.
export const OPEN = { x: 835.32, y: 548.64, rx: 166.55, ry: 34.82 } as const;

// What is in the bowl, in dots. top: how far under the middle of the opening the surface lies when the bowl is
// full. deep: and when it is empty. shrink: how much narrower the surface is there than the opening. hide: the
// row behind the bronze at which the stream's leading end waits while the bowl fills.
export const POOL = { top: 3, deep: 56, shrink: 0.13, hide: 640 } as const;

// Its foot. The Crucible belongs to Work's foot and ends before the room behind Skills begins, on no line.
// short: the piers end this far above the room's top, in units, and ease: over this many units they thin to
// nothing, by `steps`: how much of the stone is left at nine even steps of the way, the steps the quarry and the
// room end by (src/config/walls.ts, src/config/room.ts). clear: the bowl's foot hangs at least this far above the
// room's top, in units. In a window too low for that the bowl is made smaller, down to `least` of its size, at
// which its chains still come out from under the channels; in one lower still there is no Crucible, and the
// stream draws its rails as it always did.
export const FOOT = { short: 30, ease: 100, clear: 6, least: 0.9, steps: [1, 0.957, 0.844, 0.684, 0.5, 0.316, 0.156, 0.043, 0] } as const;

// There can be more room under a channel than there is stone in the picture. Keep the picture
// at its own scale, and end the fade at the nearer of its last row and the space above Skills.
export function pierCut(space: number, rows: number, over: number) {
  const tall = Math.max(0, Math.min(space, rows));
  return { rows, tall, from: tall - over };
}

// The stream's light. At rest the Crucible is cold, dark, dry and empty: nothing of it glows. The stream is the
// only light, and the lit copies go with its leading end, which the page is told of (src/whole/hub.ts).
// In a channel the lit copy is uncovered from the outer end as far as the leading end has come, and no further:
// ahead and soft, in units, are how far before the end the light reaches and over how far it falls away there.
// The bowl fills while the leading end waits behind its bronze: its lit copy, the front's and the inner piers'
// come up with what is in the bowl (the page is told how full it is), in `steps` even steps, and are whole
// (hold) when the bowl is full. As the stream draws back all of it goes down the same way. rest: a light on its way is a picture the browser keeps by itself; when it has not changed for this
// many frames it is let go into the stone's picture again.
export const LIGHT = { hold: 1, steps: 100, rest: 12, ahead: 14, soft: 34 } as const;

// Both layouts have a rail: on the wide board it runs under the grid, on the gates across the screen.
export const BOARD = `(min-width: 1100px), ${GATES}`;
// How near Work has to be before anything of the Crucible is in the page or asked for: its section within this
// much of the screen's height. And never before the visitor's first scroll.
export const AHEAD = 1;
// The arrival. Nothing of it is shown until every picture of it is read into memory: then all of it comes in as
// one, once, over this many ms on the site's own curve. With reduced motion it is there at once.
export const ARRIVE = 300;
// The mark the page carries while the stone stands whole under the stream's line. The stream reads it each frame
// and draws no rail while it is there (src/stream/stream.ts). It is written only once the stone has come in, and
// taken off in the same step in which the stone is taken down: no frame has the stream on nothing.
export const MARK = 'data-crucible';
