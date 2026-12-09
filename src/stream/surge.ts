import { registry } from '../hooks/registry';
import { plates } from '../metal/renderer';
import { blanksOn } from '../metal/wake';
import { clock } from '../world/clock';
import { STREAM } from './config';

// What happens when the category changes. Picking a category knocks the bar, and every card changes at once, each
// in its place. There are two ways of it, and STREAM.change.surge says which.
//
// With no surge sent, as it stands: the stream strikes at the press, in its places and on both sides together: each
// end of the bar, the first row's card, the stone, the second row's card and the rail. From the strike a band of
// light crosses each card once, from the edge its stream is on to the other, and prints the new card: ahead of the
// band the old card, behind it the new one. Nothing runs along the stream.
//
// With the surge: the old card goes as the new one comes on over it. From where the stream rests on each end of the
// bar a surge runs down that side at a steady speed, and each thing it passes answers as it passes: the first row's
// card is struck, the stone flares, the second row's card is struck, the rail and the meeting take a light strike.
// Every card is whole before the surge strikes the first of them.
//
// This module is the order and the timing of that, and the part of it that is the page's: which cards show and
// where. Everything is worked out from the presses so far and a time, so a frozen frame shows
// the same thing every time. The stream reads the same state (at) and does its own part: the surge in the line,
// the spring off a card that is struck, the strikes.

const C = STREAM.change;

// The stops of one side, as the stream gives them: how far along from the bar to the meeting each is, 0 to 1.
export interface Stops {
  // For each side: the first row's card, the stone, the second row's card, the rail.
  at: [number[], number[]];
  // Whether the stream has reached the bar, which is where a surge starts. If it has not, nothing plays.
  reached: () => boolean;
  // Whether the stream is on the card in a place. Where it is not, the card is asleep, a blank like every other,
  // and a press changes what it will be with nothing to see. With the blanks off it is showing, and changes with
  // the others at the press (C.fade). Nothing strikes it.
  on: (place: number) => boolean;
}

// A place the surge strikes, for the stream to turn into a landing of its own.
export type Stop = 'bar' | 'top' | 'stone' | 'side' | 'rail' | 'meet';
// loose is the share of its shards a strike throws: a card's throws them all, a light contact fewer.
export interface Strike { t: number; stop: Stop; side: number; hard: number; loose: number }

// A card that is showing: which, how much of it, and how far below its seat it is. Of two that cross in one place
// the one that is less there is marked as leaving, so the stream always has one card on the place to stand on.
// Where a band of light is crossing the place, both cards carry it: how far across the band has come, 0 to 1, how
// bright it is, and whether this is the card it prints or the one it takes away. The two are then one whole card
// between them, the new one from the edge the band set out from as far as the band and the old one beyond it, and
// alpha is the share of the place each has.
export interface Band { across: number; light: number; fresh: boolean }
export interface Showing { cat: number; slot: number; alpha: number; dy: number; leaving: boolean; band?: Band }

export interface State {
  // Something is still moving.
  busy: boolean;
  cards: Showing[];
  // For each of the four places a card stands: nothing while the card rests or changes, since under the stream
  // none is ever away, and once it is struck, below nothing as the stream springs off it. How far below its seat
  // the card coming in still is, and how much of it shows.
  give: number[];
  below: number[];
  shown: number[];
  // For each place: how far the card that is leaving has dropped while it is still there to be lain on, and how
  // clear the place is of both cards, 0 to 1: under the stream it never is.
  gone: number[];
  clear: number[];
  // Each surge that is running: its side, how far it has come from the bar, where 1 is the meeting and past 1 it
  // is going on down, and how much of it a later press has left.
  fronts: { side: number; phase: number; left: number }[];
  // The bar's jolt, in pixels. Each stone's flare and the meeting's, 0 to 1.
  knock: number;
  stone: [number, number];
  met: number;
}

interface Press { t: number; cat: number; stream: boolean; surge: boolean; asleep: boolean[] }
// A change in one place. One that is a band of light lands at end, and hurry is when a later press cut it short:
// from then it runs what is left of its way by end. faint: the stream was not on the card when it was picked, so
// no strike lit it and its band has less light (C.faint).
interface Change { at: number; from: number; to: number; unseen: boolean; fade: boolean; band: boolean; faint: boolean; end: number; hurry: number; via: { until: number; to: number }[] }

export interface SwapParts {
  bar: HTMLElement;
  // The rows of cards, top to bottom. layers[row][category] holds that category's cards for the row, and
  // cards[category][place] is a card, the places going by rows with the left one first. Each card stands in a
  // holder that can cut it (data-part="cut"), on a back that keeps it where it is while the holder moves
  // (data-part="back"), with its light beside it (data-part="glow"): src/components/lab/WorkLab.tsx.
  rows: HTMLElement[];
  layers: HTMLElement[][];
  cards: HTMLElement[][];
}

export interface Swap {
  // Pick a category. Wherever on the bar the press was, both sides start together.
  press(category: number): void;
  at(t: number): State;
  // The strikes of every press so far, and a number that changes when they do.
  strikes(): Strike[];
  // Each front: its side, when it leaves the bar, and when a later press cuts it off.
  fronts(): { side: number; t0: number; cut: number }[];
  version(): number;
  bind(stops: Stops | null): void;
  dispose(): void;
}

const smooth = (k: number) => { const q = Math.max(0, Math.min(1, k)); return q * q * (3 - 2 * q); };

export function mountSwap(parts: SwapParts, first = 0): Swap {
  const places = parts.cards[0].length, still = matchMedia('(prefers-reduced-motion: reduce)').matches, blanks = blanksOn();
  let base = first;
  let presses: Press[] = [];
  let stops: Stops | null = null;
  let changes: Change[][] = [];
  let fronts: { side: number; t0: number; cut: number }[] = [];
  let struck: Strike[] = [];
  let stones: number[][] = [[], []];
  let mets: number[] = [];
  let knocks: number[] = [];
  // For each place, when the surge strikes the card on it.
  let blows: number[][] = [];
  let quietAt = -1;
  let count = 0;
  let disposed = false;
  const hosts = parts.cards.map((set) => set.map((card) => card.querySelector('[data-kind="card"]')));
  // What a band of light is drawn with: each card's holder, its back and its light.
  const cuts = parts.cards.map((set) => set.map((card) => card.closest<HTMLElement>('[data-part="cut"]')));
  const backs = cuts.map((set) => set.map((cut) => cut?.querySelector<HTMLElement>('[data-part="back"]') ?? null));
  const glows = cuts.map((set) => set.map((cut) => cut?.querySelector<HTMLElement>('[data-part="glow"]') ?? null));

  // Everything that follows from the presses, in order.
  const plan = () => {
    const T = C.length, surge = C.surge;
    changes = Array.from({ length: places }, () => []);
    fronts = []; struck = []; stones = [[], []]; mets = []; knocks = [];
    blows = Array.from({ length: places }, () => []);
    const arrive: { t: number; slot: number; unseen?: boolean; fade?: boolean; away?: boolean }[] = [];
    // The strikes on the cards, as the surge comes to them: they are laid when the cards' changes are. With no
    // surge sent a stone's and a rail's are laid with them, each named by its stop.
    const due: { t: number; slot: number; side: number; cut: number; stop?: Stop }[] = [];
    presses.forEach((p, n) => {
      // A later press cuts in: what an earlier surge had not reached yet is left to the new one, which takes every
      // card from the top again and in order, and the earlier front dies where it is.
      const cut = n + 1 < presses.length ? presses[n + 1].t : Infinity;
      // No stream to run down, or none yet when the category was picked, or a visitor who asked for less motion:
      // every card changes at the press, the old one dropping away and the new one coming up from below, and
      // nothing strikes. A change that began so ends so, whenever the stream comes.
      if (!stops || !p.stream || still) {
        for (let slot = 0; slot < places; slot++) arrive.push({ t: p.t, slot, unseen: p.asleep[slot] });
        return;
      }
      // Where the stream runs every card changes at the press as well, together and in place (C.fade), whether the
      // stream is on it or not: none is away, so the stream keeps its seat on each. With the blanks on, a card the
      // stream is not on is a blank and stays one: what it will be changes with nothing to see.
      for (let slot = 0; slot < places; slot++) arrive.push(p.asleep[slot] && blanks ? { t: p.t, slot, unseen: true } : { t: p.t, slot, fade: true, away: p.asleep[slot] });
      // A stream that has not come down to the bar sends no surge, and strikes nothing.
      if (!p.surge) return;
      knocks.push(p.t);
      // No surge is sent: nothing runs along the stream. The bar is struck at the press, and everything else as
      // the band of this press sets out across the cards, which is at the press unless a band was still crossing:
      // on each side the first row's card, the stone, the second row's card and the rail. A card the stream is
      // not on is not struck, and neither is a place the category has no card for.
      if (!surge) {
        for (let side = 0; side < 2; side++) {
          if (p.t < cut) struck.push({ t: p.t, stop: 'bar', side, hard: C.knock, loose: C.loose });
          for (const slot of [side, 2 + side]) if (!p.asleep[slot] && parts.cards[p.cat][slot]) due.push({ t: p.t, slot, side, cut });
          due.push({ t: p.t, slot: side, side, cut, stop: 'stone' }, { t: p.t, slot: 2 + side, side, cut, stop: 'rail' });
        }
        return;
      }
      // When the surge reaches a place's row, timed by the two sides' mean: the two sides are not the same length,
      // and a row's two cards are still struck together.
      const ways = stops.at;
      const turn = (slot: number) => p.t + T * (ways[0][slot < 2 ? 0 : 2] + ways[1][slot < 2 ? 0 : 2]) / 2;
      // Both sides start at the press, each from where it rests on the bar, so the two fronts reach a row
      // together and the meeting together.
      for (let side = 0; side < 2; side++) {
        const t0 = p.t, at = ways[side];
        fronts.push({ side, t0, cut });
        const strike = (t: number, stop: Stop, hard: number, loose: number): void => { if (t < cut) struck.push({ t, stop, side, hard, loose }); };
        strike(t0, 'bar', C.knock, C.loose);
        // A card the stream is on is struck seat after the surge reaches its row. A card the stream is not on is
        // not struck, and neither is a place the category has no card for.
        for (const slot of [side, 2 + side]) if (!p.asleep[slot] && parts.cards[p.cat][slot]) due.push({ t: turn(slot) + C.seat, slot, side, cut });
        if (t0 + T * at[1] < cut) stones[side].push(t0 + T * at[1]);
        strike(t0 + T * at[1], 'stone', C.hard[2], 1);
        strike(t0 + T * at[3], 'rail', C.light, C.loose);
      }
      // Where the two fronts meet is the stream's own doing (sim.ts). The button takes its light then.
      if (p.t + T < cut) mets.push(p.t + T);
    });
    arrive.sort((a, b) => a.t - b.t);
    const newest = (t: number) => { let cat = base; for (const p of presses) if (p.t <= t) cat = p.cat; return cat; };
    const seat = still ? 0 : C.seat;
    // How long a change takes, and how far into it the new card can first be seen: in a cross, from the first.
    // The new card of one where no stream runs can be seen this long after the old one lets go.
    const span = (c: Change) => (c.fade ? C.fade : seat), solid = (c: Change) => (c.fade ? 0 : C.in + C.ghost * (C.seat - C.in));
    // When a change is over: a band of light when it lands.
    const endOf = (c: Change) => (c.band ? c.end : c.at + span(c));
    for (let slot = 0; slot < places; slot++) {
      let shown = base, open: Change | null = null;
      for (const e of arrive) {
        if (e.slot !== slot) continue;
        if (open && e.t >= endOf(open)) { shown = open.to; open = null; }
        const want = newest(e.t);
        if (want === (open ? open.to : shown)) continue;
        // A press that comes while a card is on its way in does not queue a second change: the card coming in becomes
        // the newest one. Once that card can be seen it is not swapped as it comes: it comes whole, and goes again
        // at once.
        if (open && e.t <= open.at + solid(open)) { open.via.push({ until: e.t, to: open.to }); open.to = want; open.faint = !!e.away; continue; }
        // A band of light that is still crossing is not waited out. It is given C.cut to land, and the newest
        // pick's band sets out as it lands. A press after that finds the newest pick's still waiting, and only
        // changes what it will print: two are never waiting for one place.
        if (open && open.band && e.t + C.cut < open.end) { open.hurry = e.t; open.end = e.t + C.cut; }
        const from: number = open ? open.to : shown, when: number = open ? endOf(open) : e.t;
        if (open) shown = open.to;
        const band = !!e.fade && !surge;
        open = { at: when, from, to: want, unseen: !!e.unseen, fade: !!e.fade, band, faint: !!e.away, end: band ? when + C.band[0] : 0, hurry: Infinity, via: [] };
        changes[slot].push(open);
        continue;
      }
    }
    // A card is whole by the time it is struck (C.fade). Only one that had to wait for the card before it to come
    // whole is later than that, and its strike waits for it. With no surge sent a strike comes as its band sets
    // out, with the card it takes away still whole: at the press, or as a band that was still crossing lands.
    for (const d of due) {
      let t = d.t;
      for (const c of changes[d.slot] ?? []) if (c.band ? c.at < t && t < c.end : !d.stop && c.at <= t && t < c.at + span(c)) t = endOf(c);
      if (t >= d.cut) continue;
      if (d.stop) {
        if (d.stop === 'stone') stones[d.side].push(t);
        struck.push({ t, stop: d.stop, side: d.side, hard: d.stop === 'stone' ? C.hard[2] : C.light, loose: d.stop === 'stone' ? 1 : C.loose });
        continue;
      }
      // With no surge sent the strike lands on the card its band takes away. Where the place held none, the new
      // card is printed on an empty place and nothing is struck there.
      if (!surge) {
        let on = base;
        for (const c of changes[d.slot] ?? []) if (c.at <= t) on = c.band && t < c.end ? c.from : c.to;
        if (!parts.cards[on]?.[d.slot]) continue;
      }
      struck.push({ t, stop: d.slot < 2 ? 'top' : 'side', side: d.side, hard: C.hard[d.slot < 2 ? 0 : 1], loose: 1 });
      blows[d.slot].push(t);
    }
    // In the order they land. Those of one moment go from the top down, the two sides of each together: the stream
    // throws for them in this order, so what it has to throw goes to the bar and the cards first.
    const rank = (e: Strike) => ['bar', 'top', 'side', 'stone', 'rail', 'meet'].indexOf(e.stop);
    struck.sort(surge ? (a, b) => a.t - b.t : (a, b) => a.t - b.t || rank(a) - rank(b) || a.side - b.side);
    const last = presses.length ? presses[presses.length - 1].t : -1;
    // A front goes on down past the meeting until it reaches the stream's leading end, which may be some way on.
    // With none, a band that was still crossing lands and the last one crosses.
    quietAt = surge ? last + C.length * 1.8 + C.seat + C.tail : last + C.cut + C.band[0] + C.tail;
    count++;
  };

  // Struck, the stream springs off the card and bounces to rest on it: below nothing here means away from the
  // card, and it never goes the other way, into it.
  const spring = (slot: number, t: number): number => {
    let v = Infinity;
    for (const k of blows[slot]) if (k <= t) v = Math.min(v, t - k);
    return v < C.spring[3] ? -Math.exp(-C.spring[1] * v) * Math.abs(Math.sin(C.spring[2] * v)) : 0;
  };
  // How far across its card a band of light has come: it sets out a frame after the strike (C.band[4]) at its
  // quickest, slows steadily to its landing pace (C.band[1], C.band[2]) and keeps that pace to the far edge, so the
  // last of its way takes no longer than the stretch before it. One that a later press cut short runs what was
  // left of its way the same, in the time it was given.
  const run = (q: number) => {
    const k = Math.max(0, Math.min(1, q)), [, quick, settle] = C.band, pace = 1 / (settle * (quick + 1) / 2 + 1 - settle);
    return k < settle ? pace * k * (quick - (quick - 1) * k / (2 * settle)) : 1 - pace * (1 - k);
  };
  const across = (c: Change, t: number): number => {
    const out = c.at + C.band[4], way = C.band[0] - C.band[4];
    if (t < c.hurry) return run((t - out) / way);
    return 1 - (1 - run((c.hurry - out) / way)) * (1 - run((t - c.hurry) / (c.end - c.hurry)));
  };
  const cache: { t: number; n: number; z: State | null } = { t: NaN, n: -1, z: null };
  const at = (t: number): State => {
    if (cache.z && cache.t === t && cache.n === count) return cache.z;
    const z: State = { busy: t < quietAt, cards: [], give: [], below: [], shown: [], gone: [], clear: [], fronts: [], knock: 0, stone: [0, 0], met: 0 };
    for (let slot = 0; slot < places; slot++) {
      let c: Change | null = null;
      for (const k of changes[slot]) if (k.at <= t) c = k;
      const u = c ? t - c.at : Infinity;
      // A cross that later presses have turned back to the card it set out from is no change.
      if (!c || (c.band ? t >= c.end : u >= (c.fade ? C.fade : C.seat)) || still || c.unseen || (c.fade && c.from === c.to)) {
        z.cards.push({ cat: c ? c.to : base, slot, alpha: 1, dy: 0, leaving: false });
        z.give.push(spring(slot, t)); z.below.push(0); z.shown.push(1); z.gone.push(Infinity); z.clear.push(0);
        continue;
      }
      let to = c.to;
      for (const v of c.via) if (t < v.until) { to = v.to; break; }
      if (c.band) {
        // The band of light: behind it the new card, ahead of it the old one, so the two are one whole card
        // between them from first to last and the stream keeps its seat. Its light dies over the last of its way
        // and is out as it lands, and on a card the stream is not on there is less of it from the first. The card
        // on the place is whichever has more of it.
        const k = across(c, t), light = (c.faint ? C.faint : 1) * (1 - smooth((k - C.band[3]) / Math.max(1e-6, 1 - C.band[3])));
        z.cards.push({ cat: c.from, slot, alpha: 1 - k, dy: 0, leaving: k >= 0.5, band: { across: k, light, fresh: false } });
        z.cards.push({ cat: to, slot, alpha: k, dy: 0, leaving: k < 0.5, band: { across: k, light, fresh: true } });
        z.give.push(spring(slot, t)); z.below.push(0); z.shown.push(k); z.gone.push(Infinity); z.clear.push(0);
        continue;
      }
      if (c.fade) {
        // The cross: as much as the new card has come, the old one has gone, so the two are one whole card between
        // them from first to last and the stream's light on the place holds. The card on the place is whichever is
        // more there.
        const shown = smooth(u / C.fade);
        z.cards.push({ cat: c.from, slot, alpha: 1 - shown, dy: 0, leaving: shown >= 0.5 });
        z.cards.push({ cat: to, slot, alpha: shown, dy: 0, leaving: shown < 0.5 });
        z.give.push(spring(slot, t)); z.below.push(0); z.shown.push(shown); z.gone.push(Infinity); z.clear.push(0);
        continue;
      }
      // Where no stream runs. The old card drops first and is gone at the end of its fall: faded from the start,
      // it would be a fade in place.
      let below = Infinity, shown = 0, gone = Infinity, faded = 1;
      if (u < C.out) {
        const q = u / C.out;
        gone = C.drop * q * (0.35 + 0.65 * q); faded = q * q * q;
        z.cards.push({ cat: c.from, slot, alpha: 1 - faded, dy: gone, leaving: true });
      }
      if (u >= C.in) {
        const q = (u - C.in) / (C.seat - C.in);
        // The new card comes up gathering speed and is stopped by its seat. It is solid before it gets there.
        below = C.rise * (1 - q ** C.arrive);
        shown = smooth((q - C.ghost) / 0.18);
        z.cards.push({ cat: to, slot, alpha: shown, dy: below, leaving: false });
      }
      z.give.push(0); z.below.push(below); z.shown.push(shown); z.gone.push(gone); z.clear.push(0);
    }
    for (const f of fronts) {
      const e = t - f.t0;
      const left = 1 - smooth((t - f.cut) / C.cut);
      if (e >= 0 && e < C.length * 1.8 && left > 0) z.fronts.push({ side: f.side, phase: e / C.length, left });
    }
    const since = (list: number[]) => { let e = Infinity; for (const k of list) if (k <= t) e = Math.min(e, t - k); return e; };
    const k = since(knocks);
    z.knock = k < 0.5 ? C.jolt * Math.exp(-k / 0.07) * Math.cos(k * 42) : 0;
    z.stone = [Math.exp(-since(stones[0]) / 0.45), Math.exp(-since(stones[1]) / 0.45)];
    z.met = Math.exp(-since(mets) / 0.5);
    cache.t = t; cache.n = count; cache.z = z;
    return z;
  };

  // ---- the page's part: which cards show and where, and each row's height
  const was = parts.cards.map((set) => set.map(() => ''));
  // How each card's holder cuts it and where its light stands, as last written, and whether any is written.
  const cutWas = parts.cards.map((set) => set.map(() => ''));
  const glowWas = parts.cards.map((set) => set.map(() => ''));
  // Which cards have been told to keep the light they have (src/metal/renderer.ts), as last told.
  const keptWas = parts.cards.map((set) => set.map(() => false));
  let marked = false;
  const flow = parts.rows.map(() => first);
  let wrote = '', knocked = '';
  // How many plates have been lit since the last frame: a card that comes into view has its plate lit there and
  // then (src/metal/renderer.ts), and that is what a change costs the frame it comes in.
  let lit = 0;
  const apply = (t: number) => {
    if (disposed) return;
    const z = at(t);
    const key = z.busy ? `${t}:${count}` : `rest:${count}`;
    if (key === wrote) return;
    wrote = key;
    const want = parts.cards.map((set) => set.map(() => 'hidden'));
    // Of two cards that cross in one place the page keeps whole the one that lies beneath, and gives the one over
    // it its amount: together they are a whole card from first to last, and the place never dims. The sets lie
    // in the categories' order, a later one over an earlier (src/components/lab/WorkLab.module.css). A card that
    // has no other to cross with, where a category has none for the place, comes or goes by its own amount.
    const crossing: number[][] = parts.cards[0].map(() => []);
    for (const c of z.cards) if (parts.cards[c.cat][c.slot] && c.dy === 0 && c.alpha < 1 && !c.band) crossing[c.slot].push(c.cat);
    const beneath = (c: Showing) => crossing[c.slot].length === 2 && c.cat === Math.min(...crossing[c.slot]);
    for (const c of z.cards) want[c.cat][c.slot] = c.band || (c.dy === 0 && (c.alpha >= 1 || beneath(c))) ? 'shown' : `${c.alpha.toFixed(3)}:${c.dy.toFixed(2)}`;
    // Where the stream runs the new cards of every place come into view at the press, and lit in one frame they
    // would be four plates where a change lit two, as each row's turn came. So no more than C.plates are lit
    // between one frame and the next, and what a press lights counts toward the frame that follows it. A place
    // over that is left as it stands for a frame: its new card then comes in at the amount the others have, which
    // in a cross's first frames is next to nothing. A held clock shows its frame whole, and so does a change where
    // no stream runs or less motion was asked for.
    const held = parts.cards[0].map(() => false);
    if (!still && !clock.isFrozen()) for (const c of z.cards) {
      if (c.dy !== 0 || !hosts[c.cat][c.slot] || was[c.cat][c.slot] !== 'hidden') continue;
      if (lit < C.plates) lit++; else held[c.slot] = true;
    }
    // What waits is written by the next frame, whatever the clock says then. And while any place waits, the bands
    // of the others wait with it at their start, unlit: all four set out in one frame however long a frame is.
    const waits = held.some(Boolean);
    if (waits) wrote = '';
    // Where a band of light is crossing, both cards of the place show whole, and the one that lies over the other
    // is cut at the band: its holder is moved across by the share that is not to show and its back is moved the
    // same way back, so the card stays where it is and only what shows of it changes. Nothing is laid out or drawn
    // again for it. A new card that lies over is uncovered from the edge the band set out from, and an old one is
    // taken away from that edge. A card with no other in the place is cut the same. Both cards carry the same
    // light, the middle of its line at the cut: the new card shows what is behind the cut and the old one what is
    // ahead of it, so the line has a body that lies over the cut and no part of it stands where no card is. The
    // cut stops just short of all and of nothing, so the plate of a card that is showing is never wholly out of
    // view, and that last sliver is the card's clear edge.
    let cutNow: string[][] | null = null, glowNow: string[][] | null = null;
    if (marked || z.cards.some((c) => c.band)) {
      const cut = cutNow = parts.cards.map((set) => set.map(() => '')), glow = glowNow = parts.cards.map((set) => set.map(() => ''));
      marked = false;
      for (let slot = 0; slot < places; slot++) {
        const pair = z.cards.filter((c) => c.slot === slot && c.band && parts.cards[c.cat][slot]);
        if (!pair.length) continue;
        marked = true;
        const over = pair.reduce((a, b) => (b.cat > a.cat ? b : a)), band = over.band!;
        // The left column's band runs to the right and the right column's to the left. share is how far across
        // the card the cut stands, in hundredths of its width, and the light is told how far that is from the
        // card's left edge.
        const way = slot % 2 ? -1 : 1, share = Math.round(Math.max(0.002, Math.min(0.998, waits ? 0 : band.across)) * 10000) / 100;
        for (const c of pair) {
          cut[c.cat][slot] = c === over ? (way * (band.fresh ? share - 100 : share)).toFixed(2) : 'whole';
          if (!waits && band.light > 0.001) glow[c.cat][slot] = `${(way > 0 ? share : 100 - share).toFixed(2)}:${band.light.toFixed(3)}`;
        }
      }
    }
    parts.cards.forEach((set, cat) => set.forEach((card, slot) => {
      if (held[slot]) return;
      const now = want[cat][slot];
      if (now === was[cat][slot]) return;
      was[cat][slot] = now;
      const host = hosts[cat][slot];
      if (host) plates.setShown(host, now !== 'hidden');
      const s = card.style;
      if (now === 'hidden') { s.visibility = 'hidden'; s.opacity = ''; s.translate = ''; return; }
      s.visibility = 'visible';
      if (now === 'shown') { s.opacity = ''; s.translate = ''; return; }
      const [alpha, dy] = now.split(':');
      s.opacity = alpha;
      s.translate = `0 ${dy}px`;
    }));
    // The cut and the light move by transform and opacity alone. A place that waits is left as it stands.
    if (cutNow && glowNow) parts.cards.forEach((set, cat) => set.forEach((_, slot) => {
      if (held[slot]) return;
      const cut = cutNow[cat][slot], glow = glowNow[cat][slot];
      if (cut !== cutWas[cat][slot]) {
        const kindOf = (state: string) => (state === '' || state === 'whole' ? state : 'cut');
        const holder = cuts[cat][slot], back = backs[cat][slot], kind = kindOf(cut);
        if (holder && back) {
          if (kind !== kindOf(cutWas[cat][slot])) { if (kind) holder.dataset.crossing = kind; else delete holder.dataset.crossing; }
          holder.style.transform = kind === 'cut' ? `translateX(${cut}%)` : '';
          back.style.transform = kind === 'cut' ? `translateX(${-Number(cut)}%)` : '';
        }
        cutWas[cat][slot] = cut;
      }
      if (glow !== glowWas[cat][slot]) {
        const light = glows[cat][slot], [at, lit] = glow.split(':');
        if (light) {
          if (!glow !== !glowWas[cat][slot]) { if (glow) light.dataset.lit = 'on'; else delete light.dataset.lit; }
          if (glow) { light.style.setProperty('--at', at); light.style.setProperty('--lit', lit); } else { light.style.removeProperty('--at'); light.style.removeProperty('--lit'); }
        }
        glowWas[cat][slot] = glow;
      }
    }));
    // A card a band is taking away keeps the light it had: its plate is not lit again for the knock, a scroll or
    // the pointer in the time it has left, so a place that shows two cards while its band crosses lights one. The
    // card that comes keeps its own in a frame that lights a plate for the first time, the press's and the one
    // after it (lit): a strike goes at the press, and its knock would light the struck cards again in the very
    // frames that light the new ones, over C.plates. When the band has landed no card is told to keep anything.
    const keep = parts.cards.map((set) => set.map(() => false));
    for (const c of z.cards) if (c.band && hosts[c.cat][c.slot] && (!c.band.fresh || lit > 0)) keep[c.cat][c.slot] = true;
    keep.forEach((set, cat) => set.forEach((on, slot) => {
      if (on === keptWas[cat][slot]) return;
      keptWas[cat][slot] = on;
      const host = hosts[cat][slot];
      if (host) plates.setKept(host, on);
    }));
    // A row's own layout holds the layer of the category it has settled on. Every card is one size, so which layer
    // that is moves nothing.
    parts.rows.forEach((_, row) => {
      const cats = z.cards.filter((c) => Math.floor(c.slot / 2) === row && !c.leaving).map((c) => c.cat);
      const settled = cats.every((c) => c === cats[0]) && !z.cards.some((c) => Math.floor(c.slot / 2) === row && (c.leaving || c.dy !== 0));
      if (settled && flow[row] !== cats[0]) {
        parts.layers[row].forEach((layer, cat) => { layer.dataset.current = String(cat === cats[0]); });
        flow[row] = cats[0];
      }
    });
    // The bar's words stand over the stream's canvas, each on its own. The jolt is handed to them and not set on
    // the bar: a bar that is moved gathers its words into itself, and they go under the canvas for as long.
    const jolt = z.knock ? `${z.knock.toFixed(2)}px` : '';
    if (jolt !== knocked) { knocked = jolt; if (jolt) parts.bar.style.setProperty('--knock', jolt); else parts.bar.style.removeProperty('--knock'); }
  };

  const press = (cat: number, t: number) => {
    // Presses that are long done are folded into where the cards stand, so the record never grows.
    if (!clock.isFrozen() && presses.length && t > quietAt + 1) { base = presses[presses.length - 1].cat; presses = []; plan(); }
    // Picking the category that is already showing, or already on its way, does nothing.
    if (cat === (presses.length ? presses[presses.length - 1].cat : base)) return;
    presses.push({ t, cat, stream: !!stops, surge: !!stops && stops.reached(), asleep: Array.from({ length: places }, (_, slot) => !!stops && !still && !stops.on(slot)) });
    presses.sort((a, b) => a.t - b.t);
    plan();
  };
  plan();
  const off = clock.onFrame((t) => { apply(t); lit = 0; });
  // streamPress(category, at) scripts a press for a filmstrip: at is the clock's time.
  registry.tool('streamPress', (cat: number, when: number) => press(cat, when));

  return {
    press(category: number) { press(category, clock.now()); apply(clock.now()); },
    at,
    strikes: () => struck,
    fronts: () => fronts,
    version: () => count,
    bind(next: Stops | null) { stops = next; plan(); },
    // A card that was keeping its light as the page's part is taken down is let go of.
    dispose() {
      disposed = true;
      off();
      keptWas.forEach((set, cat) => set.forEach((on, slot) => { const host = hosts[cat][slot]; if (on && host) plates.setKept(host, false); }));
    },
  };
}
