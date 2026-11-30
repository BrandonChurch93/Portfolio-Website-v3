// Writes meshes to a world file, which the piece loads and never builds (src/pieces/world/files.ts reads it).
//
//   pack('public/world/rock.bin', [{ name, positions, indices, attributes: { normal: { data, size: 3, as: 'i16' } }, info }])
//
// positions is a Float32Array in the world's units. They are stored as 16 bit shares of the mesh's own cube, which
// is exact to about a fifty thousandth of its size: pass exact: true on a mesh to keep them as floats.
// An attribute's `as` is how each number is stored: 'f32', or a normalised integer, 'u8', 'i8', 'u16' or 'i16',
// for numbers between 0 and 1 (u) or -1 and 1 (i). info is anything the part wants to read back, as JSON.
//
// The file: the letters WRLD, a version, the length of a JSON header, the header, then the numbers, each block
// starting on a multiple of four bytes.
//
// Before the file is packed down, each block is kept in whichever of three ways packs smallest, and the header
// names the way (`kept`), so that a reader puts the block back exactly as it was. No number changes.
//   (no name)  as it is.
//   'steps'    each number as its step from the same number of the vertex before, with small steps either way
//              as small numbers (0, -1, 1, -2 as 0, 1, 2, 3). Then byte by byte: the first byte of every vertex,
//              then the second of every vertex, and so on, so that the bytes that say least lie together.
//   'climb'    for a mesh's triangles: each index as how far it lies under the highest index met so far, which
//              is where the triangles of a mesh laid out in the order it is drawn mostly reach. Then byte by byte.
// unpack() below reads a file back for a script, and src/pieces/world/files.ts for the page.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { constants, deflateRawSync, inflateRawSync } from 'node:zlib';

const KINDS = {
  f32: { bytes: 4, make: (n) => new Float32Array(n), put: (v) => v },
  u8: { bytes: 1, make: (n) => new Uint8Array(n), put: (v) => Math.round(Math.min(1, Math.max(0, v)) * 255) },
  i8: { bytes: 1, make: (n) => new Int8Array(n), put: (v) => Math.round(Math.min(1, Math.max(-1, v)) * 127) },
  u16: { bytes: 2, make: (n) => new Uint16Array(n), put: (v) => Math.round(Math.min(1, Math.max(0, v)) * 65535) },
  i16: { bytes: 2, make: (n) => new Int16Array(n), put: (v) => Math.round(Math.min(1, Math.max(-1, v)) * 32767) },
};
// 2: a block may be kept in one of the ways above. A file of version 1 has none and is read as before.
export const VERSION = 2;
const BYTES = { f32: 4, u8: 1, i8: 1, u16: 2, i16: 2, u32: 4 };
// A block's numbers as the whole numbers its bytes spell. Steps and climbs wrap round, so the sign does not matter.
const WHOLE = { 1: Uint8Array, 2: Uint16Array, 4: Uint32Array };
const whole = (block, wide) => new WHOLE[wide](block.buffer.slice(block.byteOffset, block.byteOffset + block.length));
const fold = (d) => (d << 1) ^ (d >> 31), unfold = (z) => (z >>> 1) ^ -(z & 1);

// A block in one of the ways. `wide` is the bytes one number takes and `across` the numbers one vertex takes.
function keep(way, block, wide, across) {
  const v = whole(block, wide), out = new WHOLE[wide](v.length), shift = 32 - 8 * wide, long = wide * across, n = block.length / long;
  if (way === 'steps') for (let i = 0; i < v.length; i++) out[i] = i < across ? v[i] : fold((v[i] - v[i - across]) << shift >> shift);
  else for (let i = 0, high = 0; i < v.length; i++) { out[i] = fold((high - v[i]) << shift >> shift); if (v[i] >= high) high = v[i] + 1; }
  const bytes = Buffer.from(out.buffer), rows = Buffer.alloc(block.length);
  for (let c = 0, o = 0; c < long; c++) for (let i = 0; i < n; i++) rows[o++] = bytes[i * long + c];
  return rows;
}

// And back, exactly.
function back(way, rows, wide, across) {
  const long = wide * across, n = rows.length / long, bytes = Buffer.alloc(rows.length);
  for (let c = 0, o = 0; c < long; c++) for (let i = 0; i < n; i++) bytes[i * long + c] = rows[o++];
  const v = whole(bytes, wide);
  if (way === 'steps') for (let i = across; i < v.length; i++) v[i] = v[i - across] + unfold(v[i]);
  else if (way === 'climb') for (let i = 0, high = 0; i < v.length; i++) { v[i] = high - unfold(v[i]); if (v[i] >= high) high = v[i] + 1; }
  else throw new Error(`a block kept by '${way}', a way this reader does not know`);
  return Buffer.from(v.buffer);
}

// Every block of numbers a header names: how it is stored, how many numbers it holds, and how many to a vertex.
function named(header) {
  const out = [];
  for (const m of header.meshes) {
    out.push({ stored: m.position, count: m.vertices * 3, across: 3 });
    for (const a of Object.values(m.attributes)) out.push({ stored: a, count: m.vertices * a.width, across: a.width });
    if (m.index) out.push({ stored: m.index, count: m.index.count, across: 1, climbs: true });
  }
  return out;
}

// The file's bytes for a header and the blocks it names, each block kept in the way that packs smallest.
export function packed(header, body) {
  body = Buffer.from(body);
  header.version = VERSION;
  for (const b of named(header)) {
    const wide = BYTES[b.stored.as], at = b.stored.offset, plain = Buffer.from(body.subarray(at, at + b.count * wide));
    let least = deflateRawSync(plain, { level: 9 }).length;
    delete b.stored.kept;
    for (const way of b.climbs ? ['steps', 'climb'] : ['steps']) {
      const kept = keep(way, plain, wide, b.across), size = deflateRawSync(kept, { level: 9 }).length;
      if (size < least) { least = size; b.stored.kept = way; kept.copy(body, at); }
    }
  }
  const json = Buffer.from(JSON.stringify(header)), pad = (4 - (json.length % 4)) % 4, head = Buffer.alloc(12);
  head.write('WRLD', 0, 'latin1');
  head.writeUInt32LE(VERSION, 4);
  head.writeUInt32LE(json.length + pad, 8);
  const all = Buffer.concat([head, json, Buffer.alloc(pad, 0x20), body]);
  // The file is that, packed down: the letters WRLZ, its length unpacked, and the packed bytes. A host serves a
  // file of this kind as it is, so packing it here is what makes it small on the wire. Packed twice, and the
  // smaller kept: the towers pack smaller with zlib's tables renewed more often, and the rock with its shortest
  // matches passed over.
  const mark = Buffer.alloc(8);
  mark.write('WRLZ', 0, 'latin1');
  mark.writeUInt32LE(all.length, 4);
  const tries = [{ memLevel: 6 }, { strategy: constants.Z_FILTERED }].map((how) => deflateRawSync(all, { level: 9, ...how }));
  return Buffer.concat([mark, tries[0].length <= tries[1].length ? tries[0] : tries[1]]);
}

// A world file's bytes, unpacked, with every block put back as it was before it was kept: what a script reads.
// The header it carries names no way of keeping, since none is left to undo.
export function unpack(bytes) {
  const all = bytes.readUInt32LE(0) === 0x5a4c5257 ? inflateRawSync(bytes.subarray(8)) : Buffer.from(bytes);
  if (all.readUInt32LE(0) !== 0x444c5257) throw new Error('not a world file');
  if (all.readUInt32LE(4) > VERSION) throw new Error(`a world file of version ${all.readUInt32LE(4)}, and this reader knows up to ${VERSION}`);
  const long = all.readUInt32LE(8), header = JSON.parse(all.subarray(12, 12 + long).toString()), base = 12 + long;
  for (const b of named(header)) {
    if (!b.stored.kept) continue;
    const at = base + b.stored.offset, wide = BYTES[b.stored.as];
    back(b.stored.kept, all.subarray(at, at + b.count * wide), wide, b.across).copy(all, at);
    delete b.stored.kept;
  }
  all.fill(0x20, 12, base);
  all.write(JSON.stringify(header), 12);
  return all;
}

export function pack(file, meshes, meta = {}) {
  const blocks = [], header = { version: VERSION, meta, meshes: [] };
  let at = 0;
  const add = (array) => {
    const from = at, bytes = array.byteLength;
    blocks.push(Buffer.from(array.buffer, array.byteOffset, bytes));
    const pad = (4 - (bytes % 4)) % 4;
    if (pad) blocks.push(Buffer.alloc(pad));
    at += bytes + pad;
    return from;
  };
  for (const m of meshes) {
    const n = m.positions.length / 3, lo = [Infinity, Infinity, Infinity], hi = [-Infinity, -Infinity, -Infinity];
    for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) { const v = m.positions[i * 3 + k]; if (v < lo[k]) lo[k] = v; if (v > hi[k]) hi[k] = v; }
    const size = Math.max(hi[0] - lo[0], hi[1] - lo[1], hi[2] - lo[2], 1e-6);
    const out = { name: m.name, vertices: n, at: lo, size, box: [lo, hi], info: m.info ?? {}, attributes: {} };
    if (m.exact) out.position = { as: 'f32', offset: add(new Float32Array(m.positions)) };
    else {
      const q = new Uint16Array(n * 3);
      for (let i = 0; i < n; i++) for (let k = 0; k < 3; k++) q[i * 3 + k] = Math.round(((m.positions[i * 3 + k] - lo[k]) / size) * 65535);
      out.position = { as: 'u16', offset: add(q) };
    }
    for (const [name, a] of Object.entries(m.attributes ?? {})) {
      const kind = KINDS[a.as ?? 'f32'];
      if (!kind) throw new Error(`pack: ${m.name}.${name} has no way of storing '${a.as}'`);
      if (a.data.length !== n * a.size) throw new Error(`pack: ${m.name}.${name} holds ${a.data.length} numbers for ${n} vertices of ${a.size}`);
      // Whole vertices of four bytes, so the graphics card reads them without padding of its own.
      const width = kind.bytes === 4 ? a.size : Math.ceil((a.size * kind.bytes) / 4) * 4 / kind.bytes, store = kind.make(n * width);
      for (let i = 0; i < n; i++) for (let k = 0; k < a.size; k++) store[i * width + k] = kind.put(a.data[i * a.size + k]);
      out.attributes[name] = { as: a.as ?? 'f32', size: a.size, width, offset: add(store) };
    }
    if (m.indices) {
      const wide = n > 65535, idx = wide ? new Uint32Array(m.indices) : new Uint16Array(m.indices);
      out.index = { as: wide ? 'u32' : 'u16', count: idx.length, offset: add(idx) };
    }
    header.meshes.push(out);
  }
  const small = packed(header, Buffer.concat(blocks));
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, small);
  const tris = header.meshes.reduce((s, m) => s + (m.index ? m.index.count / 3 : m.vertices / 3), 0);
  console.log(`pack: ${file} · ${header.meshes.length} meshes · ${Math.round(tris).toLocaleString('en-US')} triangles · ${(small.length / 1048576).toFixed(2)} MB (${(small.readUInt32LE(4) / 1048576).toFixed(2)} unpacked)`);
  return header;
}
