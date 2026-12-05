import { SCENE, type Cut } from './plan';
import type { Place } from './sky';
import styles from './scene.module.css';

// This picture's light: a soft ray from each dish toward one point over the word, and a small star at that point.
// A ray is one picture (the plan names its file), laid from the dish's feed and turned toward the point: brightest
// at the feed, wider and fainter as it rises, gone before its end. At rest the rays are faint and still.
// No ray reaches the form: each ends before the form's block, with room to spare, so nothing of theirs is ever
// behind the word or the fields. A dish the block hides has none.
// A key typed in the form makes one dish's ray a little brighter while a soft light rises along it and dissolves
// where the ray ends. A message sent brightens every ray together, a light rises along each, and when that light
// would have come to the point the star flares once and fades.
// Everything stands in one layer that slides with the dishes, so a ray stays on its dish. Only transforms and
// opacities change from frame to frame, and none does while nothing is on its way.
// With reduced motion nothing runs: the rays stand at their rest strength, and a message sent leaves the point a
// little brighter, and steady.

export interface Light {
  // Where everything stands now: the stage in the frame, the point, and the box the form's block hides (left, top,
  // right, foot; null where there is no block). Told at the start and at every new size.
  place(at: Place, point: readonly [number, number], hid: readonly [number, number, number, number] | null): void;
  typed(t: number): void;
  sent(t: number): void;
  // One light of the array's own, up one ray. Nothing where anything else is on its way.
  idle(t: number): void;
  // How lit the dishes' feeds and the star stand at rest, from 0 to 1. The plan's number at the start.
  rest(share: number): void;
  // How strong the rays stand at rest. None: the plan's number. 0: no rays, and no light up them.
  rays(share?: number): void;
  // What stands and what is on its way: for the test hooks.
  state(): { rest: number; rays: number; shown: number; flying: number; waiting: number; sent: boolean };
  // Puts what is on its way where it is at this time. False when nothing is left to move.
  frame(t: number): boolean;
  // Kept when the ray's picture can be drawn.
  ready: Promise<unknown>;
  dispose(): void;
}

// A key's light, a message's, or the array's own.
type Kind = 'key' | 'all' | 'own';

interface Ray {
  el: HTMLImageElement;
  // Its feed in the frame, which way the point is, how long and how wide it is laid, how strong beside the
  // strongest, and how much of that a ray of its length has. Brighter by so much while a key's light is on it.
  x: number;
  y: number;
  turn: number;
  long: number;
  wide: number;
  share: number;
  whole: number;
  more: number;
  was: string;
}

interface Pulse {
  el: HTMLElement;
  ray: number;
  from: number;
  run: number;
  kind: Kind;
  on: boolean;
  was: string;
  lit: string;
}

const make = <K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, parent: Element): HTMLElementTagNameMap[K] => { const e = document.createElement(tag); e.className = cls; parent.appendChild(e); return e; };
const clamp = (v: number, lo: number, hi: number): number => Math.min(hi, Math.max(lo, v));
const smooth = (v: number): number => { const t = clamp(v, 0, 1); return t * t * (3 - 2 * t); };

// How far along a line from (x, y), going (dx, dy) a pixel, a box is first met. 0 from inside it, Infinity where
// the line misses it.
const meets = (x: number, y: number, dx: number, dy: number, box: readonly [number, number, number, number]): number => {
  let near = 0, far = Infinity;
  for (const [p, d, lo, hi] of [[x, dx, box[0], box[2]], [y, dy, box[1], box[3]]] as const) {
    if (Math.abs(d) < 1e-9) { if (p < lo || p > hi) return Infinity; continue; }
    const a = (lo - p) / d, b = (hi - p) / d;
    near = Math.max(near, Math.min(a, b));
    far = Math.min(far, Math.max(a, b));
  }
  return near <= far ? near : Infinity;
};

export function mountBeams(host: HTMLElement, cut: Cut, reduced: boolean): Light {
  const N = cut.lands.length, T = SCENE.script.typed, S = SCENE.script.sent, G = SCENE.script.glow, I = SCENE.script.idle, Y = SCENE.rays;
  // Back to front: the rays, the touch of light on each dish's feed, the point, and what rises along the rays.
  const rays: Ray[] = cut.lands.map((l) => {
    const el = make('img', styles.ray, host);
    el.alt = '';
    el.decoding = 'async';
    el.src = `${SCENE.dir}/${Y.file}`;
    return { el, x: 0, y: 0, turn: 0, long: 0, wide: 0, share: l[2], whole: 0, more: 0, was: '' };
  });
  const glow = make('i', styles.glow, host);
  const touches = cut.lands.map(() => make('i', styles.touch, glow));
  // A fainter ray's dish has a smaller touch.
  touches.forEach((e, i) => { e.style.transform = `scale(${(0.5 + 0.5 * cut.lands[i][2]).toFixed(2)})`; });
  const point = make('i', styles.point, host), flare = make('i', styles.flare, point), halo = make('i', styles.halo, point), star = make('i', styles.star, point);

  const pool: Pulse[] = [];
  // The order the keys' lights take the rays in: every ray once before any comes again, and never the same twice.
  const coprime = (a: number, b: number): boolean => (b ? coprime(b, a % b) : a === 1);
  const step = [5, 3, 7].find((n) => coprime(n, N)) ?? 1;
  const order = cut.lands.map((_, i) => (i * step + 3) % N);
  // The rays a key's light takes, in that order.
  let turns: number[] = [];
  let next = 0, waiting = 0, last = -Infinity, went: number | null = null;
  // How lit the feeds and the star stand at rest, how strong the rays do, and how far a message has them all on
  // the way from there to their full light.
  let R = 0, low: number = Y.rest, full = 0;
  const was = { lit: '', burst: '', wide: '', star: '' };

  // A light is as wide as its ray, and longer than it is wide.
  const fit = (p: Pulse): void => {
    const r = rays[p.ray], long = Math.min(G.long * r.wide, r.long);
    Object.assign(p.el.style, { width: `${long.toFixed(1)}px`, height: `${r.wide.toFixed(1)}px`, left: `${(-long / 2).toFixed(1)}px`, top: `${(-r.wide / 2).toFixed(1)}px` });
  };
  const launch = (ray: number, from: number, run: number, kind: Kind): void => {
    const r = rays[ray];
    if (low <= 0 || r.long <= 0) return;
    let p = pool.find((q) => !q.on);
    if (!p) { p = { el: make('i', styles.pulse, host), ray: 0, from: 0, run: 0, kind, on: false, was: '', lit: '' }; pool.push(p); }
    Object.assign(p, { ray, from, run, kind, on: true, was: '', lit: '' });
    fit(p);
  };
  const flying = (): number => pool.reduce((n, p) => n + (p.on ? 1 : 0), 0);

  const set = (el: HTMLElement, key: keyof typeof was, prop: 'opacity' | 'transform', to: string): void => {
    if (was[key] === to) return;
    was[key] = to;
    el.style[prop] = to;
  };
  // The feeds' touches as one, and each ray by its own strength.
  const light = (): void => {
    set(glow, 'lit', 'opacity', (R + (1 - R) * full).toFixed(3));
    const all = low <= 0 ? 0 : low + (Y.lit - low) * full;
    for (const r of rays) {
      // A key's light adds less as a message's has every ray rise, so they all brighten together.
      const to = Math.min(Y.lit, all * (1 + r.more * (1 - full))) * r.share * r.whole, s = to.toFixed(4);
      if (s === r.was) continue;
      r.was = s;
      r.el.style.opacity = s;
    }
  };
  const rest = (share: number): void => {
    R = clamp(share, 0, 1);
    halo.style.opacity = R.toFixed(3);
    light();
  };
  rest(SCENE.rest);

  return {
    place(at, at0, hid) {
      // The small things' unit, as the stylesheet has it.
      const u = clamp(0.00058 * at.w, 0.8, 1.6);
      rays.forEach((r, i) => {
        const l = cut.lands[i];
        r.x = at.x + l[0] * at.k;
        r.y = at.y + l[1] * at.k;
        const far = Math.hypot(at0[0] - r.x, at0[1] - r.y), dx = far > 0 ? (at0[0] - r.x) / far : 0, dy = far > 0 ? (at0[1] - r.y) / far : -1;
        r.turn = Math.atan2(dy, dx);
        const least = Y.least * u;
        // A small far dish has no ray: many rays side by side would be a comb.
        let long = l[2] < Y.faint ? 0 : Y.reach * far;
        if (hid && long > 0) {
          // The ray's whole box stays clear of the block by a share of the block's width, however the layers
          // slide: so its middle line stays clear by that, the slide and half the ray's own width. That width is a
          // share of its length, so the longest ray that keeps clear is looked for between none and the whole.
          const clear = Y.clear * (hid[2] - hid[0]) + cut.plate.slide * at.w;
          const fits = (n: number): boolean => {
            const room = clear + Math.max(Y.spread * n, least) / 2;
            return n <= meets(r.x, r.y, dx, dy, [hid[0] - room, hid[1] - room, hid[2] + room, hid[3] + room]);
          };
          if (!fits(long)) {
            let lo = 0, hi = long;
            for (let n = 0; n < 16; n++) { const mid = (lo + hi) / 2; if (fits(mid)) lo = mid; else hi = mid; }
            long = lo;
          }
        }
        // A ray too short to be one is left out, and one a little longer is fainter: so none comes in at a stroke
        // as the window is made wider.
        r.whole = clamp(long / (Y.short * u) - 1, 0, 1);
        r.long = r.whole > 0 ? long : 0;
        r.wide = Math.max(Y.spread * r.long, least);
        r.was = '';
        Object.assign(r.el.style, {
          width: `${r.long.toFixed(2)}px`, height: `${r.wide.toFixed(2)}px`, top: `${(-r.wide / 2).toFixed(2)}px`,
          transform: `translate3d(${r.x.toFixed(2)}px,${r.y.toFixed(2)}px,0) rotate(${r.turn.toFixed(5)}rad)`,
          visibility: r.long > 0 ? '' : 'hidden',
        });
      });
      // A key's light goes up the rays that are there to be seen.
      turns = order.filter((i) => rays[i].whole >= 0.5);
      touches.forEach((e, i) => Object.assign(e.style, { left: `${rays[i].x.toFixed(2)}px`, top: `${rays[i].y.toFixed(2)}px` }));
      point.style.transform = `translate3d(${at0[0].toFixed(2)}px,${at0[1].toFixed(2)}px,0)`;
      // A light on its way stays on its ray, wherever that stands now.
      for (const p of pool) if (p.on) { p.was = ''; fit(p); }
      light();
    },

    typed(t) {
      // While a message's light is on its way a key adds none.
      if (reduced || !turns.length || went !== null) return;
      if (t - last >= T.gap && flying() < T.most && waiting === 0) {
        last = t;
        launch(turns[next++ % turns.length], t, T.run, 'key');
      } else if (waiting < T.queue) waiting++;
    },

    sent(t) {
      if (reduced) { point.setAttribute('data-steady', ''); return; }
      // One already on its way is not started again.
      if (went !== null && t < went + S.run + S.spread) return;
      went = t;
      waiting = 0;
      const all = order.filter((i) => rays[i].long > 0);
      all.forEach((i, n) => launch(i, t + (S.spread * n) / all.length, S.run, 'all'));
    },

    idle(t) {
      if (reduced || !I || !turns.length || went !== null || waiting > 0 || flying() > 0) return;
      launch(turns[next++ % turns.length], t, I.run, 'own');
    },

    rest,

    rays(share) {
      low = share === undefined ? Y.rest : clamp(share, 0, Y.lit);
      for (const r of rays) r.was = '';
      light();
    },

    state: () => ({ rest: R, rays: low, shown: rays.reduce((n, r) => n + (r.long > 0 ? 1 : 0), 0), flying: flying(), waiting, sent: went !== null }),

    frame(t) {
      if (reduced) return false;
      let busy = false;
      while (waiting > 0 && turns.length && t - last >= T.gap && flying() < T.most) {
        waiting--;
        last = t;
        launch(turns[next++ % turns.length], t, T.run, 'key');
      }
      if (waiting > 0 && turns.length) busy = true; else waiting = 0;
      for (const r of rays) r.more = 0;
      for (const p of pool) {
        if (!p.on) continue;
        const r = rays[p.ray], v = (t - p.from) / p.run;
        if (v >= 1 || r.long <= 0) {
          p.on = false;
          p.was = '';
          p.lit = '';
          Object.assign(p.el.style, { transform: 'scale(0)', opacity: '0' });
          continue;
        }
        busy = true;
        if (v < 0) continue;
        // It leaves the feed small, grows as the ray widens, slows as it rises and is gone at the ray's end. Its
        // whole box stays inside the ray's.
        const big = G.small + (1 - G.small) * v, half = (Math.min(G.long * r.wide, r.long) * big) / 2;
        const d = half + (r.long - 2 * half) * (1 - (1 - v) * (1 - v));
        const shown = smooth(v / G.rise) * (1 - smooth((v - G.hold) / (1 - G.hold)));
        const to = `translate3d(${(r.x + Math.cos(r.turn) * d).toFixed(1)}px,${(r.y + Math.sin(r.turn) * d).toFixed(1)}px,0) rotate(${r.turn.toFixed(4)}rad) scale(${big.toFixed(3)})`;
        if (to !== p.was) { p.was = to; p.el.style.transform = to; }
        const lit = ((p.kind === 'all' ? G.all : p.kind === 'key' ? G.key : G.own) * shown * (0.5 + 0.5 * r.share) * r.whole).toFixed(3);
        if (lit !== p.lit) { p.lit = lit; p.el.style.opacity = lit; }
        // A key's light has its ray a little brighter while it rises.
        if (p.kind !== 'all') r.more = Math.max(r.more, (p.kind === 'key' ? T.more : (I?.more ?? 0)) * Math.sin(Math.PI * v));
      }
      // A message's lights: the rays come to their full light as they rise and go back to their rest after. When
      // the light would have come in, the point flares.
      let burst = 0, wide = 0;
      full = 0;
      if (went !== null) {
        const come = went + S.run, peak = come + S.rise + S.spread, dark = come + S.spread + S.fade, done = Math.max(peak + S.flare, dark);
        if (t >= done) went = null;
        else {
          busy = true;
          full = S.lit * (t < come + S.spread ? smooth((t - went) / S.run) : 1 - smooth((t - come - S.spread) / S.fade));
          if (t >= come) {
            const fall = clamp((t - peak) / S.flare, 0, 1);
            burst = t < peak ? smooth((t - come) / (peak - come)) : (1 - fall) * (1 - fall);
            wide = t < peak ? burst : 1 + 0.15 * fall;
          }
        }
      }
      light();
      set(flare, 'burst', 'opacity', burst.toFixed(3));
      set(flare, 'wide', 'transform', `scale(${(0.35 + 0.65 * wide).toFixed(3)})`);
      set(star, 'star', 'transform', `scale(${(1 + 1.5 * burst).toFixed(3)})`);
      return busy;
    },

    ready: rays.length ? rays[0].el.decode().catch(() => undefined) : Promise.resolve(),

    dispose() {
      for (const e of [...rays.map((r) => r.el), glow, point, ...pool.map((p) => p.el)]) e.remove();
    },
  };
}
