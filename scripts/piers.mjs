// The Sun stones' piers stand in front of the ruins (src/config/front.ts): a window is sent the pier's front
// pair, which is its plain pair toned. This makes the front pair of the plain one, so it can be made again
// whenever the tone's numbers or the plain pair change.
//
//   node scripts/piers.mjs
//
// For each cut and each kind it reads a plain file (public/media/walls/pier-<cut>.<kind>, pier-lit-<cut>.<kind>),
// tones its pixels by TONE, and writes the front file beside it (pier-front-<cut>.<kind>,
// pier-front-lit-<cut>.<kind>): the same cut, the same kind, the same pixels across and down. A plain file is
// read and never written. The stone and its lit copy are toned alike, so the lit copy still fits its stone.
//
// The tone (TONE in src/config/front.ts says what each number is): under the pivot a pixel's light L goes to
// pivot * (L / pivot) ^ power, and at the pivot and over it L is kept; green and blue are raised a little first,
// so the stone is less red; and none of it comes in over the pier's top course. How clear a pixel is is not
// toned, and a pixel that is partly clear, in the pier's foot and along its outline, has the tone by how solid
// it is: a torch of the ruins that stands behind the foot is seen through it as it was.
//
// A front file is packed at the finest quality, from FINEST down, at which it is no heavier than the plain file
// it is made of: so a window is sent no more bytes for the front pair than for the plain one, in either cut and
// as either kind. A plain file was packed with loss already and the front one is packed once more: how far it
// then is from the toned pixels is said for each file. A WebP keeps how clear each pixel is to the last value;
// an AVIF packs that with loss as it packs the colours, and by how much it is off at the most is said too.
//
// No level of a picture of the quarry may be over 200 of 255 as it is read back from its file: the stream is the
// brightest thing on the screen (scripts/check-walls.mjs holds it). The plain pair is a few levels under that,
// and packing a picture once more lifts a bright pixel on an edge by a few levels. So a front file is read
// back, and while a pixel of it is over the level the toned pixels are held to a lower ceiling and packed again:
// a pixel over the ceiling is brought down to it, its three colours alike. How many were is said for each file.
// scripts/check-walls.mjs holds the pair by the files themselves: it tones the plain files again by `toned`
// below and reads how far each front file is from that.
import process from 'node:process';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');

// A pixel's light, of 255.
export const light = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

// A pier's picture, toned. pixels: red, green, blue and how solid, pixel after pixel, `wide` by `tall` of them.
// tone: TONE. rows: the rows of the pier's full cut (PIER.tall); a slim cut has fewer, and each of its rows is
// read as the full cut's row at the same height. ease: the steps the tone comes in by (ENDS.ease, which runs
// from 1 down to 0). It answers the toned pixels and leaves the ones it was given as they are.
export const toned = (pixels, wide, tall, tone, rows, ease) => {
  const out = Buffer.from(pixels), last = ease.length - 1;
  // How much of the tone a row has: none down to the first of tone.top, all of it from the second.
  const much = (row) => {
    const t = (row - tone.top[0]) / (tone.top[1] - tone.top[0]);
    if (t <= 0) return 0;
    if (t >= 1) return 1;
    const at = t * last, i = Math.floor(at);
    return 1 - (ease[i] + (ease[i + 1] - ease[i]) * (at - i));
  };
  for (let y = 0; y < tall; y++) {
    const row = much(((y + 0.5) * rows) / tall);
    if (row === 0) continue;
    for (let x = 0; x < wide; x++) {
      const i = (y * wide + x) * 4, was = light(pixels[i], pixels[i + 1], pixels[i + 2]);
      // A pixel that is partly clear has less of the tone, by how solid it is: what stands behind it shows as it did.
      const m = row * (pixels[i + 3] / 255) ** tone.solid;
      if (was === 0 || m === 0) continue;
      const green = 1 + (tone.hue[0] - 1) * m, blue = 1 + (tone.hue[1] - 1) * m;
      const to = was < tone.pivot ? was * (1 + ((was / tone.pivot) ** (tone.power - 1) - 1) * m) : was;
      const r = pixels[i], g = pixels[i + 1] * green, b = pixels[i + 2] * blue, k = to / light(r, g, b);
      out[i] = Math.min(255, Math.round(r * k));
      out[i + 1] = Math.min(255, Math.round(g * k));
      out[i + 2] = Math.min(255, Math.round(b * k));
    }
  }
  return out;
};

// How a front file is packed. An AVIF keeps its colour at every pixel; a WebP halves it, keeping it at every
// pixel first (smartSubsample), and stores how clear a pixel is without loss.
const FINEST = { avif: 64, webp: 84 }, COARSEST = { avif: 45, webp: 50 };
const how = {
  avif: (quality) => ({ quality, effort: 9, chromaSubsampling: '4:4:4' }),
  webp: (quality) => ({ quality, effort: 6, smartSubsample: true, alphaQuality: 100 }),
};
const n = (v) => v.toLocaleString('en-US');

// What a pixel lays on the page at the most: its brightest colour by how solid it is. LEVEL: no pixel of a file
// may be over it, read back. LEAST: the lowest ceiling the toned pixels are held to before the script gives up.
const LEVEL = 200, LEAST = 176;
const level = (p, i) => (Math.max(p[i], p[i + 1], p[i + 2]) * p[i + 3]) / 255;
const highest = (p) => { let most = 0; for (let i = 0; i < p.length; i += 4) most = Math.max(most, level(p, i)); return most; };
// The pixels with none of them over the ceiling, and how many were brought down to it.
const held = (pixels, ceiling) => {
  const out = Buffer.from(pixels);
  let count = 0;
  for (let i = 0; i < out.length; i += 4) {
    const was = level(out, i);
    if (was <= ceiling) continue;
    count++;
    for (let c = 0; c < 3; c++) out[i + c] = Math.floor((out[i + c] * ceiling) / was);
  }
  return { out, count };
};

// How far a packed picture is from the pixels it was packed from, as both lie on the page: each colour by how
// solid its pixel is. And by how much a pixel is more or less clear than it was, at the most.
const apart = (a, b) => {
  let sum = 0, clear = 0;
  for (let i = 0; i < a.length; i += 4) {
    for (let c = 0; c < 3; c++) { const d = (a[i + c] * a[i + 3] - b[i + c] * b[i + 3]) / 255; sum += d * d; }
    clear = Math.max(clear, Math.abs(a[i + 3] - b[i + 3]));
  }
  return { db: 10 * Math.log10((255 * 255) / (sum / (a.length * 0.75))), clear };
};

const make = async () => {
  // The plan's numbers are read as scripts/check-walls.mjs reads them: the two files of src/config are written out
  // as plain scripts by the repository's own TypeScript, into a folder that is taken away again.
  const plain = mkdtempSync(path.join(tmpdir(), 'piers-'));
  let W, F;
  try {
    const tsc = path.join(root, 'node_modules/typescript/lib/tsc.js');
    const sources = ['src/config/walls.ts', 'src/config/front.ts'].map((file) => path.join(root, file));
    execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', plain, ...sources], { stdio: 'inherit' });
    writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
    const need = createRequire(path.join(plain, 'piers.cjs'));
    W = need('./walls.js');
    F = need('./front.js');
  } finally {
    rmSync(plain, { recursive: true, force: true });
  }
  const { PIER, ENDS, DIR, CUTS } = W, { PAIRS, TONE } = F;
  const at = (name, cut, kind) => path.join(root, 'public', DIR, `${name}-${cut}.${kind}`);

  let failed = 0;
  const sums = [];
  for (const cut of CUTS.map((c) => c.name)) for (const kind of Object.keys(how)) {
    const sum = { cut, kind, plain: 0, front: 0 };
    for (const copy of ['dim', 'lit']) {
      const from = readFileSync(at(PAIRS.plain[copy], cut, kind)), name = `${PAIRS.front[copy]}-${cut}.${kind}`;
      const { data, info } = await sharp(from).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
      const raw = { raw: { width: info.width, height: info.height, channels: 4 } };
      const pixels = toned(data, info.width, info.height, TONE, PIER.tall, ENDS.ease);
      // Too heavy: packed again a step coarser. Too bright, read back: held a little lower and packed again.
      let packed = null, back = null, quality = FINEST[kind], ceiling = LEVEL, lowered = 0, why = '';
      while (!packed && !why) {
        const low = held(pixels, ceiling), tried = await sharp(low.out, raw)[kind](how[kind](quality)).toBuffer();
        if (tried.length > from.length) {
          quality--;
          if (quality < COARSEST[kind]) why = `at quality ${COARSEST[kind]} it is still heavier than the plain file's ${n(from.length)} bytes`;
          continue;
        }
        const read = await sharp(tried).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
        if (read.info.width !== info.width || read.info.height !== info.height) throw new Error(`${name}: the packed picture is not the size of the plain one`);
        const top = highest(read.data);
        if (top > LEVEL) {
          ceiling -= Math.ceil(top - LEVEL);
          if (ceiling < LEAST) why = `held to ${LEAST} it still reads back at ${top.toFixed(1)}, over ${LEVEL}`;
          continue;
        }
        packed = tried; back = read; lowered = low.count;
      }
      if (!packed) {
        failed++;
        console.error(`FAIL  ${name}: ${why}`);
        continue;
      }
      const far = apart(pixels, back.data);
      writeFileSync(at(PAIRS.front[copy], cut, kind), packed);
      sum.plain += from.length; sum.front += packed.length;
      console.log(`${name}: ${n(packed.length)} bytes at quality ${quality} (the plain file: ${n(from.length)}), ${info.width} by ${info.height}; ${far.db.toFixed(1)} dB from the toned pixels as they lie on the page, a pixel ${far.clear ? `${far.clear} of 255 more or less clear than it was at the most` : 'as clear as it was, every one'}; its highest level ${highest(back.data).toFixed(1)}, ${lowered ? `${n(lowered)} pixels of ${n(info.width * info.height)} held to ${ceiling}` : 'no pixel held'}`);
    }
    sums.push(sum);
  }
  for (const s of sums) console.log(`the pair, ${s.cut} cut as ${s.kind.toUpperCase()}: ${n(s.front)} bytes (the plain pair: ${n(s.plain)})`);
  if (failed) console.log(`${failed} FAILED`);
  process.exit(failed ? 1 : 0);
};

// Run by itself it makes the pair. Read by another script (scripts/check-walls.mjs) it only lends the tone.
if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) await make();
