// The world's picture maps in a smaller file with every number in them kept: each PNG a maker writes into
// public/world is written again beside it as a WebP without loss, and the page asks for that one.
//
//   node scripts/world/maps.mjs           writes each .webp from its .png
//   node scripts/world/maps.mjs --check   writes nothing, and fails if a .webp there is not of its .png as it is
//
// Without loss, and exact: the colour under a wholly clear pixel is kept too. None of the maps packed here has a
// clear pixel. The trees' atlas has, with numbers under them, and it is held back as a PNG (HELD, below).
// Before a file is written its bytes are read back and held against the PNG: every channel of every pixel. --check
// does the same to the file that is there, so it goes by what the page will read and not by the bytes, which another
// version of the packer may write differently.
// The PNG stays where it is: it is what the maker writes and what this reads. A maker calls webp() after png().
// The cut pictures (d-cut.png, the houses' cuts) are not here: the page reads their PNG bytes by hand
// (src/pieces/world/parts/rock/sheet.ts). Nor are ?rock=p's own pictures, which only that switch asks for.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import process from 'node:process';
import { pathToFileURL } from 'node:url';
import sharp from 'sharp';

const DIR = 'public/world';
// Each as its maker names it.
export const MAPS = ['land-a.png', 'land-b.png', 'land-lots.png', 'land-light.png', 'spire-windows.png', 'towers-city-windows.png', 'tower-step-windows.png', 'rock-s-light.png'];
// Held back: a map the page still asks for as the PNG its maker writes, and until what.
// The trees' atlas is the one map with clear pixels, and it keeps numbers under them (how light a leaf is, how far
// its hue leans, how much it faces the light), which the page reads with nothing multiplied in and the filter mixes
// into the leaf beside them. Packed exact it reads the same as the PNG in Chromium, in Firefox and in WebKit as it is
// built for Linux (which hands the page 0 under a wholly clear pixel, from both files alike). Safari on a Mac reads
// a picture through the system's own reader, and WebKit asks that reader for a PNG with nothing multiplied in by an
// option that names PNG alone (kCGImageSourceCreateUnpremultipliedPNG, in its ImageDecoderCG.cpp), so the two files
// may not read alike there, and nobody has looked. What lets it in: a Safari on a Mac that has read the atlas from
// both files and got the same numbers. Then its name goes into MAPS, its maker (scripts/world/parts/trees/make.mjs)
// calls webp() after png(), and FILES.leaves in src/pieces/world/parts/trees/design.ts names the .webp.
export const HELD = [{ png: 'trees-leaves.png', until: 'Safari on a Mac has read it from a PNG and from a WebP and got the same numbers' }];
const HOW = { lossless: true, exact: true, effort: 6, quality: 100 };
const count = (n) => n.toLocaleString('en-US');
// The name the page asks for.
export const named = (png) => png.replace(/\.png$/, '.webp');

// A picture file's bytes as the four numbers of each pixel a browser hands the page: a grey picture's one number
// three times over, and 255 for alpha where the file has none.
async function numbers(bytes) {
  const { data, info } = await sharp(bytes, { limitInputPixels: false }).toColourspace('srgb').ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  return { data, width: info.width, height: info.height, channels: info.channels };
}

// How many numbers of b are not a's. Infinity where the two are not of one shape.
function differ(a, b) {
  if (a.width !== b.width || a.height !== b.height || a.channels !== b.channels || a.data.length !== b.data.length) return Infinity;
  let n = 0;
  for (let i = 0; i < a.data.length; i++) if (a.data[i] !== b.data[i]) n++;
  return n;
}

// One map: its PNG read, packed, the packing read back and held against the PNG. Written unless only checking.
// The name is the PNG's in public/world, or a path to it.
export async function webp(name, { check = false } = {}) {
  const png = name.includes('/') ? name : `${DIR}/${name}`, out = named(png);
  if (!existsSync(png)) throw new Error(`maps: ${png} is not there. Its maker writes it.`);
  const from = readFileSync(png), a = await numbers(from);
  if (check) {
    if (!existsSync(out)) throw new Error(`maps: ${out} is not there. Run: node scripts/world/maps.mjs`);
    const n = differ(a, await numbers(readFileSync(out)));
    if (n) throw new Error(`maps: ${out} is not of ${png} as it is (${n === Infinity ? 'another shape' : `${count(n)} numbers differ`}). Run: node scripts/world/maps.mjs`);
    console.log(`maps: ${out} is of ${png}, every number (${a.width} x ${a.height} x ${a.channels})`);
    return { png: from.length, webp: readFileSync(out).length };
  }
  const packed = await sharp(from, { limitInputPixels: false }).webp(HOW).toBuffer();
  const n = differ(a, await numbers(packed));
  if (n) throw new Error(`maps: ${out} would not read back as ${png} (${n === Infinity ? 'another shape' : `${count(n)} numbers differ`}). Nothing written.`);
  writeFileSync(out, packed);
  console.log(`maps: ${out} · ${a.width} x ${a.height} x ${a.channels} · ${count(from.length)} bytes as PNG, ${count(packed.length)} as WebP, every number read back the same`);
  return { png: from.length, webp: packed.length };
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  const check = process.argv.includes('--check');
  let was = 0, is = 0;
  for (const name of MAPS) { const r = await webp(name, { check }); was += r.png; is += r.webp; }
  console.log(`maps: ${MAPS.length} maps, ${count(was)} bytes as PNG, ${count(is)} as WebP${check ? ', all as they should be' : ''}`);
  for (const { png, until } of HELD) console.log(`maps: ${DIR}/${png} is held back as a PNG (${count(readFileSync(`${DIR}/${png}`).length)} bytes) until ${until}`);
}
