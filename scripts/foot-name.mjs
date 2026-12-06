// His name in the foot is worn metal: the picture that lies in its letters (public/media/foot-name.webp).
//
//   node scripts/foot-name.mjs [--out public/media/foot-name.webp] [--seed 7] [--quality 72]
//
// The letters are drawn once here as the page draws them (the same type file, weight and spacing as .name in
// src/components/SiteFoot.module.css, in the browser the site's tests use), and the wear is laid on those very
// letters: a hairline rubbed bright along the edges that face up, tarnish gathered along the others and deeper
// in patches, a fine brushing along the name's length, pits, and a few scratches that run on from letter to
// letter. It is the recipe the site's metal has in its shader (src/metal/shaders.ts), made once and kept as a
// picture, so the page draws nothing for it. Under the wear the letters keep the fill they had: the palette's
// copper at their heads, its bronze through their middle, a deeper bronze at their feet.
//
// The picture is as wide as the name and as tall as its type, and the page lays it over the name's own box, so
// it is only right for this name in this type. src/config/foot.ts says which name it was made for; another
// name is drawn in plain bronze until this is run again. Run it again whenever his name, the type or its
// spacing has changed. The same seed makes the same picture.
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import process from 'node:process';

const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const OUT = arg('out', 'public/media/foot-name.webp');
const SEED = +arg('seed', 7);
const QUALITY = +arg('quality', 72);
// How much of each kind of wear. These are the amounts kept; another can be tried from the command line
// (--tarnish 1 and so on).
const KEPT = { grain: 1.1, tarnish: 0.7, grime: 1, rim: 1.15, pits: 1, scratch: 0.65 };
const K = Object.fromEntries(Object.entries(KEPT).map(([k, d]) => [k, +arg(k, d)]));

// The type's size in the picture. The name is about 7.78 of it wide.
const SIZE = 200;
const TYPE = { family: 'Sora Variable', file: 'node_modules/@fontsource-variable/sora/files/sora-latin-wght-normal.woff2', weight: 600, spacing: -0.035 };
const name = /name: '([^']+)'/.exec(fs.readFileSync('src/content/hero.ts', 'utf8'))[1];
const paletteFile = fs.readFileSync('src/config/palette.ts', 'utf8');
const tone = (k) => { const h = new RegExp(`'?${k}'?: '#([0-9a-f]{6})'`).exec(paletteFile)[1]; return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const COPPER = tone('copper'), BRONZE = tone('bronze'), DEEP = tone('bronze-deep'), PALE = tone('pale'), LIGHT = tone('copper-light');

// The letters, as the page draws them: white on black, one byte a pixel.
async function letters() {
  const font = fs.readFileSync(TYPE.file).toString('base64');
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ viewport: { width: Math.ceil(SIZE * 9), height: SIZE + 40 }, deviceScaleFactor: 1 });
    await page.setContent(`<!doctype html><style>@font-face{font-family:'${TYPE.family}';font-weight:100 800;src:url(data:font/woff2;base64,${font}) format('woff2')}html,body{margin:0;background:#000}p{position:absolute;left:0;top:0;margin:0;font:${TYPE.weight} ${SIZE}px/1 '${TYPE.family}';letter-spacing:${TYPE.spacing}em;white-space:nowrap;color:#fff;-webkit-font-smoothing:antialiased}</style><p>${name}</p>`);
    await page.evaluate(() => document.fonts.ready);
    if (!(await page.evaluate((f) => document.fonts.check(f), `${TYPE.weight} ${SIZE}px '${TYPE.family}'`))) throw new Error('foot-name: the type did not load');
    const box = await page.evaluate(() => { const r = document.querySelector('p').getBoundingClientRect(); return { w: r.width, h: r.height }; });
    const W = Math.round(box.w), H = Math.round(box.h);
    const png = await page.screenshot({ clip: { x: 0, y: 0, width: W, height: H } });
    const { data } = await sharp(png).extractChannel(0).raw().toBuffer({ resolveWithObject: true });
    return { W, H, wide: box.w / SIZE, mask: Float32Array.from(data, (v) => v / 255) };
  } finally { await browser.close(); }
}

// A random number from 0 to 1, the same run after run.
function dice(seed) {
  let s = seed >>> 0;
  return () => { s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
}

const { W, H, wide, mask } = await letters();
const N = W * H, rnd = dice(SEED);
const smooth = (a, b, x) => { const t = Math.min(Math.max((x - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
const clamp = (x, a = 0, b = 1) => Math.min(Math.max(x, a), b);

// Smooth noise from 0 to 1 in cells cw by ch pixels.
function field(cw, ch) {
  const nx = Math.ceil(W / cw) + 2, ny = Math.ceil(H / ch) + 2, g = new Float32Array(nx * ny).map(() => rnd()), out = new Float32Array(N);
  for (let y = 0; y < H; y++) {
    const fy = y / ch, y0 = Math.floor(fy), ty = fy - y0, sy = ty * ty * (3 - 2 * ty);
    for (let x = 0; x < W; x++) {
      const fx = x / cw, x0 = Math.floor(fx), tx = fx - x0, sx = tx * tx * (3 - 2 * tx), i = y0 * nx + x0;
      out[y * W + x] = (g[i] * (1 - sx) + g[i + 1] * sx) * (1 - sy) + (g[i + nx] * (1 - sx) + g[i + nx + 1] * sx) * sy;
    }
  }
  return out;
}
function clouds(cw, ch, octaves) {
  const out = new Float32Array(N);
  let amp = 1, total = 0;
  for (let o = 0; o < octaves; o++, amp *= 0.5) { const f = field(cw / 2 ** o, ch / 2 ** o); total += amp; for (let i = 0; i < N; i++) out[i] += f[i] * amp; }
  for (let i = 0; i < N; i++) out[i] /= total;
  return out;
}
// A soft blur: three passes of a box r pixels to each side.
function blur(src, r) {
  let a = Float32Array.from(src), b = new Float32Array(N);
  for (let pass = 0; pass < 3; pass++) {
    for (let y = 0; y < H; y++) for (let x = 0, s = 0; x < W + r; x++) { if (x < W) s += a[y * W + x]; if (x - 2 * r - 1 >= 0) s -= a[y * W + x - 2 * r - 1]; if (x >= r) b[y * W + x - r] = s / (2 * r + 1); }
    for (let x = 0; x < W; x++) for (let y = 0, s = 0; y < H + r; y++) { if (y < H) s += b[y * W + x]; if (y - 2 * r - 1 >= 0) s -= b[(y - 2 * r - 1) * W + x]; if (y >= r) a[(y - r) * W + x] = s / (2 * r + 1); }
  }
  return a;
}
// How far, in pixels, each pixel on one side of the letters' edge is from the other side.
function depth(on) {
  const d = new Float32Array(N), far = 1e6, at = (x, y) => (x < 0 || y < 0 || x >= W || y >= H ? far : d[y * W + x]);
  for (let i = 0; i < N; i++) d[i] = on(mask[i]) ? far : 0;
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (d[i]) d[i] = Math.min(d[i], at(x - 1, y) + 1, at(x, y - 1) + 1, at(x - 1, y - 1) + 1.4142, at(x + 1, y - 1) + 1.4142); }
  for (let y = H - 1; y >= 0; y--) for (let x = W - 1; x >= 0; x--) { const i = y * W + x; if (d[i]) d[i] = Math.min(d[i], at(x + 1, y) + 1, at(x, y + 1) + 1, at(x + 1, y + 1) + 1.4142, at(x - 1, y + 1) + 1.4142); }
  return d;
}

const inside = depth((m) => m > 0.5), outside = depth((m) => m <= 0.5);
// Which way each edge faces: out of the letter, from a blurred copy of the letters.
const soft = blur(mask, 2);

// Brushed along the name's length, in two scales, and a fine even grain under it.
const streak = field(96, 1.7), band = field(280, 4), fine = field(1.6, 1.6);
// Tarnish, in patches, and a slow drift from end to end.
const patch = clouds(150, 70, 4), drift = clouds(420, 120, 3);
// How unevenly an edge has been rubbed, and how unevenly the dirt lies along it.
const rubbed = field(22, 22), lain = clouds(46, 30, 2);
// Pits, in two sizes.
const pitA = field(3.2, 3.2), pitB = field(1.5, 1.5);

// Scratches: most run close to the brushing, a few across it. A fifth of them are cut deep and hold dirt.
const bright = new Float32Array(N), cut = new Float32Array(N);
for (let k = 0; k < 34; k++) {
  const cx = rnd() * W, cy = rnd() * H, ang = (rnd() - 0.5) * (rnd() > 0.8 ? 2.1 : 0.22), len = 26 + 330 * rnd() ** 2.2, half = 0.45 + 0.4 * rnd(), power = 0.35 + 0.65 * rnd(), into = rnd() < 0.2 ? cut : bright;
  const ux = Math.cos(ang), uy = Math.sin(ang), x0 = Math.max(0, Math.floor(cx - len / 2 - 3)), x1 = Math.min(W - 1, Math.ceil(cx + len / 2 + 3)), y0 = Math.max(0, Math.floor(cy - Math.abs(uy) * len / 2 - 3)), y1 = Math.min(H - 1, Math.ceil(cy + Math.abs(uy) * len / 2 + 3));
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) {
    const px = x - cx, py = y - cy, along = px * ux + py * uy, across = Math.abs(py * ux - px * uy);
    if (Math.abs(along) > len / 2) continue;
    const v = clamp(half + 0.5 - across) * (1 - (2 * Math.abs(along) / len) ** 4) * power, i = y * W + x;
    if (v > into[i]) into[i] = v;
  }
}

const rgb = Buffer.alloc(N * 3);
const mix = (a, b, t) => a + (b - a) * t;
// The fill the letters had, from their heads to their feet (SiteFoot.module.css).
const low = BRONZE.map((v, c) => mix(v, DEEP[c], 0.3));
const fill = (t) => (t < 0.46 ? COPPER.map((v, c) => mix(v, BRONZE[c], (t + 0.2) / 0.66)) : BRONZE.map((v, c) => mix(v, low[c], (t - 0.46) / 0.54)));
const GLINT = LIGHT.map((v, c) => mix(v, PALE[c], 0.62));
for (let y = 0; y < H; y++) {
  const base = fill(y / H);
  for (let x = 0; x < W; x++) {
    const i = y * W + x, o = i * 3;
    // Away from the letters nothing is ever seen: the plain fill, which packs to nothing.
    if (outside[i] > 3) { rgb[o] = base[0]; rgb[o + 1] = base[1]; rgb[o + 2] = base[2]; continue; }
    const d = inside[i];
    const gx = soft[y * W + Math.min(x + 1, W - 1)] - soft[y * W + Math.max(x - 1, 0)], gy = soft[Math.min(y + 1, H - 1) * W + x] - soft[Math.max(y - 1, 0) * W + x], gl = Math.hypot(gx, gy);
    const nx = gl > 1e-4 ? -gx / gl : 0, ny = gl > 1e-4 ? -gy / gl : 0;
    const line = Math.exp(-((d / 1.7) ** 2));
    // The edges that face up, and a little those that face right, are rubbed bright, unevenly.
    const rim = K.rim * line * clamp(-ny * 0.9 + nx * 0.16 + 0.12) * clamp(0.5 + 0.85 * rubbed[i]);
    // Under the letters' overhangs the edge is in its own shade.
    const under = line * clamp(ny) * 0.3;
    const tarnish = K.tarnish * smooth(0.5, 0.7, patch[i]);
    const grime = K.grime * Math.exp(-d / 4.6) * clamp(0.28 + 1.05 * lain[i]) * (1 - 0.85 * clamp(rim * 1.6)) * (0.75 + 0.5 * (y / H));
    const pits = K.pits * (smooth(0.7, 0.93, pitA[i]) * 0.55 + smooth(0.8, 0.97, pitB[i]) * 0.4);
    const grain = K.grain * ((streak[i] - 0.5) * 0.11 + (band[i] - 0.5) * 0.07 + (fine[i] - 0.5) * 0.05);
    let m = 1 + grain + (drift[i] - 0.5) * 0.16 + smooth(5, 17, d) * 0.045;
    m -= tarnish * 0.2 + grime * 0.36 + pits * 0.2 * (0.55 + 0.9 * tarnish) + under + K.scratch * cut[i] * 0.3;
    m += K.scratch * bright[i] * (0.26 + 0.2 * (1 - tarnish));
    for (let c = 0; c < 3; c++) {
      let v = base[c] * Math.min(m, 1);
      // Tarnish is browner as well as darker.
      v = mix(v, DEEP[c] * 1.25, 0.22 * tarnish + 0.3 * grime);
      if (m > 1) v = mix(v, PALE[c], Math.min((m - 1) * 1.2, 0.8));
      v = mix(v, GLINT[c], 0.66 * clamp(rim));
      rgb[o + c] = clamp(Math.round(v), 0, 255);
    }
  }
}

fs.mkdirSync(path.dirname(OUT), { recursive: true });
const file = OUT.endsWith('.png') ? sharp(rgb, { raw: { width: W, height: H, channels: 3 } }).png() : sharp(rgb, { raw: { width: W, height: H, channels: 3 } }).webp({ quality: QUALITY, effort: 6, smartSubsample: true });
await file.toFile(OUT);
console.log(`foot-name: "${name}", ${W} by ${H} (the name is ${wide.toFixed(3)} of its type wide), ${fs.statSync(OUT).size} bytes, ${OUT}`);
