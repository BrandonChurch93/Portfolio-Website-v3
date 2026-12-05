import { palette } from '../config/palette';
import { SCENE, hexRgb, type Cut } from './plan';

// The scene's sky: the site's dark ground, the haze over the horizon and a few warm stars, worked out once from
// the plan's numbers into one picture, and again only when the frame is a new size. Nothing here moves. No canvas
// is used: with one in the page every frame the page asked for was a full one, drawn on or not (measured), and a
// picture read back from a canvas is not the same in every browser.

// Where the stage is in the frame: the frame's size, the stage's corner in it, and how many pixels one of the
// stage's units is.
export interface Place {
  w: number;
  h: number;
  x: number;
  y: number;
  k: number;
}

// The picture holds at most this many pixels: the sky is soft, and a big screen is not asked for more.
const MOST = 2.2e6;
// The dither's tile. Without it the dark steps of the haze show as bands.
const TILE = 64;

// A row of numbers from 0 to 1 that is the same every time for the same first number.
const dealer = (seed: number) => (): number => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};

// The stars are dealt over a field wider and taller than any screen, hung from the middle of the frame's top, so
// a window that is pulled wider uncovers more of the same sky.
const FIELD = [5200, 2600] as const;
const STAR_HUES = [palette.copper, palette['copper-light'], palette.hot].map(hexRgb);

// A whole number from 0 to 255, the nearest.
const level = (v: number): number => (v <= 0 ? 0 : v >= 255 ? 255 : (v + 0.5) | 0);

// The sky as a picture's file. It is the frame and a margin all round it (in the frame's pixels), so the sky can
// slide. The file is the plainest there is, every pixel as three numbers, so it is the same in every browser.
export function skyFile(cut: Cut, at: Place, margin: number): Blob {
  const cw = at.w + 2 * margin, ch = at.h + 2 * margin;
  const s = Math.min(Math.min(devicePixelRatio || 1, 2), Math.sqrt(MOST / (cw * ch)));
  const W = Math.max(1, Math.round(cw * s)), H = Math.max(1, Math.round(ch * s));
  // The file's head, then the rows from the last to the first, blue before green before red, each row filled out
  // to a whole number of fours.
  const HEAD = 54, row = (W * 3 + 3) & ~3;
  const file = new Uint8Array(HEAD + row * H), head = new DataView(file.buffer);
  file[0] = 0x42;
  file[1] = 0x4d;
  head.setUint32(2, file.length, true);
  head.setUint32(10, HEAD, true);
  head.setUint32(14, 40, true);
  head.setInt32(18, W, true);
  head.setInt32(22, H, true);
  head.setUint16(26, 1, true);
  head.setUint16(28, 24, true);
  head.setUint32(34, row * H, true);
  const spot = (i: number, j: number): number => HEAD + (H - 1 - j) * row + i * 3;

  const sky = cut.sky, half = cut.stage[0] / 2, n = sky.haze.length;
  // Each haze is one curve across and one curve down: the two are worked out once and multiplied.
  const across = sky.haze.map((hz) => {
    const line = new Float32Array(W);
    for (let i = 0; i < W; i++) {
      const u = Math.abs((i / s - margin - at.x) / at.k - sky.middle) / half / hz.wide;
      line[i] = Math.exp(-u * u);
    }
    return line;
  });
  const deal = dealer(SCENE.stars.seed), noise = new Float32Array(TILE * TILE);
  // From a half under to a half over, so the dithered sky is as bright as the sky asked for.
  for (let i = 0; i < noise.length; i++) noise[i] = deal() - 0.5;
  const [gr, gg, gb] = SCENE.ground;
  const down = new Float32Array(n);
  for (let j = 0; j < H; j++) {
    const sy = (j / s - margin - at.y) / at.k;
    const out = 1 - Math.min(1, Math.max(0, (sy - sky.horizon - sky.sink[0]) / sky.sink[1]));
    for (let q = 0; q < n; q++) down[q] = Math.exp(-Math.max(0, sky.horizon - sy) / sky.haze[q].tall) * out;
    const tile = (j % TILE) * TILE;
    let o = spot(0, j);
    for (let i = 0; i < W; i++) {
      let r = gr, g = gg, b = gb;
      for (let q = 0; q < n; q++) {
        const a = down[q] * across[q][i], c = sky.haze[q].color;
        r += a * c[0];
        g += a * c[1];
        b += a * c[2];
      }
      const d = noise[tile + (i % TILE)];
      file[o] = level(b + d);
      file[o + 1] = level(g + d);
      file[o + 2] = level(r + d);
      o += 3;
    }
  }

  // The stars: over the dishes only, thinning out as they come down to them. Each is a small round dot with a
  // soft rim, laid over the sky by its own strength.
  const S = SCENE.stars, floor = at.y + cut.keep * at.k, count = Math.round((S.per * FIELD[0] * FIELD[1]) / 1e6);
  const star = dealer(S.seed + 1);
  for (let k = 0; k < count; k++) {
    const x = at.w / 2 + (star() - 0.5) * FIELD[0], y = star() * FIELD[1], big = star(), lit = star(), hue = star();
    if (x < -margin || x > at.w + margin || y > floor) continue;
    const thin = Math.min(1, (floor - y) / S.thin), bright = S.bright[0] + (S.bright[1] - S.bright[0]) * lit * lit * lit;
    const rad = (S.size[0] + (S.size[1] - S.size[0]) * big * big) * s, cx = (x + margin) * s, cy = (y + margin) * s;
    const [hr, hg, hb] = STAR_HUES[Math.min(STAR_HUES.length - 1, Math.floor(hue * lit * 1.6 * STAR_HUES.length))];
    // A dot smaller than a pixel is as much fainter as it is smaller.
    const most = bright * thin * Math.min(1, Math.PI * rad * rad);
    for (let j = Math.max(0, Math.floor(cy - rad - 1)); j <= Math.min(H - 1, Math.ceil(cy + rad + 1)); j++) {
      for (let i = Math.max(0, Math.floor(cx - rad - 1)); i <= Math.min(W - 1, Math.ceil(cx + rad + 1)); i++) {
        const a = most * Math.min(1, Math.max(0, rad + 0.5 - Math.hypot(i + 0.5 - cx, j + 0.5 - cy)));
        if (a <= 0) continue;
        const o = spot(i, j);
        file[o] = level(file[o] + (hb - file[o]) * a);
        file[o + 1] = level(file[o + 1] + (hg - file[o + 1]) * a);
        file[o + 2] = level(file[o + 2] + (hr - file[o + 2]) * a);
      }
    }
  }
  return new Blob([file], { type: 'image/bmp' });
}
