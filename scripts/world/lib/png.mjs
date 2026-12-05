// Writes a picture made in code as a PNG, for the maps a part stores with its mesh (public/world/).
//
//   png('public/world/rock-fine.png', width, height, data, channels)
//   png('public/world/trees-leaves.png', width, height, data, 4, { rows: 'above' })
//
// data is a Uint8Array or Uint8ClampedArray of width * height * channels numbers, row by row from the top.
// channels is 1 (grey), 3 (red, green, blue) or 4 (with alpha). A map of numbers that are not colors (a normal, a
// height) is read in the page as it is, with no color space: set texture.colorSpace = THREE.NoColorSpace.
//
// rows says how a row is stored. 'plain' (as it always was): each number as it is. 'above': each number as its
// difference from the one over it in the row above (the PNG format's own filter 2), which packs much smaller where
// one row is like the next, as in a painted picture. Every reader of PNG puts the numbers back as they were, so the
// picture read is the same, number for number. It is for a picture a browser decodes. A cut picture the page reads
// by hand (src/pieces/world/parts/rock/sheet.ts) stays plain: there a stored difference costs the page time.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { constants, crc32, deflateSync } from 'node:zlib';

const KIND = { 1: 0, 3: 2, 4: 6 };

export function png(file, width, height, data, channels = 4, { rows = 'plain' } = {}) {
  if (!(channels in KIND)) throw new Error(`png: ${channels} channels cannot be written`);
  if (data.length !== width * height * channels) throw new Error(`png: ${data.length} numbers for ${width} by ${height} by ${channels}`);
  if (rows !== 'plain' && rows !== 'above') throw new Error(`png: rows is 'plain' or 'above', not ${rows}`);
  const wide = width * channels, row = wide + 1, raw = Buffer.alloc(row * height), src = Buffer.from(data.buffer, data.byteOffset, data.length);
  for (let y = 0; y < height; y++) {
    const to = y * row + 1, from = y * wide;
    // The first row has none above it, and the format counts that as a row of zeros: it is stored as it is.
    if (rows === 'plain' || y === 0) { src.copy(raw, to, from, from + wide); continue; }
    raw[to - 1] = 2;
    for (let i = 0; i < wide; i++) raw[to + i] = (src[from + i] - src[from + i - wide]) & 255;
  }
  const chunk = (type, body) => {
    const out = Buffer.alloc(body.length + 12);
    out.writeUInt32BE(body.length, 0);
    out.write(type, 4, 'latin1');
    body.copy(out, 8);
    out.writeUInt32BE(crc32(out.subarray(4, body.length + 8)), body.length + 8);
    return out;
  };
  const head = Buffer.alloc(13);
  head.writeUInt32BE(width, 0);
  head.writeUInt32BE(height, 4);
  head[8] = 8;
  head[9] = KIND[channels];
  mkdirSync(dirname(file), { recursive: true });
  // Differences are packed the way zlib keeps for them (its manual: Z_FILTERED, for what a filter or predictor made).
  const how = rows === 'above' ? { level: 9, memLevel: 9, strategy: constants.Z_FILTERED } : { level: 9 };
  const all = Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', deflateSync(raw, how)), chunk('IEND', Buffer.alloc(0))]);
  writeFileSync(file, all);
  console.log(`png: ${file} · ${width} x ${height} · ${(all.length / 1024).toFixed(0)} KB`);
}
