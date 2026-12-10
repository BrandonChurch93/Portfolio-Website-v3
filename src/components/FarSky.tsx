'use client';

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';
import { AHEAD, REACH, SIZES } from '../config/cliff';
import { BODIES, DIR, EDGE, FIELD, NEBULA, STARS, THIN, seat } from '../config/farsky';
import { palette, type PaletteName } from '../config/palette';
import { BOARD } from '../contact/board';
import { tied } from './passing';
import styles from './FarSky.module.css';

// The sky behind the far side of Contact (src/config/farsky.ts): a nebula and stars, a ringed planet and a moon.
// It is a block as large as Contact's own, laid before Contact's board, so all of Contact is drawn over it: the
// rock, the pad, the stream, the title and the form. Three layers lie in it, the nebula with its stars, the planet
// and the moon, and each is passed at a pace of its own as the page comes down to Contact and goes on to its foot,
// as the far side's cuts are (./Cliff.tsx): by the stylesheet where it can tie a movement to the scroll, and by one
// small listener where it cannot. With reduced motion nothing slides: each stands where it does as Contact rests.
// The nebula, the planet and the moon are pictures. The stars are drawn by the browser from numbers dealt here,
// the same every time, so they are sharp on every screen and cost the page no picture. Where the planet rests
// and how large it is follow the window, so that it is whole at the foot of the page wherever it has the room
// and the top of the window never cuts it there.
// Nothing of it is in the page's first HTML, and no picture of it is asked for until its block is within a screen
// of the window. Nothing of it is shown until every picture is read into memory: then all of it is there at once.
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

// A row of numbers from 0 to 1 that is the same every time for the same first number.
const dealer = (seed: number) => (): number => {
  seed = (seed + 0x6d2b79f5) | 0;
  let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
  t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
};
// The stars, as the inside of a drawing in the board's units with the section's corner at its own
// (src/config/farsky.ts says what they are). A star is a plain disc with no halo, and a handful of the largest
// have a glint. Every star is dealt all of its numbers whatever becomes of it, so one that is left out moves none
// of the others.
const STAR_ID = 'far-sky';
// A star's radius from the number dealt to it: most are near the least, and the share of them over a size falls
// as that size to the power `rare`, up to the most.
const sized = (dealt: number, [least, most]: readonly [number, number], rare: number): number => {
  const low = (least / most) ** rare;
  return least * (low + (1 - low) * dealt) ** (-1 / rare);
};
// One disc as a piece of a path, and every disc of one colour as one path: the browser has a handful of shapes to
// keep, not thousands.
const disc = (x: number, y: number, r: number): string => `M${(x - r).toFixed(2)} ${y.toFixed(2)}a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(2 * r).toFixed(2)} 0a${r.toFixed(2)} ${r.toFixed(2)} 0 1 0 ${(-2 * r).toFixed(2)} 0z`;
const drawn = (discs: Partial<Record<PaletteName, string>>): string => Object.entries(discs).map(([hue, d]) => (d ? `<path fill="${palette[hue as PaletteName]}" d="${d}"/>` : '')).join('');
// A star with a glint: its disc and four thin points, across and up and down, as pieces of the one path. A point
// is as thick as `thin` where it leaves the middle and comes to nothing at its end. Every piece goes round the
// same way, so where two lie over each other nothing is cut out.
const glint = (x: number, y: number, r: number, reach: number): string => {
  const thin = r * STARS.thin, n = (v: number): string => v.toFixed(2);
  return `${disc(x, y, r)}M${n(x - reach)} ${n(y)}L${n(x)} ${n(y + thin)}L${n(x + reach)} ${n(y)}L${n(x)} ${n(y - thin)}zM${n(x - thin)} ${n(y)}L${n(x)} ${n(y + reach)}L${n(x + thin)} ${n(y)}L${n(x)} ${n(y - reach)}z`;
};
const stars = (): string => {
  const [l, t, r, b] = STARS.clear, [from, to] = STARS.words, [wide, tall] = STARS.few.tile;
  // The many: each small field is a pattern, which the browser draws once and lays again and again by itself.
  const fields = STARS.many.map((field, n) => {
    const deal = dealer(field.seed), [w, h] = field.tile, discs = { bronze: '', copper: '' };
    for (let i = 0; i < field.count; i++) {
      const x = deal() * w, y = deal() * h, size = sized(deal(), STARS.r, STARS.rare), hue = deal() < STARS.copper ? 'copper' : 'bronze';
      // Whole inside its field, so none is cut where two fields meet.
      if (x < size || x > w - size || y < size || y > h - size) continue;
      discs[hue] += disc(x, y, size);
    }
    return `<pattern id="${STAR_ID}-${n}" width="${w}" height="${h}" patternUnits="userSpaceOnUse">${drawn(discs)}</pattern>`;
  }).join('');
  // Both are laid over one sheet as large as the sky is ever seen, with the title's place cut out of it.
  const sheet = `M${-wide} ${-tall}H${2 * wide}V${tall}H${-wide}ZM${l} ${t}V${b}H${r}V${t}Z`;
  const many = STARS.many.map((_, n) => `<path fill="url(#${STAR_ID}-${n})" d="${sheet}"/>`).join('');
  // The few: one field, laid again at each side and above.
  const deal = dealer(STARS.few.seed), discs = { copper: '', 'copper-light': '' };
  for (let i = 0; i < STARS.few.count; i++) {
    const x = deal() * wide, y = deal() * tall, size = sized(deal(), STARS.few.r, STARS.few.rare), light = deal() < STARS.few.light;
    // Whole inside its field, and none behind the title.
    if (x < size || x > wide - size || y < size || y > tall - size || (x > l - size && x < r + size && y > t - size && y < b + size)) continue;
    // No lighter than copper where the title and the form stand.
    discs[light && (x < from - size || x > to + size) ? 'copper-light' : 'copper'] += disc(x, y, size);
  }
  const again = [-1, 0, 1].flatMap((i) => [-1, 0].map((j) => (i || j ? `<use href="#${STAR_ID}-few" x="${i * wide}" y="${j * tall}"/>` : ''))).join('');
  // The handful with a glint, each where the config has it, laid once.
  const lit: Partial<Record<PaletteName, string>> = {};
  for (const star of STARS.glints) lit[star.hue] = (lit[star.hue] ?? '') + glint(star.at[0], star.at[1], star.r, star.reach);
  return `<defs>${fields}</defs><g class="${styles.cells}">${many}<g id="${STAR_ID}-few">${drawn(discs)}</g>${again}${drawn(lit)}</g>`;
};
let made: { __html: string } | null = null;
const starred = () => (made ??= { __html: stars() });

// How a layer is told to go by: how much slower than the page it is, and from how far over the foot of the page it
// holds against the page (the foot's height, which is where Contact rests, or nothing).
const way = (layer: { pace: number; stays: boolean }) => ({ '--lag': Math.round((layer.pace - 1) * 1000) / 1000, '--hold': layer.stays ? 'var(--foot)' : '0px' }) as CSSProperties;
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

  // Where it stands: measured from Contact's section when it is built and when the section's size, the page's
  // length or the window changes, and at no other time. One unit of the board is so many pixels; the section's
  // corner stands so far into the block; and the foot of the section stands so far over the foot of the page,
  // which is how far the page has still to go as Contact rests. A body that follows the window is told where it
  // rests in this one and how large it is (src/config/farsky.ts, seat): the window is so much taller than the
  // section and its right side stands so far from the section's corner, and with reduced motion the body goes
  // with the page.
  useEffect(() => {
    const el = root.current, here = contact.current;
    if (!el || !here || !near) return;
    const place = () => {
      const at = here.getBoundingClientRect(), block = el.getBoundingClientRect();
      if (!at.width) { setPlaced(false); return; }
      const unit = at.width / BOARD.w, put = (name: string, px: number) => el.style.setProperty(name, `${Math.round(px * 100) / 100}px`);
      const foot = Math.max(0, document.documentElement.scrollHeight - scrollY - at.bottom);
      el.style.setProperty('--k', unit.toFixed(5));
      put('--ox', at.left - block.left);
      put('--oy', at.top - block.top);
      put('--foot', foot);
      for (const body of BODIES) if (body.follows) {
        const it = seat(body, (innerHeight - at.height) / unit, foot / unit, (document.documentElement.clientWidth - at.left) / unit, calm ? 1 : body.pace);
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
  }, [contact, near, calm]);

  // Nothing of it is shown until every picture is read into memory. One that will not come leaves it unseen.
  useEffect(() => {
    const el = root.current;
    if (!el || !placed) return;
    let live = true;
    void Promise.all([...el.querySelectorAll('img')].map(read)).then(() => { if (live) el.dataset.read = ''; }, () => undefined);
    return () => { live = false; delete el.dataset.read; };
  }, [placed]);

  // Where the browser cannot tie a movement to the scroll, one listener writes how far the page still has to go
  // to its foot on each layer, once a frame and only while the sky is near, and the layer's own transform reads
  // it. The listener takes no part in the scroll. How long the page is and how tall the window is are read when
  // it is built and when either changes.
  useEffect(() => {
    const el = root.current;
    if (!el || !placed || calm || tied()) return;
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
  }, [placed, calm]);

  if (look === '0') return null;
  const vars = {
    '--reach': REACH, '--edge-top': EDGE.top, '--edge-foot': EDGE.foot, '--edge-side': EDGE.side[0], '--edge-side-to': EDGE.side[1], '--edge-side-end': EDGE.reach,
    '--thin-end': NEBULA.at[0] + NEBULA.w, '--thin-from': THIN.from, '--thin-rate': THIN.rate, '--thin-most': THIN.most,
  } as CSSProperties;
  const pass = calm ? undefined : '';
  return (
    <div ref={root} className={styles.sky} data-part="sky" aria-hidden="true" style={vars}>
      {placed && (
        <>
          <div className={styles.field} data-layer="field" data-pass={pass} style={way(FIELD)}>
            <span className={styles.plate} data-plate={NEBULA.name} style={box(NEBULA)} dangerouslySetInnerHTML={PICTURE.nebula} />
            <span className={styles.thin} />
            <svg className={styles.stars} focusable="false" dangerouslySetInnerHTML={starred()} />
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
