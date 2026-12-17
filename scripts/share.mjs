// The picture a shared link to a project's page shows: its card's own view (the part of its picture the card keeps
// in its window, by the picture's focus and zoom in src/content/work.ts), cut to 1200 by 630 so that it fills the
// frame link previews draw, and written as a JPEG, which every service that makes a preview can read. A card's
// picture is 1600 wide and of its own shape, and a service handed that cuts it to its frame as it likes. A picture's
// `share` says where its link's view is not its card's. Which projects have one is sharePicture in
// src/content/work.ts: a stand in, and a project whose picture is still a stand in, show the hero's.
//
//   npm run share [-- kestrel meridian] [--check]
//
// Take them again whenever a card's picture, its focus or its zoom has changed. --check writes nothing and fails if
// a project's picture is missing, is not 1200 by 630, or would be enlarged past its own pixels.
//
// Each is made smaller, never larger, so it is as sharp as its own picture: the script fails on a view under 1200
// pixels of the picture across. Color is kept at every pixel (4:4:4), since half of these are screens of small
// colored type, which a JPEG's usual halved color smears. sharp comes with Next, as scripts/world/drawn.mjs has it.
import process from 'node:process';
import { execFileSync } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import path from 'node:path';
import sharp from 'sharp';

// The same TypeScript and import resolution as the build, also on versions of Node without native TS.
const plain = mkdtempSync(path.join(tmpdir(), 'share-pictures-'));
let SHARE_SIZE, catalog, sharePicture;
try {
  const tsc = path.resolve('node_modules/typescript/lib/tsc.js');
  execFileSync(process.execPath, [tsc, '--ignoreConfig', '--module', 'commonjs', '--target', 'es2022', '--skipLibCheck', '--outDir', plain, 'src/content/work.ts'], { stdio: 'inherit' });
  writeFileSync(path.join(plain, 'package.json'), '{ "type": "commonjs" }\n');
  ({ SHARE_SIZE, catalog, sharePicture } = createRequire(path.join(plain, 'share.cjs'))('./work.js'));
} finally {
  rmSync(plain, { recursive: true, force: true });
}

const SIZE = { ...SHARE_SIZE, quality: 90 };
const check = process.argv.includes('--check');
const named = process.argv.slice(2).filter((a) => !a.startsWith('--'));
const seen = new Set();
const items = catalog.flatMap((c) => c.items).filter((i) => sharePicture(i) && !seen.has(i.slug) && seen.add(i.slug) && (!named.length || named.includes(i.slug)));
if (!items.length) throw new Error('share: no project of that name has a picture of its own');

// The part of a picture a link's view keeps, in the picture's pixels. The card's own cut (src/metal/shaders.ts):
// cover the frame, zoomed, centered on the focus but never past the picture's edge.
async function view(item) {
  const own = item.picture.share ?? {};
  // Where the decoded first frame is kept, cut it once rather than enlarging or repacking the card's web copy.
  const card = path.join('public', own.src ?? item.picture.src);
  const frame = card.replace(/-card\.(?:avif|webp)$/, '-frame.webp');
  const src = !own.src && frame !== card && existsSync(frame) ? frame : card;
  const { width: iw, height: ih } = await sharp(src).metadata();
  const focus = own.focus ?? item.picture.focus ?? [0.5, 0.3], zoom = Math.max(own.zoom ?? item.picture.zoom ?? 1, 1);
  const wa = SIZE.w / SIZE.h, pa = iw / ih;
  const span = (wa > pa ? [1, pa / wa] : [wa / pa, 1]).map((v) => v / zoom);
  const c = [0, 1].map((k) => Math.min(Math.max(focus[k], span[k] / 2), 1 - span[k] / 2));
  const width = Math.min(Math.round(span[0] * iw), iw), height = Math.min(Math.round(span[1] * ih), ih);
  const left = Math.min(Math.max(Math.round(c[0] * iw - width / 2), 0), iw - width), top = Math.min(Math.max(Math.round(c[1] * ih - height / 2), 0), ih - height);
  return { src, cut: { left, top, width, height }, of: [iw, ih] };
}

const wrong = [];
for (const item of items) {
  const out = path.join('public', sharePicture(item)), v = await view(item);
  if (v.cut.width < SIZE.w) { wrong.push(`${out} would be enlarged: its view is ${v.cut.width} of the picture's pixels across, under ${SIZE.w}`); continue; }
  if (check) {
    const size = existsSync(out) ? await sharp(out).metadata() : null;
    if (!size) wrong.push(`${out} is missing`);
    else if (size.width !== SIZE.w || size.height !== SIZE.h) wrong.push(`${out} is ${size.width} by ${size.height}`);
    continue;
  }
  mkdirSync(path.dirname(out), { recursive: true });
  const made = await sharp(v.src).extract(v.cut).resize(SIZE.w, SIZE.h, { fit: 'fill', kernel: 'lanczos3', fastShrinkOnLoad: false }).jpeg({ quality: SIZE.quality, chromaSubsampling: '4:4:4', mozjpeg: true }).toFile(out);
  console.log(`share: ${out} · ${made.width} by ${made.height} · ${(made.size / 1024).toFixed(0)} KB · from ${v.cut.width} by ${v.cut.height} of ${v.of[0]} by ${v.of[1]}`);
}
if (wrong.length) { console.log(`share: ${check ? 'make them with npm run share\n' : ''}${wrong.join('\n')}`); process.exit(1); }
if (check) console.log(`share: ${items.length} pictures, each ${SIZE.w} by ${SIZE.h}, none enlarged`);
