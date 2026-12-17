// The painted places behind the page on a screen of the gates (src/components/Places.tsx), made from their masters.
//
//   node scripts/gates-pictures.mjs <the folder the masters are in>
//
// A master is a picture with its own transparency: its paint as light over the page's ground, and clear where the
// ground is to show. Its name begins with the picture's number (1 to 6, in the order of PICTURES in
// src/config/gates.ts: 1-works-head-1488x1600.webp is 'head') and it is of the size that file says, to the pixel.
// The masters are not kept in the repository: only what is made from them here is.
//
// A master is never written to, and nothing is done to its colour or its transparency. Each is written at the
// sizes of CUTS in src/config/gates.ts (as it is, for an iPad, and at half, for a phone) as an AVIF, which nearly
// every browser reads, and once more as a WebP at the last and smallest of those sizes, for a browser that reads
// no AVIF, whatever its screen. All are stored with loss, as every other picture of the site is.
//
// It writes public/media/gates/<name>-<cut>.avif and <name>-<last cut>.webp and takes out of that folder whatever it did not write:
// the folder is this script's own. The same masters make the same files. New files are a new set: this says the
// set's name at its end, and that name is written as VERSION in src/config/gates.ts, by which every picture is
// asked for. scripts/check-gates.mjs holds the files against it.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = 'public/media/gates';
// How closely each form keeps to its master. They are dark, painted and soft, and stand behind what is read.
const FORM = { avif: { quality: 46, effort: 9, chromaSubsampling: '4:2:0' }, webp: { quality: 70, alphaQuality: 86, effort: 6, smartSubsample: true } };
const n = (v) => v.toLocaleString('en-US');
// The page's ground (bg in src/config/palette.ts), and a pixel's colour as it shows over it.
const GROUND = /\bbg: '#([0-9a-f]{6})'/.exec(readFileSync(path.join(root, 'src/config/palette.ts'), 'utf8'))?.[1] ?? '070403';
const ground = [0, 2, 4].map((i) => parseInt(GROUND.slice(i, i + 2), 16));
const over = (px, i, c) => ground[c] + ((px[i + c] - ground[c]) * px[i + 3]) / 255;

const from = process.argv[2];
if (!from || !existsSync(from) || !statSync(from).isDirectory()) {
  console.error('Say where the masters are: node scripts/gates-pictures.mjs <folder>');
  process.exit(1);
}

const words = readFileSync(path.join(root, 'src/config/gates.ts'), 'utf8').replace(/^\s*\/\/.*$/gm, '');
const plates = [...words.matchAll(/^\s*([a-z]+): \{ w: (\d+), h: (\d+), kind: '(?:plate|tile)', pace: [\d.]+ \},$/gm)].map((m, i) => ({ name: m[1], w: Number(m[2]), h: Number(m[3]), number: i + 1 }));
const cuts = [...words.matchAll(/\{ name: '([a-z]+)', when: '[^']*', by: (\d+) \}/g)].map((m) => ({ name: m[1], by: Number(m[2]) }));
if (plates.length !== 6 || !cuts.length) {
  console.error('The pictures or their cuts were not read from src/config/gates.ts.');
  process.exit(1);
}

const masters = readdirSync(from).filter((f) => /\.(webp|png)$/i.test(f));
const kept = new Set();
let failed = 0;
mkdirSync(path.join(root, OUT), { recursive: true });
for (const plate of plates) {
  const own = masters.filter((f) => f.startsWith(`${plate.number}-`));
  if (own.length !== 1) {
    failed += 1;
    console.error(`${plate.name}: ${own.length ? `${own.length} masters begin with ${plate.number}- (${own.join(', ')})` : `no master in ${from} begins with ${plate.number}-`}`);
    continue;
  }
  const master = path.join(from, own[0]);
  const { width, height, hasAlpha } = await sharp(master).metadata();
  if (width !== plate.w || height !== plate.h || !hasAlpha) {
    failed += 1;
    console.error(`${own[0]}: ${width} by ${height}${hasAlpha ? '' : ', with no transparency'}. src/config/gates.ts says ${plate.w} by ${plate.h}, and a master has its own transparency.`);
    continue;
  }
  const pixels = await sharp(master).ensureAlpha().raw().toBuffer();
  console.log(`${plate.name}, from ${own[0]} (${width} by ${height}, ${n(statSync(master).size)} bytes)`);
  for (const cut of cuts) {
    if (width % cut.by || height % cut.by) {
      failed += 1;
      console.error(`${plate.name}: ${width} by ${height} does not divide by ${cut.by} for its ${cut.name} cut.`);
      continue;
    }
    const w = width / cut.by, h = height / cut.by;
    const small = cut.by === 1 ? pixels : await sharp(pixels, { raw: { width, height, channels: 4 } }).resize(w, h, { fit: 'fill', kernel: 'lanczos3', fastShrinkOnLoad: false }).raw().toBuffer();
    const picture = () => sharp(small, { raw: { width: w, height: h, channels: 4 } });
    const forms = [['avif', await picture().avif(FORM.avif).toBuffer()]];
    if (cut === cuts[cuts.length - 1]) forms.push(['webp', await picture().webp(FORM.webp).toBuffer()]);
    for (const [form, made] of forms) {
      const file = `${plate.name}-${cut.name}.${form}`;
      writeFileSync(path.join(root, OUT, file), made);
      kept.add(file);
      // How far it is from its master as a screen shows the two: each over the page's ground by its own
      // transparency. What a clear pixel holds under its transparency is never seen, and is not counted.
      const back = await sharp(made).ensureAlpha().raw().toBuffer();
      let sum = 0;
      for (let i = 0; i < small.length; i += 4) for (let c = 0; c < 3; c += 1) sum += (over(small, i, c) - over(back, i, c)) ** 2;
      console.log(`  ${file}: ${w} by ${h}, ${n(made.length)} bytes, ${(10 * Math.log10((255 * 255) / Math.max(1e-9, sum / ((small.length / 4) * 3)))).toFixed(1)} dB from the master as shown`);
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
const said = /export const VERSION = '([0-9a-z]*)';/.exec(words)?.[1] ?? '';
console.log(said === set ? `\nThe set is ${set}, as src/config/gates.ts says: the files are as they were.` : `\nThe set is ${set} now. Write it as VERSION in src/config/gates.ts (it says ${said || 'nothing'}): a browser that kept the old pictures then asks for these.`);
