import * as THREE from 'three';
import { Builder, rbox, xf } from '../../../world/build';
import { MAT, PLACES } from '../layout';
import type { DeskPart, PartFactory } from '../part';
import { barrel, byFacing, cap, DEG, plate, roundedPath, stadium, sweep, turned, type Step } from './tablet/forms';
import { tabletMaterials } from './tablet/materials';
import { DRAW, makeDisplay } from './tablet/display';

// His tablet with its pencil beside it, on the mat at the left under the desk lamp. A large thin tablet in warm dark
// steel and dark glass, no mark on it anywhere, propped at a drawing angle on a low bronze stand, the drawing he is
// working on lit on its screen when the desk comes on. As it lights, the drawing draws itself in, and then nothing
// of it moves by itself.

// The tablet, in its own frame: x across, y up the screen, z out of the screen from its back at z = 0.
const T = { hw: 140.8, hh: 107.75, r: 18.5, thick: 5.1 } as const;
// Heights through the edge, from the back up: the back's chamfer, the band, the front's chamfer, the glass.
const Z = { chamferBack: 0.85, bandTop: 3.95, metalTop: 4.55, ink: 4.7, picture: 4.82, glass: 5.1 } as const;
// The front edge is cut round from the band's top to the metal's top, and this is how far in the round reaches. It is
// wider than it is high, so the part of it that faces up is wide enough to draw as a line from across the desk: one
// of the screen's own pixels along the far edge, where the page has two to a pixel. As a quarter circle of 0.6 it
// showed a third of one there, and that edge's pale line drew as dots. The seam and the glass stand that much
// further in.
const ROUND = 1.5, IN = ROUND - 0.6;
// The stand, in its own frame: y up from the floor of the channel the tablet's edge stands in, z toward the visitor.
// The tablet leans back at this angle; the stand's cheeks stand at ±cheek and are this thick.
const STAND = { tilt: 24 * DEG, liner: 0.8, rubber: 1.0, base: 4, cheek: 118, cheekT: 8, back: -168, lipZ: 3.6, lipTop: 7.8, front: 10, behind: -12, at: 95 } as const;
// The pencil is his Apple Pencil Pro, as the real one is, without the name printed on its flat: its length, its
// radius, how far its flat side is from its middle, the round on the back end's edge and how far its face is domed,
// the cone at the front (its length, the round on its shoulder, the round of the point) and the radius where the tip
// screws on. It lies by itself on the mat at PLACES.pencil, square to the desk's front edge with its tip to the back,
// resting on its flat.
const PEN = { len: 166, r: 4.45, flat: 3.6, back: 1.5, dome: 0.4, cone: 13.3, shoulder: 3, point: 0.75, joint: 2.85 } as const;
// The picture's brightness at full, and how much of the room the glass shows.
const GLOW = 1.2, SHEEN = 0.05;
// The screen's light on the mat: how wide and how far out it reaches, in millimetres, and how strong it is at full.
const SPILL = { w: 380, d: 120, k: 0.95 } as const;
// The drawing draws itself in from when the page lights the tablet, which is this many seconds after the stream
// strikes the lamp (SHOW.tablet in src/skills/stage.ts). The desk is told the seconds since the strike only until
// they pass `told` (setStream in ../index.ts), so from there the tablet counts on by the clock.
const DRAWS = { from: 0.2, told: 2 } as const;

const tan = Math.tan(STAND.tilt), cos = Math.cos(STAND.tilt);
// The top of a cheek at a place along the stand: just under the tablet's back, by the rubber laid on it.
const cheekTop = (z: number) => STAND.liner + -z * tan - STAND.rubber / cos;

// Soft shadows on the mat, one rounded rectangle each, flat at height y: in their own millimetres (uv), with their half
// sizes, corner and strength in the cell attribute (the mat shader in ./tablet/materials.ts).
interface Quad { c: [number, number]; h: [number, number]; corner: number; k: number; pad: number }
function shadowQuads(quads: Quad[], y: number): THREE.BufferGeometry {
  const pos: number[] = [], uv: number[] = [], cell: number[] = [];
  for (const q of quads) {
    const ex = q.h[0] + q.pad, ez = q.h[1] + q.pad;
    const corner = (u: number, v: number) => { pos.push(q.c[0] + u, y, q.c[1] + v); uv.push(u, v); cell.push(q.h[0], q.h[1], q.corner, q.k); };
    corner(-ex, -ez); corner(-ex, ez); corner(ex, ez); corner(-ex, -ez); corner(ex, ez); corner(ex, -ez);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  g.setAttribute('cell', new THREE.Float32BufferAttribute(cell, 4));
  return g;
}

// Seen alone, the tablet on its stand and the pencil beside it are framed together: their middle in the desk's
// millimetres, and how far they reach from it.
const ALONE = { at: [-560, 30, 150] as [number, number, number], r: 225 };

export const build: PartFactory = ({ tier }) => {
  const m = tabletMaterials();
  // The part is in the desk's own frame: the tablet on its stand is placed and turned inside it, and the pencil lies
  // apart on the mat.
  const group = new THREE.Group();
  group.name = 'tablet';
  const seat = new THREE.Group();
  const [px, pz, turn] = PLACES.tablet;
  seat.position.set(px, MAT.h, pz);
  seat.rotation.y = turn * DEG;
  group.add(seat);

  const b = new Builder();
  const S = new THREE.Matrix4().makeTranslation(0, STAND.base, STAND.at);
  const inS = (mm: THREE.Matrix4) => S.clone().multiply(mm);
  // The tablet's frame inside the stand's: its lower edge in the channel, leaning back.
  const tab = inS(new THREE.Matrix4().makeTranslation(0, STAND.liner, 0).multiply(new THREE.Matrix4().makeRotationX(STAND.tilt)).multiply(new THREE.Matrix4().makeRotationX(-Math.PI / 2)).multiply(new THREE.Matrix4().makeTranslation(0, T.hh, 0)));
  const inT = (mm?: THREE.Matrix4) => (mm ? tab.clone().multiply(mm) : tab.clone());

  // ---- the tablet's body: the shell, its chamfers, the seam, the glass's edge --------------------------------------
  const glassRound: Step[] = [{ d: -0.84, z: Z.metalTop, a: 0 }, { d: -0.84, z: 4.78, a: 0 }, { d: -0.88, z: 4.94, a: 28 }, { d: -0.98, z: 5.04, a: 55 }, { d: -1.12, z: 5.093, a: 76 }, { d: -1.3, z: Z.glass, a: 90 }].map((s) => ({ ...s, d: s.d - IN }));
  const body = sweep(T.hw, T.hh, T.r, [
    { key: 'chamfer', steps: [{ d: -Z.chamferBack, z: 0 }, { d: 0, z: Z.chamferBack }] },
    { key: 'shell', steps: [{ d: 0, z: Z.chamferBack }, { d: 0, z: Z.bandTop }] },
    // The front edge is cut round, so some part of it always faces the light and carries a pale line all the way round.
    { key: 'rim', steps: [0, 10, 20, 30, 40, 50, 60, 70, 80, 90].map((t) => ({ d: -ROUND * (1 - Math.cos(t * DEG)), z: Z.bandTop + 0.6 * Math.sin(t * DEG), a: Math.atan2(ROUND * Math.sin(t * DEG), 0.6 * Math.cos(t * DEG)) / DEG })) },
    { key: 'seam', steps: [{ d: -ROUND, z: Z.metalTop }, { d: -0.84 - IN, z: Z.metalTop }] },
    { key: 'glassEdge', steps: glassRound },
  ]);
  b.add(body.get('chamfer')!, m.chamfer, inT());
  // It casts no shadow, as it did not while it was one mesh with the chamfers.
  b.add(body.get('rim')!, m.rim, inT(), { shadow: false });
  b.add(body.get('shell')!, m.shell, inT());
  b.add(body.get('seam')!, m.band, inT(), { shadow: false });
  b.add(body.get('glassEdge')!, m.glassEdge, inT());
  b.add(cap(T.hw - Z.chamferBack, T.hh - Z.chamferBack, T.r - Z.chamferBack, 0, true), m.shell, inT());
  // Under the glass: the border's black, then the picture a hair above it, then the glass over both.
  b.add(cap(T.hw - 0.84 - IN, T.hh - 0.84 - IN, T.r - 0.84 - IN, Z.ink), m.ink, inT(), { shadow: false });
  const ax = [new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()] as [THREE.Vector3, THREE.Vector3, THREE.Vector3];
  tab.extractBasis(...ax);
  for (const v of ax) v.normalize();
  const display = makeDisplay(Z.picture, ax);
  b.add(display.geometry, display.material, inT(), { shadow: false });
  b.add(cap(T.hw - 1.3 - IN, T.hh - 1.3 - IN, T.r - 1.3 - IN, Z.glass + 0.004), m.glass, inT(), { shadow: false });
  // The camera in the border, at the middle of the top edge.
  const camY = T.hh - 4.25;
  b.add(new THREE.CircleGeometry(2.1, 40).translate(0, camY, Z.ink + 0.12), m.screw, inT(), { shadow: false });
  b.add(new THREE.CircleGeometry(1.35, 40).translate(0, camY, Z.ink + 0.16), m.lens, inT(), { shadow: false });
  for (const dx of [-11, 9]) b.add(new THREE.CircleGeometry(0.7, 20).translate(dx, camY, Z.ink + 0.12), m.lens, inT(), { shadow: false });

  // ---- the edge's details: the port, the speakers, the antenna lines, the button ----------------------------------
  const mid = (Z.chamferBack + Z.bandTop) / 2, bandH = Z.bandTop - Z.chamferBack;
  // A flat thing on a side, facing out: lay it in xy facing +z, and this turns it onto the side.
  const onSide = (side: 'left' | 'right' | 'top', along: number, out: number) => {
    if (side === 'top') return xf({ p: [along, T.hh + out, mid], r: [-Math.PI / 2, 0, 0] });
    const s = side === 'left' ? -1 : 1;
    return xf({ p: [s * (T.hw + out), along, mid], r: [0, s * Math.PI / 2, 0] }).multiply(xf({ r: [0, 0, Math.PI / 2] }));
  };
  // On a side, the shape's x runs along the side and its y runs up the band.
  const port = (side: 'left' | 'right') => {
    b.add(new THREE.ShapeGeometry(stadium(10.2, 3.6, 10)), m.chamfer, inT(onSide(side, 0, 0.012)), { shadow: false });
    b.add(new THREE.ShapeGeometry(stadium(9.0, 2.7, 10)), m.band, inT(onSide(side, 0, 0.03)), { shadow: false });
    b.add(new THREE.ShapeGeometry(stadium(6.2, 0.65, 6)), m.screw, inT(onSide(side, 0, 0.05)), { shadow: false });
  };
  port('left');
  for (const side of ['left', 'right'] as const) for (const end of [-1, 1]) {
    for (let k = 0; k < 7; k++) b.add(new THREE.CircleGeometry(0.42, 10), m.band, inT(onSide(side, end * (T.hh - 26 + (k - 3) * 1.6), 0.02)), { shadow: false });
    b.add(new THREE.PlaneGeometry(1.3, bandH), m.band, inT(onSide(side, end * (T.hh - 42), 0.015)), { shadow: false });
  }
  for (const x of [-1, 1]) b.add(new THREE.PlaneGeometry(1.3, bandH), m.band, inT(onSide('top', x * (T.hw - 52), 0.015)), { shadow: false });
  b.add(rbox(17, 2.0, 0.9, 0.4, 2), m.shell, inT(onSide('left', T.hh - 62, 0.3)));
  b.add(rbox(17.6, 2.4, 0.5, 0.2, 1), m.band, inT(onSide('left', T.hh - 62, 0.05)), { shadow: false });

  // ---- the stand: two bronze cheeks, the lip the tablet's edge stands in, a rod behind, screws ------------------
  // Profiles are drawn in (u, v) = (-z, y) of the stand and run across x.
  const P = (z: number, y: number, r: number): [number, number, number] => [-z, y, r];
  const cheekOutline = roundedPath([
    P(STAND.front, -STAND.base, 1), P(STAND.front, STAND.lipTop, 1.2), P(STAND.lipZ, STAND.lipTop, 0.6), P(STAND.lipZ, 0, 0.6),
    P(-1, 0, 0.5), P(-14, cheekTop(-14), 3), P(STAND.back, cheekTop(STAND.back), 4), P(STAND.back, -STAND.base, 1),
  ]);
  // The slot runs low along the cheek, where it shows under the tablet's overhang.
  const slotAt = (z: number) => cheekTop(z) * 0.42;
  const slot = roundedPath([P(-58, slotAt(-58) + 4.5, 4.2), P(-148, slotAt(-148) + 4.5, 4.2), P(-148, slotAt(-148) - 4.5, 4.2), P(-58, slotAt(-58) - 4.5, 4.2)]).reverse();
  const toStand = new THREE.Matrix4().makeRotationY(Math.PI / 2);
  for (const s of [-1, 1]) {
    const x0 = s * STAND.cheek - STAND.cheekT / 2;
    const [flat, cut] = byFacing(plate(cheekOutline, [slot], x0, x0 + STAND.cheekT, 1.4));
    b.add(flat, m.bronze, inS(toStand));
    b.add(cut, m.chamfer, inS(toStand));
  }
  const ledge = roundedPath([P(STAND.front, -STAND.base, 1), P(STAND.front, STAND.lipTop, 1.2), P(STAND.lipZ, STAND.lipTop, 0.6), P(STAND.lipZ, 0, 0.6), P(STAND.behind, 0, 0.4), P(STAND.behind, -STAND.base, 0.8)]);
  const inner = STAND.cheek - STAND.cheekT / 2;
  const [ledgeFlat, ledgeCut] = byFacing(plate(ledge, [], -inner, inner, 0));
  b.add(ledgeFlat, m.bronze, inS(toStand));
  b.add(ledgeCut, m.chamfer, inS(toStand));
  // Small parts cast no shadow of their own: the desk's lamp draws every caster a second time.
  // The suede the tablet's edge stands on, and the rubber along each cheek's top.
  b.add(rbox(2 * inner - 1, STAND.liner, STAND.lipZ - STAND.behind - 0.6, 0.3, 1), m.rubber, inS(xf({ p: [0, STAND.liner / 2, (STAND.lipZ + STAND.behind) / 2 - 0.1] })), { shadow: false });
  const run = (-14 - (STAND.back + 4)) / cos;
  for (const s of [-1, 1]) {
    const zc = (STAND.back + 4 - 14) / 2;
    b.add(rbox(6, STAND.rubber, run, 0.35, 2), m.rubber, inS(xf({ p: [s * STAND.cheek, cheekTop(zc) + STAND.rubber / 2 / cos, zc], r: [STAND.tilt, 0, 0] })), { shadow: false });
  }
  // The rod that ties the cheeks behind, and the screws that hold it and the lip, on each cheek's outer face.
  b.add(new THREE.CylinderGeometry(4, 4, 2 * inner, 40).rotateZ(Math.PI / 2), m.copper, inS(xf({ p: [0, 7, STAND.back + 12] })));
  const screwHead = turned([[0, 0], [3.1, 0], [3.1, 1.7], [2.75, 2.3], [0, 2.3]], 36);
  const hex = new THREE.CircleGeometry(1.3, 6).translate(0, 0, 2.31);
  for (const s of [-1, 1]) for (const [z, y] of [[6.8, 1.9], [STAND.back + 12, 7]] as const) {
    const at = inS(xf({ p: [s * (STAND.cheek + STAND.cheekT / 2), y, z], r: [0, s * Math.PI / 2, 0] }));
    b.add(screwHead.clone().rotateX(Math.PI / 2), m.chamfer, at, { shadow: false });
    b.add(hex.clone(), m.band, at, { shadow: false });
  }

  // ---- the pencil, on its flat beside the tablet ------------------------------------------------------------------
  const [qx, qz] = PLACES.pencil;
  const pb = new Builder();
  // It rests on its flat, which is at -y in its own frame, so its middle is the flat's distance above the mat.
  const pen = new THREE.Matrix4().makeTranslation(qx, MAT.h + PEN.flat, qz).multiply(new THREE.Matrix4().makeRotationY(90 * DEG)).multiply(new THREE.Matrix4().makeTranslation(-PEN.len / 2, 0, 0));
  const R = PEN.r, F = PEN.flat, B = PEN.shoulder, rho = PEN.point, x0 = PEN.len - PEN.cone;
  // The cone: a round shoulder, a straight run, and a round point, its slope found so the whole is the cone's length.
  let k = (R - rho) / (PEN.cone - B / 2);
  for (let i = 0; i < 8; i++) {
    const a = Math.atan(k), end = B / 2 + (R - rho * Math.cos(a)) / k - rho * Math.sin(a) + rho;
    k *= (end - B / 2) / (PEN.cone - B / 2);
  }
  const alpha = Math.atan(k), sTan = B / 2 + (R - rho * Math.cos(alpha)) / k, centre = sTan - rho * Math.sin(alpha);
  const coneR = (s: number) => (s <= B ? R - (k * s * s) / (2 * B) : s <= sTan ? R - k * (s - B / 2) : Math.sqrt(Math.max(0, rho * rho - (s - centre) ** 2)));
  const sJoint = B / 2 + (R - PEN.joint) / k, groove = 0.1;
  // The back end is closed by a shallow dome, its edge well rounded, the flat side cut through it too. A face square to
  // the pencil turned away from every light and read as a grey cap.
  const stick: [number, number, number][] = [[0, 0, 0]];
  for (const u of [0.35, 0.65, 0.88]) stick.push([PEN.dome * u * u, (R - PEN.back) * u, (F - PEN.back) * u]);
  for (let a = 0; a <= 90; a += 15) {
    const c = Math.cos(a * DEG), s = Math.sin(a * DEG), inset = PEN.back * (1 - s);
    stick.push([PEN.dome + PEN.back * (1 - c), R - inset, F - inset]);
  }
  stick.push([x0, R, F]);
  for (let i = 1; i <= 6; i++) stick.push([x0 + (B * i) / 6, coneR((B * i) / 6), F]);
  // Under the flat the cone runs out of the flat: stations there keep that run out curved.
  for (let s = B + 0.5; s < sJoint - groove; s += 0.5) if (coneR(s) > F - 0.6) stick.push([x0 + s, coneR(s), F]);
  stick.push([x0 + sJoint - groove, coneR(sJoint - groove), F], [x0 + sJoint, PEN.joint - groove, F]);
  const tip: [number, number, number][] = [[x0 + sJoint, PEN.joint - groove, F], [x0 + sJoint + groove, coneR(sJoint + groove), F]];
  for (let a = alpha / DEG; a <= 90.001; a += (90 - alpha / DEG) / 8) tip.push([x0 + centre + rho * Math.sin(a * DEG), rho * Math.cos(a * DEG), F]);
  tip[tip.length - 1][1] = 0;
  // The pencil is too thin to shadow itself cleanly from the desk's lights: its shadow on the mat is the soft one below.
  pb.add(barrel(stick), m.pencil, pen, { shadow: false });
  pb.add(barrel(tip), m.nib, pen, { shadow: false });

  b.build(seat, 'tablet');
  pb.build(group, 'pencil');

  // ---- what it lays on the mat: soft shadows where it sits, and the screen's light --------------------------------
  const sg = shadowQuads([
    { c: [0, STAND.at - 1], h: [STAND.cheek + STAND.cheekT / 2, 11], corner: 1.5, k: 0.85, pad: 16 },
    ...[-1, 1].map((s) => ({ c: [s * STAND.cheek, STAND.at + (STAND.back + STAND.front) / 2] as [number, number], h: [STAND.cheekT / 2, (STAND.front - STAND.back) / 2] as [number, number], corner: 1.5, k: 0.85, pad: 16 })),
    { c: [0, STAND.at - 92], h: [T.hw - 6, 96], corner: 18, k: 0.22, pad: 20 },
  ], 0.25);
  const shadows = new THREE.Mesh(sg, m.shadow);
  shadows.name = 'tablet:shadows';
  shadows.renderOrder = 1;
  // The spill lies face up on the mat from the stand's lip out: its uv's v is 1 at the lip.
  const spillGeo = new THREE.PlaneGeometry(SPILL.w, SPILL.d).rotateX(-Math.PI / 2).translate(0, 0.35, STAND.at + STAND.front - 2 + SPILL.d / 2);
  spillGeo.setAttribute('cell', new THREE.Float32BufferAttribute(new Float32Array(16), 4));
  const spill = new THREE.Mesh(spillGeo, m.spill);
  spill.name = 'tablet:spill';
  spill.renderOrder = 2;
  for (const o of [shadows, spill]) { o.matrixAutoUpdate = false; o.updateMatrix(); seat.add(o); }
  // The pencil's own hairline of shadow along where it touches the mat, and a soft one round it.
  const penShadow = new THREE.Mesh(shadowQuads([{ c: [qx, qz + 6], h: [2.2, 75], corner: 1.5, k: 0.8, pad: 12 }], MAT.h + 0.25), m.shadow);
  penShadow.name = 'pencil:shadow';
  penShadow.renderOrder = 1;
  group.add(penShadow);

  // Seen alone there is no mat under it to take the screen's light.
  const alone = typeof location !== 'undefined' && new URLSearchParams(location.search).get('only') === 'tablet';
  seat.updateMatrix();

  // How a point of the desk is put into the tablet's own frame, for the cursor's light on the glass.
  const toTab = new THREE.Matrix4().multiplyMatrices(seat.matrix, tab).invert();
  const cur = new THREE.Vector3();
  const glassU = m.glass.userData.uniforms as { uCur: { value: THREE.Vector2 }; uSheen: { value: number } };
  // Where nothing plays the drawing is whole from the first: reduced motion, and the tier that draws only when asked.
  const quiet = (typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches) || tier === 'static';
  // The clock's time of the strike the drawing draws in from, or null when it is long past or was never told, and
  // the seconds since the strike as the desk last gave them.
  let struck: number | null = null, heard = -1;
  let last = -1, drawn: number = DRAW.over;
  return {
    group,
    alone: { at: ALONE.at, r: ALONE.r },
    update(s) {
      cur.copy(s.cursor).applyMatrix4(toTab);
      glassU.uCur.value.set(cur.x, cur.y);
      // A lit picture under the glass drowns what the glass reflects, as it does to the eye.
      glassU.uSheen.value = SHEEN * s.lights.room * (1 - 0.55 * s.lights.tablet);
      const k = s.lights.tablet;
      // How long the drawing has been drawing itself in. A new figure for the seconds since the strike says when the
      // strike was. Once the desk is told no more, the figure stands as it was and the drawing counts on by the clock
      // to its end. It is whole where nothing plays, while the tablet is dark, and where the strike is long past or
      // was never told: a held frame of the desk alone, a page with its lights already on, a tablet lit again with
      // no new strike.
      if (s.stream.since !== heard) {
        heard = s.stream.since;
        struck = heard <= DRAWS.told ? s.t - heard : null;
      }
      const d: number = quiet || k <= 0 || struck === null ? DRAW.over : Math.min(DRAW.over, Math.max(0, s.t - struck - DRAWS.from));
      if (d !== drawn) { drawn = d; display.material.uniforms.uDraw.value = d; }
      if (k !== last) {
        last = k;
        display.material.uniforms.uK.value = k * GLOW;
        m.spill.uniforms.uK.value = alone ? 0 : k * SPILL.k;
      }
      return d < DRAW.over;
    },
    dispose() {
      display.dispose();
      display.material.dispose();
      group.traverse((o) => { if (o instanceof THREE.Mesh) o.geometry.dispose(); });
      for (const mat of Object.values(m)) mat.dispose();
    },
  } satisfies DeskPart;
};
