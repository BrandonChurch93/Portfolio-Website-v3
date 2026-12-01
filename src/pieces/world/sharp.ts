import * as THREE from 'three';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import type { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { SMAABlendShader } from 'three/addons/shaders/SMAAShader.js';
import { registry } from '../../hooks/registry';
import { handheld } from '../../world/device';
import type { Stage } from '../../world/stage';

// The city at the screen's own density, where the world's canvas has fewer pixels than the screen: an iPad, whose
// canvas is held to HANDHELD.world for memory, or a desktop zoomed past 100 percent. What of the city never changes
// on the screen (the stone and the bays of the towers and the spire, the land, the stand ins: everything there that
// takes no glint, no time and no core) is drawn once at the screen's density, through a copy of the canvas's own
// chain, and kept as a picture in a plain 2D canvas under the world's canvas. A 2D picture costs WebKit about 9 bytes
// a pixel, where the world's canvas costs about 150 (LOG.md, Nov 16).
// The world's canvas draws those things clear, with their depth: each still material clears itself at the start of its
// own shader (own()), so its depth and anything gilded on the same face are as they were and its light is not worked
// out there, and the land, laid from the kept pictures, is cleared by a twin drawn over it a hair nearer. So the
// picture shows through, and everything else stands in front of them and behind them as it did. Not where a tree or
// anything else with a soft edge is over them: that edge is mixed with what is behind it before the tone curve, and
// over a clear pixel it would be mixed after it, a brighter fringe. There they stay as the canvas draws them.
// The picture is drawn in strips, one a frame, each read back without waiting, and shown whole once all are in. Both
// canvases cover the same box and map the same view onto it.
// A picture may be made over one that is up (begin's `over`): the world has more in it than the picture that is up
// was taken of, the rest of it made after the first screen. The one that is up stays up, and the canvas goes on
// clearing what it cleared, until the new one is whole. Then they change places in one frame (change), so the city
// is never seen soft between the two.

export interface SharpParts {
  // What never changes: drawn into the picture, and cleared in the world's canvas, each by its own material
  // (own(), before the world's programs are made). And of those, what is laid in from the kept pictures (the land),
  // which is cleared by a twin drawn over it a hair nearer.
  statics: THREE.Mesh[];
  laid: THREE.Mesh[];
  // What else is drawn round their edges, in the picture only, and only in a ring of a canvas pixel round them: where
  // the canvas clears a pixel the picture has some other thing in, that thing shows and not the page behind.
  behind: THREE.Mesh[];
  // What may stand over them with a soft edge: where any of it is, nothing is cleared.
  over: THREE.Object3D[];
  // What rides over them and is the canvas's alone (TRIAL 126). Where one goes behind a still thing and comes out
  // beside it against the open sky, that much of the still thing's edge stays the canvas's too (meet, in sharpen).
  rides: THREE.Mesh[];
  // How much of the canvas they cover, from this far down it to this far, in CSS pixels of the stage.
  band: [number, number];
  // Sets the camera to show this much of the stage, from this far down it, in its CSS pixels, or puts it back.
  view(top: number | null, tall?: number): void;
}

export interface Sharp {
  // Sets the canvas's own edge smoothing to mix a cleared pixel as the canvas holds it: again after its passes are made new.
  edges(): void;
  // What it holds, for a script: whether it is shown, the picture's size, whether the canvas's passes are set for it,
  // and whether an older picture is still up under a newer one.
  state(): { shown: boolean; size: [number, number]; marked: boolean; held: boolean; old: boolean };
  // The screen has more pixels than the canvas.
  wanted(): boolean;
  // A picture is shown, and the canvas is to clear in front of it.
  ready(): boolean;
  // A picture is in the making.
  busy(): boolean;
  // Begins a picture. over: the one that is up stays up, and what the canvas clears stays as it is, until the new
  // one is whole.
  begin(parts: SharpParts, over?: boolean): void;
  // Lets a still thing's own material clear itself where the canvas clears: called before its program is made. Drawn
  // by a twin over it, a thing gilded on the same face (the spire's gold on its stone) was cleared with it.
  own(m: THREE.Mesh): void;
  // Lets a thing with a cover of its own (the spire's ring) be laid by the canvas over a cleared pixel: called before
  // its program is made (TRIAL 126).
  rides(m: THREE.Mesh): void;
  // One strip of the picture, after a frame. Or all of them, waited for.
  step(all?: boolean): void;
  // The clearing on or off, for the frame about to be drawn. Turned on, a new picture that waited takes the old
  // one's place first.
  holes(on: boolean): void;
  drop(): void;
  dispose(): void;
}

// A cleared pixel is marked by a cover under nothing, which the canvas's last two passes carry through and the screen
// reads as clear. The edge smoothing mixes two colors as light, raised to a power, and their cover straight: beside a
// clear pixel that makes a color brighter than its cover, which WebKit lays over a bright picture under it wrapped
// round, cyan specks on every edge of the city. Over the dark sky it never showed. So beside a cleared pixel the two
// are mixed straight, and a pixel next to one is held to its cover (HELD). The world's empty ground is clear too and
// is not marked: away from a cleared pixel the color of an edge is mixed as it always was.
// The picture also lies under edges the canvas goes on drawing itself, further from a cleared pixel than that: the
// spire's cap, the pyramid's tip. There a lit edge brighter than its cover and the picture under it summed past white.
// So in the canvas's own passes every other mixed pixel covers as much as it is bright (RAISED), as finish() has it
// one pass before: nothing leaves the canvas brighter than its cover, whatever is under it. The picture's own pass
// keeps HELD alone: its color is cut to its cover as it is put down, and more cover would thicken its every edge.
const MARK = 'gl_FragColor = s * ( e.x * e.y );';
const MARKED = 'gl_FragColor = c.a < 0.0 ? vec4( 0.0, 0.0, 0.0, - 1.0 ) : s * ( e.x * e.y );';
const BLEND = 'C.xyz = pow(C.xyz, vec3(2.2));';
const STRAIGHT = 'if ( min( C.a, Cop.a ) < 0.0 ) return mix( max( C, 0.0 ), max( Cop, 0.0 ), s );\n\t\t\t\t';
const LIGHT = 'mixed.xyz = pow(mixed.xyz, vec3(1.0 / 2.2));';
const HELD = `${LIGHT}
				vec2 at = texcoord - sign( offset ) * resolution;
				float least = 1.0;
				for ( int i = - 2; i <= 2; i ++ ) for ( int j = - 2; j <= 2; j ++ ) least = min( least, texture2D( colorTex, at + vec2( float( i ), float( j ) ) * resolution, 0.0 ).a );
				float most = max( mixed.r, max( mixed.g, mixed.b ) );
				if ( least < 0.0 && most > mixed.a ) mixed.rgb *= max( mixed.a, 0.0 ) / most;`;
const RAISED = `${HELD}
				else mixed.a = max( mixed.a, most );`;
const patch = (m: THREE.ShaderMaterial | THREE.RawShaderMaterial, from: string, to: string): boolean => {
  if (m.fragmentShader.includes(to)) return true;
  if (!m.fragmentShader.includes(from)) return false;
  m.fragmentShader = m.fragmentShader.replace(from, to);
  m.needsUpdate = true;
  return true;
};
const straight = (smaa: SMAAPass, to = HELD): boolean => {
  const m = (smaa as unknown as { _materialBlend: THREE.ShaderMaterial })._materialBlend;
  return patch(m, BLEND, STRAIGHT + BLEND) && patch(m, LIGHT, to);
};

// How many of the picture's rows a strip draws, and how many more above and below it for the edge smoothing to see.
const STRIP = { rows: 160, over: 24 };
// The trees' cover is found at this share of the canvas's density, which also spreads it by a few pixels: a tree
// sways a little.
const COVER = 0.25;

type Job = { no: number; density: number; rows: number; wide: number; next: number; pending: number; done: boolean; whole: boolean; gone: boolean; scene?: THREE.WebGLRenderTarget; toned?: THREE.WebGLRenderTarget; out?: THREE.WebGLRenderTarget; which?: THREE.WebGLRenderTarget; smaa?: SMAAPass };
// How far round a still thing, in the picture's pixels, what is behind its edge is kept. And how far round a tree, in
// the canvas's pixels, the still things are left as the canvas draws them.
const RING = 3, KEPT = 3;
// And how far under the rim of what the canvas keeps the picture runs, in the canvas's pixels. Two and not one: beside
// a cleared pixel the edge smoothing lowers the cover of the outermost kept one, and the browser, fitting the canvas
// to the screen, mixes that into the next one in. Under one pixel only, the next had no picture under it and the
// page's ground showed there, a dark dash at a patch's edge (number 191). KEPT went from 2 to 3 with it, so round a
// tree the picture is left empty where it was, within KEPT less UNDER of the tree's cover. The rim is two pixels wide
// and no longer one, and beside the open sky the picture is left empty under the inner one alone, where it was.
const UNDER = 2;
// On a handheld nothing is kept round a tree (number 273): the trees' cover is not drawn there, so the map below is
// empty and the picture lies under every tree's edge. The map has one reason, an edge brighter than its cover over a
// picture, and number 192 meets it everywhere: what still leaves the canvas brighter than its cover is a pixel or
// three, by one level of 255. A patch there would mend those and no more, and be city drawn at the canvas's density,
// soft beside the picture. Before this rule a slip in the map's arithmetic emptied the map wherever a handheld's
// buffer was a part of a pixel over in its width, and where it was whole (an iPad 1180 wide at the low grade, its
// canvas's ratio 1) patches were kept.

export function sharpen(stage: Stage, canvas: HTMLCanvasElement, most: number): Sharp | null {
  const finish = stage.composer.passes.find((p) => (p as ShaderPass).material?.name === 'finish') as ShaderPass | undefined;
  const source = finish?.material.fragmentShader ?? '', RIM = 'min( vUv, 1.0 - vUv )';
  if (!source.includes(RIM) || !source.includes(MARK) || typeof document === 'undefined' || !SMAABlendShader.fragmentShader.includes(BLEND) || !SMAABlendShader.fragmentShader.includes(LIGHT)) return null;
  const r = stage.renderer;
  const edges = () => {
    for (const p of stage.composer.passes) {
      if (p instanceof SMAAPass) straight(p, RAISED);
      if ((p as ShaderPass).material?.name === 'finish') patch((p as ShaderPass).material, MARK, MARKED);
    }
  };
  // The picture's canvas is in the page only while there is a picture: on a screen that needs none (a desktop at its
  // own density) nothing is added to the page at all.
  let under: HTMLCanvasElement | null = null, pen: CanvasRenderingContext2D | null = null;
  // While a picture is made over one that is up: the one that is up, what the canvas is to clear once the new one
  // has its place (next, and the land's twins put aside), and whether the new one is whole and waits for the next
  // frame (swap).
  let up: HTMLCanvasElement | null = null, next: { keep: THREE.DataTexture; held: [number, number, number, number] } | null = null, aside: THREE.Mesh[] = [], swap = false;
  const away = (c: HTMLCanvasElement | null) => { if (c) { c.width = c.height = 0; c.remove(); } };
  const unhang = () => { away(under); away(up); under = up = null; pen = null; };

  // The clearing: each still thing drawn again over itself, a hair nearer, clear and where no tree is.
  const cover = new THREE.WebGLRenderTarget(1, 1, { depthBuffer: false });
  // TRIAL 126, the mend. A riding thing is in no picture. Where it goes behind a still thing, its last pixel beside
  // that thing's edge stands next to a cleared one, and the canvas's edge smoothing thins it as it thins a kept
  // pixel at a patch's rim. Under a kept pixel the picture holds the same stone. Under the rider it holds nothing:
  // the sky showed through, a dark notch in the ring where it comes out from behind the spire's lit side. So that
  // place is taken as a tree's cover is: round it the still thing stays the canvas's, which draws its edge and the
  // rider together as it did before the trial. It is found by drawing, once with each picture and never in a frame:
  // the still things, flat and white, and over them the riders only where they are behind one, each taking from a
  // pixel the share of it it covers (touch). At the canvas's own pixels, in the riders' own rows. Not on a
  // handheld, where the map keeps nothing (number 273).
  const touch = new THREE.WebGLRenderTarget(1, 1);
  const HIDDEN = { depthTest: true, depthFunc: THREE.GreaterDepth, blending: THREE.CustomBlending, blendEquation: THREE.AddEquation, blendSrc: THREE.ZeroFactor, blendDst: THREE.OneMinusSrcAlphaFactor, blendSrcAlpha: THREE.OneFactor, blendDstAlpha: THREE.OneMinusSrcAlphaFactor } as const;
  const LAID = Object.keys(HIDDEN) as (keyof typeof HIDDEN)[];
  let met: { left: number; top: number; wide: number; tall: number; px: Uint8Array } | null = null;
  const band = new THREE.Vector4(), held = new THREE.Vector4();
  // Which of the canvas's pixels keep their still things: one byte a pixel of the band, made from the trees' cover.
  let keep = new THREE.DataTexture(new Uint8Array(1), 1, 1, THREE.RedFormat, THREE.UnsignedByteType);
  const clears = new Map<THREE.Side, THREE.ShaderMaterial>();
  const clearer = (side: THREE.Side) => {
    let m = clears.get(side);
    if (!m) {
      m = new THREE.ShaderMaterial({
        uniforms: { uSharpKeep: { value: keep }, uSharpHeld: { value: held } },
        vertexShader: 'void main() { vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 ); gl_Position = projectionMatrix * mvPosition; }',
        fragmentShader: 'uniform sampler2D uSharpKeep; uniform vec4 uSharpHeld; void main() { if ( texture2D( uSharpKeep, vec2( gl_FragCoord.x * uSharpHeld.x, ( uSharpHeld.y - gl_FragCoord.y - uSharpHeld.z ) * uSharpHeld.w ) ).r > 0.5 ) discard; gl_FragColor = vec4( 0.0, 0.0, 0.0, - 1.0 ); }',
        side, depthWrite: false, depthFunc: THREE.LessEqualDepth, polygonOffset: true, polygonOffsetFactor: 0, polygonOffsetUnits: -8, toneMapped: false,
      });
      clears.set(side, m);
    }
    return m;
  };
  // A still material clears itself at the very start of its own shader, so its depth and what stands on the same face
  // are as they always were, and its own light is not worked out where the picture shows instead. All but a cleared
  // pixel that touches a kept one (the map's middle value): that one works its light out like a kept one and is
  // cleared at the end. A drawer shades in blocks of 2 by 2, and a kept pixel takes its differences (fwidth, dFdx,
  // dFdy, which level of a texture) from the others of its block. Beside one that had left at the start they are
  // undefined: on one software drawer a row of a wall along a patch's edge came out near black (number 191).
  const MAIN = 'void main() {';
  const OWN = `uniform sampler2D uSharpKeep; uniform vec4 uSharpHeld; uniform float uSharpOn;
void sharpMain() {`;
  const CLEARS = `
void main() {
	float sharpKeep = uSharpOn > 0.5 ? texture2D( uSharpKeep, vec2( gl_FragCoord.x * uSharpHeld.x, ( uSharpHeld.y - gl_FragCoord.y - uSharpHeld.z ) * uSharpHeld.w ) ).r : 1.0;
	if ( sharpKeep < 0.125 ) { gl_FragColor = vec4( 0.0, 0.0, 0.0, - 1.0 ); return; }
	sharpMain();
	if ( sharpKeep < 0.5 ) gl_FragColor = vec4( 0.0, 0.0, 0.0, - 1.0 );
}`;
  // On a handheld the shader's own lines are as they were: nothing is kept there (number 273), so no cleared pixel
  // touches a kept one.
  const hand = handheld();
  const WAS_MAIN = 'uniform sampler2D uSharpKeep; uniform vec4 uSharpHeld; uniform float uSharpOn;\nvoid main() {\n\tif ( uSharpOn > 0.5 && texture2D( uSharpKeep, vec2( gl_FragCoord.x * uSharpHeld.x, ( uSharpHeld.y - gl_FragCoord.y - uSharpHeld.z ) * uSharpHeld.w ) ).r < 0.5 ) { gl_FragColor = vec4( 0.0, 0.0, 0.0, - 1.0 ); return; }';
  // A thing owned while a picture is up or in the making is in neither (the stand ins, made with the rest of the
  // world): it clears itself by a flag of its own (late), which is on only under a picture begun after it was owned.
  // Until then the canvas draws it, over the picture that is up.
  const on = { value: 0 }, late = { value: 0 }, keeps = { value: keep };
  let need = 0, since = 0;
  const owned = new WeakSet<THREE.Material>();
  const own = (mesh: THREE.Mesh) => {
    for (const m of [mesh.material].flat()) {
      if (owned.has(m)) continue;
      owned.add(m);
      const waits = shown || !!job;
      if (waits) need = made + 1;
      const was = m.onBeforeCompile, key = m.customProgramCacheKey;
      m.onBeforeCompile = (sh, renderer) => {
        was.call(m, sh, renderer);
        Object.assign(sh.uniforms, { uSharpKeep: keeps, uSharpHeld: { value: held }, uSharpOn: waits ? late : on });
        // Its own main becomes a function, called by a main that reads the map. Only a shader with the one main.
        if (hand) sh.fragmentShader = sh.fragmentShader.replace(MAIN, WAS_MAIN);
        else if (sh.fragmentShader.split(MAIN).length === 2) sh.fragmentShader = sh.fragmentShader.replace(MAIN, OWN) + CLEARS;
      };
      m.customProgramCacheKey = () => `${key.call(m)}:sharp`;
      m.needsUpdate = true;
    }
  };
  // A thing laid over the still things with a cover of its own. A cleared pixel is marked by a cover of minus 1, and
  // laid on it as on anything else (its cover, plus what is there times the rest) a half covered edge came out at
  // twice its cover less 1: under nothing below half, and with more light than cover above it. So while the clearing
  // is on the larger of the two covers is taken (holes): its own over a mark or over the night, 1 over anything the
  // canvas draws. And its material is told where the canvas clears (sharpCleared): there the page lays it on the
  // picture after the screen's encoding, as it lays it on the night.
  const riding = new Set<THREE.Material>();
  const rides = (mesh: THREE.Mesh) => {
    for (const m of [mesh.material].flat()) {
      if (riding.has(m)) continue;
      riding.add(m);
      const was = m.onBeforeCompile, key = m.customProgramCacheKey;
      m.onBeforeCompile = (sh, renderer) => {
        was.call(m, sh, renderer);
        Object.assign(sh.uniforms, { uSharpKeep: keeps, uSharpHeld: { value: held }, uSharpOn: on });
        sh.fragmentShader = sh.fragmentShader.replace('void main() {', 'uniform sampler2D uSharpKeep; uniform vec4 uSharpHeld; uniform float uSharpOn;\nfloat sharpCleared() { return uSharpOn > 0.5 && texture2D( uSharpKeep, vec2( gl_FragCoord.x * uSharpHeld.x, ( uSharpHeld.y - gl_FragCoord.y - uSharpHeld.z ) * uSharpHeld.w ) ).r < 0.5 ? 1.0 : 0.0; }\nvoid main() {');
      };
      m.customProgramCacheKey = () => `${key.call(m)}:rides`;
      m.defines = { ...m.defines, SHARP_RIDES: '' };
      m.needsUpdate = true;
    }
  };
  const twins = new THREE.Group();
  twins.visible = false;
  twins.matrixAutoUpdate = false;
  stage.scene.add(twins);
  // So that their program is made with the rest before the first frame, and not in the frame that first needs it.
  const ahead: THREE.Mesh[] = [THREE.FrontSide, THREE.DoubleSide, THREE.BackSide].map((side) => {
    const m = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(new Array(9).fill(0), 3)), clearer(side));
    m.frustumCulled = false;
    m.visible = false;
    stage.scene.add(m);
    return m;
  });

  // Which of the picture's pixels a still thing is in front in: the still things white, the rest black. And where the
  // picture has nothing at all: there, and only there, the map has no cover.
  const flats = new Map<string, THREE.ShaderMaterial>();
  const flat = (side: THREE.Side, on: boolean) => {
    const key = `${side}${on}`;
    let m = flats.get(key);
    if (!m) {
      m = new THREE.ShaderMaterial({ vertexShader: 'void main() { vec4 mvPosition = modelViewMatrix * vec4( position, 1.0 ); gl_Position = projectionMatrix * mvPosition; }', fragmentShader: `void main() { gl_FragColor = vec4( vec3( ${on ? '1.0' : '0.0'} ), 1.0 ); }`, side, toneMapped: false });
      flats.set(key, m);
    }
    return m;
  };
  for (const side of [THREE.FrontSide, THREE.DoubleSide, THREE.BackSide]) for (const on of [true, false]) {
    const m = new THREE.Mesh(ahead[0].geometry, flat(side, on));
    m.frustumCulled = false;
    m.visible = false;
    stage.scene.add(m);
    ahead.push(m);
  }

  const tone = new THREE.RawShaderMaterial({
    uniforms: { tDiffuse: { value: null }, toneMappingExposure: { value: 1 }, uRim: { value: new THREE.Vector4(0, 0, 1, 1) } },
    vertexShader: 'precision highp float; uniform mat4 modelViewMatrix; uniform mat4 projectionMatrix; uniform vec4 uRim; attribute vec3 position; attribute vec2 uv; varying vec2 vUv; varying vec2 vRim; void main() { vUv = uv; vRim = uRim.xy + uv * uRim.zw; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }',
    fragmentShader: source.replace('varying vec2 vUv;', 'varying vec2 vUv;\nvarying vec2 vRim;').replace(RIM, 'min( vRim, 1.0 - vRim )'),
  });
  const quad = new FullScreenQuad(tone);
  // The picture's edge smoothing: one pass, made here and kept for the life of the page. A pass loads its two lookup
  // pictures as images, which come a task or more after it is made, and on a busy page many frames after. Made new
  // with each picture, it drew that picture's first strip, and in a frozen frame every strip, before they had come:
  // with no smoothing at all. So it is made once, and no strip is drawn until both have come (step); settle() waits
  // for them as well. One that fails counts as come: a picture with hard edges is better than none. The pass's two
  // buffers are held only while a picture is being made.
  const smooth = new SMAAPass();
  straight(smooth);
  let lookups = 0;
  for (const name of ['_areaTexture', '_searchTexture']) {
    const im = (smooth as unknown as Record<string, THREE.Texture | undefined>)[name]?.image as HTMLImageElement | undefined;
    if (!im?.addEventListener) continue;
    lookups++;
    void registry.track(new Promise<void>((come) => {
      const got = () => { im.removeEventListener('load', got); im.removeEventListener('error', got); lookups--; come(); };
      im.addEventListener('load', got);
      im.addEventListener('error', got);
    }));
  }

  let parts: SharpParts | null = null, job: Job | null = null, shown = false;
  // Which of the canvas's pixels in the band clear nothing because a tree is near: where the trees' cover is, spread by
  // KEPT pixels so that the edges the canvas draws there, which may be brighter than their cover, lie over no picture.
  // Under those the picture is left empty: a picture under such an edge is what WebKit wraps round. All but their
  // outermost UNDER pixels (rim), which hold no tree's edge: the browser, fitting the canvas to the screen, mixes the
  // outermost with the clear one beside it, and with no picture under it the page's dark ground showed through the
  // mix, a thin dark seam round every patch. Under the rim the picture is left empty only where it ends within RING
  // pixels: there the canvas's pixel may be a still thing's own edge against the sky, brighter than its cover. All but
  // under the rim's outermost pixel: that one the edge smoothing lowers, and with no picture under it the ground
  // showed through it there too, a dark thread under a dome's rim. It is held to its cover like every other pixel the
  // canvas leaves (number 192), so with the picture under it it sums to no more than white.
  let shut: { wide: number; top: number; tall: number; at: Uint8Array; rim: Uint8Array } | null = null, shutting: Promise<void> | null = null, made = 0;
  // What the canvas clears from now on: by the newest picture's map.
  const clearBy = () => {
    if (!next) return;
    keep.dispose();
    keep = next.keep;
    for (const m of clears.values()) m.uniforms.uSharpKeep.value = keep;
    keeps.value = keep;
    held.set(...next.held);
    next = null;
  };
  const spread = (px: Uint8Array, cw: number, ch: number) => {
    // The canvas has whole rows and whole columns, and the buffer's size may be a part of a pixel over (a stage 1799
    // tall at 1.5 is 2698.5): the map is laid out, and read, by the whole ones.
    const read = stage.composer.readBuffer, W = Math.floor(read.width), H = read.height, k = H / stage.height, b = parts!.band;
    const far = KEPT, E = far - UNDER;
    const top = Math.floor(b[0] * k), tall = Math.ceil(b[1] * k) - top, at = new Uint8Array(W * tall), empty = new Uint8Array(W * tall);
    // The cleared pixels that touch a kept one: what is within one more pixel of a tree's cover than the kept are.
    const beside = new Uint8Array(W * tall), B = far + 1;
    // The kept pixels but their outermost: where the picture is left empty if it ends near.
    const inner = new Uint8Array(W * tall), I = far - 1;
    const texel = (u: number, v: number) => px[(Math.min(ch - 1, Math.max(0, v)) * cw + Math.min(cw - 1, Math.max(0, u))) * 4 + 3] / 255;
    const seen = new Uint8Array(W * tall);
    for (let y = 0; y < tall; y++) {
      const v = ((H - (top + y) - 0.5 - band.y) * band.z) * ch - 0.5, v0 = Math.floor(v), fv = v - v0;
      for (let x = 0; x < W; x++) {
        const u = (x + 0.5) * band.x * cw - 0.5, u0 = Math.floor(u), fu = u - u0;
        const a = (texel(u0, v0) * (1 - fu) + texel(u0 + 1, v0) * fu) * (1 - fv) + (texel(u0, v0 + 1) * (1 - fu) + texel(u0 + 1, v0 + 1) * fu) * fv;
        if (a > 0.002) seen[y * W + x] = 1;
      }
    }
    // And where a rider comes out from behind a still thing (touch): a pixel with no still thing in it, beside one
    // behind which more than half a pixel of a rider is hidden. Its rows are read from the bottom up. Marked 2, and
    // only where no tree is.
    if (met) {
      const m = met, of = (x: number, y: number) => ((m.tall - 1 - y) * m.wide + x) * 4;
      const hides = (x: number, y: number) => x >= 0 && x < m.wide && y >= 0 && y < m.tall && m.px[of(x, y) + 3] > 127 && m.px[of(x, y)] < 128;
      for (let y = Math.max(0, top - m.top); y < Math.min(m.tall, top + tall - m.top); y++) for (let x = 0; x < m.wide; x++) {
        const c = (m.top + y - top) * W + m.left + x;
        if (seen[c] || m.px[of(x, y) + 3] > 127) continue;
        if (hides(x - 1, y) || hides(x + 1, y) || hides(x, y - 1) || hides(x, y + 1)) seen[c] = 2;
      }
    }
    for (let y = 0; y < tall; y++) for (let x = 0; x < W; x++) {
      const s = seen[y * W + x];
      if (!s) continue;
      for (let v = Math.max(0, y - far); v <= Math.min(tall - 1, y + far); v++) at.fill(1, v * W + Math.max(0, x - far), v * W + Math.min(W, x + far + 1));
      for (let v = Math.max(0, y - E); v <= Math.min(tall - 1, y + E); v++) empty.fill(1, v * W + Math.max(0, x - E), v * W + Math.min(W, x + E + 1));
      for (let v = Math.max(0, y - B); v <= Math.min(tall - 1, y + B); v++) beside.fill(64, v * W + Math.max(0, x - B), v * W + Math.min(W, x + B + 1));
      // Round a tree the rim's inner pixel is as it was. Round the place a rider comes out the rim lies across the
      // still thing's lit edge, and with the picture left empty under its inner pixel a dark line ran down the stone
      // beside the patch, with a dark pixel on the edge at the patch's foot (number 191's dash, on a lit face). There
      // the picture stays under both pixels of the rim: what the canvas leaves is held to its cover (number 192).
      if (s === 1) for (let v = Math.max(0, y - I); v <= Math.min(tall - 1, y + I); v++) inner.fill(1, v * W + Math.max(0, x - I), v * W + Math.min(W, x + I + 1));
    }
    // Kept 255, cleared beside a kept one 64, cleared 0: a twin clears under a half, a still thing leaves at once under an eighth.
    const kept = new THREE.DataTexture(at.map((v, i) => (v ? 255 : beside[i])), W, tall, THREE.RedFormat, THREE.UnsignedByteType);
    kept.magFilter = kept.minFilter = THREE.NearestFilter;
    kept.unpackAlignment = 1;
    kept.needsUpdate = true;
    // Under a picture that is up the canvas goes on clearing by that picture's own map, until the new one has its place.
    next?.keep.dispose();
    // Half a row over, the lookup fell on the line between two rows of the map and a drawer took either. Half a column
    // over, each row of the map lay half a pixel further along than the one above it.
    next = { keep: kept, held: [1 / W, Math.floor(H), top, 1 / tall] };
    if (!up) clearBy();
    shut = { wide: W, top, tall, at: empty, rim: inner };
  };
  // Where the riders go behind a still thing (touch): drawn in the riders' box on the canvas, in its whole pixels
  // and within the map's rows, so that a pixel of it is a pixel of the canvas. The still things alone: what the
  // picture holds behind their edges (a thing that glints, the rock) clears nothing of the canvas's.
  const meet = (p: SharpParts, W: number, H: number) => {
    met = null;
    if (!p.rides.length || hand) return;
    const rows = Math.floor(H), k = H / stage.height, box = new THREE.Box3(), v = new THREE.Vector3();
    let x0 = Infinity, x1 = -Infinity, y0 = Infinity, y1 = -Infinity;
    stage.camera.updateMatrixWorld();
    for (const m of p.rides) {
      box.setFromObject(m);
      for (let i = 0; i < 8; i++) {
        v.set(i & 1 ? box.max.x : box.min.x, i & 2 ? box.max.y : box.min.y, i & 4 ? box.max.z : box.min.z).project(stage.camera);
        x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, -v.y); y1 = Math.max(y1, -v.y);
      }
    }
    const left = Math.max(0, Math.floor(((x0 + 1) / 2) * W) - 2), right = Math.min(W, Math.ceil(((x1 + 1) / 2) * W) + 2);
    const top = Math.max(Math.floor(p.band[0] * k), Math.floor(((y0 + 1) / 2) * rows) - 2), foot = Math.min(Math.ceil(p.band[1] * k), rows, Math.ceil(((y1 + 1) / 2) * rows) + 2);
    if (!(right > left && foot > top)) return;
    const mats = [...new Set(p.rides.flatMap((m) => [m.material].flat()))], lay = mats.map((m) => Object.fromEntries(LAID.map((key) => [key, m[key]])));
    const was = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
    for (const m of p.statics) { was.set(m, m.material); m.material = flat(sideOf(m), true); }
    for (const m of mats) Object.assign(m, HIDDEN);
    touch.setSize(W, foot - top);
    alone([...p.statics, ...p.rides], touch, (top * stage.height) / rows, ((foot - top) * stage.height) / rows);
    mats.forEach((m, i) => Object.assign(m, lay[i]));
    for (const [m, own] of was) m.material = own;
    met = { left, top, wide: right - left, tall: foot - top, px: new Uint8Array((right - left) * (foot - top) * 4) };
  };
  const drawn = (o: THREE.Object3D) => (o as THREE.Mesh).isMesh || (o as THREE.Points).isPoints || (o as THREE.Sprite).isSprite || (o as THREE.Line).isLine;
  const sideOf = (m: THREE.Mesh): THREE.Side => (Array.isArray(m.material) ? m.material[0] : m.material).side;

  // Draws only these, into a target, with the camera on this much of the stage, and puts everything back.
  const alone = (what: THREE.Object3D[], target: THREE.WebGLRenderTarget, top: number, tall: number) => {
    const was = new Map<THREE.Object3D, boolean>(), clearing = on.value, clearingLate = late.value;
    on.value = late.value = 0;
    stage.scene.traverse((o) => { if (o !== stage.scene) was.set(o, o.visible); });
    stage.scene.traverse((o) => { if (drawn(o)) o.visible = false; });
    for (const o of what) {
      for (let x: THREE.Object3D | null = o.parent; x && x !== stage.scene; x = x.parent) x.visible = true;
      o.traverse((c) => { c.visible = true; });
    }
    const prev = r.getRenderTarget(), clear = r.getClearColor(new THREE.Color()), alpha = r.getClearAlpha(), auto = r.autoClear;
    parts!.view(top, tall);
    r.autoClear = true;
    r.setClearColor(0x000000, 0);
    target.scissorTest = false;
    r.setRenderTarget(target);
    r.render(stage.scene, stage.camera);
    parts!.view(null);
    r.setClearColor(clear, alpha);
    r.autoClear = auto;
    r.setRenderTarget(prev);
    for (const [o, v] of was) o.visible = v;
    on.value = clearing;
    late.value = clearingLate;
  };

  const density = (): number => {
    const tall = parts ? parts.band[1] - parts.band[0] : stage.height;
    return Math.min(3, devicePixelRatio || 1, Math.sqrt(most / Math.max(1, stage.width * tall)));
  };
  const free = () => {
    if (!job) return;
    job.gone = true;
    job.scene?.dispose(); job.toned?.dispose(); job.out?.dispose(); job.which?.dispose();
    smooth.setSize(1, 1);
    job = null;
  };

  const strip = (j: Job, all: boolean) => {
    const p = parts!, at = j.next, rows = Math.min(STRIP.rows, j.rows - at);
    j.next += rows;
    const over0 = Math.min(STRIP.over, at), over1 = Math.min(STRIP.over, j.rows - at - rows), tall = over0 + rows + over1;
    if (!j.scene || j.scene.height !== tall) {
      j.scene?.dispose(); j.toned?.dispose(); j.out?.dispose(); j.which?.dispose();
      j.which = new THREE.WebGLRenderTarget(j.wide, tall);
      j.scene = new THREE.WebGLRenderTarget(j.wide, tall, { type: THREE.HalfFloatType });
      j.toned = new THREE.WebGLRenderTarget(j.wide, tall, { type: THREE.HalfFloatType, depthBuffer: false });
      j.out = new THREE.WebGLRenderTarget(j.wide, tall, { depthBuffer: false });
      j.smaa = smooth;
      j.smaa.setSize(j.wide, tall);
    }
    // The strip's place on the stage, in its CSS pixels, and in the share of the canvas the fade at its rim reads.
    const top = p.band[0] + (at - over0) / j.density, span = tall / j.density;
    alone([...p.statics, ...p.behind], j.scene, top, span);
    const was = new Map<THREE.Mesh, THREE.Material | THREE.Material[]>();
    for (const m of p.statics) { was.set(m, m.material); m.material = flat(sideOf(m), true); }
    for (const m of p.behind) { was.set(m, m.material); m.material = flat(sideOf(m), false); }
    alone([...p.statics, ...p.behind], j.which!, top, span);
    for (const [m, mat] of was) m.material = mat;
    tone.uniforms.tDiffuse.value = j.scene.texture;
    tone.uniforms.toneMappingExposure.value = r.toneMappingExposure;
    tone.uniforms.uRim.value.set(0, 1 - (top + span) / stage.height, 1, span / stage.height);
    const prev = r.getRenderTarget();
    j.toned!.scissorTest = j.out!.scissorTest = false;
    r.setRenderTarget(j.toned!);
    quad.render(r);
    const smaa = j.smaa!;
    smaa.renderToScreen = false;
    smaa.render(r, j.out!, j.toned!, 0, false);
    r.setRenderTarget(prev);
    const buf = new Uint8Array(j.wide * rows * 4), r0 = Math.max(0, over1 - RING), r1 = Math.min(tall, over1 + rows + RING), seen = new Uint8Array(j.wide * (r1 - r0) * 4);
    // Whether a pixel of the strip has a still thing within the ring, rows counted down from the strip's own top.
    const near = new Uint8Array(j.wide * rows);
    // And whether the picture ends within the ring of one: nothing of it there, the empty sky.
    const n = r1 - r0, skip = (r0 + n) - (over1 + rows), gap = new Uint8Array(j.wide * n);
    const open = (x: number, y: number): boolean => {
      for (let c = y + skip, v = Math.max(0, c - RING); v <= Math.min(n - 1, c + RING); v++) if (gap[v * j.wide + x]) return true;
      return false;
    };
    const ring = () => {
      const lit = (x: number, y: number) => seen[((n - 1 - y) * j.wide + x) * 4] > 127, none = (x: number, y: number) => seen[((n - 1 - y) * j.wide + x) * 4 + 3] < 128;
      const across = new Uint8Array(j.wide * n);
      for (let y = 0; y < n; y++) for (let x = 0, last = -1e9, bare = -1e9; x < j.wide; x++) { if (lit(x, y)) last = x; if (x - last <= RING) across[y * j.wide + x] = 1; if (none(x, y)) bare = x; if (x - bare <= RING) gap[y * j.wide + x] = 1; }
      for (let y = 0; y < n; y++) for (let x = j.wide - 1, last = 1e9, bare = 1e9; x >= 0; x--) { if (lit(x, y)) last = x; if (last - x <= RING) across[y * j.wide + x] = 1; if (none(x, y)) bare = x; if (bare - x <= RING) gap[y * j.wide + x] = 1; }
      for (let y = 0; y < rows; y++) for (let x = 0; x < j.wide; x++) {
        const c = y + skip;
        for (let v = Math.max(0, c - RING); v <= Math.min(n - 1, c + RING); v++) if (across[v * j.wide + x]) { near[y * j.wide + x] = 1; break; }
      }
    };
    const put = (): void => {
      if (j.gone) return;
      if (!shut) { void shutting?.then(put); return; }
      if (!pen) return;
      const img = pen.createImageData(j.wide, rows), d = img.data, W = j.wide * 4, sh = shut!;
      const kx = sh.wide / stage.width / j.density, ky = stage.composer.readBuffer.height / stage.height;
      // Read bottom up, and with its color multiplied by its cover, as the canvas holds it.
      for (let y = 0; y < rows; y++) {
        const from = (rows - 1 - y) * W, to = y * W, row = Math.min(sh.tall - 1, Math.max(0, Math.floor((p.band[0] + (at + y + 0.5) / j.density) * ky) - sh.top)) * sh.wide;
        for (let x = 0; x < W; x += 4) {
          const a = buf[from + x + 3], c = row + Math.min(sh.wide - 1, Math.floor((x / 4 + 0.5) * kx));
          if (!a || !near[y * j.wide + x / 4] || sh.at[c] || (sh.rim[c] && open(x / 4, y))) continue;
          const k = 255 / a;
          d[to + x] = Math.min(255, Math.round(buf[from + x] * k));
          d[to + x + 1] = Math.min(255, Math.round(buf[from + x + 1] * k));
          d[to + x + 2] = Math.min(255, Math.round(buf[from + x + 2] * k));
          d[to + x + 3] = a;
        }
      }
      pen.putImageData(img, 0, at);
      if (--j.pending === 0 && j.next >= j.rows) j.done = true;
    };
    j.pending++;
    if (all) { r.readRenderTargetPixels(j.which!, 0, r0, j.wide, r1 - r0, seen); ring(); r.readRenderTargetPixels(j.out!, 0, over1, j.wide, rows, buf); put(); }
    else {
      const lost = () => { j.gone = true; };
      const seenAt = r.readRenderTargetPixelsAsync(j.which!, 0, r0, j.wide, r1 - r0, seen);
      const bufAt = r.readRenderTargetPixelsAsync(j.out!, 0, over1, j.wide, rows, buf);
      Promise.all([seenAt, bufAt]).then(() => { ring(); put(); }, lost);
    }
  };

  // The new picture takes the old one's place: the old canvas leaves the page, the new one is shown, and the canvas
  // clears by the new one's map from the frame about to be drawn. All in one frame, before it is drawn.
  const change = () => {
    if (!swap) return;
    swap = false;
    away(up);
    up = null;
    if (under) under.style.visibility = 'visible';
    clearBy();
    for (const t of [...twins.children]) twins.remove(t);
    for (const t of aside) twins.add(t);
    aside = [];
    since = job?.no ?? since;
  };
  const holes = (yes: boolean) => {
    if (yes) change();
    twins.visible = yes && shown;
    on.value = twins.visible ? 1 : 0;
    late.value = twins.visible && since >= need ? 1 : 0;
    for (const m of riding) m.blendEquationAlpha = twins.visible ? THREE.MaxEquation : null;
  };

  return {
    own,
    rides,
    edges,
    state: () => ({
      shown,
      size: [under?.width ?? 0, under?.height ?? 0],
      marked: stage.composer.passes.some((p) => (p as ShaderPass).material?.fragmentShader?.includes(MARKED)),
      held: stage.composer.passes.some((p) => p instanceof SMAAPass && (p as unknown as { _materialBlend: THREE.ShaderMaterial })._materialBlend.fragmentShader.includes(HELD)),
      old: !!up,
    }),
    wanted: () => (devicePixelRatio || 1) > r.getPixelRatio() * 1.02,
    ready: () => shown,
    busy: () => !!job && !job.whole,
    begin(p, over = false) {
      if (over && shown && under) {
        // The picture that is up stays up (one that waited to take its place takes it first), and its job is done with.
        change();
        free();
        up = under;
        under = null;
        pen = null;
      } else this.drop();
      parts = p;
      const d = density();
      if (d <= r.getPixelRatio() * 1.02) { this.drop(); return; }
      edges();
      const rows = Math.max(1, Math.round((p.band[1] - p.band[0]) * d)), wide = Math.max(1, Math.round(stage.width * d));
      under = document.createElement('canvas');
      under.setAttribute('aria-hidden', 'true');
      under.style.cssText = 'position:absolute;left:0;width:100%;display:block;z-index:-1;pointer-events:none;visibility:hidden';
      under.width = wide;
      under.height = rows;
      pen = under.getContext('2d');
      if (!pen) { this.drop(); return; }
      canvas.after(under);
      under.style.top = `${(100 * p.band[0]) / stage.height}%`;
      under.style.height = `${(100 * rows) / d / stage.height}%`;
      // The twins that clear, and the trees' cover in the band, at a quarter of the canvas's density. On a handheld
      // no cover is drawn: the map keeps nothing there (number 273).
      for (const m of p.laid) {
        m.updateWorldMatrix(true, false);
        const t = new THREE.Mesh(m.geometry, clearer(sideOf(m)));
        t.matrixAutoUpdate = false;
        t.matrix.copy(m.matrixWorld);
        t.matrixWorld.copy(m.matrixWorld);
        t.frustumCulled = m.frustumCulled;
        t.renderOrder = 1e6;
        if (up) aside.push(t);
        else twins.add(t);
      }
      const read = stage.composer.readBuffer, W = Math.floor(read.width), H = read.height, k = H / stage.height;
      cover.setSize(Math.max(1, Math.ceil(W * COVER)), Math.max(1, Math.ceil((p.band[1] - p.band[0]) * k * COVER)));
      if (p.over.length && !hand) alone(p.over, cover, p.band[0], p.band[1] - p.band[0]);
      else { const prev = r.getRenderTarget(), clear = r.getClearColor(new THREE.Color()), alpha = r.getClearAlpha(); r.setRenderTarget(cover); r.setClearColor(0x000000, 0); r.clear(); r.setClearColor(clear, alpha); r.setRenderTarget(prev); }
      const cw = cover.width, ch = cover.height, px = new Uint8Array(cw * ch * 4);
      meet(p, W, H);
      shut = null;
      const one = ++made, m = met;
      shutting = Promise.all([r.readRenderTargetPixelsAsync(cover, 0, 0, cw, ch, px), m && r.readRenderTargetPixelsAsync(touch, m.left, 0, m.wide, m.tall, m.px)]).then(() => { if (one === made && !shut && parts) spread(px, cw, ch); }, () => { if (one === made && job) job.gone = true; });
      band.set(1 / W, H - p.band[1] * k, 1 / ((p.band[1] - p.band[0]) * k), 0);
      job = { no: one, density: d, rows, wide, next: 0, pending: 0, done: false, whole: false, gone: false };
    },
    step(all = false) {
      const j = job;
      if (!j || j.whole || !parts) return;
      if (j.gone) { this.drop(); return; }
      // No strip before the smoothing pass has its two lookup pictures: it would be drawn with hard edges.
      if (lookups > 0) return;
      if (all && !shut) { const cw = cover.width, ch = cover.height, px = new Uint8Array(cw * ch * 4); r.readRenderTargetPixels(cover, 0, 0, cw, ch, px); if (met) r.readRenderTargetPixels(touch, met.left, 0, met.wide, met.tall, met.px); spread(px, cw, ch); }
      if (all) while (j.next < j.rows) strip(j, true);
      else if (j.next < j.rows) strip(j, false);
      if (!j.done) return;
      j.scene?.dispose(); j.toned?.dispose(); j.out?.dispose(); j.which?.dispose();
      j.scene = j.toned = j.out = j.which = j.smaa = undefined;
      smooth.setSize(1, 1);
      j.whole = true;
      // Over a picture that is up, the new one waits for the next frame, which is drawn for it (holes).
      if (up) { swap = true; return; }
      shown = true;
      since = j.no;
      if (under) under.style.visibility = 'visible';
    },
    holes,
    drop() {
      free();
      shown = swap = false;
      since = 0;
      holes(false);
      parts = null;
      for (const t of [...twins.children]) twins.remove(t);
      aside = [];
      next?.keep.dispose();
      next = null;
      unhang();
    },
    dispose() {
      this.drop();
      smooth.dispose();
      stage.scene.remove(twins);
      for (const m of ahead) { stage.scene.remove(m); m.geometry.dispose(); }
      for (const m of clears.values()) m.dispose();
      for (const m of flats.values()) m.dispose();
      cover.dispose();
      touch.dispose();
      keep.dispose();
      tone.dispose();
      quad.dispose();
      unhang();
    },
  };
}
