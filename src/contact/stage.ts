import { LAUNCH as GATE, gated } from '../config/gates';
import { FOUND } from '../config/ridge';
import { registry } from '../hooks/registry';
import { lamp } from '../lamp/lamp';
import { CARD } from '../metal/mask';
import { plates } from '../metal/renderer';
import { WAKE, advance, asleep, band, blanksOn, edge, veil, type Band, type Start } from '../metal/wake';
import type { PadPiece } from '../pieces/pad/index';
import { FILL, HOST, LAUNCH, ROCKET, TABLE, TOWER, burn, climbed, climbs } from '../pieces/pad/layout';
import { STREAM } from '../stream/config';
import type { Box, Rail, Route } from '../stream/route';
import { routeThroughContact } from '../stream/route-contact';
import { fromUnder } from '../stream/route-gates';
import type { StreamHost } from '../skills/stage';
import { mountStream, type PlanContext, type Planned, type StreamHandle } from '../stream/stream';
import { clock } from '../world/clock';
import { tiers } from '../world/tier';
import { BOARD, CONTACT, LANDS, SHOW, highAt, onBoard, seatOn } from './board';
import { seatWithForm } from './seat-with-form';

// What the stream does to Contact. The page lays the section out. This hands the stream's planner the places
// (plan), and in every frame the stream draws it runs what the landing sets going (frame): the plate woken by its
// band, the stone lit from its rim to its middle, the rocket lit from its foot up and launched when the stone is
// full. All of it follows from how long the stream has been on the stone, so it runs back when the stream draws
// back: the rocket comes down, the stone goes dark from its middle out, and the plate goes back to sleep.

export interface ContactParts {
  page: HTMLElement;
  board: HTMLElement;
  contact: HTMLElement;
  pad: () => PadPiece | null;
  // The night ridge's block, where it stands (src/components/Ridge.tsx): this says how clear it is.
  ridge?: () => HTMLElement | null;
}

export interface ContactStage { dispose(): void }

// Lines along the stone's top face that what the landing throws comes to rest on, in the pad's units: from where
// across and how far toward the visitor to where. They run the stone's whole width, under the table too, where a
// shard is not drawn: one that came to rest there must not fall on through and show again under the stone.
const RESTS: [number, number, number, number][] = [[-316, 0, 316, 0], [-262, 150, 262, 150], [-262, -150, 262, -150]];
// How far round the table, the tower and the rocket the stream's shards are kept off, in units.
const CLEAR = 14;
// The engine's fire on the plate: how strongly it lights the plate's near edge at full thrust, and how far up the
// rocket has to have climbed, in units, for that light to have gone.
const FIRE = { on: 0.9, gone: 900 };
// How strongly the stream's leading end lights the sleeping plate. It falls a good way from the plate, so it is a
// faint light on the plate's near edge: any stronger, it took the knob's shadow from the room's light and threw it
// across the plate as one long bar.
const END = 0.25;
// The rocket has left the screen when its fire has, with room to spare: under a pixel of room, one rounding leaves
// the fire's tail standing cut at the top of the screen. Nothing of the fire is drawn further than `fire` units under
// the engine's mouth: its sheet runs PLUME.long units down from 13.5 over the mouth, and its last hundredth is
// faded to nothing (the rocket's fire.ts: read there and not brought in from there, which would load the rocket's
// fire with the page). Where the end of the fire already stands `left` pixels or more over the top of the screen at
// LAUNCH.end, the launch is over there, as it always was. Where it does not, the launch is over once the end of
// the fire stands `room` of the screen's height over the top of the screen, or `least` pixels where that is more
// (plan).
const GONE = { fire: 300, left: 8, room: 0.02, least: 16 };
// A jump of this many seconds in how long the stream has been on the stone is no passing of time: the page was
// opened there, or a still was asked for. Everything is put where it would have come to rest.
const JUMP = 1;

const clamp = (v: number) => Math.max(0, Math.min(1, v));
const ramp = (v: number, [a, b]: [number, number]) => { const k = clamp((v - a) / (b - a)); return k * k * (3 - 2 * k); };

export function mountContact(parts: ContactParts, host?: StreamHost): ContactStage {
  const q = <T extends HTMLElement = HTMLElement>(part: string) => parts.contact.querySelector<T>(`[data-part="${part}"]`)!;
  const title = q('title'), plate = q('plate'), content = q('content');
  const metal = plate.querySelector<HTMLElement>('[data-kind="card"]');

  let stream: StreamHandle | null = null, disposed = false;
  // The page's own count of how long the stream has been on the stone, in seconds. It runs up with the stream's and
  // comes down faster than it went up. It stops at `full`, when the launch is over: at LAUNCH.end, or later, once
  // the rocket has left the screen with its fire (plan).
  let full = FILL.run + LAUNCH.end;
  let lit = 0, before = 0, on = false, last = clock.now();
  const wake: Band = asleep(), wipe = new Float32Array(3), blanks = blanksOn();
  let size = { hw: 1, hh: 1, unit: 1 }, wore = '', held: number | null = null;
  let pointerOn = false, focusOn = false, entered: Start = [0, 0, -1, 0];
  let keepOff: Box[] = [], k = 1;
  // The stone's middle on the page, and the scale the pad is drawn at there (plan).
  let mid = { x: 0, y: 0 }, kp = 1;
  // Where the foot of the screen stands as the stream lands on the home page, where the plate and the rocket stand
  // side by side: the foot of the form (seat-with-form.ts, number 338). One for this mounting of Contact: it keeps
  // the foot of the form as it last read it.
  const withForm = seatWithForm(CONTACT, STREAM);
  // Where the route lands and where it comes in, on the page, for the light the stream's end lays on the blank.
  let route = { x0: 0, x1: 0, y1: 0 }, origin = { x: 0, y: 0 };
  // The night ridge's block as it was last written, and how clear it was written; and how far down the page the
  // stream's reading line is as its leading end goes to the stone (the route says it).
  let found: { el: HTMLElement | null; clear: string } = { el: null, clear: '' };
  let lands = 0;

  const set = (() => {
    const was = new Map<string, string>();
    return (key: string, el: HTMLElement, name: string, value: string) => { if (was.get(key) === value) return; was.set(key, value); el.style.setProperty(name, value); };
  })();

  const measure = () => { size = { hw: plate.offsetWidth / 2, hh: plate.offsetHeight / 2, unit: plate.offsetWidth / CARD.width }; };
  const sized = new ResizeObserver(measure);
  sized.observe(plate);
  measure();

  const plan = (c: PlanContext): Planned => {
    const B = c.box(parts.board), top = c.box(parts.contact).t;
    // On a screen of one column the pad stands under the plate, as wide as its own host: everything of it is
    // placed from where its host is. On a wide screen it is where the board has it.
    const narrow = !matchMedia(`(min-width: ${BOARD.least}px)`).matches, host = q('pad'), H = c.box(host);
    k = narrow ? (H.r - H.l) / HOST.wide : (B.r - B.l) / BOARD.w;
    // Where the night ridge stands the pad is smaller than the board's scale draws it and its stone stands higher
    // (FAR in ./board.ts). There too everything of the pad is placed from where its host is, at the host's own
    // scale, and the board keeps its scale for everything else: where the stream comes in, how it turns, the seat.
    const own = narrow || host.dataset.far === 'on';
    kp = own ? (H.r - H.l) / HOST.wide : k;
    mid = own ? { x: (H.l + H.r) / 2, y: H.b - HOST.up * kp } : { x: B.l + CONTACT.pad.x * k, y: top + CONTACT.pad.y * k };
    const at = ([x, y]: [number, number]) => ({ x: mid.x + (x - CONTACT.pad.x) * kp, y: mid.y + (y - CONTACT.pad.y) * kp });
    const land = at(LANDS);
    // There it falls beside the plate, as it falls beside Work's cards, and turns in to the stone under the plate.
    const N = STREAM.work.narrow, L = STREAM.pad.lane, pb = c.box(plate);
    const lane = Math.max(pb.r + N.least * c.unit, Math.min(c.width - N.edge * c.unit, pb.r + N.clear * c.unit));
    // Under the gates (src/config/gates.ts), on the whole page, nothing of it is drawn beside the plate: it comes
    // down the page unseen to a place under the plate, over where it lands, and first shows at the plate's lower
    // edge, as if it came out from under the plate. From there it falls to the stone as it did.
    const gates = narrow && !!c.from && gated();
    const via = !narrow ? undefined : gates ? [{ x: land.x, y: pb.b - (GATE.under + GATE.turn) * c.unit - STREAM.pad.turn * k * 0.5 }] : [{ x: lane, y: c.box(title).t - L[0] * c.unit }, { x: lane, y: pb.b + L[1] * c.unit }];
    const from = c.from ?? (narrow ? { x: lane, y: STREAM.route.start * c.unit } : { x: B.l + CONTACT.in * k, y: STREAM.route.start * c.unit });
    const rests: Rail[] = RESTS.map(([x0, z0, x1, z1]) => { const a = at(onBoard(x0, 0, z0)), b = at(onBoard(x1, 0, z1)); return { ax: a.x, ay: a.y, bx: b.x, by: b.y, half: c.unit }; });
    // The table, the tower and the rocket, as one box from the tower's lamp down to the table's near legs.
    const a = at(onBoard(Math.min(TABLE.l, TOWER.l) - CLEAR, TOWER.lamp + CLEAR, 0)), b = at(onBoard(Math.max(TABLE.r, ROCKET.fin) + CLEAR, 0, TABLE.deep / 2 + CLEAR));
    keepOff = [c.box(plate), c.box(title), { l: a.x, t: a.y, r: b.x, b: b.y }];
    route = { x0: from.x, x1: land.x, y1: land.y };
    // Where the page itself is in the document, so a place on it can be told to a plate as a place on the screen.
    const pr = parts.page.getBoundingClientRect();
    origin = { x: pr.left + scrollX, y: pr.top + scrollY };
    // The seat is where the foot of the screen stands on the page as the stream lands. Where the plate and the rocket
    // stand side by side and the stream comes down into Contact from the page above (c.from), which is the home
    // page, it is the foot of the form: the rocket takes off as soon as the whole form is on the screen (number
    // 338). One column keeps the seat it had, the stone's foot seatOn above the foot of the screen: the rocket stands
    // under the form there, so a launch with the form whole would be under the foot of the screen. Contact's own
    // page has no stream to land (alone.ts): it keeps that seat too, and with it the count of its launch.
    const make = (seat: number): Route => routeThroughContact({ width: c.width, unit: c.unit, view: c.view, board: k, from, joined: !!c.from, via, hidden: narrow && !!c.from, land, inward: -1, seat, rests });
    // The foot of the section on the page: under the stone where the page is one column, and where the board has it
    // on a wide screen, wherever the stone stands on that board.
    const foot = narrow ? mid.y + (CONTACT.h - CONTACT.pad.y) * k : top + CONTACT.h * k;
    const way = !narrow && c.from ? withForm(make, c, content, top, k) : make(foot + seatOn(c.view / k) * k);
    // The stretch it is not drawn on ends a little above the plate's lower edge, and it is whole within a few units
    // of there: the plate lies over the stream's drawing, so the first that is seen of it is at that edge.
    if (gates) fromUnder(way, pb.b, GATE.under * c.unit, GATE.ease * c.unit);
    // The rocket has to leave the screen. By LAUNCH.end it has climbed 1065 units. On a laptop's screen (1728 by
    // 1117) that puts the end of its fire 17 pixels over the top, and the launch is over: nothing of it is changed
    // in a window where the end of the fire already stands GONE.left pixels over the top by then. In a window
    // taller for its width (half of a wide monitor, a 4K monitor at its full size, a tablet, a monitor turned
    // upright) it stopped in view and stood there, over whatever of the page was behind it. There the count runs
    // on, along the same climb, until the end of the fire has GONE's room over the top of the window: as long as
    // the climb takes. The top is taken where it stands as the stream lands, and the route itself says where that
    // is: how far down the page its reading line has come when the leading end goes to the stone (the floor of its
    // last point), with the top of the screen STREAM.anchor of the screen's height above that line. The top never
    // stands further over the stone with the stream on it. The pad is drawn on a canvas of whole pixels, set to its
    // host from the host's foot up, so its picture can be smaller than the board's scale says, by half a pixel in
    // the host's width and half in its height: a pixel or two, this high. Both rooms are asked of the smallest
    // picture it can be. Where the page is one column the pad's own mask takes the rocket, and the count stops
    // where it did.
    const fall = way.branches[0], roof = fall.floor[fall.n - 1] - STREAM.anchor * c.view;
    lands = fall.floor[fall.n - 1];
    const small = ((H.r - H.l - 0.5) / HOST.wide) * ((H.b - H.t) / (H.b - H.t + 0.5));
    // How far the rocket has to have climbed for the end of its fire to stand so many pixels over the top.
    const up = (over: number) => highAt((H.b - roof + over) / small - HOST.up) + GONE.fire - ROCKET.mouth;
    full = FILL.run + (narrow || climbed(LAUNCH.end) >= up(GONE.left) ? LAUNCH.end : climbs(up(Math.max(GONE.room * c.view, GONE.least))));
    return {
      route: way,
      after: frame,
      off: (x, y) => keepOff.some((o) => x >= o.l && x <= o.r && y >= o.t && y <= o.b),
    };
  };

  const frame = (t: number) => {
    if (disposed) return;
    const whole = !stream || !stream.runs(), pad = parts.pad();
    const dt = Math.max(0, t - last);
    last = t;
    const since = whole ? 0 : stream!.since('land'), d = since - before, jump = Math.abs(d) > JUMP;
    before = since;
    on = since > 0 && (d > 0 || (d === 0 && on));
    // The stream's own count stops at its ceiling (STREAM.pad.follow, which the stream keeps in 32 bits). Standing
    // there it no longer says that time passes, and a count of the page's that came down on a short trip away got
    // back only what the stream's count got back: it stood short of `full` for as long as the visitor stayed, the
    // rocket hung over its table. With the stream on the stone and its count at the ceiling, the page's count runs
    // on by the frame's own time. Under the ceiling a frame in which the stream's count did not move adds nothing:
    // a screen that draws more often than the stream steps has such frames, and they must not be counted twice.
    lit = Math.max(0, Math.min(full, lit + (d > 0 ? d : d < 0 ? d * (lit > FILL.run ? LAUNCH.back : FILL.back) : on && since >= Math.fround(STREAM.pad.follow) ? dt : 0)));
    if (jump) lit = on ? full : 0;

    // With the stream not running, the plate is awake, the stone is lit and the rocket stands on its table.
    const fill = whole ? 1 : clamp(lit / FILL.run), age = whole ? 0 : lit - FILL.run;
    if (pad) {
      const hit = whole ? null : stream!.struck('stone');
      pad.setFill(fill);
      pad.setLaunch(age);
      pad.setStream(hit ? hit.on : 1, hit ? t - hit.at : 60);
    }

    // The plate: one band, from its corner nearest the landing when the stream wakes it.
    const { hw, hh, unit } = size, struck = edge(hw * (2 * SHOW.from[0] - 1), hh * (2 * SHOW.from[1] - 1), hw, hh);
    // The plate is the first thing the landing brings on, so it is the last to go: it stays awake until the rocket is
    // down and the stone has all but gone dark, and its band is back as the stone's last light goes.
    const streamOn = whole || on || lit > WAKE.cross * FILL.back, pointer = pointerOn || focusOn;
    if (held !== null) { wake.across = held; wake.from = struck; }
    else if (!blanks) { wake.across = 1; wake.from = struck; }
    else if (jump || whole) { wake.across = streamOn || pointer ? 1 : 0; wake.from = struck; wake.stream = true; }
    else advance(wake, streamOn, pointer, struck, entered, dt);
    const awake = wake.across >= 1, burning = awake ? 0 : band(wipe, hw, hh, unit, wake.from, wake.across);
    if (metal) {
      const sx = origin.x - clock.view.x, sy = origin.y - clock.view.y;
      // The stream's leading end lights the blank as it falls past: it is about where the scroll has it, on the line
      // it falls down, and on the stone once it has landed.
      const landY = route.y1 + sy, y = on ? landY : Math.min(landY, STREAM.anchor * clock.view.h);
      plates.setEnd(metal, route.x0 + (route.x1 - route.x0) * clamp(landY > 0 ? y / landY : 1) + sx, y, whole ? 0 : END);
      // The engine's fire lights the plate's near edge until the rocket has climbed away.
      const fire = whole ? 0 : burn(age) * FIRE.on * clamp(1 - climbed(age) / FIRE.gone), engine = onBoard(0, ROCKET.mouth + climbed(age), 0);
      plates.setStream(metal, mid.x + (engine[0] - CONTACT.pad.x) * kp + sx, mid.y + (engine[1] - CONTACT.pad.y) * kp + sy, fire);
      plates.setBand(metal, awake ? null : wipe, burning);
    }
    const words = veil(awake ? null : wipe, hw, hh, unit);
    if (words !== wore) { wore = words; content.style.setProperty('--veil', words); }
    set('content:p', content, 'pointer-events', wake.across > 0.5 ? 'auto' : 'none');
    plate.toggleAttribute('data-awake', wake.across > 0);
    set('title:o', title, 'opacity', ramp(wake.across, SHOW.title).toFixed(3));
    // The night ridge (src/components/Ridge.tsx) is found by the stream's light, as the room behind Skills is
    // (src/skills/stage.ts). Nothing of it is seen until the stream is near: it comes up over the last of the
    // way the page has to go before the stream lands (the stream lands early or late against the scroll here, so
    // the route's own line is read, not the stone's place), stands at its rest when the stream lands, and goes
    // to whole as the stone fills. It goes back the same way as the stream draws back. Where no stream runs it
    // is whole. The block is its own to keep: it is made when the pad is and may be made again, so what was
    // written is kept with the block it was written on.
    const place = parts.ridge?.() ?? null;
    if (place) {
      const down = lands + origin.y - clock.view.y - STREAM.anchor * clock.view.h;
      const near = on ? 1 : 1 - clamp(down / (FOUND.near * clock.view.h));
      const clear = (whole ? 1 : ramp(near, [0, 1]) * (FOUND.rest + (1 - FOUND.rest) * ramp(fill, [0, 1]))).toFixed(3);
      if (place !== found.el || clear !== found.clear) { found = { el: place, clear }; place.style.opacity = clear; }
    }
  };

  // Where the stream cannot run at all, the page is whole.
  const idle = clock.onFrame((t) => { if (!stream?.runs()) frame(t); });

  // A pointer put on the plate wakes it. A pointer at rest that the page is scrolled under does not: it has to move.
  let where = { x: NaN, y: NaN };
  const moved = (e: PointerEvent) => {
    if (e.pointerType === 'touch') return;
    const was = where;
    where = { x: e.clientX, y: e.clientY };
    const r = plate.getBoundingClientRect(), inside = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (!inside) { pointerOn = false; return; }
    if (pointerOn || Number.isNaN(was.x) || (was.x === where.x && was.y === where.y)) return;
    pointerOn = true;
    entered = edge(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2, r.width / 2, r.height / 2);
  };
  const left = () => { pointerOn = false; };
  const tapped = (e: PointerEvent) => {
    if (e.pointerType !== 'touch') return;
    const r = plate.getBoundingClientRect();
    pointerOn = e.clientX >= r.left && e.clientX <= r.right && e.clientY >= r.top && e.clientY <= r.bottom;
    if (pointerOn) entered = edge(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2, r.width / 2, r.height / 2);
  };
  addEventListener('pointermove', moved, { passive: true });
  addEventListener('pointerdown', tapped, { passive: true });
  document.documentElement.addEventListener('pointerleave', left);
  const focusIn = () => { focusOn = true; entered = edge(0, -size.hh, size.hw, size.hh); }, focusOut = (e: FocusEvent) => { if (!plate.contains(e.relatedTarget as Node | null)) focusOn = false; };
  plate.addEventListener('focusin', focusIn);
  plate.addEventListener('focusout', focusOut);

  const asked = new URLSearchParams(location.search).get('wake');
  if (asked !== null) held = clamp(Number(asked));
  registry.tool('contactWake', (amount?: number) => { held = amount === undefined ? null : clamp(amount); });
  registry.tool('contactState', () => ({ lit, on, fill: clamp(lit / FILL.run), launch: lit - FILL.run, across: wake.across, off: keepOff }));

  lamp.bind();
  tiers.detect();
  stream = host ? host(plan) : mountStream(parts.page, { plan });

  return {
    dispose() {
      disposed = true;
      idle();
      sized.disconnect();
      removeEventListener('pointermove', moved);
      removeEventListener('pointerdown', tapped);
      document.documentElement.removeEventListener('pointerleave', left);
      plate.removeEventListener('focusin', focusIn);
      plate.removeEventListener('focusout', focusOut);
      if (!host) stream?.dispose();
    },
  };
}
