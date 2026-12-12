// The two pictures of Contact's night ridge (src/components/Ridge.tsx), made from their masters.
//
//   node scripts/ridge-pictures.mjs <the folder the masters are in>
//
// A master is a picture with its own transparency: the far ridges cut along their skyline, and the shelf of rock
// cut out of its ground. Its name begins with the picture's name in src/config/ridge.ts (ridges-2752.png for
// 'ridges') and it is of the size that file says, to the pixel. The masters are not kept in the repository: only
// what is made from them here is.
//
// A master is never written to. It is read, and one thing is done to its colour on the way: every pixel of it
// that is lighter than pale gold, the hottest colour of the site (src/config/palette.ts), is made pale gold, so
// that a lit window of the far city or a glint on the rock is never nearer white than that. Its transparency is
// kept as it is.
//
// Each is written at the two sizes of SIZES in src/config/ridge.ts (as it is, and at half), and at each in two
// forms: AVIF, which nearly every browser reads, and WebP beside it for one that does not. Both are stored with
// loss, as every other picture of the site is.
//
// It writes public/media/ridge/<name>-<size>.avif and .webp and takes out of that folder whatever it did not
// write: the folder is this script's own. The same masters make the same files. New files are a new set: this
// says the set's name at its end, and that name is written as VERSION in src/config/ridge.ts, by which every
// picture is asked for. scripts/check-ridge.mjs holds the files against it.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = 'public/media/ridge';
// How closely each form keeps to its master. The shelf is fine cracked rock from edge to edge and is the heavier
// of the two by far; the ridges are soft and far.
const FORM = {
  ridges: { avif: { quality: 50, effort: 9, chromaSubsampling: '4:4:4' }, webp: { quality: 74, alphaQuality: 90, effort: 6, smartSubsample: true } },
  shelf: { avif: { quality: 46, effort: 9, chromaSubsampling: '4:2:0' }, webp: { quality: 70, alphaQuality: 90, effort: 6, smartSubsample: true } },
};
const n = (v) => v.toLocaleString('en-US');

const from = process.argv[2];
if (!from || !existsSync(from) || !statSync(from).isDirectory()) {
  console.error('Say where the masters are: node scripts/ridge-pictures.mjs <folder>');
  process.exit(1);
}

const words = readFileSync(path.join(root, 'src/config/ridge.ts'), 'utf8').replace(/^\s*\/\/.*$/gm, '');
const plates = [...words.matchAll(/\bname: '([a-z]+)', px: \[(\d+), (\d+)\]/g)].map((m) => ({ name: m[1], w: Number(m[2]), h: Number(m[3]) }));
const sizes = [...words.matchAll(/\{ name: '([a-z]+)', when: '[^']*', by: (\d+) \}/g)].map((m) => ({ name: m[1], by: Number(m[2]) }));
if (plates.length !== 2 || !sizes.length || plates.some((p) => !FORM[p.name])) {
  console.error('The pictures or their sizes were not read from src/config/ridge.ts.');
  process.exit(1);
}
const gold = /\bpale: '#([0-9a-f]{6})'/.exec(readFileSync(path.join(root, 'src/config/palette.ts'), 'utf8'))?.[1];
if (!gold) {
  console.error('No pale was read from src/config/palette.ts.');
  process.exit(1);
}
const PALE = [0, 2, 4].map((i) => parseInt(gold.slice(i, i + 2), 16));
const light = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const TOP = light(...PALE);

const masters = readdirSync(from).filter((f) => /\.png$/i.test(f));
const kept = new Set();
let failed = 0;
mkdirSync(path.join(root, OUT), { recursive: true });
for (const plate of plates) {
  const own = masters.filter((f) => f.startsWith(plate.name) && /^(-[\dx]+)*\.png$/i.test(f.slice(plate.name.length)));
  if (own.length !== 1) {
    failed += 1;
    console.error(`${plate.name}: ${own.length ? `${own.length} masters begin with that name (${own.join(', ')})` : `no master in ${from} begins with that name`}`);
    continue;
  }
  const master = path.join(from, own[0]);
  const { width, height, channels, hasAlpha } = await sharp(master).metadata();
  if (width !== plate.w || height !== plate.h || !hasAlpha || channels !== 4) {
    failed += 1;
    console.error(`${own[0]}: ${width} by ${height}${hasAlpha ? '' : ', with no transparency'}. src/config/ridge.ts says ${plate.w} by ${plate.h}, and a master has its own transparency.`);
    continue;
  }
  const pixels = await sharp(master).raw().toBuffer();
  let warmed = 0;
  for (let i = 0; i < pixels.length; i += 4) {
    if (light(pixels[i], pixels[i + 1], pixels[i + 2]) <= TOP) continue;
    [pixels[i], pixels[i + 1], pixels[i + 2]] = PALE;
    warmed += 1;
  }
  console.log(`${plate.name}, from ${own[0]} (${width} by ${height}, ${n(statSync(master).size)} bytes): ${n(warmed)} of its pixels were lighter than pale gold`);
  for (const size of sizes) {
    if (width % size.by || height % size.by) {
      failed += 1;
      console.error(`${plate.name}: ${width} by ${height} does not divide by ${size.by} for its ${size.name} size.`);
      continue;
    }
    const w = width / size.by, h = height / size.by;
    const small = size.by === 1 ? pixels : await sharp(pixels, { raw: { width, height, channels: 4 } }).resize(w, h, { fit: 'fill', kernel: 'lanczos3', fastShrinkOnLoad: false }).raw().toBuffer();
    const picture = () => sharp(small, { raw: { width: w, height: h, channels: 4 } });
    for (const [form, cut] of [['avif', await picture().avif(FORM[plate.name].avif).toBuffer()], ['webp', await picture().webp(FORM[plate.name].webp).toBuffer()]]) {
      const file = `${plate.name}-${size.name}.${form}`;
      writeFileSync(path.join(root, OUT, file), cut);
      kept.add(file);
      const back = await sharp(cut).ensureAlpha().raw().toBuffer();
      let sum = 0;
      for (let i = 0; i < small.length; i += 1) sum += (small[i] - back[i]) ** 2;
      console.log(`  ${file}: ${w} by ${h}, ${n(cut.length)} bytes, ${(10 * Math.log10((255 * 255) / Math.max(1e-9, sum / small.length))).toFixed(1)} dB from the master`);
    }
  }
}
if (failed) {
  console.error(`\n${failed} failed. Nothing was taken out of ${OUT}.`);
  process.exit(1);
}
for (const file of readdirSync(path.join(root, OUT)).filter((f) => !kept.has(f))) {
  rmSync(path.join(root, OUT, file));
  console.log(`taken out, since it was not written now: ${OUT}/${file}`);
}
const set = [...kept].sort().reduce((sum, file) => sum.update(readFileSync(path.join(root, OUT, file))), createHash('sha256')).digest('hex').slice(0, 10);
const said = /export const VERSION = '([0-9a-f]*)';/.exec(words)?.[1] ?? '';
console.log(said === set ? `\nThe set is ${set}, as src/config/ridge.ts says: the files are as they were.` : `\nThe set is ${set} now. Write it as VERSION in src/config/ridge.ts (it says ${said || 'nothing'}): a browser that kept the old pictures then asks for these.`);
