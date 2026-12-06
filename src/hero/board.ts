import { DEBRIS, HOST, RIM, SOURCE, SPIRE, WORLD as PLANET, drawn } from '../pieces/world/layout';

// The hero as built (BRIEF.md, Settled, "The hero, the city at rest"): where everything stands, on a board 1460
// units wide that is drawn as wide as the screen up to 2400 px, as the other sections are. The wireframe he approved
// (./plan.ts, /lab/hero-draft) is where these places come from. The screen's height is part of it: his words are set
// from the top of the screen and the tip of the world's spire hangs a set way under them, or lower on a tall
// screen, where that would bring the world's torn edge into sight. The page's stylesheet works that out, and
// these are the numbers it does it with. Lengths are in units.

export const BOARD = { w: 1460, least: 1100 };
export const CX = BOARD.w / 2;

// His words: the block is about this tall. Its top is a third of the way down the screen less this much, and never
// nearer the top of the screen than least. The spire's tip keeps this far under the block. On a screen much taller
// than the board is wide the world rests at the screen's foot (CITY.show), and the room between the words and the
// spire grew without end: 600 px of empty sky at 4K and 850 on an upright screen laid out wide. There the words
// come down with the world, so that room is never more than `give` over the gap. On a laptop, a 1080p screen and an
// iPad held sideways that is never reached, and they are as they were (?words=third puts them back everywhere).
export const WORDS = { w: 960, tall: 330, least: 90, third: 0.33, rise: 146, gap: 20, give: 210 } as const;
const tip = drawn(0, SPIRE.tall, 0)[1], r1 = (v: number): number => Math.round(v * 10) / 10;
// The world, as it is drawn, measured down from the tip of its spire: how far over the tip its host begins, how
// tall its host is, the top of the dome, its torn edge at the sides, the underside of the core, where the stream
// leaves it, and the lowest of what broke away.
export const CITY = {
  // The most of the world under its top that shows at rest: the skyline and the land, down to the land's front
  // edge. On a tall screen the world rests lower, so that the tear and the core stay under the foot of the screen
  // until the page is scrolled.
  show: 75,
  over: r1(tip),
  tall: HOST.tall,
  pole: r1(drawn(0, 0, 0)[1] - tip),
  edge: r1(drawn(PLANET.half, -RIM, 0)[1] - tip),
  source: r1(drawn(...SOURCE)[1] - tip),
  low: r1(drawn(0, DEBRIS.low, 0)[1] - tip),
} as const;
// A screen that is short for its width. The board is as wide as the screen, so on such a screen the world is too
// tall for what is left under his words, and the first screen ended partway down the city: in a window of 1920 by
// 970 the land's front edge was 61 px under the foot of the screen, which cut the pyramid and the neighbourhood's
// front row through their walls. So the board is never wider than `k` times the screen's height. On such a screen
// the whole of it, his words and the world alike, is a little smaller and stands centered, and the first screen
// ends where it ends on every taller screen: at the land's front edge (CITY.show). `k` is the widest a screen can
// be for its height and still end there, by the stylesheet's own sums: about 1.8085. A screen no wider for its
// height than that is not touched, 1920 by 1080 and 1440 by 900 among them, and the hero in a window of 1920 by
// 970 is 8.6% smaller. Two things hold it. The board is never narrower than `least` pixels on a screen that wide
// or wider: his words are not to be smaller than they are on a screen 1280 wide, so a screen 1280 by 620 is left
// as it is. And the board never gives up more than `most` of the width it would have had: 12.9% is the most any
// window he was shown gave up (pick 10, Nov 30). Past either, the land's front edge is under the foot of the
// screen again, by less than it was. The stylesheet has the rest.
export const FIT = { k: (BOARD.w * (1 - WORDS.third)) / (WORDS.tall + WORDS.gap + CITY.pole + CITY.show - WORDS.rise), least: 1280, most: 0.129 } as const;
// The night sky (src/hero/sky), which also draws the glow behind and above the world. It ends at the world's torn
// edge, under which the world and what broke away fill the screen's width, and its canvas a little under that.
// The ground kept clear round his words, the glow's reach and how far under the top of the dome its middle is, the
// moon in one upper corner and the band of far stars across the other.
// In the new look whole (isNewLook in src/pieces/world/layout.ts) `deeper` takes the place of the glow's own: picture
// 10's dust is a low bank behind the city under a dark sky, and this glow climbed well over it, so there its top is
// lower (the list's 14, built by the plan of Nov 28 on his word of that day on the list as a whole; the sky's glow is
// his ruling, and to every other visitor it is as it was). Its height there was set by measure against picture 10,
// not by him. The stars do not follow it: they fade into the glow as it was (`fade` in the sky's plan,
// src/hero/sky/index.ts), so every star and every meteor is where it was.
export const SKY = {
  tail: 60,
  clear: { rx: 560, ry: 250 },
  glow: { rx: 780, ry: 540, down: 60 },
  deeper: { glow: { ry: 420 } },
  moon: { x: 1296, y: 132, r: 46 },
  band: { x: 210, y: 150, rx: 420, ry: 54, turn: -24 },
} as const;
// The sky goes by a touch slower than the land as the page is scrolled, which sets it further off: the share of the
// way the page has gone that it hangs back (HeroLab.module.css moves the sky's canvas and the block of stars beside
// it, each by one transform, on a desktop). 0 leaves it out, and the sky goes by with the page as it did.
// It stands at 0. With the sky's canvas under a movement tied to the scroll, the first screen at rest was measured
// not to be drawn as it was (why is not yet found), and at rest it is not to change. The trial's value was 0.08.
export const LAG: { sky: number } = { sky: 0 };
// Work, under the world: how far under the lowest of what broke away its bar is, so the torn underside, the core
// and what broke away fill a screen with nothing of Work in sight. How wide the stand in for the bar is, and how
// much page follows on this page, where Work itself is not.
export const WORK = { under: 480, bar: 360, tail: 300 } as const;

// The hero's world is the new one, built to picture 9's layout (src/pieces/world/). He asked for it on the page on
// Nov 15, before it was finished, so the page scrolls from the hero to Contact (BRIEF.md, Settled, Hero). The one
// before it (src/pieces/skycity/) is set aside and is on no page.
export const WORLD = { shown: true, piece: 'world' } as const;
