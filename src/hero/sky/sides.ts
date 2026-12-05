import { stats } from '../../hooks/registry';
import { DEPTH, depthWanted } from '../depth';
import { SPLAT, TILT, beside, type V3 } from './field';
import type { SkyPlan } from './index';
import { sideRoom } from './room';

// The sky beside the board. On a screen wider than the board (2400 px) the sky's own canvas ends at the board's
// sides, where its box fades into the ground (HeroLab.module.css), and the screen beside it had fourteen small
// points set out in tiles. Here the field of fine stars goes on to the screen's edges: the stars the field's own
// law puts there (beside, in field.ts), painted once into a plain canvas on each side by the sums the sky's
// shaders do (a star's light spread over the pixels it falls on, the palette's tones, the same grain), and laid
// on the page under the sky's box. Each canvas lies under the faded side of the sky as well, with the sky's own
// stars there in their own places: as the sky's box fades out over it a star keeps its light, and only the band,
// the bright few, the glow and whatever moves fade, as they did.
// The canvases are laid on plainly, with no blend mode of their own. The ground under them is black (the page's
// ::before in HeroLab.module.css) and a pixel is as clear as its brightest channel, so its light comes out the
// same as added. A blend mode here, on a canvas nothing keeps apart from the page, has the browser draw the whole
// page through one more surface the size of the window on every frame, the stream's canvas with it; drawn by
// software at 150%, single rows of the stream and of the world came out a level or more off (Still 286).
// Nothing is drawn after that: no frame, and nothing to load. The sky tells it when it has been built and when the
// browser has taken its graphics away (index.ts), and a window made wider or narrower is painted again here.
// Not where the sky's box does not fade. On a screen short for its width the board is held narrower than the sky's
// box (FIT in ../board.ts): the stars are measured from the sky's box, which they go on from, and only the block
// from the board, which it lies on (room.ts).
// Where the first screen's depth is on (../depth.ts) the sky and these go a little to either side with the pointer,
// as one sheet. So each canvas is painted that much wider at the screen's edge, with the stars that stand there, and
// the block cuts it off at the edge: the side the sheet has left is never bare.

export interface Sides { paint(p: SkyPlan, s: number, W: number, H: number): void; hide(): void; dispose(): void }

// The stylesheet's two numbers (HeroLab.module.css): the screen the sky's box fades on, and how far in from each
// of its sides, as a share of its width.
const WIDE = DEPTH.wide, FADE = 0.09;

// The sky's shaders' own sums (shaders.ts): a gaussian's light over the whole of one pixel, and the grain.
const erf1 = (x: number): number => { const x2 = x * x, e = Math.sqrt(1 - Math.exp((-x2 * (1.2732395 + 0.147 * x2)) / (1 + 0.147 * x2))); return x < 0 ? -e : e; };
const pix = (c: number, sig: number): number => { const k = 0.70710678 / sig; return 0.5 * (erf1((c + 0.5) * k) - erf1((c - 0.5) * k)); };
const mixu = (x: number): number => { x ^= x >>> 16; x = Math.imul(x, 0x7feb352d); x ^= x >>> 15; x = Math.imul(x, 0x846ca68b); x ^= x >>> 16; return x >>> 0; };
const h2 = (x: number, y: number): number => mixu((x + 1048576) ^ mixu((y + 1048576 + 0x9e3779b9) >>> 0)) / 4294967296;
const shown = (c: number): number => (c < 0.0031308 ? c * 12.92 : 1.055 * c ** (1 / 2.4) - 0.055);
// The most light, in linear terms, that still shows as nothing: 12.92 times it is under half a level of 255.
const DARK = 0.00015;

// How many of the sky's pixels a canvas is made wider by for the depth: `css` pixels of the page and one of the
// screen's over, taken up to the next width that is whole both in pixels of the page and in the sky's own (at 2,
// 21 of the page and 42 of the sky's; at 1.75, 24 and 42; at 1.35, 40 and 54). A browser run at the screen's own
// scale lays a canvas on whole pixels of the screen, and there the plain count stood one to one as well (measured
// at 2560 by 1440 at 2 and at 2844 wide at 1.35). A test tool that sets the scale itself lays a canvas on whole
// pixels of the page and draws it again, squeezed or stretched, where its box is not: half a pixel of the page
// wider, the stars came out soft and a pixel of the screen off (under the tool at 2560 by 1440 at 2, 41 of the
// sky's pixels put 57,078 pixels of the first screen off at rest). Made wider by a count whole in both, a canvas
// is laid as it is without the depth under either rule, so a proof drawn by the tool shows what a visitor sees.
// A scale with no such width within 40 pixels of the page gets the plain count.
const whole = (css: number, k: number): number => {
  const least = Math.ceil(css + 1 / k);
  for (let m = least; m < least + 40; m++) if (Math.abs(m * k - Math.round(m * k)) < 1e-6) return Math.round(m * k);
  return Math.ceil(least * k);
};

// box: the page's own block for it, the sky's twin, under the sky's. white: the sky's ceiling, in linear light.
export function mountSides(box: HTMLElement, white: V3): Sides {
  const board = box.parentElement, page = board?.parentElement ?? null, wide = matchMedia(WIDE);
  const hooked = new URLSearchParams(location.search).has('hook');
  let pair: HTMLCanvasElement[] = [], made = '', last: { p: SkyPlan; s: number; W: number; H: number } | null = null;
  // The stars are kept from one painting to the next for as long as the sky's plan is the same and the window has
  // not grown past them, so a window being dragged wider works them out once in a while and not at every step.
  let kept: { key: string; reach: number; data: Float32Array; count: number } | null = null;
  let lit = 0;

  const clear = (): void => {
    for (const c of pair) { c.width = 0; c.height = 0; c.remove(); }
    pair = [];
    made = '';
    box.style.left = box.style.right = '';
    page?.removeAttribute('data-beside');
    if (hooked) { stats.skySides = 0; stats.skySidesPx = 0; }
  };

  // One side's canvas: the stars whose light falls on it, added up in linear light, then turned into the palette's
  // tones with the sky's grain. x0: the canvas's first column, in the sky's own pixels.
  const side = (d: Float32Array, n: number, s: number, H: number, x0: number, w: number, h: number): HTMLCanvasElement | null => {
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    const acc = new Float32Array(w * h * 3), img = ctx.createImageData(w, h), out = img.data;
    const ct = Math.cos(TILT), st = Math.sin(TILT), r0 = 1.3 * s, R = r0 * 7, thin = Math.max(0.36, 0.28 * s);
    let across = new Float64Array(64), down = new Float64Array(64);
    for (let i = 0; i < n; i++) {
      const o = i * SPLAT, sx = d[o] - x0, sy = d[o + 1], sig = d[o + 5], halo = d[o + 6], len = d[o + 7];
      let ext = Math.ceil(3.5 * sig + 1);
      if (halo > 0) ext = Math.max(ext, Math.ceil(1.3 * s * 7), len + 2);
      const xa = Math.max(0, Math.ceil(sx - ext - 0.5)), xb = Math.min(w - 1, Math.ceil(sx + ext - 0.5) - 1);
      const ya = Math.max(0, Math.ceil(sy - ext - 0.5)), yb = Math.min(h - 1, Math.ceil(sy + ext - 0.5) - 1);
      if (xa > xb || ya > yb) continue;
      lit++;
      if (xb - xa + 1 > across.length) across = new Float64Array(2 * (xb - xa + 1));
      if (yb - ya + 1 > down.length) down = new Float64Array(2 * (yb - ya + 1));
      for (let x = xa; x <= xb; x++) across[x - xa] = pix(x + 0.5 - sx, sig);
      for (let y = ya; y <= yb; y++) down[y - ya] = pix(y + 0.5 - sy, sig);
      const cr = d[o + 2], cg = d[o + 3], cb = d[o + 4];
      for (let y = ya; y <= yb; y++) {
        const cy = y + 0.5 - sy, gy = down[y - ya];
        for (let x = xa; x <= xb; x++) {
          let I = across[x - xa] * gy * (1 - halo);
          if (halo > 0) {
            // A brighter star's soft halo and its short spikes, as SPLAT_FS has them.
            const cx = x + 0.5 - sx, q = cx * cx + cy * cy, t = Math.min(1, Math.max(0, 1 - q / (R * R)));
            I += (halo * (1 + q / (r0 * r0)) ** -2.5 * t * t) / ((Math.PI * r0 * r0) / 1.5);
            const dx = cx * ct + cy * st, dy = cy * ct - cx * st;
            const lx = Math.min(1, Math.max(0, 1 - Math.abs(dx) / len)), ly = Math.min(1, Math.max(0, 1 - Math.abs(dy) / len));
            I += (0.6 * halo * (pix(dy, thin) * lx * lx * lx + pix(dx, thin) * ly * ly * ly)) / len;
          }
          const k = (y * w + x) * 3;
          acc[k] += cr * I;
          acc[k + 1] += cg * I;
          acc[k + 2] += cb * I;
        }
      }
    }
    // RESOLVE_FS, for the pixels a star's light lifts off the ground: under DARK no tone comes to half a level of
    // the screen's 255, and the pixel is left clear. A pixel is as clear as its brightest channel, so the ground
    // under it shows as it does under the small points.
    const level = [0, 0, 0];
    for (let y = 0, k = 0; y < h; y++) {
      const gy = H - 1 - y;
      for (let x = 0; x < w; x++, k += 3) {
        if (acc[k] < DARK && acc[k + 1] < DARK && acc[k + 2] < DARK) continue;
        const gx = x + x0, grain = (h2(gx, gy) + h2(gx + 4171, gy + 1931) - 1) / 255;
        let most = 0;
        for (let c = 0; c < 3; c++) {
          const v = shown(white[c] * (1 - Math.exp(-Math.max(acc[k + c], 0) / white[c])));
          level[c] = Math.round(255 * Math.min(1, Math.max(0, v >= 0.5 / 255 ? v + grain : v)));
          most = Math.max(most, level[c]);
        }
        if (!most) continue;
        const at = (y * w + x) * 4;
        out[at] = Math.round((level[0] * 255) / most);
        out[at + 1] = Math.round((level[1] * 255) / most);
        out[at + 2] = Math.round((level[2] * 255) / most);
        out[at + 3] = most;
      }
    }
    ctx.putImageData(img, 0, 0);
    canvas.setAttribute('aria-hidden', 'true');
    Object.assign(canvas.style, { position: 'absolute', top: '0', pointerEvents: 'none', display: 'block' });
    return canvas;
  };

  // The block and its two canvases in their places, for the page as wide as it now is. Done at every painting, and
  // at the ones that paint nothing as well: a page can change its width by less than one of the sky's pixels, and
  // then the canvases are the same ones and their places are not. The preloader holds the page with the scroll
  // bar's room kept as a whole number of CSS pixels (src/components/Preloader.tsx), and where a pixel of the screen
  // is not a whole number of them (Windows at 175%) the page let go is a part of a pixel wider or narrower than
  // the page held. Canvases left where the held page had them were rounded to the pixel beside the sky's own: under
  // the sky's faded sides every star stood twice, a pixel apart.
  // past and sky in CSS pixels; N, E and F in the sky's own pixels, k of them to a CSS pixel.
  const place = (past: number, out: number, sky: number, N: number, E: number, F: number, k: number): void => {
    box.style.left = box.style.right = `${-out}px`;
    pair.forEach((c, i) => {
      c.style.left = `${i ? past + sky - F / k : past - (N + E) / k}px`;
      c.style.width = `${(N + E + F) / k}px`;
    });
  };

  const paint = (p: SkyPlan, s: number, W: number, H: number): void => {
    last = { p, s, W, H };
    const t0 = performance.now();
    const room = board && page ? sideRoom(page.getBoundingClientRect().width, board.getBoundingClientRect().width, p.w, wide.matches) : null;
    if (!board || !page || !room) { clear(); return; }
    const { past, out } = room;
    // How many of the sky's pixels a canvas goes past the sky's side, and how many under the sky's faded side. And
    // how many more past the screen's edge, for the sheet to slide by: a pixel over, for the whole pixel it is slid
    // to, in whole pixels of the page (`whole`).
    const k = W / p.w, N = Math.ceil(past * k - 0.001), F = Math.ceil(FADE * W);
    const E = depthWanted(new URLSearchParams(location.search)) ? whole(DEPTH.sky.x * p.u, k) : 0;
    const plan = [W, H, s, p.w, p.h, p.end, p.u, p.words.x, p.words.y, p.words.rx, p.words.ry, p.glow.x, p.glow.y, p.glow.rx, p.glow.ry, p.moon.x, p.moon.y, p.moon.r, p.moon.with, p.band.x, p.band.y, p.band.rx, p.band.ry, p.band.turn].join(':');
    const key = `${plan}|${N}|${E}`;
    if (key === made) { place(past, out, p.w, N, E, F, k); return; }
    if (!kept || kept.key !== plan || kept.reach < past + E / k) {
      const reach = Math.ceil((past + E / k) / 128) * 128;
      kept = { key: plan, reach, ...beside(p, s, reach, FADE * p.w) };
    }
    const d = kept.data, n = kept.count;
    clear();
    lit = 0;
    const both = [side(d, n, s, H, -N - E, N + E + F, H), side(d, n, s, H, W - F, N + E + F, H)];
    if (!both[0] || !both[1]) return;
    pair = both as HTMLCanvasElement[];
    place(past, out, p.w, N, E, F, k);
    pair.forEach((c) => {
      // The sky's own rows in the sky's own height (the block's is the sky's box's). The browser rounds each box to
      // whole pixels on its own, and where the sky's rows are not its box's (the board held) a lower canvas in a
      // lower box can be rounded the other way: a row off at its foot, its stars under the sky's. As tall as the
      // sky's, what is done to the sky's canvas is done to these.
      c.style.height = '100%';
      box.appendChild(c);
    });
    made = key;
    // The small points beside the board give way from where the field thins out toward the land to where it ends.
    const top = board.getBoundingClientRect().top - page.getBoundingClientRect().top;
    page.style.setProperty('--beside-thin', `${top + p.end - 0.12 * p.h}px`);
    page.style.setProperty('--beside-end', `${top + p.end}px`);
    page.setAttribute('data-beside', '');
    if (hooked) {
      stats.skySides = lit;
      stats.skySidesPx = 2 * (N + E + F) * H;
      stats.skySidesMs = performance.now() - t0;
    }
  };

  // A window wider than the board that is made wider or narrower leaves the board, and so the sky, as it was: the
  // page's own width is watched, after the sky has been told of a board that did change, and before the screen is
  // drawn.
  const watch = page ? new ResizeObserver(() => { if (last) paint(last.p, last.s, last.W, last.H); }) : null;
  if (page) watch?.observe(page);

  return {
    paint,
    hide() { last = null; kept = null; clear(); },
    dispose() { watch?.disconnect(); last = null; kept = null; clear(); page?.style.removeProperty('--beside-thin'); page?.style.removeProperty('--beside-end'); },
  };
}
