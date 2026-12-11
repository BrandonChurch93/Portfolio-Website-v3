'use client';

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { AHEAD, REACH, SIZES } from '../config/cliff';
import { BODIES, DIR, EDGE, FIELD, NEBULA, STARS, STAR_HUES, THIN, seat, stars, type Dealt } from '../config/farsky';
import { palette } from '../config/palette';
import { BOARD } from '../contact/board';
import { tied } from './passing';
import styles from './FarSky.module.css';

// The sky behind the far side of Contact (src/config/farsky.ts): a nebula and stars, a ringed planet and a moon.
// It is a block laid before Contact's board, so all of Contact is drawn over it: the rock, the pad, the stream,
// the title and the form. The block is Contact's own: it begins at the top of Contact's section and ends at its
// foot, and cuts what is in it to itself, so nothing of the sky is ever drawn over Contact's top edge. Three
// layers lie in it, the nebula with its stars, the planet and the moon, and each is passed at a pace of its own as
// the page comes down to Contact, as the far side's cuts are (./Cliff.tsx): by the stylesheet where it can tie a
// movement to the scroll, and by one small listener where it cannot. With reduced motion nothing slides: each
// stands where it does as Contact rests.
// The nebula, the planet and the moon are pictures. The stars are drawn by the browser from numbers dealt here,
// the same every time, so they are sharp on every screen and cost the page no picture. Where the planet rests
// and how large it is follow the window, so that it is whole inside Contact as Contact rests and the top of the
// window never cuts it at the foot of the page.
// Nothing of it is in the page's first HTML, and no picture of it is asked for until its block is within a screen
// of the window. Nothing of it is shown until the stars are dealt and every picture is read into memory: then all
// of it is there at once.
// Contact's board builds it only where the far side stands. ?farsky=0 in the address leaves it out, and
// ?farsky=bare leaves out the moon and the planet, to look at the page without them. (The hero has a `sky` of its
// own in the address: src/hero/sky/deep.ts.)
const CALM = '(prefers-reduced-motion: reduce)';

// What a look at the page asked for, if anything.
const asked = (): string | null => new URLSearchParams(location.search).get('farsky');

interface Plate { name: string; at: readonly [number, number]; w: number; h: number; follows?: boolean; px: Record<(typeof SIZES)[number]['name'], readonly [number, number]> }
// A plate's picture, written into its box as markup, as a cut of the far side is (Cliff.tsx says why). The browser
// takes the first size whose rule holds, as an AVIF if it can and as a WebP if not.
const picture = (plate: Plate) => {
  const file = (size: string, kind: string) => `${DIR}/${plate.name}-${size}.${kind}`;
  const last = SIZES[SIZES.length - 1];
  const sources = SIZES.flatMap((s) => ['avif', 'webp'].map((kind) => `<source${s.when ? ` media="${s.when}"` : ''} type="image/${kind}" srcset="${file(s.name, kind)}">`));
  return { __html: `<picture>${sources.join('')}<img src="${file(last.name, 'webp')}" alt="" width="${plate.px[last.name][0]}" height="${plate.px[last.name][1]}" decoding="async"></picture>` };
};
const PICTURE = { nebula: picture(NEBULA), planet: picture(BODIES[0]), moon: picture(BODIES[1]) };
// A picture read into memory, ready to be drawn: asked three times in all and no more (Cliff.tsx).
const read = (img: HTMLImageElement): Promise<void> => {
  const ask = (more: number): Promise<void> => img.decode().catch((why: unknown) => { if (more < 1) throw why; return ask(more - 1); });
  return ask(2);
};

// The stars, as the inside of a drawing in the board's units with the section's corner at its own
// (src/config/farsky.ts deals them and says what they are). A dot is the shortest of lines, drawn with a line's
// own end, and every dot of one look and one colour stands in one group that says once how wide the line is, how
// much of its colour is laid and how it ends: square where a dot is finer than a pixel or near it, round where it
// is larger. The few with a core are rounds of their colour, whole at the middle and gone at the rim, by `soft`
// (how much of the colour is laid at shares of the way out). Nothing is laid past a star's own rim.
const STAR_ID = 'far-sky-core';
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
// They are many, and are dealt a cell at a time: for `DEAL_MS` and then the page has its turn, so the page is
// never held for longer than that while they are dealt. Once, for every sky on the page.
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

// How a layer is told to go by: how much slower than the page it is, and from how far over the foot of the page it
// holds against the page (the foot's height, which is where Contact rests, or nothing).
const way = (layer: { pace: number; stays: boolean }) => ({ '--lag': Math.round((layer.pace - 1) * 1000) / 1000, '--hold': layer.stays ? 'var(--foot)' : '0px' }) as CSSProperties;
// How the sky goes into the page's ground at each of its ends: the ground's own colour, whole at the end and clear
// at its inner side, by the steps the room behind Skills ends by (src/config/farsky.ts, EDGE.ease; Room.tsx lays
// its own the same way), as the stops of a gradient. The sheets of the block's ends read it (FarSky.module.css).
const ground = (much: number) => (much >= 1 ? 'var(--bg)' : much <= 0 ? 'transparent' : `color-mix(in srgb, var(--bg) ${Number((much * 100).toFixed(1))}%, transparent)`);
const SHADE = EDGE.ease.map((much, i) => (i && i < EDGE.ease.length - 1 ? `${ground(much)} ${Number(((i * 100) / (EDGE.ease.length - 1)).toFixed(2))}%` : ground(much))).join(', ');
// The ground's uneven side at the left of the sky (src/config/farsky.ts, EDGE.lumps): each lump is one soft round
// of the ground, laid by the sheet where the config has it, counted from where the ground stops being whole. They
// are told to the side's own sheet and drawn once: nothing of them moves.
const LUMPS = {
  '--lumps': EDGE.lumps.map(([x, y, wide, tall]) => `radial-gradient(closest-side, var(--shade)) calc(var(--unit) * ${x - wide - EDGE.side[0]}) calc(var(--oy) + var(--unit) * ${y - tall}) / calc(var(--unit) * ${2 * wide}) calc(var(--unit) * ${2 * tall}) no-repeat`).join(', '),
} as CSSProperties;
// A picture's box. One that follows the window is laid where the block is told for it, and as large (below).
const told = (plate: Plate, side: 'x' | 'y' | 'w' | 'h', own: number) => (plate.follows ? `var(--${side}-${plate.name})` : own);
const box = (plate: Plate) => ({ '--x': told(plate, 'x', plate.at[0]), '--y': told(plate, 'y', plate.at[1]), '--w': told(plate, 'w', plate.w), '--h': told(plate, 'h', plate.h) }) as CSSProperties;

// contact: Contact's section, which everything in the sky is placed from.
export function FarSky({ contact }: { contact: RefObject<HTMLElement | null> }) {
  const root = useRef<HTMLDivElement>(null);
  const [calm, setCalm] = useState(true), [near, setNear] = useState(false), [placed, setPlaced] = useState(false);
  // The stars, once they are dealt.
  const [field, setField] = useState<{ __html: string } | null>(null);
  // Which of it a look at the page left out. This is never built before the page is the browser's own.
  const [look] = useState(asked);

  // Whether the visitor asked for less motion.
  useEffect(() => {
    const less = matchMedia(CALM), is = () => setCalm(less.matches);
    is();
    less.addEventListener('change', is);
    return () => less.removeEventListener('change', is);
  }, []);

  // Whether the sky's block is near the window. Once it has been, the sky stays built. Its layers are moved only
  // while it is: a layer that moves is a picture the browser keeps by itself, and the page keeps these near
  // Contact alone.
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
  }, []);

  // The stars are dealt once the sky is near, a little at a time (above).
  useEffect(() => {
    if (!near) return;
    let live = true;
    void starred().then((dealt) => { if (live) setField(dealt); });
    return () => { live = false; };
  }, [near]);

  // Where it stands: measured from Contact's section when it is built and when the section's size, the page's
  // length or the window changes, and at no other time. The block's top is the section's own, put on the first
  // whole pixel of the screen at or under it, so no pixel over Contact's top edge has anything of the sky in it.
  // One unit of the board is so many pixels; the section's corner stands so far into the block; and the foot of
  // the section stands so far over the foot of the page, which is how far the page has still to go as Contact
  // rests. A body that follows the window is told where it rests in this one and how large it is
  // (src/config/farsky.ts, seat): the top of the window stands so far over the section's corner as Contact rests,
  // the page has so far still to go, and the right side of the window stands so far from the section's corner.
  useEffect(() => {
    const el = root.current, here = contact.current;
    if (!el || !here || !near) return;
    const place = () => {
      const at = here.getBoundingClientRect(), shell = (el.offsetParent ?? el.parentElement)?.getBoundingClientRect();
      if (!at.width || !shell) { setPlaced(false); return; }
      const unit = at.width / BOARD.w, dense = devicePixelRatio || 1, put = (name: string, px: number) => el.style.setProperty(name, `${Math.round(px * 100) / 100}px`);
      const foot = Math.max(0, document.documentElement.scrollHeight - scrollY - at.bottom);
      const top = Math.max(0, Math.ceil((at.top + scrollY) * dense - 0.001) / dense - (shell.top + scrollY));
      el.style.setProperty('--k', unit.toFixed(5));
      el.style.setProperty('--top', `${top}px`);
      put('--ox', at.left - shell.left);
      put('--oy', at.top - shell.top - top);
      put('--foot', foot);
      for (const body of BODIES) if (body.follows) {
        const it = seat(body, (innerHeight - at.height) / unit, foot / unit, (document.documentElement.clientWidth - at.left) / unit);
        for (const side of ['x', 'y', 'w', 'h'] as const) el.style.setProperty(`--${side}-${body.name}`, it[side].toFixed(2));
      }
      setPlaced(true);
    };
    place();
    const sized = new ResizeObserver(place);
    sized.observe(here);
    sized.observe(document.body);
    addEventListener('resize', place, { passive: true });
    return () => { sized.disconnect(); removeEventListener('resize', place); };
  }, [contact, near]);

  // Nothing of it is shown until the stars are dealt and every picture is read into memory. One that will not
  // come leaves it unseen.
  const built = placed && field !== null;
  useEffect(() => {
    const el = root.current;
    if (!el || !built) return;
    let live = true;
    void Promise.all([...el.querySelectorAll('img')].map(read)).then(() => { if (live) el.dataset.read = ''; }, () => undefined);
    return () => { live = false; delete el.dataset.read; };
  }, [built]);

  // Where the browser cannot tie a movement to the scroll, one listener writes how far the page still has to go
  // to its foot on each layer, once a frame and only while the sky is near, and the layer's own transform reads
  // it. The listener takes no part in the scroll. How long the page is and how tall the window is are read when
  // it is built and when either changes.
  useEffect(() => {
    const el = root.current;
    if (!el || !built || calm || tied()) return;
    const layers = [...el.querySelectorAll<HTMLElement>(':scope > [data-pass]')];
    let frame = 0, most = 0, far = 0, was = -1;
    const long = () => { most = document.documentElement.scrollHeight - innerHeight; far = innerHeight * REACH; ask(); };
    const move = () => {
      frame = 0;
      const gone = Math.round(Math.min(far, Math.max(0, most - scrollY)) * 10) / 10;
      if (gone === was) return;
      was = gone;
      for (const layer of layers) layer.style.setProperty('--sky-gone', `${gone}px`);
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
      for (const layer of layers) layer.style.removeProperty('--sky-gone');
    };
  }, [built, calm]);

  if (look === '0') return null;
  const vars = {
    '--reach': REACH, '--shade': SHADE, '--edge-top': EDGE.top, '--edge-foot': EDGE.foot, '--edge-side': EDGE.side[0], '--edge-side-to': EDGE.side[1], '--edge-side-end': EDGE.reach,
    '--thin-end': NEBULA.at[0] + NEBULA.w, '--thin-from': THIN.from, '--thin-rate': THIN.rate, '--thin-most': THIN.most,
  } as CSSProperties;
  const pass = calm ? undefined : '';
  return (
    <div ref={root} className={styles.sky} data-part="sky" aria-hidden="true" style={vars}>
      {built && (
        <>
          <div className={styles.field} data-layer="field" data-pass={pass} style={way(FIELD)}>
            <span className={styles.plate} data-plate={NEBULA.name} style={box(NEBULA)} dangerouslySetInnerHTML={PICTURE.nebula} />
            <span className={styles.thin} />
            <svg className={styles.stars} focusable="false" dangerouslySetInnerHTML={field} />
          </div>
          {BODIES.map((body) => body.on && look !== 'bare' && (
            <span key={body.name} className={styles.plate} data-layer={body.name} data-plate={body.name} data-pass={pass} style={{ ...box(body), ...way(body) }} dangerouslySetInnerHTML={PICTURE[body.name]} />
          ))}
          <span className={styles.side} style={LUMPS} />
          <span className={styles.top} />
          <span className={styles.foot} />
        </>
      )}
    </div>
  );
}
