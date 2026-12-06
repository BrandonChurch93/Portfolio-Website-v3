'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ROCKS } from '../config/debris';
import { LAYERS, WIDE, type Anchor, type Hung as Piece } from '../config/hung';
import { follow } from './passing';
import styles from './Hung.module.css';

// The planet's pieces down the home page (src/config/hung.ts). Pictures only: each piece is an <img> the browser
// moves by its transform as the page scrolls, by the stylesheet where it can tie a movement to the scroll and by
// one small listener where it cannot (./passing.ts). With reduced motion nothing slides: the pieces hang where
// they rest.
// `part` is which half this is: the far layer goes into the page first, so everything on the page lies over it,
// and the near one goes in last, under the stream's own drawing. Neither is in the page's first HTML: the pieces
// are hung once the page has been measured, and their pictures are lazy. Measured in Chromium at 1728 and at
// 2560 px wide, all seven are asked for then, before any scroll and while the preloader is still up.
const ANCHORS: readonly Anchor[] = ['work', 'skills', 'contact'];

export function Hung({ page, part }: { page: () => HTMLElement | null; part: 'back' | 'front' }) {
  const root = useRef<HTMLDivElement>(null);
  const [placed, setPlaced] = useState(false);

  // Where the sections begin, measured from the page, so a piece keeps its place by the fall it hangs in on every
  // screen.
  useEffect(() => {
    const el = root.current, host = page();
    if (!el || !host) return;
    const place = () => {
      const secs = [...host.children].filter((c) => !(c as HTMLElement).dataset.hung && c.tagName !== 'CANVAS') as HTMLElement[], top = host.getBoundingClientRect().top;
      ANCHORS.forEach((name, i) => { const s = secs[i + 1]; if (s) el.style.setProperty(`--at-${name}`, `${Math.round(s.getBoundingClientRect().top - top)}px`); });
      setPlaced(true);
    };
    place();
    const seen = new ResizeObserver(place);
    seen.observe(host);
    return () => seen.disconnect();
  }, [page]);

  useEffect(() => (placed && root.current ? follow(root.current) : undefined), [placed]);

  const layer = part === 'back' ? 'far' : 'near';
  const hung = (p: Piece) => {
    const pic = ROCKS[p.rock], h = (p.w * pic.h) / pic.w, L = LAYERS[p.layer];
    const vars = { '--x': p.x - p.w / 2, '--y': p.y - h / 2, '--w': p.w, '--h': h, '--lag': Math.round((L.pace - 1) * 1000) / 1000, '--dim': L.dim, '--turn': `${p.turn ?? 0}deg`, '--flip': p.flip ? -1 : 1 } as CSSProperties;
    return (
      <span key={p.id} className={styles.piece} data-rock={p.id} data-layer={p.layer} data-at={p.at} data-pass="" style={vars}>
        <img src={pic.file} alt="" width={pic.w} height={pic.h} loading="lazy" decoding="async" />
      </span>
    );
  };
  return (
    <div ref={root} className={styles.hung} data-hung={part} aria-hidden="true">
      {placed && WIDE.filter((p) => p.layer === layer).map(hung)}
    </div>
  );
}
