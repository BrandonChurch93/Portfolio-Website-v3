// The picture on a project's card (public/media/work/<slug>-card.webp: a frame of its film, 1600 by 800) is stored
// with loss, as every other picture of the work is. Stored without loss a frame of film is three to six times the
// bytes, and the page of all the work downloads every card on it.
//
//   node scripts/cards.mjs [--check]
//
// Packs each card picture that is stored without loss, in place, at QUALITY: the four cards that came with loss
// measure 87 to 96 on the same scale. A picture already stored with loss is left as it is, since packed again it
// would lose again. So this can be run whenever a card is added, and it writes only what is new. The picture as it
// came stays in the repository's history.
// --check writes nothing, and fails on a card picture that is stored without loss.
//
// A link's picture (npm run share) is cut from its card's. One cut before its card was packed here was cut from
// the finer picture, and is better left alone than cut again.
import process from 'node:process';
import { readFileSync, readdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';

const DIR = 'public/media/work', QUALITY = 93;
const check = process.argv.includes('--check');
const n = (v) => v.toLocaleString('en-US');

// Whether a WebP file is stored without loss: its picture is then in a chunk named VP8L (with loss, in VP8).
function whole(bytes) {
  if (bytes.toString('latin1', 0, 4) !== 'RIFF' || bytes.toString('latin1', 8, 12) !== 'WEBP') throw new Error('not a WebP file');
  for (let at = 12; at + 8 <= bytes.length; at += 8 + bytes.readUInt32LE(at + 4) + (bytes.readUInt32LE(at + 4) & 1)) {
    if (bytes.toString('latin1', at, at + 4) === 'VP8L') return true;
  }
  return false;
}

const numbers = (bytes) => sharp(bytes).ensureAlpha().raw().toBuffer();

let failed = 0;
for (const name of readdirSync(DIR).filter((f) => f.endsWith('-card.webp')).sort()) {
  const at = path.join(DIR, name), from = readFileSync(at);
  if (!whole(from)) { console.log(`${name}: stored with loss, ${n(from.length)} bytes${check ? '' : ', left as it is'}`); continue; }
  if (check) { failed++; console.log(`FAIL  ${name}: stored without loss, ${n(from.length)} bytes. Pack it with: node scripts/cards.mjs`); continue; }
  // Colour is kept at every pixel before it is halved (smartSubsample), so a thin bright edge stays its own colour.
  const to = await sharp(from).webp({ quality: QUALITY, effort: 6, smartSubsample: true }).toBuffer();
  // How far the packed picture is from the one that came, over every colour value of every pixel.
  const [a, b] = await Promise.all([numbers(from), numbers(to)]);
  if (a.length !== b.length) throw new Error(`${name}: the packed picture is not the size of the one that came`);
  let most = 0, sum = 0;
  for (let i = 0; i < a.length; i++) {
    const d = Math.abs(a[i] - b[i]);
    // Every fourth value is how clear the pixel is, and that must come back as it was.
    if ((i & 3) === 3) { if (d) throw new Error(`${name}: a pixel is not as clear as it was`); continue; }
    if (d > most) most = d;
    sum += d;
  }
  writeFileSync(at, to);
  console.log(`${name}: ${n(from.length)} bytes without loss, ${n(to.length)} with. A colour value is off by ${(sum / (a.length * 0.75)).toFixed(2)} of 255 on average, by ${most} at most.`);
}
if (failed) console.log(`${failed} FAILED`);
process.exit(failed ? 1 : 0);
