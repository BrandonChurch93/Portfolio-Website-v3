import { WAKE } from '../metal/wake';
import { STREAM, STREAM_STEP, type StreamBudget } from './config';
import { hash } from './rand';
import { at, railFrame, reachFor, UP, type Landing, type Rail, type Route } from './route';

// Everything in the stream that moves by its own weight: the two leading ends, the sparks, the shards thrown loose at
// a landing, and the forks of arc. It only ever moves in fixed steps, and every random choice is a hash of a counter,
// so settle() followed by the same steps always gives the same frame.

const S = STREAM;
const tmp = new Float32Array(4);
const SPARK = 8;   // x, y, vx, vy, age, life, heat, kind (0 a spark, 1 a fine one, 2 one that has burst)
const LOOSE = 18;  // x, y, z, vx, vy, vz, qx, qy, qz, qw, wx, wy, wz, age, life, size (negative for a clear one), 1 if the flow will carry it and 2 once it does, the height it was thrown from
const FORK = 8;    // x, y, angle, reach, age, life, seed, strength
// A count spread across the whole range of numbers before it is hashed. Hashed as they stand, counts that follow one
// another gave gaps that were nearly even and shards that mostly went the same way.
const scatter = (n: number) => Math.imul(n + 1, 0x9e3779b1) >>> 8;
// Emitters. 0 and 1 are the sparks of each leading end, 2 the sparks along the core, 7 and 8 the forks of arc at the
// leading ends. Each landing has three: its sparks, the shards it throws, and its forks. The first two landings keep
// the numbers the test shot gave them (3 and 4, 5 and 6, 9 and 10), so the test shot draws what it always drew.
const SPARKS = 0, SHARDS = 1, FORKS = 2;

// A front of a surge on one side: when it leaves from, how far along the side the meeting is and how long it takes
// to get there, when it is cut off, and whether it goes on past the meeting.
export interface SimFront { side: number; t0: number; until: number; from: number; meet: number; span: number; goes: boolean }
const emitter = (landing: number, what: number) => (landing < 2 ? [3, 5, 9][what] + landing : 11 + (landing - 2) * 3 + what);

// A bowl on the one stream's way, which it pours into and leaves by the foot (src/stream/stream.ts makes this
// from what the page says of the bowl). Along the first side: enter, where the stream goes under the surface of a
// full bowl; at, where the leading end waits out of sight while the bowl fills; to, the bowl's foot. Lines of
// the page: from, the line at which the bowl begins to fill; brim, at which it is full; line, at which it is let
// go, a little more of the scroll after that. pace: how fast the end makes the run from `at` to the foot, out of
// sight, once the bowl is let go. rise: the fewest seconds the whole rise takes, however fast the page is
// scrolled. on: the seconds over which the stream falling in is taken up and let go.
export interface Gate { enter: number; at: number; to: number; from: number; brim: number; line: number; pace: number; rise: number; on: number }

// A bowl on the stream's way, in pixels of the page as the stream's host has them. x: the column the stream falls
// down. open: the bowl's opening as it is seen, its middle, half its width and half its height. top, deep: how far
// under the opening's middle what stands in the bowl is when the bowl is full, and when it is empty. shrink: how
// much narrower it is when empty. hide: the row behind the bowl's wall the leading end waits at while the bowl
// fills. foot: the row the stream leaves the bowl's foot at.
export interface Bowl { x: number; open: [number, number, number, number]; top: number; deep: number; shrink: number; hide: number; foot: number }

// The bowl on the stream's way as the simulation is told of it: where along the first side the stream meets what
// stands in a full bowl, where its leading end waits behind the bowl's wall, and where it leaves the bowl's foot;
// the lines of the page the bowl begins to fill at, is full at, and is let go at, a little more of the scroll
// after it is full; and how fast the end makes up the hidden run once it is let go. Nothing, where the stream does
// not fall down the bowl's column. unit: the stream's unit, px. tall: the window's height, px.
export function gateOf(route: Route, B: Bowl, unit: number, tall: number): Gate | null {
  const br = route.branches[0], P = S.work.pool;
  const first = Number.isFinite(route.join[0]) ? Math.max(1, Math.floor(route.join[0] / br.step)) : 1;
  const sAt = (row: number): number => {
    for (let i = first; i < br.n; i++) {
      if (br.y[i] >= row && br.y[i - 1] < row && Math.abs(br.x[i] - B.x) <= P.near * unit) return (i - 1 + (row - br.y[i - 1]) / (br.y[i] - br.y[i - 1])) * br.step;
    }
    return -1;
  };
  const lineOf = (s: number): number => { const f = Math.max(0, Math.min(br.n - 1.001, s / br.step)), i = Math.floor(f); return br.floor[i] + (br.floor[i + 1] - br.floor[i]) * (f - i); };
  const enter = sAt(B.open[1] + B.top), wait = sAt(B.hide), to = sAt(B.foot);
  if (!(enter >= 0 && wait > enter && to > wait)) return null;
  const from = lineOf(enter), brim = lineOf(to);
  if (!(brim > from)) return null;
  return { enter, at: wait, to, from, brim, line: brim + Math.min(P.wait * unit, P.most * tall), pace: (to - wait) / P.pace, rise: P.rise, on: P.on };
}

export class StreamSim {
  time = 0;
  readonly head = [0, 0];
  readonly speed = [0, 0];
  readonly energy = [0, 0];
  readonly sparks: Float32Array;
  readonly loose: Float32Array;
  readonly forks: Float32Array;
  readonly looseSeed: Float32Array;
  // When each landing was last struck by a leading end, and how hard.
  readonly hitAt: Float64Array;
  // 1 where a landing's last strike was its own contact's and no more (burst).
  readonly plain: Uint8Array;
  readonly hit: Float32Array;
  // How long the stream has been on each landing, as a warmth from 0 to 1 that comes up when a leading end reaches
  // it and dies away once the stream has drawn back.
  readonly on: Float32Array;
  // How far the band of light has crossed whatever stands at each landing, 0 to 1: it sets out when a leading
  // end reaches the landing and runs back when the stream draws back above it.
  readonly wake: Float32Array;
  // How long the leading end has been past each of the route's cues, in seconds, up to as long as the cue is
  // followed for. It runs back down once the stream has drawn back above the cue, so what the stream brought on
  // goes away again the way it came.
  readonly since: Float32Array;
  sparkCount = 0;
  looseCount = 0;
  forkCount = 0;
  private pace = 0;
  private readonly phase: Float64Array;
  private readonly count: Int32Array;
  readonly maxForks: number;
  // When each landing next throws its single shard at rest, and which one it is.
  private readonly nextAt: Float64Array;
  private readonly nextN: Int32Array;
  // Every straight solid on the page, the rails first, and each one's own directions.
  private readonly bars: Rail[];
  private readonly frames: ReturnType<typeof railFrame>[];
  private events: { t: number; i: number; hard: number; loose: number; yields?: boolean }[] = [];
  private fronts: SimFront[] = [];
  // When a front last fused with each side's leading end, and when the two sides' fronts last met.
  readonly endAt = [-100, -100];
  metAt = -100;
  private next = 0;
  // Which sparks ([0]) and which shards ([1]) in the air a strike that yields threw (setEvents): a mark beside
  // each, moved as it is moved, and a fine spark has its parent's. Whether such a strike is throwing now, and
  // until when what one threw can still be in the air.
  private readonly told: [Uint8Array, Uint8Array];
  private telling = 0;
  private toldUntil = -100;
  // While the sparks are moved, those from the first of these up to the second are not in their places.
  private readonly unplaced = [0, 0];
  // Says where along a side nothing is thrown: a stretch the stream runs unseen, where sparks would show it.
  mute: ((side: number, s: number) => boolean) | null = null;
  // The bowl on the way, if one hangs there. level: how full it is, 0 to 1. feed: how much of the stream falls
  // into it now, 0 to 1. tapped: whether it has been let go, so the stream leaves by its foot.
  gate: Gate | null = null;
  level = 0;
  feed = 0;
  tapped = false;

  constructor(private route: Route, private budget: StreamBudget, private seed: number, private sizes: [number, number]) {
    const landings = route.landings.length, emitters = Math.max(16, emitter(landings, 0));
    this.sparks = new Float32Array(budget.sparks * SPARK);
    this.loose = new Float32Array(budget.loose * LOOSE);
    this.looseSeed = new Float32Array(budget.loose);
    this.told = [new Uint8Array(budget.sparks), new Uint8Array(budget.loose)];
    this.maxForks = 40 + 4 * Math.max(0, landings - 2);
    this.forks = new Float32Array(this.maxForks * FORK);
    this.hitAt = new Float64Array(landings).fill(-100);
    this.plain = new Uint8Array(landings);
    this.hit = new Float32Array(landings);
    this.on = new Float32Array(landings);
    this.wake = new Float32Array(landings);
    this.since = new Float32Array(route.cues?.length ?? 0);
    this.phase = new Float64Array(emitters);
    this.count = new Int32Array(emitters);
    this.nextAt = new Float64Array(landings);
    this.nextN = new Int32Array(landings);
    this.bars = [...route.rails, ...route.fins];
    this.frames = this.bars.map(railFrame);
  }

  // Whether the second side's leading end is its own: past the parting, and not yet where the two sides meet again.
  private own(): boolean {
    return this.head[1] > this.route.split && this.head[1] < this.route.join[1];
  }

  // Past where the sides meet they are one stream, and the second side's end is kept exactly on the first's.
  private joined(): void {
    const [a, b] = this.route.join;
    if (this.head[0] <= a) return;
    this.head[1] = Math.min(this.route.branches[1].len, b + (this.head[0] - a));
    this.speed[1] = this.speed[0];
    this.energy[1] = this.energy[0];
  }

  // Where a side's leading end is asked to be for this line of the page: where the scroll puts it (reachFor), but
  // for a bowl on the way. There the end waits out of sight while the bowl fills and for a little more of the
  // scroll after it is full, and only then goes on to where the scroll puts it. Drawn back above its waiting
  // place it waits again the next time down. With no bowl this is reachFor, to the bit.
  private reach(b: number, line: number): number {
    const want = reachFor(this.route.branches[b], line), G = this.gate;
    if (!G) return want;
    const off = b === 0 ? 0 : this.route.join[1] - this.route.join[0];
    if (!Number.isFinite(off)) return want;
    if (want <= G.at + off) { if (b === 0) this.tapped = false; return want; }
    if (b === 0 && !this.tapped && line >= G.line && this.level >= 1) this.tapped = true;
    return this.tapped ? want : G.at + off;
  }

  // How full the bowl is asked to be for this line of the page, once the stream falls into it.
  private fill(line: number): number {
    const G = this.gate;
    return G && this.head[0] >= G.enter ? Math.max(0, Math.min(1, (line - G.from) / (G.brim - G.from))) : 0;
  }

  // The bowl as a page scrolled to this line leaves it, at once: for settle() and rest(), before the leading ends
  // are put where they belong. The bowl is let go if the page is scrolled past the line it is let go at.
  private poured(line: number): void {
    const G = this.gate;
    this.tapped = !!G && line >= G.line;
    this.level = G ? Math.max(0, Math.min(1, (line - G.from) / (G.brim - G.from))) : 0;
    this.feed = G && line >= G.from ? 1 : 0;
  }

  // A bowl that only moved keeps what is in it. Its pictures can first arrive after the leading end has
  // crossed the opening. Catch it behind the bronze then, but never pull it back from a later landing or
  // make someone already past the bowl wait for it to fill off screen.
  hang(gate: Gate | null, inView = false): void {
    const had = !!this.gate;
    this.gate = gate;
    if (!gate) { this.level = this.feed = 0; this.tapped = false; return; }
    if (had) return;
    if (inView && this.head[0] > gate.at && !this.route.landings.some((l) => l.side === 0 && l.s >= gate.to && l.s <= this.head[0])) {
      this.head[0] = gate.at;
      this.speed[0] = 0;
      this.joined();
    }
    this.level = this.feed = this.head[0] >= gate.to ? 1 : 0;
    this.tapped = this.head[0] > gate.at;
  }

  // After a missed frame the usual warm-up puts everything at its final height. While the opening is
  // on screen, keep the rise and the hidden run to the spout instead. Leave one frame's ordinary budget
  // of steps to run, not an unbounded replay of the pause. Still frames and a restored page use settle.
  afterGap(line: number, t: number, inView: boolean): void {
    const g = this.gate;
    if (!g || !inView || t < this.time || line < g.from || (this.tapped && this.head[0] >= g.to)) {
      this.settle(line, t);
      return;
    }
    const from = t - 12 * STREAM_STEP;
    if (this.head[0] < g.enter - 1) this.settle(g.from, from);
    else this.time = from;
  }

  private rnd(emitter: number, k: number, j: number): number {
    return hash(this.seed * 977 + emitter * 31 + j, k, emitter);
  }

  // How many times an emitter fires this step, and the counter of the first: a steady rate becomes whole events
  // tied to the clock, so two frozen frames a moment apart show the same events.
  private due(emitter: number, rate: number): number {
    const before = Math.floor(this.phase[emitter]);
    this.phase[emitter] += rate * STREAM_STEP;
    return Math.floor(this.phase[emitter]) - before;
  }

  // The leading ends at rest where a page scrolled to this line leaves them, with everything that flies run forward
  // from nothing so that it is in the air at time t.
  settle(line: number, t: number): void {
    const from = Math.floor((t - S.warmSeconds) / STREAM_STEP) * STREAM_STEP;
    this.time = from;
    this.next = this.events.findIndex((e) => e.t > from);
    if (this.next < 0) this.next = this.events.length;
    this.pace = 0;
    this.sparkCount = this.looseCount = this.forkCount = 0;
    this.poured(line);
    for (let b = 0; b < 2; b++) {
      this.head[b] = this.reach(b, line);
      this.speed[b] = 0;
      this.energy[b] = 0;
    }
    this.joined();
    this.phase.fill(0);
    this.count.fill(0);
    this.hitAt.fill(-100);
    this.endAt[0] = this.endAt[1] = this.metAt = -100;
    this.route.landings.forEach((L, i) => { this.on[i] = this.wake[i] = this.head[L.side] >= L.s ? 1 : 0; });
    this.route.cues?.forEach((c, k) => { this.since[k] = this.head[0] >= c.s ? c.over : 0; });
    const rates = this.rates(0, 0);
    for (let e = 0; e < rates.length; e++) { this.phase[e] = rates[e] * from; this.count[e] = Math.floor(this.phase[e]); }
    for (let i = 0; i < this.route.landings.length; i++) {
      let n = 0, at = this.gap(i, 0) * (i < 2 ? 0.3 + 0.5 * i : 0.1 + 0.9 * hash(i, 41, this.seed));
      while (at <= from) at += this.gap(i, ++n);
      this.nextN[i] = n;
      this.nextAt[i] = at;
    }
    while (this.time + STREAM_STEP <= t + 1e-9) this.step(line, 0);
  }

  // For a still that only follows the scroll: the leading ends where the scroll puts them, and nothing in the air.
  rest(line: number): void {
    this.poured(line);
    for (let b = 0; b < 2; b++) {
      this.head[b] = this.reach(b, line);
      this.speed[b] = 0;
      this.energy[b] = 0;
    }
    this.joined();
    this.sparkCount = this.looseCount = this.forkCount = 0;
    this.route.landings.forEach((L, i) => { this.on[i] = this.wake[i] = this.head[L.side] >= L.s ? 1 : 0; });
    this.route.cues?.forEach((c, k) => { this.since[k] = this.head[0] >= c.s ? c.over : 0; });
    // A still keeps a crackle of arc at each leading end, always the same one: but none where the stream runs
    // unseen (mute), as none is thrown there in motion (rates()).
    for (let b = 0; b < 2; b++) {
      if (b === 1 && !this.own()) continue;
      if (this.mute?.(b, this.head[b])) continue;
      for (let k = 0; k < 7; k++) this.headFork(b, 7 + b, k);
    }
    for (let i = 0; i < this.forkCount; i++) { this.forks[i * FORK + 4] = 0.3; this.forks[i * FORK + 5] = 1; }
  }

  // How often each emitter fires, each second. The shards a landing throws have no steady rate: see now().
  private rates(e0: number, e1: number): number[] {
    const K = S.sparks, u = this.route.unit;
    const lit = (this.head[0] + Math.max(0, Math.min(this.head[1], this.route.join[1]) - this.route.split)) / (1000 * u);
    const one = this.own() ? 1 : 0;
    const out = new Array<number>(this.phase.length).fill(0);
    const seen = [this.mute?.(0, this.head[0]) ? 0 : 1, this.mute?.(1, this.head[1]) ? 0 : 1];
    out[0] = seen[0] * (K.rest + K.fast * e0 ** 1.4);
    out[1] = seen[1] * one * (K.rest + K.fast * e1 ** 1.4);
    out[2] = K.along * lit;
    out[7] = seen[0] * (S.arc.rate + S.arc.rateFast * e0);
    out[8] = seen[1] * one * (S.arc.rate + S.arc.rateFast * e1);
    this.route.landings.forEach((L, i) => {
      const reached = this.head[L.side] >= L.s ? 1 : 0;
      out[emitter(i, SPARKS)] = reached * K.landing * L.glow;
      out[emitter(i, FORKS)] = reached * L.arc;
    });
    return out;
  }

  step(line: number, pace: number): void {
    const dt = STREAM_STEP, H = S.head, F = S.change, u = this.route.unit, G = this.gate;
    this.time += dt;
    this.pace = Math.max(Math.abs(pace), this.pace * Math.exp(-dt / H.hold));
    const was = [this.head[0], this.head[1]];
    for (let b = 0; b < 2; b++) {
      const br = this.route.branches[b];
      const err = this.reach(b, line) - this.head[b];
      // It goes down the page no faster than the page was scrolled. Across the page, along the title or the card,
      // it may go faster, or it would be left behind by a scroll that has no sideways part to it.
      at(br, this.head[b], tmp);
      let lim = Math.min(H.most * u, Math.max(H.creep * u, this.pace)) / Math.max(Math.abs(tmp[3]), H.across);
      // Along a run it is thrown down it keeps a pace of its own, however slowly the page is scrolled.
      if (br.haste) lim = Math.max(lim, br.haste[Math.min(br.n - 1, Math.round(this.head[b] / br.step))]);
      // And from where it waited in a bowl to the bowl's foot, out of sight, once the bowl is let go.
      if (G && this.tapped) { const s = this.head[b] - (b === 0 ? 0 : this.route.join[1] - this.route.join[0]); if (s >= G.at - 0.5 && s < G.to) lim = Math.max(lim, G.pace); }
      const goal = Math.max(-lim, Math.min(lim, err * H.follow));
      this.speed[b] += (goal - this.speed[b]) * (1 - Math.exp(-H.quick * dt));
      let move = this.speed[b] * dt;
      if (Math.abs(move) > Math.abs(err)) { move = err; this.speed[b] *= 0.5; }
      this.head[b] = Math.max(0, Math.min(br.len, this.head[b] + move));
      // A front that has just fused with the end gives it its energy for a moment, as a fast scroll would.
      const given = this.time - this.endAt[b] < F.given[1] ? F.given[0] : 0;
      const want = Math.max(given, Math.min(1.5, Math.max(0, this.speed[b]) / (H.pace * u)));
      this.energy[b] += (want - this.energy[b]) * (1 - Math.exp(-(want > this.energy[b] ? H.rise : H.fall) * dt));
    }
    this.joined();
    // What is in the bowl comes up with the scroll, and goes down with it, no faster than its own pace.
    if (G) {
      const rise = dt / G.rise, on = dt / G.on;
      this.level += Math.max(-rise, Math.min(rise, this.fill(line) - this.level));
      this.feed += Math.max(-on, Math.min(on, (this.head[0] >= G.enter ? 1 : 0) - this.feed));
    }
    this.route.cues?.forEach((c, k) => { this.since[k] = Math.max(0, Math.min(c.over, this.since[k] + (this.head[0] >= c.s ? dt : -dt))); });

    const rates = this.rates(this.energy[0], this.energy[1]);
    for (let b = 0; b < 2; b++) {
      for (let n = this.due(b, rates[b]); n > 0; n--) this.headSpark(b, this.count[b]++);
      for (let n = this.due(7 + b, rates[7 + b]); n > 0; n--) this.headFork(b, 7 + b, this.count[7 + b]++);
    }
    for (let n = this.due(2, rates[2]); n > 0; n--) this.coreSpark(this.count[2]++);
    this.route.landings.forEach((L, i) => {
      const sparks = emitter(i, SPARKS), shards = emitter(i, SHARDS), forks = emitter(i, FORKS), b = L.side;
      const reached = this.head[b] >= L.s ? 1 : 0;
      this.on[i] += (reached - this.on[i]) * (1 - Math.exp(-(reached ? S.warmth[0] : S.warmth[1]) * dt));
      this.wake[i] = Math.max(0, Math.min(1, this.wake[i] + ((reached ? 1 : -1) * dt) / WAKE.cross));
      for (let n = this.due(sparks, rates[sparks]); n > 0; n--) this.landSpark(i, this.count[sparks]++, 1);
      if (this.head[b] >= L.s) this.now(i);
      for (let n = this.due(forks, rates[forks]); n > 0; n--) this.landFork(i, forks, this.count[forks]++);
      // Struck in full, as on the bolt, a strike is never less than its floor, however slowly the visitor came to it.
      if (was[b] < L.s && this.head[b] >= L.s) { const came = Math.min(1, this.speed[b] / (H.pace * u)) ** 0.6; this.burst(i, Math.max(L.full ? S.work.strike.floor : 0, came), 1, false, came); }
    });
    // Strikes that were set for a time: the stream is already lying on the thing, and something has struck it again.
    for (; this.next < this.events.length && this.events[this.next].t <= this.time; this.next++) {
      const e = this.events[this.next], L = this.route.landings[e.i];
      if (!L || this.head[L.side] < L.s) continue;
      // What a strike that yields throws is marked as its own, and lives no longer than a shard does.
      if (e.yields) { this.telling = 1; this.toldUntil = this.time + S.loose.life[1]; }
      this.burst(e.i, e.hard, e.loose, true);
      this.telling = 0;
    }
    for (let n = 0; n < this.fronts.length; n++) {
      const f = this.fronts[n], e = this.time - f.t0;
      if (e < 0 || this.time >= f.until) continue;
      const speed = (f.meet - f.from) / f.span, s = f.from + speed * e, before = s - speed * dt;
      // The side that does not go on ends at the meeting, where it becomes one with the other.
      const head = this.head[f.side], end = f.goes ? head : Math.min(head, f.meet);
      if (before >= end) continue;
      if (s >= end) {
        if (end < head) continue;
        // It has caught the stream's leading end. The two fuse, and the end throws the front's energy on ahead.
        for (let k = 0; k < F.burst[0]; k++) this.frontSpark(f.side, head, 990 + n, k, 2.7, 0.22);
        for (let k = 0; k < F.burst[1]; k++) this.frontFork(f.side, head, 970 + n, k, 3);
        this.endAt[f.side] = this.time;
        if (!this.own()) this.endAt[1 - f.side] = this.time;
        continue;
      }
      if (f.goes && before < f.meet && s >= f.meet) {
        // The two sides' fronts meet under the button and become one.
        const i = this.route.landings.findIndex((L) => L.kind === 'meet');
        if (i >= 0) {
          for (let k = 0; k < F.fuse[0]; k++) this.landSpark(i, this.count[emitter(i, SPARKS)]++, 1.5);
          for (let k = 0; k < F.fuse[1]; k++) this.landFork(i, emitter(i, FORKS), this.count[emitter(i, FORKS)]++);
          this.hitAt[i] = this.time; this.hit[i] = 0.6;
        }
        this.metAt = this.time;
      }
      // A steady rate, as whole sparks and forks: those due by the end of this step less those due by its start.
      for (let k = Math.max(0, Math.floor((e - dt) * F.shed) + 1), last = Math.floor(e * F.shed); k <= last; k++) this.frontSpark(f.side, s, 900 + n, k);
      for (let k = Math.max(0, Math.floor((e - dt) * F.arcs) + 1), last = Math.floor(e * F.arcs); k <= last; k++) this.frontFork(f.side, s, 950 + n, k, 1.7);
    }

    this.moveSparks(dt);
    this.moveLoose(dt);
    let f = 0;
    for (let i = 0; i < this.forkCount; i++) {
      const o = i * FORK;
      this.forks[o + 4] += dt;
      if (this.forks[o + 4] >= this.forks[o + 5]) continue;
      if (f !== i) this.forks.copyWithin(f * FORK, o, o + FORK);
      f++;
    }
    this.forkCount = f;
  }

  // What a landing throws when it is struck, hard being how hard against a leading end at full pace.
  // A place that was given the strike (strikeAt) is struck in full by the leading end alone. Told, as a press tells
  // it, it is struck as it was: by its own contact. And of what the leading end's strike throws there, as many as
  // its own contact threw of that arrival (came) are the stream's own, as they were. The rest gives way to the
  // stream's own where a pool is full, as what a press throws does (room): so the cards' and the stones' strikes and
  // the stream's sparks keep the room they had, and the place has no fewer than it had.
  private burst(i: number, hard: number, loose = 1, told = false, came = hard): void {
    const at = this.route.landings[i], given = at.plain !== undefined, L = given && told ? { ...at, force: at.plain!, full: false } : at;
    const sparks = emitter(i, SPARKS), shards = emitter(i, SHARDS), forks = emitter(i, FORKS), telling = this.telling;
    if (given && !told) this.toldUntil = this.time + S.loose.life[1];
    // The two sides arrive at the same pace, so each landing past the test shot's two throws a number of its own.
    const own = i < 2 ? 1 : 0.8 + 0.4 * hash(i, 53, this.seed);
    // A contact is as strong as the arrival, and a lighter one throws its share of a full strike.
    // A stone throws a share of what a card does.
    const share = L.kind === 'post' ? S.work.post.throws : 1;
    // How many of the shards and of the sparks are the stream's own: all of them, or at such a place its own contact's.
    let [mine, lit] = given && !told ? [Math.round((S.loose.burst[0] + S.loose.burst[1] * came) * at.plain! * own * loose * share), Math.round((20 + 90 * came) * at.plain!)] : [Infinity, Infinity];
    for (let k = Math.round((S.loose.burst[0] + S.loose.burst[1] * hard) * L.force * own * loose * share); k > 0; k--) { this.telling = mine-- > 0 ? telling : 1; this.throwShard(i, this.count[shards]++, (0.35 + hard) * L.force, 0, L.full ? S.work.strike.fling : 1); }
    for (let k = Math.round((20 + 90 * hard) * L.force); k > 0; k--) { this.telling = lit-- > 0 ? telling : 1; this.landSpark(i, this.count[sparks]++, 1 + hard); }
    for (let k = Math.round(4 * L.force); k > 0; k--) this.landFork(i, forks, this.count[forks]++);
    this.telling = telling;
    this.plain[i] = given && told ? 1 : 0;
    this.hitAt[i] = this.time;
    this.hit[i] = (0.4 + 0.6 * hard) * L.force;
  }

  // Strikes to come, each at a time, on a landing, so hard. Those already past are not struck again. One that
  // yields gives up what it threw to the stream's own where a pool is full (room).
  setEvents(events: { t: number; i: number; hard: number; loose: number; yields?: boolean }[]): void {
    this.events = events;
    this.next = events.findIndex((e) => e.t > this.time);
    if (this.next < 0) this.next = events.length;
  }

  // Fronts that run down a side through a stream that is already there: second leading ends. Each leaves a place
  // on its side at a time and reaches the meeting a span later, at a steady speed, until a later press cuts it off.
  // One that goes on runs past the meeting, down the stem. It sheds sparks and throws forks of arc as a leading end
  // does. Where the two sides' fronts meet they fuse with a burst, and where a front catches the stream's own
  // leading end it fuses with that and energy bursts out of the end. A burst is light, sparks and arc: it throws
  // no shards, which only a strike does.
  setFronts(fronts: SimFront[]): void {
    this.fronts = fronts;
  }

  private frontSpark(b: number, s: number, emitter: number, k: number, fast = 1.3, wide = 1): void {
    const K = S.sparks, u = this.route.unit, r = (j: number) => this.rnd(emitter, k, j);
    at(this.route.branches[b], s, tmp);
    // Swept back along the way it came and out to one side, as a leading end's are when it is moving fast. In a
    // burst out of the end they go forward.
    const side = r(0) < 0.5 ? -1 : 1, out = (0.35 + r(1)) * side * wide, along = fast > 1.5 ? 1.1 : -1.1;
    const dx = tmp[2] * along - tmp[3] * out, dy = tmp[3] * along + tmp[2] * out, len = Math.hypot(dx, dy) || 1;
    // A burst is narrow and short lived: wide and lasting it is a firework.
    const jet = fast > 1.5;
    const a = Math.atan2(dy / len, dx / len) + (r(2) + r(3) - 1) * (jet ? 0.3 : 0.75);
    const v = (K.speed[0] + (K.speed[1] - K.speed[0]) * r(4) * r(5)) * u * fast;
    this.spark(tmp[0], tmp[1], Math.cos(a) * v, Math.sin(a) * v, (K.life[0] + (K.life[1] - K.life[0]) * r(6) * r(7)) * (jet ? 0.5 : 1), 0.55 + 0.45 * r(8), 0);
  }

  private frontFork(b: number, s: number, emitter: number, k: number, much = 1): void {
    const A = S.arc, u = this.route.unit, r = (j: number) => this.rnd(emitter, k, j);
    at(this.route.branches[b], s, tmp);
    const angle = Math.atan2(tmp[3], tmp[2]) + (r(0) + r(1) - 1) * 1.7 + (r(6) < 0.25 ? (r(7) - 0.5) * 3.6 : 0);
    const reach = (A.reach[0] + (A.reach[1] - A.reach[0]) * r(2) ** 2) * u * (0.9 + 0.5 * much);
    this.fork(tmp[0], tmp[1], angle, reach, A.life[0] + (A.life[1] - A.life[0]) * r(3), r(4) * 1000, 0.55 + 0.45 * r(5));
  }

  // Where the next spark (what 0) or shard (what 1) is put, or -1 for nowhere. A pool with room gives its next
  // place. A full one gives none, as it always did, but for this: while something a strike that yields threw
  // is in the air, the stream's own takes the place of that strike's spark or shard nearest its end. So a
  // change of category takes nothing of the stream's own from it, however much it throws.
  private room(what: number, told: number): number {
    const p = what ? this.loose : this.sparks, size = what ? LOOSE : SPARK, age = what ? 13 : 4, marks = this.told[what];
    const count = what ? this.looseCount : this.sparkCount;
    let at = count;
    if (count < (what ? this.budget.loose : this.budget.sparks)) { if (what) this.looseCount++; else this.sparkCount++; } else {
      at = -1;
      if (told || this.time > this.toldUntil) return at;
      for (let k = 0, least = Infinity; k < count; k++) {
        if (!marks[k] || (!what && k >= this.unplaced[0] && k < this.unplaced[1])) continue;
        const left = p[k * size + age + 1] - p[k * size + age];
        if (left < least) { least = left; at = k; }
      }
    }
    if (at >= 0) marks[at] = told;
    return at;
  }

  private spark(x: number, y: number, vx: number, vy: number, life: number, heat: number, kind: number, told = this.telling): void {
    const at = this.room(0, told);
    if (at >= 0) this.sparks.set([x, y, vx, vy, 0, life, heat, kind], at * SPARK);
  }

  private headSpark(b: number, k: number): void {
    const K = S.sparks, u = this.route.unit, e = this.energy[b], r = (j: number) => this.rnd(b, k, j);
    at(this.route.branches[b], this.head[b], tmp);
    // At rest they drift off to the sides and fall. Moving, they are swept back along the way it came.
    const side = r(0) < 0.5 ? -1 : 1, back = 0.15 + 1.1 * e, wide = (0.35 + r(1)) * side;
    const dx = -tmp[2] * back - tmp[3] * wide, dy = -tmp[3] * back + tmp[2] * wide, len = Math.hypot(dx, dy) || 1;
    const a = Math.atan2(dy / len, dx / len) + (r(2) + r(3) - 1) * 0.75;
    const v = (K.speed[0] + (K.speed[1] - K.speed[0]) * r(4) * r(5)) * u * (0.9 + 0.7 * e);
    this.spark(tmp[0], tmp[1], Math.cos(a) * v, Math.sin(a) * v, K.life[0] + (K.life[1] - K.life[0]) * r(6) * r(7), 0.55 + 0.45 * r(8), 0);
  }

  private coreSpark(k: number): void {
    const K = S.sparks, u = this.route.unit, r = (j: number) => this.rnd(2, k, j);
    const b = r(0) < 0.5 || this.head[1] <= this.route.split ? 0 : 1;
    const from = b === 1 ? this.route.split : 0, to = b === 1 ? Math.min(this.head[1], this.route.join[1]) : this.head[0];
    const s = from + r(1) * Math.max(0, to - from);
    if (this.mute?.(b, s)) return;
    at(this.route.branches[b], s, tmp);
    const side = r(2) < 0.5 ? -1 : 1, a = Math.atan2(tmp[2] * side, -tmp[3] * side) + (r(3) - 0.5) * 1.3;
    const v = (K.speed[0] + (K.speed[1] - K.speed[0]) * 0.35 * r(4)) * u;
    this.spark(tmp[0], tmp[1], Math.cos(a) * v, Math.sin(a) * v, K.life[0] + (K.life[1] - K.life[0]) * 0.6 * r(5), 0.4 + 0.4 * r(6), 0);
  }

  // Where something thrown from a landing starts: so far along the surface, and so far out from it. A top is worked
  // out as the test shot always worked it out.
  private from(L: Landing, along: number, out: number, to: Float32Array): void {
    if (L.face === UP) { to[0] = L.x + along; to[1] = L.y - out; return; }
    const nx = Math.cos(L.face), ny = Math.sin(L.face);
    to[0] = L.x - ny * along + nx * out;
    to[1] = L.y + nx * along + ny * out;
  }

  private landSpark(i: number, k: number, hard: number): void {
    const K = S.sparks, u = this.route.unit, L = this.route.landings[i], r = (j: number) => this.rnd(emitter(i, SPARKS), k, j);
    const way = L.out === 0 ? (r(0) < 0.5 ? -1 : 1) : (r(0) < 0.82 ? 1 : -1) * L.out;
    const a = L.face + way * (0.25 + 1.05 * r(1));
    const v = (K.speed[0] + (K.speed[1] - K.speed[0]) * r(2) * r(3)) * u * (0.5 + 0.5 * hard);
    this.from(L, way * r(4) * 12 * u, 2 * u, tmp);
    this.spark(tmp[0], tmp[1], Math.cos(a) * v, Math.sin(a) * v, K.life[0] + (K.life[1] - K.life[0]) * r(5) * r(6), 0.5 + 0.5 * r(7), 0);
  }

  private throwShard(i: number, k: number, hard: number, carried = 0, fling = 1): void {
    const at = this.room(1, this.telling);
    if (at < 0) return;
    const u = this.route.unit, L = this.route.landings[i], r = (j: number) => this.rnd(emitter(i, SHARDS), k, j);
    const way = L.out === 0 ? (r(0) < 0.5 ? -1 : 1) : (r(0) < 0.8 ? 1 : -1) * L.out;
    const clear = r(1) < S.shards.clear;
    const size = (this.sizes[0] * S.loose.least + (this.sizes[1] - this.sizes[0]) * r(2) ** 1.8) * u;
    // Thrown out from the surface in a fan: nearly straight out at its middle, flatter toward the way things leave.
    const lean = L.face + way * (0.12 + 1.0 * r(3));
    const v = (170 + 450 * r(4) * (0.4 + 0.6 * r(5))) * u * (0.45 + 0.5 * Math.min(1, hard)) * fling;
    const vx = Math.cos(lean) * v, vy = Math.sin(lean) * v;
    const o = at * LOOSE;
    const q = [r(6) - 0.5, r(7) - 0.5, r(8) - 0.5, r(9) - 0.5], ql = Math.hypot(q[0], q[1], q[2], q[3]) || 1;
    const spin = 3 + 9 * r(10);
    const w = [r(11) - 0.5, r(12) - 0.5, r(13) - 0.5], wl = Math.hypot(w[0], w[1], w[2]) || 1;
    const life = carried ? S.loose.lone : S.loose.life[0] + (S.loose.life[1] - S.loose.life[0]) * r(14);
    if (L.face === UP) { tmp[0] = L.x + way * r(15) * 14 * u; tmp[1] = L.y - size - r(16) * 6 * u; } else this.from(L, way * r(15) * 14 * u, size + r(16) * 6 * u, tmp);
    this.loose.set([
      tmp[0], tmp[1], (r(17) - 0.5) * 30 * u, vx, vy, (r(18) - 0.5) * 60 * u,
      q[0] / ql, q[1] / ql, q[2] / ql, q[3] / ql, (w[0] / wl) * spin, (w[1] / wl) * spin, (w[2] / wl) * spin, 0, life, clear ? -size : size, carried,
      // A landing that lets its shards fall less far than the route does is taken as that much higher than it is.
      L.fall === undefined ? tmp[1] : tmp[1] - (this.route.fall - L.fall),
    ], o);
    this.looseSeed[at] = r(19);
  }

  // While a landing is not being struck it throws a single shard now and then, at uneven gaps, never a steady flow.
  // The gaps are counted out from the start of time, each a hash of its number, so the same moment always throws the
  // same shard.
  private gap(i: number, n: number): number {
    const [least, most] = S.loose.now;
    return (least + (most - least) * hash(scatter(n), emitter(i, SHARDS), this.seed)) * this.route.landings[i].every;
  }

  private now(i: number): void {
    while (this.nextAt[i] <= this.time) {
      if (this.nextAt[i] > this.time - STREAM_STEP - 1e-9) this.throwShard(i, scatter(this.nextN[i]), S.loose.toss, 1);
      this.nextAt[i] += this.gap(i, ++this.nextN[i]);
    }
  }

  private fork(x: number, y: number, angle: number, reach: number, life: number, seed: number, strength: number): void {
    if (this.forkCount >= this.maxForks) return;
    this.forks.set([x, y, angle, reach, 0, life, seed, strength], this.forkCount++ * FORK);
  }

  private headFork(b: number, e: number, k: number): void {
    const A = S.arc, u = this.route.unit, en = this.energy[b], r = (j: number) => this.rnd(e, k, j);
    at(this.route.branches[b], this.head[b], tmp);
    // Most reach the way it is going. A few are long and the rest short, so it never makes an even fan.
    const angle = Math.atan2(tmp[3], tmp[2]) + (r(0) + r(1) - 1) * 1.5 + (r(6) < 0.2 ? (r(7) - 0.5) * 3.4 : 0);
    const reach = (A.reach[0] + (A.reach[1] - A.reach[0]) * r(2) ** 2) * u * (0.85 + 0.45 * en);
    this.fork(tmp[0], tmp[1], angle, reach, A.life[0] + (A.life[1] - A.life[0]) * r(3), r(4) * 1000, 0.55 + 0.45 * r(5));
  }

  private landFork(i: number, e: number, k: number): void {
    const A = S.arc, u = this.route.unit, L = this.route.landings[i], r = (j: number) => this.rnd(e, k, j);
    const way = r(0) < 0.5 ? -1 : 1;
    const angle = L.face + way * (0.9 + 0.55 * r(1));
    this.from(L, way * r(2) * 8 * u, 3 * u, tmp);
    this.fork(tmp[0], tmp[1], angle, (A.reach[0] + (A.reach[1] - A.reach[0]) * 0.25 * r(3)) * u, A.life[0] + (A.life[1] - A.life[0]) * r(4), r(5) * 1000, 0.4 + 0.4 * r(6));
  }

  private moveSparks(dt: number): void {
    const K = S.sparks, u = this.route.unit, drag = Math.exp(-K.drag * dt), p = this.sparks, boxes = this.route.boxes;
    let n = 0;
    const live = this.sparkCount;
    for (let i = 0; i < live; i++) {
      const o = i * SPARK;
      let age = p[o + 4] + dt;
      const life = p[o + 5];
      if (age >= life) continue;
      let x = p[o], y = p[o + 1], vx = p[o + 2] * drag, vy = (p[o + 3] + K.gravity * u * dt) * drag, kind = p[o + 7];
      const px = x, py = y;
      x += vx * dt;
      y += vy * dt;
      let dead = false;
      for (const b of boxes) {
        if (x < b.l || x > b.r || y < b.t || y > b.b) continue;
        if (py <= b.t + 0.5 && vy > 0) { y = b.t - (y - b.t) * K.bounce; vy *= -K.bounce; vx *= 0.7; } else if (px < b.l || px > b.r) { x = px; vx *= -K.bounce; } else dead = true;
      }
      for (const post of this.route.posts) {
        const dx = x - post.x, dy = y - post.y, d = Math.hypot(dx, dy);
        if (d >= post.r) continue;
        const nx = d ? dx / d : 0, ny = d ? dy / d : -1, into = vx * nx + vy * ny;
        x = post.x + nx * post.r; y = post.y + ny * post.r;
        if (into < 0) { vx -= (1 + K.bounce) * into * nx; vy -= (1 + K.bounce) * into * ny; }
      }
      for (let k = 0; k < this.frames.length; k++) {
        const rail = this.bars[k], f = this.frames[k], ox = x - rail.ax, oy = y - rail.ay, along = ox * f.ex + oy * f.ey, out = ox * f.nx + oy * f.ny;
        if (along < 0 || along > f.len || Math.abs(out) >= rail.half) continue;
        const face = out >= 0 ? 1 : -1, into = (vx * f.nx + vy * f.ny) * face, back = face * rail.half - out;
        x += f.nx * back; y += f.ny * back;
        if (into < 0) { vx -= (1 + K.bounce) * into * face * f.nx; vy -= (1 + K.bounce) * into * face * f.ny; }
      }
      if (dead) continue;
      // Some burst into finer sparks partway through their flight, as a grinder's do.
      if (kind === 0 && age > life * 0.5 && hash(Math.round(life * 1e6), 11, this.seed) < K.fork) {
        kind = 2;
        const v = Math.hypot(vx, vy), a = Math.atan2(vy, vx);
        this.unplaced[0] = n; this.unplaced[1] = i + 1;
        for (let k = 0; k < 3; k++) {
          const h = hash(k, Math.round(life * 1e5), i);
          const fa = a + (h - 0.5) * 1.9, fv = v * (0.5 + 0.7 * hash(k + 5, Math.round(life * 1e5), i));
          this.spark(x, y, Math.cos(fa) * fv, Math.sin(fa) * fv, 0.1 + 0.2 * h, p[o + 6] * 0.9, 1, this.told[0][i]);
        }
        age = Math.max(age, life - 0.07);
      }
      this.told[0][n] = this.told[0][i];
      const w = n++ * SPARK;
      p[w] = x; p[w + 1] = y; p[w + 2] = vx; p[w + 3] = vy; p[w + 4] = age; p[w + 5] = life; p[w + 6] = p[o + 6]; p[w + 7] = kind;
    }
    // Sparks born of a burst this step were added past the live ones: close the gap.
    for (let i = live; i < this.sparkCount; i++) { p.copyWithin(n * SPARK, i * SPARK, (i + 1) * SPARK); this.told[0][n++] = this.told[0][i]; }
    this.sparkCount = n;
    this.unplaced[0] = this.unplaced[1] = 0;
  }

  private moveLoose(dt: number): void {
    const K = S.loose, u = this.route.unit, p = this.loose, boxes = this.route.boxes, flows = this.route.flows;
    let n = 0;
    for (let i = 0; i < this.looseCount; i++) {
      const o = i * LOOSE;
      const age = p[o + 13] + dt;
      if (age >= p[o + 14]) continue;
      const r = Math.abs(p[o + 15]) * 0.55;
      let x = p[o], y = p[o + 1], vx = p[o + 3], vy = p[o + 4] + K.gravity * u * dt;
      const py = y;
      x += vx * dt;
      y += vy * dt;
      let wx = p[o + 10], wy = p[o + 11], wz = p[o + 12];
      let life = p[o + 14];
      if (y - p[o + 17] > this.route.fall) life = Math.min(life, age + K.fades * 0.5);
      for (let bi = 0; bi < boxes.length; bi++) {
        const b = boxes[bi];
        if (x < b.l - r || x > b.r + r || y + r < b.t || y > b.b) continue;
        if (py + r <= b.t + 1 && vy > 0 && x > b.l && x < b.r) {
          y = b.t - r;
          const at_ = Math.round(age * 997);
          if (vy > K.settle * u) {
            // It lands on a different point of itself each time, so no two bounces keep the same share of the fall
            // or leave the same way, and each turns some of the fall into spin.
            const k = 0.75 + 0.5 * hash(i, at_, this.seed);
            const kept = vx * K.grip, kicked = kept + (hash(i, 5, at_) - 0.5) * vy * 0.3;
            vx = kicked * vx < 0 ? kept * 0.3 : kicked;
            vy *= -K.bounce * k;
            wz = -vx / Math.max(r, 1) * 0.5 * k; wx = wx * 0.5 + (hash(i, 3, at_) - 0.5) * 9; wy = wy * 0.5 + (hash(i, 4, at_) - 0.5) * 9;
          } else {
            // Too slow to bounce. It keeps its own momentum and nothing else moves it: the flow neither turns it
            // round nor carries it along. It skids the way it was going, stops, and fades. One still moving when it
            // reaches the end of the surface goes off it and falls. Carried along by the flow, every shard of a burst
            // that came back down reached the end in the same second and left it together, a second wave.
            // The one exception is the single shard thrown at rest. Going the way the stream runs, the flow carries
            // it along the surface and off the far end, where it falls. One at a time cannot make a wave.
            const way = flows[bi] || Math.sign(x - (b.l + b.r) / 2) || 1;
            if (p[o + 16] > 0.5 && vx * way > 0) {
              const carry = K.carry * u * (0.5 + this.looseSeed[i]);
              vx += (way * carry - vx) * (1 - Math.exp(-12 * dt));
              // It does not slide: every so often it catches on a point and skips.
              const skip = hash(i, at_, 7) < K.skip * dt;
              vy = skip ? -(0.6 + 0.9 * hash(i, at_, 8)) * K.settle * u : 0;
              if (skip) { wx += (hash(i, at_, 9) - 0.5) * 12; wz -= way * 6; }
              // Its life is set once, as the flow takes it. Set again each step, its size wavered as it skipped.
              if (p[o + 16] < 1.5) { life = age + Math.abs((way > 0 ? b.r : b.l) - x) / carry + K.spill; p[o + 16] = 2; }
            } else {
              vy = 0;
              vx *= Math.exp(-K.skid * dt);
              life = Math.min(life, age + K.fades);
            }
            wx *= Math.exp(-4 * dt); wy *= Math.exp(-4 * dt); wz = wz * Math.exp(-4 * dt) - (vx / Math.max(r, 1)) * 0.2 * (1 - Math.exp(-4 * dt));
          }
        } else if (py >= b.b && vy < 0 && x > b.l && x < b.r) {
          // Up into the underside of something: it comes back down.
          y = b.b;
          vy *= -K.bounce;
        } else if (y > b.t + 1) {
          const left = x < (b.l + b.r) / 2;
          x = left ? b.l - r : b.r + r;
          if (left === vx > 0) vx *= -K.bounce;
        }
      }
      // A post is round, so what strikes it leaves along a new line each time, and what comes to rest on it slides off.
      for (const post of this.route.posts) {
        const dx = x - post.x, dy = y - post.y, d = Math.hypot(dx, dy), reach = post.r + r;
        if (d >= reach) continue;
        const nx = d ? dx / d : 0, ny = d ? dy / d : -1, into = vx * nx + vy * ny;
        x = post.x + nx * reach; y = post.y + ny * reach;
        if (into >= 0) continue;
        const at_ = Math.round(age * 997), hard = -into > K.settle * u;
        const keep = hard ? K.bounce * (0.75 + 0.5 * hash(i, at_, this.seed)) : 0;
        vx -= (1 + keep) * into * nx; vy -= (1 + keep) * into * ny;
        if (hard) { wz = (vx * ny - vy * nx) / Math.max(r, 1) * 0.5; wx = wx * 0.5 + (hash(i, 3, at_) - 0.5) * 9; wy = wy * 0.5 + (hash(i, 4, at_) - 0.5) * 9; }
      }
      // A rail is a slope. A shard bounces off it square to the slope. One too slow to bounce skids the way it was
      // going, stops and fades, as on a card. The single shard thrown at rest is carried downhill and off the low end.
      for (let k = 0; k < this.frames.length; k++) {
        const rail = this.bars[k], f = this.frames[k], ox = x - rail.ax, oy = y - rail.ay, along = ox * f.ex + oy * f.ey, out = ox * f.nx + oy * f.ny, reach = rail.half + r;
        if (along < 0 || along > f.len || Math.abs(out) >= reach) continue;
        const face = out >= 0 ? 1 : -1, into = (vx * f.nx + vy * f.ny) * face, back = face * reach - out;
        x += f.nx * back; y += f.ny * back;
        if (into >= 0) continue;
        const at_ = Math.round(age * 997);
        let run = vx * f.ex + vy * f.ey, off = 0;
        if (face < 0 || -into > K.settle * u) {
          const k2 = 0.75 + 0.5 * hash(i, at_, this.seed);
          run *= K.grip;
          off = -into * K.bounce * k2 * face * (rail.soft ?? this.route.soft ?? 1);
          wz = -run / Math.max(r, 1) * 0.5 * k2; wx = wx * 0.5 + (hash(i, 3, at_) - 0.5) * 9; wy = wy * 0.5 + (hash(i, 4, at_) - 0.5) * 9;
        } else if (p[o + 16] > 0.5 && run > 0) {
          const carry = K.carry * u * (0.5 + this.looseSeed[i]);
          run += (carry - run) * (1 - Math.exp(-12 * dt));
          if (p[o + 16] < 1.5) { life = age + (f.len - along) / carry + K.spill; p[o + 16] = 2; }
        } else {
          run *= Math.exp(-K.skid * dt);
          life = Math.min(life, age + K.fades);
        }
        vx = f.ex * run + f.nx * off; vy = f.ey * run + f.ny * off;
      }
      // Turn it by its spin.
      let qx = p[o + 6], qy = p[o + 7], qz = p[o + 8], qw = p[o + 9];
      const hx = wx * dt * 0.5, hy = wy * dt * 0.5, hz = wz * dt * 0.5;
      const nx = qx + hx * qw + hy * qz - hz * qy, ny = qy - hx * qz + hy * qw + hz * qx, nz = qz + hx * qy - hy * qx + hz * qw, nw = qw - hx * qx - hy * qy - hz * qz;
      const nl = Math.hypot(nx, ny, nz, nw) || 1;
      qx = nx / nl; qy = ny / nl; qz = nz / nl; qw = nw / nl;
      const w = n * LOOSE;
      p[w] = x; p[w + 1] = y; p[w + 2] = p[o + 2] + p[o + 5] * dt; p[w + 3] = vx; p[w + 4] = vy; p[w + 5] = p[o + 5] * Math.exp(-1.2 * dt);
      p[w + 6] = qx; p[w + 7] = qy; p[w + 8] = qz; p[w + 9] = qw; p[w + 10] = wx; p[w + 11] = wy; p[w + 12] = wz;
      p[w + 13] = age; p[w + 14] = life; p[w + 15] = p[o + 15]; p[w + 16] = p[o + 16]; p[w + 17] = p[o + 17];
      this.told[1][n] = this.told[1][i];
      this.looseSeed[n++] = this.looseSeed[i];
    }
    this.looseCount = n;
  }
}

export const SPARK_FLOATS = SPARK;
export const LOOSE_FLOATS = LOOSE;
export const FORK_FLOATS = FORK;
