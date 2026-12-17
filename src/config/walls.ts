// The quarry at Work's sides (src/components/Walls.tsx). At each side of Work stand the ruins of a quarry town:
// walls of cut stone with doorways, stairs and carved bands, and small torches burning on them; and under each
// Sun stone stands a pier of the same stone, with a round socket the stone sits in. All of it is cut by a script
// from three painted plates of one stone, one for each side and one for the pier: so the stone at Work's sides is
// one piece and nothing stands there that is not that stone.
// The quarry is there, dim and readable, from the moment Work's word comes into the window, and no sooner
// (ENDS): its torches are part of the picture, lit and still, and dimmer than the stream. It comes up with the
// word, whole (TURN), and from there it goes by a little more slowly than the page (PACE). At the cards it
// calms down (BACK): it stands back from them, dimmer, so the cards have clear dark ground round them. While
// the stream is by the Sun stones its light lies on the stone beside it. Nothing here follows the pointer, and
// nothing here can change the stream: all of it lies under the stream's own drawing, is told where the stream's
// leading end is (src/whole/hub.ts) and hears the event Work's section sends for a strike. This file imports
// nothing.

// One unit of the page is the sun stone's width over this: 1 px in a window 1728 px wide, 1.24 px at 2560. The
// piers, the quarry's two ends and the light are measured in it, and in a window up to 1728 px wide the quarry
// is too: so there it stands to the stone, to the cards and to the stream's way as it does at 1728. In a wider
// window the quarry has a unit of its own (OWN, below).
export const STONE = 90.25;

// The frame the quarry is laid in: the picture of Work at rest, in its own pixels. unit: how many units one of
// those pixels is laid at. wide: the frame's width, and mid its middle column, which is the page's middle. word:
// the row of the middle of the word's letters. foot: the row that stands at the foot of the window at the
// picture's own moment, when the page rests with the word in sight. A place below is in these pixels, and a
// cut's size in the cut's own.
export const PICTURE = { unit: 0.625, wide: 2752, mid: 1376, word: 1312.5, foot: 1536 } as const;
// Where the middle of the word's letters is in the title's own box, as a share of the box's height from its top.
// The quarry is laid by it: so it stands to the word as the frame has it.
export const WORD = 0.4717;

// A side's quarry, as it is cut. wide and tall: the cut's size, in its own pixels. unit: how many units one of
// those pixels is laid at: 3/4, so the quarry stands 1.2 times larger than the frame's pixels have it, 612 by 1344
// units; the units are the quarry's own (OWN, below). top: the frame's row its first row is laid at, which is
// the frame's own first; the frame's foot is 1280 rows down the cut, and under that the same painting goes on:
// it is what comes up beside the cards. in: how far its inner side stands from the frame's middle, in the
// frame's pixels. The left one's outer side is the frame's left edge, the right one's its right edge: in a
// window too narrow for all of it the outer part is out past the window's edge, and in a wider one the quarry
// stands at the window's edge.
export const QUARRY = { top: 0, wide: 816, tall: 1792, unit: 0.75, in: 396.8 } as const;
// The quarry's own unit. The page's unit grows more slowly than the window: it is 1 px in a window 1728 px wide
// and 1.24 px at 2560. A quarry laid by it holds 35 in 100 of the window's width a side at 1728 and under 30 at
// 2560, and there its first row stands 250 px under the window's top where the page rests: two blocks low in the
// corners, where the frame's stone fills the height. So in a window over `wide` px wide the quarry is laid by a
// unit of its own: the window's width over `wide`, so it holds the share of the width it has at 1728. The
// window's height does not tell in it (ruled Dec 10): a window of any height holds that share. The frame's foot
// is at the window's foot where the page rests, so in a window lower than the frame (PICTURE.foot rows at
// PICTURE.unit, 960 units: a window under 5 ninths of its width tall) the frame's first rows are over the
// window's top there and the towers run out of it, as they do by the page's unit in a low window up to `wide`
// px wide. It is never more than `most`, at which the full cut is drawn at 1.2 of its own pixels: that is what a
// window 3840 px wide draws it at by the page's unit, and the bytes are held before the pixels. And it is never
// less than the page's unit: in a window up to `wide` px wide and from 3821 px wide up the quarry is laid by the
// page's unit, as it always was. The frame is put up from its foot, which stays at the window's foot where the
// page rests. The quarry's upper end is not put up with it: it stays by the word (ENDS), and the quarry's first
// row is never over it (TURN). A pier is held to its Sun stone and does not grow, and the lower end is as tall
// as it was. With reduced motion the quarry is laid by the page's unit in every window: what the browser keeps
// of it there is not to grow (ruled Dec 10).
export const OWN = { wide: 1728, most: 1.6 } as const;
// The cut's inner side is no line: the stone ends before it by its own outline, and no stone stands in the cut's
// last `clear` columns. So where the quarry is seen at its whole width it ends as the painting has it. bare: over
// row `rows` of a side's cut its inmost `cols` columns hold nothing at all (the left one's inmost 80 hold nothing
// from top to foot). A box of the quarry that holds only those columns has nothing to show over that row, and
// keeps no picture of it. The narrowest step first; the last is the cut's whole width: over that row a side's
// cut holds nothing in any column.
export const INNER = {
  clear: 48,
  bare: [
    { cols: 80, rows: { left: 1792, right: 1040 } },
    { cols: 144, rows: { left: 840, right: 840 } },
    { cols: 200, rows: { left: 704, right: 728 } },
    { cols: 288, rows: { left: 592, right: 648 } },
    { cols: 336, rows: { left: 592, right: 504 } },
    { cols: 372, rows: { left: 504, right: 496 } },
    { cols: 816, rows: { left: 32, right: 76 } },
  ],
} as const;

// How fast the quarry goes by against the page (1 is the page's own pace), once it has come up with the word
// (TURN). It is the deepest thing at Work's sides, and no deeper than the room behind Skills (./room.ts, whose
// far wall goes by at 0.85 and whose abyss at 0.65): against the cards it goes 250 px in 1000 px of scroll. At
// 0.22, as it was until Dec 11, it went 780, and the eye went to the stone behind the cards (ruled Dec 11).
export const PACE = 0.75;
// The pace of the frame's own line: the quarry as the picture of Work at rest has it at the picture's own
// moment, and going by at this pace from there. The quarry does not go at it. That line says one thing only:
// where the quarry leaves the word (TURN), which is where it left it at 0.22.
export const DEEP = 0.22;
// How far past each edge of the screen a pass begins and ends, as a share of the screen's height
// (Walls.module.css has the same number, as view(block -100%) and as 150vh). A slow piece is far from where its
// box is by the time it leaves the window, so a pass reaches a whole screen past each edge.
export const REACH = 1;
// How far past an edge of the screen a box of the quarry is still counted as in sight, as a share of the screen's
// height: the quarry's picture in a box is kept by the browser only while the box is this near and the quarry has
// something to show in it (Walls.tsx turns it into each piece's share of its pass, as --from and --till).
export const SIGHT = 0.2;
// The quarry's lower end (ENDS) holds nothing to read in: its band is kept only while it is within this much of a
// screen of the window (Walls.module.css has the same number, as view(block -10%)). On the way to the cards the
// band is still under the window's foot: at a fifth of a screen it was kept there together with the pieces
// beside the bar, which are let go just before the cards fill the window.
export const CLOSE = 0.1;

// The pier under a Sun stone, as it is cut: its size, and where the middle of its round socket is from its upper
// left corner. A pixel of its cut is laid as the frame's are, at 5/8 of a unit: the pier is held to the Sun
// stone's size, and does not grow with the quarry. The socket is a little smaller than the stone, so the stone
// covers it and the carved ring shows round the stone. It goes with the page, as the stone does. Its last 60
// units thin away into the ground's dark, so it ends on no line. The right pier is the left one's picture turned
// over.
export const PIER = { wide: 256, tall: 416, seat: [152.21, 146.21] } as const;

// Where the quarry may be seen, in units. It lies over the page, where the hung pieces lie, and only where the
// page is empty (seenIn, below). over: it begins this far over the top of Work's word, in every window (ruled
// Dec 10: the quarry comes in at Work's own word, and none of it is seen in the fall under the first screen,
// which is the planet's debris' and the hung pieces'). Nothing is laid at that end and nothing is thinned there:
// the quarry's first row is never over it (TURN, below), so what ends the stone there is the towers' own
// outline, as the painting has it. The hung pieces over Work go by over that end and never on it (./hung.ts).
// short: the quarry ends this far short of Work's last block, which is at the cards' foot or over it in every
// window: the last block begins 130 units under the cards at the most (WorkLab.module.css), and under the cards
// no card stands before the stone, so no stone stands there. foot: at its lower end the quarry goes into the
// ground's own colour over this far, so that end is no line and a later piece can join it. ease: how much of
// the ground's colour lies there at nine even steps of the way from ground to clear, the steps the room behind
// Skills ends by (./room.ts). The picture's own foot is eased into the ground over `foot` units too, by the
// same steps, in the picture itself: at its own pace the quarry goes by nearly with the page, and in most
// windows its last row comes up over the lower end (by about 230 px in a window 1728 px wide, whatever its
// height, as that end comes into the window), with bare ground between the two.
export const ENDS = { over: 100, short: 130, foot: 160, ease: [1, 0.957, 0.844, 0.684, 0.5, 0.316, 0.156, 0.043, 0] } as const;
// How the quarry stands at the cards (ruled Dec 11: beside the cards the stone was a pixel from a card's rim,
// lighter than the room behind Skills, and went by at 780 px in 1000 against them). off: no stone stands
// within this many units of the cards' own box, over the first row or beside any row: the cards have clear
// ground round them. It is measured from the cards as they are laid, and from nothing over them. ease: over
// this many units more the stone is eased into the ground's own colour, by ENDS.ease, round the cards' upper
// outer corner on a quarter circle: so the stone ends on no line there. dim: from that line over the first
// row down, this much of the ground's colour lies on the stone that is left, eased in over the same `ease`
// units above the line; the stream's own drawing lies over the quarry and is not dimmed. In a window 1728 by
// 1117 px the stone at the page's edge then shows about the light the room behind Skills shows at rest.
export const BACK = { off: 100, ease: 100, dim: 0.45 } as const;
// How the quarry comes in (ruled Dec 11). It stands whole, its first row on its upper end, and comes up into the
// window with the word, at the page's pace. The frame has a line of its own (DEEP): where that line has brought
// the first row down to the upper end, the quarry leaves the word and goes on at its own pace (PACE), and it
// never goes faster or slower again: its pace goes one way only, from the page's down to its own. So its first
// row is never over the upper end, and no row of the towers is ever cut there. TURN: the change of pace is
// rounded over this many units of scroll before that and as many after, so the quarry slows to its own pace
// and does not stop short: over 100 px of scroll in a window 1728 px wide.
export const TURN = 50;

// The parts of a side the quarry is seen in: boxes that go with the page and cut the quarry to themselves, px in
// the page's box. from and to: a box's upper end and its lower. near and far: its outer side and its inner, from
// the page's edge on its own side.
export interface Seen { id: 'a' | 'b' | 'c' | 'd' | 'e'; from: number; to: number; near: number; far: number }
// THE RULE: the quarry's stone ends on no straight line, unless the bar stands before that line; and no stone
// stands within BACK.off units of the cards. So the stone is seen where the page is empty, right up to the bar,
// and short of the cards. The rim is the line BACK.off over the cards' top:
//   c  at the page's edge, from the quarry's upper end to the rim, a pixel short of the cards' line;
//   a  over the bar, between c and the quarry's inner side, from the quarry's upper end to the bar's top;
//   b  beside the bar, between c and a pixel short of the bar, from the bar's top to the rim;
//   d  under the bar's foot, between b and the quarry's inner side, from the bar's foot to the rim;
//   e  at the page's edge beside the cards, from the rim to the quarry's lower end, BACK.off short of the
//      cards' line.
// What ends each: at the quarry's upper end the stone ends by its own outline, as it does at the quarry's inner
// side (INNER, TURN); its lower end is eased into the ground (ENDS); at the rim, and down e's inner side, the
// stone is eased into the ground too (BACK.ease); every other side is the bar's rim.
// inner: the quarry's inner side. lines: the quarry's upper end, the bar's top, the bar's foot, the cards' top and
// the quarry's lower end. bar and cards: a pixel short of the bar and of the cards. back: how far the stone
// stands back from the cards. A part that has no room in a window is given no size, and all five are always
// there.
export const seenIn = (inner: number, lines: readonly number[], bar: number, cards: number, back: number): Seen[] => {
  const [top, over, under, row, foot] = lines;
  const c = Math.max(0, Math.min(inner, cards)), b = Math.max(c, Math.min(inner, bar)), rim = Math.max(top, Math.min(row - back, foot));
  const part = (id: Seen['id'], from: number, to: number, near: number, far: number): Seen => ({ id, from, to: Math.max(from, to), near, far: Math.max(near, far) });
  return [part('a', top, Math.min(over, rim), c, inner), part('b', over, rim, c, b), part('c', top, rim, 0, c), part('d', under, rim, b, inner), part('e', rim, foot, 0, Math.min(c, cards - back))];
};

// A window wide enough for the two columns and the stones (WorkLab.module.css): a narrower one has no quarry and
// is asked for none of its pictures.
export const BOARD = '(min-width: 1100px)';

// The pictures: at each side the quarry and its lit copy, and the pier with its lit copy, each an AVIF with a
// WebP beside it for a browser that takes none. Two cuts: `full` at the cut's own pixels, and `slim` at 5/8 of
// them. The quarry lays a slim pixel at 1.2 units, so the slim cut has the pixels for a window up to 1270 px wide
// at scale 1, where a unit is 0.84 px. It is sent to every window under 1440 px wide all the same, for its bytes
// (ruled Dec 10): from 1271 to 1439 it is drawn larger than its pixels, 1.1 times at the most. A window from
// 1440 px wide or a dense screen takes the full cut. The first cut whose `when` holds is the one a browser takes,
// as in a <picture>.
export const DIR = '/media/walls';
export const CUTS = [
  { name: 'full', when: '(min-width: 1440px), (min-resolution: 1.25dppx)' },
  { name: 'slim', when: '' },
] as const;

// The light. The stream is away from a side's Sun stone while its leading end is `far` or more short of the
// stone, along its route: the quarry is at rest, dim. From there the light comes with the stream's end, evenly,
// and it is whole when the end is within `lead` of the stone: then the lit copy lies on the stone at `hold`,
// steady. The copy is the same stone as the stream's light leaves it: lit on the outer side of the stream's way,
// the more the nearer the stream's line, and still warm; in shade between the stream's way and the cards, where
// the stream's own glow lies on it; and clear elsewhere. It is whole down the upper four tenths of the quarry's
// picture and clear from six tenths down: the stone under the stream's end stays dim. As the stream draws back
// the light goes down the same way. far and lead: in units along the stream's route.
// The light is whole while the stream's end is still coming down beside the first card, about 140 units short of
// the stone; and where the page rests with the bar at the window's top the end rests short of the stone too
// (measured on Dec 9 in a window 1728 by 1117 px: 62 px short). The stone's place along the route is asked by the
// stone's middle, which lies 2 to 11 units past where the stream lands on the stone. steps: the light is written
// in this many even steps from none to whole, so an end that barely moves writes nothing. rest: a light on its
// way is a picture the browser keeps by itself; when it has not changed for this many frames it is let go into
// the stone's picture again. peak: what a strike lifts the light toward (STRIKE). No level of any picture here is
// over 200 of 255, lit or not: the script that cuts them holds them under it, as they are read back from their
// files.
export const LIGHT = { hold: 0.75, peak: 1, far: 400, lead: 160, steps: 100, rest: 12 } as const;

// A strike on a side while the stream is by its stone lifts the light from the hold toward the peak, and it
// falls back to the hold. ms: how long that takes, all of it; the light is at its strongest at once. ease: how it
// falls back, fast at first. lifts: how far toward the peak, for a light, a middling and a hard strike; hard:
// from which strength, as the stream tells it, a strike is the middling one and the hard one (in Work's two
// columns the stream tells of none under 0.7: one the visitor came to slowly is 0.7, one at full pace is 1).
// every: a side's light is lifted again no sooner than this after it last came up, in ms: the stream may tell of
// eight strikes a second on a side, and a quarry that answered each would flicker. With it no side's light comes
// up more than three times in a second.
export const STRIKE = { ms: 420, ease: 'cubic-bezier(0.2, 0.7, 0.3, 1)', lifts: [0.5, 0.75, 1], hard: [0.8, 0.93], every: 350 } as const;

// How near Work has to be before anything of the quarry is in the page or asked for: its section within this much
// of the screen's height, above the screen or below it. And never before the visitor's first scroll.
export const AHEAD = 1;

// The arrival. Nothing of the quarry is shown until every picture of it is read into memory, on both sides: then
// all of it comes in as one, once, by how clear it is, over this many ms on the site's own curve (--ease-settle
// in src/styles/tokens.css). With reduced motion it is not eased: it is there at once, when the pictures are read.
export const ARRIVE = 300;
