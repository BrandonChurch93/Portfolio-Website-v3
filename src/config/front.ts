// The Sun stones stand in front of the ruins (Dec 10). Where the stream's end comes down to a Sun stone, the
// stone, the pier under it and the quarry's wall behind them were one evenly lit sandstone: the same colour,
// the same light, the same grain, and nothing said which was near. Two things set them apart, near to far:
//   the disc   a polished bronze, deep in its channels and bright where it is rubbed, with a thin catch of the
//              room's light on its rim (stoneFrag in src/stream/shaders.ts);
//   the pier   deeper in its joints and hollows and less red, under a top course left as it is cut, which is
//              its lit upper edge. It has more light and dark in it than the ruins behind it, as a near thing
//              has. That is a second pair of its two pictures, toned from the first by scripts/piers.mjs
//              (src/components/Walls.tsx lays one pair or the other).
// Nothing is laid over the ruins or over the pier for it, and the page has no layer more than it had: the
// ruins' torches pass on every side of a pier as the page goes, and a shade there would dim them.
// FRONT turns both as one, and it is one number. 0: none of it. The stone's shader is what it was to the letter
// and a window is sent the pier's first pair. 1: the one that was picked. A share between the two is a share of
// the disc's bronze and of its catch; the pier's tone is in its pictures, so it is whole from any FRONT over 0.
// This file reads nothing.
export const FRONT = 1;

const part = (at: number) => Math.round(Math.min(1, Math.max(0, FRONT)) * at * 1000) / 1000;

// The disc. bronze: how much of the stone's metal is the bronze, all of it at 1.
// tone: the bronze, along the palette's four metals in a row (0 bronze-deep, 1 bronze, 2 copper, 3 copper-light):
// where a point is not rubbed, and how much further along where it is rubbed bright.
// polish: its roughness, as the copper has its own: the least, what the patina in the channels adds and what
// rubbing takes off. Polished, its flats show the dark room and its slopes the room's one light.
// The catch: the room's light on the rim, on the side the light comes from (`from`, with y down the page, the
// same on both stones: it is the room's light, and the right stone is not the left one's mirror in this). much:
// how bright, as a share of the palette's copper-light. band: where across the rim it lies, in radii of the
// stone: clear, whole, whole, clear. keen: how fast it falls away along the rim from where the light comes from.
// It is a catch and not a glow: it lies on the rim's own metal, is no wider than the rim, and lights nothing.
// struck: how much of the bronze a stone keeps once the stream has lit it. 0: lit, its metal is the copper it
// was, and it lights as it did to the letter. 1: lit, it is the same bronze, with the stream's light on it.
// It is 1 since Dec 11, as a trial: 0 puts the copper back.
export const DISC = {
  bronze: part(1),
  tone: [0.5, 1.4],
  polish: [0.1, 0.25, 0.03],
  catch: { much: part(0.85), band: [0.9, 0.922, 0.95, 0.985], from: [-0.6, -0.8], keen: 3 },
  struck: 1,
} as const;

// The pier's two pictures, the stone and its lit copy, by the names of their files (the cut and the kind come
// after, as src/config/walls.ts has them). plain: as the pier was cut, and as it stood before. front: the same
// two, toned. A window is sent one pair and never the other.
export const PAIRS = { plain: { dim: 'pier', lit: 'pier-lit' }, front: { dim: 'pier-front', lit: 'pier-front-lit' } } as const;
export const PAIR = FRONT > 0 ? PAIRS.front : PAIRS.plain;

// The tone that makes the front pair of the plain one (scripts/piers.mjs works it, on both pictures alike, so
// the lit copy still fits its stone). A pixel's light is 0.2126 of its red, 0.7152 of its green and 0.0722 of
// its blue, of 255. pivot: at this light and over it a pixel keeps its light, so the lit edges of the courses
// stay where they were. power: under the pivot a light L goes to pivot * (L / pivot) ^ power, so the darker a
// pixel is the further down it goes: the joints and the hollows go deep and the faces less. top: the rows of the
// pier's cut (of PIER.tall in ./walls.ts) between which the tone comes in, by the steps the quarry's own ends
// are eased by (ENDS.ease), so the broken top course is left as it is cut. hue: what green and blue are
// multiplied by before the light is set, so the stone is less red; red, green and blue then keep their shares.
// solid: a pixel that is partly clear has the tone by how solid it is, to this power: at 2 a pixel half clear
// has a quarter of it. The pier's foot goes clear so that it ends on no line, and a torch of the ruins stands
// behind it for part of the way: its flame and its pool are seen through the foot as they were.
// How clear a pixel is is never touched: the pier's outline and its foot are the first pair's.
export const TONE = { pivot: 110, power: 1.6, top: [48, 68], hue: [1.06, 1.18], solid: 2 } as const;
