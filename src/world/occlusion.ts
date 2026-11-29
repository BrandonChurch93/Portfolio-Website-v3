import * as THREE from 'three';
import type { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';

// The occlusion, kept from one frame to the next. Worked out whole it is the scene drawn a second time for its
// normals and depth and two passes over those: on the desk about 80 draws in every frame, for a picture that is the
// same in almost every frame, since a light costs it nothing and almost nothing on the desk moves.
// So what was worked out is kept. Before each frame the things that take part in it are looked at: where each
// stands, and the view they are seen by. With nothing changed none of it is worked out again, and only the blend
// onto the picture is drawn. Where something has moved (the PC's fans turn, the headphones swing) it is worked out
// again inside a box round where the thing was and where it is now, with as much room round that as a move can
// reach, and only the things that stand in the box are drawn. A pixel in the box comes out as it would with all of
// it worked out again: its noise is by its own place, and everything it reads is either new or has not moved. A
// change of view or of size works all of it out again, and so does a shape that bends.

export interface KeptOcclusion {
  // What was kept is thrown away: the next frame works all of it out again.
  again(): void;
  // How many frames worked all of it out, part of it and none of it, and the box of the last part, in the
  // occlusion's own pixels from its bottom left: for measuring.
  tally(): { whole: number; part: number; none: number; box: [number, number, number, number] | null };
}

type Box = [x0: number, y0: number, x1: number, y1: number];
type Kept = { at: Float64Array; geo: THREE.BufferGeometry; pos: number; order: number; from: number; many: number; inst: number; each: Float32Array | null; box: Box; near: number; seen: number };
type Inner = {
  normalRenderTarget: THREE.WebGLRenderTarget;
  gtaoRenderTarget: THREE.WebGLRenderTarget;
  pdRenderTarget: THREE.WebGLRenderTarget;
  gtaoMaterial: THREE.ShaderMaterial;
  pdMaterial: THREE.ShaderMaterial;
  _visibilityCache: THREE.Object3D[];
  _overrideVisibility(): void;
  _renderOverride(...a: unknown[]): void;
  _renderPass(renderer: THREE.WebGLRenderer, material: THREE.Material, target: THREE.WebGLRenderTarget | null, ...rest: unknown[]): void;
  render(...a: unknown[]): void;
};

// A box nothing is in, and one that is everywhere: a thing that cannot be placed, because part of it is behind the eye.
const none = (): Box => [Infinity, Infinity, -Infinity, -Infinity];
const EVERYWHERE: Box = [-Infinity, -Infinity, Infinity, Infinity];
const add = (a: Box, b: Box) => { a[0] = Math.min(a[0], b[0]); a[1] = Math.min(a[1], b[1]); a[2] = Math.max(a[2], b[2]); a[3] = Math.max(a[3], b[3]); };
// Which sending of a shape's points this is: it goes up each time they are changed.
const sent = (g: THREE.BufferGeometry): number => {
  const a = g.getAttribute('position') as THREE.BufferAttribute | THREE.InterleavedBufferAttribute | undefined;
  return !a ? 0 : (a as THREE.InterleavedBufferAttribute).isInterleavedBufferAttribute ? (a as THREE.InterleavedBufferAttribute).data.version : (a as THREE.BufferAttribute).version;
};
// And which sending of the order its points are joined in.
const joined = (g: THREE.BufferGeometry): number => (g.index ? g.index.version : -1);
// A shape that bends, by bones or by one shape blended into another, moves with nothing here to tell of it.
const bends = (m: THREE.Mesh): boolean => (m as THREE.SkinnedMesh).isSkinnedMesh === true || (m.morphTargetInfluences?.length ?? 0) > 0;

export function keepOcclusion(pass: GTAOPass, scene: THREE.Scene, camera: THREE.PerspectiveCamera): KeptOcclusion {
  const P = pass as unknown as Inner;
  const kept = new Map<THREE.Mesh, Kept>();
  const view = { w: 0, h: 0, at: new THREE.Matrix4(), lens: new THREE.Matrix4(), eye: new THREE.Matrix4(), both: new THREE.Matrix4() };
  const count = { whole: 0, part: 0, none: 0, box: null as [number, number, number, number] | null };
  // What this frame works out: all of it, nothing, or the box the normals and depth are drawn in again.
  let fresh = false, frame = 0, todo: 'whole' | null | Box = 'whole';
  // The three pictures on the graphics card that hold what was worked out. Made again (a new size, a context the
  // browser dropped and gave back) they are empty, and all of it is worked out again.
  let gl: THREE.WebGLRenderer | null = null, held: unknown[] = [];
  const own = () => (gl ? [P.normalRenderTarget, P.gtaoRenderTarget, P.pdRenderTarget].map((t) => (gl!.properties.get(t.texture) as { __webglTexture?: unknown }).__webglTexture) : []);
  const ball = new THREE.Sphere(), one = new THREE.Matrix4(), p = new THREE.Vector4();

  // A ball of the world, added to a box in the occlusion's pixels: the eight corners of the cube round it. It hands
  // back how near the eye it comes.
  const place = (box: Box): number => {
    const { x, y, z } = ball.center, r = ball.radius, e = view.eye.elements;
    for (let i = 0; i < 8; i++) {
      p.set(x + (i & 1 ? r : -r), y + (i & 2 ? r : -r), z + (i & 4 ? r : -r), 1).applyMatrix4(view.both);
      if (p.w <= 1e-6) { add(box, EVERYWHERE); break; }
      const px = (p.x / p.w * 0.5 + 0.5) * view.w, py = (p.y / p.w * 0.5 + 0.5) * view.h;
      box[0] = Math.min(box[0], px); box[1] = Math.min(box[1], py); box[2] = Math.max(box[2], px); box[3] = Math.max(box[3], py);
    }
    return -(e[2] * x + e[6] * y + e[10] * z + e[14]) - r;
  };

  // Where a thing stands now, written down. One of many copies of a shape is placed copy by copy.
  const note = (m: THREE.Mesh, k: Kept | undefined): Kept => {
    const g = m.geometry, many = (m as THREE.InstancedMesh).isInstancedMesh ? (m as THREE.InstancedMesh) : null;
    if (!g.boundingSphere) g.computeBoundingSphere();
    const round = g.boundingSphere!, box = none();
    let near = Infinity;
    if (many) {
      for (let i = 0; i < many.count; i++) {
        many.getMatrixAt(i, one);
        ball.copy(round).applyMatrix4(one.premultiply(m.matrixWorld));
        near = Math.min(near, place(box));
      }
    } else {
      ball.copy(round).applyMatrix4(m.matrixWorld);
      near = place(box);
    }
    const at = k?.at ?? new Float64Array(16);
    at.set(m.matrixWorld.elements);
    const each = many ? (k?.each && k.each.length === many.count * 16 ? k.each : new Float32Array(many.count * 16)) : null;
    if (each && many) each.set(many.instanceMatrix.array.subarray(0, each.length));
    return { at, geo: g, pos: sent(g), order: joined(g), from: g.drawRange.start, many: g.drawRange.count, inst: many ? many.instanceMatrix.version : -1, each, box, near, seen: frame };
  };

  // Whether a thing stands where it was written down. Copies sent again as they were have not moved.
  const still = (m: THREE.Mesh, k: Kept): boolean => {
    const e = m.matrixWorld.elements;
    for (let i = 0; i < 16; i++) if (e[i] !== k.at[i]) return false;
    const g = m.geometry;
    if (g !== k.geo || sent(g) !== k.pos || joined(g) !== k.order || g.drawRange.start !== k.from || g.drawRange.count !== k.many) return false;
    const many = (m as THREE.InstancedMesh).isInstancedMesh ? (m as THREE.InstancedMesh) : null;
    if (!many) return k.inst === -1;
    if (!k.each || k.each.length !== many.count * 16) return false;
    if (many.instanceMatrix.version === k.inst) return true;
    const a = many.instanceMatrix.array;
    for (let i = 0; i < k.each.length; i++) if (a[i] !== k.each[i]) return false;
    k.inst = many.instanceMatrix.version;
    return true;
  };

  // A box of whole pixels, with room round it, as a render target takes it: held inside the target.
  const cut = (t: THREE.WebGLRenderTarget, b: Box, room: number) => {
    const x0 = Math.max(0, Math.floor(b[0]) - room), y0 = Math.max(0, Math.floor(b[1]) - room);
    const x1 = Math.min(t.width, Math.ceil(b[2]) + room), y1 = Math.min(t.height, Math.ceil(b[3]) + room);
    t.scissorTest = true;
    t.scissor.set(x0, y0, Math.max(0, x1 - x0), Math.max(0, y1 - y0));
  };

  // three hides what takes no part before it draws the normals and depth. What is left is looked at here.
  const hide = P._overrideVisibility.bind(P);
  P._overrideVisibility = () => {
    hide();
    frame++;
    const T = P.normalRenderTarget, radius = P.gtaoMaterial.uniforms.radius.value as number;
    // A radius given in pixels of the screen is not followed here: all of it is worked out each time, as before.
    const all = !fresh || T.width !== view.w || T.height !== view.h || !camera.matrixWorld.equals(view.at) || !camera.projectionMatrix.equals(view.lens) || P.gtaoMaterial.defines.SCREEN_SPACE_RADIUS === 1 || own().some((t, i) => !t || t !== held[i]);
    if (all) {
      kept.clear();
      view.w = T.width;
      view.h = T.height;
      view.at.copy(camera.matrixWorld);
      view.lens.copy(camera.projectionMatrix);
      view.eye.copy(camera.matrixWorld).invert();
      view.both.multiplyMatrices(view.lens, view.eye);
    }
    const moved = none();
    let n = 0, near = Infinity;
    scene.traverseVisible((o) => {
      const m = o as THREE.Mesh;
      if (!m.isMesh) return;
      n++;
      if (bends(m)) add(moved, EVERYWHERE);
      let k = kept.get(m);
      if (k && still(m, k)) k.seen = frame;
      else {
        if (k) add(moved, k.box);
        k = note(m, k);
        add(moved, k.box);
        kept.set(m, k);
      }
      near = Math.min(near, k.near);
    });
    // What is no longer drawn here leaves its place to be worked out again.
    if (kept.size !== n) for (const [m, k] of kept) if (k.seen !== frame) { add(moved, k.box); kept.delete(m); }
    if (all || !Number.isFinite(moved[0] + moved[1] + moved[2] + moved[3])) { todo = all || moved[0] < moved[2] ? 'whole' : null; return; }
    todo = moved;
    // How far a move reaches. A pixel's occlusion reads the depth as far from it as its radius is drawn at its own
    // distance, which is furthest for the nearest thing there is. The denoise then reads as far as its radius, turned
    // by a noise that can stretch it by the root of two. Two pixels more for each, for the texel either lands in.
    const lens = camera.projectionMatrix.elements, per = Math.max(lens[0] * T.width, lens[5] * T.height) / 2;
    const reach = Math.ceil((radius * per) / Math.max(camera.near, near)) + 2, soft = Math.ceil((P.pdMaterial.uniforms.radius.value as number) * Math.SQRT2) + 2;
    cut(T, moved, 1);
    cut(P.gtaoRenderTarget, moved, 1 + reach);
    cut(P.pdRenderTarget, moved, 1 + reach + soft);
    // Only what stands in the box is drawn. A thing with others under it is left: hidden, it would hide them too.
    const x0 = Math.floor(moved[0]) - 1, y0 = Math.floor(moved[1]) - 1, x1 = Math.ceil(moved[2]) + 1, y1 = Math.ceil(moved[3]) + 1;
    scene.traverseVisible((o) => {
      const k = kept.get(o as THREE.Mesh);
      if (!k || o.children.length || (k.box[0] <= x1 && k.box[2] >= x0 && k.box[1] <= y1 && k.box[3] >= y0)) return;
      o.visible = false;
      P._visibilityCache.push(o);
    });
  };

  const draw = P._renderOverride.bind(P);
  P._renderOverride = (...a) => { if (todo !== null) draw(...a); };
  const sheet = P._renderPass.bind(P);
  P._renderPass = (renderer, material, target, ...rest) => {
    if (todo === null && (target === P.gtaoRenderTarget || target === P.pdRenderTarget)) return;
    sheet(renderer, material, target, ...rest);
  };
  const render = P.render.bind(P);
  P.render = (...a) => {
    gl = a[0] as THREE.WebGLRenderer;
    render(...a);
    held = own();
    if (todo === 'whole') count.whole++;
    else if (todo === null) count.none++;
    else {
      count.part++;
      const s = P.pdRenderTarget.scissor;
      count.box = [s.x, s.y, s.z, s.w];
      for (const t of [P.normalRenderTarget, P.gtaoRenderTarget, P.pdRenderTarget]) { t.scissorTest = false; t.scissor.set(0, 0, t.width, t.height); }
    }
    fresh = true;
  };

  return {
    again() { fresh = false; },
    tally: () => ({ ...count }),
  };
}
