import * as THREE from 'three';
import { slice } from '../../world/build';
import { handheld } from '../../world/device';
import { ask } from './asked';

// The world's meshes are made ahead by scripts/world/ and shipped as files in public/world/. This reads one: the
// page loads the world and never builds it. scripts/world/lib/pack.mjs writes the format and describes it.

// `kept` is the way pack.mjs wrote a block so that it packs smaller, if it did: back() below undoes it.
interface Stored { as: 'f32' | 'u8' | 'i8' | 'u16' | 'i16' | 'u32'; offset: number; kept?: 'steps' | 'climb' }
interface Header {
  version: number;
  meta: Record<string, unknown>;
  meshes: { name: string; vertices: number; at: [number, number, number]; size: number; box: [[number, number, number], [number, number, number]]; info: Record<string, unknown>; position: Stored; attributes: Record<string, Stored & { size: number; width: number }>; index?: Stored & { count: number } }[];
}
export interface Loaded {
  name: string;
  geometry: THREE.BufferGeometry;
  // Where the mesh's own cube begins, in units, and how large it is: its positions are shares of that cube.
  at: THREE.Vector3;
  size: number;
  info: Record<string, unknown>;
}
export interface WorldFile { meta: Record<string, unknown>; meshes: Map<string, Loaded>; bytes: number }

const VIEW = { f32: Float32Array, u8: Uint8Array, i8: Int8Array, u16: Uint16Array, i16: Int16Array, u32: Uint32Array } as const;
// The names a part's shader reads its stored light by (./light.ts).
const NAMES: Record<string, string> = { light: 'aLight', bounce: 'aBounce' };
// The newest file this reads: pack.mjs counts its versions.
const VERSION = 2;
// How many numbers are put back before the page is given the chance of a frame.
const SHARE = 1 << 16;
// Whether the first screen's own parts are being made now: ./index.ts says when. Their blocks are then put back in
// one go, since the visitor is waiting for the first screen. A hand back after every 6 ms of it let a frame take
// its turn each time, and on a machine that draws a frame slowly the first screen's parts waited behind them all
// (number 297). What is under the first screen keeps the fine cut: by then the visitor may be scrolling.
let waitedFor = false;
export function firstScreen(on: boolean): void { waitedFor = on; }

// Puts a block back as it was before pack.mjs kept it some way to pack smaller, where it lies in the file's bytes:
// pack.mjs says what the ways are, and its own back() is this, for the scripts. Exact: no number comes back changed.
// A share at a time, since the largest block holds over a million numbers and the page may be scrolling: but not
// while the first screen is waited for (above).
async function back(buf: ArrayBuffer, base: number, b: Stored, count: number, across: number): Promise<void> {
  if (!b.kept) return;
  const wide = VIEW[b.as].BYTES_PER_ELEMENT, long = wide * across, n = count / across, at = base + b.offset;
  // Byte by byte: each row of bytes back to its place in every vertex.
  const bytes = new Uint8Array(buf, at, count * wide), rows = bytes.slice();
  for (let c = 0; c < long; c++) { row(bytes, rows, c, long, n); if (!waitedFor) await slice(); }
  // The numbers as the whole numbers their bytes spell, which wrap round as the steps and the climbs did.
  const v = wide === 1 ? bytes : wide === 2 ? new Uint16Array(buf, at, count) : new Uint32Array(buf, at, count);
  for (let from = b.kept === 'steps' ? across : 0, high = 0; from < count; from += SHARE) {
    const to = Math.min(count, from + SHARE);
    if (b.kept === 'steps') steps(v, across, from, to);
    else high = climb(v, from, to, high);
    if (!waitedFor) await slice();
  }
}
// The three loops of it, each a plain function: written inside one that waits, they run at half the speed.
type Whole = Uint8Array | Uint16Array | Uint32Array;
function row(bytes: Uint8Array, rows: Uint8Array, c: number, long: number, n: number): void {
  for (let i = 0, o = c * n, at = c; i < n; i++, at += long) bytes[at] = rows[o + i];
}
function steps(v: Whole, across: number, from: number, to: number): void {
  for (let i = from; i < to; i++) { const z = v[i]; v[i] = v[i - across] + ((z >>> 1) ^ -(z & 1)); }
}
function climb(v: Whole, from: number, to: number, high: number): number {
  for (let i = from; i < to; i++) { const z = v[i]; v[i] = high - ((z >>> 1) ^ -(z & 1)); if (v[i] >= high) high = v[i] + 1; }
  return high;
}

// A file's bytes as they come. Asked for by a name made from its own bytes (./stamp.ts), so the browser may keep it
// for good: a visitor who comes back does not ask again for 20 MB he already has, and a file that changed is never
// the old one. A file that was asked for ahead of its part (./ahead.ts) is not asked for again: this is handed that
// answer (./asked.ts).
async function fetched(file: string): Promise<ArrayBuffer> {
  const res = await ask(file);
  if (!res.ok) throw new Error(`The world's file ${file} is missing (${res.status}). Make it with: npm run world`);
  return res.arrayBuffer();
}

// A file two pieces read is asked for once: the second to ask is handed the bytes the first was sent, or is being
// sent. The hero's world and the launch pad both lay their debris from debris.bin, and the page asked for it twice.
// What is kept is the file as it came, packed, and each piece reads its own numbers out of it, so neither can touch
// the other's. It is let go as soon as the second has asked, or HOLD after it came if no second ever asks.
const HOLD = 60_000;
const kept = new Map<string, Promise<ArrayBuffer>>();
function shared(file: string): Promise<ArrayBuffer> {
  const first = kept.get(file);
  if (first) { kept.delete(file); return first; }
  const bytes = fetched(file), drop = () => { if (kept.get(file) === bytes) kept.delete(file); };
  kept.set(file, bytes);
  // One that failed is let go at once, so the next to ask tries again.
  bytes.then(() => setTimeout(drop, HOLD), drop);
  return bytes;
}
// Whether a file is kept here for a second reader now: asking for it ahead (./ahead.ts) would then be an ask no
// reader takes, since the next to ask is handed what is kept.
export const holds = (file: string): boolean => kept.has(file);

// `twice` is for a file another piece on the page reads too (shared, above). A handheld keeps nothing: a piece is
// made there when the page comes near it and let go behind it (PieceView), so the world is gone before the launch pad
// is made, and a phone and an upright iPad show the world as a picture. No second reader comes within the minute,
// and a file's bytes held for one are memory a phone has least of.
export async function load(file: string, twice = false): Promise<WorldFile> {
  const both = twice && !handheld();
  let buf = await (both ? shared(file) : fetched(file));
  // A packed file (the letters WRLZ) is unpacked first. One written before files were packed is read as it is,
  // where it lies: of a file two pieces read, each then takes a copy of its own. It is unpacked from memory and not
  // through a Blob: where measured, Safari's engine refused every read of a Blob for as long as it refused new
  // requests (./asked.ts, number 349), and a part whose file had arrived was left out when it unpacked it then.
  if (new DataView(buf).getUint32(0, true) === 0x5a4c5257) buf = await new Response(new Response(buf.slice(8)).body!.pipeThrough(new DecompressionStream('deflate-raw'))).arrayBuffer();
  else if (both) buf = buf.slice(0);
  const head = new DataView(buf);
  if (head.getUint32(0, true) !== 0x444c5257) throw new Error(`${file} is not a world file`);
  if (head.getUint32(4, true) > VERSION) throw new Error(`${file} is a world file of version ${head.getUint32(4, true)}, and this page reads up to ${VERSION}`);
  const long = head.getUint32(8, true), header = JSON.parse(new TextDecoder().decode(new Uint8Array(buf, 12, long))) as Header, base = 12 + long;
  const meshes = new Map<string, Loaded>();
  for (const m of header.meshes) {
    const g = new THREE.BufferGeometry(), n = m.vertices;
    await back(buf, base, m.position, n * 3, 3);
    for (const a of Object.values(m.attributes)) await back(buf, base, a, n * a.width, a.width);
    if (m.index) await back(buf, base, m.index, m.index.count, 1);
    const view = <K extends keyof typeof VIEW>(as: K, offset: number, count: number) => new VIEW[as](buf, base + offset, count);
    if (m.position.as === 'f32') g.setAttribute('position', new THREE.BufferAttribute(view('f32', m.position.offset, n * 3), 3));
    else g.setAttribute('position', new THREE.BufferAttribute(view('u16', m.position.offset, n * 3), 3, true));
    for (const [name, a] of Object.entries(m.attributes)) {
      const data = view(a.as as keyof typeof VIEW, a.offset, n * a.width);
      if (a.width === a.size) g.setAttribute(NAMES[name] ?? name, new THREE.BufferAttribute(data, a.size, a.as !== 'f32'));
      else g.setAttribute(NAMES[name] ?? name, new THREE.InterleavedBufferAttribute(new THREE.InterleavedBuffer(data, a.width), a.size, 0, a.as !== 'f32'));
    }
    if (m.index) g.setIndex(new THREE.BufferAttribute(view(m.index.as as keyof typeof VIEW, m.index.offset, m.index.count), 1));
    const exact = m.position.as === 'f32', lo = new THREE.Vector3(...m.box[0]), hi = new THREE.Vector3(...m.box[1]);
    if (!exact) { lo.sub(new THREE.Vector3(...m.at)).divideScalar(m.size); hi.sub(new THREE.Vector3(...m.at)).divideScalar(m.size); }
    g.boundingBox = new THREE.Box3(lo, hi);
    g.boundingSphere = g.boundingBox.getBoundingSphere(new THREE.Sphere());
    meshes.set(m.name, { name: m.name, geometry: g, at: exact ? new THREE.Vector3() : new THREE.Vector3(...m.at), size: exact ? 1 : m.size, info: m.info });
    await slice();
  }
  return { meta: header.meta, meshes, bytes: buf.byteLength };
}

// Once a mesh's numbers are with the graphics card the page lets its own copy of them go. Unpacked, the world's
// files are about 70 MB, which the page's own process held for as long as the hero lived: memory an iPad counts.
// Nothing reads them again: the box each mesh lies in comes with its file.
function letGo(this: { array: unknown }): void { this.array = null; }

// A mesh of a loaded geometry, put where its numbers say it is, in the world's units. `keep` is for a geometry whose
// numbers something reads after it is drawn.
export function mesh(l: Loaded, material: THREE.Material | THREE.Material[], keep = false): THREE.Mesh {
  if (!keep) {
    for (const a of Object.values(l.geometry.attributes)) {
      if ((a as THREE.InterleavedBufferAttribute).isInterleavedBufferAttribute) (a as THREE.InterleavedBufferAttribute).data.onUpload(letGo);
      else (a as THREE.BufferAttribute).onUpload(letGo);
    }
    l.geometry.index?.onUpload(letGo);
  }
  const m = new THREE.Mesh(l.geometry, material);
  m.position.copy(l.at);
  m.scale.setScalar(l.size);
  m.updateMatrix();
  m.matrixAutoUpdate = false;
  return m;
}
