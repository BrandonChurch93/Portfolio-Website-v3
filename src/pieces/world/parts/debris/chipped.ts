import { slice } from '../../../../world/build';

// The largest pieces of what broke away, in the new look whole (isNewLook in ../../layout.ts): the list's 134, a
// piece of the plan of Nov 28. The amounts were set by trial, not by him. The plan names one ruling for it: picture 9
// set these pieces' darkness. So nothing here makes a piece lighter or darker as a whole: a flake leans the light on
// a place and gives it a tone to either side of the one it had, and the grain (./shaders.ts, FINE) swings about the
// tone a place has.
//
// A great piece's faces are flat planes that meet along straight edges. Here its sharp edges are chipped, in light
// and shade alone. Along such an edge flakes of the stone have come away: each is a small rounded scar, a bite out of
// the edge, deepest near its middle and run out to nothing at its two ends, lit as a scooped hollow that leans toward
// the edge. They differ in width and depth, smaller ones lie between the larger, and some stretches of an edge have
// none. The shader draws them (FINE in ./shaders.ts), and for that it must know, at any place on a face, how far the
// nearest sharp edge is. So each triangle of such a piece is laid with three vertices of its own, and each vertex
// carries how far it is from each side of its triangle and which of the three sides are sharp edges: across a
// triangle that is exact, with no texture and no search.
//
// What it does not do: no stone is moved and no piece changes its shape. A flake is light and shade on a face, so it
// is seen only on a face turned toward the visitor. Where a lit face ends against the dark, a flake in shade reads as
// a bite out of that edge; where a dark face ends against the dark, the outline is as straight as it was.
export const CHIPS = {
  // Which pieces: a great piece whose largest half extent is this many units or more. Nine of the twenty two great
  // pieces are (the ninth is 74.0 and the tenth 69.8, so this sits clear of both), picture 9's two boulders among
  // them.
  big: 72,
  // An edge is sharp where its two faces meet at more than this many degrees, bending outward.
  sharp: 30,
  // A sliver of a triangle that lies along a sharp edge would hide the edge from the face behind it: where a
  // triangle on a sharp edge is narrower than `thin` units, its side within `near` units of that edge counts as the
  // edge for the triangle across it, and so on for this many slivers.
  thin: 1,
  near: 1,
  slivers: 2,
  // The flakes. An edge is dealt into stretches this many units long, which wander by `drift` stretches along it;
  // this share of the stretches have no flake; the deepest flake reaches this share of a stretch into the face.
  cell: 18,
  drift: 1.5,
  none: 0.25,
  deep: 1,
  // A flake is a rounded bite and not a tooth: a row of pointed flakes, one to a stretch, each as wide as its
  // stretch and as deep on both faces of the edge, read as a saw's edge. A flake takes between these two shares of
  // its stretch's length, anywhere inside it, and a narrower one is shallower by as much; of flakes as wide, the
  // shallowest is `least` as deep as the deepest, and most are shallow. A flake lies more on one of its edge's two
  // faces: on the other it may be as little as `side` as deep. Between the flakes lies a second, smaller set: its
  // stretches are `small[0]` as long and its flakes `small[1]` as deep. And an edge is battered in places and whole
  // in others: the share with no flake rises and falls along it by up to half of `battered`.
  wide: [0.35, 1] as const,
  least: 0.35,
  side: 0.15,
  small: [0.37, 0.4] as const,
  battered: 1.2,
  // A flake leans the light this far toward the edge, and at its two ends toward its own middle by up to this share
  // of that, as a scooped scar does; its tone lies to either side of the face's, as often lighter as darker, by up
  // to half this share each way; and it is gone within this many units of a side of its triangle that is not a
  // sharp edge, so no flake is cut off where two triangles of one face meet.
  tilt: 3,
  lean: 0.6,
  tone: 0.6,
  corner: 2.5,
  // A flake too small to see is not drawn. All of them fade out as a pixel grows from the first to the second of
  // `fade`, as shares of half the deepest flake's reach into the face; and a flake less than `hair` pixels deep
  // fades to nothing.
  fade: [0.25, 0.5] as const,
  hair: 2,
  // Which of its edge's two faces a flake lies more on is dealt from a number of its own, from 0 to 1: under the
  // first of `faces` it has its whole depth on the one face and `side` of it on the other, over the second the
  // other way round, and between the two it is part way on both.
  faces: [0.25, 0.75] as const,
  // The wander of the stretches, and the rise and fall of the share with no flake, change over this many units.
  swell: 40,
  // What a stretch's own numbers are dealt from: its depth, its width, where in the stretch it lies, its tone and
  // its face; then what sets the smaller set apart from the larger, and the wander from the stone's own patterns.
  // Any numbers serve, as long as no two are the same.
  seeds: { depth: 57.3, width: 113.9, place: 201.7, tone: 305.1, face: 411.3, small: 31.7, wander: 2.2 },
  // The distances are stored in steps of this share of a unit (16 bits: up to 1,023 units).
  steps: 64,
} as const;

// The rest of the finer grain's numbers (FINE in ./shaders.ts; its size, swing of tone and relief are LOOK.fine in
// ../debris.ts). A grain is gone where a pixel covers it: it fades out as a pixel grows from the first to the second
// of `gone`, as shares of a grain's size. The grain is two sizes laid together, the smaller named first: `share` is
// how much of the swing of tone each gives (a size swings half its share to either side of the tone a place has, so
// the two together swing the whole of LOOK.fine.tone at most), `slope` how much of the relief each gives, and
// `seeds` what sets the two patterns apart from each other and from the stone's own.
export const GRAIN = {
  gone: [0.3, 0.6] as const,
  share: [1.2, 0.8] as const,
  slope: [0.6, 0.4] as const,
  seeds: [9.7, 3.3] as const,
} as const;

// A model as the page lays it: for each vertex its place in units, its normal (as stored, four to a vertex), its
// stored light and its bounce, and the triangles.
export interface Model { pos: Float32Array; nor: Int16Array; light: Uint8Array; bounce: Uint8Array; index: Uint32Array }
// The same with each triangle's vertices its own, and for each vertex: how far it is from the side across from each
// of its triangle's three vertices, in steps, and which of those sides are sharp edges (1, 2 and 4, added).
export interface Laid extends Model { edge: Uint16Array }

// The model laid triangle by triangle, each vertex knowing its triangle's sharp edges.
export async function apart(m: Model): Promise<Laid> {
  const C = CHIPS, V = m.pos.length / 3, T = m.index.length / 3, ix = m.index, P = m.pos;
  // Vertices at one point are one spot: an edge is found by its two spots.
  const spot = new Uint32Array(V), seen = new Map<string, number>();
  for (let i = 0; i < V; i++) {
    const k = `${P[i * 3]},${P[i * 3 + 1]},${P[i * 3 + 2]}`;
    let s = seen.get(k);
    if (s === undefined) { s = seen.size; seen.set(k, s); }
    spot[i] = s;
    if (i % 4000 === 3999) await slice();
  }
  const spots = seen.size;
  // Each triangle: the way its face looks, which is the way its stored normals do; how far each vertex is from the
  // side across from it (side k is the one across from vertex k); and the triangle across each side.
  const fn = new Float64Array(T * 3), high = new Float64Array(T * 3), across = new Int32Array(T * 3).fill(-1), sharp = new Uint8Array(T * 3), edges = new Map<number, number[]>();
  for (let t = 0; t < T; t++) {
    const a = ix[t * 3] * 3, b = ix[t * 3 + 1] * 3, c = ix[t * 3 + 2] * 3;
    const ux = P[b] - P[a], uy = P[b + 1] - P[a + 1], uz = P[b + 2] - P[a + 2], vx = P[c] - P[a], vy = P[c + 1] - P[a + 1], vz = P[c + 2] - P[a + 2];
    const nx = uy * vz - uz * vy, ny = uz * vx - ux * vz, nz = ux * vy - uy * vx, area = Math.hypot(nx, ny, nz);
    if (area < 1e-9) continue;
    let sx = 0, sy = 0, sz = 0;
    for (let k = 0; k < 3; k++) { const j = ix[t * 3 + k] * 4; sx += m.nor[j]; sy += m.nor[j + 1]; sz += m.nor[j + 2]; }
    const way = nx * sx + ny * sy + nz * sz < 0 ? -1 : 1;
    fn[t * 3] = (nx * way) / area; fn[t * 3 + 1] = (ny * way) / area; fn[t * 3 + 2] = (nz * way) / area;
    high[t * 3] = area / Math.max(Math.hypot(P[c] - P[b], P[c + 1] - P[b + 1], P[c + 2] - P[b + 2]), 1e-12);
    high[t * 3 + 1] = area / Math.max(Math.hypot(vx, vy, vz), 1e-12);
    high[t * 3 + 2] = area / Math.max(Math.hypot(ux, uy, uz), 1e-12);
    for (let k = 0; k < 3; k++) {
      const p = spot[ix[t * 3 + ((k + 1) % 3)]], q = spot[ix[t * 3 + ((k + 2) % 3)]];
      if (p === q) continue;
      const key = Math.min(p, q) * spots + Math.max(p, q), list = edges.get(key);
      if (list) list.push(t * 3 + k); else edges.set(key, [t * 3 + k]);
    }
    if (t % 4000 === 3999) await slice();
  }
  // The sharp edges: where exactly two triangles meet, at more than the angle, bending outward.
  const cosMost = Math.cos((C.sharp * Math.PI) / 180);
  for (const list of edges.values()) {
    if (list.length !== 2) continue;
    const s1 = list[0], s2 = list[1], t1 = Math.floor(s1 / 3), t2 = Math.floor(s2 / 3), n1 = t1 * 3, n2 = t2 * 3;
    across[s1] = t2; across[s2] = t1;
    if (fn[n1] * fn[n2] + fn[n1 + 1] * fn[n2 + 1] + fn[n1 + 2] * fn[n2 + 2] > cosMost) continue;
    // Outward: the far corner of the second triangle lies under the plane of the first.
    const far = ix[s2] * 3, on = ix[n1 + ((s1 % 3) + 1) % 3] * 3;
    if ((P[far] - P[on]) * fn[n1] + (P[far + 1] - P[on + 1]) * fn[n1 + 1] + (P[far + 2] - P[on + 2]) * fn[n1 + 2] > -1e-6) continue;
    sharp[s1] = sharp[s2] = 1;
  }
  // The slivers along a sharp edge are stepped over.
  const at = (t: number, k: number): [number, number, number] => { const i = ix[t * 3 + k] * 3; return [P[i], P[i + 1], P[i + 2]]; };
  const off = (p: readonly number[], a: readonly number[], b: readonly number[]): number => {
    const ex = b[0] - a[0], ey = b[1] - a[1], ez = b[2] - a[2];
    const f = Math.min(1, Math.max(0, ((p[0] - a[0]) * ex + (p[1] - a[1]) * ey + (p[2] - a[2]) * ez) / Math.max(ex * ex + ey * ey + ez * ez, 1e-12)));
    return Math.hypot(p[0] - a[0] - ex * f, p[1] - a[1] - ey * f, p[2] - a[2] - ez * f);
  };
  for (let round = 0; round < C.slivers; round++) {
    const more: number[] = [];
    for (let t = 0; t < T; t++) {
      const n = t * 3;
      if (!(sharp[n] || sharp[n + 1] || sharp[n + 2]) || Math.min(high[n], high[n + 1], high[n + 2]) >= C.thin) continue;
      const lines: [readonly number[], readonly number[]][] = [];
      for (let k = 0; k < 3; k++) if (sharp[n + k]) lines.push([at(t, (k + 1) % 3), at(t, (k + 2) % 3)]);
      for (let k = 0; k < 3; k++) {
        const u = across[n + k];
        if (sharp[n + k] || u < 0) continue;
        const a = at(t, (k + 1) % 3), b = at(t, (k + 2) % 3), mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2, (a[2] + b[2]) / 2];
        const away = Math.max(...[a, b, mid].map((p) => Math.min(...lines.map(([s0, s1]) => off(p, s0, s1)))));
        if (away >= C.near) continue;
        for (let j = 0; j < 3; j++) if (across[u * 3 + j] === t && !sharp[u * 3 + j]) more.push(u * 3 + j);
      }
    }
    for (const s of more) sharp[s] = 1;
    await slice();
  }
  // Laid apart: three vertices to a triangle, each as its own vertex was.
  const pos = new Float32Array(T * 9), nor = new Int16Array(T * 12), light = new Uint8Array(T * 12), bounce = new Uint8Array(T * 12), edge = new Uint16Array(T * 12), index = new Uint32Array(T * 3);
  for (let t = 0; t < T; t++) {
    const n = t * 3, which = sharp[n] | (sharp[n + 1] << 1) | (sharp[n + 2] << 2);
    for (let k = 0; k < 3; k++) {
      const i = ix[n + k], o = n + k;
      pos.set(P.subarray(i * 3, i * 3 + 3), o * 3);
      nor.set(m.nor.subarray(i * 4, i * 4 + 4), o * 4);
      light.set(m.light.subarray(i * 4, i * 4 + 4), o * 4);
      bounce.set(m.bounce.subarray(i * 4, i * 4 + 4), o * 4);
      edge[o * 4 + k] = Math.min(65535, Math.round(high[n + k] * C.steps));
      edge[o * 4 + 3] = which;
      index[o] = o;
    }
    if (t % 4000 === 3999) await slice();
  }
  return { pos, nor, light, bounce, index, edge };
}
