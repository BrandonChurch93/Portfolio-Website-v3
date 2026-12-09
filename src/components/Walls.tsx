'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { AHEAD, ARRIVE, BOARD, CUTS, DEEP, DIR, HOLDS, LIGHT, LIT, NEAR, PACE, PILE, REACH, STONE, STRIKE, WALL, WHOLE, fileOf, pixels, type Part } from '../config/walls';
import type { Told } from '../whole/hub';
import { clock } from '../world/clock';
import { webgl } from '../world/device';
import { loading } from '../world/loading';
import { follow } from './passing';
import styles from './Walls.module.css';

// The rock at Work's sides (src/config/walls.ts): at each side a pier of worked stone in rough rock, with a carved
// ring round the Sun stone. They are pictures, at two depths. The deep wall is painted with the page's own ground,
// under the page's sections, and is never moved. The near pile lies where the hung pieces lie and is moved by its
// transform as the page scrolls, as they are (./Hung.tsx): by the stylesheet where it can tie a movement to the
// scroll, and by the one small listener of ./passing.ts where it cannot. It is shown, and moved, only while it is
// within reach of the window.
// Both are dark at rest. While the stream stands on the Sun stones the picture's own light lies on the walls: the
// deep wall's lit copy, a picture of its own that stands with the page over the deep wall, is part clear and still,
// and the near pile shows its lit picture in its dark one's place. The walls are told where the stream's leading
// end is and nothing else (told(), src/whole/hub.ts): once a plan they ask how far along the route their stone is,
// and once a frame, on the site's own clock and only while a wall is in the window, whether the end has come that
// far. As it comes the light rises once to its peak and settles; when the end draws back above the stone the light
// goes out. A strike the stream tells of on a side while it stands there (`streamstrike`, src/stream/stream.ts)
// lifts that side's light and lets it fall back. Each of these is one fade a picture, which reads nothing of the
// page's layout: of how clear the lit copy is, and of a filter on the near pile, which has none at rest and none
// while the light is steady.
// Their block is empty in the page's first HTML, and no picture of theirs is asked for with the first screen: the
// walls are built only once the visitor has scrolled a page that is not covered (src/world/loading.ts) and Work
// is near. Nothing of them is shown as they are built: the block is marked (data-arrived) when every picture is
// read into memory, on both sides, and the stylesheet then brings all of it in as one, once.
// A window under 1100 px wide has none, and nor has a browser with no WebGL (src/world/device.ts), whose page has
// no stream and no stones. With reduced motion the walls are lit from their first paint, the near pile stands
// where the picture has it, and nothing of them ever changes.
// The block is marked data-hung, as the two halves of the hung pieces are: Hung.tsx counts the page's sections
// past every block so marked.
const WORK = 'work';
const STONES = '[data-part="stone"]';
const CALM = '(prefers-reduced-motion: reduce)';
const SIDES = ['left', 'right'] as const;
// What the stream tells of a strike (src/stream/stream.ts): which stop, on which side (0 is the left), where, and
// how hard, 0 to 1.
interface Strike { stop: 'top' | 'stone' | 'side'; side: 0 | 1; x: number; y: number; hard: number }

// A wall's picture, written into its box as markup: React hangs two listeners on every <img> it makes itself
// (Hung.tsx says so), and nothing here waits on one of them. The browser takes the first cut whose rule holds, as
// an AVIF if it can and as a WebP if not. The near pile's two are drawn with the frame that first shows them and
// not after it: one takes the other's place, and the pile must not stand empty for a frame between them.
const picture = (part: Part, sync = false) => {
  const file = (cut: (typeof CUTS)[number], kind: string) => `${DIR}/${part}-${fileOf(cut, part)}.${kind}`;
  const last = CUTS[CUTS.length - 1], [across, down] = pixels(last, part);
  const sources = CUTS.flatMap((c) => ['avif', 'webp'].map((kind) => `<source${c.when ? ` media="${c.when}"` : ''} type="image/${kind}" srcset="${file(c, kind)}">`));
  return { __html: `<picture>${sources.join('')}<img src="${file(last, 'webp')}" alt="" width="${across}" height="${down}" decoding="${sync ? 'sync' : 'async'}"></picture>` };
};
const PICTURES = { deep: picture('deep'), lit: picture('deep-lit'), pile: picture('near', true), pileLit: picture('near-lit', true) };
// The pictures the walls are not shown without: all of them, on both sides.
const FIRST = 'picture > img';
// A picture read into memory, ready to be drawn. The browser lets an asking go when the picture changes under it
// (a window pulled across a cut's width as the picture comes takes another cut), so it is asked again: three
// times in all and no more. A picture that cannot be read is never answered for, and what waits on it is not
// shown.
const read = (img: HTMLImageElement): Promise<void> => {
  const ask = (more: number): Promise<void> => img.decode().catch((why: unknown) => { if (more < 1) throw why; return ask(more - 1); });
  return ask(2);
};

// The near pile's filter at a level of light, which is how clear the lit copy is: none at the hold, where the
// pile's lit picture is as it was cut. Under the hold it is as much of the way to the pile's dark as the level is
// to none, and over it the picture is brighter, as much as PILE.peak at the light's peak. Always the same five,
// in the same order, so a browser can go from any one to any other.
const tint = (level: number): string => {
  const down = Math.min(1, Math.max(0, 1 - level / LIGHT.hold)), over = Math.max(0, (level - LIGHT.hold) / (LIGHT.peak - LIGHT.hold));
  const at = (to: number, from: number) => Math.round((from + (to - from) * down) * 1000) / 1000;
  const bright = Math.round((at(PILE.dark.brightness, 1) + (PILE.peak - 1) * over) * 1000) / 1000;
  return `contrast(${at(PILE.dark.contrast, 1)}) brightness(${bright}) sepia(${at(PILE.dark.sepia, 0)}) saturate(${at(PILE.dark.saturate, 1)}) hue-rotate(${at(PILE.dark.hue, 0)}deg)`;
};
// One step of a fade: a level of light, and where in the fade it is reached and how it goes on from there if the
// fade says.
interface Step { level: number; offset?: number; easing?: string }
// A side's two pictures that take the light, its lit copy and its near pile, the fades now on them, and when its
// light last came up.
interface Side { lit: HTMLElement; pile: HTMLElement; runs: Animation[]; at: number }
// One fade of a side's light, on both of its pictures as one: whatever fade was on them is let go.
const fade = (side: Side, steps: Step[], timing: KeyframeAnimationOptions): void => {
  for (const run of side.runs) run.cancel();
  const frames = (of: (level: number) => Keyframe): Keyframe[] => steps.map(({ level, offset, easing }) => ({ ...of(level), ...(offset === undefined ? {} : { offset }), ...(easing ? { easing } : {}) }));
  side.runs = [side.lit.animate(frames((level) => ({ opacity: level })), timing), side.pile.animate(frames((level) => ({ filter: tint(level) })), timing)];
};
const still = (side: Side): void => { for (const run of side.runs) run.cancel(); side.runs = []; };

export function Walls({ page, told }: { page: () => HTMLElement | null; told: Told }) {
  const root = useRef<HTMLDivElement>(null);
  // Where the left Sun stone's middle is in the page's box, and a unit of the walls in px, as last measured; and
  // how many times they have been measured.
  const stone = useRef({ x: 0, y: 0, unit: 1, n: 0 });
  const [wide, setWide] = useState(false), [calm, setCalm] = useState(true), [shown, setShown] = useState(false);
  const [near, setNear] = useState(false), [placed, setPlaced] = useState(false), [held, setHeld] = useState(false);
  // Whether every picture is read into memory, on both sides.
  const [arrived, setArrived] = useState(false);

  // Whether the window is wide enough for them, and whether the visitor asked for less motion.
  useEffect(() => {
    const board = matchMedia(BOARD), less = matchMedia(CALM);
    const is = () => { setWide(board.matches); setCalm(less.matches); };
    is();
    board.addEventListener('change', is);
    less.addEventListener('change', is);
    return () => { board.removeEventListener('change', is); less.removeEventListener('change', is); };
  }, []);

  // Whether they may be built yet: never before the visitor's first scroll, and never while the page is covered.
  // Never on a plain page.
  useEffect(() => {
    if (shown || !webgl()) return;
    let scrolled = scrollY > 0;
    const look = () => { if (scrolled && !loading.covered()) setShown(true); };
    const moved = () => { scrolled = true; look(); };
    look();
    const heard = loading.subscribe(look);
    addEventListener('scroll', moved, { passive: true });
    return () => { heard(); removeEventListener('scroll', moved); };
  }, [shown]);

  // Whether Work is near. Once it has been, the walls stay built.
  useEffect(() => {
    if (!shown || !wide || near) return;
    const work = document.getElementById(WORK);
    if (!work) return;
    const seen = new IntersectionObserver((all) => { if (all.some((e) => e.isIntersecting)) setNear(true); }, { rootMargin: `${AHEAD * 100}% 0px` });
    seen.observe(work);
    return () => seen.disconnect();
  }, [shown, wide, near]);

  // Where the walls stand: measured from the two stones when they are built and when the page's or the window's
  // size changes, and at no other time. Every length is put on whole pixels of the screen, so a wall is drawn on
  // its own pixels and not between them.
  useEffect(() => {
    const el = root.current, host = page();
    if (!el || !host || !wide || !near) return;
    const place = () => {
      const posts = [...(document.getElementById(WORK)?.querySelectorAll<HTMLElement>(STONES) ?? [])];
      const [a, b] = SIDES.map((side) => posts.find((p) => p.dataset.side === side)?.getBoundingClientRect());
      if (!a || !b || !a.width) { setPlaced(false); return; }
      const box = host.getBoundingClientRect(), unit = a.width / STONE, dense = devicePixelRatio || 1;
      const snap = (px: number) => Math.round(px * dense) / dense;
      const whole = matchMedia(WHOLE).matches, given = whole ? WALL.full : WALL.slim;
      const tall = snap(WALL.tall * unit), wideBy = snap(given * unit), past = snap(DEEP.past * unit);
      const put = (name: string, px: number) => el.style.setProperty(name, `${px}px`);
      const middle = a.top + a.height / 2 - box.top;
      put('--tall', tall);
      put('--wide', wideBy);
      // The deep wall comes in past the reach. Its lit copy is laid on its picture, so the copy's box is measured
      // on that picture as it lies here: from the picture's inner side and from its lower end, which are the
      // copy's own.
      put('--past', past);
      put('--lit-wide', snap((LIT.wide * (wideBy + past)) / (given + DEEP.past)));
      put('--lit-tall', snap((LIT.tall * tall) / WALL.tall));
      put('--top', snap(middle - tall / 2));
      put('--in-left', snap(a.left - box.left + WALL.reach * unit));
      put('--in-right', snap(box.right - b.right + WALL.reach * unit));
      // The near pile: its inner edge out from its stone's outer edge, and further in where the window leaves it
      // less than its room. Both sides by the left's measure, so the two stand alike.
      const out = (NEAR.out - Math.min(NEAR.most, Math.max(0, NEAR.room - (a.left + a.width / 2 - box.left) / unit))) * unit;
      const pile = snap(NEAR.tall * unit);
      put('--near-tall', pile);
      put('--near-wide', snap((whole ? NEAR.wide : NEAR.slim) * unit));
      put('--near-top', snap(middle - NEAR.up * unit));
      put('--near-left', snap(a.left - box.left - out));
      put('--near-right', snap(box.right - b.right - out));
      // Its pass. A piece that is passed stands where it rests when its middle is in the middle of the screen: the
      // pile is to stand so when the lit copy's upper end is at the top of the window, so all of its pass is put
      // lower by --reg. --sweep: the room the pass takes above the pile's place at rest and below it, the same
      // sum as the pass's two ends in Walls.module.css, taken up to a whole pixel of the screen.
      const lag = PACE - 1, reg = snap(lag * (innerHeight / 2 - (NEAR.tall / 2 - NEAR.up + LIT.up) * unit));
      put('--reg', reg);
      put('--sweep', Math.ceil((lag * (pile / 2 + (0.5 + REACH) * innerHeight) + Math.abs(reg)) * dense) / dense);
      // For the listener that moves the pile where the stylesheet cannot: its sum is for a small piece, 80vh
      // either way, and the pile's is half its own height more.
      el.style.setProperty('--gain', `${Math.round((1 + pile / (2 * (0.5 + REACH) * innerHeight)) * 1000) / 1000}`);
      setHeld(innerHeight > HOLDS * unit);
      stone.current = { x: a.left + a.width / 2 - box.left, y: middle, unit, n: stone.current.n + 1 };
      setPlaced(true);
    };
    place();
    const seen = new ResizeObserver(place);
    seen.observe(host);
    addEventListener('resize', place, { passive: true });
    return () => { seen.disconnect(); removeEventListener('resize', place); };
  }, [page, wide, near]);

  const up = placed && shown && wide && near;
  // The arrival. The walls are built clear (Walls.module.css) and are marked as arrived only when every picture
  // of theirs is read into memory: so no wall comes in before the other, none comes in part drawn, both sides
  // come in together, and no light is ever asked of a picture that is not there. The stylesheet eases the change
  // from clear, and a browser eases a change only from what it last knew of a box: so how clear each wall is is
  // read before the mark, which lays nothing out, and a wall built and marked in one go is not there at once.
  // Walls that are taken down and built again arrive again.
  useEffect(() => {
    const el = root.current;
    if (!up || !el) return;
    let live = true;
    void Promise.all([...el.querySelectorAll<HTMLImageElement>(FIRST)].map(read)).then(() => {
      if (!live) return;
      for (const wall of el.children) void getComputedStyle(wall).opacity;
      setArrived(true);
    }, () => undefined);
    return () => { live = false; setArrived(false); };
  }, [up]);

  // The near pile's pass. Not with reduced motion, and not in a window too tall for it.
  useEffect(() => (up && !calm && !held && root.current ? follow(root.current, { reach: REACH, mark: true }) : undefined), [up, calm, held]);

  // The light. The block is marked data-light while the stream stands on the stones ('on') and while the light
  // goes out after it ('out'), and the stylesheet does the rest: how clear the lit copy is, and which of its two
  // pictures the near pile shows. The mark and the fades that go with it are set in one go, so no frame has one
  // without the other.
  useEffect(() => {
    const el = root.current, host = page(), work = document.getElementById(WORK);
    if (!up || !el) return;
    // With reduced motion the walls are lit from their first paint and never change: nothing is watched for.
    if (calm) { el.dataset.light = 'on'; return () => { delete el.dataset.light; }; }
    if (!arrived || !host || !work) return;
    const found = SIDES.map((side) => ({ lit: el.querySelector<HTMLElement>(`[data-lit][data-side="${side}"]`), pile: el.querySelector<HTMLElement>(`[data-wall="${side}"] [data-pile]`) }));
    const sides: Side[] = found.flatMap(({ lit, pile }) => (lit && pile ? [{ lit, pile, runs: [], at: -STRIKE.every }] : []));
    if (sides.length !== SIDES.length) return;
    const born = performance.now(), ease = getComputedStyle(el).getPropertyValue('--ease-settle').trim() || 'ease-out';
    // lit: whether the stream stands on the stones, as last compared. first: the next comparison is the first since
    // the walls were built, since the route was planned again or since a wall came back into the window: what it
    // finds is set with no fade.
    let lit = false, first = true;
    // The light is out: the pile shows its dark picture again, which its lit one has by then been dimmed to.
    const out = () => { if (el.dataset.light !== 'out') return; delete el.dataset.light; sides.forEach(still); };
    const light = (on: boolean, plain: boolean) => {
      lit = on;
      // How much light is on each side now, read before anything is written.
      const now = plain ? [] : sides.map((side) => parseFloat(getComputedStyle(side.lit).opacity) || 0);
      if (on) el.dataset.light = 'on';
      else if (plain) delete el.dataset.light;
      else el.dataset.light = 'out';
      sides.forEach((side, i) => {
        if (plain) {
          still(side);
          // Lit as the walls themselves come in: the lit copy comes in with them, by how clear it is.
          if (on && performance.now() - born < ARRIVE) side.runs = [side.lit.animate([{ opacity: 0 }, { opacity: LIGHT.hold }], { duration: ARRIVE, easing: ease })];
        } else if (on) {
          // The arrival: up to the peak once, and down to the hold.
          side.at = performance.now();
          fade(side, [{ level: now[i], easing: 'ease-out' }, { level: LIGHT.peak, offset: LIGHT.up, easing: STRIKE.ease }, { level: LIGHT.hold }], { duration: LIGHT.arrive });
        } else {
          // The stream has left: out, slowly. The fade holds its end until the mark is taken off with it.
          fade(side, [{ level: now[i] }, { level: 0 }], { duration: LIGHT.leave, easing: 'ease-out', fill: 'forwards' });
        }
      });
      if (!on && !plain) sides[0].runs[0].onfinish = out;
    };
    // Where the stone is along the stream's route, in px of the page: asked once a plan. The stream says it is on
    // each time it plans (data-stream on the page, src/stream/stream.ts), and the walls are placed again when the
    // page's size changes: after either it is asked again. 0: not known yet, or no route.
    let at = 0, placing = -1, stale = true, runs = host.dataset.stream === 'on';
    const planned = new MutationObserver(() => { runs = host.dataset.stream === 'on'; stale = true; });
    planned.observe(host, { attributes: true, attributeFilter: ['data-stream'] });
    // Once a frame: whether the stream's leading end has come to the stone.
    const look = () => {
      const s = stone.current;
      if (stale || s.n !== placing) { at = told.nearest(s.x, s.y); placing = s.n; stale = !(at > 0); first = true; }
      const on = runs && at > 0 && told.head() >= at - LIGHT.lead * s.unit;
      if (on !== lit) light(on, first);
      first = false;
    };
    // Only while a deep wall is in the window, and after every other listener of the frame, the stream's among
    // them: so what is compared is where the end is in this frame.
    let off: (() => void) | null = null;
    const inside = new Set<Element>();
    const seen = new IntersectionObserver((all) => {
      for (const e of all) { if (e.isIntersecting) inside.add(e.target); else inside.delete(e.target); }
      if (inside.size && !off) { first = true; off = clock.onFrame(look, true); }
      else if (!inside.size && off) { off(); off = null; }
    });
    for (const wall of el.querySelectorAll('[data-deep]')) seen.observe(wall);
    // A strike on a side while the stream stands on the stones: that side's light is lifted from the hold toward
    // the peak by the strike's strength, at once, and falls back to the hold. The listener reads nothing of the
    // layout.
    const struck = (e: Event) => {
      const said = (e as CustomEvent<Strike>).detail, side = said ? sides[said.side === 1 ? 1 : 0] : null;
      if (!said || !side || !lit || e.timeStamp - side.at < STRIKE.every) return;
      side.at = e.timeStamp;
      const lift = STRIKE.lifts[said.hard >= STRIKE.hard[1] ? 2 : said.hard >= STRIKE.hard[0] ? 1 : 0];
      fade(side, [{ level: LIGHT.hold + (LIGHT.peak - LIGHT.hold) * lift }, { level: LIGHT.hold }], { duration: STRIKE.ms, easing: STRIKE.ease });
    };
    work.addEventListener('streamstrike', struck);
    return () => {
      off?.();
      seen.disconnect();
      planned.disconnect();
      work.removeEventListener('streamstrike', struck);
      sides.forEach(still);
      delete el.dataset.light;
    };
  }, [page, told, up, calm, arrived]);

  const vars = { '--lag': Math.round((PACE - 1) * 1000) / 1000, '--arrive': `${ARRIVE}ms`, '--hold': LIGHT.hold } as CSSProperties;
  return (
    <div ref={root} className={styles.walls} data-hung="walls" data-still={held ? '' : undefined} data-arrived={arrived ? '' : undefined} aria-hidden="true" style={vars}>
      {up && SIDES.map((side) => <span key={`deep-${side}`} className={styles.deep} data-side={side} data-deep="" dangerouslySetInnerHTML={PICTURES.deep} />)}
      {up && SIDES.map((side) => <span key={`lit-${side}`} className={styles.lit} data-side={side} data-lit="" dangerouslySetInnerHTML={PICTURES.lit} />)}
      {up && SIDES.map((side) => (
        <div key={side} className={styles.side} data-side={side} data-wall={side}>
          <div className={styles.rest} data-pass="">
            <div className={styles.moved} data-pile="">
              {!calm && <span className={styles.rock} dangerouslySetInnerHTML={PICTURES.pile} />}
              <span className={styles.rock} data-lit="" dangerouslySetInnerHTML={PICTURES.pileLit} />
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
