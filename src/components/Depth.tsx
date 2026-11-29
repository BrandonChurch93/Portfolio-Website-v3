'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ROCKS } from '../config/debris';
import { BANDS, HUNG, LAYERS, LIT, STRENGTHS, picture, type Hung, type LayerName, type Strength } from '../config/depth';
import type { Hub } from '../whole/hub';
import { webgl } from '../world/device';
import styles from './Depth.module.css';

// A TRIAL (src/config/depth.ts): depth on a desktop, behind ?depth=light, mid or full in the address. With no
// switch this draws nothing at all, so a visitor's page is today's. Pictures only: each piece is an <img> the
// browser moves by its transform as the page scrolls (a scroll timeline, no script a frame), the pointer leans a
// whole layer by one transform, and a piece by the stream changes from its dark picture to its lit one when the
// stream's leading end has gone by it (read from the stream, which is not touched). With reduced motion nothing
// slides, leans or fades: the pieces hang where they rest.
// `part` is which half this is: the far layer goes into the page first, so everything on the page lies over it,
// and the other two go in last. (Hung over the page instead, the far layer cost the same memory, MEASURED, and
// could then lie over a word on a screen it was not laid out for.)
const read = (): Strength | null => { const d = new URLSearchParams(location.search).get('depth'); return d && d in STRENGTHS ? (d as Strength) : null; };

export function Depth({ hub, part }: { hub: Hub; part: 'back' | 'front' }) {
  const root = useRef<HTMLDivElement>(null);
  const [mode, setMode] = useState<Strength | null>(null);
  // Where the browser cannot draw live the page shows its stand in pictures, laid out otherwise and with no
  // stream: nothing hangs there, since the pieces are placed by the stream's fall and lit by it.
  useEffect(() => setMode(webgl() ? read() : null), []);

  // Where the sections begin, measured from the page, so a piece keeps its place by the fall it hangs in on every
  // screen.
  useEffect(() => {
    const el = root.current, page = hub.page();
    if (!mode || !el || !page) return;
    const place = () => {
      const secs = [...page.children].filter((c) => !(c as HTMLElement).dataset.depth && c.tagName !== 'CANVAS') as HTMLElement[], top = page.getBoundingClientRect().top;
      (['work', 'skills', 'contact'] as const).forEach((name, i) => { const s = secs[i + 1]; if (s) el.style.setProperty(`--at-${name}`, `${Math.round(s.getBoundingClientRect().top - top)}px`); });
    };
    place();
    const seen = new ResizeObserver(place);
    seen.observe(page);
    return () => seen.disconnect();
  }, [hub, mode]);

  // The stream's light and the pointer's lean, for the half that holds them.
  useEffect(() => {
    const el = root.current, page = hub.page();
    if (!mode || !el || !page || part !== 'front') return;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches, stream = hub.stream();
    const lit = [...el.querySelectorAll<HTMLElement>('[data-layer="mid"]')], along = new Map<HTMLElement, number>();
    // How far along the stream's route the nearest of it to each piece is. Asked again when the page's size changes.
    const measure = () => {
      const o = page.getBoundingClientRect();
      along.clear();
      for (const p of lit) { if (!p.offsetParent) continue; const r = p.getBoundingClientRect(); along.set(p, stream.nearest(r.left + r.width / 2 - o.left, r.top + r.height / 2 - o.top)); }
    };
    let n = 0;
    const tick = () => {
      if (n++ % 25 === 0 || !along.size) measure();
      const head = stream.head();
      for (const [p, s] of along) { const on = head > 0 && s > 0 && head >= s; if ((p.dataset.lit === '1') !== on) p.dataset.lit = on ? '1' : '0'; }
    };
    const timer = window.setInterval(tick, 120);
    let raf = 0, x = 0, y = 0;
    const lean = (e: PointerEvent) => {
      x = (e.clientX / innerWidth) * 2 - 1; y = (e.clientY / innerHeight) * 2 - 1;
      if (!raf) raf = requestAnimationFrame(() => { raf = 0; for (const d of document.querySelectorAll<HTMLElement>('[data-depth]')) { d.style.setProperty('--px', x.toFixed(3)); d.style.setProperty('--py', y.toFixed(3)); } });
    };
    const fine = matchMedia('(hover: hover) and (pointer: fine)').matches;
    if (!still && fine) window.addEventListener('pointermove', lean, { passive: true });
    return () => { window.clearInterval(timer); window.removeEventListener('pointermove', lean); cancelAnimationFrame(raf); };
  }, [hub, mode, part]);

  if (!mode) return null;
  const layers: LayerName[] = part === 'back' ? ['far'] : ['mid', 'near'];
  const hung = (p: Hung) => {
    const pic = picture(p), h = (p.w * pic.h) / pic.w, L = LAYERS[p.layer];
    const turned = p.lit ? (Math.sign(p.x) || 1) !== LIT[p.lit].side : !!p.flip;
    const vars = { '--x': p.x - p.w / 2, '--y': p.y - h / 2, '--w': p.w, '--h': h, '--lag': 1 - L.pace, '--dim': L.dim, '--turn': `${p.turn ?? 0}deg`, '--flip': turned ? -1 : 1 } as CSSProperties;
    return (
      <span key={p.id} className={styles.piece} data-rock={p.id} data-layer={p.layer} data-s={p.s} data-at={p.at} style={vars}>
        {p.lit
          ? <><img src={`${LIT[p.lit].file}-dark.webp`} alt="" width={pic.w} height={pic.h} loading="lazy" decoding="async" /><img className={styles.lit} src={`${LIT[p.lit].file}-lit.webp`} alt="" width={pic.w} height={pic.h} loading="lazy" decoding="async" /></>
          : <img src={ROCKS[p.rock ?? 'chip'].file} alt="" width={pic.w} height={pic.h} loading="lazy" decoding="async" />}
      </span>
    );
  };
  return (
    <div ref={root} className={styles.depth} data-depth={mode} data-part={part} aria-hidden="true">
      {layers.map((name) => (
        <div key={name} className={styles.layer} data-of={name} style={{ '--lean': LAYERS[name].lean } as CSSProperties}>
          {HUNG.filter((p) => p.layer === name).map(hung)}
          {BANDS.filter((b) => b.layer === name).map((b) => {
            const pic = ROCKS[b.rock], L = LAYERS[b.layer];
            const vars = { '--side': b.side, '--py-share': b.y, '--across': b.across, '--w': b.w, '--ratio': pic.h / pic.w, '--lag': 1 - L.pace, '--dim': L.dim, '--turn': `${b.turn ?? 0}deg`, '--flip': b.flip ? -1 : 1 } as CSSProperties;
            return (
              <span key={b.id} className={`${styles.piece} ${styles.band}`} data-rock={b.id} data-layer={b.layer} data-s={b.s} data-band={b.side} style={vars}>
                <img src={pic.file} alt="" width={pic.w} height={pic.h} loading="lazy" decoding="async" />
              </span>
            );
          })}
        </div>
      ))}
    </div>
  );
}
