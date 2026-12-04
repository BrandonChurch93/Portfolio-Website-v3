// The hero's world as pictures, for an iPad laid out wide (src/hero/picture/): the planet as one picture on a clear
// ground, and what broke away as many, each group of pieces that drifts as one cut out where it rests, with and
// without the stream's light on it, and packed onto pages. Taken from the live piece on its own lab page with the
// clock held, by the piece's own canvas. Take them again whenever the world has changed, from a production build
// of what is being pushed.
//
//   npm run picture [-- --url http://127.0.0.1:5333] [--look d] [--only planet] [--tier high] [--wait 240] [--out folder]
//
// --look d takes the world as picture 10 draws it (?look=d) and writes to PICTURE.drawn.dir. Its haze and far towers
// are a plain canvas under the world's own (src/pieces/world/far.ts), so the planet is taken with that canvas laid
// under it: they are in the planet's picture, which lies on the page's sky as the live world does. Its planet is
// written a second time without the falling sand (PICTURE.drawn.bare), a file nothing asks for.
// With --look d the page is opened in the new look whole (?look=d&sky=deep, isNewLook in src/pieces/world/layout.ts),
// so that look's pictures hold what stands behind both switches (the list's 169: the plan's ruling of Nov 30, not a
// word of his). The page that shows them has this one folder for ?look=d, with the deep sky asked for or without it.
// --only planet takes the planet again and what the stream lights of it (the rock under the core, the neck of light
// and the shards that ride it), puts those on a page of their own (PICTURE.lit) and leaves the pages of what broke
// away as they are, with their list. That look must have been taken whole before: what broke away is cut against
// the planet that hides it, and the two looks' planets do not hide the same of it, so each look has its own pages.
// A planet taken alone leaves that hiding as it was: after a change to the planet's outline, take the look whole.
// --tier high asks the world for that tier where the machine would choose a lower one by itself (a renderer in
// software), before the world is made, so that it is that tier's world and the same one every time. --wait is how
// many seconds the world is given to be whole, and --out writes to another folder.
// The shards that ride the neck are gathered at a few moments of the clock, each cut out alone (PICTURE.gather).
import process from 'node:process';
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { browser, parseArgs, server } from '../lib.mjs';
import { CORE, HOST, drawn } from '../../src/pieces/world/layout.ts';
import { KIND, MOTION } from '../../src/pieces/world/parts/debris/motion.ts';
import { PICTURE } from '../../src/hero/picture/plan.ts';

const { flags } = parseArgs(process.argv.slice(2));
if (flags.look !== undefined && flags.look !== 'd') throw new Error(`picture: --look takes d and nothing else, not ${flags.look}`);
if (flags.only !== undefined && flags.only !== 'planet') throw new Error(`picture: --only takes planet and nothing else, not ${flags.only}`);
const S = PICTURE.scale, W = HOST.wide * S, H = HOST.tall * S;
const look = flags.look ?? null, alone = flags.only === 'planet', dir = look ? PICTURE.drawn.dir : PICTURE.dir;
const out = flags.out ?? `public${dir}`;
// The planet alone keeps the pages of what broke away and their list: from the folder written to if it has them,
// else from this look's own folder. Said before any work is done if neither has them.
const keep = !alone ? null : existsSync(`${out}/${PICTURE.page(0)}`) ? out : `public${dir}`;
if (keep && !(existsSync(`${keep}/${PICTURE.page(0)}`) && existsSync(`${keep}/${PICTURE.layers}`))) throw new Error(`picture: ${keep} has no pages of what broke away to keep: take this look whole first (without --only planet)`);
const srv = await server(flags), b = await browser(flags);

// Where a piece is drawn on the canvas, in its pixels, as a box round it.
const boxOf = (at, big) => {
  const [dx, dy] = drawn(at[0], at[1], at[2]), k = drawn(at[0] + 1, at[1], at[2])[0] - dx, r = big * 1.8 * k + 5;
  return [(HOST.wide / 2 + dx - r) * S, (dy - r) * S, (HOST.wide / 2 + dx + r) * S, (dy + r) * S];
};
const round = (bx) => { const l = Math.max(0, Math.floor(bx[0])), t = Math.max(0, Math.floor(bx[1])), r = Math.min(W, Math.ceil(bx[2])), f = Math.min(H, Math.ceil(bx[3])); return [l, t, Math.max(0, r - l), Math.max(0, f - t)]; };
const mean = (list) => [0, 1, 2].map((a) => list.reduce((s, p) => s + p.at[a], 0) / list.length);
// Where a chip rests: its place along its fall at the start of the clock (src/hero/picture/drift.ts has the same).
const chipAt = (p) => {
  const span = MOTION.fall.from - MOTION.fall.to, u0 = (MOTION.fall.from - p.at[1]) / span, u = u0 - Math.floor(u0), s = u ** MOTION.fall.gather, k = 1 - MOTION.fall.pull * s, back = CORE.at[2] - MOTION.fall.behind;
  return [p.at[0] * k, MOTION.fall.from - span * s, back + (p.at[2] - back) * k];
};

try {
  const ctx = await b.newContext({ viewport: { width: HOST.wide, height: HOST.tall + 40 }, deviceScaleFactor: S });
  const page = await ctx.newPage();
  const errors = [];
  page.on('console', (m) => { if (m.type() === 'error' && !/Failed to load resource/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push(e.message));
  // The world is made once, at the tier the page has at that moment, and a tier asked for afterwards changes how it
  // is drawn and not what it is made of: how many shards ride the neck (26 or 14) and how many strands the neck has.
  // Asked for after the page had loaded, as it used to be, the tier came before the making on one load and after it
  // on the next, and the same clock gave 7 shards one day and 12 another. So it is asked for the moment the page
  // offers its hooks, which is before any piece is made, and the take stops if a world was there already.
  if (flags.tier) await page.addInitScript((tier) => {
    let site;
    Object.defineProperty(window, '__site', { configurable: true, get: () => site, set: (v) => { site = v; window.__tierFirst = !document.querySelector('[data-piece="world"] canvas'); if (v) v.tier(tier); } });
  }, flags.tier);
  await page.goto(`${srv.base}/lab/piece/world?size=${HOST.tall}&wide=${HOST.wide}&label=0&ui=0&hook=1&lines=0${look ? `&look=${look}&sky=deep` : '&look=was'}`, { waitUntil: 'load', timeout: 240000 });
  await page.waitForFunction(() => Boolean(window.__site), null, { timeout: 180000 });
  if (flags.tier && !(await page.evaluate(() => window.__tierFirst === true))) throw new Error(`picture: the world was made before the tier ${flags.tier} could be asked for, so it is not that tier's world: nothing is written`);
  await page.waitForFunction(() => { try { return window.__site.piece('world').whole(); } catch { return false; } }, null, { timeout: Number(flags.wait ?? 240) * 1000 });
  await page.evaluate((t) => window.__site.freeze(t), PICTURE.t);
  await page.evaluate(() => window.__site.settle());
  await page.waitForTimeout(1500);

  // The world's own canvas: the others in its host are plain ones laid under it (the haze, the city drawn sharp).
  const size = await page.evaluate(() => { const c = [...document.querySelectorAll('[data-piece="world"] canvas')].find((e) => e.style.zIndex !== '-1'); return [c.width, c.height]; });
  if (size[0] !== W || size[1] !== H) throw new Error(`picture: the world's canvas is ${size.join(' by ')} and not ${W} by ${H}: take it on a screen that draws the world at ${S} pixels to a unit`);
  const pieces = (await page.evaluate(() => window.__site.piece('world').debris().pieces())).map((p, id) => ({ ...p, id }));

  // The groups: pieces that drift as one. A family whose drift turns on how far back a piece is is cut by depth.
  const families = new Map();
  for (const p of pieces) { if (!families.has(p.family)) families.set(p.family, []); families.get(p.family).push(p); }
  const plates = new Map();
  for (const p of pieces) if (p.kind === KIND.plate && !plates.has(p.family)) plates.set(p.family, p.at);
  const cut = (list, n, by) => { const sorted = [...list].sort((a, c) => by(a) - by(c)), each = Math.ceil(sorted.length / n); return Array.from({ length: n }, (_, i) => sorted.slice(i * each, (i + 1) * each)).filter((l) => l.length); };
  const groups = [], chips = [];
  for (const [family, list] of families) {
    const kind = list[0].kind;
    if (kind === KIND.fall) { for (const p of list) chips.push({ id: p.id, at: p.at, pace: p.extra, box: round(boxOf(chipAt(p), p.big)) }); continue; }
    const slabs = kind === KIND.ring ? cut(list, PICTURE.slabs.ring, (p) => p.at[2]) : kind === KIND.whirl ? cut(list, PICTURE.slabs.whirl, (p) => p.at[2]) : kind === KIND.dust ? cut(list, PICTURE.slabs.dust, (p) => p.at[2]) : [list];
    for (const slab of slabs) {
      const bx = slab.map((p) => boxOf(p.at, p.big)).reduce((a, c) => [Math.min(a[0], c[0]), Math.min(a[1], c[1]), Math.max(a[2], c[2]), Math.max(a[3], c[3])]);
      const plate = kind === KIND.ring ? { family: slab[0].extra, at: plates.get(slab[0].extra) } : undefined;
      groups.push({ kind, family, at: mean(slab), plate, extra: slab[0].extra, ids: slab.map((p) => p.id), box: round(bx) });
    }
  }
  // Far ones first, so a nearer family is laid over a further one.
  groups.sort((a, c) => a.at[2] - c.at[2]);
  console.log(`picture: ${pieces.length} pieces in ${groups.length} groups and ${chips.length} chips`);

  const made = await page.evaluate(async ({ T, groups, chips, P, W, H, alone }) => {
    const w = window.__site.piece('world'), tools = w.debris(), core = w.core(), stone = w.rock(), gl = [...document.querySelectorAll('[data-piece="world"] canvas')].find((e) => e.style.zIndex !== '-1');
    // The haze, if this look has one: the plain canvas just under the world's own, and where it lies on it, in the
    // world's canvas's pixels. It is laid in pixel for pixel or not at all.
    const under = gl.previousElementSibling instanceof HTMLCanvasElement ? gl.previousElementSibling : null;
    let haze = null;
    if (under) {
      const a = gl.getBoundingClientRect(), f = under.getBoundingClientRect(), k = W / a.width;
      haze = { at: [Math.round((f.left - a.left) * k), Math.round((f.top - a.top) * k)], size: [under.width, under.height] };
      if (Math.abs(f.width * k - under.width) > 0.01 || Math.abs((f.left - a.left) * k - haze.at[0]) > 0.01 || Math.abs((f.top - a.top) * k - haze.at[1]) > 0.01) throw new Error(`the haze's canvas is ${under.width} across and shown ${f.width * k} of the world's pixels across at ${(f.left - a.left) * k}, ${(f.top - a.top) * k}: it does not lie on them pixel for pixel`);
    }
    let hazed = true;
    const scratch = document.createElement('canvas');
    scratch.width = W; scratch.height = H;
    const g = scratch.getContext('2d', { willReadFrequently: true });
    const stream = (on) => { if (on) w.setStream(1, 10, P.run); else w.setStream(0, 61, 1); };
    // The piece draws at once when it is held, and its canvas is read before the browser takes the frame. Where
    // everything is at a moment comes from the clock alone, so a moment taken twice is the same picture.
    // The planet is taken whole, with the haze under it. What broke away is taken without: it is never behind it.
    const grab = ([x, y, ww, hh], at = T) => { w.freeze(at); g.clearRect(0, 0, ww, hh); if (haze && hazed) g.drawImage(under, haze.at[0] - x, haze.at[1] - y); g.drawImage(gl, x, y, ww, hh, 0, 0, ww, hh); return g.getImageData(0, 0, ww, hh); };
    const crop = (im, [x, y, ww, hh]) => { const o = new ImageData(ww, hh); for (let r = 0; r < hh; r++) o.data.set(im.data.subarray(((y + r) * im.width + x) * 4, ((y + r) * im.width + x + ww) * 4), r * ww * 4); return o; };
    // The boxes round what is drawn in a pair of pictures: what touches, or nearly, is one box.
    const boxes = (a, c) => {
      const C = 12, cw = Math.ceil(a.width / C), ch = Math.ceil(a.height / C), cell = new Int32Array(cw * ch), seen = (i) => a.data[i + 3] > 5 || (c && c.data[i + 3] > 5);
      for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width; x++) if (seen((y * a.width + x) * 4)) cell[Math.floor(y / C) * cw + Math.floor(x / C)] = -1;
      let n = 0;
      for (let i = 0; i < cell.length; i++) {
        if (cell[i] !== -1) continue;
        n++;
        const todo = [i];
        cell[i] = n;
        while (todo.length) {
          const j = todo.pop(), cx = j % cw, cy = Math.floor(j / cw);
          for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
            const x = cx + dx, y = cy + dy;
            if (x < 0 || y < 0 || x >= cw || y >= ch || cell[y * cw + x] !== -1) continue;
            cell[y * cw + x] = n;
            todo.push(y * cw + x);
          }
        }
      }
      const bx = Array.from({ length: n }, () => [Infinity, Infinity, -Infinity, -Infinity]);
      for (let y = 0; y < a.height; y++) for (let x = 0; x < a.width; x++) {
        if (!seen((y * a.width + x) * 4)) continue;
        const q = bx[cell[Math.floor(y / C) * cw + Math.floor(x / C)] - 1];
        if (x < q[0]) q[0] = x;
        if (y < q[1]) q[1] = y;
        if (x > q[2]) q[2] = x;
        if (y > q[3]) q[3] = y;
      }
      // A pixel of room round each, and any two that overlap are one.
      let list = bx.map((q) => [Math.max(0, q[0] - 1), Math.max(0, q[1] - 1), Math.min(a.width, q[2] + 2), Math.min(a.height, q[3] + 2)]);
      for (let again = true; again;) {
        again = false;
        for (let i = 0; i < list.length && !again; i++) for (let j = i + 1; j < list.length; j++) {
          const p = list[i], q = list[j];
          if (p[0] < q[2] && q[0] < p[2] && p[1] < q[3] && q[1] < p[3]) { list[i] = [Math.min(p[0], q[0]), Math.min(p[1], q[1]), Math.max(p[2], q[2]), Math.max(p[3], q[3])]; list.splice(j, 1); again = true; break; }
        }
      }
      return list.map((q) => [q[0], q[1], q[2] - q[0], q[3] - q[1]]);
    };
    // How much the stream's light changes a cut: the mean change of its brightest channel, and the share of it that
    // changes plainly.
    const differs = (a, c) => {
      let n = 0, sum = 0, plain = 0;
      for (let i = 0; i < a.data.length; i += 4) {
        if (c.data[i + 3] < 40) continue;
        const d = Math.max(Math.abs(a.data[i] - c.data[i]), Math.abs(a.data[i + 1] - c.data[i + 1]), Math.abs(a.data[i + 2] - c.data[i + 2]), Math.abs(a.data[i + 3] - c.data[i + 3]));
        n++; sum += d;
        if (d > 14) plain++;
      }
      return n ? [sum / n, plain / n] : [0, 0];
    };
    const cuts = [], put = (im) => { cuts.push(im); return cuts.length - 1; };

    // The planet, with nothing of what broke away, and where the stream's light changes it.
    tools.show([]);
    tools.rest(true);
    core.riders(false);
    stream(false);
    const dark = grab([0, 0, W, H]);
    const whole = document.createElement('canvas');
    whole.width = W; whole.height = H;
    whole.getContext('2d').putImageData(dark, 0, 0);
    const planet = whole.toDataURL('image/webp', P.quality.planet).split(',')[1];
    // The same without the falling sand, where the world has sand to leave out.
    let bare = null;
    if (stone?.sand) {
      stone.sand(false);
      whole.getContext('2d').putImageData(grab([0, 0, W, H]), 0, 0);
      bare = whole.toDataURL('image/webp', P.quality.planet).split(',')[1];
      stone.sand(true);
    }
    stream(true);
    const bright = grab([0, 0, W, H]);
    let nb = [Infinity, Infinity, -Infinity, -Infinity];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      const i = (y * W + x) * 4;
      if (Math.max(Math.abs(dark.data[i] - bright.data[i]), Math.abs(dark.data[i + 1] - bright.data[i + 1]), Math.abs(dark.data[i + 2] - bright.data[i + 2]), Math.abs(dark.data[i + 3] - bright.data[i + 3])) < 9) continue;
      if (x < nb[0]) nb[0] = x;
      if (y < nb[1]) nb[1] = y;
      if (x > nb[2]) nb[2] = x;
      if (y > nb[3]) nb[3] = y;
    }
    const neckBox = nb[2] >= nb[0] ? [Math.max(0, nb[0] - 4), Math.max(0, nb[1] - 4), Math.min(W, nb[2] + 5) - Math.max(0, nb[0] - 4), Math.min(H, nb[3] + 5) - Math.max(0, nb[1] - 4)] : null;
    // The rock as the stream lights it, and over it the neck of light alone: only what is as bright as the light
    // itself, so that a piece behind the neck is covered by it and one beside it is not.
    let neck = null, rock = null;
    if (neckBox) {
      const lit = crop(bright, neckBox), was = crop(dark, neckBox), light = new ImageData(new Uint8ClampedArray(lit.data), lit.width, lit.height);
      const ease = (a, c, v) => { const k = Math.min(1, Math.max(0, (v - a) / (c - a))); return k * k * (3 - 2 * k); };
      for (let i = 0; i < light.data.length; i += 4) {
        const d = Math.max(Math.abs(lit.data[i] - was.data[i]), Math.abs(lit.data[i + 1] - was.data[i + 1]), Math.abs(lit.data[i + 2] - was.data[i + 2]), Math.abs(lit.data[i + 3] - was.data[i + 3]));
        const luma = 0.299 * lit.data[i] + 0.587 * lit.data[i + 1] + 0.114 * lit.data[i + 2];
        light.data[i + 3] = Math.round(lit.data[i + 3] * ease(P.neck[0], P.neck[1], luma) * ease(20, 60, d));
      }
      rock = { box: neckBox, cut: put(lit) };
      neck = { box: neckBox, cut: put(light) };
    }
    // The shards that ride the neck, each cut out alone, of what it adds to the neck. One moment has few of them and
    // the 16 that ride in the page each wear one picture, so they are gathered at a few moments (P.gather.after), each
    // taken the same way: the neck at that moment without them, and with them.
    const riders = [], said = { found: 0, small: 0, thin: 0, large: 0, open: 0, dark: 0, alike: 0 };
    if (neckBox) {
      const G = P.gather, nw = neckBox[2], nh = neckBox[3], found = [];
      for (const after of G.after) {
        core.riders(false);
        const bare = grab(neckBox, T + after);
        core.riders(true);
        const ridden = grab(neckBox, T + after);
        // How much of a place is a shard: all of it where it changes the neck plainly.
        const a = new Uint8ClampedArray(nw * nh), solid = new Uint8Array(nw * nh), body = new Uint8Array(nw * nh), mark = new Int32Array(nw * nh);
        for (let k = 0, i = 0; k < a.length; k++, i += 4) {
          const d = Math.max(Math.abs(ridden.data[i] - bare.data[i]), Math.abs(ridden.data[i + 1] - bare.data[i + 1]), Math.abs(ridden.data[i + 2] - bare.data[i + 2]), Math.abs(ridden.data[i + 3] - bare.data[i + 3]));
          a[k] = Math.round(ridden.data[i + 3] * Math.min(1, Math.max(0, (d - 8) / 30)));
          solid[k] = a[k] >= G.seen ? 1 : 0;
        }
        // A shard behind the neck shows through the soft edge of the neck's bright middle as a line one pixel wide,
        // above and below what is seen of it beside the neck. That line is no part of a shard's shape: a place with
        // nothing of a shard to its left or its right is left out.
        for (let y = 0; y < nh; y++) for (let x = 0; x < nw; x++) { const k = y * nw + x; if (solid[k] && ((x > 0 && solid[k - 1]) || (x < nw - 1 && solid[k + 1]))) body[k] = 1; }
        // One shard, one cut: only pixels that touch are one cut, so two shards near each other are two.
        let n = 0;
        for (let k0 = 0; k0 < body.length; k0++) {
          if (!body[k0] || mark[k0]) continue;
          n++;
          const todo = [k0], own = [];
          mark[k0] = n;
          let l = nw, t = nh, r = -1, f = -1;
          while (todo.length) {
            const k = todo.pop(), x = k % nw, y = (k - x) / nw;
            own.push(k);
            if (x < l) l = x; if (y < t) t = y; if (x > r) r = x; if (y > f) f = y;
            for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
              const xx = x + dx, yy = y + dy, kk = yy * nw + xx;
              if (xx < 0 || yy < 0 || xx >= nw || yy >= nh || !body[kk] || mark[kk]) continue;
              mark[kk] = n;
              todo.push(kk);
            }
          }
          // How wide and how tall its own pixels are, and then a pixel of room round it, where its soft edge is.
          const lean = Math.min(r - l + 1, f - t + 1);
          l = Math.max(0, l - 1); t = Math.max(0, t - 1); r = Math.min(nw - 1, r + 1); f = Math.min(nh - 1, f + 1);
          const bw = r - l + 1, bh = f - t + 1, cut = new ImageData(bw, bh), luma = [];
          let red = 0, blue = 0;
          for (let y = t; y <= f; y++) for (let x = l; x <= r; x++) {
            const k = y * nw + x, o = ((y - t) * bw + (x - l)) * 4;
            // Its own pixels, and its soft edge: what lies against them and is no other shard's, nor a line's.
            let mine = mark[k] === n;
            if (!mine && !solid[k]) for (let dy = -1; dy <= 1 && !mine; dy++) for (let dx = -1; dx <= 1; dx++) { const xx = x + dx, yy = y + dy; if (xx >= 0 && yy >= 0 && xx < nw && yy < nh && mark[yy * nw + xx] === n) { mine = true; break; } }
            if (!mine) continue;
            cut.data[o] = ridden.data[k * 4]; cut.data[o + 1] = ridden.data[k * 4 + 1]; cut.data[o + 2] = ridden.data[k * 4 + 2]; cut.data[o + 3] = a[k];
            if (mark[k] === n) { luma.push(0.299 * ridden.data[k * 4] + 0.587 * ridden.data[k * 4 + 1] + 0.114 * ridden.data[k * 4 + 2]); red += ridden.data[k * 4]; blue += ridden.data[k * 4 + 2]; }
          }
          // How much of the inside of its outline is seen: what cannot be reached from the cut's edge is inside.
          const reach = new Uint8Array(bw * bh), walk = [];
          for (let y = 0; y < bh; y++) for (let x = 0; x < bw; x++) if ((x === 0 || y === 0 || x === bw - 1 || y === bh - 1) && mark[(y + t) * nw + x + l] !== n) { reach[y * bw + x] = 1; walk.push(y * bw + x); }
          while (walk.length) {
            const k = walk.pop(), x = k % bw, y = (k - x) / bw;
            for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
              const xx = x + dx, yy = y + dy;
              if (xx < 0 || yy < 0 || xx >= bw || yy >= bh || reach[yy * bw + xx] || mark[(yy + t) * nw + xx + l] === n) continue;
              reach[yy * bw + xx] = 1;
              walk.push(yy * bw + xx);
            }
          }
          const inside = bw * bh - reach.reduce((s, v) => s + v, 0);
          // How much of it is dark beside its own bright places: a solid shard's face is dark until it turns to the
          // light while its edges burn, and such a one reads as an outline.
          luma.sort((p, q) => p - q);
          const top = luma[Math.floor(0.8 * (luma.length - 1))], dark = luma.filter((v) => v < G.dark[0] * top).length / luma.length;
          // And how white it is: a copper one has little blue to its red, a white one nearly as much.
          found.push({ cut, size: [bw, bh], lean, seen: own.length, fill: own.length / inside, dark, white: blue / Math.max(1, red) });
        }
      }
      core.riders(false);
      // Each a shard no other kept one is like, the largest looked at first.
      said.found = found.length;
      const alike = (p, q, by) => Math.abs(p - q) <= by * Math.max(p, q), good = [];
      for (const c of found.sort((p, q) => q.seen - p.seen)) {
        if (c.seen < P.riders[1]) { said.small++; continue; }
        if (c.lean <= G.thin) { said.thin++; continue; }
        if (c.seen > G.most) { said.large++; continue; }
        if (c.fill < G.fill) { said.open++; continue; }
        if (c.dark > G.dark[1]) { said.dark++; continue; }
        const by = G.alike[c.seen >= G.mix[0] ? 1 : 0];
        if (good.some((k) => alike(c.size[0], k.size[0], by) && alike(c.size[1], k.size[1], by) && alike(c.seen, k.seen, by))) { said.alike++; continue; }
        good.push(c);
      }
      // Of those, the mix of sizes the live frame has: so many of the large ones (G.mix), the rest small. Where
      // there are more than are wanted, the ones that keep most of their copper, so the scatter reads gold and not
      // white. Then large and small in turn, so that any run of the list has the mix.
      const copper = (p, q) => p.white - q.white, large = good.filter((c) => c.seen >= G.mix[0]).sort(copper), small = good.filter((c) => c.seen < G.mix[0]).sort(copper);
      const want = Math.min(P.riders[0], good.length), nl = Math.min(large.length, Math.max(Math.round(want * G.mix[1]), want - small.length)), kept = [];
      for (let i = 0, a = 0, b = 0; i < want; i++) kept.push(Math.floor((i + 1) * nl / want) > Math.floor(i * nl / want) ? large[a++] : small[b++]);
      said.good = good.length; said.big = nl; said.white = kept.length ? [Math.min(...kept.map((c) => c.white)), Math.max(...kept.map((c) => c.white))] : [0, 0];
      for (const c of kept) riders.push({ box: [0, 0, c.size[0], c.size[1]], seen: c.seen, cut: put(c.cut) });
    }

    // What broke away, a group at a time, with every other part drawn as depth alone.
    const outGroups = [], outChips = [];
    hazed = false;
    if (!alone) {
      w.without(['kept']);
      w.ghost(true);
      for (const G of groups) {
        if (G.box[2] < 2 || G.box[3] < 2) continue;
        tools.show(G.ids);
        stream(false);
        const off = grab(G.box);
        stream(true);
        const on = grab(G.box);
        const sprites = [];
        for (const q of boxes(off, on)) {
          const a = crop(off, q), c = crop(on, q), [m, share] = differs(a, c), lit = m > 2.2 || share > 0.02;
          sprites.push({ box: [G.box[0] + q[0], G.box[1] + q[1], q[2], q[3]], cut: put(a), lit: lit ? put(c) : -1, change: [Math.round(m * 10) / 10, Math.round(share * 1000) / 1000] });
        }
        if (sprites.length) outGroups.push({ kind: G.kind, family: G.family, at: G.at, plate: G.plate, extra: G.extra, sprites });
      }
      // The chips, each alone, as the stream lights it.
      stream(true);
      for (const c of chips) {
        if (c.box[2] < 2 || c.box[3] < 2) continue;
        tools.show([c.id]);
        const im = grab(c.box), q = boxes(im, null).sort((p, r) => r[2] * r[3] - p[2] * p[3])[0];
        if (!q) continue;
        outChips.push({ at: c.at, pace: c.pace, box: [c.box[0] + q[0], c.box[1] + q[1], q[2], q[3]], cut: put(crop(im, q)) });
      }
    }

    tools.show(null);
    tools.rest(false);
    core.riders(true);
    w.ghost(false);
    w.without([]);

    // Every cut laid onto pages, tallest first, in rows.
    const order = cuts.map((im, i) => i).sort((a, c) => cuts[c].height - cuts[a].height), where = new Array(cuts.length), pages = [];
    let pg = null;
    const open = () => { pg = { rows: [], w: 0, h: 0, x: 0, y: 0, row: 0 }; pages.push(pg); };
    open();
    for (const i of order) {
      const im = cuts[i], ww = im.width + P.gutter, hh = im.height + P.gutter;
      if (im.width > P.most || im.height > P.most) throw new Error(`a cut of ${im.width} by ${im.height} is larger than a page`);
      if (pg.x + ww > P.most) { pg.y += pg.row; pg.x = 0; pg.row = 0; }
      if (pg.y + hh > P.most) open();
      where[i] = [pages.length - 1, pg.x, pg.y];
      pg.x += ww;
      pg.row = Math.max(pg.row, hh);
      pg.w = Math.max(pg.w, pg.x);
      pg.h = Math.max(pg.h, pg.y + pg.row);
    }
    const files = pages.map((p, n) => {
      const c = document.createElement('canvas');
      c.width = p.w; c.height = p.h;
      const k = c.getContext('2d');
      cuts.forEach((im, i) => { if (where[i][0] === n) k.putImageData(im, where[i][1], where[i][2]); });
      return { size: [p.w, p.h], data: c.toDataURL('image/webp', P.quality.page).split(',')[1] };
    });
    return { planet, bare, haze, files, where, neck, rock, riders, said, ride: core.ride, groups: outGroups, chips: outChips, area: cuts.reduce((s, im) => s + im.width * im.height, 0) };
  }, { T: PICTURE.t, groups, chips, P: { run: PICTURE.run, most: PICTURE.most, gutter: PICTURE.gutter, quality: PICTURE.quality, neck: PICTURE.neck, riders: [look ? PICTURE.drawn.riding : PICTURE.riding, PICTURE.riders], gather: PICTURE.gather }, W, H, alone });

  // In the host's units from here on.
  const u = (v) => Math.round((v / S) * 100) / 100, units = (bx) => bx.map(u);
  const sprite = (s) => ({ box: units(s.box), at: made.where[s.cut], ...(s.lit >= 0 ? { lit: made.where[s.lit] } : {}) });
  const join = (list) => { const l = Math.min(...list.map((q) => q[0])), t = Math.min(...list.map((q) => q[1])); return [l, t, Math.max(...list.map((q) => q[0] + q[2])) - l, Math.max(...list.map((q) => q[1] + q[3])) - t]; };
  // A group's cuts are laid in tiles, each a layer of its own in the page: cuts that lie near one another share a
  // tile, so a family spread thin over a wide place does not hold a layer as large as the place.
  const tiled = (sprites) => {
    const of = sprites.map((_, i) => i), top = (i) => { while (of[i] !== i) i = of[i] = of[of[i]]; return i; }, g = PICTURE.near / 2;
    for (let i = 0; i < sprites.length; i++) for (let j = i + 1; j < sprites.length; j++) {
      const p = sprites[i].box, q = sprites[j].box;
      if (p[0] - g < q[0] + q[2] + g && q[0] - g < p[0] + p[2] + g && p[1] - g < q[1] + q[3] + g && q[1] - g < p[1] + p[3] + g) of[top(i)] = top(j);
    }
    const sets = new Map();
    sprites.forEach((sp, i) => { const k = top(i); if (!sets.has(k)) sets.set(k, []); sets.get(k).push(sp); });
    return [...sets.values()].map((list) => ({ box: join(list.map((sp) => sp.box)).map((v) => Math.round(v * 100) / 100), sprites: list }));
  };
  // The planet alone: the list of what broke away is kept as it is. What the stream lights of the planet goes on a
  // page of its own, the last, and the page an earlier planet taken alone put there is let go.
  let kept = null;
  if (keep) {
    if (made.files.length !== 1) throw new Error(`picture: what the stream lights of the planet does not fit one page: it came to ${made.files.length}`);
    const from = keep, was = JSON.parse(readFileSync(`${from}/${PICTURE.layers}`, 'utf8'));
    let files = was.files ?? was.pages.map((_, i) => `${dir}/${PICTURE.page(i)}`), pages = was.pages;
    if (files[files.length - 1].endsWith(`/${PICTURE.lit}`)) { files = files.slice(0, -1); pages = pages.slice(0, -1); }
    kept = { from, files, pages, groups: was.groups, chips: was.chips };
    for (const q of made.where) q[0] = pages.length;
  }
  const outGroups = kept ? kept.groups.map((G) => ({ ...G, lane: false })) : made.groups.map((G) => { const sprites = G.sprites.map(sprite); return { kind: G.kind, family: G.family, at: G.at.map((v) => Math.round(v * 10) / 10), ...(G.plate ? { plate: G.plate } : {}), extra: G.extra, box: join(sprites.map((s) => s.box)).map((v) => Math.round(v * 100) / 100), tiles: tiled(sprites), lane: false }; });
  const neck = made.neck ? { box: units(made.neck.box), at: made.where[made.neck.cut] } : null, rock = made.rock ? { box: units(made.rock.box), at: made.where[made.rock.cut] } : null;
  // The lane: everything the stream's light changes, and the whole way the chips fall. A group any of which lies in
  // it is drawn there too, under the light, so what is in front of a lit thing stays in front of it.
  const cutsOf = (G) => G.tiles.flatMap((t) => t.sprites);
  const lit = [...(neck ? [neck.box] : []), ...outGroups.flatMap((G) => cutsOf(G).filter((s) => s.lit).map((s) => s.box))];
  const fall = [drawn(-130, MOTION.fall.from, CORE.at[2]), drawn(130, MOTION.fall.to, CORE.at[2])];
  lit.push([HOST.wide / 2 + fall[0][0], fall[0][1] - 20, fall[1][0] - fall[0][0], fall[1][1] - fall[0][1] + 40]);
  const lane = join(lit).map((v, i) => (i < 2 ? Math.floor(v) : Math.ceil(v) + 1));
  for (const G of outGroups) G.lane = G.box[0] < lane[0] + lane[2] && lane[0] < G.box[0] + G.box[2] && G.box[1] < lane[1] + lane[3] && lane[1] < G.box[1] + G.box[3];
  const layers = {
    pages: kept ? [...kept.pages, made.files[0].size] : made.files.map((f) => f.size),
    ...(kept ? { files: [...kept.files, `${dir}/${PICTURE.lit}`] } : {}),
    rock, neck, lane, groups: outGroups,
    chips: kept ? kept.chips : made.chips.map((c) => ({ at: c.at, pace: c.pace, size: [u(c.box[2]), u(c.box[3])], on: made.where[c.cut] })),
    riders: made.riders.map((r) => ({ size: [u(r.box[2]), u(r.box[3])], on: made.where[r.cut] })),
    ride: made.ride,
  };

  mkdirSync(out, { recursive: true });
  const planet = Buffer.from(made.planet, 'base64');
  writeFileSync(`${out}/${PICTURE.planet}`, planet);
  console.log(`picture: ${out}/${PICTURE.planet} · ${W} by ${H} · ${(planet.length / 1024).toFixed(0)} KB`);
  if (made.bare) { const buf = Buffer.from(made.bare, 'base64'); writeFileSync(`${out}/${PICTURE.drawn.bare}`, buf); console.log(`picture: ${out}/${PICTURE.drawn.bare} · the planet without the falling sand, which nothing asks for · ${(buf.length / 1024).toFixed(0)} KB`); }
  if (made.haze) console.log(`picture: the haze is in the planet's picture: ${made.haze.size.join(' by ')} at ${made.haze.at.join(', ')}`);
  // A whole take has no page of its own for what the stream lights of the planet: one left by a planet taken alone goes.
  if (!kept) rmSync(`${out}/${PICTURE.lit}`, { force: true });
  made.files.forEach((f, i) => { const name = kept ? PICTURE.lit : PICTURE.page(i), buf = Buffer.from(f.data, 'base64'); writeFileSync(`${out}/${name}`, buf); console.log(`picture: ${out}/${name} · ${f.size.join(' by ')} · ${(buf.length / 1024).toFixed(0)} KB`); });
  if (kept) console.log(`picture: what broke away is left as it is, by the list in ${kept.from}: ${kept.files.join(', ')}`);
  writeFileSync(`${out}/${PICTURE.layers}`, JSON.stringify(layers));
  const sprites = outGroups.reduce((s, G) => s + cutsOf(G).length, 0), lits = outGroups.reduce((s, G) => s + cutsOf(G).filter((q) => q.lit).length, 0), tiles = outGroups.reduce((s, G) => s + G.tiles.length * (G.lane ? 2 : 1), 0);
  console.log(`picture: ${outGroups.length} groups (${outGroups.filter((G) => G.lane).length} in the lane), ${tiles} tiles, ${sprites} cuts of them (${lits} lit), ${layers.chips.length} chips, ${layers.riders.length} riders, ${(made.area / 1e6).toFixed(1)} million pixels of cuts`);
  console.log(`picture: the lane is ${lane.join(', ')} · the neck ${neck ? neck.box.join(', ') : 'none'}`);
  { const k = made.said, px = made.riders.reduce((n, r) => n + r.seen, 0); console.log(`picture: the riders: ${k.found} found at ${PICTURE.gather.after.length} moments, ${made.riders.length} kept, of ${k.good} good ones, ${k.big} of them large, of ${px} pixels seen, the largest ${Math.max(0, ...made.riders.map((r) => r.seen))} · left out: ${k.small} small, ${k.thin} thin, ${k.large} large, ${k.open} open, ${k.dark} dark, ${k.alike} alike${flags.tier ? ` · the world was made at tier ${flags.tier}` : ''}`); }
  const layerPx = outGroups.reduce((s, G) => s + G.tiles.reduce((k, t) => k + t.box[2] * t.box[3], 0) * S * S * (G.lane ? 2 : 1), 0);
  console.log(`picture: the tiles' layers come to ${(layerPx / 1e6).toFixed(1)} million pixels at ${S} to a unit`);
  if (errors.length) { console.log('ERRORS'); for (const e of errors) console.log(`  ${e}`); process.exitCode = 1; }
  await ctx.close();
} finally {
  await b.close();
  await srv.stop();
}
