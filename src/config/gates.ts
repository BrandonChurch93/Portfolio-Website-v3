// The gates: how the whole page is laid out on a screen under 800 px wide held upright (every phone, an iPad mini
// upright, an older iPad upright). From 800 wide, and on a phone held on its side, nothing here is used and the
// page is as it was.
//
// Under the gates the stream is drawn at three places and nowhere between them:
//   1. Work's head: it strikes the word, parts in two, and each side runs to a Sun stone at its side of the screen
//      and lights it. There it goes from sight.
//   2. The smelter under the button: two stone channels come in from the sides and feed the bowl, and the pour
//      falls to the desk lamp at the head of Skills and lights the desk.
//   3. The launch: it comes out from under the form's lower edge and comes down onto the pad's stone.
// It is one stream on one route all the same (src/stream/route-gates.ts), so its leading end keeps to the scroll
// and scrolling back takes it back: between the gates the route is planned and not drawn.
//
// What stands where the stream is not: the cards, the list and the form at the screen's full width, and painted
// places behind them that pass at paces of their own (src/components/Places.tsx).

// The one rule for all of it: the style sheets write these same words, and scripts/check-gates.mjs holds them to
// it. Its first half is by width alone, whichever way the window lies: on some phones the keyboard makes an
// upright window wider than it is tall, and the page is not to change under a visitor who is typing in the form.
export const GATES = '(max-width: 479.98px), (max-width: 799.98px) and (orientation: portrait)';

export const gated = (): boolean => typeof matchMedia === 'function' && matchMedia(GATES).matches;

// Where on the desk's picture (public/media/desk-still.webp, 968 by 744) the lamp's shade is struck, as shares of
// the picture's width and height, and the way the shade faces there (SHADE_FACE in src/skills/stage.ts). The
// picture is as wide as one unit of Skills' board for each of DESK pixels.
// It is the top of the shade: the crown of its dome, just under the copper cap, where the stream strikes the live
// desk's lamp on a wide screen (SHADE in src/pieces/desk/layout.ts). On the picture's own file, which is twice
// the size, that is 348 across and 298 down. Until Dec 14 it stood at 0.3118 of the way down, which is under the
// shade's open mouth, where the bulb is: on a phone and a small tablet the stream went to the bulb and lay over
// the lamp.
export const LAMP = { x: 0.18, y: 0.2, face: -2.3, wide: 968 } as const;

// ---- the painted places
// Each is one picture, 1488 across as it was painted, cut for a phone and for an iPad by scripts/gates-pictures.mjs
// into public/media/gates. A picture is light over the page's ground and keeps its alpha.
export const DIR = '/media/gates';
// Goes on the end of each file's address, so a picture that is cut again is fetched again.
export const VERSION = 'ed8055416f';
// The cuts: the first whose rule holds is the one a screen is sent, as an AVIF. by: how many times smaller than it
// was painted (full is 1488 across, for an iPad's screen of two dots to the pixel; slim is 744, for a phone). A
// browser that reads no AVIF is sent the last one as a WebP, whatever its screen.
export const CUTS = [
  { name: 'full', when: '(min-width: 600px)', by: 1 },
  { name: 'slim', when: '', by: 2 },
] as const;

// kind: a plate stands once; a tile repeats down a stretch of the page.
// pace: how fast it passes against the page, 1 being with the page: the further off, the slower.
export const PICTURES = {
  head: { w: 1488, h: 1600, kind: 'plate', pace: 0.8 },
  ruins: { w: 1488, h: 2400, kind: 'tile', pace: 0.7 },
  wall: { w: 1488, h: 1800, kind: 'plate', pace: 0.8 },
  edges: { w: 1488, h: 2400, kind: 'tile', pace: 0.85 },
  sky: { w: 1488, h: 2000, kind: 'plate', pace: 0.6 },
  ground: { w: 1488, h: 1100, kind: 'plate', pace: 1 },
} as const;
export type Place = keyof typeof PICTURES;

// Where a plate stands. row is the line of the picture, as a share of its height, that lies on its anchor on the
// page at the moment the anchor is `at` of the way down the screen: the moment the stream is there, which is
// STREAM.anchor of the way down. Before and after, the picture is off it by what its pace makes.
export const STAND = {
  // The plain panel behind each Sun stone, 62% of the way down the picture.
  head: { row: 0.62, at: 0.66 },
  // The kilns' arches stand over the channels: the channels' high ends are this far down the picture.
  wall: { row: 0.3, at: 0.66 },
  // The ridge's line is this far down the picture, and lies on the far edge of the pad's ground.
  sky: { row: 0.835, at: 0.66 },
  // The shelf's plain top, where the pad's stone lies.
  ground: { row: 0.5, at: 0.66 },
} as const;

// A tile's ends, where it meets the ground or another picture: over how many pixels it is let go.
export const FADE = 120;
// How much of its light each picture keeps. Under 1 where something is read over it.
export const DIM = { head: 1, ruins: 0.9, wall: 1, edges: 1, sky: 1, ground: 1 } as const;
// How far off the screen a place is when its picture is fetched, in screens, and how far off when it is let go
// again: a picture far up or down the page is not held in memory (its file is the browser's to keep).
export const AHEAD = 1;
export const AWAY = 2.5;
// How long a picture takes to come up once it is read, in milliseconds.
export const ARRIVE = 300;
// A pass runs from this share of a screen before a picture's box comes in to as much after it has gone
// (src/components/passing.ts).
export const REACH = 0.3;

// The seat each Sun stone has at Work's head: the quarry's own pier, front on (the pier-front pictures of src/config/walls.ts),
// at the stone's size. hold is how much of its lit copy shows once the stream has lit the stone.
export const SEAT = { hold: 0.75, ms: 320 } as const;

// Gate 3, the launch (src/contact/stage.ts). The stream comes down the page unseen and first shows at the lower
// edge of the form's plate. In the stream's own units: under is how far above that edge the unseen stretch ends
// (the plate lies over the stream's drawing, so nothing is seen above the edge), ease over how far it comes to
// its whole strength from there, and turn how far above that it has come round to fall straight.
export const LAUNCH = { under: 5, ease: 5, turn: 6 } as const;

// Skills under the gates (src/skills/gate.ts, SkillsLab.module.css). line: how far down the screen a row's top has
// come when its thing lights: the line the stream's leading end keeps (STREAM.anchor). dim: how much of itself a
// thing shows until then. ms: over how long it comes up, and over how long the desk's lights come on at the strike.
export const QUIET = { line: 0.66, dim: 0.3, ms: 900, desk: 520 } as const;
