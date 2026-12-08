'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { AHEAD, ARRIVE, BOARD, CUTS, DIR, HOLDS, PACE, REACH, STONE, STRIKE, WALL, WHOLE, type Part } from '../config/walls';
import { webgl } from '../world/device';
import { loading } from '../world/loading';
import { follow } from './passing';
import styles from './Walls.module.css';

// The rock at Work's sides (src/config/walls.ts): a wall of broken rock out past each stone, at two depths. They
// are pictures. The deep one is painted with the page's own ground, under the page's sections, and is never
// moved. The near one lies where the hung pieces lie and is moved by its transform as the page scrolls, as they
// are (./Hung.tsx): by the stylesheet where it can tie a movement to the scroll, and by the one small listener of
// ./passing.ts where it cannot. It is shown, and moved, only while it is within reach of the window.
// Both are dark at rest. When the stream strikes on a side, Work's section says so (`streamstrike`,
// src/stream/stream.ts), and that side's lit copy is faded once from lit to clear: one fade a side, started again
// at each strike, which reads nothing of the page's layout and is over in under half a second.
// Their block is empty in the page's first HTML, and no picture of theirs is asked for with the first screen: the
// walls are built only once the visitor has scrolled a page that is not covered (src/world/loading.ts) and Work
// is near. Nothing of them is shown as they are built: the block is marked (data-arrived) when the deep and the
// near picture are both read into memory, on both sides, and the stylesheet then brings all of it in as one,
// once. The lit copy comes when it comes: until its picture is read a strike on its side lights nothing.
// A window under 1100 px wide has none, and nor has a browser with no WebGL (src/world/device.ts), whose page has
// no stream and no stones. With reduced motion the walls stand where they rest and nothing lights.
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
// an AVIF if it can and as a WebP if not.
const picture = (part: Part) => {
  const file = (cut: string, kind: string) => `${DIR}/${part}-${cut}.${kind}`;
  const last = CUTS[CUTS.length - 1];
  const sources = CUTS.flatMap((c) => ['avif', 'webp'].map((kind) => `<source${c.when ? ` media="${c.when}"` : ''} type="image/${kind}" srcset="${file(c.name, kind)}">`));
  return { __html: `<picture>${sources.join('')}<img src="${file(last.name, 'webp')}" alt="" width="${last.w}" height="${last.h}" decoding="async"></picture>` };
};
const PICTURES = { near: picture('near'), lit: picture('lit'), deep: picture('deep') };
// The pictures a wall is not shown without: the deep and the near, on both sides. Not the lit copies.
const FIRST = ':not([data-lit]) > picture > img';
// A picture read into memory, ready to be drawn. The browser lets an asking go when the picture changes under it
// (a window pulled across a cut's width as the picture comes takes another cut), so it is asked again: three
// times in all and no more. A picture that cannot be read is never answered for, and what waits on it is not
// shown.
const read = (img: HTMLImageElement): Promise<void> => {
  const ask = (more: number): Promise<void> => img.decode().catch((why: unknown) => { if (more < 1) throw why; return ask(more - 1); });
  return ask(2);
};

export function Walls({ page }: { page: () => HTMLElement | null }) {
  const root = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(false), [calm, setCalm] = useState(true), [shown, setShown] = useState(false);
  const [near, setNear] = useState(false), [placed, setPlaced] = useState(false), [still, setStill] = useState(false);
  // Whether the deep and the near picture are both read into memory, on both sides.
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
      const tall = snap(WALL.tall * unit), wideBy = snap((matchMedia(WHOLE).matches ? WALL.full : WALL.slim) * unit);
      const put = (name: string, px: number) => el.style.setProperty(name, `${px}px`);
      put('--tall', tall);
      put('--wide', wideBy);
      // The room the near wall's pass takes above its place at rest and below it: the same sum as the pass's two
      // ends in Walls.module.css, taken up to a whole pixel of the screen.
      put('--sweep', Math.ceil((PACE - 1) * (tall / 2 + (0.5 + REACH) * innerHeight) * dense) / dense);
      put('--top', snap(a.top + a.height / 2 - box.top - tall / 2));
      put('--in-left', snap(a.left - box.left + WALL.reach * unit));
      put('--in-right', snap(box.right - b.right + WALL.reach * unit));
      // For the listener that moves the wall where the stylesheet cannot: its sum is for a small piece, 80vh
      // either way, and a wall's is half its own height more.
      el.style.setProperty('--gain', `${Math.round((1 + tall / (2 * (0.5 + REACH) * innerHeight)) * 1000) / 1000}`);
      setStill(innerHeight > HOLDS * unit);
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
  // of the deep and the near wall is read into memory: so no wall comes in before the other, none comes in part
  // drawn, and both sides come in together. The stylesheet eases the change from clear, and a browser eases a
  // change only from what it last knew of a box: so how clear each wall is is read before the mark, which lays
  // nothing out, and a wall built and marked in one go is not there at once. Walls that are taken down and built
  // again arrive again.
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

  // The near wall's pass. Not with reduced motion, and not in a window too tall for the notch.
  useEffect(() => (up && !calm && !still && root.current ? follow(root.current, { reach: REACH, mark: true }) : undefined), [up, calm, still]);

  // The strike. Each side has one fade of its lit copy, made once and started again at each strike on that side,
  // at one of three strengths. The listener reads nothing of the layout. No fade outlasts STRIKE.ms: it fills
  // nothing before or after, and is not played again until the next strike.
  useEffect(() => {
    const el = root.current, work = document.getElementById(WORK);
    if (!up || calm || !el || !work) return;
    const fades = SIDES.map((side) => {
      const lit = el.querySelector<HTMLElement>(`[data-wall="${side}"] [data-lit]`);
      const img = lit?.querySelector('img');
      if (!lit || !img) return null;
      const made = { fade: new Animation(new KeyframeEffect(lit, [{ opacity: 0 }, { opacity: 0 }], { duration: STRIKE.ms, easing: STRIKE.ease, fill: 'none', iterations: 1 }), document.timeline), at: -STRIKE.every, ready: false };
      // The lit copy comes when it comes. Until its picture is read into memory a strike on its side lights
      // nothing, so no light comes in part way through its fade.
      void read(img).then(() => { made.ready = true; }, () => undefined);
      return made;
    });
    const struck = (e: Event) => {
      const told = (e as CustomEvent<Strike>).detail, side = told ? fades[told.side === 1 ? 1 : 0] : null;
      if (!told || !side || !side.ready || e.timeStamp - side.at < STRIKE.every) return;
      side.at = e.timeStamp;
      const peak = STRIKE.peaks[told.hard >= STRIKE.hard[1] ? 2 : told.hard >= STRIKE.hard[0] ? 1 : 0];
      (side.fade.effect as KeyframeEffect).setKeyframes([{ opacity: peak }, { opacity: 0 }]);
      side.fade.currentTime = 0;
      side.fade.play();
    };
    work.addEventListener('streamstrike', struck);
    return () => { work.removeEventListener('streamstrike', struck); for (const f of fades) f?.fade.cancel(); };
  }, [up, calm]);

  const vars = { '--lag': Math.round((PACE - 1) * 1000) / 1000, '--arrive': `${ARRIVE}ms` } as CSSProperties;
  return (
    <div ref={root} className={styles.walls} data-hung="walls" data-still={still ? '' : undefined} data-arrived={arrived ? '' : undefined} aria-hidden="true" style={vars}>
      {up && SIDES.map((side) => <span key={`deep-${side}`} className={styles.deep} data-side={side} dangerouslySetInnerHTML={PICTURES.deep} />)}
      {up && SIDES.map((side) => (
        <div key={side} className={styles.side} data-side={side} data-wall={side}>
          <div className={styles.rest} data-pass="">
            <div className={styles.moved}>
              <span className={styles.rock} dangerouslySetInnerHTML={PICTURES.near} />
              {!calm && <span className={styles.lit} data-lit="" dangerouslySetInnerHTML={PICTURES.lit} />}
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}
