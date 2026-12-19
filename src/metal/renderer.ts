import { HANDHELD, LAMP, PHONE_SIDE } from '../config/site';
import { STILLS_UNDER } from '../config/stills';
import { registry, stats } from '../hooks/registry';
import { lamp } from '../lamp/lamp';
import { workLight } from '../lamp/workWall';
import { clock } from '../world/clock';
import { handheld, webgl } from '../world/device';
import { tiers } from '../world/tier';
import { BAND, CONTROL_RING, FACE, FACE_LIT, FINISHES, GLOW, INK, RAMP } from './finishes';
import { MASK_FONTS, PLATE_INSET, paintMask, type Mask, type PlateSpec } from './mask';
import { distanceField } from './sdf';
import { BAKE, LIGHT, LIGHT_CARD, VERT } from './shaders';

export interface PlatePhoto {
  src: string; // an image URL, or a video URL when video is true
  video?: boolean;
  focus?: [number, number]; // which part of the picture stays in view when it is cropped, 0 to 1
  zoom?: number; // 1 covers the window; more crops in further around the focus
  // A card's loop: a short video of the same view, played in place of the picture while the card is awake. Its first
  // frame should be the picture, so nothing jumps when it starts.
  loop?: string;
  // A return trip in a narrow window: seconds from either end at which to start and finish following the subject.
  panRight?: [from: number, to: number];
}

// How a card's picture gets its own colors back as the card wakes: all at once, behind a soft edge that crosses it,
// or its lights first. push: how far the picture comes closer while the card is awake, as a share of its size.
export type PlateReveal = 'fade' | 'sweep' | 'lights';
const REVEALS: Record<PlateReveal, number> = { fade: 0, sweep: 1, lights: 2 };
export interface PlateLook { reveal?: PlateReveal; push?: number }

export interface PlateEntry {
  host: HTMLElement;
  canvas: HTMLCanvasElement;
  spec: PlateSpec;
  photo?: PlatePhoto;
  look?: PlateLook;
  onState?: (state: 'ready' | 'failed') => void;
}

interface Plate extends PlateEntry {
  steady: ReturnType<typeof workLight>;
  ctx: CanvasRenderingContext2D;
  cssW: number;
  cssH: number;
  dpr: number;
  mask: Mask | null;
  b0: WebGLTexture | null;
  b1: WebGLTexture | null;
  photoTex: WebGLTexture | null;
  photoAspect: number;
  // How much of a card's picture is in, 0 to 1. Under 1 only while a picture that came late is brought in.
  photoIn: number;
  videoEl: HTMLVideoElement | null;
  loopEl: HTMLVideoElement | null;
  loopTex: WebGLTexture | null;
  // The card's own colors have been whole since it was last at rest: its loop runs (frame). Once the loop has then
  // moved on from its start it is in the window (draw), until the card is at rest again.
  loopRuns: boolean;
  loopShows: boolean;
  // The loop's clock as the page last read it playing, and when, with the film it was read from (EARLY). `from` is
  // the earliest moment the film's present turn can have begun by every reading of it, `due` that it was seen to
  // turn early and waits for its mend, `n` how many times that film has been mended, `parked` that it stands paused
  // while the mend's own seek runs, `sought` the frame at which the page last put the film back to its start, in ms,
  // while no frame has read that seek done since, and -1 otherwise (SEEK_WAIT), `home` that the page has put the
  // film back to its start once with a frame in it and its clock over 0.
  lap: { el: HTMLVideoElement | null; t: number; at: number; from: number; due: boolean; n: number; parked: boolean; sought: number; home: boolean };
  // A card turns as one thing, words and all: the element that holds both is turned, not the plate's own canvas.
  area: HTMLElement | null;
  visible: boolean;
  bakeGen: number;
  // The making that is under way, by its number (bakeGen), or 0 when none is (measure).
  begun: number;
  sig: string;
  tilt: { x: number; y: number; gx: number; gy: number };
  stream: { x: number; y: number; z: number; k: number };
  // The pointer is on the plate or it has focus: v runs 0 to 1 toward goal. pointer is where it is, CSS px in the plate.
  hover: { v: number; goal: number; pinned: boolean };
  pointer: { x: number; y: number };
  // Where the pointer was when it came onto the plate. And whether it was put there, or the plate has keyboard
  // focus: a pointer at rest that the page was scrolled under was not.
  enter: { x: number; y: number };
  meant: boolean;
  hovered: string;
  seed: number;
  // How many times it has been baked.
  baked: number;
  // A card's band (./wake.ts), a line across it with the card awake behind it and asleep ahead, and how brightly
  // it burns. And whether any of the card is asleep, and whether the band moved since it was last drawn.
  wipe: Float32Array;
  burn: number;
  blank: boolean;
  wiping: boolean;
  // The stream's leading end near a sleeping card: where it is on the screen, CSS px, and how strongly it lights the blank.
  end: { x: number; y: number; k: number };
  // A band is showing or hiding the card for the pointer, so the pointer's own light on it is not eased as well.
  banded: boolean;
  // Whether it is to be drawn at all. A card that is waiting behind another keeps its bake and is not lit.
  shown: boolean;
  // It keeps the light it has: it is not lit again in a frame until that is taken back (setKept). Off unless told.
  kept: boolean;
  // Within HANDHELD.plates of the screen, and within HANDHELD.put of it.
  inFar: boolean;
  inClose: boolean;
  // Far from the screen on a handheld: its relief, its picture and its pixels are let go (HANDHELD.plates).
  away: boolean;
  // The browser has emptied the plate's own picture and has not yet given it a canvas to draw in again (add), and
  // what is told of that.
  dark: boolean;
  heard: [(e: Event) => void, (e: Event) => void];
  // A button's relief made again at the size its page grows it to under the pointer (LIFT), kept once made. raised
  // says its canvas holds that one now, and lifting which size is being made.
  lift: { mask: Mask; b0: WebGLTexture; b1: WebGLTexture } | null;
  raised: boolean;
  lifting: string;
  // A button's size on the screen as last seen, when it last changed, and whether it was looked at since.
  held: { w: number; h: number; at: number; tried: boolean };
}

// A card's relief as it was baked, read back out so that something else can light it too: the stream lays its own
// light on a card from this. Two pictures, bottom row first, as wide and as tall as the card in device pixels.
// Cards of one size and edge bake alike and share a key, and the pictures are left out for a key already held.
export interface CardBake {
  key: string;
  w: number;
  h: number;
  b0: Uint8Array | null;   // normal x, normal y, cavity, wear
  b1: Uint8Array | null;   // second metal, face, grime, roughness
  mask: Mask;
}

type GL = WebGL2RenderingContext;

// A plate's scratches and patina come from its own words, so the same plate always looks the same.
function seedOf(spec: PlateSpec): number {
  const s = [spec.finish, spec.kind, spec.label, spec.big, spec.facts].join('|');
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); }
  return 1 + ((h >>> 0) % 10000) / 997;
}

function compile(gl: GL, type: number, src: string): WebGLShader {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(`metal shader: ${gl.getShaderInfoLog(s)}`);
  return s;
}

function program(gl: GL, frag: string) {
  const p = gl.createProgram()!;
  gl.attachShader(p, compile(gl, gl.VERTEX_SHADER, VERT));
  gl.attachShader(p, compile(gl, gl.FRAGMENT_SHADER, frag));
  gl.bindAttribLocation(p, 0, 'a');
  gl.linkProgram(p);
  if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(`metal program: ${gl.getProgramInfoLog(p)}`);
  const u = new Map<string, WebGLUniformLocation | null>();
  return { p, u: (name: string) => { if (!u.has(name)) u.set(name, gl.getUniformLocation(p, name)); return u.get(name)!; } };
}

function texture(gl: GL, w: number, h: number, internal: number, format: number, type: number, data: ArrayBufferView | null, filter: number): WebGLTexture {
  const t = gl.createTexture()!;
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.pixelStorei(gl.UNPACK_ALIGNMENT, 1);
  gl.texImage2D(gl.TEXTURE_2D, 0, internal, w, h, 0, format, type, data);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, filter);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
}

// Seconds for a card's picture to come in, where the card stood on the screen with its window empty before it came.
const PHOTO_IN = 0.2;
// Seconds for the pointer's light to come up, and to go once the pointer has left.
const HOVER = { rise: 0.5, fall: 0.2 };
// A card wakes quicker than a button's light comes up: its picture changing is a bigger event, and it must not drag.
const WAKE = { rise: 0.3, fall: 0.22 };
// The longest a put away plate waits for the page to be idle before it is made anyway, in milliseconds.
const IDLE_MS = 1200;
// A loop that turns back before its end. Safari's engine for Linux takes the end of its reading of a looping film
// for the end of its showing and turns it then, so the film's last half second and more is never seen; the other
// engines turn at the end. It is told by what the film does and not by the browser's name: while the film plays its
// clock falls by more than `fall`, to within `margin` of the start, and by the page's own count the turn that ended
// there had played more than `margin` less than the film's length. Seconds. The count takes the earliest start the
// turn's readings allow, so a slow frame, a reading that lags and a page that was hidden can only make a turn look
// longer, never shorter; a film that is paused, sought by the page or made again is not counted at all (frame,
// seekVideos). `tries` is how often the mend is tried on one film; a film that turns early after that is left as
// the browser plays it (mendLoop).
const EARLY = { fall: 0.5, margin: 0.25, tries: 2 };
// The longest a loop's play waits for a seek of the page's own, in ms from the frame that asked for it (frame). With
// nothing else on the page such a seek was heard done 2 to 27 ms after it was asked; on a machine that drew the
// site in software, a frame every 0.4 to 0.7 s, a frame read it done 250 to 1,403 ms after. This is above both. It
// is counted from the asking, so a seek asked when a card went to rest is past it by the time the card next wakes.
// A film whose seek is still in hand at the end of it is played as it was before there was this wait.
const SEEK_WAIT = 2000;

// A button grows a little under the pointer, by a scale on its page (MetalButton.module.css), and its picture was
// the picture of its rest stretched to that size: every pixel of it fell between the screen's, and its words went
// soft for as long as the pointer stayed. Once it has stopped growing for wait ms, its picture is made again at the
// size it has grown to, once, and its canvas is fitted so that it grows by a whole number of the screen's pixels
// each way, as near what the page asked as that allows. Under least, a button is not taken to have grown.
const LIFT = { least: 1.004, wait: 60 };

// A button is made at its own size in the page, and never at the size the page shows it at for the moment. Under
// the pointer or with focus the page grows it, and pressed it shrinks it (MetalButton.module.css), and its box on
// the screen is that size. Measured in such a moment (the graphics handed back, the grade changed, the window made
// another size, a button put into the page under a pointer at rest) it was made at that size and kept it: at rest
// the browser then stretched or shrank its picture to fit, and the larger picture (LIFT) was grown from the wrong
// start (number 351). A scale does not change its size in the layout. Where its box on the screen is within REST of
// that, in CSS px, the box is taken as it always was, so a button at rest is measured as before.
const REST = 0.01;

const DESIGN_MM = { thick: 3.4, bevel: 5.2, cutDepth: 1.7, cutWall: 0.95, panelDepth: 2.4, raise: 2.4, windowDepth: 20 };

// A plate's lean follows the pointer by the clock and not by the frame: in `pace` seconds what is left of the turn
// falls to 1/e of itself, on a screen of any rate. 0.055 keeps what a screen at 120 frames a second showed when the
// lean moved a set share, 0.14, of what was left each frame (0.11 would keep a 60 a second screen's). Once what is
// left is under `rest` radians the lean steps onto its goal: a plate that is left comes back to no turn at all, and
// whatever asks whether it is turned (the stream does, of a card) is told no.
const LEAN = { pace: 0.055, rest: 1e-5 };

// Where frames stay long, a card at rest is lit on every other frame, half the cards on each, as it already is on a
// screen that draws more than about ninety frames a second (drawAll): a machine that is slow to light a card lights
// half as many of them a frame. `frame` is the frame that counts as long: 0.09 s of real time from one frame to the
// next, eleven frames a second or slower. It is the real time and not the clock's step, which is never over a
// twentieth of a second (CLOCK.maxStep): a figure under that would have its half under a fortieth, and a screen
// that draws thirty frames a second could not let go once held. The sharing takes hold at the `hold`th long frame in
// a row, so one slow frame alone, or two, switch nothing on. It lets go at the `free`th frame in a row that came in
// under half of `frame`, so the first such frame after a hold is still shared. Two frames in a row light both
// halves and so last, together, at least as long as one frame that lights every card: where that one is long, one
// of the two is half of it or more, and the shorter frames the sharing itself brings can never end it. A screen
// that draws 120 frames a second has a frame of 0.0083 s, one that draws 60 of 0.0167 and one that draws 30 of
// 0.0333: all under that half, so on them it cannot take hold, and it lets go at their second frame.
const SLOW = { frame: 0.09, hold: 3, free: 2 };

// The one plate renderer: a single WebGL2 context, off the page, that draws every plate and copies it to the plate's
// own canvas. Plates bake once per size and redraw only when the lamp, their place in the viewport, the stream or
// their tilt changed.

// The frame a film shows, by the stamp the film itself puts on it. A film of 30 frames a second has a new frame on
// every other frame of a screen that draws 60 times a second and on every eighth of one that draws 240, and a frame
// was sent again on each of them: the film's clock moves between its frames, and the plate was drawn and its frame
// sent whenever that clock had moved. A playing film is now known by its frame, once the browser has shown
// STAMP.trust frames running that its stamp moves with the film's clock. One that is paused or being sought is
// known by its clock, as it was, and so is one whose stamp has stood still while its clock moved on by STAMP.step
// seconds, until the stamp is in step again.
// The stamp is believed in Chrome's engine alone, where it was measured (Nov 29). The test is whether the browser
// has navigator.userAgentData, which only that engine has: no word of the user agent is read. Firefox's stamp does
// not move (159: it stands at 0 while the film plays), and Safari's has not been read on a Mac. In both a film is
// known by its clock, as it was, and nothing is saved there.
const STAMPED = typeof navigator !== 'undefined' && 'userAgentData' in navigator;
const STAMP = { trust: 4, step: 0.25 };
const stamps = new WeakMap<HTMLVideoElement, { at: number; clock: number; steps: number }>();
const held = new WeakMap<WebGLTexture, string>();

function filmMark(v: HTMLVideoElement): string {
  const clock = v.currentTime;
  if (!STAMPED || v.paused || v.seeking || typeof VideoFrame !== 'function') return clock.toFixed(3);
  let at = 0;
  try {
    const frame = new VideoFrame(v);
    at = frame.timestamp;
    frame.close();
  } catch { return clock.toFixed(3); }
  let s = stamps.get(v);
  if (!s) stamps.set(v, s = { at: NaN, clock, steps: 0 });
  if (at !== s.at) {
    s.steps = Math.abs(at / 1e6 - clock) < STAMP.step ? s.steps + 1 : 0;
    s.at = at;
    s.clock = clock;
  } else if (Math.abs(clock - s.clock) > STAMP.step) {
    s.steps = 0;
    s.clock = clock;
  }
  return s.steps >= STAMP.trust ? `f${at}` : clock.toFixed(3);
}

class PlateRenderer {
  private gl: GL | null = null;
  private glCanvas: HTMLCanvasElement | null = null;
  private bake: ReturnType<typeof program> | null = null;
  private light: ReturnType<typeof program> | null = null;
  private lightCard: ReturnType<typeof program> | null = null;
  private quad: WebGLVertexArrayObject | null = null;
  private plates = new Set<Plate>();
  private io: IntersectionObserver | null = null;
  private ro: ResizeObserver | null = null;
  private far: IntersectionObserver | null = null;
  // On an iPad laid out narrow, which plates are near enough for one that is put away to keep what it holds
  // (HANDHELD.put).
  private close: IntersectionObserver | null = null;
  private byHost = new Map<Element, Plate>();
  private started = false;
  private still = false;
  private odd = false;
  // Frames that stay long (SLOW): when the last frame was drawn, in ms, whether the sharing holds, and how many frames
  // in a row have counted toward its taking hold or its letting go. The first frame has none before it to be timed
  // from, and counts for nothing.
  private slow = { at: Infinity, on: false, run: 0 };
  private rects = new Map<Plate, DOMRect>();
  private broken = false;
  private fontsReady: Promise<unknown> | null = null;
  // The plates that are showing and being made, and the put away ones that wait for them (waits in rebake).
  private making = 0;
  private turn: Plate | null = null;
  private waits = new Map<Plate, () => void>();
  // The plates whose picture has been asked for, where a put away one's is not asked for until its turn (rebake).
  private asked = new WeakSet<Plate>();
  // A put away card was shown before it was made: the rest no longer wait for the page to be idle.
  private hurry = false;
  frameMs = 0;

  private init(): boolean {
    if (this.gl) return true;
    if (this.broken || typeof document === 'undefined') return false;
    if (!webgl()) { this.broken = true; return false; }
    try {
      const c = document.createElement('canvas');
      c.width = 4;
      c.height = 4;
      const gl = c.getContext('webgl2', { premultipliedAlpha: true, antialias: false, preserveDrawingBuffer: true, alpha: true, powerPreference: 'high-performance' });
      if (!gl) throw new Error('no webgl2');
      if (!gl.getExtension('EXT_color_buffer_float') && !gl.getExtension('EXT_color_buffer_half_float')) { /* the bake writes RGBA8 only; floats are only read */ }
      this.gl = gl;
      this.glCanvas = c;
      this.tools(gl);
      c.addEventListener('webglcontextlost', (e) => { e.preventDefault(); this.lost(); });
      c.addEventListener('webglcontextrestored', () => this.back());
      this.io = new IntersectionObserver((entries) => {
        for (const en of entries) { const p = this.byHost.get(en.target); if (p) { p.visible = en.isIntersecting; p.sig = ''; } }
      }, { rootMargin: '300px 0px' });
      // On a handheld a plate far from the screen holds nothing on the GPU, and is baked again as it comes near.
      const q = new URLSearchParams(location.search), asked = Number(q.get('plates')), put = q.get('put'), narrow = innerWidth < STILLS_UNDER && Math.min(screen.width, screen.height) >= PHONE_SIDE;
      if (handheld()) this.far = new IntersectionObserver((entries) => {
        for (const en of entries) { const p = this.byHost.get(en.target); if (p) { p.inFar = en.isIntersecting; this.place(p); } }
      }, { rootMargin: `${(asked > 0 ? asked : HANDHELD.plates) * 100}% 0px` });
      if (handheld() && (put !== null ? Number(put) >= 0 : narrow)) this.close = new IntersectionObserver((entries) => {
        for (const en of entries) { const p = this.byHost.get(en.target); if (p) { p.inClose = en.isIntersecting; this.place(p); } }
      }, { rootMargin: `${(put !== null ? Number(put) : HANDHELD.put) * 100}% 0px` });
      this.ro = new ResizeObserver((entries) => {
        for (const en of entries) { const p = this.byHost.get(en.target); if (p) this.measure(p); }
      });
      this.fontsReady = Promise.all(MASK_FONTS.map((f) => document.fonts.load(f))).catch(() => undefined);
      return true;
    } catch {
      this.broken = true;
      this.gl = null;
      return false;
    }
  }

  // The programs and the one triangle every plate is drawn with: made with the context, and made again when the
  // browser hands the context back after taking it away.
  private tools(gl: GL): void {
    this.bake = program(gl, BAKE);
    this.light = program(gl, LIGHT);
    this.lightCard = program(gl, LIGHT_CARD);
    this.quad = gl.createVertexArray();
    gl.bindVertexArray(this.quad);
    const buf = gl.createBuffer();
    gl.bindBuffer(gl.ARRAY_BUFFER, buf);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
    gl.enableVertexAttribArray(0);
    gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  }

  // The browser has taken the context away, and with it everything a plate held there. The plates show their words
  // plainly until it is handed back.
  private lost(): void {
    this.broken = true;
    for (const p of this.plates) {
      p.b0 = p.b1 = p.photoTex = p.loopTex = null;
      p.mask = null;
      // A button's larger picture (LIFT) was held there too: it is let go, and the button is as at rest.
      this.lower(p, true);
      p.bakeGen++;
      p.sig = '';
      p.onState?.('failed');
    }
  }

  // It has handed the context back, empty. The plates stayed plain from then on, for nothing was made in it again.
  // The programs are, and every plate that holds anything is baked and its picture sent, as a plate on a handheld
  // is when it comes near again. Not on a phone or an iPad, where the plates stay plain as they did: what baking
  // them again takes there, with the rest of the page being handed its graphics back, has not been measured in
  // Safari's engine (PIECE_LOST in src/config/site.ts).
  private back(): void {
    const gl = this.gl;
    if (!gl || !this.broken || handheld()) return;
    try { this.tools(gl); } catch { return; }
    this.broken = false;
    // After a browser has lost the process it draws with, this canvas can be drawn in and read from again, but a
    // plate that draws from it takes nothing until the canvas has been given its size again: the same size, set
    // again, is enough (measured in Chrome's engine). Elsewhere it empties a canvas every plate is about to fill.
    const c = this.glCanvas!, w = c.width, h = c.height;
    c.width = w;
    c.height = h;
    for (const p of this.plates) {
      if (p.away) continue;
      // Its picture is sent again if it had been asked for. A put away plate that has not had its turn yet asks for
      // its own when the turn comes (rebake).
      if (p.photo && !p.photo.video && !p.videoEl && (this.far || this.asked.has(p))) this.loadPhoto(p, p.photo);
      this.measure(p);
    }
  }

  private start(): void {
    if (this.started) return;
    this.started = true;
    this.still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    clock.onFrame((_t, dt) => this.frame(dt));
    // The plates are drawn after everything else has had its frame. The stream sets a card's band in its own
    // frame, and puts the mask on the card's words then too: drawn before it, a card showed the band of the frame
    // before under words uncovered for this one, and the words stood out on the blank ahead of the band.
    clock.onFrame((_t, dt) => this.drawAll(dt), true);
    tiers.subscribe(() => { for (const p of this.plates) this.measure(p); });
    registry.onFreeze((t) => (t === null ? this.resumeVideos() : this.seekVideos(t)));
    // Test hook: hold a plate as hovered by v, 0 to 1, with the pointer at x, y (CSS px in the plate).
    registry.tool('plateHover', ((selector: string, v: number, x = 0, y = 0) => {
      const el = document.querySelector(selector);
      const host = el?.matches('[data-kind]') ? el : el?.querySelector('[data-kind]');
      const p = host ? this.byHost.get(host) : undefined;
      if (!p) throw new Error(`plateHover: no plate at ${selector}`);
      p.hover = { v, goal: v, pinned: true };
      p.pointer = { x, y };
      p.sig = '';
    }) as (...args: never[]) => unknown);
  }

  add(entry: PlateEntry): () => void {
    if (!this.init()) { entry.onState?.('failed'); return () => undefined; }
    const ctx = entry.canvas.getContext('2d');
    if (!ctx) { entry.onState?.('failed'); return () => undefined; }
    const p: Plate = {
      steady: workLight(entry.host),
      ...entry, ctx, cssW: 0, cssH: 0, dpr: 1, mask: null, b0: null, b1: null, photoTex: null, photoAspect: 1, photoIn: 1, videoEl: null, loopEl: null, loopTex: null, loopRuns: false, loopShows: false,
      lap: { el: null, t: -1, at: 0, from: 0, due: false, n: 0, parked: false, sought: -1, home: false },
      area: entry.spec.kind === 'card' ? entry.host.closest<HTMLElement>('[data-plate-area]') : null,
      visible: false, bakeGen: 0, begun: 0, sig: '', tilt: { x: 0, y: 0, gx: 0, gy: 0 }, stream: { x: 0, y: 0, z: 26, k: 0 },
      hover: { v: 0, goal: 0, pinned: false }, pointer: { x: 0, y: 0 }, hovered: '',
      seed: seedOf(entry.spec), baked: 0, wipe: new Float32Array(3), burn: 0, blank: false, wiping: false, end: { x: 0, y: 0, k: 0 }, banded: false, enter: { x: 0, y: 0 }, meant: false, shown: true, kept: false, away: false, inFar: false, inClose: false,
      dark: false,
      // A browser that loses the process it draws with empties a plate's own picture as well as the context the
      // plates are lit in, and says so on the plate's canvas: once as the picture goes, and once when it has given
      // the canvas an empty one to draw in. Nothing drawn in between is kept, and nothing drew the plate again, so
      // it stood empty with its words gone. It shows its words plainly in between, and then it is lit again.
      heard: [
        () => { p.dark = true; p.onState?.('failed'); },
        () => {
          p.dark = false;
          p.sig = '';
          if (!p.mask || !this.gl || this.broken) return;
          this.draw(p, true);
          p.onState?.('ready');
        },
      ],
      lift: null, raised: false, lifting: '', held: { w: 0, h: 0, at: 0, tried: false },
    };
    entry.canvas.addEventListener('contextlost', p.heard[0]);
    entry.canvas.addEventListener('contextrestored', p.heard[1]);
    // A card of a category that is not the one showing lies out of sight from the start (WorkLab.module.css, .layer):
    // twelve of Work's sixteen. It is known as put away before the stream's first frame says so (setShown), so it is
    // made after the four that show and not with them. Only there: the stream says when each of those is shown, and
    // a card out of sight for another reason has nothing to say so.
    if (entry.spec.kind === 'card' && entry.host.closest('[data-part="layer"]:not([data-current="true"])') && getComputedStyle(entry.host).visibility === 'hidden') p.shown = false;
    this.plates.add(p);
    this.byHost.set(entry.host, p);
    // One that comes while the browser has the context is plain until it is handed back.
    if (this.broken) entry.onState?.('failed');
    this.io!.observe(entry.host);
    this.ro!.observe(entry.host);
    // Until the first word of how far it is, a plate on a handheld is taken to be far.
    // It holds no pixels until then, as one that has gone far holds none (away): a canvas given no size is 300 by 150.
    if (this.far) { p.away = true; p.canvas.width = 0; p.canvas.height = 0; this.far.observe(entry.host); }
    this.close?.observe(entry.host);
    // A put away card's picture is fetched when its turn to be made comes (rebake).
    if (entry.photo && ((!p.away && p.shown) || entry.photo.video)) { this.asked.add(p); this.loadPhoto(p, entry.photo); }
    this.measure(p);
    this.start();
    return () => this.remove(p);
  }

  private remove(p: Plate): void {
    this.plates.delete(p);
    this.byHost.delete(p.host);
    this.io?.unobserve(p.host);
    this.ro?.unobserve(p.host);
    this.far?.unobserve(p.host);
    this.close?.unobserve(p.host);
    this.waits.delete(p);
    p.canvas.removeEventListener('contextlost', p.heard[0]);
    p.canvas.removeEventListener('contextrestored', p.heard[1]);
    // Safari keeps a host these have watched after it is unobserved, and with it the page it was in. Disconnected,
    // they keep nothing.
    if (!this.plates.size) { this.io?.disconnect(); this.ro?.disconnect(); this.far?.disconnect(); this.close?.disconnect(); }
    const gl = this.gl;
    if (gl) { if (p.b0) gl.deleteTexture(p.b0); if (p.b1) gl.deleteTexture(p.b1); if (p.photoTex) gl.deleteTexture(p.photoTex); if (p.loopTex) gl.deleteTexture(p.loopTex); }
    if (gl && p.lift) { gl.deleteTexture(p.lift.b0); gl.deleteTexture(p.lift.b1); }
    p.videoEl?.pause();
    p.loopEl?.pause();
    // Its loop leaves the page with it, and the place the loops are kept in goes with the last of them. A film taken
    // out of the page goes on being fetched while it has an address: without one, what was still coming is let go.
    if (p.loopEl) { p.loopEl.removeAttribute('src'); p.loopEl.load(); p.loopEl.remove(); }
    if (this.den && !this.den.childElementCount) { this.den.remove(); this.den = null; }
    p.bakeGen++;
    // Safari keeps a canvas's pixels until the element is collected. Emptied, it lets them go now.
    p.canvas.width = 0;
    p.canvas.height = 0;
    // And it can keep the last closure a piece of compiled code was run with, a bake's among them, long after: the
    // plate that closure holds must not hold the page it stood in.
    const gone = p as unknown as Record<string, unknown>;
    for (const k of ['host', 'canvas', 'ctx', 'area', 'onState', 'mask', 'b0', 'b1', 'photoTex', 'loopTex', 'videoEl', 'loopEl', 'lap', 'photo', 'heard', 'lift']) gone[k] = null;
  }

  // Tilt toward the cursor, a few degrees, eased in frame().
  setTilt(host: Element, x: number, y: number): void {
    const p = this.byHost.get(host);
    if (p && !(this.still && p.area)) { p.tilt.gx = x; p.tilt.gy = y; }
  }

  // The pointer is on a plate (or it has focus), or has left. x and y are where it is, CSS px in the plate. meant
  // says it was put there, or the plate has keyboard focus.
  setHover(host: Element, on: boolean, x = 0, y = 0, meant = true): void {
    const p = this.byHost.get(host);
    if (!p) return;
    if (on && p.hover.goal === 0) { p.pointer.x = x; p.pointer.y = y; }
    if (on && (p.hover.goal === 0 || (meant && !p.meant))) { p.enter.x = x; p.enter.y = y; }
    p.hover.goal = on ? 1 : 0;
    p.meant = on && meant;
  }

  setPointer(host: Element, x: number, y: number): void {
    const p = this.byHost.get(host);
    if (p) { p.pointer.x = x; p.pointer.y = y; }
  }

  // The stream near a plate: where it is (viewport CSS px) and how much it lights it, 0 to 1.
  setStream(host: Element, x: number, y: number, k: number): void {
    const p = this.byHost.get(host);
    if (p) { p.stream.x = x; p.stream.y = y; p.stream.k = k; }
  }

  // A sleeping card is being woken, or put back to sleep, by the pointer's band. While it is, the light the
  // pointer brings to a card comes on whole and stays whole until the band has gone back over it: fading as
  // well, the picture lost its colors before the band reached it.
  setBanded(host: Element, on: boolean): void {
    const p = this.byHost.get(host);
    if (p) p.banded = on;
  }

  // The stream's leading end near a sleeping card: where it is on the screen and how strongly it lights the blank.
  // Called before setBand, which draws the card again on a frozen clock.
  setEnd(host: Element, x: number, y: number, k: number): void {
    const p = this.byHost.get(host);
    if (p) { p.end.x = x; p.end.y = y; p.end.k = k; }
  }

  // A card's band (./wake.ts) and how brightly it burns, or nothing for a card that is wholly awake.
  setBand(host: Element, wipe: ArrayLike<number> | null, burn = 0): void {
    const p = this.byHost.get(host);
    if (!p) return;
    let same = p.blank === !!wipe && p.burn === burn && (!wipe || !clock.isFrozen());
    p.burn = burn;
    if (wipe) for (let i = 0; i < 3; i++) { if (Math.abs(p.wipe[i] - wipe[i]) > 0.01) same = false; p.wipe[i] = wipe[i]; }
    p.blank = !!wipe;
    if (same) return;
    p.wiping = true;
    // A frozen clock can be asked for a still between two frames: the card is drawn again here, so the still
    // shows the band of its own moment.
    if (clock.isFrozen() && p.visible && p.mask && p.shown) this.draw(p, false);
  }

  // Whether a plate is to be drawn. One that is hidden behind another keeps everything it has and costs nothing.
  setShown(host: Element, on: boolean): void {
    const p = this.byHost.get(host);
    if (!p || p.shown === on) return;
    p.shown = on;
    p.sig = '';
    // A card that is put away is not under the pointer, whatever the pointer was on when it went: a browser does
    // not always say the pointer has left a thing that was hidden under it, and the card came back still lit.
    if (!on && !p.hover.pinned) { p.hover.goal = 0; p.hover.v = 0; p.meant = false; }
    // On a handheld a card that is put away keeps its relief and its picture, so it comes back at once, but not its
    // pixels: twelve of Work's sixteen cards are put away at any time.
    if (!on) this.lower(p);
    if (!on && this.far) { p.canvas.width = 0; p.canvas.height = 0; }
    if (on && p.mask && p.canvas.width !== p.mask.w) { p.canvas.width = p.mask.w; p.canvas.height = p.mask.h; }
    if (on && this.waits.has(p)) this.hurry = true;
    if (on) this.waits.get(p)?.();
    if (this.close) this.place(p);
    // It is drawn as it now is before it is seen. Its canvas still holds what it showed when it was put away.
    if (on && p.visible && p.mask) this.draw(p, false);
  }

  // Whether a plate keeps the light it has. One that does is not lit again in a frame, whatever moves round it: a
  // card that is going from a place where two cross is told so for the time it has left (src/stream/surge.ts), so
  // a place that shows two cards for that long lights one. What has reset its picture is still drawn, once.
  setKept(host: Element, on: boolean): void {
    const p = this.byHost.get(host);
    if (p) p.kept = on;
  }

  // A card as it is this frame: how it is turned, in radians as its page turns it, how awake it is, and how many
  // times it has been baked. Whether the pointer is on it or it has focus, whether it was put there, where the
  // pointer came onto it, and its size.
  cardOf(host: Element): { turnX: number; turnY: number; awake: number; baked: number; on: boolean; meant: boolean; enterX: number; enterY: number; w: number; h: number } | null {
    const p = this.byHost.get(host);
    return p && p.area ? { turnX: p.tilt.x, turnY: p.tilt.y, awake: p.hover.v, baked: p.baked, on: p.hover.goal > 0, meant: p.meant, enterX: p.enter.x, enterY: p.enter.y, w: p.cssW, h: p.cssH } : null;
  }

  // A card whose picture has a loop carries a play mark in its rim (./mask.ts), and bakes apart from the cards that
  // have none. Not where the visitor asked for less motion: there no loop plays.
  private film(p: Plate): boolean {
    return p.spec.kind === 'card' && !!p.photo?.loop && !this.still;
  }

  // A card's relief, read back out of its last bake. held says which keys the asker has already.
  bakeOf(host: Element, held: (key: string) => boolean): CardBake | null {
    const p = this.byHost.get(host), gl = this.gl;
    if (!p || !gl || !p.mask || !p.b0 || !p.b1 || !p.baked) return null;
    const { w, h } = p.mask, key = `${w}:${h}:${p.mask.strip ? p.mask.strip.join() : 0}:${p.mask.deep ? 1 : 0}:${p.seed}:${this.film(p) ? 1 : 0}`;
    if (held(key)) return { key, w, h, b0: null, b1: null, mask: p.mask };
    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    const take = (t: WebGLTexture) => {
      const out = new Uint8Array(w * h * 4);
      gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, t, 0);
      gl.readPixels(0, 0, w, h, gl.RGBA, gl.UNSIGNED_BYTE, out);
      return out;
    };
    const b0 = take(p.b0), b1 = take(p.b1);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(fbo);
    return { key, w, h, b0, b1, mask: p.mask };
  }

  private loadPhoto(p: Plate, photo: PlatePhoto): void {
    if (photo.video) {
      const v = document.createElement('video');
      v.muted = true;
      v.loop = true;
      v.playsInline = true;
      v.preload = 'auto';
      v.crossOrigin = 'anonymous';
      v.src = photo.src;
      p.videoEl = v;
      registry.track(new Promise<void>((resolve) => {
        v.addEventListener('loadeddata', () => { p.photoAspect = v.videoWidth / v.videoHeight || 16 / 9; resolve(); }, { once: true });
        v.addEventListener('error', () => resolve(), { once: true });
      }));
      v.play().catch(() => undefined);
      return;
    }
    this.loadLoop(p);
    const im = new Image();
    im.decoding = 'async';
    im.src = photo.src;
    registry.track(im.decode().then(() => {
      const gl = this.gl;
      if (!gl || !this.plates.has(p) || p.away || p.photoTex) return;
      gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
      gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
      const t = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, t);
      // On a handheld the picture is sent no larger than HANDHELD.photo on its longest side. On a card that side is
      // measured on the part its window shows, which is what the shader's cover and zoom leave of the picture
      // (uPhotoZoom in shaders.ts). Measured on the whole picture, one that is cropped in gave its window too few
      // pixels: the Design System Extractor's was drawn from 585 px on an upright iPad, where it is 1240 px across.
      let seen = Math.max(im.naturalWidth, im.naturalHeight);
      if (p.spec.kind === 'card') {
        const pa = im.naturalWidth / im.naturalHeight, wa = p.spec.card?.aspect ?? 2;
        seen = Math.max(wa > pa ? im.naturalWidth : im.naturalHeight * wa, wa > pa ? im.naturalWidth / wa : im.naturalHeight) / Math.max(photo.zoom ?? 1, 1);
      }
      const k = handheld() ? Math.min(1, HANDHELD.photo / seen) : 1;
      if (k < 1) {
        const c = document.createElement('canvas');
        c.width = Math.round(im.naturalWidth * k);
        c.height = Math.round(im.naturalHeight * k);
        const g = c.getContext('2d')!;
        g.imageSmoothingQuality = 'high';
        g.drawImage(im, 0, 0, c.width, c.height);
        gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c);
        c.width = c.height = 0;
      } else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, im);
      gl.generateMipmap(gl.TEXTURE_2D);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
      const ext = gl.getExtension('EXT_texture_filter_anisotropic');
      if (ext) gl.texParameterf(gl.TEXTURE_2D, ext.TEXTURE_MAX_ANISOTROPY_EXT, 8);
      p.photoTex = t;
      p.photoAspect = im.naturalWidth / im.naturalHeight;
      // A card that stood on the screen with its window empty gets its picture over PHOTO_IN seconds (frame). One
      // that was not yet drawn, is put away or is off the screen has it whole, and so has every card where less
      // motion is asked for or the clock is frozen. settle() waits for the picture to be whole.
      if (p.spec.kind === 'card' && p.mask && p.visible && p.shown && !this.still && !clock.isFrozen()) {
        p.photoIn = 0;
        registry.track(new Promise<void>((resolve) => {
          const wait = (): void => { if (p.photoIn < 1 && this.plates.has(p) && !this.broken) requestAnimationFrame(wait); else resolve(); };
          wait();
        }));
      }
      p.sig = '';
    }).catch(() => undefined));
  }

  // A card's loop. Nothing of it is asked for until the card wakes (frame): a card that is never woken costs its
  // visitor none of its loop, and its own picture stands in the window meanwhile. Twelve of Work's sixteen cards are
  // put away at any time, the browser takes each of them to be on screen behind the one that shows, and their loops
  // were fetched whole and played there. The page's own layer says a card is put away before setShown has: it is
  // asked too.
  private loadLoop(p: Plate): void {
    if (!p.photo?.loop || p.loopEl || p.away || !p.shown || getComputedStyle(p.host).visibility === 'hidden') return;
    const v = document.createElement('video');
    v.muted = true;
    v.loop = true;
    v.playsInline = true;
    v.preload = 'none';
    v.crossOrigin = 'anonymous';
    v.src = p.photo.loop;
    p.loopEl = v;
    this.keep(v);
  }

  // A loop that turned early (EARLY). The mend is what the page does anyway between a card's rest and its next
  // wake, and after which that engine turns the film at its end: pause, the clock to the start, play again once
  // that seek is done (frame). The loop stays the browser's own and plays on from what the browser holds, so
  // nothing is fetched. It is done while the film plays and not while the browser's own turn is still in hand
  // (frame): a seek that meets the browser's own mends nothing, and neither does one to where the clock already
  // stands. A film that has had EARLY.tries of that is watched no more and plays as the browser plays it (frame).
  // The page does not take its turning over: a film the page played again at its end was fetched whole again at
  // every turn in that engine.
  private mendLoop(p: Plate, v: HTMLVideoElement): void {
    const k = p.lap;
    k.t = -1;
    k.due = false;
    k.n++;
    v.pause();
    v.currentTime = 0;
    k.parked = true;
  }

  // Where the cards' loops are kept: in the page, so that every engine plays them, and where no one sees or reaches
  // them. A film that is not in the page gave no frames at all in WebKit's build for Linux, and the card went dark
  // while it was awake. Nor does one there that is not displayed, is hidden, has no size or lies outside the window:
  // so this is one pixel at the window's corner, clear, and every film in it is that one pixel. A film is sent to the
  // graphics card at its own size whatever size it is shown at. Nothing in here takes the pointer, the keyboard or a
  // screen reader, and no film has the browser's controls.
  private den: HTMLDivElement | null = null;

  private keep(v: HTMLVideoElement): void {
    let d = this.den;
    if (!d) {
      d = this.den = document.createElement('div');
      d.setAttribute('aria-hidden', 'true');
      d.inert = true;
      d.style.cssText = 'position:fixed;left:0;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none';
    }
    if (!d.isConnected) document.body.appendChild(d);
    v.style.cssText = 'position:absolute;left:0;top:0;width:1px;height:1px';
    d.appendChild(v);
  }

  // Whether a plate on a handheld holds anything: while it is within HANDHELD.plates of the screen. On an iPad laid
  // out narrow one that is put away only while it is within HANDHELD.put.
  private place(p: Plate): void {
    if (p.inFar && (p.shown || !this.close || p.inClose)) this.near(p); else this.away(p);
  }

  private away(p: Plate): void {
    if (p.away) return;
    this.lower(p, true);
    p.away = true;
    p.bakeGen++;
    const gl = this.gl;
    if (gl) for (const t of [p.b0, p.b1, p.photoTex, p.loopTex]) if (t) gl.deleteTexture(t);
    p.b0 = p.b1 = p.photoTex = p.loopTex = null;
    p.mask = null;
    p.sig = '';
    p.canvas.width = 0;
    p.canvas.height = 0;
  }

  private near(p: Plate): void {
    if (!p.away) return;
    p.away = false;
    // A video is sent again with each frame it shows, so only a picture has to be fetched again.
    if (p.photo && !p.photo.video && !p.videoEl) this.loadPhoto(p, p.photo);
    this.measure(p);
  }

  private measure(p: Plate): void {
    if (p.away) return;
    const r = p.host.getBoundingClientRect();
    // Plates keep crisp words: the device's own ratio up to 3x, and never under 2x, because at 1x the cut walls of
    // small letters swallow their strokes. On a 1x screen the browser scales the plate down, which smooths it.
    // The low tier caps at 2x. Plates redraw only on change.
    // The one exception: between 1x and 2x (Windows at a Scale of 125, 150 or 175 percent, or a page zoomed to there)
    // a plate is made on the screen's own pixels. Made at 2x there, the browser shrank it to fit and smoothed every
    // stroke. His pick from trial 133, Nov 29. At 1x, and at 2x and over, nothing is changed.
    const own = devicePixelRatio || 1;
    const dpr = own > 1 && own < 2 ? own : Math.min(Math.max(own, 2), tiers.get() === 'low' ? 2 : 3);
    // A button the page has grown or pressed for the moment is measured as it is at rest (REST): by its own size in
    // the layout, and by the very size it was last made at where that is the same, so it is made again as it was.
    let bw = r.width;
    let bh = r.height;
    if (p.spec.kind === 'control') {
      const cs = getComputedStyle(p.host);
      const lw = parseFloat(cs.width);
      const lh = parseFloat(cs.height);
      if (lw > 0 && lh > 0 && (Math.abs(bw - lw) > REST || Math.abs(bh - lh) > REST)) {
        const kept = Math.abs(p.cssW - lw) <= REST && Math.abs(p.cssH - lh) <= REST;
        bw = kept ? p.cssW : lw;
        bh = kept ? p.cssH : lh;
      }
    }
    const cssW = Math.round(bw * 100) / 100;
    const cssH = Math.round(bh * 100) / 100;
    if (cssW < 4 || cssH < 4) return;
    // A plate that is being made at this very size is not begun again. A new plate is measured as it is added, and
    // once more a frame later, when the browser first answers the watch on its size (init). It had no mask yet, so
    // it was begun a second time, and the first making was thrown away with its cost paid: every plate on the site
    // was made twice (found Dec 6). A making that ends with no mask, however it ends, may be begun again.
    if (cssW === p.cssW && cssH === p.cssH && dpr === p.dpr && (p.mask || (p.begun !== 0 && p.begun === p.bakeGen))) return;
    p.cssW = cssW;
    p.cssH = cssH;
    p.dpr = dpr;
    const gen = ++p.bakeGen;
    p.begun = gen;
    registry.track(this.rebake(p, gen).finally(() => { if (p.begun === gen) p.begun = 0; }));
  }

  // What is showing is made before what is put away. On a handheld the sixteen cards of Work come near together
  // after they were let go, twelve of them put away: made in the order they stand in the page, the four on the
  // screen waited for the others, and on a fast flick a card was on the screen with only its words for over half a
  // second (WebKit as an iPad, Nov 21). A put away plate waits until none that shows is being made, then they go one
  // at a time. One that is shown while it waits goes at once.
  // The same holds with a mouse, where all sixteen were made at once at the load for the four that show, their
  // pictures fetched with them. There the put away ones are made when the page is idle, one each time it is, and
  // each one's picture is fetched as its turn comes.
  private waited(p: Plate): Promise<void> {
    if (p.shown) return Promise.resolve();
    // A plate measured again while it waits is let go at its old size first, where it finds it is out of date and
    // stops: left waiting, it was never heard of again, and settle() waited for it for good.
    this.waits.get(p)?.();
    return new Promise((resolve) => {
      const go = () => { if (this.waits.delete(p)) resolve(); };
      this.waits.set(p, go);
      if (!this.making) this.soon();
    });
  }

  // The next put away plate's turn: at once on a handheld, as it was, and when the page is next idle elsewhere, or
  // after IDLE_MS if it never is. Safari has no word for idle and takes the next at once.
  private soon(): void {
    if (this.far || this.hurry || typeof requestIdleCallback !== 'function') setTimeout(() => this.next(), 0);
    else requestIdleCallback(() => this.next(), { timeout: IDLE_MS });
  }

  private next(): void {
    if (this.making || this.turn) return;
    const first = this.waits.entries().next();
    if (first.done) return;
    this.turn = first.value[0];
    first.value[1]();
  }

  private async rebake(p: Plate, gen: number): Promise<void> {
    await this.fontsReady;
    await this.waited(p);
    const done = () => { if (this.turn === p) this.turn = null; this.soon(); };
    if (gen !== p.bakeGen || !this.gl || this.broken || p.away) { done(); return; }
    if (!this.far && p.photo && !this.asked.has(p)) { this.asked.add(p); this.loadPhoto(p, p.photo); }
    const showing = p.shown;
    if (showing) this.making++;
    const mask = paintMask(p.spec, p.cssW, p.cssH, p.dpr, this.film(p));
    // A card that a press may take away (data-goes, on what the cards of the page of all his work stand in:
    // src/components/AllWork.tsx) has work that can be called off. It waits its turn for the worker, and is asked
    // about as that comes (./line.ts). It is not wanted when the plate was taken away or measured again by then, or
    // was put away again before its turn: the worker is never given it. It stands aside while its card is on its
    // way out, which that page says by leaving the card inert from the press on (pose, in
    // src/components/useSwitch.ts): the card is taken away a third of a second later, or is back where the press
    // was taken back. Every other plate's work is the worker's as it is made, as it was: no press on a
    // category takes those plates away, and a turn to wait for would only make them later (./line.ts).
    const rg = p.host.closest('[data-goes]')
      ? await distanceField(mask.glyphs, mask.panel, mask.w, mask.h, () => gen === p.bakeGen && (p.shown || !showing), () => !!p.host.closest('article[inert]'))
      : await distanceField(mask.glyphs, mask.panel, mask.w, mask.h);
    if (showing) this.making--;
    done();
    if (gen !== p.bakeGen || !this.gl || this.broken) return;
    // Put away again before its turn: it is made when the page is idle, as every put away plate is.
    if (!rg) return this.rebake(p, gen);
    const gl = this.gl;
    const made = this.relief(p, mask, rg);
    if (p.b0) gl.deleteTexture(p.b0);
    if (p.b1) gl.deleteTexture(p.b1);
    p.b0 = made.b0;
    p.b1 = made.b1;
    p.mask = mask;
    p.baked++;
    // A button that was grown when its size changed is looked at again at its new size.
    this.lower(p, true);
    if (p.shown || !this.far) {
      p.canvas.width = mask.w;
      p.canvas.height = mask.h;
    }
    p.sig = '';
    if (this.glCanvas!.width < mask.w || this.glCanvas!.height < mask.h) {
      this.glCanvas!.width = Math.max(this.glCanvas!.width, mask.w);
      this.glCanvas!.height = Math.max(this.glCanvas!.height, mask.h);
    }
    this.draw(p, true);
    // A plate whose own picture the browser has emptied stays plain until it has a canvas to be drawn in (add).
    if (!p.dark) p.onState?.('ready');
  }

  // A plate's relief, baked from its mask into two pictures.
  private relief(p: Plate, mask: Mask, rg: Float32Array): { b0: WebGLTexture; b1: WebGLTexture } {
    const gl = this.gl!;
    const sdf = texture(gl, mask.w, mask.h, gl.RG16F, gl.RG, gl.FLOAT, rg, gl.LINEAR);
    const b0 = texture(gl, mask.w, mask.h, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, null, gl.LINEAR);
    const b1 = texture(gl, mask.w, mask.h, gl.RGBA8, gl.RGBA, gl.UNSIGNED_BYTE, null, gl.LINEAR);
    const fbo = gl.createFramebuffer();
    gl.bindFramebuffer(gl.FRAMEBUFFER, fbo);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, b0, 0);
    gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT1, gl.TEXTURE_2D, b1, 0);
    gl.drawBuffers([gl.COLOR_ATTACHMENT0, gl.COLOR_ATTACHMENT1]);
    const b = this.bake!;
    gl.useProgram(b.p);
    gl.bindVertexArray(this.quad);
    gl.viewport(0, 0, mask.w, mask.h);
    gl.disable(gl.BLEND);
    gl.activeTexture(gl.TEXTURE0);
    gl.bindTexture(gl.TEXTURE_2D, sdf);
    gl.uniform1i(b.u('uSdf'), 0);
    this.common(b, p, mask);
    const F = FINISHES[p.spec.finish];
    const S = mask.S;
    gl.uniform1i(b.u('uFinish'), F.id);
    gl.uniform1f(b.u('uThick'), DESIGN_MM.thick * S);
    // A card's bead is rubbed bright along its crest, which is half way across it.
    gl.uniform1f(b.u('uBevel'), mask.bead ? mask.bead * (mask.deep ? 0.53 : 0.588) : DESIGN_MM.bevel * S);
    // Fine lettering at low pixel density gets a shallower cut, so its shading does not thicken or double the strokes.
    gl.uniform1f(b.u('uCutDepth'), DESIGN_MM.cutDepth * S * Math.min(1, Math.max(0.45, (S - 0.35) / 1.3)));
    gl.uniform1f(b.u('uCutWall'), Math.max(0.55, DESIGN_MM.cutWall * S));
    gl.uniform1f(b.u('uPanelDepth'), DESIGN_MM.panelDepth * S);
    gl.uniform1f(b.u('uRaise'), DESIGN_MM.raise * S);
    gl.uniform1f(b.u('uGrain'), p.spec.kind === 'control' && F.pillow === undefined ? Math.max(F.grain, 0.05) : F.grain);
    gl.uniform1f(b.u('uPatina'), F.patina);
    gl.uniform1f(b.u('uScratch'), F.scratch * (p.spec.kind === 'control' ? 0.25 : 1));
    gl.uniform1f(b.u('uPillow'), p.spec.kind === 'control' ? (F.pillow ?? 5) * S : 0);
    gl.uniform1f(b.u('uRimW'), p.spec.kind === 'control' ? F.rimW ?? 64 : p.spec.kind === 'card' ? 0.6 : 64);
    gl.uniform1f(b.u('uFaceClean'), p.spec.kind === 'control' ? F.faceClean ?? 0 : 0);
    gl.uniform1f(b.u('uSeed'), p.seed);
    gl.uniform1f(b.u('uRim'), mask.deep ? 1 : 0);
    const strip = mask.strip ?? [0, 0, 0, 0];
    gl.uniform4f(b.u('uStrip'), strip[0], strip[1], strip[2], strip[3]);
    const sc = new Float32Array(24);
    mask.screws.slice(0, 6).forEach((s, i) => sc.set(s, i * 4));
    gl.uniform4fv(b.u('uScrew'), sc);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.deleteFramebuffer(fbo);
    gl.deleteTexture(sdf);
    return { b0, b1 };
  }

  // A button that has stopped growing under the pointer (LIFT): its picture at that size is shown, or made first.
  private raise(p: Plate, r: DOMRect): void {
    const mask = p.mask;
    const d = devicePixelRatio || 1;
    // Only where a plate's pixels are the screen's: at 1x a plate is made at 2x and the browser brings it down, lit
    // or not, and a second picture would be no sharper there (measured at 1x, Nov 29). Between 1x and 2x a plate is
    // made on the screen's own pixels (measure), so there a button is made again as it is at 2x.
    if (!mask || !this.gl || p.raised || p.dpr !== d) return;
    const cs = getComputedStyle(p.host);
    const sx = r.width / parseFloat(cs.width), sy = r.height / parseFloat(cs.height);
    if (!(sx > LIFT.least && sy > LIFT.least)) return;
    // How far it has grown each way, to the nearest whole pixel of the screen.
    const w = mask.w + Math.round(((r.width - r.width / sx) * d) / 2) * 2;
    const h = mask.h + Math.round(((r.height - r.height / sy) * d) / 2) * 2;
    if (w === mask.w && h === mask.h) return;
    if (!p.lift || p.lift.mask.w !== w || p.lift.mask.h !== h) {
      if (p.lifting !== `${w}:${h}`) { p.lifting = `${w}:${h}`; registry.track(this.relift(p, w, h, p.bakeGen, p.held.at)); }
      return;
    }
    p.raised = true;
    p.canvas.width = w;
    p.canvas.height = h;
    // The canvas keeps its place in the page and holds more pixels, and the page's scale is trimmed so that each of
    // them lands on one of the screen's. Its box can be part of a pixel wider or narrower than its picture at rest,
    // and grown from its middle that part grows too: the canvas is moved back by as much as that comes to.
    const kx = w / mask.w, ky = h / mask.h;
    const bw = parseFloat(cs.width) * d, bh = parseFloat(cs.height) * d;
    const tx = ((kx - 1) * (bw - mask.w)) / 2 / (d * sx), ty = ((ky - 1) * (bh - mask.h)) / 2 / (d * sy);
    p.canvas.style.transform = `translate(${tx.toFixed(5)}px, ${ty.toFixed(5)}px) scale(${kx / sx}, ${ky / sy})`;
    if (this.glCanvas!.width < w || this.glCanvas!.height < h) {
      this.glCanvas!.width = Math.max(this.glCanvas!.width, w);
      this.glCanvas!.height = Math.max(this.glCanvas!.height, h);
    }
    p.sig = '';
    this.draw(p, true, r);
  }

  private async relift(p: Plate, w: number, h: number, gen: number, at: number): Promise<void> {
    await this.fontsReady;
    if (gen !== p.bakeGen || !this.gl) return;
    const mask = paintMask(p.spec, w / p.dpr, h / p.dpr, p.dpr);
    const rg = await distanceField(mask.glyphs, mask.panel, mask.w, mask.h);
    if (gen !== p.bakeGen || !this.gl || !this.plates.has(p) || p.away) return;
    p.lifting = '';
    if (mask.w !== w || mask.h !== h) return;
    const made = this.relief(p, mask, rg);
    if (p.lift) { this.gl.deleteTexture(p.lift.b0); this.gl.deleteTexture(p.lift.b1); }
    p.lift = { mask, ...made };
    // It is shown at once if the button has not moved since.
    if (p.held.at === at && p.visible && p.shown) this.raise(p, p.host.getBoundingClientRect());
  }

  // Back to the picture of its rest. With free, the larger one is let go as well.
  private lower(p: Plate, free = false, r?: DOMRect): void {
    if (p.raised) {
      p.raised = false;
      p.canvas.style.transform = '';
      if (p.mask && p.canvas.width) {
        p.canvas.width = p.mask.w;
        p.canvas.height = p.mask.h;
        p.sig = '';
        if (p.b0 && p.b1) this.draw(p, true, r);
      }
    }
    if (!free) return;
    if (p.lift && this.gl) { this.gl.deleteTexture(p.lift.b0); this.gl.deleteTexture(p.lift.b1); }
    p.lift = null;
    p.lifting = '';
    p.held.tried = false;
  }

  private common(prog: ReturnType<typeof program>, p: Plate, mask: Mask): void {
    const gl = this.gl!;
    gl.uniform2f(prog.u('uRes'), mask.w, mask.h);
    gl.uniform1f(prog.u('uS'), mask.S);
    gl.uniform1f(prog.u('uRad'), mask.radius);
    gl.uniform1f(prog.u('uInset'), PLATE_INSET * mask.S);
    const win = mask.win ?? [0, 0, 1, 1];
    gl.uniform4f(prog.u('uWin'), win[0], win[1], win[2], win[3]);
    gl.uniform1f(prog.u('uWinOn'), mask.win ? 1 : 0);
    gl.uniform1f(prog.u('uWinR'), mask.winR);
    gl.uniform1f(prog.u('uWinRb'), mask.winRb);
    gl.uniform1f(prog.u('uWinRs'), mask.winRs);
    gl.uniform1f(prog.u('uWinDepth'), (mask.winDepth || DESIGN_MM.windowDepth) * mask.S);
    gl.uniform1f(prog.u('uBead'), mask.bead);
    gl.uniform1f(prog.u('uBezel'), mask.bezel);
  }

  private frame(dt = 0): void {
    if (!this.gl || this.broken) return;
    const t0 = performance.now();
    const frozen = clock.isFrozen();
    // The share of what is left that the lean moves in this frame. A frozen clock shows the lean whole, and a frame
    // in which no time has passed moves nothing.
    const k = frozen ? 1 : 1 - Math.exp(-dt / LEAN.pace);
    // Every plate's place is read before anything is written, so the page lays out once a frame, not once a plate.
    const rects = this.rects;
    rects.clear();
    for (const p of this.plates) if (p.visible && p.mask && p.shown) rects.set(p, p.host.getBoundingClientRect());
    // A button the page has grown under the pointer shows its picture made at that size once it has stopped growing
    // (LIFT), and goes back to the picture of its rest the moment its size moves again.
    for (const p of this.plates) {
      if (p.spec.kind !== 'control') continue;
      const r = rects.get(p), held = p.held;
      if (!r) { if (p.raised && p.hover.goal === 0) this.lower(p); continue; }
      if (Math.abs(r.width - held.w) > 1e-3 || Math.abs(r.height - held.h) > 1e-3) {
        held.w = r.width; held.h = r.height; held.at = t0; held.tried = false;
        this.lower(p, false, r);
      } else if (!p.raised && !held.tried && p.hover.goal > 0 && t0 - held.at >= LIFT.wait) {
        held.tried = true;
        this.raise(p, r);
      }
    }
    for (const p of this.plates) {
      const dx = p.tilt.gx - p.tilt.x;
      const dy = p.tilt.gy - p.tilt.y;
      const left = Math.abs(dx) + Math.abs(dy);
      if (left > 0 && (k > 0 || left <= LEAN.rest)) {
        if (k < 1 && left > LEAN.rest) {
          p.tilt.x += dx * k;
          p.tilt.y += dy * k;
        } else {
          p.tilt.x = p.tilt.gx;
          p.tilt.y = p.tilt.gy;
        }
        // A button leans in its light only. Turning its canvas as well moved it under half a pixel and softened its words.
        if (p.area) {
          p.area.style.setProperty('--turn-x', `${(p.tilt.x * 57.2958).toFixed(3)}deg`);
          p.area.style.setProperty('--turn-y', `${(p.tilt.y * 57.2958).toFixed(3)}deg`);
        } else if (p.spec.kind !== 'control') p.canvas.style.transform = `rotateX(${(p.tilt.x * 57.2958).toFixed(3)}deg) rotateY(${(p.tilt.y * 57.2958).toFixed(3)}deg)`;
      }
    }
    // The light comes up as the pointer arrives and goes quickly when it leaves. A frozen clock shows it whole.
    for (const p of this.plates) {
      const h = p.hover;
      if (h.pinned || h.v === h.goal) continue;
      if (p.banded) { if (h.goal > 0) h.v = h.goal; continue; }
      if (frozen || this.still) h.v = h.goal;
      else {
        const T = p.spec.kind === 'card' ? WAKE : HOVER;
        h.v = h.goal > h.v ? Math.min(h.goal, h.v + dt / T.rise) : Math.max(h.goal, h.v - dt / T.fall);
      }
    }
    // A picture that came late comes in (loadPhoto). A frozen clock shows it whole, and so does a plate that has
    // let its picture go. The plate is drawn again on each step, whatever the tier.
    for (const p of this.plates) {
      if (p.photoIn >= 1) continue;
      p.photoIn = frozen || this.still || !p.photoTex ? 1 : Math.min(1, p.photoIn + dt / PHOTO_IN);
      p.sig = '';
    }
    // A card's loop plays once the card's own colors are whole, and goes back to its first frame once the card is at
    // rest again. A frozen clock seeks it instead (seekVideos).
    if (!frozen) for (const p of this.plates) {
      // A card that was put away when it was made has no loop until it is shown.
      if (!p.loopEl) this.loadLoop(p);
      const v = p.loopEl;
      if (!v) continue;
      // The loop is asked for when its card wakes, and not before: until then the film holds an address and nothing
      // else. A card that is put away asks for none of it and does not play.
      const want = p.hover.goal > 0 && p.visible && p.shown && !this.still;
      if (want && v.preload !== 'auto') v.preload = 'auto';
      const k = p.lap;
      if (k.el !== v) { k.el = v; k.t = -1; k.due = false; k.n = 0; k.parked = false; k.sought = -1; k.home = false; }
      // A seek of the page's own is in hand from the frame that asks for it until a frame reads it done.
      if (k.sought >= 0 && !v.seeking) k.sought = -1;
      // A film the mend has paused plays again when the mend's seek is done and not before (mendLoop). If its card
      // has gone back to rest meanwhile, it stays as a card at rest has it.
      if (k.parked) { k.parked = want && v.seeking; if (k.parked) continue; }
      // While the colors come up, the bronze of the still picture is in the window as well, and a loop that moved
      // under it showed as two pictures at once. So the loop waits on its first frame until the colors are whole,
      // then runs until the card is at rest again: through the fall, and on if the pointer comes back during it. A
      // loop that has nothing yet is told to play at once, as it was, so that every browser fetches it; one whose
      // first frame is in before the colors are whole is put back to wait.
      if (p.hover.v >= 1) p.loopRuns = true;
      else if (p.hover.v === 0) p.loopRuns = p.loopShows = false;
      const run = want && (p.loopRuns || (v.readyState < 2 && !v.seeking));
      // A wanted film is put back to its start once, by the first frame that finds it with a frame in it and its
      // clock over 0, whichever came first, its frame or the colors, and is played from there when a frame has read
      // that seek done, as a film the mend has paused is (parked), or once SEEK_WAIT has passed since the seek was
      // asked. It is let run until its clock is over 0 since a clock put to 0 while it stands at 0 is no seek to the
      // engine. Safari's engine for Linux, told to play a film with no seek before it, or before it had begun a seek
      // asked of it just before, turned that film most of a second before its end; told to play once the seek was
      // done, it turned it at its end (EARLY).
      if (want && !k.home && v.readyState >= 2 && v.currentTime > 0) { v.pause(); v.currentTime = 0; k.sought = t0; k.home = true; }
      else if (run && v.paused && (k.sought < 0 || t0 - k.sought > SEEK_WAIT)) v.play().catch(() => undefined);
      else if (want && !run && !v.paused) { v.pause(); if (v.currentTime > 0) { v.currentTime = 0; k.sought = t0; } }
      else if (!want && !v.paused && p.hover.v === 0) { v.pause(); v.currentTime = 0; k.sought = t0; }
      if (p.loopRuns && !v.paused && v.currentTime > 0) p.loopShows = true;
      // The watch for an early turn (EARLY), on a film that is wanted and playing and has tries left.
      if (!want || v.paused || k.n >= EARLY.tries) { k.t = -1; k.due = false; continue; }
      const t = v.currentTime, d = v.duration, at = performance.now() / 1000, from = at - t;
      if (!k.due) {
        if (k.t < 0) k.from = from;
        else if (t < k.t - EARLY.fall) {
          // The clock fell back: a turn. By the page's count the turn that ended had played `from - k.from` seconds.
          k.due = d < Infinity && t <= at - k.at + EARLY.margin && d - (from - k.from) > EARLY.margin;
          k.from = from;
        } else if (from < k.from) k.from = from;
        k.t = t;
        k.at = at;
      }
      if (k.due && !v.seeking && t > 0.01) this.mendLoop(p, v);
    }
    this.frameMs = performance.now() - t0;
  }

  // Every plate that is to be drawn, each where it was at the start of the frame.
  private drawAll(dt = 0): void {
    if (!this.gl || this.broken) return;
    const t0 = performance.now();
    // On a screen that draws more than about ninety frames a second, a card that is at rest is lit again on every
    // other frame, half the cards on each: the lamp's light on it is still followed sixty times a second, and the
    // cost of lighting four cards a frame is halved. A card that is awake or turning is lit every frame.
    const quick = dt > 0 && dt < 0.011;
    // Where frames stay long the same sharing holds (SLOW). A frame in which no time has passed by the clock, as
    // every frame of a frozen clock is, counts for nothing and is not shared: a still shows every card lit.
    const s = this.slow, real = (t0 - s.at) / 1000;
    s.at = t0;
    if (dt > 0) {
      s.run = (s.on ? real < SLOW.frame / 2 : real >= SLOW.frame) ? s.run + 1 : 0;
      if (s.run >= (s.on ? SLOW.free : SLOW.hold)) { s.on = !s.on; s.run = 0; }
    }
    const share = quick || (dt > 0 && s.on);
    this.odd = !this.odd;
    let nth = 0;
    for (const [p, r] of this.rects) {
      if (!p.shown || !this.plates.has(p)) continue;
      // A plate that keeps its light (setKept) stands as it was last lit, and takes no turn in the sharing.
      if (p.kept && p.sig) continue;
      if (share && p.area && p.sig && p.hover.v === 0 && p.hover.goal === 0 && !p.wiping && Math.abs(p.tilt.x) + Math.abs(p.tilt.y) < 1e-4 && (nth++ % 2 === 0) === this.odd) continue;
      this.draw(p, false, r);
    }
    this.frameMs += performance.now() - t0;
    stats.metalMs = this.frameMs;
    stats.plates = this.plates.size;
  }

  private draw(p: Plate, force: boolean, rect?: DOMRect): void {
    const gl = this.gl!;
    // A raised button is lit just as at rest, on more pixels: up is how many more, across and down.
    const lift = p.raised ? p.lift : null;
    const mask = lift ? lift.mask : p.mask!;
    const up = lift ? [mask.w / p.mask!.w, mask.h / p.mask!.h, mask.S / p.mask!.S] : [1, 1, 1];
    const b0 = lift ? lift.b0 : p.b0, b1 = lift ? lift.b1 : p.b1;
    const r = rect ?? p.host.getBoundingClientRect();
    // On the steady wall the rim passes through the same light as its shadow. Elsewhere a Work
    // card takes the light that rests and every other plate takes the lamp itself.
    const L = p.steady ?? (p.spec.kind === 'card' && p.spec.window ? lamp.plates() : lamp.get());
    const video = p.videoEl && p.videoEl.readyState >= 2;
    // The loop is in the window once it runs and has moved on from its start (frame). Until then the card's own
    // picture is there, which is the loop's first frame: no browser is asked for a frame of a film that waits. A
    // frozen clock shows the frame the loop was sought to, as before (seekVideos).
    const loop = !!p.loopEl && p.loopEl.readyState >= 2 && p.hover.v > 0 && !this.still && (p.loopShows || clock.isFrozen());
    const film = video ? filmMark(p.videoEl!) : '', reel = loop ? filmMark(p.loopEl!) : '';
    const sig = [Math.round(L.px), Math.round(L.py), Math.round(r.left), Math.round(r.top), clock.view.w, clock.view.h,
      p.tilt.x.toFixed(3), p.tilt.y.toFixed(3), p.stream.k.toFixed(3), Math.round(p.stream.x), Math.round(p.stream.y), p.hover.v.toFixed(3), p.blank ? `${Array.from(p.wipe, (v) => v.toFixed(1)).join(':')}:${p.burn.toFixed(3)}:${Math.round(p.end.x)}:${Math.round(p.end.y)}:${p.end.k.toFixed(2)}` : '', !!p.photoTex,
      p.hover.v > 0 ? `${Math.round(p.pointer.x)}:${Math.round(p.pointer.y)}` : '',
      film, reel].join();
    if (!force && sig === p.sig) return;
    // The static tier does not follow the lamp, but a plate still answers the pointer or focus on it.
    const hovered = `${p.hover.v.toFixed(3)}:${Math.round(p.pointer.x)}:${Math.round(p.pointer.y)}`;
    if (tiers.get() === 'static' && p.sig && !force && hovered === p.hovered) return;
    p.hovered = hovered;
    p.sig = sig;
    p.wiping = false;
    if (video) this.uploadVideo(p, film);
    if (loop) p.loopTex = this.uploadFrame(p.loopEl!, p.loopTex, reel);
    const card = p.spec.kind === 'card';
    const l = card ? this.lightCard! : this.light!;
    gl.bindFramebuffer(gl.FRAMEBUFFER, null);
    gl.useProgram(l.p);
    gl.bindVertexArray(this.quad);
    gl.viewport(0, 0, mask.w, mask.h);
    gl.disable(gl.BLEND);
    gl.clearColor(0, 0, 0, 0);
    gl.clear(gl.COLOR_BUFFER_BIT);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, b0); gl.uniform1i(l.u('uB0'), 0);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, b1); gl.uniform1i(l.u('uB1'), 1);
    gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, p.photoTex ?? b0); gl.uniform1i(l.u('uPhoto'), 2);
    gl.activeTexture(gl.TEXTURE3); gl.bindTexture(gl.TEXTURE_2D, loop && p.loopTex ? p.loopTex : b0); gl.uniform1i(l.u('uLoop'), 3);
    // Use the movie's own time, not a second clock. A pause, seek or restart carries the crop with it.
    let pan = 0;
    if (loop && p.photo?.panRight) {
      const [from, to] = p.photo.panRight, v = p.loopEl!, at = v.currentTime;
      const t = Math.max(0, Math.min(1, (Math.min(at, v.duration - at) - from) / (to - from)));
      pan = t * t * (3 - 2 * t);
    }
    gl.uniform2f(l.u('uLoopView'), loop && p.loopTex ? 1 : 0, pan);
    this.common(l, p, mask);
    gl.uniform1f(l.u('uDpr'), p.dpr * up[2]);
    gl.uniform2f(l.u('uOrigin'), r.left, r.top);
    gl.uniform2f(l.u('uView'), clock.view.w, clock.view.h);
    gl.uniform3f(l.u('uLamp'), L.px, L.py, LAMP.depth * Math.max(clock.view.w, clock.view.h * 0.8));
    gl.uniform1f(l.u('uLampI'), 1.15 + 0.3 * L.led);
    // A portrait's glass glares softly: the lamp's spot should not sit on a face.
    // A card's glass throws no glare back: a spot or a streak of light crossing the picture read as decoration.
    gl.uniform1f(l.u('uGlare'), p.spec.kind === 'frame' ? 0.06 : card ? 0 : 1);
    gl.uniform1f(l.u('uCard'), card ? 1 : 0);
    gl.uniform1f(l.u('uNear'), card && p.spec.card?.near ? 1 : 0);
    gl.uniform1i(l.u('uReveal'), card ? REVEALS[p.look?.reveal ?? 'fade'] : 0);
    gl.uniform1f(l.u('uPush'), card ? p.look?.push ?? 0 : 0);
    if (card) {
      gl.uniform1f(l.u('uAsleep'), p.blank ? 1 : 0);
      gl.uniform3fv(l.u('uWipe'), p.wipe);
      gl.uniform1f(l.u('uBurn'), p.burn);
      gl.uniform3f(l.u('uEnd'), p.end.x, p.end.y, p.blank ? p.end.k : 0);
      gl.uniform3fv(l.u('uCross[0]'), BAND);
      // How much of its picture is in: none until it has come, then eased at both ends as it comes in.
      const pin = p.photoTex ? p.photoIn : 0;
      gl.uniform1f(l.u('uPhotoIn'), pin * pin * (3 - 2 * pin));
    }
    gl.uniform1f(l.u('uRimH'), mask.bead * (mask.deep ? 0.42 : 0.5));
    if (card) {
      gl.uniform3fv(l.u('uFace'), FACE);
      gl.uniform3fv(l.u('uFaceLit'), FACE_LIT);
      gl.uniform3fv(l.u('uRamp'), RAMP);
    }
    gl.uniform3f(l.u('uStream'), p.stream.x, p.stream.y, p.stream.z);
    gl.uniform1f(l.u('uStreamI'), p.stream.k * 8.0);
    // A card is turned on the page as well as in its light, and the page's y runs down where the light's runs up:
    // the turn about x has to change sign for the two to agree.
    gl.uniform2f(l.u('uTilt'), p.area ? -p.tilt.x : p.tilt.x, p.tilt.y);
    // Arriving, it eases at both ends. Leaving, most of the light is gone at once and the last of it tails off.
    const hv = p.hover.v;
    gl.uniform1f(l.u('uHover'), p.hover.goal >= hv ? hv * hv * (3 - 2 * hv) : hv * hv * hv);
    gl.uniform3fv(l.u('uGlow'), GLOW);
    gl.uniform1f(l.u('uRing'), p.spec.kind === 'control' ? CONTROL_RING : 0);
    gl.uniform1f(l.u('uSoft'), p.spec.kind === 'control' ? FINISHES[p.spec.finish].soft ?? 0 : 0);
    gl.uniform1f(l.u('uInlay'), p.spec.kind === 'control' ? FINISHES[p.spec.finish].inlay ?? 0 : 0);
    gl.uniform2f(l.u('uPointer'), p.pointer.x * p.dpr * up[0], p.pointer.y * p.dpr * up[1]);
    gl.uniform1f(l.u('uBand'), p.spec.kind === 'control' ? FINISHES[p.spec.finish].band ?? 1 : 1);
    gl.uniform1f(l.u('uCoat'), p.spec.kind === 'control' ? FINISHES[p.spec.finish].coat ?? 0 : 0);
    const F = FINISHES[p.spec.finish];
    gl.uniform3fv(l.u('uF0a'), F.a);
    gl.uniform3fv(l.u('uF0b'), F.b);
    gl.uniform3fv(l.u('uInk'), INK);
    gl.uniform1f(l.u('uRa'), F.ra);
    gl.uniform1f(l.u('uRb'), F.rb);
    gl.uniform1f(l.u('uAniso'), F.aniso);
    gl.uniform1f(l.u('uPhotoAspect'), p.photoAspect);
    gl.uniform1f(l.u('uPhotoOn'), p.photoTex ? 1 : 0);
    const focus = p.photo?.focus ?? [0.5, 0.3];
    gl.uniform2f(l.u('uPhotoFocus'), focus[0], focus[1]);
    gl.uniform1f(l.u('uPhotoZoom'), p.photo?.zoom ?? 1);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    p.ctx.clearRect(0, 0, mask.w, mask.h);
    p.ctx.drawImage(this.glCanvas!, 0, this.glCanvas!.height - mask.h, mask.w, mask.h, 0, 0, mask.w, mask.h);
    p.host.style.setProperty('--lamp-dx', ((r.left + r.width / 2 - L.px) / clock.view.w).toFixed(3));
    p.host.style.setProperty('--lamp-dy', ((r.top + r.height / 2 - L.py) / clock.view.h).toFixed(3));
  }

  private uploadVideo(p: Plate, mark: string): void {
    p.photoTex = this.uploadFrame(p.videoEl!, p.photoTex, mark);
  }

  // The frame the film shows now, unless it is known by its frame and the texture already holds that one.
  private uploadFrame(v: HTMLVideoElement, tex: WebGLTexture | null, mark: string): WebGLTexture | null {
    const gl = this.gl!;
    // A film can say it has a frame before it has a size. Handed over then, Safari's engine refuses it and writes
    // "no video" in the console. Nothing is sent until it has both: the texture keeps what it holds.
    if (!v.videoWidth || !v.videoHeight) return tex;
    if (tex && mark.startsWith('f') && held.get(tex) === mark) return tex;
    let t = tex;
    if (!t) {
      t = gl.createTexture()!;
      gl.bindTexture(gl.TEXTURE_2D, t);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
      gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
    }
    gl.bindTexture(gl.TEXTURE_2D, t);
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, v);
    held.set(t, mark);
    return t;
  }

  // Frozen clock: the video shows the frame at t, so a shot of it is repeatable.
  async seekVideos(t: number): Promise<void> {
    const waits: Promise<void>[] = [];
    for (const p of this.plates) {
      if (p.hover.goal > 0 && !p.loopEl) this.loadLoop(p);
      for (const v of [p.videoEl, p.hover.goal > 0 ? p.loopEl : null]) {
        if (!v) continue;
        if (!v.duration) {
          // A loop that has not been asked for yet has nothing: fetch it, then show the frame at t. A film that
          // fails, or is let go of meanwhile (remove), must not hold the clock.
          if (v !== p.loopEl) continue;
          v.preload = 'auto';
          waits.push(new Promise((res) => {
            const done = (): void => res();
            v.addEventListener('error', done, { once: true });
            v.addEventListener('emptied', () => { if (!v.hasAttribute('src')) done(); });
            v.addEventListener('loadeddata', () => {
              const target = v.duration ? t % v.duration : 0;
              if (!v.duration || Math.abs(v.currentTime - target) < 1e-3) { done(); return; }
              v.addEventListener('seeked', done, { once: true });
              v.currentTime = target;
            }, { once: true });
            v.load();
          }));
          continue;
        }
        v.pause();
        p.lap.t = -1;
        p.lap.due = false;
        const target = t % v.duration;
        if (Math.abs(v.currentTime - target) < 1e-3) continue;
        waits.push(new Promise((res) => { v.addEventListener('seeked', () => res(), { once: true }); v.currentTime = target; }));
      }
    }
    await Promise.all(waits);
    for (const p of this.plates) p.sig = '';
  }

  resumeVideos(): void {
    for (const p of this.plates) p.videoEl?.play().catch(() => undefined);
  }

  count(): number {
    return this.plates.size;
  }
}

export const plates = new PlateRenderer();
