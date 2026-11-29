// The spire (src/pieces/world/parts/spire.ts), made ahead and shipped: public/world/spire.bin, its geometry and
// baked light, and public/world/spire-windows.png, the state of every window.
//
//   node scripts/world/parts/spire/make.mjs [--draft]
//
// The tallest thing in the world, on the hero's center line, straight under his name: picture 9's slender rocket.
// One taper from a broad foot to a needle, made of upright fins of warm granite that run the whole height from the
// podium. In plan each fin is a block at a corner of the tower, and each ring of four stands outside the last,
// lower, so the tower narrows as each ring ends: a ring ends in a crisp shoulder of three facets that climbs in to
// the fins inside it, never a flat ledge, with a turned gold finial on its front bevels. Every outer corner is cut
// by a broad bevel turned toward the moon, which is behind the world and to the right, so the moon lays a band of
// light down the right side of the tower from its foot to its needle and the left is in shade. The fronts are
// fluted, with a belt every so often, and the fins of the two inner rings carry a slot of windows. The shaft at the
// middle carries a strip of lit windows from the podium, its rhythm changing at every shoulder; over the last ring
// of fins it rises in tiers, each set in by a sloped ledge that takes the moon, through the ring, and draws itself
// thin in one long line as a flèche, set in again and again, with slits of light, to the needle. Round the shaft
// hangs one broad flat ring of polished gold, tilted as Saturn's is, with a rolled bead round its outer edge, a lip
// round its inner one, and grooves round its faces. The podium and the court are round 1's, its lobby lit.
import { pack } from '../../lib/pack.mjs';
import { png } from '../../lib/png.mjs';
import { webp } from '../../maps.mjs';
import { bake } from '../../lib/bake.mjs';
import { any as anyHit, build as buildBvh } from '../../lib/bvh.mjs';
import * as THREE from 'three';
import { L, P, light, linear, storeBounce } from '../../lib/plan.mjs';
import { Kit, chamfered, face, on } from './kit.mjs';
import { Windows } from './windows.mjs';
import { STONES } from '../../../../src/pieces/world/parts/spire/stones.ts';

const draft = process.argv.includes('--draft');
const began = performance.now();
const { tall: TALL, ring: RING } = L.SPIRE;

// How the stone is laid, which the stone's material reads: dark granite in courses, the podium's channelled
// granite, the court's paving laid in rings, and pale limestone trim.
const LAY = { granite: 0, rusticated: 1, court: 2, trim: 3 };
const mixed = (a, b, k, s) => linear(a).map((v, i) => (v + (linear(b)[i] - v) * k) * s);
const ALBEDO = Object.fromEntries(Object.entries(STONES).map(([k, v]) => [k, mixed(...v)]));

// The design, in units, y up from the ground under the spire. Where each ring of fins ends, and how far out it
// stands, were read off picture 9 (fromPicture in the layout).
const S = {
  // The court's edge: a nosing (where it stands in, and how tall its riser is, which holds the lit kerb), then a
  // sloped plinth down to its foot (how far out, how high). Steps were drawn here, but seen so nearly edge on each
  // tread was a sliver under a pixel and the flight came out as a dashed line.
  court: { r: L.COURT, top: 1.8, nose: [L.COURT - 3.6, 0.25], foot: [L.COURT, 0.9], under: -1.8 },
  podium: { w: 54, c: 5, y0: -1, y1: 40.5, portals: { main: 4.4, side: [10.6, 16.0] }, cornice: [[40.5, 41.4, 0.8], [41.4, 42.4, 1.5]], parapet: [42.4, 44.6], frieze: [37.6, 39.8] },
  buttress: { at: 25.5, tiers: [[8, -1, 20.5], [6.6, 21.8, 32.2], [5.4, 33.4, 44.2]], finial: 1.05 },
  // Where every fin and the shaft rise from, inside the podium.
  foot: 40,
  // The shaft: how far out its faces are up to the plaque over the last ring of fins (to). Above it the tower draws
  // itself thin to the needle in one long line, as picture 9's does: tiers, each set in a little from the one under
  // it, so that every set back takes the moon on its top (each: where it begins, how far out its faces are, how
  // wide either side of the middle its strip of windows is, and its columns and floors), and then the flèche.
  shaft: { R: 10, to: 166.6, tiers: [{ y: 166.6, R: 9.2, half: 4.1, floor: 2.05 }, { y: 180.5, R: 8.4, half: 3.5, floor: 2.0 }, { y: 192.5, R: 7.6, half: 2.9, floor: 1.95 }], top: 202.5, rise: 1.0, lintel: 1.4 },
  // The flèche: a four faced point of the same granite with its corners bevelled, from the last tier (from, how
  // far out) to the needle (to, end), bowed out (a power under one) so it draws itself thinner and thinner as it
  // rises, as the picture's does. Every so often (every) it is set in a little more (step), and in its front a slit
  // of light runs up each stretch between (how wide either side of the middle, how deep, how far it stops short of
  // each set back).
  fleche: { from: 203.3, R: 6.9, to: 236.5, end: 0.95, bow: 0.74, every: 5.6, step: 0.32, slit: [0.42, 0.55, 1.1], slits: 4 },
  // The lamps in the flèche's slits: how bright, and how pale, as a window's are.
  lamp: [0.95, 0.6],
  // The lobby behind the portals' glass: how bright, and how pale.
  lobby: [0.9, 0.3],
  // The rings of fins, inside out: how far out each stands (R), where its fin begins inside (e: its plan is the
  // square from e to R at each corner), where it ends (top: the top of its shoulder), and its finials' size.
  rings: [
    { R: 16, e: 8, top: 165, finial: 1.9 },
    { R: 21, e: 13.5, top: 117.5, finial: 1.7 },
    { R: 24.5, e: 19, top: 81.5, finial: 1.5 },
  ],
  // A fin's shape in plan. Its outer corner is cut by a broad bevel the view sees (bevel: how far across it is as
  // seen, slope: how far it is turned from the front, in degrees), so the moon behind the world and to the right
  // lays a band of light down the right side of the tower, joined to the face, and the left is in shade. Then the
  // splay of its inner face (how far across), the small round of the edges either side of the strip of windows,
  // the chamfer at its back. Each shoulder is a crisp slope of three facets, each turned so far in from upright, in
  // degrees, and taking such a share of the way in.
  fin: { bevel: 2.7, slope: 52, arris: 0.12, splay: 1.0, edge: 0.45, back: 0.8, facets: [[14, 0.2], [36, 0.35], [62, 0.45]] },
  // The shaft's own strip, at the middle of its front: how wide either side of the middle, how deep, and between
  // each plaque of bronze and gold, its columns and its floors.
  // Each run is its own design, as each stage of a real tower is let to its own tenants: its panes across (cols),
  // how many to a bay between two mullions (pair), its floor, every how many floors a deep spandrel of granite runs
  // across it (every), and which panes across are blind, louvred bronze (blind).
  strip: { half: 4.8, deep: 1.0, plaque: 3.2, runs: [{ cols: 9, pair: 3, floor: 2.15, every: 4, blind: [] }, { cols: 10, pair: 2, floor: 2.05, every: 3, blind: [0, 9] }, { cols: 6, pair: 1, floor: 2.6, every: 2, blind: [] }] },
  // The tiers' strips over the ring, the same way, one to a tier.
  tierStrips: [{ cols: 6, pair: 3, every: 3, blind: [] }, { cols: 5, pair: 1, every: 2, blind: [0, 4] }, { cols: 2, pair: 2, every: 0, blind: [] }],
  // The spandrel: how tall, and how far out from the glass toward the face of the notch.
  spandrel: [0.75, 0.8],
  // A slot of windows up the front of each fin of the two inner rings, at the inner side of its face, with a
  // fluted pier between it and the bevel: how wide, how deep, where it begins and how far under the shoulder it ends,
  // and every how many floors a spandrel of granite parts it, so it is lit a group of floors at a time.
  slot: { wide: 1.8, deep: 0.8, from: 46, under: 3.2, floor: 2.1, cols: 1, rings: 2, every: 4 },
  // The bronze mullions between the columns, how wide, and how far each stands out of the glass: deep enough to
  // throw a shadow across the pane under the night's light from above.
  mullion: { wide: 0.32, out: 0.55 },
  // The band of gold round each fin where its shoulder begins: how far it stands out and how tall it is.
  collar: { out: 0.22, tall: 0.75 },
  // The ring: a heavy flat band whose middle is RING.r out, as picture 9's is: a flat top, an outer and an inner face
  // the height of the band. Its section, out from that middle and up from it: where its outer and inner faces stand,
  // half its height, the round of its four arrises, how much its top is crowned (its underside half that), and a
  // small rolled bead round the middle of its outer face (its radius, and how far it stands out). The file holds only
  // a hull round it, the section grown by `hull` on every side: the ring's material finds the band itself inside the
  // hull for each pixel, so its outline gets the true share of every pixel it covers, the pixels just outside it too,
  // and its curves, crown and bead are exact and never facets. The section goes to the material with the file.
  // A blade and not a tube: the band is about as heavy as picture 9's, about five units through its front arc as
  // seen, so it is thinned from inside and its ends stay on the picture's lines.
  ring: { out: 3.1, in: -6.0, half: 0.9, arris: 0.6, crown: 0.35, bead: [0.24, 0.16], hull: 0.9, segs: draft ? 96 : 160 },
};
const RINGS = [{ R: S.shaft.R, e: 0, top: S.shaft.to }, ...S.rings];
// Where a ring's shoulder begins: it climbs in by its facets from upright at R, ending just inside the faces of the
// ring within at the ring's top.
const shoulderOf = (k) => {
  const r = S.rings[k], to = RINGS[k].R - 0.4, way = r.R - to;
  const rise = S.fin.facets.reduce((s, [deg, share]) => s + (share * way) / Math.tan(deg * L.D2R), 0);
  return { from: r.top - rise, to, way };
};
S.rings.forEach((r, k) => Object.assign(r, { shoulder: shoulderOf(k) }));

const win = new Windows(4127);
// The stone's numbers: where a place is along its face and up it (or across and along, on a face that looks up or
// down), how the stone is laid, and on a face that is fluted, how many flutes in from its inner edge it is (-1
// elsewhere). The flutes are drawn by the material, so many as fit the face whole, each about FLUTE across.
const FLUTE = 1.25;
// And, fifth, how far up its stage a place is, 0 at its foot and 1 under the ledge it ends at (the stage a tag
// names: { stage: [from, to] }), which the material lets the night's light fall up by. A face that looks up, or
// one with no stage, is taken as near the top of one.
const UNSTAGED = 0.8;
const kit = new Kit({
  stone: {
    width: 5, attr: (p, n, tag) => {
      if (Math.abs(n[1]) > 0.7) return [p[0], p[2], tag?.lay ?? 0, -1, 1];
      const tx = n[2], tz = -n[0], l = Math.hypot(tx, tz) || 1, [a, b] = tag?.flute ?? [0, -1], x = Math.abs(p[0]);
      const per = (b - a) / Math.max(1, Math.round((b - a) / FLUTE)), flute = b > a && x > a - 1e-3 && x < b + 1e-3 ? (x - a) / per : -1;
      const st = tag?.stage, up = st ? Math.min(1, Math.max(0, (p[1] - st[0]) / Math.max(1e-3, st[1] - st[0]))) : UNSTAGED;
      return [(p[0] * tx + p[2] * tz) / l, p[1], tag?.lay === LAY.court ? LAY.trim : tag?.lay ?? 0, flute, up];
    },
  },
  bay: {
    width: 4, attr: (p, n, tag) => {
      if (!tag || tag.plain) return [0, 0, 0, 0];
      const s = (p[0] - tag.o[0]) * tag.T[0] + (p[2] - tag.o[2]) * tag.T[2], t = p[1] - tag.y0;
      if (tag.door) return [s / tag.door, t / tag.ch, -tag.door, tag.ch];
      if (tag.louvre) return [s, t / tag.louvre, 0, -tag.louvre];
      return [tag.c0 + s / tag.cw, tag.r0 + t / tag.ch, tag.cw, tag.ch];
    },
  },
  // Gold: where a place is across a panel of flutes, in flutes, and 1; or on the ring, its radius, 2, and how far
  // round.
  gold: {
    width: 3, attr: (p, n, tag) => {
      if (tag?.flute) return [((p[0] - tag.o[0]) * tag.T[0] + (p[2] - tag.o[2]) * tag.T[2]) / tag.flute, 1, 0];
      if (tag?.ring) return [tag.r, 2, tag.round];
      if (tag?.mast) return [0, 0, 1];
      return [0, 0, 0];
    },
  },
});
// Each stage of the tower is its own tone of the granite, carried with its lay as a fraction the stone reads (how
// much lighter or darker): the shaft and what rises from it paler as they rise, the fins darker the further out.
const STAGE = { shaft: 0.12, tiers: 0.17, fleche: 0.22, rings: [0.03, -0.05, -0.12] };
const granite = (tone = 0, stage) => ({ lay: LAY.granite + tone, stage });
const PLAIN = { plain: true }, GRANITE = granite(), TRIM = { lay: LAY.trim }, RUST = { lay: LAY.rusticated };
const fluted = (a, b, tone = 0, stage) => ({ lay: LAY.granite + tone, flute: [a, b], stage });
const E = draft ? 5 : 2.2;
// Faces the view sees are cut finely, so their stored light varies across them; the rest coarsely.
const seen = (n) => (n[2] > 0.15 || n[1] > 0.4 ? E : E * 6);
const square = (x, z, w, c = w * 0.2) => chamfered(w, w, c).map(([a, b]) => [x + a, z + b]);
const corners = [[1, 1], [-1, 1], [1, -1], [-1, -1]];

// ---------------------------------------------------------------------------------------------------------------
// Plans. An outline is a list of corners [x, z, radius]: a corner with a radius is rounded by an arc of ARC
// pieces whose inner points are smooth. Every corner gives the same number of points whatever its radius, so the
// plans of one solid can be lofted into one another; a radius of 0 puts them all on the corner.
const ARC = 3;
function outline(cs) {
  const pts = [], round = [], n = cs.length;
  for (let i = 0; i < n; i++) {
    const [x, z, r] = cs[i], [px, pz] = cs[(i - 1 + n) % n], [nx, nz] = cs[(i + 1) % n];
    const a = [px - x, pz - z], b = [nx - x, nz - z], la = Math.hypot(...a), lb = Math.hypot(...b);
    const ang = la > 1e-6 && lb > 1e-6 ? Math.acos(Math.max(-1, Math.min(1, (a[0] * b[0] + a[1] * b[1]) / (la * lb)))) : Math.PI;
    if (!(r > 1e-4) || ang > Math.PI - 1e-3 || ang < 1e-3) { for (let k = 0; k <= ARC; k++) { pts.push([x, z]); round.push(false); } continue; }
    const t = Math.min(r / Math.tan(ang / 2), 0.49 * la, 0.49 * lb), rr = t * Math.tan(ang / 2);
    const ua = [a[0] / la, a[1] / la], ub = [b[0] / lb, b[1] / lb], T1 = [x + ua[0] * t, z + ua[1] * t], T2 = [x + ub[0] * t, z + ub[1] * t];
    const bis = [ua[0] + ub[0], ua[1] + ub[1]], lbis = Math.hypot(...bis), cd = rr / Math.sin(ang / 2), C = [x + (bis[0] / lbis) * cd, z + (bis[1] / lbis) * cd];
    let a0 = Math.atan2(T1[1] - C[1], T1[0] - C[0]), a1 = Math.atan2(T2[1] - C[1], T2[0] - C[0]);
    let d = a1 - a0;
    while (d > Math.PI) d -= 2 * Math.PI;
    while (d < -Math.PI) d += 2 * Math.PI;
    for (let k = 0; k <= ARC; k++) { const q = a0 + (d * k) / ARC; pts.push([C[0] + rr * Math.cos(q), C[1] + rr * Math.sin(q)]); round.push(k > 0 && k < ARC); }
  }
  return { pts, round };
}
const mirror = (cs, sx, sz) => cs.map(([x, z, r]) => [sx * x, sz * z, r]);

// The bevel of an outer corner where a face stands R out and has `room` across it: how far across it is as seen
// (b), how far back it goes (d), and which way its face looks in plan (n, outward, in the quadrant +x +z).
function bevelOf(room, depth) {
  const f = S.fin, b = Math.max(0.05, Math.min(f.bevel, room * 0.62)), d = Math.max(0.05, Math.min(b * Math.tan(f.slope * L.D2R), depth));
  const l = Math.hypot(b, d);
  return { b, d, n: [d / l, b / l], arris: Math.min(f.arris, b * 0.2, d * 0.2) };
}

// A fin of ring k at one corner, at a height where it stands R out: its plan in the quadrant (sx, sz). Its outer
// corner is cut by the bevel; its inner face is splayed toward the view, from where it leaves the ring within (zIn)
// to its front, with its edge rounded; its back corner is chamfered. A fin with a slot ({ a, b, deep }: from and to
// across, how deep) has it let into its front; where the slot is shut (deep 0) its points lie on the face, so every
// plan of a fin has as many points.
function finPlan(k, R, sx, sz, slot) {
  const f = S.fin, e = RINGS[k].e, inner = RINGS[k - 1]?.R ?? 0, zIn = Math.min(inner - 0.2, R - 0.3), sp = Math.min(f.splay, (R - e) * 0.4);
  const v = bevelOf(R - e - sp, R - e - f.back - 0.1);
  const lo = e + sp, hi = Math.max(lo, R - v.b), cut = [];
  if (slot) {
    const a = Math.min(hi, Math.max(lo, slot.a)), b = Math.min(hi, Math.max(a, slot.b)), dp = slot.deep;
    cut.push([b, R, 0], [b, R - dp, 0], [a, R - dp, 0], [a, R, 0]);
  }
  const cs = [[e, e, 0], [R - f.back, e, 0], [R, e + f.back, 0], [R, R - v.d, v.arris], [R - v.b, R, v.arris], ...cut, [lo, R, sx > 0 ? 0 : Math.min(f.edge, sp * 0.5)], [e, zIn, 0]];
  return outline(mirror(cs, sx, sz));
}

// The shaft's plan where it stands R out: a square, its two front corners cut by the bevel and its back corners
// chamfered, with a strip let into the middle of its front (half across, deep).
function shaftPlan(R, half, deep) {
  const v = bevelOf(R - half - 0.4, R * 0.6), c = R * 0.15, h = Math.min(half, R - v.b - 0.3), edge = deep > 0.05 ? Math.min(S.fin.edge, deep * 0.6) : 0;
  const cs = [[R, -R, c], [R, R - v.d, v.arris], [R - v.b, R, v.arris], [h, R, 0], [h, R - deep, 0], [-h, R - deep, 0], [-h, R, edge], [-(R - v.b), R, v.arris], [-R, R - v.d, v.arris], [-R, -R, c]];
  return outline(cs);
}

// Rings of a plan up a height, for a loft: a list of [y, plan, tag, crease].
function lofted(layer, list, o = {}) {
  // A point is smooth only where it is on a curve in every plan: a corner rounded in one plan may be shut to a
  // point in another, and a point between two faces of no length has no normal of its own.
  const rings = list.map(([y, plan, tag, crease]) => ({ y, poly: plan.pts, tag, crease }));
  kit.loft(layer, rings, { round: list[0][1].round.map((r, i) => list.every(([, plan]) => plan.round[i])), edge: seen, ...o });
}

// A shoulder's heights and how far out it is at each: from upright at R, facet by facet, ending just inside the
// ring within. Every turn between facets is a crease.
function sweep(k) {
  const r = S.rings[k], s = r.shoulder, out = [[s.from, r.R]];
  let y = s.from, R = r.R;
  for (const [deg, share] of S.fin.facets) { R -= share * s.way; y += (share * s.way) / Math.tan(deg * L.D2R); out.push([y, R]); }
  return out;
}

// ---------------------------------------------------------------------------------------------------------------
// The court: a round plaza of finer paving, with a low sloped edge under a nosing, a little proud of the ground.
{
  const C = S.court, prof = [];
  for (let r = 26; r < C.nose[0] - 0.01; r += draft ? 6 : 2.5) prof.push([r, C.top]);
  prof.push([C.nose[0], C.top, true], [C.nose[0], C.top - C.nose[1], true], [C.foot[0], C.foot[1], true], [C.foot[0], C.under, true]);
  prof.reverse();
  kit.lathe('stone', prof.map(([r, y, s]) => [r, y, s]), draft ? 64 : 160, { tag: { lay: LAY.court } });
}

// A cast gold finial on a plinth of trim, size k, as a founder makes one: a base with a cavetto under a flat ring, a
// neck, a round bulb, a crisp collar over it, and a straight spike with one small ring part way, every moulding with
// a sharp edge.
function finial(x, z, y, k, segs = draft ? 8 : 16) {
  kit.prism('stone', square(x, z, 2.0 * k, 0.4 * k), y - 0.4, y + 0.55 * k, { top: true, tag: TRIM });
  kit.prism('stone', square(x, z, 1.55 * k, 0.3 * k), y + 0.55 * k, y + 0.95 * k, { top: true, tag: TRIM });
  const prof = [[0, 0], [0.62, 0, true], [0.62, 0.16, true], [0.5, 0.2], [0.44, 0.3, true], [0.56, 0.34, true], [0.56, 0.5, true], [0.32, 0.56, true], [0.27, 0.72], [0.45, 0.86], [0.58, 1.05], [0.62, 1.3], [0.58, 1.55], [0.45, 1.74], [0.3, 1.87], [0.26, 1.94, true], [0.43, 1.97, true], [0.43, 2.13, true], [0.3, 2.17, true], [0.23, 2.24], [0.19, 2.62, true], [0.27, 2.66, true], [0.27, 2.78, true], [0.17, 2.82, true], [0.14, 3.3], [0.09, 3.95], [0.05, 4.6], [0.02, 5.1], [0, 5.25]];
  const turned = new Kit({ gold: { width: 3, attr: kit.layers.gold.attr } });
  turned.lathe('gold', prof.map(([r, h, s]) => [r * k, y + 0.95 * k + h * k, s]), segs);
  const m = turned.meshes(new THREE.Matrix4().makeTranslation(x, 0, z).toArray()).gold, G = kit.layers.gold, base = G.p.length / 3;
  for (let i = 0; i < m.positions.length; i++) { G.p.push(m.positions[i]); G.n.push(m.normals[i]); }
  for (let i = 0; i < m.attr.length; i++) G.a.push(m.attr[i]);
  for (const i of m.indices) G.i.push(i + base);
}

// How wide a reed of the frieze over the doors is: wide enough that its two sides are each a few pixels at three
// times, so the frieze is a regular reeded band there and never a barcode.
const REED = 2.0;

// The podium: two storeys of channelled granite, its front let in by a tall portal and two lesser ones, with bronze
// doors under lit transoms, tall slit windows, a frieze of gold reeds, a cornice and a parapet; a stepped buttress
// at each corner, the front two crowned by a finial.
{
  const b = S.podium, X = b.w / 2;
  const RUSTED = { ...RUST, stage: [S.court.top, b.y1] };
  kit.prism('stone', chamfered(b.w, b.w, b.c), b.y0, b.y1, { edge: E, tag: RUSTED, skip: (a, c) => a[1] === X && c[1] === X });
  const f = face([0, 0, X], [1, 0, 0], [0, 0, 1]);
  const glassIn = (cols, rows) => (g, s0, s1, t0, t1, deep) => {
    const at = win.take(cols, rows, 5 + s0), cw = (s1 - s0) / cols, ch = (t1 - t0) / rows;
    kit.patch('bay', on(g, s0, t0, deep), on(g, s1, t0, deep), on(g, s1, t1, deep), on(g, s0, t1, deep), { nu: cols, nv: rows, want: g.N, tag: { o: on(g, s0, 0, deep), T: g.T, y0: t0, c0: at.c0, r0: at.r0, cw, ch } });
    return at;
  };
  // A portal: bronze doors under a tall transom of glass, the lobby behind it lit all night, warm.
  const portal = (door, cols, rows) => (g, s0, s1, t0, t1, deep) => {
    // The doors are measured from the court they stand on: what of them is under its paving is a bronze threshold.
    const sill = S.court.top;
    kit.patch('bay', on(g, s0, t0, deep), on(g, s1, t0, deep), on(g, s1, door, deep), on(g, s0, door, deep), { nu: 2, edge: E, want: g.N, tag: { o: on(g, s0, 0, deep), T: g.T, y0: sill, door: (s1 - s0) / 2, ch: door - sill } });
    win.light(glassIn(cols, rows)(g, s0, s1, door, t1, deep), S.lobby[0], S.lobby[1]);
  };
  const open = [
    { s0: -b.portals.main, s1: b.portals.main, t0: b.y0, t1: 27.5, floor: true, steps: [{ inset: 0, depth: 0.6 }, { inset: 0.7, depth: 0.6 }, { inset: 0.55, depth: 0.6 }, { inset: 0.45, depth: 0.7 }], back: portal(10.5, 3, 7) },
    ...[-1, 1].flatMap((k) => {
      const at = (a, c) => (k < 0 ? [-c, -a] : [a, c]);
      const [p0, p1] = at(...b.portals.side), [w0, w1] = at(6.2, 7.8), [e0, e1] = at(19.2, 21.0);
      return [
        { s0: p0, s1: p1, t0: b.y0, t1: 15.5, floor: true, steps: [{ inset: 0, depth: 0.5 }, { inset: 0.5, depth: 0.5 }, { inset: 0.4, depth: 0.7 }], back: portal(8.2, 2, 3) },
        { s0: p0, s1: p1, t0: 18.6, t1: 33.4, steps: [{ inset: 0, depth: 0.4 }, { inset: 0.35, depth: 0.5 }], back: glassIn(4, 9) },
        { s0: w0, s1: w1, t0: 3.2, t1: 33.4, steps: [{ inset: 0, depth: 0.35 }, { inset: 0.25, depth: 0.45 }], back: glassIn(1, 19) },
        { s0: e0, s1: e1, t0: 3.2, t1: 33.4, steps: [{ inset: 0, depth: 0.35 }, { inset: 0.25, depth: 0.45 }], back: glassIn(1, 19) },
      ];
    }),
    { s0: -3.2, s1: 3.2, t0: 29.6, t1: 35.6, steps: [{ inset: 0, depth: 0.4 }, { inset: 0.35, depth: 0.5 }], back: glassIn(4, 4) },
  ];
  kit.wall('stone', f, -(X - b.c), X - b.c, b.y0, b.y1, open, { edge: E, tag: RUSTED });
  {
    const a = -(X - b.c) + 0.6, z = X - b.c - 0.6, fr = (z - a) / Math.round((z - a) / REED);
    kit.prism('gold', [[a, X], [z, X], [z, X + 0.22], [a, X + 0.22]], b.frieze[0], b.frieze[1], { top: true, bottom: true, edge: E, tag: { flute: fr, o: [a, 0, X], T: [1, 0, 0] } });
  }
  for (const [y0, y1, out] of b.cornice) kit.prism('stone', chamfered(b.w + 2 * out, b.w + 2 * out, b.c + out * 0.8), y0, y1, { top: true, bottom: true, edge: E, tag: GRANITE });
  kit.prism('stone', chamfered(b.w - 1, b.w - 1, b.c), b.parapet[0], b.parapet[1], { top: true, edge: E, tag: GRANITE });
  const t = S.buttress;
  for (const [sx, sz] of corners) {
    const x = sx * t.at, z = sz * t.at;
    t.tiers.forEach(([w, y0, y1], k) => {
      kit.prism('stone', square(x, z, w), y0, y1, { edge: E, tag: k === 0 ? { ...RUST, stage: [S.court.top, y1] } : granite(0, [y0, y1]) });
      const next = t.tiers[k + 1];
      if (next) kit.prism('stone', square(x, z, w + 0.3), y1, next[1], { shrink: (next[0] + 0.1) / (w + 0.3), top: true, tag: TRIM });
    });
    const top = t.tiers[t.tiers.length - 1];
    kit.prism('stone', square(x, z, top[0] + 0.6), top[2], top[2] + 0.7, { top: true, bottom: true, tag: TRIM });
    if (sz > 0) finial(x, z, top[2] + 1.1, t.finial);
  }
}

// ---------------------------------------------------------------------------------------------------------------
// The rings of fins. Each fin rises from inside the podium to where its shoulder begins, then climbs in by its
// facets to the ring within. A front fin has a band of gold round it where its shoulder begins, and a turned gold
// finial standing on its bevel.
S.rings.forEach((r, k) => {
  const ring = k + 1, sh = sweep(k), q = S.slot;
  for (const [sx, sz] of corners) {
    const sp = Math.min(S.fin.splay, (r.R - r.e) * 0.4), v = bevelOf(r.R - r.e - sp, r.R - r.e - S.fin.back - 0.1);
    const slot = k < q.rings && sz > 0 ? { a: r.e + sp + 0.35, b: r.e + sp + 0.35 + q.wide, deep: q.deep } : null, top = r.shoulder.from - q.under;
    const shut = slot && { ...slot, deep: 0 }, plan = (R, o) => finPlan(ring, R, sx, sz, o ?? (slot ? shut : undefined));
    const tone = STAGE.rings[k], up = [S.podium.parapet[1], r.shoulder.from], G = granite(tone, up), Gs = granite(tone, [r.shoulder.from, r.top]);
    const list = slot
      ? [[S.foot, plan(r.R, slot), fluted(slot.b, r.R - v.b, tone, up), false], [top, plan(r.R, slot), G, true], [top, plan(r.R), fluted(slot.b, r.R - v.b, tone, up), true]]
      : [[S.foot, plan(r.R), fluted(r.e + sp, r.R - v.b, tone, up), false]];
    sh.forEach(([y, R], i) => list.push([y, plan(R), i === 0 ? Gs : G, true]));
    lofted('stone', list);
    if (slot) {
      const f = face([sx > 0 ? slot.a : -slot.b, 0, r.R - slot.deep], [1, 0, 0], [0, 0, 1]);
      strip(f, 0, q.wide, q.from, top - 0.5, { cols: 2 * q.cols, pair: 2, floor: q.floor, every: q.every, blind: [] }, 40 + k * 4 + (sx > 0 ? 1 : 0));
    }
    if (sz > 0) {
      const c = S.collar, band = finPlan(ring, r.R + c.out, sx, sz);
      kit.loft('gold', [{ y: r.shoulder.from - c.tall, poly: band.pts }, { y: r.shoulder.from, poly: band.pts, crease: true }], { round: band.round, edge: seen, top: true, bottom: true });
      const at = [r.R - v.b / 2 - v.n[0] * 1.15 * r.finial, r.R - v.d / 2 - v.n[1] * 1.15 * r.finial];
      finial(sx * at[0], at[1], r.shoulder.from, r.finial);
    }
  }
});

// The shaft and all that rises from it, as one solid: the shaft with its strip from the podium to the plaque over
// the last ring of fins, the tiers above it, each set in by a sloped ledge that takes the moon and carrying its own
// narrower strip under a lintel, and the flèche, set in again every so often, with its slits. Every plan of it is
// the shaft's, so it is lofted whole.
const BAND_UP = 0.62;
const SHAFT = (() => {
  const sh = S.shaft, d = S.strip.deep, F = S.fleche, rows = [], tiers = [], slits = [], bands = [];
  const row = (y, R, half, deep, tag, crease = true) => rows.push([y, shaftPlan(R, half, deep), tag, crease]);
  const flutes = (R, half, tone, up) => fluted(half, R - bevelOf(R - half - 0.4, R * 0.6).b, tone, up), GS = granite(STAGE.shaft), GF = granite(STAGE.fleche);
  row(S.foot, sh.R, S.strip.half, d, flutes(sh.R, S.strip.half, STAGE.shaft, [S.podium.parapet[1], sh.to]), false);
  row(sh.to, sh.R, S.strip.half, d, GS);
  row(sh.to, sh.R, S.strip.half, 0, granite(STAGE.tiers));
  sh.tiers.forEach((t, i) => {
    const end = sh.tiers[i + 1]?.y ?? sh.top, y0 = t.y + sh.rise, up = [t.y, end], GT = granite(STAGE.tiers, up);
    row(y0, t.R, t.half, 0, GT);
    row(y0, t.R, t.half, d, flutes(t.R, t.half, STAGE.tiers, up));
    row(end - sh.lintel, t.R, t.half, d, GT);
    row(end - sh.lintel, t.R, t.half, 0, flutes(t.R, t.half, STAGE.tiers, up));
    row(end, t.R, t.half, 0, i === sh.tiers.length - 1 ? GF : GT);
    tiers.push({ ...t, y0, y1: end - sh.lintel });
  });
  const Rf = (y) => F.end + (F.R - F.end) * Math.pow(Math.max(0, 1 - (y - F.from) / (F.to - F.from)), F.bow);
  const n = Math.round((F.to - F.from) / F.every), [sw, sd, gap] = F.slit, stretches = [];
  for (let k = 0; k < n; k++) {
    const ya = F.from + ((F.to - F.from) * k) / n, yb = F.from + ((F.to - F.from) * (k + 1)) / n, lo = (y) => Rf(y) - F.step * (1 - (y - ya) / (yb - ya));
    const half = Math.min(sw, Rf(yb) * 0.22), s0 = ya + 0.3 + gap, s1 = yb - gap, GF = granite(STAGE.fleche, [ya, yb]);
    stretches.push({ ya, yb, half, lo, slit: k < F.slits && s1 - s0 > 1 ? [s0, s1] : null });
    // Its fronts fluted as the tiers' are, between the slit and the bevel.
    const Ra = lo(ya + 0.3), FF = fluted(half, Ra - bevelOf(Ra - half - 0.4, Ra * 0.6).b, STAGE.fleche, [ya, yb]);
    row(ya + 0.3, Ra, half, 0, FF);
    bands.push({ y: ya + 0.3, R: Ra, half });
    if (k < F.slits && s1 - s0 > 1) {
      row(s0, lo(s0), half, 0, FF);
      row(s0, lo(s0), half, sd, FF);
      row(s1, lo(s1), half, sd, FF);
      row(s1, lo(s1), half, 0, FF);
      slits.push({ half, ya: s0, yb: s1, Ra: lo(s0) - sd, Rb: lo(s1) - sd });
    }
    row(yb, Rf(yb), half, 0, GF);
  }
  lofted('stone', rows, { top: true, topTag: granite(STAGE.fleche) });
  // The shaft's notch is shut at its top, over the last plaque.
  const h = S.strip.half;
  kit.patch('stone', [-h, sh.to, sh.R - d], [h, sh.to, sh.R - d], [h, sh.to, sh.R], [-h, sh.to, sh.R], { want: [0, 1, 0], tag: GS });
  return { tiers, slits, bands, stretches };
})();
// The flèche's slits, each a lamp: its glass follows the slope of the flèche up the back of its slit.
SHAFT.slits.forEach((t, i) => {
  const w = win.take(1, 2, 70 + i), P = (y, R, s) => [s, y, R + 0.03], ch = (t.yb - t.ya) / 2;
  win.light(w, S.lamp[0], S.lamp[1]);
  kit.patch('bay', P(t.ya, t.Ra, -t.half), P(t.ya, t.Ra, t.half), P(t.yb, t.Rb, t.half), P(t.yb, t.Rb, -t.half), { nu: 1, nv: 2, want: [0, 0.2, 1], tag: { o: [-t.half, 0, 0], T: [1, 0, 0], y0: t.ya, c0: w.c0, r0: w.r0, cw: 2 * t.half, ch } });
});
// The needle: the mast of gold the flèche ends in, as a founder casts one: a fluted foot (so many flutes, how far
// out their ridges and their hollows stand, how tall), a collar, a ball on a neck, a second collar, and the needle
// running on to the tip. Its last third is kept thick enough to be drawn at the page's size up to the plan's tip.
const MAST = { flutes: 12, ridge: 1.08, hollow: 0.78, foot: 3.4 };
{
  const y = S.fleche.to, r = S.fleche.end, n = MAST.flutes, star = [];
  for (let i = 0; i < 2 * n; i++) { const t = (Math.PI * i) / n, q = i % 2 ? MAST.hollow : MAST.ridge; star.push([q * Math.cos(t), q * Math.sin(t)]); }
  kit.prism('gold', star, y - 0.3, y + MAST.foot, { tag: { mast: true } });
  const prof = [[0, y + MAST.foot - 0.05], [1.18, y + MAST.foot - 0.05, true], [1.18, y + MAST.foot + 0.4, true], [0.95, y + MAST.foot + 0.55, true], [0.6, y + MAST.foot + 0.75], [0.55, y + MAST.foot + 1.0], [0.8, y + MAST.foot + 1.25], [0.98, y + MAST.foot + 1.65], [1.02, y + MAST.foot + 2.0], [0.95, y + MAST.foot + 2.4], [0.72, y + MAST.foot + 2.8], [0.5, y + MAST.foot + 3.05], [0.5, y + MAST.foot + 3.3, true], [0.82, y + MAST.foot + 3.4, true], [0.82, y + MAST.foot + 3.75, true], [0.6, y + MAST.foot + 3.95, true], [0.56, y + 11], [0.5, TALL - 6], [0.4, TALL - 1.8], [0.24, TALL - 0.5], [0, TALL]];
  kit.lathe('gold', prof, draft ? 10 : 18, { tag: { mast: true } });
  void r;
}
// Where each stage of the top is set in, a band of gold round it, as round the fins where their shoulders begin: on
// each tier over its lintel, and at the foot of every stretch of the flèche (how far it stands out,
// how tall, and how far under the ledge over it).
const BANDS = { out: 0.38, tall: 0.9, under: 0.18, fleche: BAND_UP, face: 0.3 };
{
  const sh = S.shaft;
  SHAFT.tiers.forEach((t) => {
    const top = (sh.tiers.find((u) => u.y > t.y)?.y ?? sh.top) - BANDS.under;
    band(t.R, t.half, top - BANDS.tall, top, BANDS.out);
  });
  SHAFT.bands.forEach(({ y, R, half }) => band(R, half, y, y + BANDS.fleche, BANDS.out * 0.8));
}
// The flèche grows richer toward the needle, as a crown does, and not plainer than the tiers under it. Each slit is
// framed in gold as a lancet: a jamb up each side of it and a pointed head over it, standing out of the face (how far
// out beside the slit a jamb stands, how far over the slit's head the point is, how wide a member is, and how far it
// stands out), so each lamp reads as a pointed window in a gold frame. The last stretches, which have no slits, are
// sheathed in gold (so many of them, and how far out of the stone), fluted as the frieze is (how wide a flute is), so
// the stone draws itself into the gold of the mast.
const LANCET = { beside: 0.32, over: 0.85, leg: 0.4, out: 0.22 };
const SHEATH = { last: 2, off: 0.08, flute: 0.95 };
{
  const L2 = LANCET;
  for (const t of SHAFT.stretches) {
    if (!t.slit) continue;
    const [s0, s1] = t.slit, x0 = t.half + L2.beside + L2.leg / 2, spring = s1 - 0.1, apex = s1 + L2.over;
    const bar = (y, x) => { const z = t.lo(y) - 0.02; return [[x - L2.leg / 2, z], [x + L2.leg / 2, z], [x + L2.leg / 2, z + L2.out], [x - L2.leg / 2, z + L2.out]]; };
    for (const sx of [1, -1]) {
      kit.loft('gold', [{ y: s0, poly: bar(s0, sx * x0) }, { y: spring, poly: bar(spring, sx * x0), crease: true }, { y: apex, poly: bar(apex, sx * L2.leg / 2), crease: true }], { top: true, bottom: true, edge: seen });
    }
  }
  SHAFT.stretches.slice(-SHEATH.last).forEach((t) => {
    const y0 = t.ya + 0.3 + BANDS.fleche, plan = (y) => shaftPlan(t.lo(y) + SHEATH.off, t.half, 0);
    kit.loft('gold', [{ y: y0, poly: plan(y0).pts }, { y: t.yb, poly: plan(t.yb).pts }], { round: plan(y0).round, edge: seen, tag: { flute: SHEATH.flute, o: [0, 0, 0], T: [1, 0, 0] } });
  });
}
// A band of gold round the shaft where it stands R out, from y0 to y1, standing `out` from it: a beak and not a
// flat strap, its upper face turned to the sky and its lower to the street, with a narrow upright face between
// (its share of the height), so its two faces mirror two lights and it reads as gold in relief and never as a pale
// stripe, which a flat front facing the night's light from the visitor's side was.
function band(R, half, y0, y1, out) {
  const at = (r) => shaftPlan(r, half, 0), lo = at(R - 0.05), hi = at(R + out), k = (y1 - y0) * (1 - BANDS.face) / 2;
  kit.loft('gold', [{ y: y0, poly: lo.pts }, { y: y0 + k, poly: hi.pts, crease: true }, { y: y1 - k, poly: hi.pts, crease: true }, { y: y1, poly: lo.pts, crease: true }], { round: hi.round, edge: seen });
}
// A turned gold finial on each front corner of every tier, standing on its ledge against the bevel of the tier over
// it, smaller as they rise (their sizes, foot to top), as the finials stand on the shoulders of the fins below.
const PINNACLES = [1.0, 0.9, 0.8];
SHAFT.tiers.forEach((t, i) => {
  const top = S.shaft.tiers[i + 1]?.y ?? S.shaft.top, v = bevelOf(t.R - t.half - 0.4, t.R * 0.6), k = PINNACLES[i];
  for (const sx of [1, -1]) finial(sx * (t.R - v.b / 2 - v.n[0] * 0.9 * k), t.R - v.d / 2 - v.n[1] * 0.9 * k, top + 0.05, k, draft ? 6 : 10);
});
function interp(at, y) {
  for (let i = 0; i + 1 < at.length; i++) if (y <= at[i + 1][0]) return at[i][1] + ((at[i + 1][1] - at[i][1]) * (y - at[i][0])) / (at[i + 1][0] - at[i][0]);
  return at[at.length - 1][1];
}

// The strips of windows. A field of upright panes in bronze, a floor to a row, each bay between two bronze mullions
// (every `pair` columns) holding that many narrow panes, so the lit floors read at the page's size as warm bands of
// fine windows and never as blocks; under each pane a bronze spandrel, which the material draws. The glass stands a little proud of the back of
// its notch, so the two never fight.
function glazing(f, s0, s1, y0, y1, cols, floor, mood, pair = 1, group = 1) {
  const rows = Math.max(1, Math.round((y1 - y0) / floor)), ch = (y1 - y0) / rows, cw = (s1 - s0) / cols, at = win.take(cols, rows, mood, pair, group), o = on(f, s0, 0, -0.03);
  kit.patch('bay', on(f, s0, y0, -0.03), on(f, s1, y0, -0.03), on(f, s1, y1, -0.03), on(f, s0, y1, -0.03), { nu: cols, nv: draft ? Math.ceil(rows / 3) : rows, want: f.N, tag: { o, T: f.T, y0, c0: at.c0, r0: at.r0, cw, ch } });
  const m = S.mullion, P2 = (sv, out) => { const q = on(f, sv, 0); return [q[0] + f.N[0] * out, q[2] + f.N[2] * out]; };
  for (let c = pair; c < cols; c += pair) {
    const s = s0 + c * cw;
    kit.prism('bay', [P2(s - m.wide / 2, 0), P2(s - m.wide / 2, m.out), P2(s + m.wide / 2, m.out), P2(s + m.wide / 2, 0)], y0, y1, { edge: E * 2, tag: PLAIN, top: true });
  }
  return at;
}
// A strip of windows of its own design (S.strip.runs): its glazing, a deep spandrel of granite across it every so
// many floors, which parts it at the page's size into stacked bays of lit floors, and its blind panes, each a louvred
// bronze panel let in over the glass.
function strip(f, s0, s1, y0, y1, d, mood) {
  const at = glazing(f, s0, s1, y0, y1, d.cols, d.floor, mood, d.pair, Math.max(1, d.every)), ch = (y1 - y0) / at.rows, cw = (s1 - s0) / d.cols, [tall, out] = S.spandrel;
  const P2 = (sv, o) => { const q = on(f, sv, 0); return [q[0] + f.N[0] * o, q[2] + f.N[2] * o]; };
  if (d.every > 0) for (let r = d.every; r < at.rows; r += d.every) {
    const y = y0 + r * ch;
    kit.prism('stone', [P2(s0, -0.05), P2(s1, -0.05), P2(s1, out), P2(s0, out)], y - tall / 2, y + tall / 2, { top: true, bottom: true, edge: E, tag: granite(STAGE.shaft, [y - tall / 2, y + tall / 2]) });
  }
  for (const c of d.blind) {
    const a = s0 + c * cw + 0.05, b = a + cw - 0.1, pitch = 0.5;
    kit.patch('bay', on(f, a, y0, -0.01), on(f, b, y0, -0.01), on(f, b, y1, -0.01), on(f, a, y1, -0.01), { nu: 1, nv: 1, want: f.N, tag: { louvre: pitch, o: on(f, a, 0), T: f.T, y0 } });
  }
  return at;
}
// A grille over the strip where each ring of fins ends, as the plant floors of a tower are: louvres of bronze,
// level blades each tilted to shed the rain, drawn by the bay's material and not built, so they come to their
// average where they are finer than a pixel, in a frame of bronze: framed in gold, the upper plaque read at the
// page's size as a bright bracket. Each is its own design: how far apart its blades
// are, and how the field is parted (rows: into so many rows by bars of gold; panels: into so many panels by stiles).
const PLAQUES = [{ blade: 0.55, rows: 1, panels: 1 }, { blade: 0.6, rows: 2, panels: 1 }, { blade: 0.5, rows: 1, panels: 3 }];
function plaque(f, s0, s1, y0, y1, design) {
  const bar = 0.32, stile = 0.4, { blade, rows, panels } = design;
  kit.patch('bay', on(f, s0, y0, -0.03), on(f, s1, y0, -0.03), on(f, s1, y1, -0.03), on(f, s0, y1, -0.03), { nu: 4, want: f.N, tag: PLAIN });
  const g = { ...f, o: on(f, 0, 0, -0.12) }, pw = (s1 - s0 - 0.7 - stile * (panels - 1)) / panels, rh = (y1 - y0 - 0.9 - bar * (rows - 1)) / rows;
  for (let p = 0; p < panels; p++) for (let r = 0; r < rows; r++) {
    const a = s0 + 0.35 + p * (pw + stile), b = a + pw, c = y0 + 0.45 + r * (rh + bar), d = c + rh, pitch = rh / Math.max(2, Math.round(rh / blade));
    kit.patch('bay', on(f, a, c, -0.06), on(f, b, c, -0.06), on(f, b, d, -0.06), on(f, a, d, -0.06), { nu: 1, nv: 1, want: f.N, tag: { louvre: pitch, o: on(f, a, 0), T: f.T, y0: c } });
  }
  const frame = (a, b, c, d) => kit.prism('bay', [[on(g, a, 0)[0], on(g, a, 0)[2]], [on(g, b, 0)[0], on(g, b, 0)[2]], [on(g, b, 0, -0.2)[0], on(g, b, 0, -0.2)[2]], [on(g, a, 0, -0.2)[0], on(g, a, 0, -0.2)[2]]], c, d, { top: true, bottom: true, tag: PLAIN });
  for (let r = 1; r < rows; r++) { const c = y0 + 0.45 + r * (rh + bar) - bar; frame(s0 + 0.35, s1 - 0.35, c, c + bar); }
  for (let p = 1; p < panels; p++) { const a = s0 + 0.35 + p * (pw + stile) - stile; frame(a, a + stile, y0 + 0.45, y1 - 0.45); }
  frame(s0 + 0.1, s1 - 0.1, y0 + 0.13, y0 + 0.45);
  frame(s0 + 0.1, s1 - 0.1, y1 - 0.45, y1 - 0.13);
  frame(s0 + 0.1, s0 + 0.35, y0 + 0.45, y1 - 0.45);
  frame(s1 - 0.35, s1 - 0.1, y0 + 0.45, y1 - 0.45);
}
// The shaft's strip, in runs between plaques, and the tiers' strips over it.
{
  const R = S.shaft.R, d = S.strip.deep, f = face([0, 0, R - d], [1, 0, 0], [0, 0, 1]), h = S.strip.half;
  const breaks = [S.rings[2].top, S.rings[1].top, S.rings[0].top].map((y) => [y - S.strip.plaque / 2, y + S.strip.plaque / 2]);
  const runs = [[S.podium.parapet[1] + 0.6, breaks[0][0]], [breaks[0][1], breaks[1][0]], [breaks[1][1], breaks[2][0]]];
  runs.forEach(([y0, y1], i) => strip(f, -h, h, y0, y1, S.strip.runs[i], 11 + i * 3));
  breaks.forEach(([y0, y1], i) => plaque(f, -h, h, y0, y1, PLAQUES[i]));
  SHAFT.tiers.forEach((t, i) => {
    const g = face([0, 0, t.R - d], [1, 0, 0], [0, 0, 1]);
    strip(g, -t.half, t.half, t.y0 + 0.3, t.y1, { ...S.tierStrips[i], floor: t.floor }, 23 + i * 3);
  });
}

// The ring, in its own frame, turned into place: tilted about x, then about z, at its height on the shaft.
const ringKit = new Kit({ gold: { width: 3, attr: kit.layers.gold.attr } });
{
  // The hull: the section grown by q.hull, counter clockwise, each corner a quarter round in two chords, which still
  // stand well clear of the band: the material finds the band inside it, so it need be no finer.
  const R = RING.r, q = S.ring, g = q.hull, a = q.arris + g, xo = q.out + g, xi = q.in - g, h = q.half + g, prof = [];
  const arc = (cx, cy, a0) => { for (let k = 0; k <= 2; k++) { const t = (a0 + 45 * k) * L.D2R, c = k === 1 ? 1 / Math.cos(22.5 * L.D2R) : 1; prof.push([R + cx + a * c * Math.cos(t), cy + a * c * Math.sin(t)]); } };
  arc(xo - a, -h + a, -90);
  arc(xo - a, h - a, 0);
  arc(xi + a, h - a, 90);
  arc(xi + a, -h + a, 180);
  ringKit.lathe('gold', prof, q.segs, { closed: true, tag: { ring: true } });
}
const ringAt = new THREE.Matrix4().makeTranslation(0, TALL * RING.up, 0).multiply(new THREE.Matrix4().makeRotationZ(RING.tilt[1] * L.D2R)).multiply(new THREE.Matrix4().makeRotationX(RING.tilt[0] * L.D2R));

// Into the world: the spire stands at the origin, turned square to the view.
const made = kit.meshes(new THREE.Matrix4().toArray()), ring = ringKit.meshes(ringAt.toArray()).gold;
made.gold = join(made.gold, ring);
function join(a, b) {
  const n = a.positions.length / 3, cat = (x, y, T) => { const o = new T(x.length + y.length); o.set(x); o.set(y, x.length); return o; };
  return { positions: cat(a.positions, b.positions, Float32Array), normals: cat(a.normals, b.normals, Float32Array), indices: cat(a.indices, b.indices.map((i) => i + n), Uint32Array), attr: cat(a.attr, b.attr, Float32Array), width: a.width };
}

// What each vertex is made of, for the bake, and the light it gives off.
const BRONZE = linear('bronze').map((v) => v * 0.3), GLASS = [0.03, 0.025, 0.02], GOLD = linear('copper-light').map((v) => v * 0.4);
const stone = made.stone, ns = stone.positions.length / 3, albedoStone = new Float32Array(ns * 3);
for (let i = 0; i < ns; i++) {
  const lay = Math.round(stone.attr[i * 5 + 2]);
  const tone = 1 + stone.attr[i * 5 + 2] - lay;
  albedoStone.set((lay === LAY.trim ? ALBEDO.trim : lay === LAY.court ? ALBEDO.court : ALBEDO.granite).map((v) => v * tone), i * 3);
}
const bay = made.bay, nb = bay.positions.length / 3, emitBay = new Float32Array(nb * 3), albedoBay = new Float32Array(nb * 3);
for (let i = 0; i < nb; i++) {
  const [u, v, cw, ch] = bay.attr.subarray(i * 4, i * 4 + 4);
  albedoBay.set(cw > 0 ? GLASS.map((g, k) => 0.5 * g + 0.5 * BRONZE[k]) : BRONZE, i * 3);
  if (!(cw > 0)) continue;
  const f = win.field(u, v);
  let rr = 0, gg = 0, bb = 0, n = 0;
  for (const du of [-0.5, 0.5]) for (const dv of [-0.5, 0.5]) {
    const c = Math.min(f.c0 + f.cols - 1, Math.max(f.c0, Math.floor(u + du))), w = Math.min(f.r0 + f.rows - 1, Math.max(f.r0, Math.floor(v + dv)));
    const e = win.radiance(c, w, cw, ch);
    rr += e[0]; gg += e[1]; bb += e[2]; n++;
  }
  emitBay.set([(Math.PI * rr) / n, (Math.PI * gg) / n, (Math.PI * bb) / n], i * 3);
}
const gold = made.gold;

// What stands round it while its light is baked, and is not kept: its neighbours as plain blocks giving off the
// city's own light, and the ground, lit warm by the streets round the court.
const lights = light(), site = surroundings();
function surroundings() {
  const NEAR = 190, STREET = { power: 0.4, at: L.COURT + 10, wide: 12 }, CITY = 0.12, GROUND = 0.05, hot = linear('hot');
  const k2 = new Kit({ block: { width: 0 } });
  P.TOWERS.forEach(([x, z, w, d, tall, turn]) => {
    if (Math.hypot(x, z) > NEAR || L.within(x, z) < 0.6 * Math.max(w, d)) return;
    const c = Math.cos(turn * L.D2R), s = Math.sin(turn * L.D2R), g = L.ground(x, z) - 2, at = (u, v) => [x + u * c + v * s, z - u * s + v * c];
    k2.prism('block', [at(-w / 2, d / 2), at(w / 2, d / 2), at(w / 2, -d / 2), at(-w / 2, -d / 2)], g, g + tall + 2, { top: true, edge: 12 });
  });
  const blocks = k2.meshes(new THREE.Matrix4().toArray()).block, nbk = blocks.positions.length / 3, glow = new Float32Array(nbk * 3);
  for (let i = 0; i < nbk; i++) if (Math.abs(blocks.normals[i * 3 + 1]) < 0.5) glow.set(hot.map((v) => Math.PI * CITY * v), i * 3);
  const step = 4, n = Math.round((2 * NEAR) / step) + 1, pos = [], nor = [], emit = [], idx = [], keep = new Map();
  for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
    const x = -NEAR + i * step, z = -NEAR + j * step, r = Math.hypot(x, z);
    if (r < L.COURT - 2) continue;
    keep.set(j * n + i, pos.length / 3);
    pos.push(x, L.ground(x, z) - 0.3, z);
    nor.push(0, 1, 0);
    const e = STREET.power * Math.exp(-(((r - STREET.at) / STREET.wide) ** 2));
    emit.push(...hot.map((h) => Math.PI * e * h));
  }
  for (let j = 0; j + 1 < n; j++) for (let i = 0; i + 1 < n; i++) {
    const a = keep.get(j * n + i), b = keep.get(j * n + i + 1), c = keep.get((j + 1) * n + i), d = keep.get((j + 1) * n + i + 1);
    if ([a, b, c, d].some((v) => v === undefined)) continue;
    idx.push(a, c, b, b, c, d);
  }
  return [
    { name: 'blocks', positions: blocks.positions, normals: blocks.normals, indices: blocks.indices, albedo: [GROUND, GROUND * 0.85, GROUND * 0.7], emit: glow, receive: false },
    { name: 'ground', positions: new Float32Array(pos), normals: new Float32Array(nor), indices: new Uint32Array(idx), albedo: [GROUND, GROUND * 0.85, GROUND * 0.7], emit: new Float32Array(emit), receive: false },
  ];
}
const scene = {
  meshes: [
    { name: 'stone', ...stone, albedo: albedoStone, receive: true },
    { name: 'bay', ...bay, albedo: albedoBay, emit: emitBay, receive: true },
    { name: 'gold', ...gold, albedo: GOLD, receive: true },
    ...site,
  ],
  moon: lights.moon, core: null, sky: lights.sky,
};
const stats = {};
const lit = await bake(scene, { samples: draft ? { core: 1, moon: 4, hemi: 48 } : { core: 1, moon: 24, hemi: 384 }, bounces: draft ? 1 : 2, reach: 60, stats });
console.log(`bake: ${stats.vertices} vertices, ${stats.triangles} triangles, ${stats.seconds.toFixed(1)} s`);

// Floodlights, hidden behind the podium's parapet and on the court at its foot, which wash the fins above them
// with warm light from below, as a city's tallest tower is lit at night: bright at the foot and falling away up it,
// with the strip's reveals in shadow. Each is a row of lamps aimed up and a little in, worked out here with a shadow
// ray each and added to the stored bounce. They are not seen: what is seen is the light they lay. How strong a lamp
// is, how narrow its beam (a power of its cosine), how far in from straight up it leans, in degrees, how far apart
// the lamps are, how far out from a face, the most it lays on one place, and how far its light is eased from the
// palette's hot toward flame, so the foot of the tower is warm from below.
const FLOOD = { power: 30, beam: 5, lean: 22, every: 1.4, off: 2.4, most: 4, warm: 0.4 };
const floodAt = (() => {
  const lamps = [], row = (X, y, power, off = FLOOD.off) => {
    const r = X + off, n = Math.max(2, Math.round((2 * r) / FLOOD.every)), c = Math.cos(FLOOD.lean * L.D2R), k = Math.sin(FLOOD.lean * L.D2R);
    for (const [sx, sz] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) for (let i = 0; i <= n; i++) {
      const u = -r + (2 * r * i) / n, p = sx ? [sx * r, y, u] : [u, y, sz * r];
      lamps.push({ p, aim: [-sx * k, c, -sz * k], power });
    }
  };
  row(S.rings[2].R, S.podium.parapet[1] + 0.1, FLOOD.power * 0.45, 0.6);
  row(S.podium.w / 2, S.court.top + 0.1, FLOOD.power * 0.8, 4);
  const all = [made.stone, made.bay, made.gold], np = all.reduce((t, m) => t + m.positions.length, 0), pos = new Float32Array(np), idx = [];
  let o = 0;
  for (const m of all) { pos.set(m.positions, o); for (const i of m.indices) idx.push(i + o / 3); o += m.positions.length; }
  const tree = buildBvh(pos, new Uint32Array(idx));
  return (p, n) => {
    let e = 0;
    for (const l of lamps) {
      const dx = p[0] - l.p[0], dy = p[1] - l.p[1], dz = p[2] - l.p[2], d2 = dx * dx + dy * dy + dz * dz;
      if (d2 < 0.04 || d2 > 3600) continue;
      const d = Math.sqrt(d2), lx = dx / d, ly = dy / d, lz = dz / d;
      const out = lx * l.aim[0] + ly * l.aim[1] + lz * l.aim[2], cosr = -(lx * n[0] + ly * n[1] + lz * n[2]);
      if (out <= 0 || cosr <= 0) continue;
      const k = (l.power * out ** FLOOD.beam * cosr) / d2;
      if (k < 0.01) continue;
      if (anyHit(tree, p[0] + n[0] * 0.05, p[1] + n[1] * 0.05, p[2] + n[2] * 0.05, -lx, -ly, -lz, d - 0.1)) continue;
      e += k;
    }
    return e;
  };
})();

// How shut in a place is, and the light that reaches it, averaged over this far in units: the gold's flutes are
// finer than its vertices, and their shade is the cornices', not each flute's; on the stone what the bake found
// differs from one vertex to the next by its sampling alone, and drawn across a face that is a faint ruled grid.
// Only places that face the same way are averaged together.
const SMOOTH = { stone: 2.6, bay: 0, gold: 1.2 };
function smooth(m, values, width, r) {
  if (!(r > 0)) return values;
  const n = m.positions.length / 3, cell = new Map(), key = (x, y, z) => `${Math.floor(x / r)},${Math.floor(y / r)},${Math.floor(z / r)}`, out = new Float32Array(values.length);
  for (let i = 0; i < n; i++) { const k = key(m.positions[i * 3], m.positions[i * 3 + 1], m.positions[i * 3 + 2]); if (!cell.has(k)) cell.set(k, []); cell.get(k).push(i); }
  for (let i = 0; i < n; i++) {
    const [x, y, z] = m.positions.subarray(i * 3, i * 3 + 3), sum = new Float64Array(width);
    let w = 0;
    for (let a = -1; a <= 1; a++) for (let b = -1; b <= 1; b++) for (let c = -1; c <= 1; c++) {
      for (const j of cell.get(key(x + a * r, y + b * r, z + c * r)) ?? []) {
        if (m.width === 3 ? Math.round(m.attr[j * 3 + 1]) !== Math.round(m.attr[i * 3 + 1]) : m.normals[i * 3] * m.normals[j * 3] + m.normals[i * 3 + 1] * m.normals[j * 3 + 1] + m.normals[i * 3 + 2] * m.normals[j * 3 + 2] < 0.95) continue;
        const d = Math.hypot(m.positions[j * 3] - x, m.positions[j * 3 + 1] - y, m.positions[j * 3 + 2] - z);
        if (d > r) continue;
        const k = 1 - d / r;
        for (let q = 0; q < width; q++) sum[q] += k * values[j * width + q];
        w += k;
      }
    }
    for (let q = 0; q < width; q++) out[i * width + q] = sum[q] / w;
  }
  return out;
}

// Round the ring the stored light is averaged over a few of its segments each way: what the bake found there
// varies from one vertex to the next by its sampling alone, and drawn on a polished band that is a row of dots.
{
  const g = lit.gold, n0 = gold.positions.length / 3 - ring.positions.length / 3, S1 = S.ring.segs + 1, nr = ring.positions.length / 3 / S1, W = 3;
  for (const [key, width] of [['open', 1], ['bounce', 3], ['core', 1], ['moon', 1]]) {
    const v = g[key], out = new Float32Array(S1 * width);
    for (let j = 0; j < nr; j++) {
      for (let k = 0; k < S1; k++) for (let q = 0; q < width; q++) {
        let sum = 0, w = 0;
        for (let o = -W; o <= W; o++) { const kk = (((k + o) % (S1 - 1)) + (S1 - 1)) % (S1 - 1), c = W + 1 - Math.abs(o); sum += c * v[(n0 + j * S1 + kk) * width + q]; w += c; }
        out[k * width + q] = sum / w;
      }
      for (let k = 0; k < S1; k++) for (let q = 0; q < width; q++) v[(n0 + j * S1 + k) * width + q] = out[k * width + q];
    }
  }
}
const meshes = ['stone', 'bay', 'gold'].map((name) => {
  const m = made[name], raw = lit[name], n = m.positions.length / 3, light4 = new Float32Array(n * 4), bounce4 = new Float32Array(n * 4);
  const l = { ...raw, open: smooth(m, raw.open, 1, SMOOTH[name]), bounce: smooth(m, raw.bounce, 3, SMOOTH[name]) };
  const hot = linear('hot'), flame = linear('flame');
  for (let i = 0; i < n; i++) {
    const e = Math.min(FLOOD.most, floodAt(m.positions.subarray(i * 3, i * 3 + 3), m.normals.subarray(i * 3, i * 3 + 3)));
    if (e > 0) for (let q = 0; q < 3; q++) l.bounce[i * 3 + q] += e * (hot[q] + (flame[q] - hot[q]) * FLOOD.warm);
  }
  for (let i = 0; i < n; i++) {
    light4.set([l.core[i], l.moon[i], l.open[i], name === 'stone' ? m.attr[i * 5 + 4] : 0], i * 4);
    bounce4.set([storeBounce(l.bounce[i * 3]), storeBounce(l.bounce[i * 3 + 1]), storeBounce(l.bounce[i * 3 + 2]), 0], i * 4);
  }
  const attributes = { normal: { data: m.normals, size: 3, as: 'i16' }, light: { data: light4, size: 4, as: 'u8' }, bounce: { data: bounce4, size: 4, as: 'u8' } };
  if (name === 'stone') attributes.grain = { data: m.attr.filter((_, i) => i % 5 < 4), size: 4, as: 'f32' };
  if (name === 'bay') attributes.cell = { data: m.attr, size: 4, as: 'f32' };
  if (name === 'gold') attributes.gild = { data: m.attr, size: 3, as: 'f32' };
  return { name, positions: m.positions, indices: m.indices, attributes, info: { triangles: m.indices.length / 3 } };
});
// The ring is drawn apart from the rest of the gold, after everything solid, so that its outline can be given the
// share of each pixel it covers.
{
  const at = meshes.findIndex((m) => m.name === 'gold'), g = meshes[at], n0 = g.positions.length / 3 - ring.positions.length / 3;
  const cut = (data, size, from, to) => data.subarray(from * size, to * size);
  const part = (from, to) => Object.fromEntries(Object.entries(g.attributes).map(([k, a]) => [k, { ...a, data: cut(a.data, a.size, from, to) }]));
  const ng = g.indices.length - ring.indices.length;
  meshes.splice(at, 1,
    { name: 'gold', positions: cut(g.positions, 3, 0, n0), indices: g.indices.subarray(0, ng), attributes: part(0, n0), info: { triangles: ng / 3 } },
    { name: 'ring', positions: cut(g.positions, 3, n0, n0 + ring.positions.length / 3), indices: ring.indices, attributes: part(n0, n0 + ring.positions.length / 3), info: { triangles: ring.indices.length / 3 } });
}
const triangles = meshes.reduce((s, m) => s + m.indices.length / 3, 0);
// Every ledge, cornice and finial the rain runs off, as heights: the stone's material darkens the face under each,
// and under the belts across the fluted fronts, which it draws.
const LEDGES = (() => {
  const b = S.podium, t = S.buttress, F = S.fleche, n = Math.round((F.to - F.from) / F.every);
  const all = [b.y1, b.parapet[1], ...t.tiers.map((r) => r[2]), ...S.rings.map((r) => r.shoulder.from), S.shaft.to, ...S.shaft.tiers.map((r) => r.y), S.shaft.top];
  for (let k = 0; k < n; k++) all.push(F.from + ((F.to - F.from) * k) / n);
  return [...new Set(all.map((v) => Math.round(v * 100) / 100))].sort((a, c) => a - c);
})();
// The tower as the ring's gold mirrors it: up its height, how far out its faces stand and how wide its strip of
// windows is, as points a line is drawn through (a step is two points at nearly one height).
const PROFILE = (() => {
  const F = S.fleche, r0 = S.rings[0], out = [[S.foot, r0.R, S.strip.half], [r0.shoulder.from, r0.R, S.strip.half], [r0.top, S.shaft.R, S.strip.half]];
  S.shaft.tiers.forEach((t, i) => { const end = S.shaft.tiers[i + 1]?.y ?? S.shaft.top; out.push([t.y, out[out.length - 1][1], out[out.length - 1][2]], [t.y + 0.01, t.R, t.half], [end, t.R, t.half]); });
  for (let k = 0; k <= 6; k++) { const y = F.from + ((F.to - F.from) * k) / 6; out.push([y, F.end + (F.R - F.end) * Math.pow(1 - k / 6, F.bow), 0]); }
  out.push([TALL, 0.2, 0]);
  return out.map((p) => p.map((v) => Math.round(v * 100) / 100));
})();
const { segs, ...section } = S.ring;
// The court as the stone's material lights it: its top, the podium's front, the radius of each step's riser, and
// each portal's doors (the middle across, half their width, how bright their lobby is), which light the paving
// before them.
const COURT = { top: S.court.top, front: S.podium.w / 2, steps: [S.court.nose[0]], doors: (({ main, side: [a, b] }) => [[0, main, 1], [(a + b) / 2, (b - a) / 2, 0.6], [-(a + b) / 2, (b - a) / 2, 0.6]])(S.podium.portals) };
pack('public/world/spire.bin', meshes, { windows: 'spire-windows.png', triangles, draft, ledges: LEDGES, profile: PROFILE, ring: section, court: COURT });
png('public/world/spire-windows.png', win.size, win.size, win.data, 3);
await webp('spire-windows.png');
console.log(`spire: ${triangles} triangles (${meshes.map((m) => `${m.name} ${m.indices.length / 3}`).join(', ')}), windows lit ${(100 * win.lit()).toFixed(0)}%, ${((performance.now() - began) / 1000).toFixed(1)} s`);
