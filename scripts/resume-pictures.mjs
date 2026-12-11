// The picture in the window of each résumé's plate (src/components/ResumeChoice.tsx), made from its master.
//
//   node scripts/resume-pictures.mjs <the folder the masters are in>
//
// Each kind in src/content/resume.ts names a picture, and its master is the one file in that folder whose name
// begins with that name: engineering-1600x800.png for 'engineering'. A master is twice as wide as it is tall, as
// a project card's picture is, and at least as wide as the widest picture made from it. The masters are not kept
// in the repository: only what is made from them here is.
//
// A master is never written to. It is read, and one thing is done to its colour on the way. The hottest colour
// of the site is pale gold (src/config/palette.ts), and nothing in a window is to be nearer white than that. So
// before a master is made smaller, every pixel of it that is lighter than pale gold is made pale gold: that
// colour, and no lighter. A glint on glass or on polished metal keeps its shape and loses its cream. Making a
// picture smaller draws a thin bright edge a little lighter than it was, so the same is done once more to each
// smaller picture before it is packed, and there a little under pale gold (HEAD): packing with loss puts a thin
// bright thing on a dark ground back lighter and paler than it was, a flame or a small lamp most of all, and
// with that room over it what comes back is no lighter than pale gold or hardly so. Nothing else of a master is
// changed: nothing in it is sharpened, cut out or drawn over.
//
// It is written at every width of WIDTHS (src/content/resume.ts), so that a screen fetches no more of it than
// its window shows, and at each width in two forms: AVIF, which nearly every browser reads, and WebP beside it
// for one that does not. Both are stored with loss, as every other picture of the site is. The first keeps
// colour at every pixel, and the second reads it at every pixel before it halves it (smartSubsample), so a thin
// bright edge of copper stays its own colour against the dark. Packing with loss puts a pixel back a little
// lighter here and there, most at such an edge: for each file this says by how much its lightest pixel is over
// pale gold.
//
// It writes public/media/resume/<name>-<width>.avif and .webp, and takes out of that folder whatever no kind
// names any longer: the folder is this script's own. scripts/check-resume.mjs holds what it wrote: every width of
// every picture is there in both forms, of that size, light, and nowhere lighter than pale gold by more than
// the packing puts back.
//
// To change a picture, put the new master in the folder under the same name and run this again. The same master
// makes the same files. New files are a new set: this says the set's name at its end, and that name is written
// as VERSION in src/content/resume.ts, by which every picture is asked for. Nothing else changes.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const OUT = 'public/media/resume';
// How closely each form keeps to the master. At these a cut of a plain picture (the instruments alone on a dark
// ground, until Dec 11) was 37 to 41 dB from the master made smaller. The pictures since are full scenes, the
// instruments switched on, on a bench in a torch lit room, with grain in every stone and plank: a cut of one is
// 32 to 36 dB from it and weighs about three times as much. Looked at twice its size it has the master's detail
// (the twist of a cable, the keys of a keyboard).
const AVIF = { quality: 52, effort: 9, chromaSubsampling: '4:4:4' };
const WEBP = { quality: 72, effort: 6, smartSubsample: true };
const n = (v) => v.toLocaleString('en-US');

const from = process.argv[2];
if (!from || !existsSync(from) || !statSync(from).isDirectory()) {
  console.error('Say where the masters are: node scripts/resume-pictures.mjs <folder>');
  process.exit(1);
}

// What the kinds name, and the widths a picture is kept at, as the site's own words have them.
const words = readFileSync(path.join(root, 'src/content/resume.ts'), 'utf8').replace(/^\s*\/\/.*$/gm, '');
const names = [...new Set([...words.matchAll(/\bpicture: '([^']+)'/g)].map((m) => m[1]))];
const widths = (/export const WIDTHS = \[([\d, ]+)\] as const;/.exec(words)?.[1] ?? '').split(',').map((w) => Number(w.trim())).filter((w) => w > 0);
if (!names.length || !widths.length) {
  console.error('No picture or no width was read from src/content/resume.ts.');
  process.exit(1);
}

// Pale gold, and how light a colour is, read as scripts/check-resume.mjs reads it.
const gold = /\bpale: '#([0-9a-f]{6})'/.exec(readFileSync(path.join(root, 'src/config/palette.ts'), 'utf8'))?.[1];
if (!gold) {
  console.error('No pale was read from src/config/palette.ts.');
  process.exit(1);
}
const PALE = [0, 2, 4].map((i) => parseInt(gold.slice(i, i + 2), 16));
const light = (r, g, b) => 0.2126 * r + 0.7152 * g + 0.0722 * b;
const TOP = light(...PALE);
// The room left over a smaller picture's lightest colour before it is packed: that colour is pale gold at this
// share of its light. Packing put a flame's edge back as much as 21 lighter in the pictures of Dec 11, of 255.
const HEAD = 0.9;
const UNDER = PALE.map((v) => Math.round(v * HEAD));
// Every pixel of a picture that is lighter than a colour is made that colour: pale gold, or the colour a little
// under it. It answers how many were.
const warm = (pixels, most = PALE) => {
  const top = light(...most);
  let count = 0;
  for (let i = 0; i < pixels.length; i += 3) {
    if (light(pixels[i], pixels[i + 1], pixels[i + 2]) <= top) continue;
    [pixels[i], pixels[i + 1], pixels[i + 2]] = most;
    count += 1;
  }
  return count;
};

// How far a cut is from the picture it was packed from, over every colour value of every pixel, and by how much
// its lightest pixel is over pale gold.
const apart = async (small, cut) => {
  const back = await sharp(cut).removeAlpha().raw().toBuffer();
  if (small.length !== back.length) throw new Error('a cut is not the size it was asked for');
  let sum = 0, most = 0, lightest = 0;
  for (let i = 0; i < small.length; i += 1) {
    const d = Math.abs(small[i] - back[i]);
    sum += d * d;
    if (d > most) most = d;
    if (i % 3 === 0) lightest = Math.max(lightest, light(back[i], back[i + 1], back[i + 2]));
  }
  const over = lightest - TOP;
  return `${(10 * Math.log10((255 * 255) / (sum / small.length))).toFixed(1)} dB from the master, a colour value off by ${most} at most, ${over > 0 ? `its lightest pixel ${over.toFixed(1)} over pale gold` : 'no pixel over pale gold'}`;
};

const masters = readdirSync(from).filter((f) => /\.(png|tiff?|webp|jpe?g)$/i.test(f));
const kept = new Set();
let failed = 0;
mkdirSync(path.join(root, OUT), { recursive: true });
for (const name of names) {
  // A name is not taken for a longer one that begins with it: after it comes the file's ending, or a hyphen and
  // something that is not a word (a size, a date).
  const own = masters.filter((f) => f.startsWith(name) && /^(-[\dx]+)*\.[a-z]+$/i.test(f.slice(name.length)));
  if (own.length !== 1) {
    failed += 1;
    console.error(`${name}: ${own.length ? `${own.length} masters begin with that name (${own.join(', ')})` : `no master in ${from} begins with that name`}`);
    continue;
  }
  const master = path.join(from, own[0]);
  const { width, height } = await sharp(master).metadata();
  if (width !== 2 * height || width < Math.max(...widths)) {
    failed += 1;
    console.error(`${own[0]}: ${width} by ${height}. A master is twice as wide as it is tall and at least ${Math.max(...widths)} wide: nothing is cut off it here, and nothing is made larger.`);
    continue;
  }
  // The master's pixels, three colour values each, with what was lighter than pale gold made pale gold.
  const pixels = await sharp(master).removeAlpha().raw().toBuffer();
  const first = warm(pixels);
  console.log(`${name}, from ${own[0]} (${width} by ${height}, ${n(statSync(master).size)} bytes): ${n(first)} of its pixels were lighter than pale gold`);
  for (const wide of widths) {
    const small = await sharp(pixels, { raw: { width, height, channels: 3 } }).resize(wide, wide / 2, { fit: 'fill', kernel: 'lanczos3', fastShrinkOnLoad: false }).raw().toBuffer();
    const again = warm(small, UNDER);
    const picture = () => sharp(small, { raw: { width: wide, height: wide / 2, channels: 3 } });
    console.log(`  ${wide} by ${wide / 2}: ${n(again)} pixels were lighter than pale gold less a tenth, made smaller, and were made that`);
    for (const [form, cut] of [['avif', await picture().avif(AVIF).toBuffer()], ['webp', await picture().webp(WEBP).toBuffer()]]) {
      const file = `${name}-${wide}.${form}`;
      writeFileSync(path.join(root, OUT, file), cut);
      kept.add(file);
      console.log(`  ${file}: ${n(cut.length)} bytes, ${await apart(small, cut)}`);
    }
  }
}
if (failed) {
  console.error(`\n${failed} failed. Nothing was taken out of ${OUT}.`);
  process.exit(1);
}
for (const file of readdirSync(path.join(root, OUT)).filter((f) => !kept.has(f))) {
  rmSync(path.join(root, OUT, file));
  console.log(`taken out, since no kind names it now: ${OUT}/${file}`);
}
// The set these files are, by the name every picture is asked for by (VERSION in src/content/resume.ts): the first
// ten characters of the SHA-256 of all of them, one after another in the order of their names, as
// scripts/check-resume.mjs works it out.
const set = [...kept].sort().reduce((sum, file) => sum.update(readFileSync(path.join(root, OUT, file))), createHash('sha256')).digest('hex').slice(0, 10);
const said = /export const VERSION = '([0-9a-f]*)';/.exec(words)?.[1] ?? '';
console.log(said === set ? `\nThe set is ${set}, as src/content/resume.ts says: the files are as they were.` : `\nThe set is ${set} now. Write it as VERSION in src/content/resume.ts (it says ${said || 'nothing'}): a browser that kept the old pictures then asks for these.`);
