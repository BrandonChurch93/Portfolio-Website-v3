// The neighbourhood as picture M has it (?look=d), made ready for the page (src/pieces/world/parts/houses.ts):
//   node scripts/world/houses.mjs [--build full] [--out public/world] [--view shots/houses]
//
// It reads reference/concept/m-parts/ (README.md there says what each is): neighbourhood.png, the part of picture M
// the neighbourhood stands in, and outlines.json, what was traced over it by hand. For each build of it
// (HOUSES.builds: M's neighbourhood whole, and only what stands on the bare ground beside the pyramid), or for the
// one named, it writes that build's two pictures, in M's own pixels (the build's frame), so nothing of M is drawn
// again at another size before the page does:
//   tone   the houses' own color, as the screen is to show it at rest, carried out past their outline
//   cut    how far toward the visitor a place is, in a byte over HOUSES.depth, how much of the pixel is covered,
//          and in the third byte which face it is of (its place in HOUSES.faces, counted from 1) and, counted in
//          eights over that, which dark window's glass (its place in HOUSES.panes, counted from 1; none is 0)
// Neither has a clear pixel: tone has no alpha, and cut's fourth byte, which the page's reader of numbers asks for
// (picture() in src/pieces/world/parts/rock/sheet.ts), is 255 everywhere. Nor does the cover reach a picture's own
// edge, where the page would draw it as a straight cut. Both are checked on the files as written, and the script
// fails on either. --view writes what was made beside it, one sheet a build.
//
// A house has no shape here. What the page's lamp needs is which way each face is turned, which the outlines say.
// What sorts it with the trees and the towers is how far off it stands, and a house, like a planting, is taken to
// stand as a curtain over the line where it meets the ground: as far off, at each place across, as the ground is
// there.
import sharp from 'sharp';
import { mkdirSync, readFileSync, statSync } from 'node:fs';
import { L } from './lib/plan.mjs';
import { png } from './lib/png.mjs';
import { toward } from './slice/view.mjs';
import { HOUSES } from '../../src/pieces/world/parts/houses/design.ts';

const arg = (name, usual) => { const i = process.argv.indexOf(`--${name}`); return i < 0 ? usual : process.argv[i + 1]; };
const FROM = 'reference/concept/m-parts', OUT = arg('out', 'public/world'), VIEW = arg('view', ''), ONLY = arg('build', '');

// How many of M's pixels in from an outline its color is not taken, since the picture has what stood behind mixed
// in there: from the houses' outline and from what is left out. A thing can say its own (`edge` in outlines.json):
// the planting at the pyramid's foot stands against the pyramid's pale face in the picture and on the page alike, so
// its own soft outline is kept as M drew it, and a lamp post that stands free is too thin to lose its edge.
const EDGE = { cut: 2, left: 1.5 };
// M's own paving in front of the walls, laid over the page's, so that the dark where a wall meets the ground and
// the pools of light come with the walls. It is whole within `whole` pixels of a wall and gone by `gone`, whole on
// a pool and on the court, whose outlines are softened over `pool` pixels, and gone toward the land's edge, from
// `land[1]` units inside it to `land[0]`, and toward what is left out, over `left` pixels.
const APRON = { whole: 3, gone: 14, pool: 2.5, land: [2, 14], left: 3.5 };
// How much nearer the visitor than the ground at its foot a house is taken to stand, in units, and M's paving than
// the ground it lies on: the land's own paving lies a little over that ground, about 4 units as the view sees it.
const NEARER = { thing: 14, ground: 15 };
// Each pixel is cut by an outline in this many rows, each crossed exactly.
const ROWS = 4;
const QUALITY = 92;

const ss = (a, b, t) => { const k = Math.min(1, Math.max(0, (t - a) / (b - a))); return k * k * (3 - 2 * k); };
const byte = (v) => Math.round(255 * Math.min(1, Math.max(0, v)));

const O = JSON.parse(readFileSync(`${FROM}/outlines.json`, 'utf8'));
const pic = await sharp(`${FROM}/neighbourhood.png`).removeAlpha().raw().toBuffer({ resolveWithObject: true });
const SW = pic.info.width, SH = pic.info.height, S = pic.data;
const KIND = (turn) => { const k = HOUSES.faces.indexOf(turn); if (k < 0) throw new Error(`houses: no face is called ${turn}`); return k + 1; };
const GROUND = KIND('ground'), BUILT = ['roof', 'left', 'right'].map(KIND);

// What each build is made of. The bare ground's houses are in both. The full build has the spread right of them as
// well, whose houses and trees stand behind the bare ground's last house and whose lamp posts in front of
// everything, and M's tree and row of shrubs left of them, before the pyramid's dark face. The line of the feet
// runs from the right: the spread's, the bare ground's, then the row's.
const BUILDS = {
  full: { cut: [...O.cut, ...O.spread.things.flatMap((t) => t.faces.map((f) => f.at))], feet: [...O.spread.feet[0], ...O.feet, ...O.spread.feet[1]], pools: [...O.pools, ...O.spread.pools, ...O.spread.court], things: [...O.spread.things, ...O.things, ...O.spread.posts] },
  near: { cut: O.cut, feet: [...O.near.feet, ...O.feet], pools: O.pools, things: O.things },
};

async function make(name) {
const t0 = performance.now();
const B = BUILDS[name], [FX, FY, W, H] = HOUSES.builds[name].frame, N = W * H, files = HOUSES.builds[name].files;
const SX = O.from[0] - FX, SY = O.from[1] - FY;
// Where a pixel of the frame is in neighbourhood.png, or -1 where that has nothing.
const source = (i, j) => { const x = i - SX, y = j - SY; return x < 0 || y < 0 || x >= SW || y >= SH ? -1 : (y * SW + x) * 3; };

// How much of each pixel some outlines cover, together: where two of them overlap, the pixel is covered once.
function covered(polys) {
  const out = new Float32Array(N), all = polys.map((poly) => poly.map(([x, y]) => [x - FX, y - FY]));
  let y0 = Infinity, y1 = -Infinity;
  for (const p of all) for (const [, y] of p) { y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  for (let j = Math.max(0, Math.floor(y0)); j < Math.min(H, Math.ceil(y1)); j++) for (let s = 0; s < ROWS; s++) {
    const y = j + (s + 0.5) / ROWS, spans = [];
    for (const p of all) {
      const xs = [];
      for (let k = 0; k < p.length; k++) {
        const a = p[k], b = p[(k + 1) % p.length];
        if ((a[1] <= y) !== (b[1] <= y)) xs.push(a[0] + ((y - a[1]) * (b[0] - a[0])) / (b[1] - a[1]));
      }
      xs.sort((a, b) => a - b);
      for (let k = 0; k + 1 < xs.length; k += 2) spans.push([Math.max(0, xs[k]), Math.min(W, xs[k + 1])]);
    }
    spans.sort((a, b) => a[0] - b[0]);
    let done = 0;
    for (const [a, to] of spans) {
      const from = Math.max(a, done);
      for (let i = Math.floor(from); i < to; i++) out[j * W + i] += (Math.min(to, i + 1) - Math.max(from, i)) / ROWS;
      done = Math.max(done, to);
    }
  }
  for (let n = 0; n < N; n++) out[n] = Math.min(1, out[n]);
  return out;
}

// How far each pixel is from the nearest one that is `on`, in pixels.
function far(on) {
  const BIG = 1e12, size = Math.max(W, H), f = new Float64Array(size), d = new Float64Array(size), v = new Int32Array(size), z = new Float64Array(size + 1);
  const line = (n) => {
    let k = 0;
    v[0] = 0; z[0] = -BIG; z[1] = BIG;
    for (let q = 1; q < n; q++) {
      let s = (f[q] + q * q - f[v[k]] - v[k] * v[k]) / (2 * (q - v[k]));
      while (s <= z[k]) { k--; s = (f[q] + q * q - f[v[k]] - v[k] * v[k]) / (2 * (q - v[k])); }
      k++; v[k] = q; z[k] = s; z[k + 1] = BIG;
    }
    k = 0;
    for (let q = 0; q < n; q++) { while (z[k + 1] < q) k++; d[q] = (q - v[k]) * (q - v[k]) + f[v[k]]; }
  };
  const out = new Float32Array(N);
  for (let i = 0; i < W; i++) {
    for (let j = 0; j < H; j++) f[j] = on[j * W + i] ? 0 : BIG;
    line(H);
    for (let j = 0; j < H; j++) out[j * W + i] = d[j];
  }
  for (let j = 0; j < H; j++) {
    for (let i = 0; i < W; i++) f[i] = out[j * W + i];
    line(W);
    for (let i = 0; i < W; i++) out[j * W + i] = Math.sqrt(d[i]);
  }
  return out;
}

function blur(src, sigma) {
  const r = Math.max(1, Math.ceil(sigma * 3)), k = new Float32Array(2 * r + 1);
  let sum = 0;
  for (let i = -r; i <= r; i++) sum += k[i + r] = Math.exp(-(i * i) / (2 * sigma * sigma));
  for (let i = 0; i < k.length; i++) k[i] /= sum;
  const mid = new Float32Array(N), out = new Float32Array(N);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let a = 0;
    for (let i = -r; i <= r; i++) a += k[i + r] * src[y * W + Math.min(W - 1, Math.max(0, x + i))];
    mid[y * W + x] = a;
  }
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    let a = 0;
    for (let i = -r; i <= r; i++) a += k[i + r] * mid[Math.min(H - 1, Math.max(0, y + i)) * W + x];
    out[y * W + x] = a;
  }
  return out;
}

// A color carried out past where it is known, level by level, as scripts/world/drawn.mjs carries the rock's: each
// level half the size of the last, a place with nothing known taking what the coarser level has.
function carry(col, known, w0, h0) {
  if (w0 <= 1 && h0 <= 1) return;
  const w = Math.ceil(w0 / 2), h = Math.ceil(h0 / 2), c = new Float32Array(w * h * 3), k = new Float32Array(w * h);
  for (let y = 0; y < h0; y++) for (let x = 0; x < w0; x++) {
    const i = y * w0 + x, j = (y >> 1) * w + (x >> 1), a = known[i];
    c[j * 3] += col[i * 3] * a; c[j * 3 + 1] += col[i * 3 + 1] * a; c[j * 3 + 2] += col[i * 3 + 2] * a;
    k[j] += a;
  }
  for (let j = 0; j < w * h; j++) if (k[j] > 0) { c[j * 3] /= k[j]; c[j * 3 + 1] /= k[j]; c[j * 3 + 2] /= k[j]; k[j] = Math.min(1, k[j]); }
  carry(c, k, w, h);
  for (let y = 0; y < h0; y++) for (let x = 0; x < w0; x++) {
    const i = y * w0 + x, a = known[i];
    if (a >= 1) continue;
    const fx = Math.min(w - 1, Math.max(0, (x - 0.5) / 2)), fy = Math.min(h - 1, Math.max(0, (y - 0.5) / 2)), x0 = Math.floor(fx), y0 = Math.floor(fy), x1 = Math.min(w - 1, x0 + 1), y1 = Math.min(h - 1, y0 + 1), tx = fx - x0, ty = fy - y0;
    for (let n = 0; n < 3; n++) {
      const v = (c[(y0 * w + x0) * 3 + n] * (1 - tx) + c[(y0 * w + x1) * 3 + n] * tx) * (1 - ty) + (c[(y1 * w + x0) * 3 + n] * (1 - tx) + c[(y1 * w + x1) * 3 + n] * tx) * ty;
      col[i * 3 + n] = col[i * 3 + n] * a + v * (1 - a);
    }
  }
}

// A pixel of the frame as a place of the host, in units from its top left.
const hostX = (i) => HOUSES.at[0] + (FX + i) * HOUSES.unit[0], hostY = (j) => HOUSES.at[1] + (FY + j) * HOUSES.unit[1];
// The ground that is drawn at a place of the host: how far toward the visitor it is, and how far inside the land's edge.
function groundAt(X, Y) {
  const across = X - L.HOST.wide / 2, e = 0.5;
  let x = across, z = 300;
  for (let n = 0; n < 16; n++) {
    const [a, d] = L.drawn(x, L.ground(x, z), z), [a1, d1] = L.drawn(x + e, L.ground(x + e, z), z), [a2, d2] = L.drawn(x, L.ground(x, z + e), z + e);
    const ja = (a1 - a) / e, jb = (a2 - a) / e, jc = (d1 - d) / e, jd = (d2 - d) / e, det = ja * jd - jb * jc, ra = across - a, rd = Y - d;
    x += (ra * jd - rd * jb) / det;
    z += (-ra * jc + rd * ja) / det;
  }
  return [toward(x, L.ground(x, z), z), L.within(x, z)];
}

// Which dark window's glass a place of M is, counted from 1, or 0.
const pane = (x, y) => HOUSES.panes.findIndex(([x0, y0, x1, y1]) => x >= x0 && x < x1 && y >= y0 && y < y1) + 1;

// A face is its own outline, or one of the cut's, named by its place there.
const things = B.things.map((t) => ({ ...t, faces: t.faces.map((f) => ({ turn: f.turn, at: f.at ?? O.cut[f.cut] })) }));

// What each pixel is: the houses' outline, the lamp posts, the ground in front of the walls, and what is left out.
const cut = covered(B.cut), below = covered([[...B.feet, [B.feet.at(-1)[0], FY + H], [B.feet[0][0], FY + H]]]), left = covered(O.left);
const posts = new Float32Array(N);
// Which thing a pixel is of and which of its faces, by the order they cover each other in, and of what kind.
const thing = new Int16Array(N).fill(-1), face = new Int16Array(N).fill(-1), kind = new Uint8Array(N);
const faces = [];
things.forEach((t, ti) => {
  for (const f of t.faces) {
    const c = covered([f.at]), id = faces.length;
    faces.push({ thing: ti, turn: f.turn });
    for (let n = 0; n < N; n++) {
      if (t.own) posts[n] = Math.max(posts[n], c[n]);
      if (c[n] <= 0.5) continue;
      thing[n] = ti; face[n] = id; kind[n] = KIND(f.turn);
    }
  }
});
for (let n = 0; n < N; n++) if (kind[n] === 0 && below[n] >= 0.5) { kind[n] = GROUND; thing[n] = -2; }
// A pixel inside no face takes what the nearest pixel has, and so does everything round the houses, since the page
// reads a little past every outline.
{
  const line = new Int32Array(N);
  let head = 0, tail = 0;
  for (let n = 0; n < N; n++) if (kind[n]) line[tail++] = n;
  while (head < tail) {
    const n = line[head++], i = n % W, j = (n - i) / W;
    for (const [di, dj] of [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [-1, 1], [1, -1], [-1, -1]]) {
      const x = i + di, y = j + dj, m = y * W + x;
      if (x < 0 || y < 0 || x >= W || y >= H || kind[m]) continue;
      kind[m] = kind[n]; thing[m] = thing[n]; face[m] = face[n];
      line[tail++] = m;
    }
  }
}

// The colors: M's own where they are surely the houses', and carried from there, face by face, over what is not.
const solid = new Uint8Array(N), out = new Uint8Array(N), isLeft = new Uint8Array(N);
for (let n = 0; n < N; n++) { solid[n] = Math.max(cut[n], below[n], posts[n]) >= 0.5 ? 1 : 0; out[n] = 1 - solid[n]; isLeft[n] = left[n] >= 0.5 ? 1 : 0; }
const fromOut = far(out), fromLeft = far(isLeft);
const col = new Float32Array(N * 3), known = new Float32Array(N);
for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
  const n = j * W + i, p = source(i, j);
  if (p < 0) continue;
  col[n * 3] = S[p] / 255; col[n * 3 + 1] = S[p + 1] / 255; col[n * 3 + 2] = S[p + 2] / 255;
  known[n] = fromOut[n] > (things[thing[n]]?.edge ?? EDGE.cut) && fromLeft[n] > EDGE.left ? 1 : 0;
}
const filled = new Uint8Array(N);
faces.forEach((f, id) => {
  let x0 = W, x1 = -1, y0 = H, y1 = -1, any = 0;
  for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
    const n = j * W + i;
    if (face[n] !== id || kind[n] === GROUND) continue;
    if (i < x0) x0 = i; if (i > x1) x1 = i; if (j < y0) y0 = j; if (j > y1) y1 = j;
    any += known[n];
  }
  if (!any) return;
  const w = x1 - x0 + 1, h = y1 - y0 + 1, c = new Float32Array(w * h * 3), k = new Float32Array(w * h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const n = (j + y0) * W + i + x0, m = j * w + i;
    if (face[n] !== id || !known[n]) continue;
    k[m] = 1; c[m * 3] = col[n * 3]; c[m * 3 + 1] = col[n * 3 + 1]; c[m * 3 + 2] = col[n * 3 + 2];
  }
  carry(c, k, w, h);
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const n = (j + y0) * W + i + x0, m = j * w + i;
    if (face[n] !== id || known[n]) continue;
    col[n * 3] = c[m * 3]; col[n * 3 + 1] = c[m * 3 + 1]; col[n * 3 + 2] = c[m * 3 + 2];
    filled[n] = 1;
  }
});
for (let n = 0; n < N; n++) if (filled[n]) known[n] = 1;
carry(col, known, W, H);

// How much of each pixel is drawn, and how far off it stands.
const walls = new Uint8Array(N);
for (let n = 0; n < N; n++) walls[n] = cut[n] >= 0.5 || posts[n] >= 0.5 ? 1 : 0;
const fromWalls = far(walls), pools = blur(covered(B.pools), APRON.pool);
const curtains = things.map((t) => {
  const base = t.base.map(([x, y]) => [x - FX, y - FY]), at = new Float32Array(W);
  for (let i = 0; i < W; i++) {
    const x = Math.min(base.at(-1)[0], Math.max(base[0][0], i + 0.5));
    let k = 1;
    while (k < base.length - 1 && base[k][0] < x) k++;
    const [xa, ya] = base[k - 1], [xb, yb] = base[k], y = xb > xa ? ya + ((yb - ya) * (x - xa)) / (xb - xa) : yb;
    at[i] = groundAt(hostX(x), hostY(y))[0] + NEARER.thing;
  }
  return at;
});
// What stands where, in units of the host from its top left: each thing's walls and roofs across and up, and the
// middle of the line where it meets the ground.
things.forEach((t, ti) => {
  const walls = t.faces.filter((f) => BUILT.includes(KIND(f.turn))), own = (walls.length && t.faces[0].turn !== 'crown' ? walls : t.faces).flatMap((f) => f.at);
  const xs = own.map((p) => p[0]), ys = own.map((p) => p[1]), x0 = Math.min(...xs), x1 = Math.max(...xs), y0 = Math.min(...ys), y1 = Math.max(...ys);
  const mid = (x0 + x1) / 2, at = curtains[ti][Math.min(W - 1, Math.max(0, Math.round(mid - FX)))];
  console.log(`houses: ${t.name.padEnd(8)} · ${((x1 - x0) * HOUSES.unit[0]).toFixed(1)} wide, ${((y1 - y0) * HOUSES.unit[1]).toFixed(1)} tall · foot at ${(HOUSES.at[0] + mid * HOUSES.unit[0]).toFixed(1)}, ${(HOUSES.at[1] + y1 * HOUSES.unit[1]).toFixed(1)} · ${at.toFixed(0)} toward the visitor`);
});

const [D0, D1] = HOUSES.depth, cutMap = new Uint8Array(N * 4), tone = Buffer.alloc(N * 3), cover = new Float32Array(N);
let nearest = -Infinity, furthest = Infinity;
for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) {
  const n = j * W + i;
  let apron = 0, z = D1;
  if (kind[n] === GROUND) {
    apron = below[n] * Math.max(1 - ss(APRON.whole, APRON.gone, fromWalls[n]), Math.min(1, pools[n] * 1.2)) * ss(EDGE.left, EDGE.left + APRON.left, fromLeft[n]);
    if (apron > 0 || fromWalls[n] < APRON.gone + 8) {
      const [far0, inside] = groundAt(hostX(i + 0.5), hostY(j + 0.5));
      apron *= ss(APRON.land[0], APRON.land[1], inside);
      z = far0 + NEARER.ground;
    }
  } else {
    z = curtains[thing[n]][i];
    if (below[n] > 0) apron = below[n];
  }
  const a = 1 - (1 - Math.min(1, cut[n] + apron)) * (1 - posts[n]);
  if (a > 0 && source(i, j) < 0) throw new Error(`houses: ${FX + i}, ${FY + j} is drawn and neighbourhood.png has nothing there`);
  if (a > 0) { nearest = Math.max(nearest, z); furthest = Math.min(furthest, z); }
  cover[n] = a;
  cutMap[n * 4] = byte((z - D0) / (D1 - D0));
  cutMap[n * 4 + 1] = byte(a);
  cutMap[n * 4 + 2] = kind[n] + 8 * pane(FX + i + 0.5, FY + j + 0.5);
  cutMap[n * 4 + 3] = 255;
  tone[n * 3] = byte(col[n * 3]); tone[n * 3 + 1] = byte(col[n * 3 + 1]); tone[n * 3 + 2] = byte(col[n * 3 + 2]);
}
if (furthest < D0 || nearest > D1) throw new Error(`houses: they stand from ${furthest.toFixed(0)} to ${nearest.toFixed(0)} toward the visitor, outside HOUSES.depth`);

mkdirSync(OUT, { recursive: true });
const toneFile = `${OUT}/${files.tone}`;
await sharp(tone, { raw: { width: W, height: H, channels: 3 } }).webp({ quality: QUALITY, effort: 6, smartSubsample: true }).toFile(toneFile);
console.log(`houses: ${toneFile} · ${W} x ${H} · ${(statSync(toneFile).size / 1024).toFixed(0)} KB`);
const cutFile = `${OUT}/${files.cut}`;
png(cutFile, W, H, cutMap, 4);

// The two files as they were written: neither may have a clear pixel, and the cover may not reach an edge.
{
  const t = await sharp(toneFile).metadata(), c = await sharp(cutFile).raw().toBuffer({ resolveWithObject: true });
  if (t.hasAlpha || t.channels !== 3) throw new Error(`houses: ${toneFile} has an alpha channel`);
  if (c.info.channels !== 4 || c.info.width !== W || c.info.height !== H) throw new Error(`houses: ${cutFile} is not ${W} x ${H} of four bytes`);
  let clear = 0;
  for (let n = 0; n < N; n++) if (c.data[n * 4 + 3] < 255) clear++;
  if (clear) throw new Error(`houses: ${cutFile} has ${clear} pixels with alpha under 255`);
  const most = (at) => { let m = 0; for (let k = 0; k < at.count; k++) m = Math.max(m, c.data[at.of(k) * 4 + 1]); return m; };
  const edges = { top: most({ count: W, of: (k) => k }), right: most({ count: H, of: (k) => k * W + W - 1 }), bottom: most({ count: W, of: (k) => (H - 1) * W + k }), left: most({ count: H, of: (k) => k * W }) };
  console.log(`houses: ${name} · ${files.tone} has no alpha · ${files.cut} has alpha 255 in all ${N} pixels · greatest cover on its outermost rows and columns, of 255: ${Object.entries(edges).map(([side, v]) => `${side} ${v}`).join(', ')}`);
  const reached = Object.entries(edges).filter(([, v]) => v > 0).map(([side]) => side);
  if (reached.length) throw new Error(`houses: the cover of ${cutFile} reaches its ${reached.join(' and ')} edge`);
}

if (VIEW) {
  const HUES = [[0, 0, 0], [190, 120, 70], [70, 60, 110], [150, 90, 150], [60, 130, 60], [230, 200, 90], [70, 110, 150]];
  const sheets = [tone, Buffer.alloc(N * 3), Buffer.alloc(N * 3), Buffer.alloc(N * 3)];
  for (let n = 0; n < N; n++) {
    const a = cover[n], k = HUES[kind[n]];
    for (let c = 0; c < 3; c++) {
      sheets[1][n * 3 + c] = Math.round(tone[n * 3 + c] * a + 255 * (1 - a));
      sheets[2][n * 3 + c] = Math.round(k[c] * (0.35 + 0.65 * a));
      sheets[3][n * 3 + c] = a > 0 ? cutMap[n * 4] : 0;
    }
  }
  const view = `${VIEW}-${name}.png`;
  await sharp({ create: { width: W, height: H * 4, channels: 3, background: '#000' } })
    .composite(sheets.map((input, k) => ({ input, raw: { width: W, height: H, channels: 3 }, left: 0, top: k * H })))
    .png().toFile(view);
  console.log(`houses: ${view} · tone, as cut on white, faces, how far off`);
}
console.log(`houses: ${name} done · ${((performance.now() - t0) / 1000).toFixed(1)} s`);
}

for (const name of Object.keys(HOUSES.builds)) if (!ONLY || ONLY === name) await make(name);
