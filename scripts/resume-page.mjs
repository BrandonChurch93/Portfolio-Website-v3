// The first page of each of his résumés as a small picture: what the window of each plate shows in the choice a
// résumé link opens (src/components/ResumeChoice.tsx). It is a sign of a document and not for reading.
//
//   node scripts/resume-page.mjs [--page <a picture of the first page>] [--quality 46]
//
// For each file a kind hands (src/content/resume.ts, an address under public/downloads) it draws the file's first
// page with pdftoppm, which comes with poppler, keeps the upper part of the page, and lays its greys on the site's
// own metals (src/config/palette.ts): the paper comes out copper and the ink the ground's dark, so nothing in the
// picture is white or near it. The picture is as light as the plate ever shows it, under the pointer. At rest the
// plate holds it down (ResumeChoice.module.css).
//
// It is drawn soft, so that it reads as a page and not as words: only the largest letters of the page, which on a
// résumé are the name at its head, stay clear, and every smaller line (a phone, an address, a sentence) is a soft
// stroke that cannot be read at any size a plate shows it. The script says how many letters it left clear, so look
// at the picture after a run: if a new file's largest letters are not his name, change LARGE below.
//
// It writes public/media/resume/<the file's name>.webp, and into src/content/resume.ts how many bytes each
// file has, which the plate prints beside "PDF". scripts/check-resume.mjs holds both true: the pictures are
// there and small, none of them has a pixel lighter than the light copper, and the bytes are the files' own. Run
// it again whenever a résumé's file is changed or another is added. The same file makes the same picture.
//
// On a machine without poppler, draw the first page with anything else and hand the picture in with --page (one
// file's worth: it is used for every kind).
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import process from 'node:process';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const arg = (k, d) => { const i = process.argv.indexOf(`--${k}`); return i > 0 ? process.argv[i + 1] : d; };
const QUALITY = +arg('quality', 46);
const GIVEN = arg('page', '');
// The picture's size. The window is twice as wide as it is tall on a wide screen and a lower band on a phone, and
// both keep the page's top, so the picture holds a little more of the page than the taller of them shows.
const W = 640, H = 400;
// How soft. SOFT is the blur of everything but the largest letters, in the picture's own pixels. INK is the grey
// under which a pixel is ink. A letter is one of the largest when it stands at least LARGE of the tallest letter's
// height (so the small letters of a name count with its capitals), and nothing wider or taller than a sixth of the
// picture is a letter at all (a rule, a portrait, a block of colour). ROOM is how far round a clear letter the page
// stays clear, and EDGE how softly that gives way.
const SOFT = 2, INK = 150, LARGE = 0.66, ROOM = 3, EDGE = 1.2;
// The metals a grey is laid on, dark to light, and where along the grey each stands. The paper's own off white
// lands on copper, the last of them.
const STOPS = [['bg-2', 0], ['bronze-deep', 0.34], ['bronze', 0.7], ['copper', 1]];

const paletteFile = readFileSync(path.join(root, 'src/config/palette.ts'), 'utf8');
const tone = (k) => { const h = new RegExp(`'?${k}'?: '#([0-9a-f]{6})'`).exec(paletteFile)[1]; return [0, 2, 4].map((i) => parseInt(h.slice(i, i + 2), 16)); };
const ramp = STOPS.map(([name, at]) => ({ at, rgb: tone(name) }));
const laid = (grey) => {
  const t = grey / 255;
  const i = Math.max(1, ramp.findIndex((s) => s.at >= t));
  const a = ramp[i - 1], b = ramp[i], k = (t - a.at) / (b.at - a.at);
  return a.rgb.map((v, c) => Math.round(v + (b.rgb[c] - v) * k));
};

// Where the page stays clear, 0 to 255 for each pixel: round its largest letters and nowhere else. A letter is a
// patch of ink that hangs together.
const clearing = async (grey) => {
  const of = new Int32Array(W * H).fill(-1);
  const marks = [];
  for (let from = 0; from < W * H; from++) {
    if (of[from] >= 0 || grey[from] > INK) continue;
    const todo = [from];
    let top = H, foot = 0, left = W, right = 0;
    of[from] = marks.length;
    while (todo.length) {
      const i = todo.pop(), x = i % W, y = (i - x) / W;
      top = Math.min(top, y); foot = Math.max(foot, y); left = Math.min(left, x); right = Math.max(right, x);
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const xx = x + dx, yy = y + dy, j = yy * W + xx;
        if (xx < 0 || yy < 0 || xx >= W || yy >= H || of[j] >= 0 || grey[j] > INK) continue;
        of[j] = marks.length;
        todo.push(j);
      }
    }
    marks.push({ tall: foot - top + 1, letter: foot - top + 1 <= H / 6 && right - left + 1 <= W / 6 });
  }
  const tallest = Math.max(0, ...marks.filter((m) => m.letter).map((m) => m.tall));
  const large = marks.map((m) => m.letter && m.tall >= tallest * LARGE);
  const round = Buffer.alloc(W * H);
  for (let i = 0; i < W * H; i++) {
    if (of[i] < 0 || !large[of[i]]) continue;
    const x = i % W, y = (i - x) / W;
    for (let yy = Math.max(0, y - ROOM); yy <= Math.min(H - 1, y + ROOM); yy++) round.fill(255, yy * W + Math.max(0, x - ROOM), yy * W + Math.min(W - 1, x + ROOM) + 1);
  }
  return { clear: await sharp(round, { raw: { width: W, height: H, channels: 1 } }).blur(EDGE).toColourspace('b-w').raw().toBuffer(), letters: large.filter(Boolean).length };
};

// How light a colour is to the eye.
const bright = ([r, g, b]) => 0.2126 * r + 0.7152 * g + 0.0722 * b;

const WORDS = 'src/content/resume.ts';
const address = /export const RESUME = '([^']+)';/.exec(readFileSync(path.join(root, 'src/content/resume-link.ts'), 'utf8'))[1];
let words = readFileSync(path.join(root, WORDS), 'utf8');
const files = [...new Set([...words.matchAll(/\bfile: (RESUME|'[^']+')/g)].map((m) => (m[1] === 'RESUME' ? address : m[1].slice(1, -1))))];
if (!files.length) throw new Error(`no kind's file found in ${WORDS}`);

const work = mkdtempSync(path.join(tmpdir(), 'resume-page-'));
try {
  for (const file of files) {
    const pdf = path.join(root, 'public', file);
    if (!existsSync(pdf)) throw new Error(`public${file} is not there`);
    let page = GIVEN;
    if (!page) {
      try {
        execFileSync('pdftoppm', ['-r', '144', '-f', '1', '-l', '1', '-singlefile', '-png', pdf, path.join(work, 'page')], { stdio: ['ignore', 'ignore', 'ignore'] });
      } catch {
        throw new Error('pdftoppm could not draw the page. Install poppler, or hand in a picture of the first page with --page');
      }
      page = path.join(work, 'page.png');
    }
    const drawn = () => sharp(page).flatten({ background: '#ffffff' }).resize(W, null, { kernel: 'lanczos3', fastShrinkOnLoad: false }).extract({ left: 0, top: 0, width: W, height: H }).greyscale().toColourspace('b-w');
    const sharpest = await drawn().raw().toBuffer(), soft = await drawn().blur(SOFT).raw().toBuffer();
    const { clear, letters } = await clearing(sharpest);
    if (sharpest.length !== W * H || soft.length !== W * H || clear.length !== W * H) throw new Error('the page was not read as one grey for each pixel');
    const rgb = Buffer.alloc(W * H * 3);
    for (let i = 0; i < W * H; i++) rgb.set(laid(Math.round(soft[i] + (sharpest[i] - soft[i]) * (clear[i] / 255))), i * 3);
    const out = path.join(root, 'public/media/resume', `${path.basename(file, '.pdf')}.webp`);
    const packed = await sharp(rgb, { raw: { width: W, height: H, channels: 3 } }).webp({ quality: QUALITY, effort: 6, smartSubsample: true }).toBuffer();
    // The picture as a browser will read it: packing it small lifts a few pixels beside the clear letters, and
    // none may come out lighter than the light copper (scripts/check-resume.mjs holds the same). One that does
    // is not written.
    const read = await sharp(packed).removeAlpha().raw().toBuffer();
    let most = 0;
    for (let i = 0; i < read.length; i += 3) most = Math.max(most, bright([read[i], read[i + 1], read[i + 2]]));
    if (most > bright(tone('copper-light'))) throw new Error(`the picture of public${file} would have a pixel lighter than the light copper: run again with a higher --quality`);
    mkdirSync(path.dirname(out), { recursive: true });
    writeFileSync(out, packed);
    console.log(`${path.relative(root, out)}  ${W} by ${H}, ${statSync(out).size} bytes, ${letters} letters left clear, from public${file} (${statSync(pdf).size} bytes)`);
  }
} finally {
  rmSync(work, { recursive: true, force: true });
}

// How many bytes each kind's file has, written where the plate reads it.
const kept = words;
words = words.replace(/(\bfile: (RESUME|'[^']+'),\s*bytes: )\d+/g, (all, head, f) => `${head}${statSync(path.join(root, 'public', f === 'RESUME' ? address : f.slice(1, -1))).size}`);
if (words !== kept) {
  writeFileSync(path.join(root, WORDS), words);
  console.log(`${WORDS}: the bytes of a file were out of date and are written again`);
}
