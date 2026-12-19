'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { AHEAD, ARRIVE, AWAY, CUTS, DIM, DIR, FADE, GATES, PICTURES, REACH, SEAT, STAND, VERSION, type Place } from '../config/gates';
import { CUTS as PIER_CUTS, DIR as PIER_DIR, PICTURE, PIER, STONE } from '../config/walls';
import { HOST } from '../pieces/pad/layout';
import type { Whole } from '../whole/hub';
import { clock } from '../world/clock';
import { pageHeight } from '../config/page-height';
import { webgl } from '../world/device';
import { loading } from '../world/loading';
import { follow } from './passing';

// The painted places behind the page under the gates (src/config/gates.ts): the ruin towers at Work's head, the
// ruins behind the cards, the smelter's far wall, the cavern's wall at Skills' two edges, Contact's night sky and
// the ground under the pad. And the seat of each Sun stone at Work's head: the quarry's own pier.
// They are plain pictures in the page, under everything the page says and under the stream's drawing. Nothing in
// them is lit by the stream but the two seats, and nothing in them moves but the whole picture: each passes at a
// pace of its own as the page is scrolled, the further off the slower, by a transform alone (passing.ts). With
// reduced motion each stands where it is laid and the seats are lit from the start.
// Nothing of it is in the page on any other screen, before the visitor's first scroll, or with no WebGL (a page
// with no stream keeps the plain column it had). Each picture is asked for only once its place is within a
// screen of the window, and is let go again when its place is far off.

const WORK = 'work';
const CONTACT = 'contact';
const CALM = '(prefers-reduced-motion: reduce)';
type Rules = Readonly<Record<string, string>>;
const NONE: Rules = {};
let fetched: Promise<Rules> | undefined;
const rules = () => (fetched ??= import('./Places.module.css').then((sheet) => sheet.default));

// A picture as the page writes it: an AVIF at the cut the screen is for, and for a browser that reads no AVIF the
// WebP, which there is at the last and smallest cut alone.
const picture = (name: Place) => {
  const P = PICTURES[name], plain = `${DIR}/${name}-${CUTS[CUTS.length - 1].name}.webp?v=${VERSION}`;
  const sources = CUTS.map((c) => `<source${c.when ? ` media="${c.when}"` : ''} type="image/avif" srcset="${DIR}/${name}-${c.name}.avif?v=${VERSION}">`);
  return { __html: `<picture>${sources.join('')}<img src="${plain}" alt="" width="${P.w}" height="${P.h}" decoding="async"></picture>` };
};
const pier = (name: string) => {
  const sources = PIER_CUTS.flatMap((c) => ['avif', 'webp'].map((kind) => `<source${c.when ? ` media="${c.when}"` : ''} type="image/${kind}" srcset="${PIER_DIR}/${name}-${c.name}.${kind}">`));
  return { __html: `<picture>${sources.join('')}<img src="${PIER_DIR}/${name}-${PIER_CUTS[PIER_CUTS.length - 1].name}.webp" alt="" width="${PIER.wide}" height="${PIER.tall}" decoding="async"></picture>` };
};
const NAMES = Object.keys(PICTURES) as Place[];
const PAINTED = Object.fromEntries(NAMES.map((name) => [name, picture(name)])) as Record<Place, { __html: string }>;
const SEATS = { stone: pier('pier-front'), lit: pier('pier-front-lit') };

// A stretch of the page a picture shows in, and the picture's own box at rest inside it. A picture that passes
// slower than the page is laid longer than its stretch, or stands off its place, by what its pace takes.
interface Zone { name: Place; top: number; tall: number; rest: number; long: number; copies: number; lag: number; gain: number; ends: [boolean, boolean] }
interface Seat { left: number; top: number; wide: number; tall: number; turned: boolean; at: [number, number]; round: number }
interface Plan { wide: number; zones: Zone[]; seats: Seat[] }

const two = (n: number) => Math.round(n * 100) / 100;

export function Places({ page, hub }: { page: () => HTMLElement | null; hub: Whole }) {
  const root = useRef<HTMLDivElement>(null);
  const last = useRef('');
  const told = hub.told();
  const [gates, setGates] = useState(false), [calm, setCalm] = useState(true), [shown, setShown] = useState(false);
  const [plan, setPlan] = useState<Plan | null>(null);
  const [near, setNear] = useState<readonly Place[]>([]);
  const [styles, setStyles] = useState<Rules>(NONE);

  useEffect(() => {
    const narrow = matchMedia(GATES), less = matchMedia(CALM);
    const is = () => { setGates(narrow.matches && webgl()); setCalm(less.matches); };
    is();
    narrow.addEventListener('change', is);
    less.addEventListener('change', is);
    return () => { narrow.removeEventListener('change', is); less.removeEventListener('change', is); };
  }, []);

  // Never before the visitor's first scroll, and never while the page is covered.
  useEffect(() => {
    if (shown || !gates) return;
    let scrolled = scrollY > 0;
    const look = () => { if (scrolled && !loading.covered()) setShown(true); };
    const moved = () => { scrolled = true; look(); };
    look();
    const heard = loading.subscribe(look);
    addEventListener('scroll', moved, { passive: true });
    return () => { heard(); removeEventListener('scroll', moved); };
  }, [shown, gates]);

  const want = gates && shown;
  useEffect(() => {
    if (!want || styles !== NONE) return;
    let here = true;
    void rules().then((got) => { if (here) setStyles(got); }, () => undefined);
    return () => { here = false; };
  }, [want, styles]);
  const up = want && styles !== NONE;

  // Where everything stands, read off the page: again whenever the page's size changes.
  useEffect(() => {
    const host = page();
    if (!host || !up) { last.current = ''; setPlan(null); return; }
    const keep = (next: Plan | null) => { const said = JSON.stringify(next); if (said !== last.current) { last.current = said; setPlan(next); } };
    const there = (el: Element | null | undefined): el is Element => !!el && el.getClientRects().length > 0;
    const place = () => {
      const box = host.getBoundingClientRect(), wide = box.width, tall = pageHeight();
      if (!(wide > 0 && tall > 0)) { keep(null); return; }
      const at = (el: Element) => { const r = el.getBoundingClientRect(); return { l: r.left - box.left, t: r.top - box.top, r: r.right - box.left, b: r.bottom - box.top }; };
      const high = (name: Place) => (wide * PICTURES[name].h) / PICTURES[name].w;
      const zones: Zone[] = [], seats: Seat[] = [];
      // A plate: its line `row` lies on the anchor at the moment the anchor is `at` of the way down the screen.
      const plate = (name: 'head' | 'wall' | 'sky' | 'ground', anchor: number, top: number, foot: number, ends: [boolean, boolean]) => {
        const lag = PICTURES[name].pace - 1, h = high(name), S = STAND[name];
        // Near the foot of the page the anchor never comes that far up the screen: the moment is then the page's end.
        const when = Math.max(S.at, Math.min(1, (box.top + scrollY + anchor - (document.documentElement.scrollHeight - tall)) / tall));
        const rest = anchor + (-S.row * h + lag * ((0.5 - when) * tall - h / 2)) / (1 + lag);
        zones.push({ name, top: two(top), tall: two(Math.max(0, foot - top)), rest: two(rest - top), long: two(h), copies: 1, lag: two(lag), gain: two(1 + h / (2 * (0.5 + REACH) * tall)), ends });
      };
      // A tile: laid past both ends of its stretch by as far as it falls behind the page on its way through.
      const tile = (name: 'ruins' | 'edges', top: number, foot: number) => {
        const lag = PICTURES[name].pace - 1, h = high(name), run = Math.max(0, foot - top), over = Math.ceil((Math.abs(lag) * (run + tall)) / 2) + 8;
        const copies = Math.ceil((run + 2 * over) / h), long = copies * h;
        zones.push({ name, top: two(top), tall: two(run), rest: two((run - long) / 2), long: two(long), copies, lag: two(lag), gain: two(1 + long / (2 * (0.5 + REACH) * tall)), ends: [true, true] });
      };

      const work = document.getElementById(WORK), grid = work?.querySelector('[data-shades]'), foot = work?.lastElementChild, rail = foot?.firstElementChild;
      const stones = work ? [...work.querySelectorAll('[data-gate]')].filter(there) : [];
      const desk = host.querySelector('[data-still="desk"]'), skills = desk?.closest('section'), rows = skills ? [...skills.querySelectorAll('[data-part="row"]')].filter(there) : [];
      const contact = document.getElementById(CONTACT), pad = contact?.querySelector('[data-part="pad"]');
      if (work && there(grid) && stones.length === 2) {
        const w = at(work), g = at(grid), [a, b] = stones.map(at), mid = (a.t + a.b + b.t + b.b) / 4;
        // The ruins first, so the towers lie over them: a stretch's end is a cover of the page's ground, and the
        // ruins' cover would cut the towers' feet off on a level line where the two stretches lie over each other.
        tile('ruins', g.t - FADE / 3, g.b + FADE / 2);
        plate('head', mid, w.t, g.t + FADE, [true, false]);
        // The seat: the pier's socket has its middle at the stone's. The right one is turned over.
        for (const [i, s] of [a, b].entries()) {
          const k = (PICTURE.unit * (s.r - s.l)) / STONE, x = (s.l + s.r) / 2, y = (s.t + s.b) / 2, turned = i === 1;
          seats.push({ left: two(x - (turned ? PIER.wide - PIER.seat[0] : PIER.seat[0]) * k), top: two(y - PIER.seat[1] * k), wide: two(PIER.wide * k), tall: two(PIER.tall * k), turned, at: [two(x), two(y)], round: two((s.r - s.l) / 2) });
        }
        // The far wall ends where the desk's picture begins: that picture is not seen through, and a wall still
        // showing at its top edge would be cut off there on a level line.
        if (there(rail) && skills) plate('wall', at(rail).t, g.b + FADE / 2, there(desk) ? Math.min(at(desk).t, at(skills).t + FADE / 2) : at(skills).t, [true, true]);
      }
      if (rows.length) tile('edges', at(rows[0]).t - FADE / 2, at(rows[rows.length - 1]).b + FADE / 2);
      if (contact && there(pad)) {
        const c = at(contact), p = at(pad), stone = p.b - (HOST.up * (p.r - p.l)) / HOST.wide, ground = high('ground');
        // The ridge's line lies on the far edge of the pad's ground, which is 42% of the way down its picture.
        plate('sky', stone + (0.42 - STAND.ground.row) * ground, c.t, c.b, [true, false]);
        plate('ground', stone, stone - STAND.ground.row * ground, c.b + ground, [false, false]);
      }
      keep(zones.length ? { wide: two(wide), zones, seats } : null);
    };
    place();
    const seen = new ResizeObserver(place);
    seen.observe(host);
    addEventListener('resize', place, { passive: true });
    return () => { seen.disconnect(); removeEventListener('resize', place); };
  }, [page, up]);

  // A picture is in the page only while its stretch is near: from when it is within a screen of the window until
  // it is AWAY screens off again, so the page never holds all six.
  const here = plan ? plan.zones.map((z) => z.name).join() : '';
  useEffect(() => {
    const el = root.current;
    if (!el || !here) return;
    const named = (e: IntersectionObserverEntry) => (e.target as HTMLElement).dataset.place as Place;
    const seen = new IntersectionObserver((all) => {
      const found = all.flatMap((e) => (e.isIntersecting ? [named(e)] : []));
      if (found.length) setNear((had) => (found.every((n) => had.includes(n)) ? had : [...new Set([...had, ...found])]));
    }, { rootMargin: `${AHEAD * 100}% 0px` });
    const gone = new IntersectionObserver((all) => {
      const lost = all.flatMap((e) => (e.isIntersecting ? [] : [named(e)]));
      if (lost.length) setNear((had) => (lost.some((n) => had.includes(n)) ? had.filter((n) => !lost.includes(n)) : had));
    }, { rootMargin: `${AWAY * 100}% 0px` });
    for (const zone of el.querySelectorAll('[data-place]')) { seen.observe(zone); gone.observe(zone); }
    return () => { seen.disconnect(); gone.disconnect(); };
  }, [here]);

  // A picture comes up once it is read, and not before.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const read = (e: Event) => { if (e.target instanceof HTMLImageElement) e.target.dataset.here = ''; };
    el.addEventListener('load', read, true);
    return () => el.removeEventListener('load', read, true);
  }, []);

  // Each passes at its own pace, tied to the scroll by the browser where it can be and by a listener where not.
  useEffect(() => {
    const el = root.current;
    if (!el || !here || calm) return;
    return follow(el, { reach: REACH, mark: true });
  }, [here, calm]);

  // The seats' light: on from the frame the stream's leading end is on the stone, and off again when it draws
  // back above it. It is looked at once a frame, and only while a seat is on the screen.
  const seated = plan ? plan.seats.map((s) => s.at.join()).join(';') : '';
  useEffect(() => {
    const el = root.current, host = page();
    if (!el || !host || !plan || !seated) return;
    const seats = [...el.querySelectorAll<HTMLElement>('[data-seat]')];
    if (calm) { for (const s of seats) s.dataset.lit = ''; return () => { for (const s of seats) delete s.dataset.lit; }; }
    // The two sides of the stream are each other's mirror, and what the page is told of is the left one: both seats
    // go by how far along it the left stone's rim is.
    let at = 0, stale = true;
    const planned = new MutationObserver(() => { stale = true; });
    planned.observe(host, { attributes: true, attributeFilter: ['data-stream'] });
    const look = () => {
      const runs = host.dataset.stream === 'on', first = plan.seats[0];
      if (stale && runs) { at = told.nearest(first.at[0], first.at[1]) - first.round; stale = !(at > 0); }
      const lit = runs && !stale && told.head() >= at;
      for (const s of seats) if (lit !== (s.dataset.lit !== undefined)) { if (lit) s.dataset.lit = ''; else delete s.dataset.lit; }
    };
    let off: (() => void) | null = null;
    const inside = new Set<Element>();
    const seen = new IntersectionObserver((all) => {
      for (const e of all) { if (e.isIntersecting) inside.add(e.target); else inside.delete(e.target); }
      if (inside.size && !off) off = clock.onFrame(look, true);
      else if (!inside.size && off) { off(); off = null; }
    });
    for (const s of seats) seen.observe(s);
    return () => { off?.(); seen.disconnect(); planned.disconnect(); for (const s of seats) delete s.dataset.lit; };
  }, [page, told, plan, seated, calm]);

  const all = { '--arrive': `${ARRIVE}ms`, '--fade': `${FADE}px`, '--hold': SEAT.hold, '--light': `${SEAT.ms}ms` } as CSSProperties;
  return (
    <div ref={root} className={styles.places} data-hung="places" aria-hidden="true" style={plan ? all : undefined}>
      {plan && plan.zones.map((z) => (
        <div key={z.name} className={styles.zone} data-place={z.name} data-kind={PICTURES[z.name].kind} style={{ top: z.top, height: z.tall }}>
          <div className={styles.rest} data-pass={z.lag ? '' : undefined} style={{ top: z.rest, height: z.long, '--lag': z.lag, '--gain': z.gain, '--dim': DIM[z.name] } as CSSProperties}>
            <div className={styles.moved}>
              {near.includes(z.name) && Array.from({ length: z.copies }, (_, i) => <span key={i} className={styles.picture} dangerouslySetInnerHTML={PAINTED[z.name]} />)}
            </div>
          </div>
          {z.ends[0] && <span className={styles.end} data-end="top" />}
          {z.ends[1] && <span className={styles.end} data-end="foot" />}
        </div>
      ))}
      {plan && plan.seats.map((s, i) => (
        <span key={i} className={styles.seat} data-seat={i ? 'right' : 'left'} style={{ left: s.left, top: s.top, width: s.wide, height: s.tall, transform: s.turned ? 'scaleX(-1)' : undefined }}>
          <span className={styles.stone} dangerouslySetInnerHTML={SEATS.stone} />
          <span className={styles.lit} dangerouslySetInnerHTML={SEATS.lit} />
        </span>
      ))}
    </div>
  );
}
