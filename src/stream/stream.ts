import { registry, stats } from '../hooks/registry';
import { lamp } from '../lamp/lamp';
import { signedDistance } from '../metal/edt';
import { CARD } from '../metal/mask';
import { plates } from '../metal/renderer';
import { advance, asleep, band, blanksOn, edge, veil, VEILED, type Band, type Start } from '../metal/wake';
import { clock } from '../world/clock';
import { handheld, webgl } from '../world/device';
import { tiers } from '../world/tier';
import { STREAM, STREAM_BUDGET, STREAM_BUDGET_HELD, STREAM_STEP, unitFor, type StreamBudget } from './config';
import { hash, seeded } from './rand';
import { CORE_FLOATS, INSTANCE_FLOATS, KINDS, LAYERS, STREAK_FLOATS, StreamRenderer, type Bar, type CardShape, type Frame, type PlateCard, type PostShape, type RailShape, type TitleField } from './renderer';
import { along, at, bladeFor, buildRoute, railFrame, riddenAt, routeThroughWork, UP, type Box, type Dark, type Route } from './route';
import { join } from './join';
import { CORE_HALF, NECK, SWELLS } from './shaders';
import { buildShards, facetKind, FIRST_KINDS, type Look } from './shards';
import { FORK_FLOATS, LOOSE_FLOATS, SPARK_FLOATS, StreamSim, type Gate } from './sim';
import type { State, Swap } from './surge';

// Puts the stream on a page. It reads where things are on the page, plans the route round them, and each frame
// places every shard, steps what flies, and draws. The canvas rides with the page, a little taller than the screen,
// so what it draws stays locked to the page however fast the page is scrolled.
// Given a title and a card it runs the test shot's route. Given the Work section it runs the route through Work.

export interface StreamHandle {
  // Swap between the facets and the first round's shards, where it stands.
  setLook(look: Look): void;
  // On a page that plans its own route. since: how long the leading end has been past a cue, in seconds, up to as
  // long as the cue is followed for. follow: sets how long that is. struck: how much the stream is on a landing, 0
  // to 1, when its leading end last struck it, on the clock, and how hard. reached: how far along the route a cue
  // or a place on the page is. pulse: sends a second leading end along the stream that is already there, from one
  // distance to another, in so many seconds.
  since(cue: string): number;
  follow(cue: string, seconds: number): void;
  struck(landing: string): { on: number; at: number; hard: number };
  reached(cue: string): number;
  // How far along the route the leading end is now, in pixels of the page.
  head(): number;
  // How full the bowl hung on the stream's way is, 0 to 1. Nothing where none hangs.
  level(): number;
  nearest(x: number, y: number, from?: number): number;
  pulse(from: number, to: number, seconds: number): void;
  // Strikes a landing the stream is already on again, as hard as a share of a leading end at full pace.
  strike(landing: string, hard: number): void;
  // Plans the route again from where things are on the page now.
  replan(): void;
  // Whether the stream is running its route, and not held still for reduced motion.
  runs(): boolean;
  dispose(): void;
}

// What a page that plans its own route hands the stream: where the page is, to plan from.
// from is where the stream comes in, on a page where a section above this one has already carried it: the planner
// starts its route there.
export interface PlanContext { box(el: Element): Box; width: number; bottom: number; unit: number; view: number; from?: { x: number; y: number } }
// And what it gets back: the route, and the rails the stream draws as they stand in a frame, given how long the
// leading end has been past each cue.
// after is called in each frame the stream draws, once its leading end has moved and before it is drawn, so the
// page can bring things on in the frame the stream reaches them.
// off says whether a place on the page is one the stream is never drawn over: no shard is drawn there.
// quiet says how much of its size the stream keeps this far along its route, 1 being all of it: a page turns the
// stream down along a stretch where something else should hold the eye.
// falls are places the stream's own light stands as a fall, apart from its route: across the page, from how far down
// it to how far, and the share of the stream's width each has. They are drawn as the core is, with nothing riding.
// neck says whether what the stream leaves is there and drawn, with the neck of light the stream begins under: the
// stream's own light is lifted off that neck only while it is (see NECK).
export interface Fall { x: number; from: number; to: number; wide: number }
export interface Planned { route: Route; rails?: (since: (cue: string) => number) => RailShape[]; after?: (t: number) => void; off?: (x: number, y: number) => boolean; quiet?: (s: number) => number; falls?: Fall[]; neck?: () => boolean }

// The Work section's parts, as they are on the page. A post or the rail that is not shown is left out of the route.
// rows are the rows of cards, top to bottom. sets holds the cards by category, sets[category][place], the places
// going by rows with the left one first. Only one category's cards show at a time, and swap says which, and what is
// happening while they change (surge.ts). A card is a lit plate of its own (src/components/WorkCard.tsx): the stream
// meets it and lights it, and does not draw it.
export interface WorkParts {
  bar: HTMLElement;
  rows: HTMLElement[];
  sets: HTMLElement[][];
  swap: Swap;
  posts: HTMLElement[];
  rail: HTMLElement;
  button: HTMLElement;
}

interface Options {
  // The test shot and Work have a title the stream parts on. A page that plans its own route need not.
  title?: HTMLElement;
  card?: HTMLElement;
  work?: WorkParts;
  // A page that plans its own route, as Skills and About do (route-skills.ts).
  // With work as well, the page is Work and then more: the stream runs Work's route as far down the page as until
  // says, and the plan's route is put on the end of it (join.ts), so one stream runs through both.
  // before is a plan for what stands above Work, as the hero does: Work's route begins where that one ends.
  plan?: (c: PlanContext) => Planned;
  until?: (box: (el: Element) => Box) => number;
  before?: (c: PlanContext) => Planned;
  // How far down the page the stream begins, on a page where something stands above Work and no plan carries the
  // stream down to it, as the hero's plain stand in does on a narrow screen. Without it the stream comes in from
  // above the top of the page, which there took it straight through his name. It comes on there by light.
  begins?: (box: (el: Element) => Box) => number | { x: number; y: number };
  // A bowl the page hangs on the stream's way under Work, for it to pour into. Asked each frame: the page may hang
  // it, move it or take it away while the stream runs, and the route is not planned again for it.
  bowl?: () => Bowl | null;
  // Open with the frame held: nothing moves but the cursor's light. The test shot only.
  hold?: boolean;
  look?: Look;
}

// A bowl on the stream's way, in pixels of the page as the stream's host has them. x: the column the stream falls
// down. open: the bowl's opening as it is seen, its middle, half its width and half its height. top, deep: how far
// under the opening's middle what stands in the bowl is when the bowl is full, and when it is empty. shrink: how
// much narrower it is when empty. hide: the row behind the bowl's wall the leading end waits at while the bowl
// fills. foot: the row the stream leaves the bowl's foot at.
export interface Bowl { x: number; open: [number, number, number, number]; top: number; deep: number; shrink: number; hide: number; foot: number }

const S = STREAM;
// A fall of the stream's light that stands apart from its route: how many steps its ribbon is laid in, how far it
// sways to each side by its foot and over what length, in the stream's units, and how much of its width it has lost
// by its foot.
const FALL = { steps: 28, sway: 5, long: 46, thin: 0.55 };
const HOLD_TIME = 20;
const STILL_TIME = 20;
const TAU = Math.PI * 2;
const tmp = new Float32Array(4);
const smooth = (k: number): number => { const q = Math.max(0, Math.min(1, k)); return q * q * (3 - 2 * q); };
// How much of its full size a thrown shard has: it grows as it is thrown and shrinks away over the end of its life.
const thrownShare = (age: number, life: number) => Math.min(1, age / 0.07) * Math.min(1, (life - age) / (life * S.loose.fade));

interface Riders {
  n: number;
  branch: Uint8Array;
  clear: Uint8Array;
  kind: Uint8Array;
  // at, pace, orbit radius, phase, sway rate, sway phase, size, spin rate, spin phase, then its spin axis, its starting turn and its own number
  f: Float32Array;
}
const RIDER = 17;

// A project card on the page: its plate, the element the pointer turns, where it stands when it is seated, and
// what the plate renderer has said of it so far.
interface Card {
  host: Element;
  turned: HTMLElement;
  // Its band as its plate takes it (src/metal/renderer.ts, Plate.wipe), the mask its words wear to be uncovered
  // behind the band, and whether it is wholly asleep.
  wipe: Float32Array;
  veil: string;
  sound: boolean;
  // Which category's it is, which of the four places it stands in, and that place's row.
  cat: number;
  slot: number;
  row: number;
  // Seated: its left edge, how far below its row's top it starts, its width and its own height, and its corners.
  l: number;
  off: number;
  w: number;
  h: number;
  r: number;
  // Where it is this frame.
  shape: CardShape;
  inset: number;
  deep: number;         // how far off the eye is taken to be, for the turn
  baked: number;
  bake: string;
  win: [number, number, number, number];
  frame: number;
  rim: number;
  scale: number;
  // Frames left in which its size on the page is still read: it goes on growing or shrinking a moment after the
  // pointer has come or gone.
  watch: number;
  // The landings that are on its place.
  landings: number[];
  // How the surge's knock stands written on it.
  knock: string;
}
// One side's stops, as distances along it: where it rests on the bar, where it lands on the first row's card and
// where it leaves that card's top, the stone, the point on the second row's card, the rail, and where the two sides
// meet. die is how far up from the bar a surge running up toward the title gets. Each stop that is a landing has
// its number.
interface Side { bar: number; top: number; lip: number; stone: number; side: number; rail: number; meet: number; die: number; hit: Record<string, number> }
const FLAT: Float32Array = new Float32Array([1, 0, 0, 0, 1, 0, 0, 0, 1]);
// A card turned by its page: about x, then about y, grown, and seen from deep off. By columns.
function turnOf(ax: number, ay: number, grown: number, deep: number): Float32Array {
  const ca = Math.cos(ax), sa = Math.sin(ax), cb = Math.cos(ay), sb = Math.sin(ay);
  return new Float32Array([grown * cb, grown * sa * sb, (grown * sb * ca) / deep, 0, grown * ca, (-grown * sa) / deep, 0, 0, 1]);
}

function makeRiders(route: Route, budget: StreamBudget, look: Look): Riders {
  const r = seeded(S.seed * 131 + 5), u = route.unit, K = S.shards, sizes = S.sizes[look];
  const counts = route.branches.map((b) => Math.round((budget.per100 * b.rideLen) / (100 * u)));
  const n = counts[0] + counts[1];
  const out: Riders = { n, branch: new Uint8Array(n), clear: new Uint8Array(n), kind: new Uint8Array(n), f: new Float32Array(n * RIDER) };
  for (let i = 0; i < n; i++) {
    const o = i * RIDER, clear = r() < K.clear;
    out.branch[i] = i < counts[0] ? 0 : 1;
    out.clear[i] = clear ? 1 : 0;
    const pick = r();
    // Many small, a few large enough to show every face.
    const big = r() ** 3.4;
    out.kind[i] = look === 'first' ? Math.floor(pick * FIRST_KINDS) : facetKind(big, pick);
    const q = [r() - 0.5, r() - 0.5, r() - 0.5, r() - 0.5], ql = Math.hypot(q[0], q[1], q[2], q[3]) || 1;
    const a = [r() - 0.5, r() - 0.5, r() - 0.5], al = Math.hypot(a[0], a[1], a[2]) || 1;
    out.f.set([
      // Each belongs to one of three bands that wind round the core like the strands of a rope, so the sheath has
      // an order to it and never reads as a cloud of loose parts.
      r(), 0.7 + 0.65 * r(), (K.near + (K.far - K.near) * r() ** 2.1) * u, (Math.floor(r() * 3) * TAU) / 3 + (r() + r() - 1) * 0.55, 0.3 + 0.7 * r(), r() * TAU,
      (sizes[0] + (sizes[1] - sizes[0]) * big) * u * (clear && look === 'first' ? 1.12 : 1), (0.25 + 0.95 * r()) * (r() < 0.5 ? -1 : 1), r() * TAU,
      a[0] / al, a[1] / al, a[2] / al, q[0] / ql, q[1] / ql, q[2] / ql, q[3] / ql, r(),
    ], o);
  }
  return out;
}

// The title's letters as a field of distances, drawn the way the page draws them, so the stream can light any heading.
// The field is worked TITLE_OVER times finer than it is kept, and averaged down. Worked at the size it is kept at,
// the distances along a slanted stroke ripple with the stroke's own stair of pixels, and the letters' bevel, which is
// lit by the field's slope, showed the ripple as a row of small teeth down the slanted edges of W and K.
const TITLE_OVER = 2;
// The map of a title as it was last made, with everything it was made from. A page that grows taller, or a list of
// work that changes its height, plans the stream again, and the title in it is the same title: its map was made
// again each time, the same bytes, and the page stood still for as long as that took. Now it is made once, and
// again only when something it is made from has changed. Where it lies on the page is worked afresh every time.
interface TitleKept { key: string; data: Uint8Array; w: number; h: number; l: number; t: number; r: number; b: number }
function titleField(el: HTMLElement, host: DOMRect, dpr: number, kept: { map: TitleKept | null }): { field: TitleField; ink: Box } | null {
  const cs = getComputedStyle(el), box = el.getBoundingClientRect();
  const pad = 30;
  const w = Math.ceil((box.width + pad * 2) * dpr), h = Math.ceil((box.height + pad * 2) * dpr);
  if (w < 4 || h < 4 || w * h > 6e6) { kept.map = null; return null; }
  const size = parseFloat(cs.fontSize);
  let text = el.textContent ?? '';
  if (cs.textTransform === 'uppercase') text = text.toUpperCase();
  const fine = 6, out = 150, inn = 10;
  const placed = (m: TitleKept): { field: TitleField; ink: Box } => {
    const ox = box.left - host.left - pad, oy = box.top - host.top - pad;
    return {
      field: { data: m.data, w: m.w, h: m.h, rect: [ox, oy, m.w / dpr, m.h / dpr], range: [fine, out, inn] },
      ink: { l: ox + m.l / dpr, t: oy + m.t / dpr, r: ox + (m.r + 1) / dpr, b: oy + (m.b + 1) / dpr },
    };
  };
  // Every input of the map: the letters, the face and whether the browser has it, the sizes and spaces the letters
  // are set with, the title's own size, and how many pixels the map has to a CSS pixel.
  const face = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  // A face the browser will not read is asked for nowhere: the canvas falls back the same way every time.
  let loaded = true;
  try { loaded = document.fonts.check(face, text); } catch { /* as the line above says */ }
  const key = [text, face, loaded, cs.lineHeight, cs.letterSpacing, cs.paddingTop, cs.paddingLeft, cs.textTransform, box.width, box.height, dpr].join('\n');
  if (kept.map?.key === key) return placed(kept.map);
  kept.map = null;
  // The letters drawn k pixels to a CSS pixel: how much of each pixel they cover.
  const drawn = (k: number, W: number, H: number): Uint8Array | null => {
    const c = document.createElement('canvas');
    c.width = W;
    c.height = H;
    const g = c.getContext('2d', { willReadFrequently: true });
    if (!g) return null;
    g.font = `${cs.fontStyle} ${cs.fontWeight} ${size * k}px ${cs.fontFamily}`;
    g.fillStyle = '#fff';
    g.textBaseline = 'alphabetic';
    const m = g.measureText(text);
    const line = (cs.lineHeight === 'normal' ? size * 1.2 : parseFloat(cs.lineHeight)) * k;
    const rise = m.fontBoundingBoxAscent, drop = m.fontBoundingBoxDescent;
    const base = (pad + parseFloat(cs.paddingTop)) * k + (line - (rise + drop)) / 2 + rise;
    const gap = (parseFloat(cs.letterSpacing) || 0) * k;
    let x = (pad + parseFloat(cs.paddingLeft)) * k;
    for (const ch of text) { g.fillText(ch, x, base); x += g.measureText(ch).width + gap; }
    const px = g.getImageData(0, 0, W, H).data, cover = new Uint8Array(W * H);
    for (let i = 0; i < W * H; i++) cover[i] = px[i * 4 + 3];
    return cover;
  };
  // Where the ink is, is read at the size the field is kept at, as it always was: the route is planned round it.
  const cover = drawn(dpr, w, h);
  if (!cover) return null;
  let l = w, t = h, r = 0, b = 0;
  for (let i = 0; i < w * h; i++) {
    if (cover[i] > 24) { const cx = i % w, cy = (i / w) | 0; if (cx < l) l = cx; if (cx > r) r = cx; if (cy < t) t = cy; if (cy > b) b = cy; }
  }
  if (r <= l) return null;
  // Finer only where there is room for it: a heading too large for that is worked as it was.
  const over = w * h * TITLE_OVER * TITLE_OVER <= 6e6 ? TITLE_OVER : 1;
  const finer = over > 1 ? drawn(dpr * over, w * over, h * over) : null;
  let dist: Float32Array;
  if (finer) {
    const far = signedDistance(finer, w * over, h * over, 255), share = 1 / (over * over * over);
    dist = new Float32Array(w * h);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let sum = 0;
      for (let j = 0; j < over; j++) for (let i = 0, at = (y * over + j) * w * over + x * over; i < over; i++) sum += far[at + i];
      dist[y * w + x] = sum * share;
    }
  } else dist = signedDistance(cover, w, h, 255);
  const data = new Uint8Array(w * h * 2);
  for (let i = 0; i < w * h; i++) {
    data[i * 2] = Math.max(0, Math.min(255, Math.round((dist[i] / fine) * 127.5 + 127.5)));
    data[i * 2 + 1] = Math.max(0, Math.min(255, Math.round(((Math.max(-inn, Math.min(out, dist[i])) + inn) / (out + inn)) * 255)));
  }
  kept.map = { key, data, w, h, l, t, r, b };
  return placed(kept.map);
}

// What a page holds where no stream can be drawn: it never runs, and the page shows everything whole.
const NONE: StreamHandle = {
  setLook: () => undefined, since: () => 0, follow: () => undefined, struck: () => ({ on: 0, at: -100, hard: 0 }), reached: () => 0, head: () => 0, level: () => 0,
  nearest: () => 0, pulse: () => undefined, strike: () => undefined, replan: () => undefined, runs: () => false, dispose: () => undefined,
};

export function mountStream(host: HTMLElement, opts: Options): StreamHandle {
  if (!webgl()) return NONE;
  const canvas = document.createElement('canvas');
  canvas.setAttribute('aria-hidden', 'true');
  canvas.style.cssText = `position:absolute;left:0;top:0;width:100%;height:calc(100vh + ${S.margin * 2}px);height:calc(100lvh + ${S.margin * 2}px);pointer-events:none;will-change:transform;z-index:3`;
  host.appendChild(canvas);
  const meshes = buildShards(S.seed);
  let renderer: StreamRenderer | null = new StreamRenderer(canvas, meshes);
  let look: Look = opts.look ?? 'facets';
  let route: Route | null = null;
  let sim: StreamSim | null = null;
  let riders: Riders | null = null;
  let budget: StreamBudget = STREAM_BUDGET.high;
  let built = '';
  const titleKept: { map: TitleKept | null } = { map: null };
  let still = false;
  let unit = 1, presence = 1;
  let hostTop = 0, hostH = 1, cssW = 1, cssH = 1;
  // Where the canvas rides against its host: its margin above the screen, the end of its host where it stops and goes
  // with the page, and how finely its place is written. Set with its size.
  let rideMargin: number = S.margin, rideEnd = 0, rideDigits = 1;
  let core = new Float32Array(0), streaks = new Float32Array(0), shards = new Float32Array(0), scratch = new Float32Array(0);
  let keys = new Uint8Array(0);
  const lots = new Int32Array(LAYERS * KINDS * 2);
  let lastLine = 0, settled = '', spent = 0;
  let heldLine: number | null = null;
  // The scroll's pace, as the simulation is handed it. A frame of S.head.read or longer, as a screen that draws 60 a
  // second has them, reads it from the frame before: how far the scroll moved, over the frame's time. A shorter frame
  // of a moving page is not read that way. Most browsers land a scroll on whole steps, so short frames move by uneven
  // amounts, and the simulation keeps the highest pace it was handed lately: read frame by frame, the leading end runs
  // ahead of where a screen that draws 60 a second puts it. And a frame that runs no step hands no reading on, so a
  // press that moves the page in one frame can be missed altogether and leave the leading end creeping. So where a
  // frame is shorter than S.head.read and the page is moving, the pace is read as the slower screen reads it: over
  // stretches laid end to end, each S.head.stretch long, and each reading stands until the next. The first stretch
  // opens at the frame before. Where whole frames fill a stretch, as on a screen that draws 120 or 240 a second, it
  // ends on the frame that fills it to within S.head.near and is read as that frame stands: what the slower screen
  // reads, on whatever grid the browser tells a frame's time. Where they do not, every stretch from there on ends on a
  // step of the simulation, and where the page was at that end is put on a whole step of the scroll, as a frame there
  // would have found it. Which step that is, is learned from the page (grid): the larger of a pixel of the page and a
  // pixel of the screen until the page is seen to stand off it, then the smaller, and none at all once it is seen to
  // stand off that too, as in a browser that lands a scroll just where it was asked. It is learned afresh when the
  // screen's ratio changes. At the first such end the place is read straight between the two frames either side. Two
  // frames that each stand on a whole step tell the place between them only to a step either way, and a reading one
  // step high is one the simulation keeps. So at every end after the first the place is carried on from the end before
  // at the mean pace of the stretches as they read straight between the frames (ends counts them, and none counts for
  // less than S.head.carry), and is kept near the place straight between the two frames: with no room at first, and
  // within half a step of it once S.head.room stretches are read, as the mean comes to be known. At a steady scroll it
  // then lands where the slower screen's frame would. Where it would stand more than a whole step from the place
  // straight between the frames, the pace has changed: the count begins again, the mean so far counting as one
  // stretch, and the room with it. What is read is the carried place put on a step, kept between the two frames' own
  // places. They run on until nothing is left unread and either a frame of S.head.read or longer comes, or the page is
  // at rest and the reading has come to 0. Until a stretch is read, a step in it is handed what the stretch has read
  // so far, over the stretch's whole length, where that is more than the last reading: never more than the slower
  // screen would read with a frame of its own there. So a page that sets off, or jumps, is followed from the frame
  // that shows it, and not a stretch later.
  let reading = false, ends = 0, grid = 0, gridRatio = 0;
  let readPace = 0, readT = 0, readLine = 0, readAt = 0, readFrom = 0, readMean = 0;
  let buttonPlate: Element | null = null;
  let cards: Card[] = [];
  // The cards by category and place, and each row of them as planned: its top and its height.
  let table: (Card | null)[][] = [];
  let rows: { top: number; tall: number }[] = [];
  let sides: (Side | null)[] = [null, null];
  // Work's own section, and where its corner stands from the stream's: a strike is told from it (tell).
  let section: HTMLElement | null = null;
  const sectionAt = [0, 0];
  // A card that stood knocked when the page is laid out again, or when the stream goes, is put back where it stands.
  const unknock = (): void => { for (const c of cards) if (c.knock) { c.knock = ''; c.turned.style.translate = ''; } };
  // What the stream draws that can move when a row changes height or the bar is knocked, as it was planned.
  let base: { reliefs: CardShape[]; posts: PostShape[]; rails: RailShape[]; bars: Bar[] } | null = null;
  // How much taller each row is this frame than it was planned, what the swap says is happening, and the last of
  // its strikes handed to the simulation.
  let Z: State | null = null;
  let handed = -1;
  // The bowl the page last said hangs on the stream's way, and what the simulation is told of it.
  let bowl: Bowl | null = null, gate: Gate | null = null;
  // This frame: whether a change of category is moving the line, and whether anything is carried with the page or
  // with a card.
  let surging = false;
  let carried = false;
  const swells: [Float32Array, Float32Array] = [new Float32Array(SWELLS * 3), new Float32Array(SWELLS * 3)];
  // The cards the pointer has turned or grown this frame: what lies on one of them goes with it.
  const bent: { c: Card; m: Float32Array }[] = [];
  let version = 0;
  // For a close still: the most device pixels the canvas may draw to a CSS pixel, in place of the budget's.
  let sharp = 0;
  // The landing on each stone, in the order the stones are drawn.
  let stones: number[] = [];
  let touch: { x: number; y: number } | null = null;
  let script: { y0: number; y1: number; t0: number; t1: number } | null = null;
  let disposed = false;
  // A page that plans its own route: what it handed back, and the pulses it has sent along the stream.
  let planned: Planned | null = null;
  let pulses: { t0: number; from: number; to: number; span: number }[] = [];
  const cueAt = (name: string) => route?.cues?.findIndex((c) => c.name === name) ?? -1;
  const sinceOf = (name: string) => { const i = cueAt(name); return i < 0 || !sim ? 0 : still ? route!.cues![i].over : sim.since[i]; };

  const lineAt = (top: number) => top + S.anchor * clock.view.h;

  const build = () => {
    if (!renderer || !renderer.ok || disposed) return;
    const tier = tiers.get();
    clock.readView();
    const hr = host.getBoundingClientRect();
    // A page with no box is not planned. As a page is left its host stands at 0 by 0 for a moment before the
    // stream is let go, and a plan made then is work for nothing that ends by asking for pictures 0 tall, which
    // Safari's engine reports as three errors. The key is dropped, so the page is planned again once it has a box.
    if (hr.width <= 0 || hr.height <= 0) { built = ''; return; }
    const w = Math.max(1, hr.width), h = Math.max(1, canvas.getBoundingClientRect().height);
    // A change of category moves nothing the route is planned round, so the route is not planned again for it.
    const key = `${tier}:${Math.round(w)}:${Math.round(h)}:${Math.round(hr.height)}:${version}`;
    if (key === built) return;
    built = key;
    still = tier === 'static';
    budget = (handheld() ? STREAM_BUDGET_HELD : STREAM_BUDGET)[tier === 'static' ? 'mid' : tier];
    cssW = w;
    cssH = Math.min(h, hr.height);
    hostH = hr.height;
    hostTop = hr.top + scrollY;
    unit = unitFor(innerWidth, parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
    presence = Math.max(0, Math.min(1, (innerWidth - S.presence[0]) / (S.presence[1] - S.presence[0])));
    const want = Math.min(devicePixelRatio || 1, sharp || budget.pixelRatio);
    // The canvas is drawn at a whole number of its pixels to a CSS pixel, at one and a half, or at half of one, and
    // never at a ratio between: stretched by the browser from, say, 1.34 to a screen's 2, the grain and the dither it draws on the
    // page's ground beat against the screen's own pixels as faint regular stripes over the whole ground (he saw
    // them from Work down, Nov 16, on a machine slow enough to be given the middle tier). The first step at or
    // under what the budget allows, with a little grace so a canvas a few percent over its budget keeps its step.
    const most = Math.min(want, Math.sqrt((sharp ? 3.2e7 : budget.pixels) / (cssW * cssH)));
    const dpr = sharp ? most : most >= want ? want : [3, 2, 1.5, 1, 0.5].find((step) => step <= most * 1.2 && step <= want) ?? most;
    // The canvas rides with the page and is placed again on every frame. Where it is made with one pixel of its own
    // to each pixel of the screen, its two places are put on whole pixels of the screen. Left between two rows of
    // the screen's pixels the browser draws every row of it as a blend of two, and level edges lose their bite: so
    // it was at the page's foot, and all down the page on a screen whose pixel ratio is 1.25 or 1.75, where its
    // margin is so many pixels and a half.
    // Both are places on the page and not on the screen, so the canvas never steps against the page: where a browser
    // rests the page itself between two rows, the canvas lies between them with it, as it did.
    // Each is moved up to the row, never down, so the canvas never reaches past the end of its host.
    // Where the canvas has fewer pixels than the screen, the browser fits it to the screen on whatever row it lies,
    // and the places stay as they were.
    const exact = dpr === (devicePixelRatio || 1);
    rideMargin = exact ? Math.ceil(S.margin * dpr - 0.001) / dpr : S.margin;
    rideEnd = exact ? Math.floor((hostTop + hostH - cssH) * dpr + 0.001) / dpr - hostTop : hostH - cssH;
    rideDigits = exact ? 4 : 1;
    const made = opts.title ? titleField(opts.title, hr, dpr, titleKept) : null;
    const boxOf = (el: HTMLElement): Box => { const r = el.getBoundingClientRect(); return { l: r.left - hr.left, t: r.top - hr.top, r: r.right - hr.left, b: r.bottom - hr.top }; };
    const shapeOf = (el: HTMLElement): CardShape => { const b = boxOf(el); return { x: (b.l + b.r) / 2, y: (b.t + b.b) / 2, hw: (b.r - b.l) / 2, hh: (b.b - b.t) / 2, r: parseFloat(getComputedStyle(el).borderTopLeftRadius) || 0 }; };
    const shown = (el: HTMLElement) => el.getClientRects().length > 0;
    const ink: Box = made ? made.ink : opts.title ? boxOf(opts.title) : { l: 0, t: 0, r: 0, b: 0 };
    const cardBox: Box = opts.card ? boxOf(opts.card) : ink;
    const bottom = hostH + 260 * unit;
    const W = opts.work;
    unknock();
    cards = []; table = []; rows = []; sides = [null, null]; base = null; handed = -1;
    section = W ? W.bar.closest('section') : null;
    if (section) { const b = boxOf(section); sectionAt[0] = b.l; sectionAt[1] = b.t; }
    if (W) {
      const posts = W.posts.filter(shown).map((el) => { const b = boxOf(el); return { x: (b.l + b.r) / 2, y: (b.t + b.b) / 2, r: (b.r - b.l) / 2 }; });
      rows = W.rows.map((el) => { const b = boxOf(el); return { top: b.t, tall: b.b - b.t }; });
      const rowLeft = W.rows.map((el) => boxOf(el).l);
      // Every card of every category, where it stands when it is seated. A card that is waiting is laid out at the
      // top of its row like the one that shows, and is measured from the layout, not from where it is drawn.
      table = W.sets.map((set, cat) => set.map((el, slot) => {
        const plate = el.querySelector('[data-kind="card"]'), layer = el.offsetParent as HTMLElement | null, row = Math.min(rows.length - 1, Math.floor(slot / 2));
        if (!plate || !plate.parentElement || !layer) return null;
        const k = el.offsetWidth / CARD.width;
        const c: Card = {
          host: plate, turned: plate.parentElement, wipe: new Float32Array(3), veil: '', sound: false, cat, slot, row, l: rowLeft[row] + layer.offsetLeft + el.offsetLeft, off: layer.offsetTop + el.offsetTop, w: el.offsetWidth, h: el.offsetHeight, r: CARD.radius * k,
          shape: { x: 0, y: 0, hw: 0, hh: 0, r: 0 }, inset: 1.5 * k, deep: parseFloat(getComputedStyle(el).perspective) || 1e6, baked: -1, bake: '', win: [0, 0, 1, 1], frame: 0, rim: 0, scale: 1, watch: 0, landings: [], knock: '',
        };
        cards.push(c);
        return c;
      }));
      // The route is planned round the cards that stand in the four places now. A card's metal begins a little
      // inside its box, and its rim's crest a little inside that: that is the edge the stream meets.
      const showing = W.swap.at(clock.now()).cards.filter((c) => !c.leaving);
      const places = W.sets[0].map((el, slot) => {
        const c = table[showing.find((k) => k.slot === slot)?.cat ?? 0]?.[slot];
        if (!c) return boxOf(el);
        const seat = c.inset + S.work.seat * (c.w / CARD.width), t = rows[c.row].top + c.off;
        return { l: c.l + seat, t: t + seat, r: c.l + c.w - seat, b: t + c.h - seat };
      });
      const barBox = boxOf(W.bar);
      const pre = opts.before ? opts.before({ box: (el) => boxOf(el as HTMLElement), width: w, bottom, unit, view: clock.view.h }) : null, above = pre?.route.branches[0];
      const begun = opts.begins?.((el) => boxOf(el as HTMLElement));
      route = routeThroughWork({ title: ink, bar: barBox, cards: places, posts, rail: shown(W.rail) ? boxOf(W.rail) : null, button: shown(W.button) ? boxOf(W.button) : null, width: w, bottom: opts.until && (opts.plan || opts.begins) ? opts.until((el) => boxOf(el as HTMLElement)) : bottom, unit, from: above ? above.y[above.n - 1] : typeof begun === 'object' ? begun.y : begun, at: typeof begun === 'object' ? begun.x : undefined, plumb: !!opts.bowl });
      if (pre) route = join(pre.route, route);
      else if (opts.begins) route.dark = [...(route.dark ?? []), { from: 0, to: unit, core: true, ease: [0, 0], source: true }];
      const landed = places.map((box) => route!.landings.flatMap((L, i) => ((L.kind === 'land' || L.kind === 'side') && Math.hypot(Math.max(box.l - L.x, 0, L.x - box.r), Math.max(box.t - L.y, 0, L.y - box.b)) < 10 * unit ? [i] : [])));
      for (const c of cards) c.landings = landed[c.slot];
      // Each side's stops, for the surge. Only the full route has them.
      const meet = route.landings.findIndex((L) => L.kind === 'meet');
      sides = [0, 1].map((b) => {
        const own = route!.landings.map((L, i) => ({ L, i })).filter(({ L }) => L.side === b && L.kind !== 'strike' && L.kind !== 'meet');
        const lands = own.filter((o) => o.L.kind === 'land'), post = own.find((o) => o.L.kind === 'post'), flank = own.find((o) => o.L.kind === 'side'), rail = own.find((o) => o.L.kind === 'rail');
        if (lands.length < 2 || !post || !flank || !rail || meet < 0 || route!.join[b] === Infinity) return null;
        const br = route!.branches[b];
        let k = Math.round(lands[1].L.s / br.step);
        while (k < br.n - 1 && br.y[k] < places[b].t + 14 * unit) k++;
        let up = Math.round(lands[0].L.s / br.step);
        while (up > 0 && br.y[up] > ink.b) up--;
        return { bar: lands[0].L.s, top: lands[1].L.s, lip: k * br.step, stone: post.L.s, side: flank.L.s, rail: rail.L.s, meet: route!.join[b], die: up * br.step, hit: { bar: lands[0].i, top: lands[1].i, stone: post.i, side: flank.i, rail: rail.i, meet } };
      });
      const [A, B] = sides;
      const share = (a: Side, s: number) => (s - a.bar) / (a.meet - a.bar);
      W.swap.bind(A && B ? {
        at: [A, B].map((a) => [share(a, a.top), share(a, a.stone), share(a, a.side - S.change.ahead * unit), share(a, a.rail)]) as [number[], number[]],
        reached: () => !!sim && !still && (sim.head[0] >= A.bar || sim.head[1] >= B.bar),
        on: (place: number) => { const i = landed[place]?.[0], L = i === undefined ? null : route!.landings[i]; return !!sim && !still && !!L && sim.head[L.side] >= L.s; },
      } : null);
      // The two halves of the rail are one drawing in a mirror: the same marks, a blade on the outer end, a cap on the
      // inner one, and two brackets under each.
      const K = S.work.keel;
      const drawn = route.rails.map((r, i) => { const long = railFrame(r).len / r.half; return { ...r, own: 1.3, blade: bladeFor(route!.posts[i].r * 2, r.half), ends: [1, 0] as [number, number], keel: [K.at[0] * long, K.at[1] * long, K.size] as [number, number, number] }; });
      base = { reliefs: [shapeOf(W.bar)], posts: route.posts.map((o, i) => ({ ...o, own: i ? -1 : 1 })), rails: drawn, bars: [...route.rails, ...route.fins] };
      // The sections under Work: their route starts where Work's ends and is put on the end of it.
      planned = pre;
      let more = pre ? pre.route.rails.length : 0;
      if (opts.plan) {
        const br = route.branches[0], lead = br.len;
        const next = opts.plan({ box: (el) => boxOf(el as HTMLElement), width: w, bottom, unit, view: clock.view.h, from: { x: br.x[br.n - 1], y: br.y[br.n - 1] } });
        // What the plan knows by how far along its own route something is, is that far past Work's end here.
        const under: Planned = { ...next, quiet: next.quiet && ((s) => (s < lead ? 1 : next.quiet!(s - lead))) };
        // With a plan above Work as well, the two are one: both are told of each frame, and the stream is kept off
        // what either keeps it off.
        planned = pre ? {
          route: next.route,
          falls: [...(pre.falls ?? []), ...(under.falls ?? [])],
          neck: pre.neck ?? under.neck,
          rails: pre.rails || under.rails ? (since) => [...(pre.rails?.(since) ?? []), ...(under.rails?.(since) ?? [])] : undefined,
          after: (t) => { pre.after?.(t); under.after?.(t); },
          off: (x, y) => !!pre.off?.(x, y) || !!under.off?.(x, y),
          quiet: pre.quiet || under.quiet ? (s) => (pre.quiet?.(s) ?? 1) * (under.quiet?.(s) ?? 1) : undefined,
        } : under;
        more += next.route.rails.length;
        route = join(route, next.route);
        pulses = [];
      }
      const under = planned?.rails?.(sinceOf) ?? [];
      renderer.configure(budget, { cards: base.reliefs.length + places.length, posts: route.posts.length, rails: base.bars.length + more, plates: cards.length, drawn: drawn.length + more, swell: !!(A && B), born: !!route.dark?.some((d) => d.source), small: !!planned?.falls?.length, pool: !!opts.bowl }, route.join[0] < Infinity);
      renderer.resize(Math.round(cssW * dpr), Math.round(cssH * dpr), dpr);
      renderer.setRelief(made ? made.field : null, base.reliefs, base.posts, [...base.rails, ...under], [], [...base.bars, ...under]);
      stones = route.landings.flatMap((L, i) => (L.kind === 'post' ? [i] : []));
      buttonPlate = route.join[0] < Infinity ? W.button.querySelector('[data-kind]') : null;
    } else if (opts.plan) {
      planned = opts.plan({ box: (el) => boxOf(el as HTMLElement), width: w, bottom, unit, view: clock.view.h });
      route = planned.route;
      renderer.configure(budget, { cards: 0, posts: 0, rails: route.rails.length, drawn: route.rails.length, swell: true, born: !!route.dark?.some((d) => d.source), small: !!planned.falls?.length });
      renderer.resize(Math.round(cssW * dpr), Math.round(cssH * dpr), dpr);
      renderer.setRelief(null, [], [], planned.rails?.(sinceOf) ?? [], [], route.rails);
      pulses = [];
    } else {
      route = buildRoute(ink, cardBox, w, bottom, unit);
      renderer.configure(budget);
      renderer.resize(Math.round(cssW * dpr), Math.round(cssH * dpr), dpr);
      renderer.setRelief(made ? made.field : null, opts.card ? [shapeOf(opts.card)] : []);
    }
    populate();
    const points = route.branches[0].n + route.branches[1].n + 8 + (planned?.falls?.length ?? 0) * (FALL.steps + 1);
    core = new Float32Array(points * 2 * CORE_FLOATS);
    streaks = new Float32Array((budget.sparks * 12 + (sim?.maxForks ?? 40) * 60 * 6 + 220 * 12 + 120 + route.landings.length * 18 + route.landings.filter((L) => L.full).length * (12 + S.work.strike.rays[0] * 6)) * STREAK_FLOATS);
    host.dataset.stream = made || opts.plan ? 'on' : 'off';
    settled = '';
    if (opts.hold && !W) {
      // Held about two thirds of the way down the route: the left side has landed and run the card's top, the right
      // side is level with it.
      heldLine = cardBox.t - (S.route.above - 7) * unit;
      const y = Math.max(0, Math.round(hostTop + heldLine - S.heldAt * innerHeight));
      if (!clock.isFrozen()) clock.freeze(HOLD_TIME);
      scrollTo({ top: y, left: 0, behavior: 'instant' });
    }
    lastLine = heldLine ?? lineAt(scrollY - hostTop);
    reading = false;
    readPace = 0;
    if (!still) sim?.settle(lastLine, clock.now());
  };

  // The bowl on the stream's way as the simulation is told of it: where along the first side the stream meets what
  // stands in a full bowl, where its leading end waits behind the bowl's wall, and where it leaves the bowl's foot;
  // the lines of the page the bowl begins to fill at, is full at, and is let go at, a little more of the scroll
  // after it is full; and how fast the end makes up the hidden run once it is let go. Nothing, where the stream does
  // not fall down the bowl's column.
  const gateOf = (B: Bowl): Gate | null => {
    if (!route) return null;
    const br = route.branches[0], P = S.work.pool;
    const first = Number.isFinite(route.join[0]) ? Math.max(1, Math.floor(route.join[0] / br.step)) : 1;
    const sAt = (row: number): number => {
      for (let i = first; i < br.n; i++) {
        if (br.y[i] >= row && br.y[i - 1] < row && Math.abs(br.x[i] - B.x) <= P.near * unit) return (i - 1 + (row - br.y[i - 1]) / (br.y[i] - br.y[i - 1])) * br.step;
      }
      return -1;
    };
    const lineOf = (at: number): number => { const f = Math.max(0, Math.min(br.n - 1.001, at / br.step)), i = Math.floor(f); return br.floor[i] + (br.floor[i + 1] - br.floor[i]) * (f - i); };
    const enter = sAt(B.open[1] + B.top), at = sAt(B.hide), to = sAt(B.foot);
    if (!(enter >= 0 && at > enter && to > at)) return null;
    const from = lineOf(enter), full = lineOf(to);
    if (!(full > from)) return null;
    return { enter, at, to, from, full, line: full + Math.min(P.wait * unit, P.most * clock.view.h), pace: (to - at) / P.pace, rise: P.rise, on: P.on };
  };

  // The shards for the look in use: those that ride, and the simulation that throws the loose ones.
  const populate = () => {
    if (!route) return;
    riders = makeRiders(route, budget, look);
    if (probe) probe = new Float32Array(riders.n * PROBE);
    sim = new StreamSim(route, budget, S.seed, S.sizes[look]);
    const hush = route.dark?.filter((d) => d.quiet) ?? [], whole = route.branches[0];
    bowl = opts.bowl?.() ?? null;
    gate = bowl ? gateOf(bowl) : null;
    if (gate) sim.hang(gate);
    // Nothing is thrown along a stretch the stream runs unseen, nor inside the bowl.
    if (hush.length || opts.bowl) sim.mute = (side, s) => route!.branches[side] === whole && (hush.some((d) => s >= d.from && s < d.to) || (!!gate && s >= gate.enter && s < gate.to));
    handed = -1;
    const most = riders.n + budget.loose;
    shards = new Float32Array(most * INSTANCE_FLOATS);
    scratch = new Float32Array(most * INSTANCE_FLOATS);
    keys = new Uint8Array(most);
    settled = '';
  };

  // A pointer's band held part way across the card in a place, for a still: how far, and where it came from.
  const holds = new Map<number, { a: number; x: number; y: number }>();
  let stepped = 0;
  // Each place's band (src/metal/wake.ts). It belongs to the place and not to a card: whichever card stands there
  // wears it, and so does every card that is put away, so one that comes back is already as its place is.
  let bands: Band[] = [];
  let sleeping = false;
  const blanks = blanksOn();

  // A card is asleep whenever the stream is not on it: a blank, with nothing the card holds on it. The change
  // between the two is a band of light that crosses the card with the dial ahead of it and the card behind.
  // It sets out from where the stream strikes the card, and runs back the way it came when the stream draws
  // back above it. On a card the stream is not on, a pointer that is put on it or keyboard focus wakes it by the
  // same band, from where the pointer came onto it. Only where the stream strikes the cards: with reduced motion
  // no card sleeps, nor does one the stream has no room to strike, nor any with the blanks off (blanksOn).
  const stepBands = (showing: Card[]) => {
    const can = blanks && !!sim && !still && ((!!sides[0] && !!sides[1]) || cards.some((c) => c.landings.length > 0));
    if (!can || !table[0]) { sleeping = false; return; }
    if (bands.length !== table[0].length) { bands = table[0].map(() => asleep()); sleeping = false; }
    const frozen = clock.isFrozen();
    bands.forEach((b, slot) => {
      const c = showing.find((k) => k.slot === slot) ?? table[0][slot];
      const first = c?.landings[0];
      if (!c || first === undefined) { b.across = 1; return; }
      const L = route!.landings[first], on = sim!.head[L.side] >= L.s;
      const hw = c.w / 2, hh = c.h / 2, x = c.l + hw, y = rows[c.row].top + c.off + hh;
      // The stream's band goes straight out of the face it strikes.
      const at = edge(L.x - x, L.y - y, hw, hh), struck: Start = [at[0], at[1], Math.cos(L.face), Math.sin(L.face)];
      const st = plates.cardOf(c.host), put = !!st && st.on && st.meant;
      const entered = st ? edge(st.enterX - st.w / 2, st.enterY - st.h / 2, hw, hh) : struck;
      const held = holds.get(slot);
      if (held) { b.across = held.a; b.from = edge(c.w * (held.x - 0.5), c.h * (held.y - 0.5), hw, hh); b.stream = false; }
      // A frozen frame is of one moment, with nothing before it to have stepped from.
      else if (frozen) { b.across = put ? 1 : sim!.wake[first]; b.stream = b.across > 0 && sim!.wake[first] > 0; b.from = b.stream || !put ? struck : entered; }
      // Nor has the first frame: the page may open part way down, with the stream already on a card.
      else if (!sleeping) { b.across = on ? 1 : 0; b.stream = true; b.from = struck; }
      else advance(b, on, put, struck, entered, stepped);
    });
    sleeping = true;
  };

  // The band a card wears this frame, handed to its plate, or nothing for one that is wholly awake. burn is how
  // brightly it burns.
  const bandOf = (c: Card, hw: number, hh: number): { wipe: Float32Array | null; burn: number; b: Band | null } => {
    const b = sleeping ? bands[c.slot] : null;
    if (!b || b.across >= 1) return { wipe: null, burn: 0, b };
    return { wipe: c.wipe, burn: band(c.wipe, hw, hh, c.w / CARD.width, b.from, b.across), b };
  };

  // The mask over a card's words. A card that is wholly asleep is marked as one, so it does not grow under a
  // pointer that the page was scrolled under: it grows when it wakes.
  const wear = (c: Card, words: string) => {
    const card = c.turned.parentElement as HTMLElement;
    if (words !== c.veil) { c.veil = words; card.style.setProperty('--veil', words); }
    const sound = words === VEILED;
    if (sound !== c.sound) { c.sound = sound; card.toggleAttribute('data-asleep', sound); }
  };

  // A strike on the bolt is told to the page: one event from Work's own section for each, which says which stop was
  // struck (a card's top, a stone, a card's side), on which side, where from the section's corner, and how hard
  // against a leading end at full pace. What stands behind the cards may take its light from it. A frame's strikes
  // are gathered as the stream steps and sent when its picture has been drawn, so nothing that listens stands
  // inside the stream's own frame. A side sends no more than one in a while (every), however fast the scroll, and
  // the strike itself is never thinned for it. The stream writes nothing to the page for it. A frame held still
  // tells nothing, and nor does a page with less motion, where nothing strikes.
  const fresh: number[] = [];
  const toldAt = [-100, -100];
  const gather = (since: number): void => {
    if (!sim || !route || !section) return;
    for (let i = 0; i < route.landings.length; i++) if (route.landings[i].bolt && sim.hitAt[i] > since) fresh.push(i);
  };
  const tell = (): void => {
    if (!fresh.length) return;
    if (sim && route && section) for (const i of fresh) {
      const L = route.landings[i], gap = sim.hitAt[i] - toldAt[L.side];
      if (gap >= 0 && gap < S.work.strike.every) continue;
      toldAt[L.side] = sim.hitAt[i];
      const hard = Math.round(Math.max(0, Math.min(1, (sim.hit[i] / L.force - 0.4) / 0.6)) * 1000) / 1000;
      section.dispatchEvent(new CustomEvent('streamstrike', { detail: { stop: L.kind === 'land' ? 'top' : L.kind === 'post' ? 'stone' : 'side', side: L.side, x: L.x - sectionAt[0], y: L.y - sectionAt[1], hard } }));
    }
    fresh.length = 0;
  };

  // A card a change of category has just struck is knocked a little away from where the stream landed on it, and
  // is back in a moment. Only a change does it, and only on the bolt; a strike by the scroll moves nothing, and nor
  // does anything for a visitor who asked for less motion. It is written on the element the pointer turns, which
  // is a layer already and which the change of category never moves, and it is written when the frame's picture
  // has been drawn (writeKnocks): the cards' styles are read as the cards are stepped, and a style written among
  // those readings would be worked out again inside the stream's frame. With the surge it strikes a card that
  // stands whole. With no surge sent the strike comes as the cards begin to cross, so both cards of the place are
  // knocked, as one (platesNow).
  const knocked = [0, 0];
  const unwritten: Card[] = [];
  const writeKnocks = (): void => { for (const c of unwritten) c.turned.style.translate = c.knock; unwritten.length = 0; };
  const knockOf = (c: Card, there: boolean): void => {
    let far = 0, face = 0;
    if (there && sim && route && !still && opts.work) {
      const K = S.work.strike.knock;
      // The strikes stand in the order of their times: only the last few can still be moving a card.
      for (let E = opts.work.swap.strikes(), n = E.length - 1; n >= 0; n--) {
        const e = E[n], v = sim.time - e.t, i = e.loose === 1 ? sides[e.side]?.hit[e.stop] : undefined;
        if (v >= K[2]) break;
        if (i === undefined || v <= 0 || !route.landings[i].bolt || !c.landings.includes(i) || sim.hitAt[i] < e.t - 0.02) continue;
        // Out fast and back slowly, never past where it stands, and whole again by the end.
        const d = K[0] * unit * e.hard * (v / K[1]) * Math.exp(1 - v / K[1]) * Math.min(1, (K[2] - v) / (0.2 * K[2]));
        if (d > far) { far = d; face = route.landings[i].face; }
      }
    }
    // It moves by whole pixels of the screen, so its words are as sharp in every frame as they are at rest.
    const g = devicePixelRatio || 1;
    knocked[0] = Math.round(-Math.cos(face) * far * g) / g + 0;
    knocked[1] = Math.round(-Math.sin(face) * far * g) / g + 0;
    const put = knocked[0] || knocked[1] ? `${knocked[0]}px ${knocked[1]}px` : '';
    if (put !== c.knock) { c.knock = put; unwritten.push(c); }
  };

  // ---- the project cards as they stand this frame
  const platesNow = (): PlateCard[] => {
    bent.length = 0;
    if (!Z) return [];
    const keep = new Set<string>(), stood: CardShape[] = [];
    const out: PlateCard[] = [];
    const showing: Card[] = [];
    for (const show of Z.cards) { const c = table[show.cat]?.[show.slot]; if (c && !show.leaving) showing.push(c); }
    stepBands(showing);
    const seen = new Set<Card>();
    for (const show of Z.cards) {
      const c = table[show.cat]?.[show.slot];
      if (!c) continue;
      seen.add(c);
      // With no surge sent a strike comes as the cards begin to cross: the two cards of a place are one whole card
      // between them, and are knocked as one.
      knockOf(c, !show.leaving || (!S.change.surge && show.dy === 0));
      const top = rows[c.row].top + c.off + show.dy + knocked[1];
      c.shape = { x: c.l + c.w / 2 + knocked[0], y: top + c.h / 2, hw: c.w / 2, hh: c.h / 2, r: c.r };
      const st = plates.cardOf(c.host);
      let turn = FLAT, tiltX = 0, tiltY = 0, flare = 0, fx = 0, fy = 0, ring = 0, run = 0;
      if (st) {
        if (st.baked !== c.baked) {
          const bake = plates.bakeOf(c.host, (key) => renderer!.hasBake(key));
          if (bake) {
            const m = bake.mask, k = (2 * c.shape.hw) / m.w, win = m.win ?? [0, 0, 0, 0];
            c.baked = st.baked;
            c.bake = bake.key;
            c.win = [(win[0] - m.w / 2) * k, (win[1] - m.h / 2) * k, win[2] * k, win[3] * k];
            c.frame = m.bezel * k;
            c.rim = m.bead * k;
            if (bake.b0 && bake.b1) renderer!.setBake(bake.key, bake.w, bake.h, bake.b0, bake.b1);
          }
        }
        if (st.awake > 0 || st.turnX !== 0 || st.turnY !== 0) c.watch = 40;
        if (c.watch > 0) { c.watch--; c.scale = parseFloat(getComputedStyle(c.turned).scale) || 1; } else c.scale = 1;
        if (!show.leaving && (c.scale !== 1 || st.turnX !== 0 || st.turnY !== 0)) {
          turn = turnOf(st.turnX, st.turnY, c.scale, c.deep);
          tiltX = st.turnX;
          tiltY = st.turnY;
          bent.push({ c, m: turn });
        }
      }
      // A full strike: the rim flares. The picture stays as it was: only the pointer and keyboard focus bring a
      // picture's colors back.
      if (sim && !still && !show.leaving) for (const i of c.landings) {
        const since = sim.time - sim.hitAt[i], hard = sim.hit[i];
        if (since < 0 || since > 1.2) continue;
        const f = hard * Math.exp(-since / S.struck.flare);
        if (f > flare) {
          flare = f; fx = route!.landings[i].x - c.shape.x; fy = route!.landings[i].y - c.shape.y;
          // On the bolt the strike sends a ring of light out along the rim from there.
          const R = S.work.strike.ring;
          ring = route!.landings[i].bolt ? R[2] * hard * Math.exp(-since / R[3]) : 0;
          run = R[0] * unit * since;
        }
      }
      const { wipe, burn, b } = bandOf(c, c.shape.hw, c.shape.hh);
      if (wipe && sim) {
        // The leading end on this card's side lights the blank as it comes near.
        const side = route!.landings[c.landings[0]].side;
        at(route!.branches[side], sim.head[side], tmp);
        plates.setEnd(c.host, tmp[0], tmp[1] + hostTop - clock.view.y, S.work.nearBlank * (0.55 + 0.45 * Math.min(1, sim.energy[side])));
      }
      // While a band is showing or hiding the card under the pointer, the card's own light under the pointer does
      // not come and go as well: the card is whole behind the band.
      plates.setBanded(c.host, !!wipe && (!b!.stream || !!st?.on));
      plates.setBand(c.host, wipe, burn);
      wear(c, veil(wipe, c.shape.hw, c.shape.hh, c.w / CARD.width));
      if (c.bake) keep.add(c.bake);
      // Not until it can be seen: a card on its way in that still shows nothing would shade the ground it is not on.
      if (!show.leaving && show.alpha > 0.5) stood.push({ ...c.shape, hw: c.shape.hw - c.inset, hh: c.shape.hh - c.inset });
      out.push({ ...c.shape, inset: c.inset, turn, tiltX, tiltY, bake: c.bake, win: c.win, frame: c.frame, rim: c.rim, unit: (2 * c.shape.hw) / CARD.width, flare, struck: [fx, fy], ring: [run, S.work.strike.ring[1] * unit, ring > 0.02 ? ring : 0], there: show.alpha, wipe });
    }
    // A card that is put away is kept as its place is, asleep or awake, so the frame it comes back in shows it
    // that way. Left as it was when it went, a card that came back to a sleeping place was seen awake first.
    for (const c of cards) {
      if (seen.has(c)) continue;
      if (c.knock) { c.knock = ''; unwritten.push(c); }
      const { wipe, burn, b } = bandOf(c, c.w / 2, c.h / 2);
      plates.setBanded(c.host, false);
      plates.setBand(c.host, wipe, burn);
      if (!wipe || b!.across <= 0) wear(c, veil(wipe, c.w / 2, c.h / 2, c.w / CARD.width));
    }
    // A card that is waiting keeps its relief, so it is there the moment the card comes in.
    for (const c of cards) if (c.bake) keep.add(c.bake);
    if (cards.length) renderer!.keepBakes(keep);
    // The bar stands where its knock has put it. While the page says the Crucible's stone channels stand under the
    // rail's line (data-crucible, written by src/components/Crucible.tsx once its stone is whole), the rail, its
    // finials and its brackets are not drawn: the page draws stone there. They are solids as they were (bars), so
    // the route, the strikes and the shadows are the same. With no mark the rail is drawn as it always was.
    if (base) { const under = planned?.rails?.(sinceOf) ?? [], stone = host.hasAttribute('data-crucible'); renderer!.place(base.reliefs.map((r, i) => (i ? r : { ...r, y: r.y + Z!.knock })), base.posts, stone ? under : under.length ? [...base.rails, ...under] : base.rails, stood, under.length ? [...base.bars, ...under] : base.bars); }
    return out;
  };

  // What lies on a card goes with it when the pointer turns and grows it: a point within a few units of the card is
  // carried as if fixed to the card's own plane, and one further off less, until it is not moved at all.
  const bend = (x: number, y: number, out: Float32Array): void => {
    out[0] = x; out[1] = y;
    for (const { c, m } of bent) {
      const s = c.shape, dx = Math.max(Math.abs(x - s.x) - s.hw, 0), dy = Math.max(Math.abs(y - s.y) - s.hh, 0), d = Math.hypot(dx, dy) / unit;
      if (d >= S.struck.carry[1]) continue;
      const k = d <= S.struck.carry[0] ? 1 : 1 - ((d - S.struck.carry[0]) / (S.struck.carry[1] - S.struck.carry[0])) ** 2 * (3 - (2 * (d - S.struck.carry[0])) / (S.struck.carry[1] - S.struck.carry[0]));
      const qx = x - s.x, qy = y - s.y, w = m[2] * qx + m[5] * qy + 1;
      out[0] += ((m[0] * qx + m[3] * qy) / w - qx) * k;
      out[1] += ((m[1] * qx + m[4] * qy) / w - qy) * k;
    }
  };

  // ---- what a change of category does to the line itself. A point this far along a side, where the side runs
  // this way and lies this much on something, is pushed by: the kink of each surge as it passes, the sag where a
  // card is away and the spring off the new one, and the swing of what hangs free below a row that has moved.
  const running: { b: number; s: number; v: number; left: number; from: number; live: boolean; age: number }[] = [];
  const hush: [number, number] = [0, 0];
  const push = new Float32Array(2), soft = new Float32Array(2), here = new Float32Array(4), fore = new Float32Array(4), aft = new Float32Array(4);
  // A corner the stream made against a card is rounded off while the card is away: each point is drawn toward the
  // middle of the line a little way to each side of it, at two lengths.
  const soften = (b: number, s: number, much: number): void => {
    const br = route!.branches[b];
    at(br, s, here);
    let x = 0, y = 0;
    for (let i = 0; i < 2; i++) {
      const d = S.change.round[i] * unit, share = i ? 0.45 : 0.55;
      at(br, s - d, fore); at(br, s + d, aft);
      x += ((fore[0] + aft[0]) / 2 - here[0]) * share; y += ((fore[1] + aft[1]) / 2 - here[1]) * share;
    }
    soft[0] = x * much; soft[1] = y * much;
  };
  const shove = (b: number, s: number, tx: number, ty: number, hold: number, y: number): void => {
    let dx = 0, dy = 0;
    const A = sides[b], K = S.change, u = unit;
    if (A && Z) {
      // Where it rests on the bar it goes with the bar's jolt.
      if (Z.knock) { const off = Math.abs(s - A.bar) / (K.reach[0] * u); if (off < 1) dy += Z.knock * (1 - off * off); }
      // Where the first row's card is away the stream sags and loses the corner the card gave it, but never goes
      // further than the top of the card dropping from under it or of the card coming up under it. Struck, it
      // springs off the card and bounces to rest.
      const reachTop = K.reach[0] * u, g0 = Z.give[b];
      if (g0 !== 0 && s > A.top - reachTop && s < A.lip + reachTop && sim!.head[b] > A.top) {
        const k = Math.min(1, (s - A.top + reachTop) / reachTop, (A.lip + reachTop - s) / reachTop);
        const w = k * k * (3 - 2 * k);
        if (g0 > 0) {
          // It is carried a little clear of the card that is lifting it, and its corner is rounded only while no
          // card is there for the rounding to cut into.
          const sag = Math.min(g0 * K.sag[0] * u, Z.below[b] * 0.85, Z.gone[b]);
          dy += sag * w;
          soften(b, s, Z.clear[b] * w);
          dx += soft[0]; dy += soft[1];
        } else dy += g0 * K.spring[0] * u * w;
      }
      // Where the second row's card is away there is nothing for the stream to be turned by: the point it came to on
      // the card's side leans in toward where the card was and rounds off. It does that only as far as the place is
      // clear of both cards, so it is never sunk into the one going or the one coming.
      const reachSide = K.reach[1] * u, g1 = Z.give[2 + b], off = Math.abs(s - A.side);
      if (g1 !== 0 && off < reachSide && sim!.head[b] > A.side) {
        const r = off / reachSide, into = b ? -1 : 1;
        if (g1 > 0) {
          const away = Z.clear[2 + b] * (1 - r * r) ** 2;
          soften(b, s, away);
          dx += into * K.sag[1] * u * away + soft[0]; dy += soft[1];
        } else dx += into * g1 * K.spring[0] * u * (1 - r) ** 2;
      }
    }
    push[0] = dx; push[1] = dy;
  };

  const moved = new Float32Array(2);

  // How much of the stream is drawn this far along it, where the route runs behind or inside something: nothing
  // inside such a stretch, and let go and taken up again over a little way at its ends. core asks after the core,
  // which is only taken away inside a thing.
  const shownAt = (s: number, core: boolean): number => {
    let k = 1;
    for (const d of route!.dark!) {
      if (core && !d.core) continue;
      const before = s < (d.from + d.to) / 2, over = core ? d.ease?.[before ? 0 : 1] ?? 3 * unit : (d.source && !before ? S.hero.gather : S.skills.hide) * unit, into = Math.min(s - d.from, d.to - s);
      if (into >= -over) k = Math.min(k, over > 0 ? Math.max(0, -into / over) : 0);
    }
    return k;
  };

  // Where the stream begins part way down its route, its ribbon begins at the first step it is as good as whole
  // at (0.97 of its width). Opened from a point across the steps before, its heart was drawn slanted across
  // them: a short pale hooked stroke beside the stream. From that step down it is laid as it was.
  const firstStep = (born: Dark, step: number): number => Math.ceil((born.to + 0.97 * (born.ease?.[1] ?? 3 * unit)) / step - 1e-6);

  // ---- the core: a ribbon down each side, as far as its leading end
  const fillCore = (top: number, bottom: number, runs: [number, number, number, number]): void => {
    if (!route || !sim) return;
    let n = 0;
    for (let b = 0; b < 2; b++) {
      const br = route.branches[b], head = sim.head[b];
      const first = n;
      const from = b === 1 ? Math.max(0, route.split - 6 * unit) : 0;
      // The second side's own core runs from the parting to where the two sides meet again.
      const to = b === 1 ? Math.min(head, route.join[1]) : head;
      if (head > from + 1) {
        const born = b === 0 ? route.dark?.find((d) => d.source && d.core) : undefined;
        const i0 = born ? firstStep(born, br.step) : Math.floor(from / br.step), i1 = Math.floor(to / br.step);
        const lay = (x: number, y: number, tx: number, ty: number, s: number, hold: number) => {
          const w = (route!.dark ? CORE_HALF * unit * shownAt(s, true) : CORE_HALF * unit) * (planned?.quiet?.(s) ?? 1);
          if (surging) { shove(b, s, tx, ty, hold, y); x += push[0]; y += push[1]; }
          let ax = x - ty * w, ay = y + tx * w, bx = x + ty * w, by = y - tx * w;
          if (carried) { bend(ax, ay, moved); ax = moved[0]; ay = moved[1]; bend(bx, by, moved); bx = moved[0]; by = moved[1]; }
          core[n++] = ax; core[n++] = ay; core[n++] = -CORE_HALF; core[n++] = s / unit; core[n++] = (head - s) / unit;
          core[n++] = bx; core[n++] = by; core[n++] = CORE_HALF; core[n++] = s / unit; core[n++] = (head - s) / unit;
        };
        for (let i = i0; i <= i1; i++) {
          if (br.y[i] < top - 80 && br.floor[Math.min(br.n - 1, i + 40)] < top - 80) continue;
          if (br.y[i] > bottom + 80) continue;
          lay(br.x[i], br.y[i], br.tx[i], br.ty[i], i * br.step, br.hold[i]);
        }
        at(br, to, tmp);
        lay(tmp[0], tmp[1], tmp[2], tmp[3], to, br.hold[Math.min(br.n - 1, Math.round(to / br.step))]);
      }
      runs[b * 2] = first / CORE_FLOATS;
      runs[b * 2 + 1] = (n - first) / CORE_FLOATS;
    }
    // The falls that stand apart from the route: each a ribbon straight down, swaying a little, thinning to its foot.
    falls.length = 0;
    for (const F of planned?.falls ?? []) {
      const first = n, len = F.to - F.from;
      if (F.to > top - 80 && F.from < bottom + 80 && len > 1) for (let j = 0; j <= FALL.steps; j++) {
        const k = j / FALL.steps, y = F.from + len * k, sway = FALL.sway * unit * Math.sin(y / (FALL.long * unit) + F.x) * k;
        const w = CORE_HALF * unit * F.wide * (1 - FALL.thin * k), x = F.x + sway;
        core[n++] = x - w; core[n++] = y; core[n++] = -CORE_HALF; core[n++] = (len * k) / unit; core[n++] = (len * (1 - k)) / unit;
        core[n++] = x + w; core[n++] = y; core[n++] = CORE_HALF; core[n++] = (len * k) / unit; core[n++] = (len * (1 - k)) / unit;
      }
      falls.push(first / CORE_FLOATS, (n - first) / CORE_FLOATS);
    }
  };

  // ---- sparks, forks and the hot point at each leading end
  const fillStreaks = (t: number): number => {
    if (!route || !sim) return 0;
    let n = 0;
    const u = unit, out = streaks;
    const vert = (x: number, y: number, across: number, amount: number, along: number) => {
      if (n + 5 > out.length) return;
      if (carried) { bend(x, y, moved); x = moved[0]; y = moved[1]; }
      out[n++] = x; out[n++] = y; out[n++] = across; out[n++] = amount; out[n++] = along;
    };
    const streak = (x0: number, y0: number, a0: number, w0: number, x1: number, y1: number, a1: number, w1: number) => {
      const dx = x1 - x0, dy = y1 - y0, l = Math.hypot(dx, dy) || 1, nx = (-dy / l) * 1.5, ny = (dx / l) * 1.5;
      vert(x0 - nx * w0, y0 - ny * w0, -1.5, a0, 0); vert(x0 + nx * w0, y0 + ny * w0, 1.5, a0, 0); vert(x1 - nx * w1, y1 - ny * w1, -1.5, a1, 0);
      vert(x1 - nx * w1, y1 - ny * w1, -1.5, a1, 0); vert(x0 + nx * w0, y0 + ny * w0, 1.5, a0, 0); vert(x1 + nx * w1, y1 + ny * w1, 1.5, a1, 0);
    };
    const round = (x: number, y: number, r: number, amount: number) => {
      const k = 1.6, e = r * k;
      vert(x - e, y - e, -k, amount, -k); vert(x + e, y - e, k, amount, -k); vert(x - e, y + e, -k, amount, k);
      vert(x - e, y + e, -k, amount, k); vert(x + e, y - e, k, amount, -k); vert(x + e, y + e, k, amount, k);
    };
    const p = sim.sparks;
    for (let i = 0; i < sim.sparkCount; i++) {
      const o = i * SPARK_FLOATS, age = Math.min(p[o + 4] + ahead, p[o + 5]) / p[o + 5], fine = p[o + 7] === 1;
      const x = p[o] + p[o + 2] * ahead, y = p[o + 1] + p[o + 3] * ahead;
      if (planned?.off?.(x, y)) continue;
      // It leaves pale, cools through hot and flame to ember, and goes out.
      const a = p[o + 6] * (1.9 * (1 - age) ** 1.7 + 0.04) * (fine ? 0.8 : 1);
      const sh = S.sparks.shutter * (fine ? 0.6 : 1);
      let tx = p[o + 2] * sh, ty = p[o + 3] * sh;
      const len = Math.hypot(tx, ty), least = 2.2 * u;
      if (len < least) { const k = least / (len || 1); tx *= k; ty *= k; }
      // A long fine streak that bends back along the way it has fallen, bright at its head and gone at its tail.
      const w = (fine ? 0.45 : 0.8) * u, sag = 0.5 * S.sparks.gravity * u * sh * sh;
      const hx = x - tx * 0.45, hy = y - ty * 0.45 + sag * 0.2;
      streak(x, y, a, w, hx, hy, a * 0.45, w * 0.7);
      streak(hx, hy, a * 0.45, w * 0.7, x - tx, y - ty + sag, 0, w * 0.25);
    }
    const f = sim.forks;
    for (let i = 0; i < sim.forkCount; i++) {
      const o = i * FORK_FLOATS, age = f[o + 4] / f[o + 5], seed = Math.floor(f[o + 6]);
      // A fork is one jagged line that thins to nothing, with a shorter one thrown off its side. It keeps its shape
      // for its short life and only dims.
      const strength = f[o + 7] * (1 - age) ** 1.2 * 8;
      const steps = S.arc.steps, each = f[o + 3] / steps;
      const draw = (x: number, y: number, angle: number, from: number, count: number, salt: number, gain: number) => {
        for (let j = from; j < from + count; j++) {
          const a = angle + (hash(j, seed, salt) - 0.5) * 1.5;
          const x1 = x + Math.cos(a) * each, y1 = y + Math.sin(a) * each;
          const k0 = 1 - (j / (from + count)) * 0.9, k1 = 1 - ((j + 1) / (from + count)) * 0.9;
          streak(x, y, strength * gain * k0, (0.16 + 0.55 * k0) * u, x1, y1, strength * gain * k1, (0.16 + 0.55 * k1) * u);
          // It splits as it goes, and each branch splits again, finer and fainter.
          if (salt < 30 && hash(j, seed, salt + 40) < (salt === 0 ? 0.55 : 0.3)) draw(x1, y1, angle + (hash(j, seed, salt + 9) < 0.5 ? -1 : 1) * (0.5 + 0.7 * hash(j, seed, salt + 5)), j + 1, salt === 0 ? 3 : 2, salt + 20 + j, gain * 0.55);
          x = x1; y = y1;
        }
      };
      draw(f[o], f[o + 1], f[o + 2], 0, steps, 0, 1);
    }
    // What a clear shard throws onto the page: needles of light that point away from the core, out past it, and
    // come and go as it turns.
    for (let i = 0; i < glints; i++) {
      const o = i * 6, a = glint[o + 4];
      if (a <= 0.02) continue;
      const x = glint[o], y = glint[o + 1], dx = glint[o + 2], dy = glint[o + 3], len = glint[o + 5];
      streak(x - dx * len, y - dy * len, 0, 0.2 * u, x, y, a, 0.5 * u);
      streak(x, y, a, 0.5 * u, x + dx * len * 1.6, y + dy * len * 1.6, 0, 0.2 * u);
    }
    // Where a leading end strikes something there is a flash, gone in a moment.
    for (let i = 0; i < route.landings.length; i++) {
      const L = route.landings[i];
      if (sim.head[L.side] < L.s) continue;
      // Where the stream glances off a post or off the side of a card it touches at one point, and that point burns
      // for as long as the stream is there: it is what shows the thing is turning it.
      if (L.kind === 'post' || L.kind === 'side') {
        const beat = still ? 0 : 0.2 * Math.sin(t * 11.7 + i * 1.9) * Math.sin(t * 6.3 + i);
        const x = L.x + Math.cos(L.face) * S.route.above * u, y = L.y + Math.sin(L.face) * S.route.above * u;
        round(x, y, 2.1 * u, 4.4 * (1 + beat));
        round(x, y, 5 * u, 0.8 * (1 + beat));
      }
      const struck = sim.hit[i] * Math.exp(-(sim.time - sim.hitAt[i]) / 0.14);
      if (struck <= 0.02) continue;
      // Struck in full, as on the bolt, a strike flashes brighter.
      const hard = !!L.full && !sim.plain[i];
      const flash = 3.2 * struck * (hard ? S.work.bolt.flash : 1), wide = (4 + 9 * struck) * u * (hard ? 1.25 : 1);
      if (L.face === UP) round(L.x, L.y - S.route.above * u, wide, flash);
      else round(L.x + Math.cos(L.face) * S.route.above * u, L.y + Math.sin(L.face) * S.route.above * u, wide, flash);
      // And under the hot point it throws a wider light, gone sooner, and a low one wider still that reaches what
      // stands near. Both are the stream's own light, so the cards, the stones and the ground take them as they take it.
      if (hard) {
        const K = S.work.strike, since = sim.time - sim.hitAt[i], x = L.x + Math.cos(L.face) * S.route.above * u, y = L.y + Math.sin(L.face) * S.route.above * u;
        const more = 3.2 * S.work.bolt.flash * K.flash[1] * sim.hit[i] * Math.exp(-since / K.flash[2]), low = K.reach[1] * sim.hit[i] * Math.exp(-since / K.reach[2]);
        if (more > 0.02) round(x, y, K.flash[0] * u, more);
        if (low > 0.02) round(x, y, K.reach[0] * u, low);
        // And rays: thin lines of light shot out from the point over the open side of what was struck, uneven in
        // their angles and their reaches, each strike with its own. They are out at once and thin away as they die.
        const lit = K.rays[3] * sim.hit[i] * Math.exp(-since / K.rays[2]);
        if (lit > 0.05) for (let k = 0, own = Math.round(sim.hitAt[i] / STREAM_STEP) % 997; k < K.rays[0]; k++) {
          const a = L.face + (((k + hash(k, own, 61)) / K.rays[0]) * 2 - 1) * 1.45;
          const len = K.rays[1] * u * (0.4 + 0.6 * hash(k, own, 67)) * Math.min(1, 0.4 + since / 0.03);
          streak(x, y, lit, K.rays[4] * u, x + Math.cos(a) * len, y + Math.sin(a) * len, 0, 0.2 * u);
        }
      }
    }
    // Each front has the head a leading end has: a fierce point, and its light spreading round it.
    for (const f of running) {
      if (!f.live) continue;
      at(route.branches[f.b], f.s, tmp);
      round(tmp[0], tmp[1], 4.4 * u, 12 * f.left * (1 + 0.15 * Math.sin(t * 31 + f.b)));
      round(tmp[0], tmp[1], 8 * u, 2 * f.left);
    }
    // Where a surge strikes a card there is no leading end to bring its fierce point, so the strike has its own.
    if (surging && opts.work) for (const e of opts.work.swap.strikes()) {
      const v = t - e.t, i = e.loose === 1 ? sides[e.side]?.hit[e.stop] : undefined;
      if (i === undefined || v < 0 || v > 0.4 || sim.hitAt[i] < e.t - 0.02) continue;
      const L = route.landings[i], k = S.change.flash[0] * Math.exp(-v / S.change.flash[1]);
      bend(L.x, L.y, tmp);
      round(tmp[0], tmp[1], 3 * u, 7.8 * k);
      round(tmp[0], tmp[1], 6 * u, 1.3 * k);
    }
    for (let b = 0; b < 2; b++) {
      if (b === 1 && (sim.head[1] <= route.split || sim.head[1] >= route.join[1])) continue;
      if (sim.mute?.(b, sim.head[b])) continue;
      at(route.branches[b], sim.head[b], tmp);
      // Where a front has just fused with it, it flashes.
      const e = sim.energy[b], beat = still ? 0 : 0.12 * Math.sin(t * 9.3 + b * 2.1) * Math.sin(t * 5.1 + b) + 2.4 * Math.exp(-Math.max(0, t - sim.endAt[b]) / 0.16);
      // A fierce point, no bigger than the core is wide. The glow round it is its own light spreading, not a ball.
      round(tmp[0], tmp[1], (2.4 + 0.9 * e) * u, 7.8 * (1 + beat));
      round(tmp[0], tmp[1], 6 * u, 1.3 * (1 + beat));
    }
    return n / STREAK_FLOATS;
  };

  // ---- shards: those riding the core, placed where the moment puts them, and those thrown loose
  const fillShards = (t: number, top: number, bottom: number, lx: number, ly: number, lz: number, led: number): number => {
    if (!route || !sim || !riders) return 0;
    const u = unit, K = S.shards, R = riders, sc = scratch;
    const reach2 = (K.turn * u) ** 2;
    let n = 0;
    const count = new Int32Array(LAYERS * KINDS);
    const place = (x: number, y: number, z: number, size: number, qx: number, qy: number, qz: number, qw: number, cx: number, cy: number, tx: number, ty: number, own: number, lit: number, clear: number, kind: number, thrown: number) => {
      if (planned?.off?.(x, y)) return;
      // Near the cursor a shard turns its face toward it, and flashes.
      const dx = lx - x, dy = ly - y, near = Math.exp(-(dx * dx + dy * dy) / reach2) * (0.3 + 0.7 * led);
      if (near > 0.02) {
        const nx = 2 * (qx * qz + qw * qy), ny = 2 * (qy * qz - qw * qx), nz = 1 - 2 * (qx * qx + qy * qy);
        const dl = Math.hypot(dx, dy, lz - z) || 1, k = near * K.face[look];
        let gx = nx + ((dx / dl) - nx) * k, gy = ny + ((dy / dl) - ny) * k, gz = nz + (((lz - z) / dl) - nz) * k;
        const gl = Math.hypot(gx, gy, gz) || 1;
        gx /= gl; gy /= gl; gz /= gl;
        // The shortest turn that takes its face from where it looks to where it should.
        const ax = ny * gz - nz * gy, ay = nz * gx - nx * gz, az = nx * gy - ny * gx, aw = 1 + nx * gx + ny * gy + nz * gz;
        const al = Math.hypot(ax, ay, az, aw) || 1;
        const rx = ax / al, ry = ay / al, rz = az / al, rw = aw / al;
        const ox = rw * qx + rx * qw + ry * qz - rz * qy, oy = rw * qy - rx * qz + ry * qw + rz * qx, oz = rw * qz + rx * qy - ry * qx + rz * qw, ow = rw * qw - rx * qx - ry * qy - rz * qz;
        qx = ox; qy = oy; qz = oz; qw = ow;
      }
      const o = n * INSTANCE_FLOATS;
      if (carried) { bend(cx, cy, moved); cx = moved[0]; cy = moved[1]; bend(x, y, moved); x = moved[0]; y = moved[1]; }
      sc[o] = x; sc[o + 1] = y; sc[o + 2] = z; sc[o + 3] = size * (1 + z * K.depth / u);
      sc[o + 4] = qx; sc[o + 5] = qy; sc[o + 6] = qz; sc[o + 7] = qw;
      sc[o + 8] = cx; sc[o + 9] = cy; sc[o + 10] = tx; sc[o + 11] = ty;
      sc[o + 12] = own; sc[o + 13] = lit; sc[o + 14] = thrown; sc[o + 15] = near;
      const key = (clear ? 2 : z < 0 ? 0 : 1) * KINDS + kind;
      keys[n++] = key;
      count[key]++;
    };

    const heads = [riddenAt(route.branches[0], sim.head[0]), riddenAt(route.branches[1], sim.head[1])];
    for (let i = 0; i < R.n; i++) {
      const o = i * RIDER, b = R.branch[i], br = route.branches[b], head = sim.head[b];
      const po = i * PROBE;
      if (probe && po + PROBE <= probe.length) probe.fill(0, po, po + PROBE);
      // Nothing takes a shard out of the stream between its start and the leading end. Fewer on an object comes
      // from how fast they ride there (route.ts), not from hiding any.
      const ridden = (R.f[o] * br.rideLen + t * K.flow * u * R.f[o + 1]) % br.rideLen, d = along(br, ridden);
      const lead = head - d;
      if (lead <= 0) continue;
      const fi = Math.min(br.n - 1.001, d / br.step), here = Math.floor(fi), part = fi - here;
      const mix = (a: Float32Array) => a[here] + (a[here + 1] - a[here]) * part;
      // By distance ridden, so it takes as long to grow where it rides faster.
      let grown = Math.min(1, (heads[b] - ridden) / (K.grow * u));
      if (route.dark) grown *= shownAt(d, false);
      // Nothing rides on under what stands in the bowl, nor behind the bowl's wall.
      if (gate && bowl && b === 0 && d < gate.to && d >= gate.enter + (1 - sim.level) * (bowl.deep - bowl.top)) grown = 0;
      if (planned?.quiet) grown *= planned.quiet(d);
      at(br, d, tmp);
      const hold = mix(br.hold);
      // A rider goes with the line: where a surge kinks it or it sags, the shards on it are carried with it.
      if (surging) { shove(b, d, tmp[2], tmp[3], hold, tmp[1]); tmp[0] += push[0]; tmp[1] += push[1]; }
      if (probe && po + PROBE <= probe.length) { probe[po + 3] = grown; probe[po + 5] = hold; probe[po + 8] = tmp[0]; probe[po + 9] = tmp[1]; }
      if (grown <= 0.02) continue;
      if (tmp[1] < top - 70 * u || tmp[1] > bottom + 70 * u) continue;
      const cx = tmp[0], cy = tmp[1], tx = br.fx ? mix(br.fx) : tmp[2], ty = br.fy ? mix(br.fy) : tmp[3];
      const e = sim.energy[b];
      // They gather and thin along the route in slow waves, so the stream has knots and open stretches. Along an
      // object there are no knots. The knots travel with the shards, so they go by distance ridden.
      const free = 0.5 + 0.5 * Math.sin(ridden / (K.clump * u) - t * 0.22 + 2 * Math.sin(ridden / (K.clump * 3.6 * u)));
      const wave = free + (0.5 - free) * mix(br.level);
      const wv = Math.max(0, Math.min(1, (K.wave[0] + (K.wave[1] - K.wave[0]) * wave - R.f[o + 16]) / 0.1 + 1));
      grown *= wv;
      if (probe && po + PROBE <= probe.length) probe[po + 4] = wv;
      if (grown <= 0.02) continue;
      // They go round the core, but quicker across its face than past its sides, so the core is never hidden for long.
      const turn = R.f[o + 3] + t * K.orbit + (d * TAU) / (K.wind * u) + 0.4 * Math.sin(t * R.f[o + 4] + R.f[o + 5]);
      const round = turn + K.aside * Math.sin(2 * turn);
      let far = R.f[o + 2] * (1 + K.spread * hold) * (1 + (K.flare + K.flareFast * e) * Math.exp(-lead / (K.flareOver * u)));
      // A front flings them wide as it passes, and they close in again behind it. It takes a moment to throw them:
      // thrown at once, each would jump.
      let flung = 0;
      for (const f of running) {
        // Only what the front has passed: above the bar it passed nothing.
        if (f.b === b && d < f.from) continue;
        const behind = f.b === b ? f.s - d : f.b === 0 && d >= route.join[b] && f.s >= route.join[0] ? f.s - route.join[0] - (d - route.join[b]) : -1;
        if (behind <= 0) continue;
        const q = behind / (f.v * S.change.fling[1]);
        // Less where the stream lies on something: there they have one side to go to, and would cross to it.
        if (q < 9) flung = Math.max(flung, S.change.fling[0] * f.left * (1 - 0.7 * hold) * q * Math.exp(1 - q));
      }
      far *= 1 + flung;
      // It swings out to one side of the core and then the other. With less room on one side than it would swing,
      // it swings out on the open side both times, and with a little less room, a little: its place never changes
      // at once, which turning it back off the nearest face of an object did at every corner.
      const swing = Math.sin(round), back = (Math.sqrt(swing * swing + K.round * K.round) - K.round) / (Math.sqrt(1 + K.round * K.round) - K.round);
      const body = R.f[o + 6] * 0.7, roomA = mix(br.roomA) - body, roomB = mix(br.roomB) - body;
      const shutA = Math.max(0, Math.min(1, 1 - roomA / far)), shutB = Math.max(0, Math.min(1, 1 - roomB / far));
      let side = far * swing;
      if (shutA > 0 && shutB > 0) {
        // Something on both sides, as between a post and a card. Kept off each as above, each of the two also held
        // inside the room the other side has, and the two weighed by how shut each side is. Choosing the more shut
        // side outright moved a shard across the core at once whenever the two changed places.
        const offA = (1 - shutA) * side + shutA * (Math.min(roomA, 0) - far * back), offB = (1 - shutB) * side - shutB * (Math.min(roomB, 0) - far * back);
        side = (shutA * (offA < 0 ? offA * (1 - shutB) : offA) + shutB * (offB > 0 ? offB * (1 - shutA) : offB)) / (shutA + shutB);
      } else if (shutA > 0) side = (1 - shutA) * side + shutA * (Math.min(roomA, 0) - far * back);
      else if (shutB > 0) side = (1 - shutB) * side - shutB * (Math.min(roomB, 0) - far * back);
      const z = far * Math.cos(round);
      const x = cx - ty * side, y = cy + tx * side;
      if (probe && po + PROBE <= probe.length) { probe[po] = x; probe[po + 1] = y; probe[po + 2] = grown; probe[po + 6] = shutA - shutB; probe[po + 7] = side; }
      const spin = R.f[o + 8] + t * R.f[o + 7], h = Math.sin(spin / 2), cw = Math.cos(spin / 2);
      // A larger clear shard near the core throws a sliver of light out past itself, on the far side from the core.
      if (R.clear[i] && R.f[o + 6] > 5.5 * u && glints < GLINTS && Math.abs(side) > 5 * u) {
        const flick = Math.sin(spin * 2.3 + R.f[o + 16] * 40) * Math.sin(spin * 1.1 + R.f[o + 3]);
        const amount = Math.max(0, flick - 0.25) * grown * 1.5 / (1 + Math.abs(side) / (26 * u));
        if (amount > 0.02) {
          const way = Math.sign(side), reach = (20 + 26 * R.f[o + 16]) * u;
          const g = glints++ * 6;
          glint[g] = x - ty * way * reach; glint[g + 1] = y + tx * way * reach; glint[g + 2] = -ty * way; glint[g + 3] = tx * way;
          glint[g + 4] = amount; glint[g + 5] = R.f[o + 6] * (0.5 + 0.5 * R.f[o + 16]);
        }
      }
      const ax = R.f[o + 9] * h, ay = R.f[o + 10] * h, az = R.f[o + 11] * h;
      const bx = R.f[o + 12], by = R.f[o + 13], bz = R.f[o + 14], bw = R.f[o + 15];
      place(x, y, z, R.f[o + 6] * grown,
        cw * bx + ax * bw + ay * bz - az * by, cw * by - ax * bz + ay * bw + az * bx, cw * bz + ax * by - ay * bx + az * bw, cw * bw - ax * bx - ay * by - az * bz,
        cx, cy, tx, ty, R.f[o + 16], 1, R.clear[i], R.kind[i], 0);
    }

    const p = sim.loose, sizes = S.sizes[look], loosest = sizes[0] * S.loose.least;
    for (let i = 0; i < sim.looseCount; i++) {
      const o = i * LOOSE_FLOATS, life = p[o + 14], age = Math.min(p[o + 13] + ahead, life);
      const x = p[o] + p[o + 3] * ahead, y = p[o + 1] + p[o + 4] * ahead;
      if (y < top - 60 || y > bottom + 60) continue;
      // Lit by the nearest stretch of core.
      let best = 1e12, bi = 0, bb = 0;
      for (let b = 0; b < 2; b++) {
        const br = route.branches[b], last = Math.min(br.n - 1, Math.floor((b === 1 ? Math.min(sim.head[1], route.join[1]) : sim.head[0]) / br.step));
        for (let k = b === 1 ? Math.floor(route.split / br.step) : 0; k <= last; k += 5) {
          const dx = br.x[k] - x, dy = br.y[k] - y, d2 = dx * dx + dy * dy;
          if (d2 < best) { best = d2; bi = k; bb = b; }
        }
      }
      const br = route.branches[bb];
      const size = Math.abs(p[o + 15]) * thrownShare(age, life);
      const own = sim.looseSeed[i];
      const clear = p[o + 15] < 0 ? 1 : 0;
      const kind = look === 'first' ? Math.floor(own * FIRST_KINDS) : facetKind((Math.abs(p[o + 15]) / u - loosest) / (sizes[1] - sizes[0]), own);
      let qx = p[o + 6], qy = p[o + 7], qz = p[o + 8], qw = p[o + 9];
      if (ahead > 0) {
        // Turned on by its spin, as a step turns it.
        const hx = p[o + 10] * ahead * 0.5, hy = p[o + 11] * ahead * 0.5, hz = p[o + 12] * ahead * 0.5;
        const nx = qx + hx * qw + hy * qz - hz * qy, ny = qy - hx * qz + hy * qw + hz * qx, nz = qz + hx * qy - hy * qx + hz * qw, nw = qw - hx * qx - hy * qy - hz * qz;
        const nl = Math.hypot(nx, ny, nz, nw) || 1;
        qx = nx / nl; qy = ny / nl; qz = nz / nl; qw = nw / nl;
      }
      place(x, y, p[o + 2] + p[o + 5] * ahead, size, qx, qy, qz, qw, br.x[bi], br.y[bi], br.tx[bi], br.ty[bi], own, 1, clear, kind, 1);
    }

    // Sort into the lots they are drawn in.
    let first = 0;
    const next = new Int32Array(LAYERS * KINDS);
    for (let k = 0; k < LAYERS * KINDS; k++) { lots[k * 2] = first; lots[k * 2 + 1] = count[k]; next[k] = first; first += count[k]; }
    for (let i = 0; i < n; i++) {
      const to = next[keys[i]]++ * INSTANCE_FLOATS, from = i * INSTANCE_FLOATS;
      for (let k = 0; k < INSTANCE_FLOATS; k++) shards[to + k] = sc[from + k];
    }
    return n;
  };

  // For checking: where each riding shard was drawn in the last frame and what took any of its size away. x, y, the
  // share of its size shown, the share the leading end leaves it, the share the knots leave it, how much the route
  // lies on an object there, how much an object shuts one side to it, how far out from the core it is, and the
  // point of the core it rides.
  const PROBE = 10;
  let probe: Float32Array | null = null;
  const runs: [number, number, number, number] = [0, 0, 0, 0];
  const falls: number[] = [];
  const ground: [number, number] = [0, 1];
  const neck: [number, number, number, number] = [0, 0, 0, 0];
  const GLINTS = 220;
  const glint = new Float32Array(GLINTS * 6);
  let glints = 0;
  // How far a frame's time stands past the last step run. A thrown piece is drawn that much further on.
  let ahead = 0;

  const frame = (t: number, dt: number) => {
    if (!renderer || !route || !sim || disposed) return;
    stepped = dt;
    // The page hangs the bowl, moves it or takes it away while the stream runs.
    const hangs = opts.bowl ? opts.bowl() : null;
    if (hangs !== bowl) { bowl = hangs; gate = hangs ? gateOf(hangs) : null; sim.hang(gate); }
    const began = performance.now();
    const top = clock.view.y - hostTop;
    // What a change of category is doing this frame: which cards show and where each surge is.
    Z = opts.work ? opts.work.swap.at(t) : null;
    surging = !!Z && Z.busy && !still;
    // The fronts that are running this frame: which side each is on, how far along it, how fast, and how much of it
    // a later press has left. One is gone once it has caught the stream's leading end, and the second side's at the
    // meeting, where it has become one with the first.
    running.length = 0;
    if (surging && Z && sim) for (const f of Z.fronts) {
      const A = sides[f.side];
      if (!A) continue;
      const s = A.bar + f.phase * (A.meet - A.bar);
      // One that is gone is kept, not live, for the shards it flung: they are still closing in behind where it was.
      running.push({ b: f.side, s, v: (A.meet - A.bar) / S.change.length, left: f.left, from: A.bar, live: !(f.side === 1 && f.phase > 1) && s < sim.head[f.side], age: f.phase * S.change.length });
    }
    // A pulse a page sent along the stream is a front too, on the one side there is.
    let pulsing = false;
    if (pulses.length && !still) {
      pulses = pulses.filter((p) => t - p.t0 < p.span + 1.2);
      for (const p of pulses) {
        const e = t - p.t0;
        if (e < 0) continue;
        const s = p.from + ((p.to - p.from) * e) / p.span;
        running.push({ b: 0, s: Math.min(s, p.to), v: (p.to - p.from) / p.span, left: 1, from: p.from, live: e <= p.span && s < sim.head[0] && (!route.dark || shownAt(s, true) > 0.5), age: e });
        pulsing = true;
      }
    }
    const canvasTop = Math.max(0, Math.min(rideEnd, top - rideMargin));
    canvas.style.transform = `translate3d(0,${canvasTop.toFixed(rideDigits)}px,0)`;
    const frozen = clock.isFrozen();
    const anchorLine = lineAt;
    let line = heldLine ?? anchorLine(top);
    if (opts.work && handed !== opts.work.swap.version()) {
      handed = opts.work.swap.version();
      sim.setEvents(opts.work.swap.strikes().flatMap((e) => { const i = sides[e.side]?.hit[e.stop]; return i === undefined ? [] : [{ t: e.t, i, hard: e.hard, loose: e.loose, yields: !S.change.surge }]; }));
      sim.setFronts(opts.work.swap.fronts().flatMap((f) => { const A = sides[f.side]; return A ? [{ side: f.side, t0: f.t0, until: f.cut, from: A.bar, meet: A.meet, span: S.change.length, goes: f.side === 0 }] : []; }));
      settled = '';
    }

    if (still) {
      sim.rest(line);
    } else if (frozen) {
      if (script) {
        // A scripted scroll, for filmstrips: the whole move is run again from its start, so any moment of it can be drawn.
        const at_ = (time: number) => { const k = Math.max(0, Math.min(1, (time - script!.t0) / (script!.t1 - script!.t0))); return script!.y0 + (script!.y1 - script!.y0) * k * k * (3 - 2 * k); };
        const key = `s:${t}:${handed}`;
        if (key !== settled) {
          settled = key;
          const from = script.t0 - 0.25;
          sim.settle(anchorLine(at_(from) - hostTop), from);
          let prev = anchorLine(at_(from) - hostTop);
          while (sim.time + STREAM_STEP <= t + 1e-9) {
            const l = anchorLine(at_(sim.time + STREAM_STEP) - hostTop);
            sim.step(l, (l - prev) / STREAM_STEP);
            prev = l;
          }
          scrollTo({ top: Math.round(at_(t)), left: 0, behavior: 'instant' });
        }
        line = anchorLine(at_(t) - hostTop);
      } else {
        const key = `${t}:${line.toFixed(1)}:${handed}`;
        if (key !== settled) { settled = key; sim.settle(line, t); }
      }
    } else {
      settled = '';
      if (t - sim.time > 0.3 || t < sim.time - STREAM_STEP) { sim.settle(line, t); reading = false; readPace = 0; }
      let pace = 0, bySteps = false;
      if (dt <= 0) {
        // Time has not moved on, so this is no scroll: what the page moved by is left out of the reading.
        readLine += line - lastLine;
        readAt += line - lastLine;
        readFrom += line - lastLine;
      } else {
        if (reading && Math.abs(lastLine - readLine) < 1e-6 && (dt >= S.head.read || (line === lastLine && readPace === 0))) reading = false;
        if (!reading && (dt >= S.head.read || line === lastLine)) pace = readPace = (line - lastLine) / dt;
        else {
          if (!reading) { reading = true; ends = 0; readT = t - dt; readLine = lastLine; }
          if (ends === 0 && Math.abs(t - readT - S.head.stretch) <= S.head.near) {
            readPace = (line - readLine) / (t - readT);
            readT = t;
            readLine = line;
          } else bySteps = true;
          pace = readPace;
        }
      }
      const ratio = devicePixelRatio || 1, off = (v: number) => Math.abs(v - Math.round(v)) > 0.05;
      if (ratio !== gridRatio) { gridRatio = ratio; grid = 0; }
      if (grid === 0 && off(clock.view.y * Math.min(1, ratio))) grid = 1;
      if (grid === 1 && off(clock.view.y * Math.max(1, ratio))) grid = 2;
      // How many steps of the scroll make a pixel of the page (0: the page stands on no step), and a place put on one.
      const per = grid === 2 ? 0 : grid === 1 ? Math.max(1, ratio) : Math.min(1, ratio);
      const onStep = (v: number) => (per ? line + Math.round((v - line) * per) / per : v);
      const before = sim.time;
      for (let k = 0; k < 12 && sim.time + STREAM_STEP <= t + 1e-9; k++) {
        const end = sim.time + STREAM_STEP;
        if (bySteps) {
          const part = Math.min(1, Math.max(0, (end - (t - dt)) / dt));
          const between = lastLine + (line - lastLine) * part;
          const to = onStep(between);
          if (end - readT >= S.head.stretch - 1e-9) {
            const span = end - readT, half = per ? 0.5 / per : 0;
            const straight = (to - readLine) / span, from = ends ? readFrom : readLine;
            ends += 1;
            readMean += Math.max(S.head.carry, 1 / ends) * (straight - readMean);
            const want = readAt + readMean * span, room = half * Math.min(1, (ends - 1) / S.head.room);
            if (Math.abs(want - between) > 2 * half) ends = 1;
            readAt = Math.min(Math.max(want, between - room), between + room);
            readFrom = Math.min(Math.max(onStep(readAt), Math.min(lastLine, line)), Math.max(lastLine, line));
            pace = readPace = (readFrom - from) / span;
            readT = end;
            readLine = to;
          } else {
            const soFar = (to - readLine) / S.head.stretch;
            if (Math.abs(soFar) > Math.abs(pace)) pace = soFar;
          }
        }
        sim.step(line, pace);
      }
      gather(before);
    }
    if (still || frozen) { reading = false; readPace = 0; }
    lastLine = line;
    planned?.after?.(t);

    const now = still ? STILL_TIME : t;
    // Sparks and thrown shards move in steps. Each is drawn where its own speed carries it by this frame's time, so a
    // screen that draws more often than the steps run shows it move in every frame. A frame on a step, a frozen
    // frame and a still draw it where the step left it.
    ahead = still || frozen ? 0 : Math.max(0, Math.min(STREAM_STEP, t - sim.time));
    if (ahead < 1e-9) ahead = 0;
    const L = lamp.get();
    const led = touch ? 1 : L.led;
    const lx = touch ? touch.x : L.px, ly = (touch ? touch.y : L.py + clock.view.y) - hostTop;
    const lz = 120 * unit;
    const stood = platesNow();
    if (planned?.rails && !base) { const rails = planned.rails(sinceOf); renderer.place([], [], rails, [], rails); }
    carried = bent.length > 0;
    const from = canvasTop, to = canvasTop + cssH;
    fillCore(from, to, runs);
    glints = 0;
    const drawn = fillShards(now, from, to, lx, ly, lz, led);
    const streakCount = fillStreaks(now);
    // The swell of light that runs with each surge, down from the bar and up from it.
    let swell: [Float32Array, Float32Array] | undefined;
    if (surging && Z) {
      swell = swells;
      const used = [0, 0];
      swells[0].fill(0); swells[1].fill(0);
      hush[0] = hush[1] = 0;
      // Behind each front the core burns pale for a stretch. A fainter one runs up from the bar toward the title
      // and dies before it reaches the word.
      for (const f of running) {
        if (!f.live || used[f.b] + 1 > SWELLS) continue;
        swells[f.b].set([f.s / unit, S.change.swell[0] * f.left, 2], used[f.b]++ * 3);
        hush[f.b] = Math.max(hush[f.b], S.change.hush[0] * f.left * Math.min(1, f.age / S.change.hush[1]));
      }
      for (const f of Z.fronts) {
        const A = sides[f.side];
        if (!A || f.phase > 1 || used[f.side] + 1 > SWELLS) continue;
        const up = A.bar - f.phase * (A.meet - A.bar);
        if (up > A.die) swells[f.side].set([up / unit, S.change.swell[0] * f.left * S.change.up * ((up - A.die) / (A.bar - A.die)), -1], used[f.side]++ * 3);
      }
      // A card's strike flares the line where it struck, both ways along it, for as long as the flash lasts.
      for (const e of opts.work!.swap.strikes()) {
        const v = now - e.t, A = sides[e.side], i = e.loose === 1 && A ? A.hit[e.stop] : undefined;
        if (i === undefined || v < 0 || v > 0.5 || used[e.side] + 2 > SWELLS || sim.hitAt[i] < e.t - 0.02) continue;
        const at_ = route.landings[i].s / unit, much = S.change.flash[2] * Math.exp(-v / S.change.flash[3]);
        swells[e.side].set([at_, much, 1, at_, much, -1], used[e.side] * 3);
        used[e.side] += 2;
      }
    }
    if (pulsing) {
      swell = swells;
      let used = 0;
      swells[0].fill(0); swells[1].fill(0);
      hush[0] = hush[1] = 0;
      for (const f of running) {
        if (!f.live || used + 1 > SWELLS) continue;
        swells[0].set([f.s / unit, S.change.swell[0] * f.left, 2], used++ * 3);
        hush[0] = Math.max(hush[0], S.change.hush[0] * 0.5 * Math.min(1, f.age / S.change.hush[1]));
      }
    }
    // Where the stream begins part way down its route, as it does under the hero's core, the page takes its light
    // only from there down, coming to the whole of it over a little way.
    const born = route.dark?.find((d) => d.source);
    if (born) { at(route.branches[0], born.to, tmp); ground[0] = tmp[1]; ground[1] = tmp[1] + S.hero.lit * unit; }
    // Under the hero's core the world's neck of light runs down to the row where the stream's ribbon begins. Over
    // that row the stream's own light is lifted off the neck's pale middle (the last pass), once the neck there
    // is whole: the world brings it up over the half second after the stream sets off, and its blunt end follows
    // the stream's leading end down. Nothing is lifted while the world is not there to draw it, which the page
    // says (neck): on a narrow screen the world is one picture, and it never is.
    neck[2] = 0;
    if (born?.core && cueAt('off') >= 0 && planned?.neck?.()) {
      // edge is the ribbon's first step: the lift ends over it, and takes nothing the ribbon draws. short is how far
      // that step is short of where the stream's heart has all its light, which at four widths in ten it is: the
      // ribbon's first rows are left as they are drawn there. The lift takes its width from the stream's color
      // where the heart has all its light (whole), as the canvas has it, so it comes on as that row comes up over
      // the canvas's foot.
      const br = route.branches[0], edge = firstStep(born, br.step) * br.step, short = Math.max(0, born.to + NECK.lit * unit - edge);
      const past = ((still ? br.len : sim.head[0]) - edge - short) / unit;
      at(br, edge + short, tmp);
      neck[3] = tmp[1];
      neck[2] = smooth((sinceOf('off') - NECK.after[0]) / (NECK.after[1] - NECK.after[0])) * smooth((past - NECK.past[0]) / (NECK.past[1] - NECK.past[0])) * smooth((canvasTop + cssH - tmp[1] - NECK.foot[0]) / (NECK.foot[1] - NECK.foot[0]));
      at(br, edge, tmp);
      neck[0] = tmp[0]; neck[1] = tmp[1];
    }
    const f: Frame = {
      view: [0, canvasTop, cssW, cssH], time: now, unit, lamp: [lx, ly, lz, 0.5 + 0.5 * led], energy: [sim.energy[0], sim.energy[1]], split: route.split / unit, end: route.join[1] / unit, from: born ? born.to / unit : 0, ground: born ? ground : undefined, neck: neck[2] > 0 ? neck : undefined, look, presence,
      core, coreRuns: runs, falls, streaks, streakCount, shards, lots, plates: stood, swell, hush: swell ? hush : undefined,
      pool: gate && bowl && sim.level > 0 ? { open: bowl.open, fill: [sim.level, bowl.deep, bowl.shrink, sim.energy[0]], entry: [bowl.x, sim.feed, bowl.top], time: now } : undefined,
      // A lit face is never quite steady: it breathes a little, as coals do. It flares as a surge passes its stone.
      lit: stones.map((i, k) => sim!.on[i] * (still ? 1 : 0.92 + 0.08 * Math.sin(now * 2.3 + i) * Math.sin(now * 1.1 + i * 1.7)) * (Z ? Math.sqrt(1 + S.change.flare * Z.stone[k ? 1 : 0]) : 1)),
    };
    renderer.draw(f);
    // The button stands where the two sides meet, and is lit from there once they have.
    if (buttonPlate) {
      const meet = route.landings[route.landings.length - 1];
      const near = Math.max(0, Math.min(1, (sim.head[0] - meet.s + 150 * unit) / (150 * unit)));
      // It takes the light again as a surge arrives under it.
      plates.setStream(buttonPlate, meet.x, meet.y + hostTop - clock.view.y, still ? Math.round(near) * 0.3 : near * (0.3 + (Z ? S.change.button * Z.met : 0)));
    }
    spent += (performance.now() - began - spent) * 0.1;
    stats.streamMs = spent;
    stats.streamShards = drawn;
    stats.streamSparks = sim.sparkCount;
    stats.streamLoose = sim.looseCount;
    writeKnocks();
    tell();
  };

  // A finger or a pen puts the light where it touches and leaves it there. A mouse hands it back to the lamp.
  const point = (e: PointerEvent) => { touch = e.pointerType === 'mouse' ? null : { x: e.pageX, y: e.pageY }; };
  addEventListener('pointerdown', point, { passive: true });
  addEventListener('pointermove', point, { passive: true });

  let offFrame = () => {};
  let offTier = () => {};
  // A plan that cannot be made says so, and the page shows what it has without the stream.
  const plan = () => { try { build(); } catch (e) { console.error(e); host.dataset.stream = 'off'; } };
  const resized = new ResizeObserver(plan);
  const ready = registry.track(document.fonts.ready.then(() => document.fonts.load((opts.title && getComputedStyle(opts.title).font) || '600 16px Sora')).catch(() => undefined).then(() => {
    if (disposed) return;
    build();
    offFrame = clock.onFrame(frame);
    offTier = tiers.subscribe(plan);
    resized.observe(host);
    resized.observe(canvas);
  }).catch((e: unknown) => {
    // A stream that cannot start says so, and the page shows what it has without it.
    console.error(e);
    host.dataset.stream = 'off';
  }));
  void ready;

  registry.tool('streamCues', () => route?.cues?.map((c, i) => ({ name: c.name, s: c.s, over: c.over, since: sim?.since[i] ?? 0 })) ?? []);
  registry.tool('streamState', () => ({ on: host.dataset.stream, look, unit, shards: stats.streamShards, sparks: sim?.sparkCount ?? 0, loose: sim?.looseCount ?? 0, head: sim ? [sim.head[0], sim.head[1]] : [], energy: sim ? [sim.energy[0], sim.energy[1]] : [], riders: riders?.n ?? 0, boxes: route?.boxes ?? [], landings: route?.landings.map((L) => ({ kind: L.kind, side: L.side, s: L.s, x: L.x, y: L.y })) ?? [], posts: route?.posts ?? [], rails: route?.rails ?? [], split: route?.split ?? 0, join: route ? route.join.map((j) => (j < Infinity ? j : -1)) : [], stops: sides.map((a) => (a ? { bar: a.bar, top: a.top, lip: a.lip, stone: a.stone, side: a.side, rail: a.rail, meet: a.meet, die: a.die } : null)), rows }));
  // The route itself: how far apart its points are, and each side's points as x and y, for measuring how the stream
  // comes to a thing and leaves it.
  registry.tool('streamRoute', () => ({ step: route?.branches[0].step ?? 0, sides: route ? route.branches.map((b) => Array.from({ length: b.n * 2 }, (_, i) => (i % 2 ? b.y[i >> 1] : b.x[i >> 1]))) : [] }));
  // How many shards the last frame drew inside a rectangle of the page, how many of those were thrown loose, and how
  // much of the route runs through it.
  registry.tool('streamCount', (l: number, t: number, r: number, b: number) => {
    let riding = 0, loose = 0, length = 0;
    if (route && sim) for (let k = 0; k < 2; k++) {
      const br = route.branches[k], last = Math.min(br.n - 1, Math.floor((k === 1 ? Math.min(sim.head[1], route.join[1]) : sim.head[0]) / br.step));
      for (let i = k === 1 ? Math.ceil(route.split / br.step) : 0; i <= last; i++) if (br.x[i] >= l && br.x[i] <= r && br.y[i] >= t && br.y[i] <= b) length += br.step;
    }
    for (let i = 0; i < stats.streamShards; i++) {
      const o = i * INSTANCE_FLOATS, x = shards[o], y = shards[o + 1];
      if (x < l || x > r || y < t || y > b || shards[o + 3] < 0.5) continue;
      if (shards[o + 14] > 0.5) loose++; else riding++;
    }
    return { riding, loose, length };
  });
  // Every shard the last frame drew inside a rectangle of the page: x, y, whether it was thrown, and how far it is
  // from the core it belongs to.
  registry.tool('streamList', (l: number, t: number, r: number, b: number) => {
    const out: number[] = [];
    for (let i = 0; i < stats.streamShards; i++) {
      const o = i * INSTANCE_FLOATS, x = shards[o], y = shards[o + 1];
      if (x < l || x > r || y < t || y > b || shards[o + 3] < 0.5) continue;
      out.push(x, y, shards[o + 14], Math.hypot(x - shards[o + 8], y - shards[o + 9]));
    }
    return out;
  });
  // streamProbe(true) starts keeping a record of every riding shard, and streamRiders(left, top, right, bottom) gives
  // the record of those whose point of the core is inside a rectangle: its number, then the fields of the record.
  registry.tool('streamProbe', (on: boolean) => { probe = on && riders ? new Float32Array(riders.n * PROBE) : null; });
  registry.tool('streamRiders', (l: number, t: number, r: number, b: number) => {
    const out: number[] = [];
    if (probe) for (let i = 0; i * PROBE < probe.length; i++) {
      const o = i * PROBE, x = probe[o + 8], y = probe[o + 9];
      if (x < l || x > r || y < t || y > b || (x === 0 && y === 0)) continue;
      out.push(i);
      for (let k = 0; k < PROBE; k++) out.push(probe[o + k]);
    }
    return out;
  });
  // Every thrown shard as its own number, x and y, so a script can follow each one from frame to frame. Asked for
  // sizes, each is followed by the share of its full size it is drawn at.
  registry.tool('streamThrown', (sizes?: boolean) => {
    const out: number[] = [];
    if (sim) for (let i = 0; i < sim.looseCount; i++) {
      const o = i * LOOSE_FLOATS, age = sim.loose[o + 13], life = sim.loose[o + 14];
      out.push(sim.looseSeed[i], sim.loose[o], sim.loose[o + 1]);
      if (sizes) out.push(thrownShare(age, life));
    }
    return out;
  });
  // streamHits() lists each landing with when it was last struck and how hard, for timing a surge.
  registry.tool('streamHits', () => (route && sim ? route.landings.map((L, i) => ({ kind: L.kind, side: L.side, at: sim!.hitAt[i], hard: sim!.hit[i] })) : []));
  // streamPlan() plans the route again from where things are on the page now. streamSharp(n) lets the canvas draw
  // at up to n device pixels to a CSS pixel, for a close still, and streamSharp() puts the budget back.
  registry.tool('streamPlan', () => { version++; plan(); });
  registry.tool('streamSharp', (n?: number) => { sharp = n ?? 0; version++; plan(); });
  // streamWake(place, amount, x, y) holds the pointer's band part way across the card in a place, for a still: how
  // far across, 0 to 1, and where the pointer came onto the card, as shares of its width and height.
  // streamWake(place) lets it go.
  registry.tool('streamWake', (place: number, a?: number, x = 0.5, y = 0) => { if (a === undefined) holds.delete(place); else holds.set(place, { a, x, y }); settled = ''; });
  // streamPlay(fromScroll, toScroll, fromTime, toTime) scripts a scroll for frozen frames. streamPlay() ends it.
  registry.tool('streamPlay', (y0?: number, y1?: number, t0?: number, t1?: number) => {
    script = y0 === undefined || y1 === undefined ? null : { y0, y1, t0: t0 ?? 1, t1: t1 ?? 2 };
    settled = '';
  });

  const landingAt = (name: string) => route?.landings.findIndex((L) => L.name === name) ?? -1;
  return {
    setLook(next: Look) {
      if (next === look || disposed) return;
      look = next;
      populate();
      if (!still) sim?.settle(lastLine, clock.now());
    },
    since: sinceOf,
    follow(name, seconds) { const i = cueAt(name); if (i >= 0) route!.cues![i].over = seconds; },
    struck(name) {
      const i = landingAt(name);
      if (i < 0 || !sim) return { on: 0, at: -100, hard: 0 };
      return { on: still ? (sim.head[0] >= route!.landings[i].s ? 1 : 0) : sim.on[i], at: sim.hitAt[i], hard: sim.hit[i] };
    },
    reached(name) { const i = cueAt(name); return i < 0 ? 0 : route!.cues![i].s; },
    head() { return sim && !still ? sim.head[0] : route?.branches[0].len ?? 0; },
    level() { return sim ? sim.level : 0; },
    nearest(x, y, from = 0) {
      const br = route?.branches[0];
      if (!br) return 0;
      let best = Infinity, s = from;
      for (let i = Math.round(from / br.step); i < br.n; i++) { const d = Math.hypot(br.x[i] - x, br.y[i] - y); if (d < best) { best = d; s = i * br.step; } }
      return s;
    },
    pulse(from, to, seconds) {
      if (!sim || still || !route) return;
      const t0 = clock.now();
      pulses.push({ t0, from, to, span: seconds });
      sim.setFronts(pulses.map((p) => ({ side: 0, t0: p.t0, until: p.t0 + p.span, from: p.from, meet: p.to, span: p.span, goes: false })));
    },
    strike(name, hard) {
      const i = landingAt(name);
      if (i >= 0 && sim && !still) sim.setEvents([{ t: clock.now() + STREAM_STEP, i, hard, loose: 1 }]);
    },
    replan() { version++; plan(); },
    runs: () => !!sim && !still && !!renderer?.ok,
    dispose() {
      disposed = true;
      unknock();
      offFrame();
      offTier();
      resized.disconnect();
      removeEventListener('pointerdown', point);
      removeEventListener('pointermove', point);
      renderer?.dispose();
      renderer = null;
      titleKept.map = null;
      canvas.remove();
      delete host.dataset.stream;
    },
  };
}
