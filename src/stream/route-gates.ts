import { STREAM } from './config';
import { UP, measure, railFrame, rides, roam, strikeAt, trace, wander, type Branch, type Corner, type Dark, type Landing, type Rail, type Route, type Solids, type WorkPlan } from './route';

// The route through Work under the gates (src/config/gates.ts): a screen under 800 px wide held upright. It is one
// route from the hero to the desk lamp, and it is drawn at two places only.
//   Gate 1, Work's head. It comes down onto the word and strikes it, parts in two, and each side runs along the
//   word's top, is thrown from the word's end and lands on the Sun stone at that side of the screen. The stone
//   takes it: from there the route goes on down the screen's edge, and none of it is drawn.
//   Gate 2, the smelter under the button. Each side comes into sight at the high end of its channel, lands on it,
//   runs down it, and the two meet over the bowl. One stream falls from there and is thrown onto the shade of the
//   desk lamp at the head of Skills, where this route ends and Contact's is put on (join.ts).
// The stretch between the stones and the channels is a dark one (Dark in route.ts): no core, no shard riding, no
// spark. It is there so that the leading end keeps to the scroll all the way down the page and scrolling back
// takes it back, which two streams that each began at a gate would not.
// One side is planned and the other is its mirror. Every landing is made here as Work's own are (route.ts), and
// each place the leading end hits is struck in full by strikeAt.
// All positions are CSS pixels of the page, y down.

export interface GatePlan {
  // The place on the desk lamp's shade the pour strikes, and the way the shade faces there, as an angle.
  lamp: { x: number; y: number; face: number };
  // One unit of Skills' board in pixels, as the desk's picture is drawn.
  board: number;
  // How far down the page Skills begins: the pour falls straight to here and is thrown on from here.
  ground: number;
}

// Lengths in the stream's own units. past: how far past the word's end a side leaves its top. into: how far into
// the stone the core is still drawn, and over what length it is let go there and taken up again at the channel.
// under and out: how far under the stone's middle the unseen line turns down, and how far before a channel's high
// end it comes back up to the channel's line. sink: the shards are let go over this last stretch before the lamp.
// met: how far under the meeting each side's own line ends, less than the bowl's rim hangs under it. fall: how the
// pour turns from its straight fall into its throw. pace: the least pace the leading end may have
// where it is not drawn, so that it is never left behind there.
const GATE = { past: 6, into: 7, ease: [6, 10] as [number, number], under: 20, out: 40, met: 9, sink: 12, fall: [36, 80] as [number, number], pace: 6000 };

const ease = (a: number, b: number, v: number) => { const k = Math.max(0, Math.min(1, (v - a) / (b - a || 1))); return k * k * (3 - 2 * k); };
const first = (b: Branch, test: (x: number, y: number) => boolean, from = 0) => { for (let i = Math.round(from / b.step); i < b.n; i++) if (test(b.x[i], b.y[i])) return i * b.step; return b.len; };
// How far along a branch its point nearest a place is, looking only from a distance on.
const nearestOn = (b: Branch, x: number, y: number, from: number): number => {
  let best = Infinity, at = from;
  for (let i = Math.round(from / b.step); i < b.n; i++) { const d = Math.hypot(b.x[i] - x, b.y[i] - y); if (d < best) { best = d; at = i * b.step; } }
  return at;
};

// Whether Work has what the gates need: a stone at each side, the rail and the button, and four cards.
export const gatesFit = (P: WorkPlan): boolean => P.posts.length === 2 && !!P.rail && !!P.button && P.cards.length >= 4;

export function routeThroughGates(P: WorkPlan, G: GatePlan): Route {
  const R = STREAM.route, W = STREAM.work, K = STREAM.skills, T = R.turn, u = P.unit, k = G.board;
  const step = R.sample * u, tight = W.bolt.corner * u, half = W.rail.half * u, narrow = roam(P.width);
  const posts = [...P.posts].sort((a, b) => a.x - b.x), post = posts[1];
  const cx = (P.title.l + P.title.r) / 2, among = (posts[0].x + posts[1].x) / 2, mid = (P.button!.l + P.button!.r) / 2;
  const top = P.title.t - R.above * u, begins = P.from ?? R.start * u;
  const start: Corner = [P.at ?? cx, begins, 0, 0], part: Corner = [cx, top, T.part[0] * u, T.part[1] * u];
  const split = top - part[2] - begins;
  const rails: Rail[] = [-1, 1].map((way) => ({ ax: way < 0 ? P.rail!.l : P.rail!.r, ay: P.rail!.t, bx: (way < 0 ? P.button!.l : P.button!.r) + way * W.rail.gap * u, by: P.rail!.b, half }));
  const S: Solids = { boxes: [P.title, P.bar, ...P.cards], posts, rails };

  // The right side. Along the word's top to just past its end.
  const end: [number, number] = [P.title.r + GATE.past * u, top];
  const line = trace([start, part, [end[0], end[1], 0, 0]]);
  // Thrown from there onto the stone: it leaves level and falls, and meets the stone's rim head on, so the place
  // it meets is found by halving. A stone that stands under the word's end is met from straight above.
  const reach = post.r + R.above * u;
  const aim = (a: number) => { const x = post.x - reach * Math.cos(a), y = post.y - reach * Math.sin(a); return { x, y, off: Math.tan(a) - (2 * (y - end[1])) / Math.max(1e-3, x - end[0]) }; };
  let lo = 0.1, hi = Math.PI / 2 - 0.02;
  if (aim(lo).off < 0) for (let n = 0; n < 40; n++) { const at = (lo + hi) / 2; if (aim(at).off < 0) lo = at; else hi = at; }
  const angle = aim(lo).off < 0 ? (lo + hi) / 2 : lo, hit = aim(angle), cos = Math.cos(angle), sin = Math.sin(angle);
  const dx = hit.x - end[0], dy = hit.y - end[1], steps = Math.max(8, Math.ceil((Math.abs(dx) + Math.abs(dy)) / step));
  for (let n = 1; n <= steps; n++) { const t = n / steps; line.push(end[0] + dx * t, dy > 0 ? end[1] + dy * t * t : end[1] + dy * t); }
  // Into the stone, and from there unseen: out past the screen's edge, down it, and onto the channel's line a
  // little before its high end. Then the channel, as Work's route has it on a wide screen, and the meeting.
  const rail = rails[1], f = railFrame(rail), lift = rail.half + R.above * u;
  const on = (d: number): [number, number] => [rail.ax + f.ex * d + f.nx * lift, rail.ay + f.ey * d + f.ny * lift];
  const out = on(-GATE.out * u), land = on(W.rail.in * u), low = on(f.len + W.rail.over * u);
  const my = low[1] + Math.abs(mid - low[0]) * W.meet.slope;
  const turn = Math.min(post.y + GATE.under * u, out[1] - 2 * tight);
  const rest = trace([[hit.x, hit.y, 0, 0], [post.x, post.y, tight, tight], [out[0], turn, tight, tight], [out[0], out[1], tight, tight], [land[0], land[1], tight, tight], [low[0], low[1], tight, tight], [mid, my, tight, tight], [mid, my + GATE.met * u + step, 0, 0]]);
  // Each side's own line ends just under the meeting, above the rim of the bowl hung there: from there the two are
  // one stream, which falls plumb through the bowl (the pour, below) and waits in it as it does on a wide screen
  // (gateOf in sim.ts looks for the bowl from where the two have met).
  rest.length -= 2;
  const drawn = [...line, ...rest.slice(2)];
  // It sways on its way down to the word, and from the word on it lies where it is planned to.
  let along = 0;
  for (let i = 2; i < line.length - steps * 2; i += 2) along += Math.hypot(line[i] - line[i - 2], line[i + 1] - line[i - 1]);
  const right = wander(drawn, S, u, 2.4, split, narrow, [...(P.at === undefined ? [] : [0]), split], Math.min(along, split + part[2]));
  // The left side is its mirror: about the word's middle on the word, about the middle of the two stones by the
  // stones, and about the button's middle from the channels on.
  const sides = (i: number): [number, number] => [right[i], right[i + 1]];
  let nearHit = 0, nearOut = 0;
  for (let i = 0, best = Infinity; i < right.length; i += 2) { const [x, y] = sides(i), d = Math.hypot(x - hit.x, y - hit.y); if (d < best) { best = d; nearHit = (i / 2) * step; } }
  for (let i = Math.round(nearHit / step) * 2, best = Infinity; i < right.length; i += 2) { const [x, y] = sides(i), d = Math.hypot(x - out[0], y - out[1]); if (d < best) { best = d; nearOut = (i / 2) * step; } }
  const left: number[] = [];
  for (let i = 0; i < right.length; i += 2) {
    const s = (i / 2) * step, by = ease(along, nearHit, s), axis = cx + (among - cx) * by + (mid - among) * ease(nearHit, nearOut, s);
    left.push(s <= split ? right[i] : 2 * axis - right[i], right[i + 1]);
  }

  // The pour: one stream from the meeting, straight down to Skills' ground and thrown from there onto the lamp's
  // shade, as Skills' own route throws it there on a wide screen.
  const fell = right[right.length - 1], lampAt: [number, number] = [G.lamp.x, G.lamp.y];
  const over: Corner = [G.lamp.x + K.lamp.from[0] * k, G.lamp.y - K.lamp.from[1] * k, K.lamp.bow[0] * k, K.lamp.bow[1] * k];
  // It falls straight as far as Skills' ground, which the bowl hangs clear of, and turns into its throw under that
  // where the lamp stands far enough down for it.
  const bend = Math.max(fell + 2 * step, Math.min(G.ground + GATE.fall[0] * u, over[1] - 2 * step));
  const eased = Math.max(tight, Math.min(GATE.fall[0] * u, bend - G.ground));
  const tail = wander(trace([[mid, fell, 0, 0], [mid, bend, eased, GATE.fall[1] * u], over, [lampAt[0], lampAt[1], 0, 0]]), S, u, 0, 0, narrow, [], 0);
  const join: [number, number] = [Infinity, Infinity];
  const lines = [left, right].map((side, b) => { join[b] = (side.length / 2 - 1) * step; return [...side, ...tail.slice(2)]; });
  const branches = lines.map((side) => measure(side, S, u, 0, true)) as [Branch, Branch];
  for (const b of branches) {
    const j = join[branches.indexOf(b)];
    for (let i = 0; i < b.n; i++) { const s = i * b.step; b.apart[i] = s <= split || s >= j ? 0 : 2 * Math.abs(b.x[i] - (cx + (among - cx) * ease(along, nearHit, s) + (mid - among) * ease(nearHit, nearOut, s))); }
  }
  rides(branches, S, u);

  // The landings, each made as Work's route makes its own: the word, then on each side the stone and the channel,
  // the meeting, and the lamp.
  type Contact = readonly [force: number, glow: number, arc: number, every: number];
  const C: Record<string, Contact> = W.contact;
  const met = (kind: Landing['kind'], x: number, y: number, face: number, c: Contact, away = 0): Omit<Landing, 's' | 'side'> => ({ kind, x, y, out: away, face, force: c[0], glow: c[1], arc: c[2], every: c[3] });
  const landings: Landing[] = [{ ...met('strike', cx, P.title.t, UP, C.title), side: 0, s: split + T.part[0] * u * 0.9 }];
  strikeAt({ landings, unit: u }, { x: cx, y: P.title.t });
  const stone: Contact = [C.post[0] * W.bolt.force, C.post[1], C.post[2], C.post[3]];
  const reached: number[] = [], shown: number[] = [];
  branches.forEach((br, b) => {
    const way = b ? 1 : -1, flip = (x: number, about: number) => (b ? x : 2 * about - x), turned = (a: number) => (b ? a : Math.PI - a);
    const sStone = nearestOn(br, flip(hit.x, among), hit.y, split);
    landings.push({ ...met('post', flip(post.x - post.r * cos, among), post.y - post.r * sin, turned(Math.atan2(-sin, -cos)), stone), side: b, s: sStone });
    const sOut = nearestOn(br, flip(out[0], mid), out[1], sStone), sLand = nearestOn(br, flip(land[0], mid), land[1], sOut);
    landings.push({ ...met('rail', flip(rail.ax + f.ex * W.rail.in * u + f.nx * rail.half, mid), rail.ay + f.ey * W.rail.in * u + f.ny * rail.half, turned(Math.atan2(f.ny, f.nx)), C.rail, -way), side: b, s: sLand });
    reached.push(sStone);
    shown.push(sOut);
  });
  for (const L of landings.filter((l) => l.kind === 'post')) strikeAt({ landings, unit: u }, L);
  for (const L of landings.filter((l) => l.kind === 'rail')) strikeAt({ landings, unit: u }, L);
  const whole = branches[0];
  const sMeet = first(whole, (x) => Math.abs(x - mid) < W.meet.near * u, landings.filter((l) => l.side === 0).at(-1)!.s + 40 * u);
  landings.push({ ...met('meet', mid, whole.y[Math.min(whole.n - 1, Math.round(sMeet / whole.step))], -UP, C.meet), side: 0, s: sMeet });
  const shade = K.contact.lamp;
  const lamp: Landing = { kind: 'side', name: 'lamp', side: 0, s: whole.len - whole.step, x: lampAt[0], y: lampAt[1], out: 0, face: G.lamp.face, force: shade[0], glow: shade[1], arc: shade[2], every: shade[3], fall: K.falls[0] * k };
  landings.push(lamp);
  strikeAt({ landings, unit: u }, { x: lampAt[0], y: lampAt[1] });
  // The leading end never comes to rest just above a landing.
  if (W.snap > 0) for (const L of landings) for (const b of L.kind === 'post' || L.kind === 'rail' ? [branches[L.side]] : branches) {
    const at = Math.min(b.n - 1, Math.ceil(L.s / b.step) + 1);
    let from = at;
    while (from > 0 && b.floor[at] - b.floor[from - 1] < W.snap * u) from--;
    for (let i = from; i <= at; i++) b.floor[i] = b.floor[from];
  }

  // Not drawn from the stones to the channels, on both sides; and its shards go into the lamp.
  const dark: Dark[] = [
    { from: Math.min(...reached) + GATE.into * u, to: Math.max(...shown) + 2 * u, core: true, quiet: true, both: true, ease: [GATE.ease[0] * u, GATE.ease[1] * u] },
    { from: whole.len - GATE.sink * u, to: whole.len + 1, core: false },
  ];
  return { branches, split, join, landings, ...S, fins: [], flows: S.boxes.map(() => 0), fall: W.fall * u, unit: u, dark };
}

// A route with a stretch that is planned and not drawn (a dark stretch that is the core's and is quiet) keeps
// nothing riding along that stretch, so no shard is made for a place it would never be seen, and its leading end
// is let go as fast there as the scroll asks, so it is where the scroll has it when it comes back into sight.
export function unseen(route: Route): Route {
  for (const d of route.dark ?? []) {
    if (!d.core || !d.quiet) continue;
    for (const b of new Set(route.branches)) {
      const i0 = Math.max(0, Math.ceil(d.from / b.step)), i1 = Math.min(b.n - 1, Math.floor(d.to / b.step));
      if (i1 <= i0) continue;
      const cut = b.ride[i1] - b.ride[i0];
      for (let i = i0 + 1; i < b.n; i++) b.ride[i] = i <= i1 ? b.ride[i0] : b.ride[i] - cut;
      b.rideLen = b.ride[b.n - 1];
      b.haste ??= new Float32Array(b.n);
      for (let i = i0; i <= i1; i++) b.haste[i] = Math.max(b.haste[i], GATE.pace * route.unit);
    }
  }
  return route;
}

// A route whose first stretch is planned and not drawn (hidden, in route-contact.ts) is not drawn down to a height
// on the page either: the lower edge of something that lies over the stream's drawing, less `under`. It is whole
// `ease` further on, so the first that is seen of it is at that edge, as if it came out from under the thing.
// Gate 3 (src/contact/stage.ts): the edge is the form's.
export function fromUnder(route: Route, edge: number, under: number, ease: number): Route {
  const hid = route.dark?.[0], fall = route.branches[0];
  if (!hid || !hid.core || !hid.quiet) return route;
  let i = 0;
  while (i < fall.n - 1 && fall.y[i] < edge - under) i++;
  hid.to = i * fall.step;
  hid.ease = [0, ease];
  return unseen(route);
}
