import * as THREE from 'three';
import { hex } from '../../../config/palette';
import { seeded } from '../../../world/build';
import { BAY, DESK, PC_TURN, VIEW } from '../layout';
import type { PartFactory } from '../part';

// The place the desk stands in: a ledge cut from the wall of a shaft. A floor of cut slabs, a kerb of blocks along
// its front and its right, and the drop past the kerb.
// It is laid over the plain floor (../index.ts), which stays as it is, and it does two things and no more: it adds
// light, and it takes away what lies behind it. So dark stone is clear and never black, and the page's one ground is
// what lies in the drop and wherever the light has gone.
// What it takes away never changes: the joints of the floor and of the kerb's top, thin dark lines in the pool the
// plain floor already is, and past the kerb the whole of that pool, which so ends at the kerb's broken edge with the
// lamp out as with it lit. One term rides the lamp's dial: the light the lit desk gives the stone round it, brightest
// by the desk and falling with distance, most on the faces turned to the desk and last on the kerb's edges. And one
// rides the PC's: the PC lays a glow on the floor round it (./pc.ts), and where a block of the kerb stands in that
// glow it takes it as the floor does. It adds no light to the scene and throws no shadow.
// Nothing of it lies behind the stream, and its light has gone before the picture's edges.
// Millimetres, in the desk's frame. The view never moves, so its faces are laid down nearest first and each hides
// what lies behind it: the kerb, then the drop, then the floor, three things drawn in that order. The drop writes no
// light, so it has a program of its own with none of the stone's work in it.

type V3 = [number, number, number];
type V2 = [number, number];

const FL = -DESK.H;
// The kerb: where its inner faces stand and how deep its blocks are.
const KERB = { front: 580, right: 1130, deep: 160 };
// A block of the kerb: where it ends, how high it stands, how far its inner and its outer face stand out of line,
// and how much of a corner of its top is broken away, at its first end, or under 0 at its last.
type Cut = [to: number, high: number, inner: number, outer: number, chip: number];
// The front kerb's blocks, left to right from `from`, and the right kerb's, front to back. No two are the same
// length or the same height. The eye looks over two of the front ones to the toes of the desk's feet, and those
// two are the lowest.
const FRONT: { from: number; blocks: Cut[] } = { from: -1500, blocks: [[-1010, 166, 6, -12, 0], [-560, 142, 4, 14, 0], [-40, 174, 8, -8, 58], [330, 154, 0, 20, 0], [830, 144, 5, -10, -26], [1118, 178, 5, 6, 0]] };
const RIGHT: { from: number; blocks: Cut[] } = { from: 576, blocks: [[150, 172, 0, 10, 0], [-330, 150, 10, -12, 52], [-900, 188, -6, 14, 0], [-1350, 158, 8, -6, 0], [-1930, 176, -4, 12, -30], [-2420, 150, 6, -10, 0], [-2950, 166, 0, 6, 0]] };
// The stone at the corner is the tallest and stands a little out past both rows.
const CORNER = { high: 198, out: 12, chip: -38 };
// What a face is: a slab of the floor, a block's top, a block's side, the drop, and a place where the stone is
// broken away.
const SLAB = 0, TOP = 1, SIDE = 2, DROP = 3, GAP = 4;
// The light the lit desk gives the stone: its color and strength. It falls with how far a place is from under the
// desk's top, fast over `near` and slowly over `far`, and `core` is the share of it that falls fast.
const LAMP = { tone: [1.0, 0.62, 0.38] as V3, power: 0.026, near: 170, far: 800, core: 0.8 };
// How much of that light a face takes: the floor, which it only grazes, a block's top, a side turned to the desk,
// and the top edge of a side turned to the drop. A block's top hides a share of what lies behind it, each block a
// share of its own between `hides`, so no block is ever paler than the floor beside it.
const TAKES = { floor: 0.5, top: 1.1, toward: 1.25, away: 1.5, hides: [0.3, 0.5] as V2 };
// Under the desk's top the floor is the plain floor's: the light begins this far out from under it and is whole this
// far out.
const UNDER = { from: 10, whole: 90 };
// The stream comes down the left of the picture and in across its head, and nothing of the place lies behind it or
// beside it. In shares of the picture, from its left and from its head: the place has gone left of the first of
// `left` and is whole right of the second. It has gone above the line that leaves the head at `head` and leans
// `lean` to the left for each share down, and is whole `soft` to the right of that line. And behind the lamp it has
// gone left of the first of `lamp`, down to the first of `low`.
const STREAM = { left: [0.27, 0.4] as V2, head: 0.66, lean: 1.02, soft: 0.13, lamp: [0.455, 0.56] as V2, low: [0.47, 0.56] as V2 };
// A triangle of the place that lies whole where nothing of it is kept is not drawn. It is taken to lie there when
// its corners are this share of the picture inside: about a pixel, which is far more than a corner is ever rounded by.
const SPARE = 0.0005;
// The share of the picture over which the place's light goes to nothing at its left, right, foot and head.
const EDGE = { left: [0.03, 0.12] as V2, right: [0.02, 0.06] as V2, foot: [0.035, 0.14] as V2, head: [0.03, 0.12] as V2 };
// A joint: how much of what lies behind it is taken away, the least and most of half its width, how much wider it
// is where it is chipped, and half the width of the joint at a block's foot.
const JOINT = { dark: 0.8, half: [1.6, 3.4] as V2, chipped: 2.6, foot: 5 };
// The edge of a block's top over the drop is lit more, in a band this wide. A side turned to the drop is lit along
// its top only and has gone this far down. How lit a broken face is.
const LIP = { more: 1.0, band: 11, fall: 42, chip: 0.4 };
// An edge of stone that is turned to the desk catches its light: a thin lit line, this wide.
const ARRIS = { more: 1.6, band: 5 };
// An edge of a block is broken away in a few places, no two alike: how deep a break is, more or less, how long a
// run the grain is read over for them, how little of the edge is broken, how far down the side under it a break goes
// for each unit in, and how much of what lies behind is taken away there.
const NICK = { deep: 26, long: 2300, over: [0.66, 0.79] as V2, drop: 1.2, dark: 0.9 };
// The marks of the chisel on the floor's slabs, short strokes that run each slab's own way: how long and how wide
// the grain is read for them, how much of the stone they cover and how dark they are. And the stone's pits.
const MARK = { long: 700, wide: 200, over: [0.52, 0.64] as V2, dark: 0.4 };
const PIT = { over: [0.6, 0.72] as V2, dark: 0.45 };
// A block of the kerb is dressed finer than the floor. Its marks are read at one scale along both axes of a face,
// so they run no way at all, and they and its pits are this share as dark as the floor's.
const DRESSED = { size: 370, share: 0.5 };
// The glow the PC lays on the floor round it, as its own part draws it (./pc.ts and ./pc/look.ts): where the PC
// stands and how far it is turned, half its length and half its depth, the glow's tone on the PC's ramp of light
// and its strength, how far it reaches, the two falls it is made of with the share of each, how far out from the
// case it begins, the share of its reach over which it goes, and how much of it the case's long glass side, its
// glass end and all its sides give.
const POOL = { at: [(BAY.l + BAY.r) / 2, (BAY.back + BAY.front) / 2] as V2, turn: PC_TURN, half: [227.5, 145] as V2, tone: 0.22, gain: 0.32, reach: 560, near: [55, 0.75] as V2, far: [210, 0.25] as V2, from: 6, goes: [0.45, 1] as V2, sides: [0.6, 0.25, 0.15] as V3 };
// The ramp's first stretch, which that tone lies on: from the ember, this many times over, to the flame at `to`.
const RAMP = { ember: 2.6, to: 0.33 };
// How much of the stone's own mottle shows in the glow it takes.
const WORN = 0.25;
const lerp = (e: V2, t: number) => e[0] + (e[1] - e[0]) * t;

// Flat faces with straight sides. Each corner carries how far it is from the side it lies on, half the width of the
// joint along that side, how far it lies under its block's top, what the face is, a number of its own, its tone, how
// much the side it lies on is turned to the desk, and how much the face is, or for a block's top how much of what lies
// behind it it hides.
class Faces {
  pos: number[] = [];
  face: number[] = [];
  look: number[] = [];
  // Corners in order round the face. For the side from each corner to the next, joint is half the width of the
  // joint along it: none at 0, and under 0 the side is an edge, lit more over a band that wide. rim is how much
  // that side is turned to the desk. On a block's side, rim says that its top edge is broken as the top's is.
  poly(p: V3[], kind: number, o: { seed: number; tone: number; turn?: number; joint?: number[] | number; rim?: number[] | number; fall?: (v: V3) => number }): void {
    const n = p.length, c: V3 = [0, 0, 0];
    const side = (v: number[] | number | undefined, i: number) => (v === undefined ? 0 : typeof v === 'number' ? v : v[i]);
    for (const v of p) for (let k = 0; k < 3; k++) c[k] += v[k] / n;
    for (let i = 0; i < n; i++) {
      const a = p[i], b = p[(i + 1) % n];
      const ab = new THREE.Vector3(b[0] - a[0], b[1] - a[1], b[2] - a[2]), ac = new THREE.Vector3(c[0] - a[0], c[1] - a[1], c[2] - a[2]);
      const h = ab.clone().cross(ac).length() / Math.max(ab.length(), 1e-6);
      for (const [v, d] of [[a, 0], [b, 0], [c, h]] as [V3, number][]) {
        this.pos.push(v[0], v[1], v[2]);
        this.face.push(d, side(o.joint, i), o.fall ? o.fall(v) : 0, kind);
        this.look.push(o.seed % 1, o.tone, side(o.rim, i), o.turn ?? 0);
      }
    }
  }
  // A plain four sided face with no joint.
  quad(p: V3[], kind: number, tone: number): void {
    for (const i of [0, 1, 2, 0, 2, 3]) {
      this.pos.push(p[i][0], p[i][1], p[i][2]);
      this.face.push(1000, 0, 0, kind);
      this.look.push(0, tone, 0, 0);
    }
  }
  geometry(): THREE.BufferGeometry {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.pos, 3));
    g.setAttribute('aFace', new THREE.Float32BufferAttribute(this.face, 4));
    g.setAttribute('aLook', new THREE.Float32BufferAttribute(this.look, 4));
    // Each corner of a triangle is told where the other two are, so that a triangle that lies whole where nothing
    // of the place is kept can be left out whole (material()).
    const next: number[] = [], last: number[] = [];
    for (let i = 0; i < this.pos.length; i += 9) for (let k = 0; k < 3; k++) {
      const b = i + ((k + 1) % 3) * 3, c = i + ((k + 2) % 3) * 3;
      next.push(this.pos[b], this.pos[b + 1], this.pos[b + 2]);
      last.push(this.pos[c], this.pos[c + 1], this.pos[c + 2]);
    }
    g.setAttribute('aNext', new THREE.Float32BufferAttribute(next, 3));
    g.setAttribute('aLast', new THREE.Float32BufferAttribute(last, 3));
    return g;
  }
}

// A block of the kerb, as the eye sees it: its top, its long side toward the eye, and its end toward the eye. It runs
// from a to b, and across from its inner face to its outer one. chip is how much of a top corner on the seen side
// is broken away, at a, or under 0 at b. lip says that its far end stands over the drop too.
interface Block { a: number; b: number; inner: number; outer: number; top: number; seed: number; tone: number; hides: number; chip: number; lip?: boolean }

// The front kerb runs along x and shows its outer side, which is turned to the drop. The right kerb runs along z and
// shows its inner side, which is turned to the desk.
function block(f: Faces, o: Block, front: boolean): void {
  const at = (s: number, t: number, y: number): V3 => (front ? [s, y, t] : [t, y, s]);
  const seen = front ? o.outer : o.inner, other = front ? o.inner : o.outer, top = o.top;
  const run = Math.sign(o.b - o.a), over = Math.sign(other - seen), under = (v: V3) => top - v[1];
  const j = lerp(JOINT.half, o.seed), ca = Math.max(o.chip, 0), cb = Math.max(-o.chip, 0);
  // An edge over the drop, and an edge turned to the desk: its band, and how much it is turned.
  const drop: V2 = [-LIP.band, 0], desk: V2 = [-ARRIS.band, 1];
  // The top, round from its near corner on the seen side. Each corner with the side that leaves it.
  const tp: V3[] = [], tj: number[] = [], tr: number[] = [];
  const corner = (v: V3, w: number, rim = 0) => { tp.push(v); tj.push(w); tr.push(rim); };
  if (ca) corner(at(o.a, seen + over * ca * 0.8, top), 0);
  corner(at(o.a + run * ca, seen, top), ...(front ? drop : desk));
  if (cb) corner(at(o.b - run * cb, seen, top), 0);
  corner(at(o.b, seen + over * cb * 0.8, top), o.lip ? drop[0] : j);
  corner(at(o.b, other, top), ...(front ? desk : drop));
  corner(at(o.a, other, top), j);
  f.poly(tp, TOP, { seed: o.seed, tone: o.tone, turn: o.hides, joint: tj, rim: tr });
  // The side toward the eye, with a joint at each end, and at its foot where it stands on the floor.
  const sd: V3[] = [at(o.a, seen, FL), at(o.b, seen, FL)], sj: number[] = [front ? 0 : JOINT.foot, j];
  if (cb) { sd.push(at(o.b, seen, top - cb * 0.7), at(o.b - run * cb, seen, top)); sj.push(0, 0); } else { sd.push(at(o.b, seen, top)); sj.push(0); }
  if (ca) { sd.push(at(o.a + run * ca, seen, top), at(o.a, seen, top - ca * 0.7)); sj.push(0, j); } else { sd.push(at(o.a, seen, top)); sj.push(j); }
  f.poly(sd, SIDE, { seed: o.seed, tone: o.tone, turn: front ? 0 : 1, joint: sj, rim: 1, fall: under });
  // The end toward the eye, which shows where this block stands higher than the one before it, and what is left
  // where a corner is broken away.
  const end: V3[] = [at(o.a, other, FL), at(o.a, seen, FL)];
  if (ca) end.push(at(o.a, seen, top - ca * 0.7), at(o.a, seen + over * ca * 0.8, top)); else end.push(at(o.a, seen, top));
  end.push(at(o.a, other, top));
  f.poly(end, SIDE, { seed: o.seed + 0.57, tone: o.tone, turn: 0.5, fall: under });
  if (ca) f.poly([at(o.a + run * ca, seen, top), at(o.a, seen, top - ca * 0.7), at(o.a, seen + over * ca * 0.8, top)], SIDE, { seed: o.seed + 0.73, tone: o.tone * LIP.chip, turn: 0.5 });
  if (cb) f.poly([at(o.b - run * cb, seen, top), at(o.b, seen + over * cb * 0.8, top), at(o.b, seen, top - cb * 0.7)], SIDE, { seed: o.seed + 0.79, tone: o.tone * LIP.chip, turn: 0.5 });
}

function kerb(f: Faces): void {
  const r = seeded(1207), stone = () => ({ seed: r(), tone: 0.84 + 0.32 * r(), hides: lerp(TAKES.hides, r()) });
  // The front kerb, left to right, then the corner stone, then the right kerb, front to back.
  let a = FRONT.from;
  for (const [b, high, inner, outer, chip] of FRONT.blocks) {
    block(f, { a, b, inner: KERB.front + inner, outer: KERB.front + KERB.deep + outer, top: FL + high, chip, ...stone() }, true);
    a = b;
  }
  block(f, { a, b: KERB.right + KERB.deep + CORNER.out, inner: KERB.front - 6, outer: KERB.front + KERB.deep + CORNER.out, top: FL + CORNER.high, chip: CORNER.chip, lip: true, ...stone() }, true);
  a = RIGHT.from;
  for (const [b, high, inner, outer, chip] of RIGHT.blocks) {
    block(f, { a, b, inner: KERB.right + inner, outer: KERB.right + KERB.deep + outer, top: FL + high, chip, ...stone() }, false);
    a = b;
  }
}

// The drop: past the kerb the plain floor is hidden, as far as that floor reaches. It begins under the blocks, and
// lies a hair over the floor so that nothing laid on the floor is drawn out there.
function drop(f: Faces): void {
  const y = FL + 3, z = KERB.front + KERB.deep / 4, x = KERB.right + KERB.deep / 4, reach = 1500;
  f.quad([[-reach, y, 1150], [reach, y, 1150], [reach, y, z], [-reach, y, z]], DROP, 1);
  f.quad([[x, y, z], [reach, y, z], [reach, y, -900], [x, y, -900]], DROP, 1);
}

// The floor's slabs, by their corners on the floor (x, z). No two are the same size and no joint runs far in one
// line. No joint lies under the word, a foot of the desk or the PC: two run back between them and one runs across
// behind the word. Where a slab's corner lies along another's side, that slab carries the corner too. The slabs
// along the kerb run a little way under it.
const A0: V2 = [-1500, 600], A1: V2 = [-760, 600], A2: V2 = [268, 600], A3: V2 = [1150, 600];
const B1: V2 = [-783, -150], B2: V2 = [249, -100];
const C0: V2 = [-1500, -455], C1: V2 = [-792, -430], C2: V2 = [-140, -455], C3: V2 = [243, -470], C4: V2 = [560, -465], C5: V2 = [1150, -455];
const D0: V2 = [-1500, -1150], D1: V2 = [-770, -1180], D2: V2 = [-120, -1060], D3: V2 = [585, -1210], D4: V2 = [1150, -1100];
const E0: V2 = [-1500, -1800], E1: V2 = [-700, -1840], E2: V2 = [-60, -1930], E3: V2 = [575, -2050], E4: V2 = [820, -2023], E5: V2 = [1150, -1990];
const N1: V2 = [-75, -1720], N2: V2 = [578, -1760];
const F1: V2 = [-690, -2400], F2: V2 = [-40, -2440], F3: V2 = [520, -2520], F4: V2 = [1150, -2700];
const G2: V2 = [-30, -3150], G3: V2 = [640, -3250], G4: V2 = [1150, -3350];
// Each slab's corners in order, and for a few the corner that is broken (which one, and how far along each side).
const SLABS: { at: V2[]; chip?: [number, number, number] }[] = [
  { at: [A0, A1, B1, C1, C0] },
  { at: [A1, A2, B2, B1] },
  { at: [A2, A3, C5, C4, C3, B2] },
  { at: [B1, B2, C3, C2, C1], chip: [0, 64, 46] },
  { at: [C0, C1, D1, D0] },
  { at: [C1, C2, D2, D1] },
  { at: [C2, C3, C4, D3, D2] },
  { at: [C4, C5, D4, D3] },
  { at: [D0, D1, E1, E0] },
  { at: [D1, D2, N1, E2, E1] },
  { at: [D2, D3, N2, N1] },
  { at: [D3, D4, E5, E4, E3, N2] },
  { at: [N1, N2, E3, F3, F2, E2], chip: [3, 70, 52] },
  { at: [E1, E2, F2, F1] },
  { at: [E3, E4, E5, F4, F3], chip: [0, 48, 60] },
  { at: [F2, F3, G3, G2] },
  { at: [F3, F4, G4, G3] },
];

function floor(f: Faces): void {
  const r = seeded(733), flat = (v: V2): V3 => [v[0], FL, v[1]];
  for (const s of SLABS) {
    const seed = r(), tone = 0.78 + 0.44 * r(), p = s.at.map(flat);
    const joint = p.map(() => lerp(JOINT.half, r()));
    if (s.chip) {
      // The corner is cut off along its two sides, and what is left there is dark, as a joint is.
      const [i, back, on] = s.chip, n = p.length, c = p[i], a = p[(i + n - 1) % n], b = p[(i + 1) % n];
      const toward = (to: V3, d: number): V3 => { const l = Math.hypot(to[0] - c[0], to[2] - c[2]); return [c[0] + ((to[0] - c[0]) * d) / l, FL, c[2] + ((to[2] - c[2]) * d) / l]; };
      const ca = toward(a, back), cb = toward(b, on);
      p.splice(i, 1, ca, cb);
      joint.splice(i, 0, 0);
      f.poly([ca, c, cb], GAP, { seed, tone: 0.9 });
    }
    // How much each side is turned to the desk: its edge catches the desk's light.
    const n = p.length, mx = p.reduce((sum, v) => sum + v[0], 0) / n, mz = p.reduce((sum, v) => sum + v[2], 0) / n;
    const rim = p.map((a, i) => {
      const b = p[(i + 1) % n], x = (a[0] + b[0]) / 2, z = (a[2] + b[2]) / 2, long = Math.hypot(b[0] - a[0], b[2] - a[2]) || 1;
      let nx = (b[2] - a[2]) / long, nz = -(b[0] - a[0]) / long;
      if (nx * (x - mx) + nz * (z - mz) < 0) { nx = -nx; nz = -nz; }
      const tx = Math.max(-DESK.W / 2, Math.min(DESK.W / 2, x)) - x, tz = Math.max(-DESK.D / 2, Math.min(DESK.D / 2, z)) - z, far = Math.hypot(tx, tz);
      return far > 1 ? Math.max(0, (nx * tx + nz * tz) / far) : 0;
    });
    f.poly(p, SLAB, { seed, tone, joint, rim });
  }
}

const D2R = Math.PI / 180;
// Where the eye stands: ../index.ts places the camera there.
function eyeAt(): V3 {
  const a = VIEW.az * D2R, e = VIEW.el * D2R, d = VIEW.tall / 2 / Math.tan((VIEW.fov / 2) * D2R);
  return [VIEW.aim[0] + d * Math.cos(e) * Math.sin(a), VIEW.aim[1] + d * Math.sin(e), VIEW.aim[2] + d * Math.cos(e) * Math.cos(a)].map((m) => m / DESK.SCALE) as V3;
}

// A small square of soft noise that repeats, made from numbers: the stone's mottle, at three scales in three channels.
function grain(): THREE.DataTexture {
  const N = 128, r = seeded(977), data = new Uint8Array(N * N * 4);
  const field = (cells: number) => {
    const v = Float32Array.from({ length: cells * cells }, () => r());
    return (x: number, y: number) => {
      const fx = (x / N) * cells, fy = (y / N) * cells, x0 = Math.floor(fx), y0 = Math.floor(fy);
      const tx = fx - x0, ty = fy - y0, sx = tx * tx * (3 - 2 * tx), sy = ty * ty * (3 - 2 * ty);
      const at = (i: number, j: number) => v[(((j % cells) + cells) % cells) * cells + (((i % cells) + cells) % cells)];
      return (at(x0, y0) * (1 - sx) + at(x0 + 1, y0) * sx) * (1 - sy) + (at(x0, y0 + 1) * (1 - sx) + at(x0 + 1, y0 + 1) * sx) * sy;
    };
  };
  const a = field(6), b = field(13), c = field(29), d = field(61);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const k = (y * N + x) * 4;
    data[k] = 255 * (0.6 * a(x, y) + 0.4 * b(x, y));
    data[k + 1] = 255 * (0.55 * c(x, y) + 0.45 * d(x, y));
    data[k + 2] = 255 * (0.5 * b(x, y) + 0.5 * c(x, y));
    data[k + 3] = 255;
  }
  const t = new THREE.DataTexture(data, N, N, THREE.RGBAFormat, THREE.UnsignedByteType);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.magFilter = THREE.LinearFilter;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  t.generateMipmaps = true;
  t.needsUpdate = true;
  return t;
}

const f1 = (n: number) => n.toFixed(1), f4 = (n: number) => n.toFixed(4);
const v3 = (v: readonly number[]) => `vec3( ${v.map(f4).join(', ')} )`;
const over = (e: readonly number[], x: string) => `smoothstep( ${f4(e[0])}, ${f4(e[1])}, ${x} )`;

// The program of the corners, which both programs of the place have.
const CORNERS = `attribute vec4 aFace;
attribute vec4 aLook;
attribute vec3 aNext;
attribute vec3 aLast;
varying vec4 vFace;
varying vec4 vLook;
varying vec3 vAt;
varying vec3 vClip;
// Where in the picture a corner is, from its left and from its head, and in z how far it is before the eye.
vec3 seen( vec3 at ) {
	vec4 c = projectionMatrix * modelViewMatrix * vec4( at, 1.0 );
	return vec3( vec2( c.x, - c.y ) / c.w * 0.5 + 0.5, c.w );
}
void main() {
	vFace = aFace;
	vLook = aLook;
	vAt = position;
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
	vClip = gl_Position.xyw;
	// A triangle that lies whole where nothing of the place is kept is not drawn, so no pixel is paid for there. Nothing
	// is kept left of a line, above a leaning line, and in the corner behind the lamp (keep, below): each of the three
	// is whole on one side of straight lines, so a triangle with its three corners in one of them lies in it whole.
	vec3 a = seen( position ), b = seen( aNext ), c = seen( aLast );
	float right = max( a.x, max( b.x, c.x ) ), low = max( a.y, max( b.y, c.y ) );
	float lean = max( a.x + ${f4(STREAM.lean)} * a.y, max( b.x + ${f4(STREAM.lean)} * b.y, c.x + ${f4(STREAM.lean)} * c.y ) );
	bool gone = right < ${f4(STREAM.left[0] - SPARE)} || lean < ${f4(STREAM.head - SPARE)} || ( right < ${f4(STREAM.lamp[0] - SPARE)} && low < ${f4(STREAM.low[0] - SPARE)} );
	if ( gone && min( a.z, min( b.z, c.z ) ) > 0.0 ) gl_Position = vec4( 0.0, 0.0, 2.0, 1.0 );
}`;
// What is kept of the place at a pixel: both programs begin with it.
const KEPT = `	// Where in the picture this is, from its left and from its head.
	vec2 q = vec2( vClip.x, - vClip.y ) / vClip.z * 0.5 + 0.5;
	// Nothing of the place lies behind the stream or beside it.
	float keep = ${over(STREAM.left, 'q.x')} * smoothstep( 0.0, ${f4(STREAM.soft)}, q.x + ${f4(STREAM.lean)} * q.y - ${f4(STREAM.head)} ) * max( ${over(STREAM.lamp, 'q.x')}, ${over(STREAM.low, 'q.y')} );`;
// How both are drawn: the light is added, and the cover takes away that share of what lies behind.
const DRAWN: THREE.ShaderMaterialParameters = {
  transparent: true, depthWrite: true, side: THREE.DoubleSide,
  blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
  // A hair behind where it is, so the word that lies on the floor is never drawn into it.
  polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 1,
};

// What is written is light, and with it how much of what lies behind is taken away: nothing here is ever a cover of
// its own, so where the stone is dark the ground shows. Only the light has the lamp's dial in it.
function material(U: { uLamp: THREE.IUniform<number>; uPc: THREE.IUniform<number>; uGrain: THREE.IUniform<THREE.Texture> }): THREE.ShaderMaterial {
  const eye = eyeAt(), turn: V2 = [Math.cos(POOL.turn * D2R), Math.sin(POOL.turn * D2R)];
  // The glow's color: its tone on the PC's ramp, between the ember and the flame, at its strength.
  const glowTone = new THREE.Color(hex('ember')).multiplyScalar(RAMP.ember).lerp(new THREE.Color(hex('flame')), POOL.tone / RAMP.to).multiplyScalar(POOL.gain).toArray();
  const m = new THREE.ShaderMaterial({
    uniforms: U,
    vertexShader: CORNERS,
    fragmentShader: `uniform float uLamp;
uniform float uPc;
uniform sampler2D uGrain;
varying vec4 vFace;
varying vec4 vLook;
varying vec3 vAt;
varying vec3 vClip;
float sq( float v ) { return v * v; }
// The PC's glow at a place on the floor, by the fall the plain floor takes it by.
float pool( vec2 at ) {
	vec2 c = at - vec2( ${f1(POOL.at[0])}, ${f1(POOL.at[1])} ), h = vec2( ${f1(POOL.half[0])}, ${f1(POOL.half[1])} );
	vec2 v = vec2( ${f4(turn[0])} * c.x - ${f4(turn[1])} * c.y, ${f4(turn[1])} * c.x + ${f4(turn[0])} * c.y );
	float d = length( max( abs( v ) - h, 0.0 ) );
	float sides = ${f4(POOL.sides[0])} * smoothstep( - h.y, h.y, v.y ) + ${f4(POOL.sides[1])} * smoothstep( - h.x, h.x, v.x ) + ${f4(POOL.sides[2])};
	return ( ${f4(POOL.near[1])} * exp( - d / ${f1(POOL.near[0])} ) + ${f4(POOL.far[1])} * exp( - d / ${f1(POOL.far[0])} ) ) * smoothstep( 0.0, ${f1(POOL.from)}, d ) * ( 1.0 - ${over(POOL.goes, `d / ${f1(POOL.reach)}`)} ) * sides;
}
void main() {
	float kind = vFace.w, seed = vLook.x, tone = vLook.y;
${KEPT}
	// The place on the floor that lies behind this one, on the eye's line through it.
	vec3 ray = vAt - ${v3(eye)};
	vec2 behind = vAt.xz + ray.xz * ( ( ${f1(FL)} - vAt.y ) / ray.y );
	if ( kind > 3.5 ) { gl_FragColor = vec4( 0.0, 0.0, 0.0, keep * ${f4(JOINT.dark)} * tone ); return; }
	// The stone's mottle, its marks and its pits. A slab's marks are the chisel's and run that slab's own way. A
	// block's side is read by its own length and height, and a block's marks at one scale both ways and fainter.
	bool block = kind > 0.5;
	vec2 p = vAt.xz, g = kind > 1.5 ? vec2( p.x + p.y, vAt.y ) : p + vAt.y * vec2( 0.71, 0.43 );
	vec4 n = texture2D( uGrain, g / 760.0 + seed * 3.7 ), fine = texture2D( uGrain, g / 173.0 + seed * 1.3 );
	vec2 way = vec2( cos( seed * 6.2832 ), sin( seed * 6.2832 ) );
	vec2 along = block ? vec2( dot( g, way ), dot( g, vec2( - way.y, way.x ) ) ) / ${f1(DRESSED.size)} : vec2( dot( g, way ) / ${f1(MARK.long)}, dot( g, vec2( - way.y, way.x ) ) / ${f1(MARK.wide)} );
	float mark = texture2D( uGrain, along + seed * 5.1 ).g, faint = block ? ${f4(DRESSED.share)} : 1.0;
	float look = tone * ( 0.76 + 0.34 * n.r + 0.18 * ( fine.g - 0.5 ) ) * ( 1.0 - ${f4(MARK.dark)} * faint * ${over(MARK.over, 'mark')} ) * ( 1.0 - ${f4(PIT.dark)} * faint * ${over(PIT.over, 'fine.b')} );
	// The joint along the side this lies by: uneven in its width, and chipped wider here and there.
	float d = vFace.x, w = vFace.y, soft = max( fwidth( d ), 0.4 ), wide = w * ( 0.6 + 0.9 * fine.b + ${f4(JOINT.chipped)} * smoothstep( 0.6, 0.78, n.b ) );
	float stone = w > 0.0 ? smoothstep( wide - soft, wide + soft, d ) : 1.0;
	// An edge of a block is broken away in a few places, each its own length and depth, the same on its top and on
	// the side under it. The edge over the drop and the edge turned to the desk are broken in places of their own.
	vec4 run = texture2D( uGrain, vec2( ( p.x + p.y ) / ${f1(NICK.long)}, seed * 7.3 + 0.37 * ( kind < 1.5 ? vLook.z : vLook.w ) ) );
	float bite = ${f1(NICK.deep)} * ${over(NICK.over, 'run.r')} * ( 0.45 + 1.1 * run.b );
	float broken = w < 0.0 ? ( 1.0 - smoothstep( bite - soft, bite + soft, d ) ) * step( 0.5, bite ) : 0.0;
	float lip = w < 0.0 ? ( 1.0 - smoothstep( 0.0, - w, d - bite ) ) * ( 1.0 - broken ) : 0.0;
	// The lit desk's light on the stone here: brightest by the desk, falling with how far this is from under its
	// top, and gone before the picture's edges.
	vec2 u = abs( p ) - vec2( ${f1(DESK.W / 2)}, ${f1(DESK.D / 2)} );
	float clear = length( max( u, 0.0 ) ) + min( max( u.x, u.y ), 0.0 );
	float reach = mix( 1.0 / ( 1.0 + sq( clear / ${f1(LAMP.far)} ) ), 1.0 / ( 1.0 + sq( clear / ${f1(LAMP.near)} ) ), ${f4(LAMP.core)} );
	float edge = ${over(EDGE.left, 'q.x')} * ${over(EDGE.right, '1.0 - q.x')} * ${over(EDGE.foot, '1.0 - q.y')} * ${over(EDGE.head, 'q.y')};
	float lamp = uLamp * reach * edge * keep * look * stone;
	// The PC's glow, which a block of the kerb takes where it stands in it, with a little of its own mottle. On the
	// floor it is the PC's own to lay.
	float glow = uPc * edge * keep * stone * ( ${f4(1 - WORN / 2)} + ${f4(WORN)} * n.r );
	float cover = keep * ${f4(JOINT.dark)} * ( 1.0 - stone );
	if ( kind < 0.5 ) {
		// The floor: under the top it is the plain floor's, and a side of a slab that is turned to the desk has a lit edge.
		lamp *= ${f4(TAKES.floor)} * smoothstep( ${f1(UNDER.from)}, ${f1(UNDER.whole)}, clear ) * ( 1.0 + ${f4(ARRIS.more)} * vLook.z * ( 1.0 - smoothstep( 0.0, ${f1(ARRIS.band)}, d - wide ) ) );
		glow = 0.0;
	} else if ( kind < 1.5 ) {
		// A block's top hides a share of what lies behind it. It is lit more along its edges, and dim and dark where an
		// edge is broken away. It takes the PC's glow as the floor behind it in the picture does, so the glow runs on
		// over the kerb as it runs over the floor.
		lamp *= ${f4(TAKES.top)} * ( 1.0 + mix( ${f4(LIP.more)}, ${f4(ARRIS.more)}, vLook.z ) * lip ) * mix( 1.0, ${f4(LIP.chip)}, broken );
		glow *= pool( behind ) * mix( 1.0, ${f4(LIP.chip)}, broken );
		cover += keep * stone * mix( vLook.w, ${f4(NICK.dark)}, broken );
	} else {
		// A block's side hides what lies behind it. One turned to the desk is lit, and takes the PC's glow as the floor
		// at its foot does. One turned to the drop is lit along its top only.
		float low = vLook.z * bite * ${f4(NICK.drop)}, under = max( vFace.z - low, 0.0 );
		lamp *= mix( ${f4(TAKES.away)} * exp( - under / ${f1(LIP.fall)} ), ${f4(TAKES.toward)} * ( 0.72 + 0.28 * exp( - under / 60.0 ) ), vLook.w ) * mix( 1.0, ${f4(LIP.chip)}, step( vFace.z, low ) * step( 0.5, low ) );
		glow *= vLook.w * pool( p );
		cover = keep;
	}
	gl_FragColor = vec4( ${v3(LAMP.tone.map((c) => c * LAMP.power))} * lamp + ${v3(glowTone)} * glow, cover );
}`,
    ...DRAWN,
  });
  m.name = 'desk-ledge';
  return m;
}

// The drop's program. The drop writes no light: only how much of the plain floor behind it is taken away. So it
// reads no stone and no dial, and a pixel of it costs next to nothing.
function cover(): THREE.ShaderMaterial {
  const m = new THREE.ShaderMaterial({
    vertexShader: CORNERS,
    fragmentShader: `varying vec4 vLook;
varying vec3 vClip;
void main() {
	float tone = vLook.y;
${KEPT}
	gl_FragColor = vec4( 0.0, 0.0, 0.0, keep * tone );
}`,
    ...DRAWN,
  });
  m.name = 'desk-ledge-drop';
  return m;
}

export const build: PartFactory = () => {
  const map = grain(), U = { uLamp: { value: 0 }, uPc: { value: 0 }, uGrain: { value: map as THREE.Texture } };
  const stone = material(U), bare = cover();
  // Nearest first: the kerb, the drop, the floor. All three after the plain floor and before everything else that is
  // not solid, and each after the one before it.
  const laid: [(f: Faces) => void, THREE.ShaderMaterial][] = [[kerb, stone], [drop, bare], [floor, stone]];
  const group = new THREE.Group();
  const meshes = laid.map(([lay, m], i) => {
    const f = new Faces();
    lay(f);
    const mesh = new THREE.Mesh(f.geometry(), m);
    mesh.renderOrder = -0.5 + i / 100;
    mesh.userData.noWire = true;
    mesh.userData.noAO = true;
    group.add(mesh);
    return mesh;
  });
  return {
    group,
    alone: { at: [300, FL, 0], r: 2400 },
    // It follows the lamp and the PC, and asks for no frame of its own.
    update(s) {
      U.uLamp.value = s.lights.lamp;
      U.uPc.value = Math.max(0, Math.min(1, s.lights.pc));
      return false;
    },
    dispose() { map.dispose(); for (const mesh of meshes) mesh.geometry.dispose(); stone.dispose(); bare.dispose(); },
  };
};
