import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { FullScreenQuad } from 'three/addons/postprocessing/Pass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { GTAOPass } from 'three/addons/postprocessing/GTAOPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import { SMAAPass } from 'three/addons/postprocessing/SMAAPass.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { ShaderPass } from 'three/addons/postprocessing/ShaderPass.js';
import { OutputShader } from 'three/addons/shaders/OutputShader.js';
import { SimplexNoise } from 'three/addons/math/SimplexNoise.js';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { HANDHELD, type Tier } from '../config/site';
import { site } from '../content/site';
import { pixelRatioFor } from './tier-choice';
import { pause, seeded } from './build';
import { clock } from './clock';
import { sweep } from './contexts';
import { handheld } from './device';
import { studioScene } from './env';
import { keepOcclusion, type KeptOcclusion } from './occlusion';

// What every piece shares: renderer, Neutral tone mapping, soft shadows, a studio environment, the post chain, the
// lamp as a real light, and the "how this is made" view. One stage per piece, one WebGL context each.

export interface StageOptions {
  tier: Tier;
  fov?: number;
  near?: number;
  far?: number;
  bloom?: { strength: number; threshold: number; radius: number };
  ao?: number;
  aoIntensity?: number;
  envIntensity?: number;
  lampTarget?: [number, number, number];
  lampAngle?: number;
  exposure?: number;
  // The environment metal reflects: the neutral room, a studio of soft lights for pieces made mostly of metal, or a
  // room a piece builds itself.
  env?: 'room' | 'studio' | (() => THREE.Scene);
  // For a canvas as large as the screen, where the tier's own numbers cost more than a frame has: how many samples
  // the occlusion and its denoise take at the high tier, the share of the canvas's pixels the occlusion is worked
  // out at, and the share the bloom is.
  aoSamples?: number;
  aoScale?: number;
  bloomScale?: number;
  // The occlusion is kept from frame to frame and worked out again only where something that takes part in it has
  // moved (./occlusion.ts): for a piece most of which stands still, as the desk does.
  aoKeep?: boolean;
  // The most pixels its canvas has on a handheld, in place of HANDHELD.piece: for a piece whose canvas is far larger
  // than the others'.
  pixels?: number;
  // On a handheld, its pictures and its lights' shadow maps are kept at their own size, and not held to
  // HANDHELD.texture and HANDHELD.shadow.piece: the hero's world, which is the first thing seen.
  full?: boolean;
  // How many samples a pixel the scene is drawn with, for a small canvas of hard edges. The edge smoothing at the
  // chain's end only sees the finished picture and has to guess where an edge ran; with this the edge is drawn, and
  // that step is left the little this cannot reach. The tier may give fewer (TIER_POST); a handheld gets none, nor
  // does a browser where three does not keep them (keepsSamples()). For a piece with no bloom and no occlusion: see
  // lift().
  samples?: number;
}

// samples: the most a stage that asks for them (StageOptions.samples) is given at the tier.
const TIER_POST: Record<Tier, { ao: boolean; aoScale: number; shadow: number; smaa: boolean; samples: number }> = {
  high: { ao: true, aoScale: 0.6, shadow: 2048, smaa: true, samples: 4 },
  mid: { ao: true, aoScale: 0.5, shadow: 1024, smaa: true, samples: 2 },
  low: { ao: false, aoScale: 0, shadow: 1024, smaa: false, samples: 0 },
  static: { ao: true, aoScale: 0.5, shadow: 2048, smaa: true, samples: 4 },
};

// Seeded so the occlusion denoise draws the same pixels on every load: a frozen frame is always the same image.
function seededNoise(size = 64): THREE.DataTexture {
  const r = seeded(4242);
  const simplex = new SimplexNoise({ random: r });
  const data = new Uint8Array(size * size * 4);
  for (let i = 0; i < size; i++) for (let j = 0; j < size; j++) {
    const k = (i * size + j) * 4;
    data[k] = (simplex.noise(i, j) * 0.5 + 0.5) * 255;
    data[k + 1] = (simplex.noise(i + size, j) * 0.5 + 0.5) * 255;
    data[k + 2] = (simplex.noise(i, j + size) * 0.5 + 0.5) * 255;
    data[k + 3] = (simplex.noise(i + size, j + size) * 0.5 + 0.5) * 255;
  }
  const t = new THREE.DataTexture(data, size, size, THREE.RGBAFormat, THREE.UnsignedByteType);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.needsUpdate = true;
  return t;
}

// Last pass: a fixed pattern of half-level noise, so dark glows fade smoothly instead of stepping through 8-bit
// levels. Fixed per pixel, so a frozen frame is still the same image. Where a piece draws nothing on a clear ground
// there is no noise either: on a canvas the page shows through, it would be a faint rectangle of grain.
export const DITHER = 'dither';
function ditherPass(): ShaderPass {
  const pass = new ShaderPass({
    uniforms: { tDiffuse: { value: null } },
    vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
    fragmentShader: 'uniform sampler2D tDiffuse; varying vec2 vUv; float h(vec2 p){ vec3 q = fract(vec3(p.xyx) * 0.1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); } void main(){ vec4 c = texture2D(tDiffuse, vUv); float n = h(gl_FragCoord.xy) + h(gl_FragCoord.xy + 17.0) - 1.0; gl_FragColor = vec4(c.rgb + n / 255.0 * step(0.002, max(c.a, max(c.r, max(c.g, c.b)))), c.a); }',
  });
  pass.material.name = DITHER;
  return pass;
}

// A scene drawn with several samples a pixel leaves, on a thing's outline against the clear ground, the thing's color
// times the share of the pixel it covers, with that share as the pixel's cover. The white balance and the tone curve
// are not straight lines: given that, they make the outline paler and brighter than the thing, and brighter than its
// cover, which WebKit throws away. So lift() hands the scene on as the color alone, and shown() puts the cover back
// once the color is the screen's. A pixel with no cover, or with all of it, is exactly what it was.
const COVER = 'float cover( float a ) { return a > 0.0 && a < 0.996 ? a : 1.0; }';
const QUAD = { vertexShader: 'precision highp float; uniform mat4 modelViewMatrix; uniform mat4 projectionMatrix; attribute vec3 position; attribute vec2 uv; varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 ); }', depthTest: false, depthWrite: false } as const;
function lift(): FullScreenQuad {
  return new FullScreenQuad(new THREE.RawShaderMaterial({
    ...QUAD,
    name: 'lift',
    uniforms: { tDiffuse: { value: null } },
    fragmentShader: `precision highp float; uniform sampler2D tDiffuse; varying vec2 vUv; ${COVER} void main() { vec4 c = texture2D( tDiffuse, vUv ); gl_FragColor = vec4( c.rgb / cover( c.a ), c.a ); }`,
  }));
}
// three's own output step with one line more. It is three's text with its main() renamed and called from a new one,
// so it leans on that text holding "void main()" once and its color in gl_FragColor: scripts/check-three.mjs, which
// npm test runs, fails when a later three no longer does.
function shown(): OutputPass {
  const pass = new OutputPass();
  pass.material.fragmentShader = `${OutputShader.fragmentShader.replace('void main()', `${COVER}\nvoid screen()`)}\nvoid main() { screen(); gl_FragColor.rgb *= cover( gl_FragColor.a ); }`;
  return pass;
}

// The samples of a pixel are averaged as light, and the screen cannot show light past its white. So one sample of
// bright metal in a pixel of dark dial leaves the pixel nearly as bright as the metal, and a bright edge on a dark
// ground steps as if it had been drawn with one sample. The pixel should be as bright as its samples are once each is
// shown. So the scene is averaged twice: as it is, and with every sample held to KNEE by knee(), which is about where
// the tone curve runs out of room. even() keeps the first average's hue and gives it the brightness that, held the
// same way, comes to the second average. TAIL is the little of what lies past KNEE that still counts, so a pixel
// whose samples are all past it keeps its own brightness. A pixel with no sample past KNEE is exactly what it was.
const KNEE = 0.875, TAIL = 1 / 128;
function knee(): FullScreenQuad {
  return new FullScreenQuad(new THREE.RawShaderMaterial({
    ...QUAD,
    name: 'knee',
    fragmentShader: `precision highp float; void main() { gl_FragColor = vec4( vec3( ${KNEE.toFixed(4)} ), 0.0 ); }`,
    blending: THREE.CustomBlending, blendEquation: THREE.MinEquation, blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor,
    blendEquationAlpha: THREE.AddEquation, blendSrcAlpha: THREE.ZeroFactor, blendDstAlpha: THREE.OneFactor,
  }));
}
// even() takes both averages by the pixel's own number and not through a target's smoothing: the composer's targets
// are read smoothed, and a smoothed read at a pixel's middle is not exact on every renderer.
function even(): FullScreenQuad {
  return new FullScreenQuad(new THREE.RawShaderMaterial({
    name: 'even',
    glslVersion: THREE.GLSL3,
    depthTest: false,
    depthWrite: false,
    uniforms: { tLit: { value: null }, tHeld: { value: null } },
    vertexShader: 'in vec3 position; void main() { gl_Position = vec4( position.xy, 0.0, 1.0 ); }',
    fragmentShader: `precision highp float; precision highp sampler2D; uniform sampler2D tLit; uniform sampler2D tHeld; out vec4 shown; ${COVER}
void main() {
	ivec2 at = ivec2( gl_FragCoord.xy );
	vec4 lit = texelFetch( tLit, at, 0 );
	vec3 held = texelFetch( tHeld, at, 0 ).rgb / cover( lit.a );
	float peak = max( lit.r, max( lit.g, lit.b ) );
	float under = lit.r >= peak ? held.r : ( lit.g >= peak ? held.g : held.b );
	float k = 1.0;
	if ( peak > 0.0 && under < min( peak, ${KNEE.toFixed(4)} ) * 0.998 ) {
		float y = under + ${TAIL.toFixed(8)} * peak;
		k = ( y <= ${(KNEE * (1 + TAIL)).toFixed(8)} ? y / ${(1 + TAIL).toFixed(8)} : ( y - ${KNEE.toFixed(4)} ) / ${TAIL.toFixed(8)} ) / peak;
	}
	shown = vec4( lit.rgb * k, lit.a );
}`,
  }));
}

// knee() reads a target's samples after three has averaged them. three keeps them, except where it draws straight
// into the picture and never holds samples of its own (the extension below), and on a headset's browser, where it
// throws them away once averaged: three 0.187, WebGLTextures.js, useMultisampledRTT() and supportsInvalidateFramebuffer.
// These are three's own two tests. Such a browser is given no samples and draws as it does today.
function keepsSamples(r: THREE.WebGLRenderer): boolean {
  return !r.extensions.has('WEBGL_multisampled_render_to_texture') && !/OculusBrowser/.test(navigator.userAgent);
}

// three says so each time it makes a picture smaller to fit the most a renderer takes, which a handheld's pieces are
// held to on purpose (HANDHELD.texture), and that a picture made of numbers is larger than that and is sent as it is.
// Everything else it says is passed on as it was.
let quiet = false;
function quietResize(): void {
  if (quiet) return;
  quiet = true;
  const say = { log: console.log, warn: console.warn, error: console.error } as Record<string, (...a: unknown[]) => void>;
  THREE.setConsoleFunction((kind: string, message: string, ...rest: unknown[]) => {
    if (kind === 'warn' && typeof message === 'string' && (message.includes('Texture has been resized') || message.includes('DataTexture is too big'))) return;
    const trace = rest[0] as { isStackTrace?: boolean; getError?(m: string): unknown } | undefined;
    if (trace?.isStackTrace && trace.getError) (say[kind] ?? console.log)(trace.getError(message));
    else (say[kind] ?? console.log)(message, ...rest);
  });
}

// How many vertices warm() sends to the GPU at a time when it is paced.
const DRAW_AHEAD = 40000;

// How far the CSS size the browser gave with a box may lie from the host's and still be the same layout, in px: the
// browser lays out in sixty-fourths. And how long a box has to hold still, in ms, before the stage resizes itself.
const GRAIN = 1 / 32;
const REFIT = 200;

// The CSS size that three makes into this many of the screen's pixels at this ratio. Divided and multiplied back, a
// ratio such as 1.75 or 2.625 can come out a hair under the number it was, and three would floor that to a pixel
// fewer: a quarter of a pixel is added there, which the floor takes off again.
function sizeFor(px: number, ratio: number): number {
  const s = px / ratio;
  return s * ratio === px ? s : (px + 0.25) / ratio;
}

export class Stage {
  renderer: THREE.WebGLRenderer;
  scene = new THREE.Scene();
  camera: THREE.PerspectiveCamera;
  composer: EffectComposer;
  renderPass: RenderPass;
  lamp: THREE.SpotLight;
  private ao: GTAOPass | null = null;
  private aoKept: KeptOcclusion | null = null;
  bloom: UnrealBloomPass;
  private smaa: SMAAPass | null = null;
  // Where the scene is drawn when it has several samples a pixel (StageOptions.samples), and what brings it from
  // there into the composer's own target (lift(), knee(), even()): only the scene pays for the samples, and every
  // pass after it finds the picture where it always has.
  private fine: THREE.WebGLRenderTarget | null = null;
  private lifted: FullScreenQuad | null = null;
  private kneed: FullScreenQuad | null = null;
  private evened: FullScreenQuad | null = null;
  private win: [number, number] | null = null;
  private wasCut = false;
  private envRT: THREE.WebGLRenderTarget;
  private making = false;
  private exposureBefore = 1;
  // Triangles per square unit of a part's bounding sphere above which its wire is left out of the making view.
  wireDensity = Infinity;
  // When set, the making view draws edges sharper than this many degrees instead of every triangle, so flat faces
  // show their outline and not their triangulation.
  wireEdges = 0;
  private wire: THREE.Object3D[] = [];
  private stats: HTMLDivElement;
  tier: Tier;
  width = 1;
  height = 1;
  frameMs = 0;
  // A factor on the tier's pixel ratio, for moments in motion where full resolution is not needed.
  private resScale = 1;
  private lean = false;
  // The most a picture may be on a side as the device has it, before a handheld's pieces are held to less.
  private maxTexture = 4096;
  // The canvas's box as the browser draws it, in the screen's own pixels, and the CSS size it had at that moment. A
  // box that begins or ends part way through a pixel is drawn a row or a column more or less than its rounded CSS
  // size says, and a buffer of any other size is resampled on its way to the screen: at 2x, 2400 by 2498.625 CSS px
  // was 4997 rows of the screen where the rounding made 4998, and 8 lines of one row in 56 came out whole.
  private box: { dw: number; dh: number; cw: number; ch: number } | null = null;
  private boxWatch: ResizeObserver | null = null;
  // The host's size at the last resize, and further down whether a frame has been drawn, how many warm() are under
  // way, and the wait before the stage resizes itself.
  private sized: [number, number] | null = null;
  // The share of its rounded CSS size the buffer is of, across and down: 1 and 1 wherever the rounding stands.
  private share: [number, number] = [1, 1];
  private framed = false;
  private warming = 0;
  private refit = 0;
  // How the canvas was laid out when it came: what it goes back to wherever it is not laid out as its own pixels.
  private filled: [string, string] | null = null;

  constructor(private host: HTMLElement, private canvas: HTMLCanvasElement, private o: StageOptions) {
    this.tier = o.tier;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance', preserveDrawingBuffer: true });
    this.renderer.toneMapping = THREE.NeutralToneMapping;
    this.renderer.toneMappingExposure = o.exposure ?? 1;
    this.renderer.outputColorSpace = THREE.SRGBColorSpace;
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFShadowMap;
    this.renderer.setClearColor(0x0c0a09, 0);
    this.maxTexture = this.renderer.capabilities.maxTextureSize;
    // three makes any picture larger than this smaller as it sends it to the GPU, and again each time it is sent.
    if (handheld() && !o.full) {
      quietResize();
      this.renderer.capabilities.maxTextureSize = Math.min(this.maxTexture, HANDHELD.texture);
    }
    const pmrem = new THREE.PMREMGenerator(this.renderer);
    const envScene = typeof o.env === 'function' ? o.env() : o.env === 'studio' ? studioScene() : new RoomEnvironment();
    this.envRT = pmrem.fromScene(envScene, 0.04);
    envScene.traverse((x) => { if (x instanceof THREE.Mesh) { x.geometry.dispose(); (x.material as THREE.Material).dispose(); } });
    pmrem.dispose();
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = o.envIntensity ?? 0.2;
    this.camera = new THREE.PerspectiveCamera(o.fov ?? 32, 1, o.near ?? 0.05, o.far ?? 30);

    // The lamp is a wide, soft spot aimed at the piece: it lights like a bulb in front of it, and its shadows take one
    // map instead of a point light's six.
    this.lamp = new THREE.SpotLight(0xffdcb4, 3.2, 0, o.lampAngle ?? 1.15, 0.7, 2);
    this.lamp.target.position.set(...(o.lampTarget ?? [0, 0, 0]));
    this.scene.add(this.lamp.target);
    this.lamp.castShadow = true;
    this.lamp.shadow.bias = -0.0012;
    this.lamp.shadow.normalBias = 0.003;
    this.lamp.shadow.radius = 5;
    this.lamp.shadow.camera.near = 0.03;
    this.lamp.shadow.camera.far = 8;
    this.scene.add(this.lamp);

    this.composer = new EffectComposer(this.renderer);
    this.renderPass = new RenderPass(this.scene, this.camera);
    const draw = this.renderPass.render.bind(this.renderPass);
    this.renderPass.render = (r, write, read, dt, mask) => {
      const fine = this.fine;
      if (!fine) { draw(r, write, read, dt, mask); return; }
      // The scene into its own target, and its average, as the color alone, into the composer's spare one.
      draw(r, write, fine, dt, mask);
      this.lifted ??= lift();
      (this.lifted.material as THREE.RawShaderMaterial).uniforms.tDiffuse.value = fine.texture;
      r.setRenderTarget(write);
      this.lifted.render(r);
      // Every sample held to KNEE where it lies, which three then averages again: the samples are still there
      // (keepsSamples()).
      this.kneed ??= knee();
      const auto = r.autoClear;
      r.autoClear = false;
      r.setRenderTarget(fine);
      this.kneed.render(r);
      r.autoClear = auto;
      // Both averages into the target the next pass reads.
      this.evened ??= even();
      const u = (this.evened.material as THREE.RawShaderMaterial).uniforms;
      u.tLit.value = write.texture;
      u.tHeld.value = fine.texture;
      r.setRenderTarget(read);
      this.evened.render(r);
    };
    this.composer.addPass(this.renderPass);
    const b = o.bloom ?? { strength: 0.22, threshold: 1.1, radius: 0.4 };
    this.bloom = new UnrealBloomPass(new THREE.Vector2(256, 256), b.strength, b.radius, b.threshold);
    if (o.bloomScale) {
      const bloom = this.bloom, set = bloom.setSize.bind(bloom), k = o.bloomScale;
      bloom.setSize = (w: number, h: number) => set(Math.max(1, Math.round(w * k)), Math.max(1, Math.round(h * k)));
    }
    this.buildPost();

    this.stats = document.createElement('div');
    this.stats.className = 'piece-stats';
    this.stats.setAttribute('aria-hidden', 'true');
    host.appendChild(this.stats);

    // The canvas and not its host: it is the canvas the buffer is drawn into, whatever its host has round it. Safari
    // has no such box, and either refuses the watch or gives entries without one. Both leave the rounding as it was.
    try {
      this.boxWatch = new ResizeObserver((es) => this.boxed(es[es.length - 1]));
      this.boxWatch.observe(canvas, { box: 'device-pixel-content-box' });
    } catch {
      this.boxWatch = null;
    }
  }

  private buildPost(): void {
    const c = this.composer;
    while (c.passes.length > 1) c.removePass(c.passes[c.passes.length - 1]);
    this.ao?.dispose();
    this.smaa?.dispose();
    this.ao = null;
    this.aoKept = null;
    this.smaa = null;
    const t = TIER_POST[this.tier];
    if (t.ao) {
      this.ao = new GTAOPass(this.scene, this.camera, 256, 256);
      const samples = this.tier === 'high' ? this.o.aoSamples ?? 16 : 8;
      this.ao.updateGtaoMaterial({ radius: this.o.ao ?? 0.035, distanceExponent: 1.6, thickness: 0.6, scale: 1.25, samples });
      this.ao.blendIntensity = this.o.aoIntensity ?? 1;
      this.ao.updatePdMaterial({ lumaPhi: 10, depthPhi: 2, normalPhi: 3, radius: 6, rings: 2, samples });
      // Occlusion is soft; it is worked out at a fraction of the screen's pixels and blended up.
      const aoPass = this.ao, aoSet = aoPass.setSize.bind(aoPass), sc = this.tier === 'high' ? this.o.aoScale ?? t.aoScale : t.aoScale;
      aoPass.setSize = (w: number, h: number) => aoSet(Math.max(1, Math.round(w * sc)), Math.max(1, Math.round(h * sc)));
      const pd = (this.ao as unknown as { pdMaterial: THREE.ShaderMaterial }).pdMaterial;
      pd.uniforms.tNoise.value = seededNoise();
      // Light (glows, light-water, additive veils) casts no occlusion: keep it out of the normal and depth pass.
      const ao = this.ao as unknown as { _overrideVisibility(): void; _visibilityCache: THREE.Object3D[] };
      const base = ao._overrideVisibility.bind(ao);
      ao._overrideVisibility = () => {
        base();
        this.scene.traverse((o) => {
          if (o instanceof THREE.Sprite && o.visible) { o.visible = false; ao._visibilityCache.push(o); return; }
          if (!(o instanceof THREE.Mesh) || !o.visible) return;
          const m = o.material as THREE.Material;
          if (o.userData.noAO || m.blending === THREE.AdditiveBlending || m instanceof THREE.MeshBasicMaterial || m instanceof THREE.ShaderMaterial) { o.visible = false; ao._visibilityCache.push(o); }
        });
      };
      if (this.o.aoKeep) this.aoKept = keepOcclusion(this.ao, this.scene, this.camera);
      c.addPass(this.ao);
    }
    c.addPass(this.bloom);
    const samples = handheld() || !keepsSamples(this.renderer) ? 0 : Math.min(this.o.samples ?? 0, t.samples);
    if ((this.fine?.samples ?? 0) !== samples) {
      this.fine?.dispose();
      // Nearest: lift() reads it pixel for pixel. Its depth is the scene's alone and is never averaged.
      this.fine = samples > 0 ? new THREE.WebGLRenderTarget(1, 1, { type: THREE.HalfFloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, samples, resolveDepthBuffer: false }) : null;
    }
    c.addPass(this.fine ? shown() : new OutputPass());
    if (t.smaa) { this.smaa = new SMAAPass(); c.addPass(this.smaa); }
    c.addPass(ditherPass());
    const side = handheld() ? Math.min(t.shadow, HANDHELD.shadow.lamp) : t.shadow;
    this.lamp.shadow.mapSize.set(side, side);
    this.lamp.shadow.map?.dispose();
    this.lamp.shadow.map = null as unknown as THREE.WebGLRenderTarget;
    this.lean = false;
  }

  // three gives a shadow map a color texture as large as its depth, four bytes a pixel, which nothing reads: 64 MB
  // for a map 4096 square. Made here first, the map has one of a single byte. A point light's cube is left to three.
  private leanShadows(): void {
    this.lean = true;
    const most = Math.min(this.maxTexture, handheld() ? (this.o.full ? HANDHELD.shadow.most : HANDHELD.shadow.piece) : Infinity);
    this.scene.traverse((o) => {
      const light = o as THREE.Light & { shadow?: THREE.LightShadow };
      if (!light.isLight || !light.castShadow || !light.shadow) return;
      const shadow = light.shadow;
      if (shadow.mapSize.x > most || shadow.mapSize.y > most) {
        shadow.mapSize.set(Math.min(most, shadow.mapSize.x), Math.min(most, shadow.mapSize.y));
        shadow.map?.dispose();
        shadow.map = null as unknown as THREE.WebGLRenderTarget;
      }
      if (shadow.map || (light as THREE.PointLight).isPointLight || this.renderer.shadowMap.type !== THREE.PCFShadowMap) return;
      const w = shadow.mapSize.x, h = shadow.mapSize.y;
      const map = new THREE.WebGLRenderTarget(w, h, { format: THREE.RedFormat });
      const depth = new THREE.DepthTexture(w, h, THREE.UnsignedIntType);
      depth.name = `${light.name}.shadowMap`;
      depth.format = THREE.DepthFormat;
      depth.compareFunction = THREE.LessEqualCompare;
      depth.minFilter = depth.magFilter = THREE.LinearFilter;
      map.depthTexture = depth;
      // Made on the GPU now: a map a material is drawn with before its first shadow pass would otherwise be read as a
      // plain texture, which WebKit refuses.
      this.renderer.initRenderTarget(map);
      shadow.map = map;
      (shadow.camera as THREE.PerspectiveCamera | THREE.OrthographicCamera).updateProjectionMatrix();
    });
  }

  // Compiles every material in the variant the first frame will use. The post chain draws the scene into its own
  // target, where three picks programs without tone mapping; compiled for the screen, the real programs would still
  // link on the first frame and stall it.
  // Parts hidden until a moment of the piece's life (smoke, a flame, a sling) are shown for the compile, so they do not
  // stall the frame they first appear in.
  // With pace, every program the first frame needs is compiled ahead of it and none is waited for: the scene's thing by
  // thing, then the post chain's, the shadows' and the occlusion pass's, which three would otherwise compile in the
  // frame itself and wait on as each links. pace is called between the pieces of that work.
  async warm(pace?: () => Promise<void> | void): Promise<void> {
    this.warming++;
    // Lowered again whatever happens: a compile that fails must not leave the stage waiting on it for good.
    try {
      this.leanShadows();
      // What follows draws with everything shown, and once with nothing drawn: no occlusion is kept across it.
      this.aoKept?.again();
      // Lights keep their state: three compiles for the number of lights in view, and that must match the first frame.
      const seen = (o: THREE.Object3D) => { for (let x: THREE.Object3D | null = o; x; x = x.parent) if (!x.visible) return false; return true; };
      const dark = new Set<THREE.Object3D>();
      this.scene.traverse((o) => { if (o instanceof THREE.Light && o.visible && !seen(o)) dark.add(o); });
      const hidden: THREE.Object3D[] = [];
      this.scene.traverse((o) => { if (!o.visible && !(o instanceof THREE.Light)) { hidden.push(o); o.visible = true; } });
      for (const l of dark) l.visible = false;
      const prev = this.renderer.getRenderTarget();
      this.renderer.setRenderTarget(this.composer.readBuffer);
      let spare: THREE.Material[] = [];
      if (pace) spare = await this.compileAhead(pace);
      else {
        const linked = this.renderer.compileAsync(this.scene, this.camera);
        // three waits for the programs to link by asking every 10 ms, and asks nothing else of the GPU meanwhile. With
        // no flush the browser does not begin the last link until it is next idle, about a second later.
        this.renderer.getContext().flush();
        await linked;
      }
      this.renderer.setRenderTarget(prev);
      const shadows = pace ? await this.drawAhead(pace) : null;
      // The GPU driver builds a program's pipeline at its first draw, so one frame is drawn with everything shown. The
      // piece draws its real first frame straight after; this one is never seen. Paced, it is drawn a pass to a task.
      if (pace) await this.renderInSteps(pace);
      else this.composer.render();
      shadows?.();
      for (const m of spare) m.dispose();
      for (const o of hidden) o.visible = false;
      for (const l of dark) l.visible = true;
      // That frame had everything shown: the occlusion is not kept from it.
      this.aoKept?.again();
    } finally {
      this.warming--;
    }
    await pause();
  }

  // The composer's render(), with pace called after each pass.
  private async renderInSteps(pace: () => Promise<void> | void): Promise<void> {
    const c = this.composer, prev = this.renderer.getRenderTarget();
    for (const [i, pass] of c.passes.entries()) {
      if (!pass.enabled) continue;
      pass.renderToScreen = c.renderToScreen && c.isLastEnabledPass(i);
      pass.render(this.renderer, c.writeBuffer, c.readBuffer, 0, false);
      if (pass.needsSwap) c.swapBuffers();
      await pace();
    }
    this.renderer.setRenderTarget(prev);
  }

  // Draws the scene a few things at a time into a target of one pixel, so their buffers and textures are sent in tasks
  // of their own and not all in the frame drawn with everything shown, and then the shadow maps, one light to a task.
  // Hands back what puts the shadows as they were, to be called after that frame, which then has no shadow to draw.
  private async drawAhead(pace: () => Promise<void> | void): Promise<() => void> {
    const r = this.renderer, scene = this.scene, prev = r.getRenderTarget(), read = this.composer.readBuffer;
    const tiny = new THREE.WebGLRenderTarget(1, 1, { type: read.texture.type, format: read.texture.format as THREE.PixelFormat, colorSpace: read.texture.colorSpace as THREE.ColorSpace, depthBuffer: read.depthBuffer, stencilBuffer: read.stencilBuffer, samples: (this.fine ?? read).samples });
    const casters: { shadow: THREE.LightShadow }[] = [];
    scene.traverse((o) => { const shadow = (o as THREE.Object3D & { shadow?: THREE.LightShadow }).shadow; if (o instanceof THREE.Light && o.castShadow && shadow) casters.push({ shadow }); });
    const was = casters.map(({ shadow }) => [shadow.autoUpdate, shadow.needsUpdate] as const);
    for (const { shadow } of casters) { shadow.autoUpdate = false; shadow.needsUpdate = false; }
    const things: THREE.Object3D[] = [];
    scene.traverse((o) => { if (o.visible && ((o as THREE.Mesh).isMesh || (o as THREE.Points).isPoints || (o as THREE.Line).isLine || (o as THREE.Sprite).isSprite)) things.push(o); });
    const size = (o: THREE.Object3D) => (o as THREE.Mesh).geometry?.getAttribute('position')?.count ?? 0;
    for (let from = 0; from < things.length;) {
      let to = from, n = 0;
      while (to < things.length && (to === from || n < DRAW_AHEAD)) n += size(things[to++]);
      const batch = new Set(things.slice(from, to));
      for (const o of things) o.visible = batch.has(o);
      r.setRenderTarget(tiny);
      r.render(scene, this.camera);
      from = to;
      await pace();
    }
    for (const o of things) o.visible = true;
    for (const { shadow } of casters) {
      shadow.needsUpdate = true;
      r.setRenderTarget(tiny);
      r.render(scene, this.camera);
      await pace();
    }
    r.setRenderTarget(prev);
    tiny.dispose();
    return () => casters.forEach(({ shadow }, i) => { [shadow.autoUpdate, shadow.needsUpdate] = was[i]; });
  }

  private async compileAhead(pace: () => Promise<void> | void): Promise<THREE.Material[]> {
    const r = this.renderer, scene = this.scene;
    type Drawn = THREE.Object3D & { material: THREE.Material | THREE.Material[]; isInstancedMesh?: boolean };
    const drawn = (o: THREE.Object3D): o is Drawn => (o as THREE.Mesh).isMesh === true || (o as THREE.Points).isPoints === true || (o as THREE.Line).isLine === true || (o as THREE.Sprite).isSprite === true;
    const list = (m: THREE.Material | THREE.Material[]) => (Array.isArray(m) ? m : [m]);
    // One thing at a time, in place of its subtree: a stand in that is the thing in every way but has no children.
    const alone = (o: Drawn, material?: THREE.Material | THREE.Material[]) => {
      const p = Object.create(o) as Drawn;
      p.children = [];
      if (material) p.material = material;
      return p;
    };
    const things: Drawn[] = [];
    scene.traverse((o) => { if (drawn(o)) things.push(o); });
    for (const o of things) { r.compile(alone(o), this.camera, scene); await pace(); }

    // What the post chain draws, gathered by running it once with nothing drawn.
    // A pass draws one quad with a material it changes from draw to draw, so the material is kept with the draw.
    const calls: { scene: THREE.Object3D; material?: THREE.Material | THREE.Material[]; camera: THREE.Camera; target: THREE.WebGLRenderTarget | null; override: THREE.Material | null; shown: Drawn[] }[] = [];
    const real = r.render, read = this.composer.readBuffer;
    r.render = (s: THREE.Object3D, c: THREE.Camera) => {
      const override = (s as THREE.Scene).isScene ? (s as THREE.Scene).overrideMaterial : null, shown: Drawn[] = [];
      if (override) s.traverseVisible((o) => { if (drawn(o)) shown.push(o); });
      calls.push({ scene: s, material: drawn(s) ? s.material : undefined, camera: c, target: r.getRenderTarget(), override, shown });
    };
    try { this.composer.render(); } finally { r.render = real; }
    // Nothing was drawn: there is no occlusion to keep from it.
    this.aoKept?.again();
    if (this.composer.readBuffer !== read) this.composer.swapBuffers();
    for (const call of calls) {
      if (call.scene === scene && !call.override) continue;
      r.setRenderTarget(call.target);
      if (call.override) {
        const override = call.override;
        for (const o of call.shown) { r.compile(alone(o, list(o.material).map((m) => (m.allowOverride ? override : m))), call.camera, scene); await pace(); }
      } else if (call.material && drawn(call.scene)) {
        r.compile(alone(call.scene, call.material), call.camera);
        await pace();
      }
    }
    r.setRenderTarget(this.composer.readBuffer);

    // The shadows: each thing that casts one, drawn by a depth material set up as the shadow map sets up its own.
    const spare = new Map<string, THREE.Material>();
    type Maps = THREE.Material & { wireframe?: boolean; map?: THREE.Texture | null; alphaMap?: THREE.Texture | null; displacementMap?: THREE.Texture | null; displacementScale?: number; displacementBias?: number };
    const kinds = new Set<boolean>();
    scene.traverseVisible((o) => { if (o instanceof THREE.Light && o.castShadow) kinds.add(o instanceof THREE.PointLight); });
    const flip: Record<number, THREE.Side> = { [THREE.FrontSide]: THREE.BackSide, [THREE.BackSide]: THREE.FrontSide, [THREE.DoubleSide]: THREE.DoubleSide };
    const casters: Drawn[] = [];
    scene.traverseVisible((o) => { if (drawn(o) && o.castShadow) casters.push(o); });
    for (const point of kinds) for (const o of casters) {
      const own = point ? o.customDistanceMaterial : o.customDepthMaterial;
      const mats = list(o.material).filter((m) => m.visible).map((m: Maps) => {
        if (own) return own;
        const side = m.shadowSide ?? flip[m.side], alphaTest = m.alphaToCoverage ? 0.5 : m.alphaTest;
        const key = [point, side, m.wireframe, m.alphaMap?.uuid, m.map?.uuid, alphaTest, m.displacementMap?.uuid, m.displacementScale, m.displacementBias].join('|');
        let d = spare.get(key) as Maps | undefined;
        if (!d) {
          d = point ? new THREE.MeshDistanceMaterial() : new THREE.MeshDepthMaterial();
          d.side = side;
          d.wireframe = m.wireframe;
          d.alphaMap = m.alphaMap;
          d.alphaTest = alphaTest;
          d.map = m.map;
          d.displacementMap = m.displacementMap;
          d.displacementScale = m.displacementScale;
          d.displacementBias = m.displacementBias;
          spare.set(key, d);
        }
        return d;
      });
      if (!mats.length) continue;
      r.compile(alone(o, Array.isArray(o.material) ? mats : mats[0]), this.camera, scene);
      await pace();
    }

    // Each program is waited for while it links on its own thread, then read once, so that reading it in the frame
    // waits on nothing.
    const programs = (r.info.programs ?? []) as (THREE.WebGLProgram & { isReady?(): boolean })[];
    for (let left = programs.filter((p) => p.isReady && !p.isReady()), n = 0; left.length && n < 500; left = left.filter((p) => !p.isReady!()), n++) await new Promise((done) => setTimeout(done, 10));
    for (const p of programs) { p.getUniforms(); await pace(); }
    return [...spare.values()];
  }

  setResolutionScale(k: number): void {
    if (k === this.resScale) return;
    this.resScale = k;
    this.resize();
  }

  setTier(tier: Tier): void {
    if (tier === this.tier) return;
    this.tier = tier;
    this.buildPost();
    this.resize();
  }

  // How many samples a pixel the scene is drawn with now: what StageOptions.samples asked for, as the tier and the
  // browser allow it, and 0 where the scene is drawn as it was before them. For a piece whose own shading has a
  // line finer than a pixel and must know which way it is drawn.
  get samples(): number { return this.fine?.samples ?? 0; }

  resize(): void {
    const { r, w, h, dpr, box } = this.plan();
    clearTimeout(this.refit);
    this.sized = [r.width, r.height];
    this.width = w;
    this.height = h;
    this.renderer.setPixelRatio(dpr);
    if (box) {
      // three multiplies the size by the ratio and floors it. The post chain multiplies and does not floor, so it is
      // given the box itself at a ratio of 1: its targets are the buffer's size to the pixel at any ratio.
      const sw = sizeFor(box[0], dpr), sh = sizeFor(box[1], dpr);
      this.share = [sw / w, sh / h];
      this.renderer.setSize(sw, sh, false);
      this.composer.setPixelRatio(1);
      this.composer.setSize(box[0], box[1]);
    } else {
      this.share = [1, 1];
      this.renderer.setSize(w, h, false);
      this.composer.setPixelRatio(dpr);
      this.composer.setSize(w, h);
    }
    // The scene's own target is the composer's size to the pixel: even() reads both by the pixel's number.
    this.fine?.setSize(this.composer.renderTarget1.width, this.composer.renderTarget1.height);
    // The view is the host's shape, as it was: the same picture from edge to edge, on the rows the screen has.
    this.camera.aspect = w / h;
    this.camera.updateProjectionMatrix();
    this.layOut(dpr);
  }

  // A browser that gives no box in the screen's pixels (Safari) cannot be asked what it will draw, so there the canvas
  // is laid out as the pixels it has and not as its host's box: its buffer divided by the ratio, in CSS px. A box
  // that is a whole number of the screen's pixels is drawn on that many of them wherever it begins, and the buffer is
  // not resampled. It is under a CSS px larger or smaller than its host. Only where it is drawn at the screen's own
  // density: under that it is enlarged anyway, and fills its host as it always has.
  private layOut(dpr: number): void {
    const c = this.canvas, device = devicePixelRatio || 1;
    this.filled ??= [c.style.width, c.style.height];
    const own = !this.boxWatch && dpr === device;
    c.style.width = own ? `${c.width / device}px` : this.filled[0];
    c.style.height = own ? `${c.height / device}px` : this.filled[1];
  }

  // What resize() makes of the host as it stands: its rounded CSS size, the ratio, and the buffer in the screen's
  // pixels where that is the canvas's box and not what the rounding makes. Drawn at the screen's own density, the
  // buffer is the box the browser draws, pixel for pixel. Anywhere else (no box yet, a browser that gives none, a
  // density under the screen's, a box the rounding already makes) it is sized as it always was.
  private plan(): { r: DOMRect; w: number; h: number; dpr: number; box: [number, number] | null } {
    const r = this.host.getBoundingClientRect();
    const w = Math.max(1, Math.round(r.width)), h = Math.max(1, Math.round(r.height));
    const device = devicePixelRatio || 1, held = handheld(), most = this.o.pixels ?? HANDHELD.piece;
    const drawn = pixelRatioFor(this.tier, device, w * h) * this.resScale;
    const dpr = held ? Math.min(drawn, Math.sqrt(most / (w * h))) : drawn;
    return { r, w, h, dpr, box: dpr === device ? this.fit(r, w, h, dpr, held ? most : Infinity) : null };
  }

  // The canvas's box in the screen's pixels, or nothing where the rounding stands. Not a box of another layout than
  // the host's now. Not one more than a CSS px from the rounding, which no box of this canvas is: a test browser
  // that only emulates a scale counts the box in CSS px, and is left to the rounding by this. Not one that would put
  // a handheld over the pixels it is held to. And not the box the rounding makes anyway.
  private fit(r: DOMRect, w: number, h: number, ratio: number, most: number): [number, number] | null {
    const b = this.box;
    if (!b || Math.abs(b.cw - r.width) > GRAIN || Math.abs(b.ch - r.height) > GRAIN) return null;
    const bw = Math.round(b.dw), bh = Math.round(b.dh);
    if (bw < 1 || bh < 1 || Math.abs(bw - w * ratio) > ratio || Math.abs(bh - h * ratio) > ratio) return null;
    if (bw * bh > most) return null;
    if (bw === Math.floor(w * ratio) && bh === Math.floor(h * ratio)) return null;
    return [bw, bh];
  }

  // The browser has said what the canvas's box is in the screen's pixels. Nothing is resized here: where the host
  // changed size its piece resizes the stage as it always has, after this, and that resize reads the box.
  private boxed(e: ResizeObserverEntry): void {
    const d = e.devicePixelContentBoxSize?.[0], c = e.contentBoxSize?.[0];
    if (!d || !c) { this.boxWatch?.disconnect(); this.boxWatch = null; this.layOut(this.renderer.getPixelRatio()); return; }
    this.box = { dw: d.inlineSize, dh: d.blockSize, cw: c.inlineSize, ch: c.blockSize };
    clearTimeout(this.refit);
    this.refit = window.setTimeout(() => this.again(), REFIT);
  }

  // A box can change with the host's size as it was: a window made taller moves the canvas down by part of a pixel,
  // and its last row falls on the other side of one. No piece hears of that, so once the box has held still the
  // stage resizes itself, once, and draws the whole canvas again as its piece last left the scene. Not before the
  // piece's first frame, not while it is warming, and not where the host's size has changed and its piece has not
  // resized it: all of those are the piece's to do.
  private again(): void {
    if (this.warming) { this.refit = window.setTimeout(() => this.again(), REFIT); return; }
    const p = this.plan(), s = this.sized;
    if (!this.framed || !s || p.r.width !== s[0] || p.r.height !== s[1]) return;
    const to = p.box ?? [Math.floor(p.w * p.dpr), Math.floor(p.h * p.dpr)];
    if (to[0] === this.canvas.width && to[1] === this.canvas.height) return;
    this.resize();
    const win = this.win;
    this.win = null;
    this.wasCut = true;
    this.render();
    this.win = win;
  }

  // The making view: the same scene as clean wireframe over the lit surface, plus a readout.
  // The clay view for form shots: one clay material on everything through the render pass; light (glows, light-water,
  // sprites, points) hidden; no bloom.
  clay = false;
  private clayMat = new THREE.MeshStandardMaterial({ color: 0xbdb3a6, roughness: 0.85 });
  setClay(on: boolean, root: THREE.Object3D): void {
    this.clay = on;
    this.renderPass.overrideMaterial = on ? this.clayMat : null;
    this.bloom.enabled = !on;
    root.traverse((o) => {
      if (o instanceof THREE.Sprite || o instanceof THREE.Points) { o.userData.clayHidden = on; return; }
      if (!(o instanceof THREE.Mesh)) return;
      const m = o.material as THREE.Material;
      if (m.blending === THREE.AdditiveBlending || m instanceof THREE.MeshBasicMaterial || m instanceof THREE.ShaderMaterial || /screen/i.test(m.name)) o.userData.clayHidden = on;
    });
  }

  // Hides what clay hides; call after anything that sets visibility for the frame.
  hideForClay(root: THREE.Object3D): void {
    if (this.clay) root.traverse((o) => { if (o.userData.clayHidden) o.visible = false; });
  }

  isMaking(): boolean { return this.making; }

  // How many frames worked the kept occlusion out whole, in part and not at all: for measuring. Nothing where it is not kept.
  occlusion(): ReturnType<KeptOcclusion['tally']> | null { return this.aoKept?.tally() ?? null; }

  setMaking(on: boolean, root: THREE.Object3D): void {
    if (on === this.making) return;
    this.making = on;
    if (on) {
      // Wire over the built geometry only (instanced crowds and foliage would turn to fuzz), the lit surface
      // dimmed underneath so the lines read and the materials still show through.
      const mat = new THREE.MeshBasicMaterial({ color: 0xe8bd8a, wireframe: true, transparent: true, opacity: 0.75, depthWrite: false, toneMapped: false });
      const list: THREE.Mesh[] = [];
      // Skip parts so dense their wire would only shimmer (knurling, lathed lenses): the readout still counts them.
      const dense = (o: THREE.Mesh) => { const g = o.geometry; if (!g.boundingSphere) g.computeBoundingSphere(); const r = g.boundingSphere?.radius ?? 1; const tris = (g.index ? g.index.count : g.getAttribute('position').count) / 3; return tris / (4 * Math.PI * r * r) > this.wireDensity; };
      root.traverse((o) => { if (o instanceof THREE.Mesh && !(o instanceof THREE.InstancedMesh) && !o.userData.noWire && o.visible && !dense(o)) list.push(o); });
      this.exposureBefore = this.renderer.toneMappingExposure;
      this.renderer.toneMappingExposure = this.exposureBefore * 0.3;
      const lineMat = new THREE.LineBasicMaterial({ color: new THREE.Color(0xe8bd8a).multiplyScalar(2.6), transparent: true, opacity: 0.85, depthWrite: false, toneMapped: false });
      // Edges lie on the surface they outline; draw them a hair nearer so the surface never hides them.
      lineMat.onBeforeCompile = (sh) => { sh.vertexShader = sh.vertexShader.replace('#include <project_vertex>', '#include <project_vertex>\ngl_Position.z -= 0.0004 * gl_Position.w;'); };
      // A part may bring its own line geometry (wireGeo: a lathe's rings and meridians at a readable spacing) and a
      // strength (wireK) so a dense lattice does not bloom into a glow.
      const dimmed = new Map<number, THREE.LineBasicMaterial>();
      const lineFor = (k: number) => {
        if (k === 1) return lineMat;
        let m = dimmed.get(k);
        if (!m) { m = lineMat.clone(); m.color.multiplyScalar(k); m.onBeforeCompile = lineMat.onBeforeCompile; dimmed.set(k, m); }
        return m;
      };
      for (const o of list) {
        const own = o.userData.wireGeo as THREE.BufferGeometry | undefined;
        const k = (o.userData.wireK as number | undefined) ?? 1;
        const w = own ? new THREE.LineSegments(own.clone(), lineFor(k)) : this.wireEdges > 0 ? new THREE.LineSegments(new THREE.EdgesGeometry(o.geometry, this.wireEdges), lineFor(k)) : new THREE.Mesh(o.geometry, mat);
        w.matrixAutoUpdate = false;
        w.matrix.copy(o.matrix);
        w.renderOrder = 10;
        w.userData.noWire = true;
        o.parent?.add(w);
        this.wire.push(w);
      }
    } else {
      for (const w of this.wire) { w.parent?.remove(w); if (w instanceof THREE.LineSegments) w.geometry.dispose(); }
      this.wire = [];
      this.renderer.toneMappingExposure = this.exposureBefore;
    }
    this.host.dataset.making = on ? 'on' : 'off';
  }

  // Only this much of the canvas is drawn from now on, from this far down it to this far, in CSS pixels: the part
  // of a tall canvas that is on the screen. What lies outside keeps the last frame that drew it. With nothing, all
  // of it. A canvas much taller than the screen spent most of each frame's passes on pixels nobody could see.
  setWindow(top: number | null, bottom = 0): void {
    this.win = top === null ? null : [Math.max(0, Math.min(this.height, top)), Math.max(0, Math.min(this.height, bottom))];
  }

  private cut(): void {
    const on = !!this.win && this.win[1] > this.win[0], H = this.height;
    const y = on ? H - this.win![1] : 0, h = on ? this.win![1] - this.win![0] : H;
    // The canvas is cut in CSS px of the buffer it has, so that it is cut on the rows its targets are below.
    this.renderer.setScissor(0, y * this.share[1], this.width * this.share[0], h * this.share[1]);
    this.renderer.setScissorTest(on);
    const smaa = this.smaa as unknown as { _edgesRT?: THREE.WebGLRenderTarget; _weightsRT?: THREE.WebGLRenderTarget } | null;
    for (const rt of [this.composer.renderTarget1, this.composer.renderTarget2, this.fine, smaa?._edgesRT, smaa?._weightsRT]) {
      if (!rt) continue;
      rt.scissorTest = on;
      rt.scissor.set(0, Math.floor((y / H) * rt.height), rt.width, Math.ceil((h / H) * rt.height));
    }
  }

  render(): void {
    const t0 = performance.now();
    if (!this.lean) this.leanShadows();
    this.renderer.info.reset();
    this.renderer.info.autoReset = false;
    if (this.win || this.wasCut) { this.cut(); this.wasCut = !!this.win; }
    this.composer.render();
    this.framed = true;
    this.frameMs = performance.now() - t0;
    if (this.making) {
      const i = this.renderer.info.render;
      const w = site.ui.stats;
      // Under the frozen test clock the frame time is shown to the whole millisecond, so a still is the same image every time.
      const ms = clock.isFrozen() ? String(Math.max(1, Math.round(this.frameMs))) : this.frameMs.toFixed(1);
      this.stats.textContent = `${Math.round(i.triangles).toLocaleString('en-US')} ${w.triangles} · ${i.calls} ${w.calls} · ${ms} ${w.frame}`;
    }
  }

  dispose(): void {
    this.boxWatch?.disconnect();
    this.boxWatch = null;
    this.box = null;
    clearTimeout(this.refit);
    this.composer.dispose();
    this.ao?.dispose();
    this.fine?.dispose();
    for (const q of [this.lifted, this.kneed, this.evened]) { q?.material.dispose(); q?.dispose(); }
    this.envRT.dispose();
    this.scene.traverse((o) => {
      if (o instanceof THREE.Mesh) {
        o.geometry.dispose();
        const ms = Array.isArray(o.material) ? o.material : [o.material];
        for (const m of ms) { for (const v of Object.values(m)) if (v instanceof THREE.Texture) v.dispose(); m.dispose(); }
      }
    });
    this.renderer.dispose();
    sweep(this.renderer.getContext());
    this.stats.remove();
  }
}
