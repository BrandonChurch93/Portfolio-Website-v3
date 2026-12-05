// The check on the trees' atlas as the page reads it (src/pieces/world/parts/trees/atlas.ts). The atlas's channels
// are numbers, not colors, so the page reads the file itself and hands the graphics card the numbers: no browser's
// picture reader is on the way, and so none can multiply or round them. This holds the page to that. It runs
// atlas.ts itself, with the reader it uses (src/pieces/world/parts/rock/sheet.ts), turned into JavaScript by the
// project's own tsc in a folder of the system's that is removed at the end. The network is made up here: an ask is
// answered from public/world. The file is read a second time by a reader written here, which shares no code with
// the page's, and every number of every level the texture is given is held against it.
//
//   node scripts/world/lib/check-leaves.mjs
//
// Prints PASS or FAIL for each case and exits with 1 on any failure.
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import zlib from 'node:zlib';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import * as THREE from 'three';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const MADE_BY = 'node scripts/world/parts/trees/make.mjs';

let failures = 0;
const check = (name, ok, detail) => {
  if (!ok) failures++;
  console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}${detail ? `  (${detail})` : ''}`);
};

// atlas.ts and the files it reads beside three, as JavaScript.
const out = fs.mkdtempSync(path.join(os.tmpdir(), 'check-leaves-'));
process.on('exit', () => fs.rmSync(out, { recursive: true, force: true }));
execFileSync(process.execPath, [path.join(root, 'node_modules/typescript/bin/tsc'), '--ignoreConfig', '--noCheck', '--target', 'es2022', '--module', 'commonjs', '--rootDir', 'src', '--outDir', out, 'src/pieces/world/parts/trees/atlas.ts'], { cwd: root, stdio: 'inherit' });
// What those files ask of the project's packages is fetched first: here one file is read after another, with no wait.
const packages = new Map();
const under = (dir) => fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? under(path.join(dir, e.name)) : [path.join(dir, e.name)]));
for (const file of under(out)) for (const [, id] of fs.readFileSync(file, 'utf8').matchAll(/\brequire\("([^."][^"]*)"\)/g)) if (!packages.has(id)) packages.set(id, await import(id));
// A new copy of the page's files for each case: what was asked for is kept for as long as a page lives.
const page = () => {
  const made = new Map();
  const load = (file) => {
    if (!made.has(file)) {
      const m = { exports: {} };
      made.set(file, m);
      new Function('require', 'module', 'exports', fs.readFileSync(path.join(out, file), 'utf8'))((id) => (id.startsWith('.') ? load(path.join(path.dirname(file), `${id}.js`)) : packages.get(id)), m, m.exports);
    }
    return made.get(file).exports;
  };
  return { ...load('pieces/world/parts/trees/atlas.js'), ...load('pieces/world/parts/trees/design.js') };
};

// The network, made up: every ask is written down, and `answer` says what comes of it.
let asks = [], answer = () => new Response('', { status: 404 });
globalThis.fetch = async (at) => { asks.push(String(at)); return answer(); };
const said = async (go) => { try { await go(); return ''; } catch (e) { return e instanceof Error ? e.message : String(e); } };

// The second reader: the file's chunks, node's own inflate, and each row's filter undone a number at a time as the
// PNG format writes it down.
function numbers(bytes) {
  let at = 8, wide = 0, tall = 0;
  const packed = [];
  while (at + 12 <= bytes.length) {
    const long = bytes.readUInt32BE(at), kind = bytes.toString('latin1', at + 4, at + 8);
    if (kind === 'IHDR') { wide = bytes.readUInt32BE(at + 8); tall = bytes.readUInt32BE(at + 12); }
    if (kind === 'IDAT') packed.push(bytes.subarray(at + 8, at + 8 + long));
    at += 12 + long;
  }
  const raw = zlib.inflateSync(Buffer.concat(packed)), line = wide * 4 + 1, data = new Uint8Array(wide * tall * 4);
  const was = (x, y, c) => (x < 0 || y < 0 ? 0 : data[(y * wide + x) * 4 + c]);
  const nearest = (a, b, c) => { const p = a + b - c, pa = Math.abs(p - a), pb = Math.abs(p - b), pc = Math.abs(p - c); return pa <= pb && pa <= pc ? a : pb <= pc ? b : c; };
  for (let y = 0; y < tall; y++) {
    const kind = raw[y * line];
    for (let x = 0; x < wide; x++) for (let c = 0; c < 4; c++) {
      const left = was(x - 1, y, c), up = was(x, y - 1, c);
      const guess = [0, left, up, (left + up) >> 1, nearest(left, up, was(x - 1, y - 1, c))][kind];
      data[(y * wide + x) * 4 + c] = raw[y * line + 1 + x * 4 + c] + guess;
    }
  }
  return { wide, tall, data, kinds: new Set(Array.from({ length: tall }, (_, y) => raw[y * line])) };
}

// A picture of one flat number, as a PNG with plain rows. Its chunks carry no checksums: the page's reader asks
// for none.
function flat(wide, tall, value) {
  const chunk = (kind, body) => Buffer.concat([Buffer.from([body.length >>> 24, (body.length >>> 16) & 255, (body.length >>> 8) & 255, body.length & 255]), Buffer.from(kind, 'latin1'), body, Buffer.alloc(4)]);
  const head = Buffer.alloc(13);
  head.writeUInt32BE(wide, 0);
  head.writeUInt32BE(tall, 4);
  head.set([8, 6, 0, 0, 0], 8);
  const raw = Buffer.alloc((wide * 4 + 1) * tall, value);
  for (let y = 0; y < tall; y++) raw[y * (wide * 4 + 1)] = 0;
  return Buffer.concat([Buffer.from([137, 80, 78, 71, 13, 10, 26, 10]), chunk('IHDR', head), chunk('IDAT', zlib.deflateSync(raw)), chunk('IEND', Buffer.alloc(0))]);
}

// 1. The file in the tree, read as the page reads it.
{
  const { leaves, ATLAS, FILES, level } = page();
  const bytes = fs.readFileSync(path.join(root, 'public/world', FILES.leaves)), file = numbers(bytes);
  asks = [];
  answer = () => new Response(bytes);
  const t = await leaves();
  check('the file is asked for once', asks.length === 1 && asks[0].startsWith(`/world/${FILES.leaves}?v=`), asks.join(' '));
  const sizes = t.mipmaps.map((m) => `${m.width} by ${m.height}`), wanted = Array.from({ length: ATLAS.levels }, (_, k) => `${level(k).w} by ${level(k).h}`);
  check(`the texture is given ${ATLAS.levels} levels, each the size the design gives it`, sizes.join(', ') === wanted.join(', ') && t.image.width === level(0).w && t.image.height === level(0).h && t.image.data === t.mipmaps[0].data, sizes.join(', '));
  let held = 0, differ = 0;
  t.mipmaps.forEach((m, k) => {
    const at = level(k);
    for (let y = 0; y < at.h; y++) for (let i = 0; i < at.w * 4; i++) { held++; if (m.data[y * at.w * 4 + i] !== file.data[((at.y + y) * file.wide + at.x) * 4 + i]) differ++; }
  });
  check('every number of every level is the file\'s own, by a second reader', held > 0 && differ === 0, `${differ.toLocaleString('en-US')} of ${held.toLocaleString('en-US')} differ; the file's rows are stored ${[...file.kinds].sort().map((k) => ['plain', 'from the left', 'from above', 'from both', 'from the nearest'][k]).join(' and ')}`);
  check('the numbers are bytes, four a pixel, with nothing multiplied in, turned or converted on the way', t.isDataTexture === true && t.format === THREE.RGBAFormat && t.type === THREE.UnsignedByteType && t.premultiplyAlpha === false && t.flipY === false && t.colorSpace === THREE.NoColorSpace && t.unpackAlignment === 1);
  check('the levels are the file\'s own and none is made by the graphics card', t.generateMipmaps === false && t.minFilter === THREE.LinearMipmapLinearFilter && t.magFilter === THREE.LinearFilter && t.anisotropy === 4);
  check('the texture is marked to be handed to the graphics card', t.version > 0);
  t.onUpdate(t);
  check('once the graphics card has the numbers the page lets its own copy go', t.image.data === null && t.mipmaps.every((m) => m.data === null));
}

// 2. No file.
{
  const { leaves, FILES } = page();
  asks = [];
  answer = () => new Response('', { status: 404 });
  const fault = await said(leaves);
  check('a file that is not there is said, with the script that makes it', fault === `The world's file ${FILES.leaves} is missing (404). Make it with: ${MADE_BY}`, fault);
}

// 3. A file too small for the levels the design counts on.
{
  const { leaves, FILES, level } = page();
  asks = [];
  answer = () => new Response(flat(level(0).w, level(0).h, 7));
  const fault = await said(leaves);
  check('a file too small to hold every level is said, and no level is cut from it', fault === `${FILES.leaves} is too small to hold its level 1. Make it with: ${MADE_BY}`, fault);
}

console.log(failures ? `${failures} FAILED` : 'ALL PASS');
process.exit(failures ? 1 : 0);
