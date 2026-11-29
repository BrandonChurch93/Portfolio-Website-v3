// What casts the moon's shadow in picture 10's look (?look=d), where the planet is a picture and casts none: the
// shape alone of sculpt S's break and of the skin, in one file, public/world/shade.bin. The page reads it there in
// place of rock-s.bin, skin.bin and skin-map.bin (shade in src/pieces/world/parts/rock/drawn.ts).
//
//   node scripts/world/shade.mjs           writes it from public/world/rock-s.bin and public/world/skin.bin
//   node scripts/world/shade.mjs --check   writes nothing, and fails if the file there is not of those two as they are
//
// Nothing is made again: each mesh's places and triangles are read from its own file. Vertices that stand at one
// place are made one, since the place is all that is kept, and are numbered in the order the triangles first reach
// them. Every triangle keeps its three places and its turn, in the order its file holds them, so the shadow is
// drawn from the same triangles. Before the file is written it is read back and held against the two it is of:
// every corner of every triangle. Run it again after either of the two is made again; their makers do.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import process from 'node:process';
import { pathToFileURL } from 'node:url';
import { packed, unpack } from './lib/pack.mjs';

const OUT = 'public/world/shade.bin';
// In the order the page adds them to the world.
const OF = [{ file: 'public/world/skin.bin', mesh: 'skin' }, { file: 'public/world/rock-s.bin', mesh: 'break' }];
const count = (n) => n.toLocaleString('en-US');

// A world file's bytes as its header and a way to its blocks.
function opened(bytes) {
  const all = unpack(bytes), long = all.readUInt32LE(8), header = JSON.parse(all.subarray(12, 12 + long).toString()), base = 12 + long;
  const view = (Kind, offset, n) => new Kind(all.buffer.slice(all.byteOffset + base + offset, all.byteOffset + base + offset + n * Kind.BYTES_PER_ELEMENT));
  return { header, view };
}

// One mesh of a world file as its places (three whole numbers each, shares of its own cube) and its triangles.
function shape(bytes, name, from) {
  const { header, view } = opened(bytes), m = header.meshes.find((x) => x.name === name);
  if (!m) throw new Error(`shade: ${from} holds no ${name}`);
  if (m.position.as !== 'u16') throw new Error(`shade: ${from} keeps the places of ${name} as ${m.position.as}, and this reads u16`);
  const places = view(Uint16Array, m.position.offset, m.vertices * 3);
  const corners = m.index ? view(m.index.as === 'u16' ? Uint16Array : Uint32Array, m.index.offset, m.index.count) : Uint32Array.from({ length: m.vertices }, (_, i) => i);
  return { m, places, corners };
}

// The same triangles over one vertex for each place.
function welded({ places, corners }) {
  const seen = new Map(), where = [], tri = new Uint32Array(corners.length);
  for (let i = 0; i < corners.length; i++) {
    const v = corners[i] * 3, key = places[v] * 4294967296 + places[v + 1] * 65536 + places[v + 2];
    let at = seen.get(key);
    if (at === undefined) { at = where.length / 3; seen.set(key, at); where.push(places[v], places[v + 1], places[v + 2]); }
    tri[i] = at;
  }
  return { places: Uint16Array.from(where), corners: tri };
}

// Whether two shapes are the same triangles: every corner at the same place, in the same order.
function same(a, b) {
  if (a.corners.length !== b.corners.length) return false;
  for (let i = 0; i < a.corners.length; i++) {
    const p = a.corners[i] * 3, q = b.corners[i] * 3;
    if (a.places[p] !== b.places[q] || a.places[p + 1] !== b.places[q + 1] || a.places[p + 2] !== b.places[q + 2]) return false;
  }
  return true;
}

export function shade({ check = false } = {}) {
  const missing = OF.find((o) => !existsSync(o.file));
  if (missing) throw new Error(`shade: ${missing.file} is not there, and ${OUT} is made of it`);
  const sources = OF.map((o) => shape(readFileSync(o.file), o.mesh, o.file));
  if (check) {
    if (!existsSync(OUT)) throw new Error(`shade: ${OUT} is not there. Make it with: node scripts/world/shade.mjs`);
    const is = readFileSync(OUT);
    OF.forEach((o, i) => { if (!same(shape(is, o.mesh, OUT), sources[i])) throw new Error(`shade: ${OUT} is not of ${o.file} as it is now. Make it again with: node scripts/world/shade.mjs`); });
    console.log(`shade: ${OUT} holds the triangles of ${OF.map((o) => o.file).join(' and ')} as they are · ${count(is.length)} bytes`);
    return;
  }
  const header = { version: 0, meta: { of: OF.map((o) => `${o.mesh} of ${o.file.split('/').pop()}`) }, meshes: [] }, blocks = [];
  let at = 0;
  const put = (numbers) => {
    const bytes = Buffer.from(numbers.buffer, numbers.byteOffset, numbers.byteLength), offset = at, pad = (4 - (bytes.length % 4)) % 4;
    blocks.push(bytes, Buffer.alloc(pad));
    at += bytes.length + pad;
    return offset;
  };
  OF.forEach((o, i) => {
    // As ./lib/pack.mjs stores a mesh: its cube and its box are the ones its own file gives it.
    const { m } = sources[i], w = welded(sources[i]), n = w.places.length / 3, wide = n > 65535;
    const corners = wide ? w.corners : Uint16Array.from(w.corners);
    header.meshes.push({ name: o.mesh, vertices: n, at: m.at, size: m.size, box: m.box, info: {}, attributes: {}, position: { as: 'u16', offset: put(w.places) }, index: { as: wide ? 'u32' : 'u16', count: corners.length, offset: put(corners) } });
  });
  const small = packed(header, Buffer.concat(blocks));
  OF.forEach((o, i) => { if (!same(shape(small, o.mesh, OUT), sources[i])) throw new Error(`shade: ${o.mesh} did not read back as ${o.file} has it, and nothing is written`); });
  writeFileSync(OUT, small);
  const said = OF.map((o, i) => `${o.mesh}: ${count(header.meshes[i].index.count / 3)} triangles, ${count(sources[i].m.vertices)} vertices at ${count(header.meshes[i].vertices)} places`);
  console.log(`shade: ${OUT} · ${said.join(' · ')} · ${count(small.length)} bytes, where ${OF.map((o) => o.file.split('/').pop()).join(' and ')} are ${count(OF.reduce((s, o) => s + readFileSync(o.file).length, 0))} · reads back the same`);
}

if (import.meta.url === pathToFileURL(process.argv[1] ?? '').href) {
  try { shade({ check: process.argv.includes('--check') }); } catch (e) { console.error(String(e.message ?? e)); process.exitCode = 1; }
}
