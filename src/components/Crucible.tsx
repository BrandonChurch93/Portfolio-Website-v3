'use client';

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { AHEAD, ARRIVE, BLOCK, BOARD, BOWL, CHANNEL, CUTS, DIR, FILES, FOOT, LIGHT, MARK, OPEN, PIECES, PIER, POOL, VERSION, type Name } from '../config/crucible';
import { gated } from '../config/gates';
import { STREAM, unitFor } from '../stream/config';
import type { Bowl, Whole } from '../whole/hub';
import { clock } from '../world/clock';
import { handheld, webgl } from '../world/device';
import { loading } from '../world/loading';
import styles from './Crucible.module.css';

// The Crucible at Work's foot (src/config/crucible.ts): two stone channels under the stream's line, each on a
// block and two piers, and a bronze bowl hung on chains between their inner ends, under the button. They are
// pictures, cut from two plates of one view, and all of them go with the page: nothing of it is moved as the
// page scrolls and nothing of it leans on the far wall. The stone lies where the hung pieces lie, over the page
// and under the stream's own drawing; the bowl's front lies over that drawing as well, from the bowl's surface
// down, so the stream is seen to go into the bowl and to leave by its foot, and is not seen through the bronze
// between the two.
// Where it stands is worked out from the rail's box and the button, by the stream's own sums for its route
// (routeThroughWork in src/stream/route.ts): the channels' runs lie on the line the stream runs down, and the
// bowl hangs under the place the two sides meet. The stream's route is not changed by any of it. While the
// stone stands whole the page carries a mark (MARK), and the stream, which reads it each frame, draws no rail,
// no finial and no bracket: the stone is what it runs in. Without the mark it draws them as it always did.
// The stream's light. At rest it is cold and dark. The page is told how far along its route the stream's
// leading end is (src/whole/hub.ts), and once a frame on the site's own clock, only while a piece is in the
// window, the Crucible looks how far that is: a channel's lit copy is uncovered as far as the end has come, and
// the bowl's comes up with what is in the bowl, which the page is told of as well. As the stream draws back they
// go down the same way. What is in the bowl is the stream's own drawing (the pool): the Crucible tells the page
// where the bowl's opening and its foot hang, and its lit copies and its front are open over the opening.
// Its block is empty in the page's first HTML and none of its pictures is asked for with the first screen: it is
// built only once the visitor has scrolled a page that is not covered (src/world/loading.ts) and Work is near.
// Nothing is shown as it is built: the block is marked (data-arrived) when every picture is read into memory, and
// the stylesheet then brings all of it in as one, once.
// There is none in a window under 1100 px wide or on a handheld, but on a screen of the gates
// (src/config/gates.ts), in a browser with no WebGL, while the stream is
// off, where Work has no rail, or in a window too low for the bowl to hang clear of the room behind Skills.
// There the page is as it was, rails and all. With reduced motion the stream is a still that goes with the
// scroll, its leading end where the scroll puts it (src/stream/stream.ts): the Crucible's light goes by that
// same place, written at once as the page is scrolled, and nothing of it is eased or moves by itself.
// The block is marked data-hung, as the hung pieces and the quarry are: Hung.tsx counts the page's sections past
// every block so marked.
const WORK = 'work';
const STONES = '[data-part="stone"]';
const ROWS = '[data-part="row"]';
const LAYER = '[data-part="layer"]';
const ROOM = '[data-part="room"]';
const CALM = '(prefers-reduced-motion: reduce)';
const SIDES = ['left', 'right'] as const;

// A picture, written into its box as markup: React hangs two listeners on every <img> it makes itself (Hung.tsx
// says so), and nothing here waits on one of them. The browser takes the first cut whose rule holds, as an AVIF if
// it can and as a WebP if not, by an address that names the set the pictures are (VERSION).
const picture = (name: Name) => {
  const sources = CUTS.flatMap((c) => ['avif', 'webp'].map((kind) => `<source${c.when ? ` media="${c.when}"` : ''} type="image/${kind}" srcset="${DIR}/${name}-${c.name}.${kind}?v=${VERSION}">`));
  const last = CUTS[CUTS.length - 1].name;
  return { __html: `<picture>${sources.join('')}<img src="${DIR}/${name}-${last}.webp?v=${VERSION}" alt="" width="${FILES[name].w}" height="${FILES[name].h}" decoding="async"></picture>` };
};
const PICTURES = {
  channel: picture('channel'), run: picture('channel-lit'), block: picture('block'), pier: picture('pier'), pierLit: picture('pier-lit'),
  bowl: picture('bowl'), bowlLit: picture('bowl-lit'),
};
// The pictures the Crucible is not shown without: all of them.
const FIRST = 'picture > img';
// A picture read into memory, ready to be drawn: asked three times in all and no more (Walls.tsx says why). A
// picture that cannot be read is never answered for, and what waits on it is not shown.
const read = (img: HTMLImageElement): Promise<void> => {
  const ask = (more: number): Promise<void> => img.decode().catch((why: unknown) => { if (more < 1) throw why; return ask(more - 1); });
  return ask(2);
};

// A pier's lower end: the stone itself thins to nothing by the plan's steps, from `from` px under its box's
// upper end and over `over` px (Crucible.module.css takes this as --thin). No colour is laid there, so what the
// page shows behind it is neither dimmed nor cut.
const thin = (from: number, over: number) => `linear-gradient(to bottom, ${FOOT.steps.map((much, i) => `rgb(0 0 0 / ${much}) ${Number((from + (i * over) / (FOOT.steps.length - 1)).toFixed(2))}px`).join(', ')})`;

// A piece's box in the page's, px on whole pixels of the screen.
interface Box { left: number; top: number; wide: number; tall: number }
// A pier: its box, which ends where the pier has thinned to nothing; rows, its picture's own height; from, how
// far under its box's upper end it begins to thin.
interface Pier extends Box { rows: number; from: number }
// A place on the page, px in the page's box.
type Place = [number, number];
// All of it, as last measured, for the left side: the right side is the left turned over about `mid`, the middle
// line under the button. shear: how far a channel's rows go down for a px across. over: how far a pier thins
// over. melt: the row of the bowl's box from which its front lies over the stream, and edge: over how far that
// is eased in, each way. lands and along: how far along a channel's box the stream lands, and how far along it
// the leading end goes for a px of its route. ahead and soft: LIGHT's two, in px. asks: where the stream lands in
// the channel, where it leaves it, where it goes under the bowl's surface and where it comes out at the foot.
// top: how far down the document the page's box begins, px. hung: the bowl as the stream is told of it
// (src/whole/hub.ts): where its opening and its foot are.
interface Plan {
  mid: number; top: number; channel: Box; shear: number; block: Box; piers: Pier[]; over: number; bowl: Box; hung: Bowl; melt: number; edge: number;
  lands: number; along: number; ahead: number; soft: number; asks: { land: Place; low: Place; melt: Place; foot: Place };
}

const at = (b: Box): CSSProperties => ({ left: b.left, top: b.top, width: b.wide, height: b.tall });

export function Crucible({ page, hub }: { page: () => HTMLElement | null; hub: Whole }) {
  const root = useRef<HTMLDivElement>(null);
  // What was last measured, as written out: a measuring that finds the same changes nothing.
  const last = useRef('');
  const told = hub.told();
  const [wide, setWide] = useState(false), [calm, setCalm] = useState(true), [shown, setShown] = useState(false);
  const [near, setNear] = useState(false), [runs, setRuns] = useState(false), [plan, setPlan] = useState<Plan | null>(null);
  // Whether every picture is read into memory.
  const [arrived, setArrived] = useState(false);

  // Whether the window is wide enough for it, and whether the visitor asked for less motion.
  useEffect(() => {
    const board = matchMedia(BOARD), less = matchMedia(CALM);
    const is = () => { setWide(board.matches); setCalm(less.matches); };
    is();
    board.addEventListener('change', is);
    less.addEventListener('change', is);
    return () => { board.removeEventListener('change', is); less.removeEventListener('change', is); };
  }, []);

  // Whether it may be built yet: never before the visitor's first scroll, and never while the page is covered.
  // Never on a plain page, and on a handheld only on a screen of the gates (src/config/gates.ts).
  useEffect(() => {
    if (shown || !webgl() || (handheld() && !gated())) return;
    let scrolled = scrollY > 0;
    const look = () => { if (scrolled && !loading.covered()) setShown(true); };
    const moved = () => { scrolled = true; look(); };
    look();
    const heard = loading.subscribe(look);
    addEventListener('scroll', moved, { passive: true });
    return () => { heard(); removeEventListener('scroll', moved); };
  }, [shown]);

  // Whether the stream says it is on (data-stream on the page, src/stream/stream.ts). While it is not, no rail is
  // drawn either, and no stone stands in for one.
  useEffect(() => {
    const host = page();
    if (!host) return;
    const is = () => setRuns(host.dataset.stream === 'on');
    is();
    const said = new MutationObserver(is);
    said.observe(host, { attributes: true, attributeFilter: ['data-stream'] });
    return () => said.disconnect();
  }, [page]);

  // Whether Work is near. Once it has been, the Crucible stays built.
  useEffect(() => {
    if (!shown || !wide || near) return;
    const work = document.getElementById(WORK);
    if (!work) return;
    const seen = new IntersectionObserver((all) => { if (all.some((e) => e.isIntersecting)) setNear(true); }, { rootMargin: `${AHEAD * 100}% 0px` });
    seen.observe(work);
    return () => seen.disconnect();
  }, [shown, wide, near]);

  // Where everything stands: measured when it is built and when the page's or the window's size changes, and at
  // no other time. Every box is put on whole pixels of the screen.
  useEffect(() => {
    const host = page();
    if (!host || !wide || !near) return;
    const keep = (next: Plan | null) => { const said = JSON.stringify(next); if (said !== last.current) { last.current = said; setPlan(next); } };
    const there = (el: Element) => el.getClientRects().length > 0;
    const room = host.querySelector<HTMLElement>(ROOM);
    const place = () => {
      const work = document.getElementById(WORK), foot = work?.lastElementChild, rail = foot?.firstElementChild, button = foot?.children[1], skills = room?.parentElement;
      // The stream lays its two rails only where Work stands in two columns with both stones, its rail and its
      // button (`two` in routeThroughWork): the Crucible stands nowhere else.
      const stones = work ? [...work.querySelectorAll(STONES)].filter(there).length : 0;
      const cards = work ? [...work.querySelectorAll(ROWS)].reduce((n, row) => n + (row.querySelector(LAYER)?.querySelectorAll('article').length ?? 0), 0) : 0;
      if (!rail || !button || !room || !skills || !there(rail) || !there(button) || stones !== 2 || cards < 4) { keep(null); return; }
      const box = host.getBoundingClientRect(), dense = devicePixelRatio || 1, snap = (px: number) => Math.round(px * dense) / dense;
      const r = rail.getBoundingClientRect(), b = button.getBoundingClientRect();
      const u = unitFor(innerWidth, parseFloat(getComputedStyle(document.documentElement).fontSize) || 16);
      // The stream's own sums for the right side's rail, and each place turned over about the middle line under
      // the button, as the stream turns its left side over: where it lands on the rail, where it leaves the
      // rail's line, and where the two sides meet.
      const R = STREAM.work.rail, mid = (b.left + b.right) / 2 - box.left;
      const ax = r.right - box.left, ay = r.top - box.top, bx = b.right - box.left + R.gap * u, by = r.bottom - box.top;
      const len = Math.hypot(bx - ax, by - ay) || 1, ex = (bx - ax) / len, ey = (by - ay) / len, lift = (R.half + STREAM.route.above) * u;
      const on = (d: number): Place => [2 * mid - (ax + ex * d - ey * lift), ay + ey * d + ex * lift];
      const land = on(R.in * u), low = on(len + R.over * u);
      if (!(low[0] > land[0])) { keep(null); return; }
      const slope = (low[1] - land[1]) / (low[0] - land[0]), meet = low[1] + Math.abs(mid - low[0]) * STREAM.work.meet.slope;
      // k: a dot of the plate on the page. A dot (X, Y) of a piece that lies on the stream's line is at px(X)
      // across and py(X, Y) down: its own distance from the run, under the stream's line at that column.
      const k = (low[0] + CHANNEL.past * u - land[0]) / (CHANNEL.end - CHANNEL.land);
      const px = (X: number) => land[0] + k * (X - CHANNEL.land);
      const py = (X: number, Y: number) => land[1] + slope * (px(X) - land[0]) + k * (Y - CHANNEL.run.y - CHANNEL.run.slope * (X - CHANNEL.run.x));
      const C = PIECES.channel, B = PIECES.block, P = PIECES.pier, V = PIECES.bowl;
      // The channel is sheared about its box's middle column, so that is the column its box is hung by.
      const channel: Box = { left: snap(px(C.x)), top: snap(py(C.x + C.w / 2, C.y)), wide: snap(C.w * k), tall: snap(C.h * k) };
      const block: Box = { left: snap(px(B.x)), top: snap(py(BLOCK.on, B.y)), wide: snap(B.w * k), tall: snap(B.h * k) };
      // The room behind Skills begins at its block's upper end; where there is no room, at Skills' own.
      const ground = (there(room) ? room : skills).getBoundingClientRect().top - box.top;
      const end = ground - FOOT.short * u, over = FOOT.ease * u;
      const pier = (left: number, top: number): Pier => ({ left: snap(left), top: snap(top), wide: snap(P.w * k), tall: Math.max(0, snap(end - top)), rows: snap(P.h * k), from: Math.round((end - over - top) * 100) / 100 });
      const piers = [pier(px(P.x + PIER.outer), py(BLOCK.on, BLOCK.foot) - (PIER.seat - P.y + PIER.under) * k), pier(px(P.x), py(PIER.at, P.y) - PIER.tuck * k)];
      // The bowl: as large as puts its rear chains under the channels' ends, and no larger than hangs clear of
      // the room.
      const reach = (mid - px(CHANNEL.stop) + BOWL.tuck * k) / BOWL.chain, rim = meet + BOWL.under * u, deep = BOWL.foot - BOWL.rim;
      const size = Math.min(reach, (ground - FOOT.clear * u - rim) / deep);
      if (!(size >= FOOT.least * reach)) { keep(null); return; }
      // It is hung by the middle of its foot's end on the middle line under the button, which the stream falls down.
      const bowl: Box = { left: snap(mid - (BOWL.spout - V.x) * size), top: snap(rim - (BOWL.rim - V.y) * size), wide: snap(V.w * size), tall: snap(V.h * size) };
      const two = (n: number) => Math.round(n * 100) / 100, spot = (x: number, y: number): Place => [two(x), two(y)];
      // What the stream is told of it: places in the bowl's box as it is drawn, a dot of it across and a dot down.
      const sx = bowl.wide / V.w, sy = bowl.tall / V.h, row = (Y: number) => two(bowl.top + (Y - V.y) * sy);
      const hung: Bowl = { x: two(mid), open: [two(bowl.left + (OPEN.x - V.x) * sx), row(OPEN.y), two(OPEN.rx * sx), two(OPEN.ry * sy)], top: two(POOL.top * sy), deep: two(POOL.deep * sy), shrink: POOL.shrink, hide: row(POOL.hide), foot: row(BOWL.foot) };
      keep({
        mid: two(mid), top: two(box.top + scrollY), channel, shear: Math.round((slope - CHANNEL.run.slope) * 100000) / 100000, block, piers, over: two(over), bowl, hung,
        melt: two(rim + (BOWL.melt - BOWL.rim) * size - bowl.top), edge: two(BOWL.edge * size),
        lands: two(land[0] - channel.left), along: Math.round(Math.abs(ex) * 100000) / 100000, ahead: Math.round(LIGHT.ahead * u), soft: Math.round(LIGHT.soft * u),
        asks: { land: spot(land[0], land[1]), low: spot(low[0], low[1]), melt: spot(mid, rim + (BOWL.melt - BOWL.rim) * size), foot: spot(mid, rim + deep * size) },
      });
    };
    place();
    const seen = new ResizeObserver(place);
    seen.observe(host);
    if (room) seen.observe(room);
    addEventListener('resize', place, { passive: true });
    return () => { seen.disconnect(); removeEventListener('resize', place); };
  }, [page, wide, near]);

  const up = plan !== null && shown && wide && near && runs;
  // The arrival. It is built clear (Crucible.module.css) and is marked as arrived only when every picture of it
  // is read into memory: so no piece comes in before another and none comes in part drawn. How clear each piece
  // is is read before the mark, so the stylesheet has something to ease the change from (Walls.tsx says why).
  useEffect(() => {
    const el = root.current;
    if (!up || !el) return;
    let live = true;
    void Promise.all([...el.querySelectorAll<HTMLImageElement>(FIRST)].map(read)).then(() => {
      if (!live) return;
      for (const piece of el.children) void getComputedStyle(piece).opacity;
      setArrived(true);
    }, () => undefined);
    return () => { live = false; setArrived(false); };
  }, [up]);

  // The mark the stream reads (MARK). It is written once the stone is whole: when it has come in, which takes
  // ARRIVE and a frame, or at once with reduced motion. It is taken off in the same step of the page in which the
  // stone is taken down or stands down, before the browser draws again: so the stream draws its rails in every
  // frame in which no stone is whole under them, and in no frame runs on nothing.
  useLayoutEffect(() => {
    const host = page();
    if (!host || !up || !arrived) return;
    let frame = 0;
    const mark = () => host.setAttribute(MARK, '');
    const timer = calm ? 0 : window.setTimeout(() => { frame = requestAnimationFrame(mark); }, ARRIVE);
    if (calm) mark();
    return () => { clearTimeout(timer); cancelAnimationFrame(frame); host.removeAttribute(MARK); };
  }, [page, up, arrived, calm]);

  // What the stream is told of the bowl (src/whole/hub.ts): where its opening and its foot are, as they hang
  // now. The stream takes it only while the mark above stands, and without it runs as it always did.
  useLayoutEffect(() => {
    if (!up || !arrived || !plan) return;
    hub.hang(plan.hung);
    return () => hub.hang(null);
  }, [hub, up, arrived, plan]);

  // The light. How much of it is on goes with the stream's leading end. A channel's lit copy lies in a box that
  // is moved back along the channel and holds the copy moved forward by as much, so the copy stays where it is
  // and is seen as far as the box reaches: two transforms and nothing drawn again. While all of a channel is
  // lit the block is marked data-run, and while all of the bowl is, data-light: the stylesheet holds the copies
  // then, and what is written on them is taken off. The mark and what is written are set in one go.
  useEffect(() => {
    const el = root.current, host = page();
    if (!up || !el || !plan) return;
    if (!arrived || !host) return;
    const lits = [...el.querySelectorAll<HTMLElement>('[data-lit]')], boxes = [...el.querySelectorAll<HTMLElement>('[data-wipe]')];
    const copies = boxes.flatMap((b) => (b.firstElementChild instanceof HTMLElement ? [b.firstElementChild] : []));
    if (!lits.length || !boxes.length || copies.length !== boxes.length) return;
    // whole: how far a channel's box reaches when all of the channel is lit. open: how far it reaches now, in px.
    // much: how much of the bowl's light is on, in steps of LIGHT.steps. kept: whether the browser is told the
    // bowl's copies are about to change. idle: for how many frames they have not.
    const whole = plan.channel.wide + plan.soft;
    let open = 0, much = 0, kept = false, idle = 0;
    const reach = (to: number) => {
      const all = to >= whole, part = to > 0 && !all;
      if (all !== (open >= whole)) { if (all) el.dataset.run = 'on'; else delete el.dataset.run; }
      open = to;
      boxes.forEach((b, i) => {
        if (part) b.dataset.open = ''; else delete b.dataset.open;
        b.style.transform = part ? `translateX(${to - whole}px)` : '';
        copies[i].style.transform = part ? `translateX(${whole - to}px)` : '';
      });
    };
    const keep = (on: boolean) => {
      if (on === kept) return;
      kept = on;
      for (const lit of lits) lit.style.willChange = on ? 'opacity' : '';
    };
    const light = (to: number) => {
      const all = to >= LIGHT.steps, part = to > 0 && !all;
      if (all !== (much >= LIGHT.steps)) { if (all) el.dataset.light = 'on'; else delete el.dataset.light; }
      much = to;
      idle = 0;
      keep(part);
      const level = part ? String(Math.round((LIGHT.hold * to * 1000) / LIGHT.steps) / 1000) : '';
      for (const lit of lits) lit.style.opacity = level;
    };
    // Where the four places are along the stream's route, in px of the page: asked once a plan. The stream says
    // it is on each time it plans (data-stream on the page), and the Crucible is placed again when the page's size
    // changes: after either they are asked again. Until all four are known nothing is lit.
    let land = 0, low = 0, melt = 0, foot = 0, stale = true;
    const planned = new MutationObserver(() => { stale = true; });
    planned.observe(host, { attributes: true, attributeFilter: ['data-stream'] });
    const ask = () => {
      const A = plan.asks;
      low = (land = told.nearest(A.land[0], A.land[1])) > 0 ? told.nearest(A.low[0], A.low[1], land) : 0;
      melt = low > land ? told.nearest(A.melt[0], A.melt[1], low) : 0;
      foot = melt > low ? told.nearest(A.foot[0], A.foot[1], melt) : 0;
      stale = !(foot > melt);
    };
    // With reduced motion the stream is a still that goes with the scroll: its leading end is where its route
    // comes down to a line of the page that goes with the window, STREAM.anchor of the window's height under its
    // top, and the page's word of the end is then the route's whole length. So the end is worked out here from
    // that same line and the four places: above the landing the stream falls plumb, a px of the page for a px of
    // its route, and from each place to the next it comes evenly down the page. Nothing is read from the page for
    // it: where the window is, is the clock's own reading of this frame. What is lit is written at once.
    const byScroll = () => {
      const A = plan.asks, line = clock.view.y - plan.top + STREAM.anchor * clock.view.h;
      const span = (a: number, b: number, from: number, to: number) => from + (to - from) * Math.max(0, Math.min(1, (line - a) / (b - a || 1)));
      if (line < A.land[1]) return land - (A.land[1] - line);
      if (line < A.low[1]) return span(A.land[1], A.low[1], land, low);
      if (line < A.melt[1]) return span(A.low[1], A.melt[1], low, melt);
      return span(A.melt[1], A.foot[1], melt, foot);
    };
    // Once a frame: how far the leading end has come.
    const look = () => {
      if (stale) ask();
      const head = stale ? 0 : calm ? byScroll() : told.head();
      const to = stale ? 0 : Math.max(0, Math.min(whole, Math.round(plan.lands + (head - land) * plan.along + plan.ahead)));
      if (to !== open) reach(to);
      const full = stale ? 0 : Math.round(LIGHT.steps * told.level());
      if (full !== much) light(full);
      else if (kept && ++idle >= LIGHT.rest) keep(false);
    };
    // Only while a piece is in the window, and after every other listener of the frame, the stream's among them:
    // so what is compared is where the end is in this frame.
    let off: (() => void) | null = null;
    const inside = new Set<Element>();
    const seen = new IntersectionObserver((all) => {
      for (const e of all) { if (e.isIntersecting) inside.add(e.target); else inside.delete(e.target); }
      if (inside.size && !off) off = clock.onFrame(look, true);
      else if (!inside.size && off) { off(); off = null; keep(false); }
    });
    for (const piece of el.querySelectorAll('[data-piece]')) seen.observe(piece);
    return () => {
      off?.();
      seen.disconnect();
      planned.disconnect();
      reach(0);
      light(0);
      keep(false);
    };
  }, [page, told, up, calm, arrived, plan]);

  const all = plan && up ? ({ '--arrive': `${ARRIVE}ms`, '--hold': LIGHT.hold, '--soft': `${plan.soft}px` } as CSSProperties) : undefined;
  // The opening, in the bowl's own box: the lit copies and the front are open there (Crucible.module.css), over
  // what the stream draws in the bowl.
  const hole = plan && up ? ({ '--hole': `${plan.hung.open[2]}px ${plan.hung.open[3]}px at ${Math.round((plan.hung.open[0] - plan.bowl.left) * 100) / 100}px ${Math.round((plan.hung.open[1] - plan.bowl.top) * 100) / 100}px` } as CSSProperties) : undefined;
  return (
    <div ref={root} className={styles.crucible} data-hung="crucible" data-arrived={arrived ? '' : undefined} aria-hidden="true" style={all}>
      {plan && up && (
        <>
          <span className={styles.bowl} data-piece="bowl" style={{ ...at(plan.bowl), ...hole }}>
            <span className={styles.stone} dangerouslySetInnerHTML={PICTURES.bowl} />
            <span className={styles.lit} data-lit="" dangerouslySetInnerHTML={PICTURES.bowlLit} />
          </span>
          {SIDES.map((side) => (
            <span key={side} className={styles.side} data-side={side} style={side === 'right' ? { transform: `translateX(${2 * plan.mid}px) scaleX(-1)` } : undefined}>
              {plan.piers.map((p, i) => p.tall > 0 && (
                <span key={i} className={styles.pier} data-piece="pier" style={{ ...at(p), '--thin': thin(p.from, plan.over) } as CSSProperties}>
                  <span className={styles.stone} style={{ height: p.rows }} dangerouslySetInnerHTML={PICTURES.pier} />
                  {i === 1 && <span className={styles.lit} data-lit="" style={{ height: p.rows }} dangerouslySetInnerHTML={PICTURES.pierLit} />}
                </span>
              ))}
              <span className={styles.block} data-piece="block" style={at(plan.block)} dangerouslySetInnerHTML={PICTURES.block} />
              <span className={styles.channel} data-piece="channel" style={{ ...at(plan.channel), transform: `matrix(1, ${plan.shear}, 0, 1, 0, 0)` }}>
                <span className={styles.stone} dangerouslySetInnerHTML={PICTURES.channel} />
                <span className={styles.wipe} data-wipe=""><span className={styles.run} dangerouslySetInnerHTML={PICTURES.run} /></span>
              </span>
            </span>
          ))}
          <span className={styles.front} data-piece="front" style={{ ...at(plan.bowl), ...hole, '--from': `${plan.melt}px`, '--edge': `${plan.edge}px` } as CSSProperties}>
            <span className={styles.stone} dangerouslySetInnerHTML={PICTURES.bowl} />
            <span className={styles.lit} data-lit="" dangerouslySetInnerHTML={PICTURES.bowlLit} />
          </span>
        </>
      )}
    </div>
  );
}
