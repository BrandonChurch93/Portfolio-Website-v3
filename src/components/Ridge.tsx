'use client';

import { useEffect, useState, type CSSProperties, type RefObject } from 'react';
import { palette } from '../config/palette';
import { AHEAD, DIR, DUST, EDGE, FIRE, HAZE, LIGHT, PACE, REACH, RIDGES, SHELF, SHELF_AT, SIZES, STARS, STAR_HUES, VERSION, stars, type Dealt } from '../config/ridge';
import { ARRIVE } from '../config/room';
import { BOARD } from '../contact/board';
import { tied } from './passing';
import styles from './Ridge.module.css';

// Contact's night ridge on the home page (src/config/ridge.ts): the place the launch pad stands in. It is one
// block laid before Contact's board, so all of Contact is drawn over it: the pad, the stream, the title and the
// form. The block is Contact's own: it begins at the top of Contact's section and ends at its foot, and cuts what
// is in it to itself, so nothing of it is ever drawn over Contact's top edge.
// Three sheets lie in it, from the furthest: the sky, which is stars dealt by code with a breath of dust along
// their band; the far ridges with the lit city, a low haze behind them and the ground under them; and the shelf
// of rock the pad stands on. The sky and the ridges are passed a little slower than the page as the page comes
// down to Contact, at the paces of the room behind Skills, and are at rest at the foot of the page: by the
// stylesheet where it can tie a movement to the scroll, and by one small listener where it cannot. The shelf goes with the page. With reduced motion nothing slides and nothing lights: every sheet is
// where it rests.
// How clear the block is, is the stage's to say (src/contact/stage.ts): nothing of it is seen until the stream is
// near, it is dim when the stream lands, and it is whole when the stone is lit. Contact's board marks the block
// (data-fire) while the rocket's engine burns on its way up, and the stylesheet then lights the rock, and lets it
// go dark again after. Nothing here reads the page's layout as either happens, asks for a frame, or runs by the
// frame.
// Nothing of it is in the page's first HTML, and no picture of it is asked for until its block is within a screen
// of the window. Nothing of it is there to show until the stars are dealt and both pictures are read into memory.
// Contact's board builds it only on the home page's wide board, for a computer with a fine pointer, with the live
// pad. ?ridge=0 in the address leaves it out, to look at the page without it.
const CALM = '(prefers-reduced-motion: reduce)';

// What a look at the page asked for, if anything.
const asked = (): string | null => new URLSearchParams(location.search).get('ridge');

// A picture, written into its box as markup: React hangs two listeners on every <img> it makes itself
// (Hung.tsx says so), and nothing here waits on one of them. The browser takes the first size whose rule holds,
// as an AVIF if it can and as a WebP if not. Each is asked for by the set's name, so a browser that kept an older
// set asks for this one.
const picture = (plate: { name: string; px: readonly [number, number] }) => {
  const file = (size: string, kind: string) => `${DIR}/${plate.name}-${size}.${kind}?v=${VERSION}`;
  const last = SIZES[SIZES.length - 1];
  const sources = SIZES.flatMap((s) => ['avif', 'webp'].map((kind) => `<source${s.when ? ` media="${s.when}"` : ''} type="image/${kind}" srcset="${file(s.name, kind)}">`));
  return { __html: `<picture>${sources.join('')}<img src="${file(last.name, 'webp')}" alt="" width="${plate.px[0] / last.by}" height="${plate.px[1] / last.by}" decoding="async"></picture>` };
};
const PICTURE = { ridges: picture(RIDGES), shelf: picture(SHELF) };
// A picture read into memory, ready to be drawn. The browser lets an asking go when the picture changes under it
// (a window pulled across a size's width as the picture comes takes the other size), so it is asked again: three
// times in all and no more.
const read = (img: HTMLImageElement): Promise<void> => {
  const ask = (more: number): Promise<void> => img.decode().catch((why: unknown) => { if (more < 1) throw why; return ask(more - 1); });
  return ask(2);
};

// The stars, as the inside of a drawing in the board's units with the section's corner at its own
// (src/config/ridge.ts deals them and says what they are). A dot is the shortest of lines, drawn with a line's
// own end, and every dot of one look and one colour stands in one group that says once how wide the line is, how
// much of its colour is laid and how it ends: square where a dot is finer than a pixel or near it, round where it
// is larger. The few with a core are rounds of their colour, whole at the middle and gone at the rim, by `soft`
// (how much of the colour is laid at shares of the way out). Nothing is laid past a star's own rim.
const STAR_ID = 'ridge-core';
const CORE = { square: 0.9, soft: [[0, 1], [0.3, 0.8], [0.55, 0.35], [0.8, 0.1], [1, 0]] } as const;
const drawn = ({ dots, cores }: Dealt): string => {
  const fills = STAR_HUES.map((hue) => `<radialGradient id="${STAR_ID}-${hue}">${CORE.soft.map(([at, much]) => `<stop offset="${at}" stop-color="${palette[hue]}" stop-opacity="${much}"/>`).join('')}</radialGradient>`).join('');
  const groups = new Map<string, string>();
  for (const dot of dots) {
    const look = STARS.looks[dot.look], open = `<g stroke="${palette[dot.hue]}" stroke-width="${look.w}" stroke-opacity="${look.much}" stroke-linecap="${look.w < CORE.square ? 'square' : 'round'}">`;
    groups.set(open, `${groups.get(open) ?? ''}<path d="${dot.d}"/>`);
  }
  const fine = [...groups].map(([open, paths]) => `${open}${paths}</g>`).join('');
  const few = cores.map((core) => `<circle cx="${core.x.toFixed(1)}" cy="${core.y.toFixed(1)}" r="${core.r.toFixed(2)}" fill="url(#${STAR_ID}-${core.hue})"/>`).join('');
  return `<defs>${fills}</defs><g class="${styles.cells}" fill="none">${fine}${few}</g>`;
};
// The stars are dealt once for the page, a little at a time: for this many ms, then the page has its turn, so the
// dealing never holds a frame back.
const DEAL_MS = 4;
let made: Promise<{ __html: string }> | null = null;
const starred = (): Promise<{ __html: string }> => (made ??= new Promise((done) => {
  const deal = stars();
  const some = () => {
    const until = performance.now() + DEAL_MS;
    for (;;) {
      const step = deal.next();
      if (step.done) { done({ __html: drawn(step.value) }); return; }
      if (performance.now() >= until) break;
    }
    setTimeout(some, 0);
  };
  some();
}));

// A share with no more places than it needs.
const n = (v: number, places = 2): number => Number(v.toFixed(places));
// The page's ground, as much of it as a share says.
const ground = (much: number) => (much >= 1 ? 'var(--bg)' : much <= 0 ? 'transparent' : `color-mix(in srgb, var(--bg) ${n(much * 100, 1)}%, transparent)`);
// An edge: the ground at its outside, clear at its inside, by the eased steps.
const SHADE = EDGE.ease.map((much, i) => (i && i < EDGE.ease.length - 1 ? `${ground(much)} ${n((i * 100) / (EDGE.ease.length - 1))}%` : ground(much))).join(', ');
// A side of the range in a window wider than the board, as the stops of a mask laid from left to right: nothing
// of the range at the board's side, all of it `--side` in from there, by the same steps. `at` says which side.
const sided = (at: 'left' | 'right'): string => {
  const stops = EDGE.ease.map((much, i) => {
    const far = `var(--side) * ${n(i / (EDGE.ease.length - 1), 3)}`;
    return `rgba(0, 0, 0, ${n(1 - much, 3)}) ${at === 'left' ? `calc(${far})` : `calc(100% - ${far})`}`;
  });
  return (at === 'left' ? stops : stops.reverse()).join(', ');
};
// A soft round of one tone: `much` of it from the middle out to `full` of the way to the rim, and gone at the rim,
// by the same steps.
const round = (tone: readonly number[], much: number, full: number): string => EDGE.ease.map((share, i) => `rgba(${tone.join(', ')}, ${n(much * share, 3)}) ${n((full + ((1 - full) * i) / (EDGE.ease.length - 1)) * 100)}%`).join(', ');

// Where the far sheet begins, in units down Contact: a little over the highest the haze reaches.
const FAR_TOP = Math.floor(Math.min(HAZE.band.at[1] - HAZE.band.r[1], HAZE.city.at[1] - HAZE.city.r[1]) / 10) * 10;
// The haze, laid from the far sheet's corner: the glow behind the city over the long low band.
const hazed = (glow: { tone: readonly number[]; at: readonly number[]; r: readonly number[]; full: number; much: number }): string =>
  `radial-gradient(calc(var(--unit) * ${glow.r[0]}) calc(var(--unit) * ${glow.r[1]}) at calc(var(--unit) * ${glow.at[0]}) calc(var(--unit) * ${n(glow.at[1] - FAR_TOP)}), ${round(glow.tone, glow.much, glow.full)})`;
const pace = (of: number) => ({ '--lag': Math.round((of - 1) * 1000) / 1000 }) as CSSProperties;

// Everything the stylesheet is told, once: the numbers of src/config/ridge.ts.
const VARS = {
  '--reach': REACH, '--arrive': `${ARRIVE}ms`, '--in': `${FIRE.in}ms`, '--out': `${FIRE.out}ms`, '--dim': LIGHT.dim, '--lit': FIRE.lit,
  '--shade': SHADE, '--edge-top': EDGE.top, '--edge-foot': EDGE.foot, '--edge-side': EDGE.side, '--edge-rate': EDGE.rate,
  '--from-left': sided('left'), '--to-right': sided('right'),
  '--sky-h': STARS.to[1],
  '--dust': `radial-gradient(closest-side, ${round(DUST.tone, DUST.much, 0)})`, '--dust-x': n(DUST.at[0] - DUST.w / 2), '--dust-y': n(DUST.at[1] - DUST.h / 2), '--dust-w': DUST.w, '--dust-h': DUST.h, '--dust-lean': `${STARS.drift.lean}deg`,
  '--far-top': FAR_TOP, '--ground': RIDGES.ground - FAR_TOP, '--haze': `${hazed(HAZE.city)}, ${hazed(HAZE.band)}`,
  '--ridges-y': n(RIDGES.at - FAR_TOP), '--ridges-h': n((BOARD.w * RIDGES.px[1]) / RIDGES.px[0]), '--board': BOARD.w,
  '--shelf-x': SHELF_AT.x, '--shelf-y': SHELF_AT.y, '--shelf-w': SHELF_AT.w, '--shelf-h': SHELF_AT.h,
} as CSSProperties;

// root: the block, which Contact's board marks and the stage clears. contact: Contact's section, which the block
// is laid by.
export function Ridge({ root, contact }: { root: RefObject<HTMLDivElement | null>; contact: RefObject<HTMLElement | null> }) {
  const [calm, setCalm] = useState(true), [near, setNear] = useState(false), [placed, setPlaced] = useState(false);
  const [field, setField] = useState<{ __html: string } | null>(null);
  const [look] = useState(asked);

  // Whether the visitor asked for less motion.
  useEffect(() => {
    const less = matchMedia(CALM), is = () => setCalm(less.matches);
    is();
    less.addEventListener('change', is);
    return () => less.removeEventListener('change', is);
  }, []);

  // Whether the block is near. Once it has been, the place stays built. Its sheets are moved only while it is: a
  // sheet that moves is a picture the browser keeps by itself, and the page should keep them near Contact alone.
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const seen = new IntersectionObserver((all) => {
      const is = all[all.length - 1].isIntersecting;
      if (is) setNear(true);
      el.toggleAttribute('data-near', is);
    }, { rootMargin: `${AHEAD * 100}% 0px` });
    seen.observe(el);
    return () => { seen.disconnect(); el.removeAttribute('data-near'); };
  }, [root]);

  // The stars, dealt once the block is near.
  useEffect(() => {
    if (!near) return;
    let live = true;
    void starred().then((dealt) => { if (live) setField(dealt); });
    return () => { live = false; };
  }, [near]);

  // Where the block lies and how large a unit is. The block begins on the first whole pixel at or under the top
  // of Contact's section, so its upper edge is never a part of a pixel; everything in it is laid from the
  // section's corner (--ox, --oy) in the board's units (--k). A window wider than the board is marked
  // (data-spare): only there are the sides of the range and of the rock eased out.
  useEffect(() => {
    const el = root.current, here = contact.current;
    if (!el || !here || !near) return;
    const place = () => {
      const at = here.getBoundingClientRect(), shell = (el.offsetParent ?? el.parentElement)?.getBoundingClientRect();
      if (!at.width || !shell) { setPlaced(false); return; }
      const unit = at.width / BOARD.w, dense = devicePixelRatio || 1, put = (name: string, px: number) => el.style.setProperty(name, `${Math.round(px * 100) / 100}px`);
      const top = Math.max(0, Math.ceil((at.top + scrollY) * dense - 0.001) / dense - (shell.top + scrollY));
      el.style.setProperty('--k', unit.toFixed(5));
      el.style.setProperty('--top', `${top}px`);
      put('--ox', at.left - shell.left);
      put('--oy', at.top - shell.top - top);
      el.toggleAttribute('data-spare', at.left - shell.left > 0.5);
      setPlaced(true);
    };
    place();
    const sized = new ResizeObserver(place);
    sized.observe(here);
    sized.observe(document.body);
    addEventListener('resize', place, { passive: true });
    return () => { sized.disconnect(); removeEventListener('resize', place); el.removeAttribute('data-spare'); };
  }, [root, contact, near]);

  // The sheets are made once the block is placed and the stars are dealt. It is marked (data-read) when both
  // pictures are read into memory, and there is nothing of it to show before. A picture that will not come leaves
  // it unseen.
  const built = placed && field !== null;
  useEffect(() => {
    const el = root.current;
    if (!el || !built) return;
    let live = true;
    void Promise.all([...el.querySelectorAll('img')].map(read)).then(() => { if (live) el.dataset.read = ''; }, () => undefined);
    return () => { live = false; delete el.dataset.read; };
  }, [root, built]);

  // Where the stylesheet cannot tie a movement to the scroll, one listener says how far the page still has to go
  // to its foot (--ridge-gone on each sheet that slides, no further than the sheets' reach), at most once a frame
  // and only while the block is near. The stylesheet does the rest.
  useEffect(() => {
    const el = root.current;
    if (!el || !built || calm || tied()) return;
    const sheets = [...el.querySelectorAll<HTMLElement>('[data-pass]')];
    let frame = 0, most = 0, far = 0, was = -1;
    const long = () => { most = document.documentElement.scrollHeight - innerHeight; far = innerHeight * REACH; ask(); };
    const move = () => {
      frame = 0;
      const gone = Math.round(Math.min(far, Math.max(0, most - scrollY)) * 10) / 10;
      if (gone === was) return;
      was = gone;
      for (const sheet of sheets) sheet.style.setProperty('--ridge-gone', `${gone}px`);
    };
    const ask = () => { if (!frame && el.hasAttribute('data-near')) frame = requestAnimationFrame(move); };
    el.dataset.passing = 'script';
    const sized = new ResizeObserver(long);
    sized.observe(document.body);
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', long, { passive: true });
    long();
    return () => {
      sized.disconnect();
      removeEventListener('scroll', ask);
      removeEventListener('resize', long);
      cancelAnimationFrame(frame);
      delete el.dataset.passing;
      for (const sheet of sheets) sheet.style.removeProperty('--ridge-gone');
    };
  }, [root, built, calm]);

  if (look === '0') return null;
  const pass = calm ? undefined : '';
  return (
    <div ref={root} className={styles.ridge} data-part="ridge" aria-hidden="true" style={VARS}>
      {built && (
        <div className={styles.all}>
          <div className={styles.sky} data-layer="sky" data-pass={pass} style={pace(PACE.sky)}>
            <span className={styles.dust} />
            <svg className={styles.stars} focusable="false" dangerouslySetInnerHTML={field} />
          </div>
          <div className={styles.far} data-layer="far" data-pass={pass} style={pace(PACE.far)}>
            <span className={styles.ground} />
            <div className={styles.land}>
              <span className={styles.haze} />
              <span className={styles.range} data-plate={RIDGES.name} dangerouslySetInnerHTML={PICTURE.ridges} />
            </div>
          </div>
          <span className={styles.rock} data-layer="shelf" data-plate={SHELF.name} dangerouslySetInnerHTML={PICTURE.shelf} />
          <span className={styles.foot} />
          <span className={styles.top} />
        </div>
      )}
    </div>
  );
}
