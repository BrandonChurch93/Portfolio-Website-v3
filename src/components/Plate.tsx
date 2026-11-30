'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { Finish } from '../metal/finishes';
import { CARD, type CardShape, type PlateKind } from '../metal/mask';
import { plates, type PlateLook, type PlatePhoto } from '../metal/renderer';
import styles from './Plate.module.css';

export interface PlateProps {
  finish: Finish;
  kind?: PlateKind;
  label?: string;
  out?: boolean;
  big?: string;
  facts?: string;
  photo?: PlatePhoto;
  // A project card: its shape, how its picture's colors come back, and how far it turns under the pointer, in
  // radians at its edge. A turn below zero leans toward the pointer and not away from it.
  card?: CardShape;
  look?: PlateLook;
  turn?: number;
  // Held as it is under the pointer, for a still: the card is held turned as well.
  pinned?: boolean;
  className?: string;
  style?: CSSProperties;
  tilt?: boolean;
  // The pointer is on the plate, or it has focus. x and y are where it is, CSS px from the plate's top left. meant
  // is false for a pointer at rest that the page was scrolled under.
  hover?: { on: boolean; x: number; y: number; meant?: boolean };
  // What screen readers and search read. Defaults to the plate's words. The words are always in the DOM.
  children?: ReactNode;
}

const MAX_TILT = 0.06;
// A button leans in its light only (src/metal/renderer.ts), so its words stay sharp under the pointer.
const MAX_TILT_CONTROL = 0.05;

// With no WebGL a card's picture rests in the site's metals by a filter (Plate.module.css), and the filter wants the
// one thing the lit card's shader takes from the picture itself: its average, 0 to 1 as its file has it. There it
// is the picture's smallest mip. Here the picture is drawn small and read back. The numbers made from it are made
// by the shader's own laws (src/metal/shaders.ts), so a picture rests and wakes alike with WebGL and without.
// gain: the shader's weight, by which every picture rests at about the same weight, times 1.3, which is where
// its ramp of metals lies against a plain grey times copper. cap: a picture with a gain over 1 needs a ceiling,
// and this is the grey its three colors are held under before the filter, so that gain times cap is never over 1.
// A picture with see-through parts would show that grey through them, so it gets no ceiling and is not lifted.
// Awake, a picture keeps all of its light and its own colors, but for a light one. The lit card holds that under
// the page's off white, by its lamp's warm light: a white page's paper, 250, 246, 241 in its file, stands there at
// 193, 186, 177. HOLD is that green over the file's, and WARM the sepia that brings red and blue to the same paper.
// Sepia makes red as much as 1 + 0.351 times its amount and green 1 + 0.203 times, so room is made for it first
// (room), and the last step (lit) takes both back out: no step leaves 0 to 1.
// Where a browser will not let a page read a picture this gives nothing, and the stylesheet's own numbers stand.
const READ = 64;
const HOLD = 0.756;
const WARM = 0.12;
function tone(img: HTMLImageElement): { gain: number; cap: number | null; room: number; warm: number; lit: number } | null {
  try {
    const c = document.createElement('canvas');
    c.width = c.height = READ;
    const g = c.getContext('2d');
    if (!g) return null;
    g.drawImage(img, 0, 0, READ, READ);
    const d = g.getImageData(0, 0, READ, READ).data;
    c.width = c.height = 0;
    const sum = [0, 0, 0];
    let clear = false;
    for (let i = 0; i < d.length; i += 4) {
      for (let k = 0; k < 3; k++) sum[k] += d[i + k];
      if (d[i + 3] < 255) clear = true;
    }
    const [r, gr, b] = sum.map((v) => Math.pow(v / (READ * READ * 255), 2.2));
    const mean = Math.pow(0.2126 * r + 0.7152 * gr + 0.0722 * b, 1 / 2.2);
    const gain = 1.3 * Math.min(1.2, Math.max(0.56, 0.4 / Math.max(mean, 0.05)));
    // How light a picture it is, 0 to 1, between the two ends the lit card's hold has (LIGHT_FROM, LIGHT_WHOLE).
    const x = Math.min(1, Math.max(0, (mean - 0.45) / (0.85 - 0.45)));
    const light = x * x * (3 - 2 * x);
    const warm = WARM * light;
    const room = 1 / (1 + 0.351 * warm);
    const lit = (1 - (1 - HOLD) * light) / (room * (1 + 0.203 * warm));
    return { gain: clear ? Math.min(1, gain) : gain, cap: !clear && gain > 1 ? Math.floor(255 / gain) : null, room, warm, lit };
  } catch {
    return null;
  }
}
// One picture at a time, each in a turn of its own, so a page of cards is never decoded all at once for this.
let reading: Promise<void> = Promise.resolve();

// A lit metal plate. Its words are painted into the metal and also kept in the DOM.
export function Plate({ finish, kind = 'plate', label, out, big, facts, photo, card, look, turn = 0, pinned, className, style, tilt = true, hover, children }: PlateProps) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');
  const photoKey = photo ? `${photo.src}|${photo.video ? 'v' : 'i'}|${photo.loop ?? ''}|${photo.focus?.join() ?? ''}|${photo.zoom ?? ''}` : '';

  useEffect(() => {
    const h = host.current;
    const c = canvas.current;
    if (!h || !c) return;
    const off = plates.add({
      host: h,
      canvas: c,
      spec: { finish, kind, label, out, big, facts, window: !!photo, card },
      photo,
      look,
      onState: (s) => setState(s),
    });
    return off;
    // The spec is fixed for a plate's life; a new photo or new words make a new plate.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [finish, kind, label, out, big, facts, photoKey, card?.aspect, card?.stripH, card?.edge, card?.plain, card?.beside?.join(), look?.reveal, look?.push]);

  useEffect(() => {
    const h = host.current;
    if (!h || !tilt) return;
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = h.getBoundingClientRect();
      plates.setPointer(h, e.clientX - r.left, e.clientY - r.top);
      const max = kind === 'control' ? MAX_TILT_CONTROL : MAX_TILT;
      plates.setTilt(h, -((e.clientY - r.top) / r.height - 0.5) * max, ((e.clientX - r.left) / r.width - 0.5) * max * 1.2);
    };
    const leave = () => plates.setTilt(h, 0, 0);
    h.addEventListener('pointermove', move);
    h.addEventListener('pointerleave', leave);
    return () => { h.removeEventListener('pointermove', move); h.removeEventListener('pointerleave', leave); };
  }, [tilt, kind]);

  // A card's words lie over its plate, so the pointer is followed on whatever the card marks as its area. The area
  // itself stays still while the card turns inside it, so the card never turns out from under the pointer.
  useEffect(() => {
    const h = host.current;
    if (!h || kind !== 'card') return;
    const area = h.closest<HTMLElement>('[data-plate-area]') ?? h;
    const move = (e: PointerEvent) => {
      if (e.pointerType === 'touch') return;
      const r = area.getBoundingClientRect();
      const x = e.clientX - r.left;
      const y = e.clientY - r.top;
      plates.setPointer(h, x, y);
      if (turn) plates.setTilt(h, -(y / r.height - 0.5) * 2 * turn, (x / r.width - 0.5) * 2 * turn);
    };
    const leave = () => plates.setTilt(h, 0, 0);
    area.addEventListener('pointermove', move);
    area.addEventListener('pointerleave', leave);
    return () => { area.removeEventListener('pointermove', move); area.removeEventListener('pointerleave', leave); plates.setTilt(h, 0, 0); };
  }, [kind, turn]);

  useEffect(() => {
    const h = host.current;
    if (!h || kind !== 'card' || !turn || !pinned || !hover?.on || state !== 'ready') return;
    const r = (h.closest<HTMLElement>('[data-plate-area]') ?? h).getBoundingClientRect();
    plates.setTilt(h, -(hover.y / r.height - 0.5) * 2 * turn, (hover.x / r.width - 0.5) * 2 * turn);
  }, [kind, turn, pinned, hover?.on, hover?.x, hover?.y, state]);

  useEffect(() => {
    if (host.current) plates.setHover(host.current, !!hover?.on, hover?.x, hover?.y, hover?.meant ?? true);
  }, [hover?.on, hover?.x, hover?.y, hover?.meant, state]);

  // No WebGL: the picture's numbers go onto the picture itself once it has loaded, for the stylesheet's filter. A
  // picture with a ceiling is from then on drawn as its own background (the stylesheet says why). It is given its
  // address and its place first, and the picture proper stays until the background has come. A page is not told
  // when that is, so a twin is asked for by the same address after it: a browser answers the two as one from what
  // it has, or the twin later, and the twin does tell. Then two frames, and the two change places.
  useEffect(() => {
    const img = state === 'failed' ? (host.current?.getElementsByClassName(styles.plainPhoto)[0] as HTMLImageElement | undefined) : undefined;
    if (!img) return;
    let live = true;
    const read = () => {
      reading = reading.then(() => new Promise<void>((done) => setTimeout(() => {
        try {
          const t = live ? tone(img) : null;
          if (t) {
            img.style.setProperty('--room', t.room.toFixed(4));
            img.style.setProperty('--warm', t.warm.toFixed(3));
            img.style.setProperty('--lit', t.lit.toFixed(4));
            if (t.cap === null) img.style.setProperty('--gain', t.gain.toFixed(3));
            else {
              const src = img.currentSrc || img.src;
              img.style.backgroundImage = `url(${JSON.stringify(src)})`;
              img.style.backgroundPosition = getComputedStyle(img).objectPosition;
              const twin = document.createElement('img');
              twin.onload = () => requestAnimationFrame(() => requestAnimationFrame(() => {
                if (!live) return;
                img.style.setProperty('--gain', t.gain.toFixed(3));
                img.style.setProperty('--cap', `rgb(${t.cap}, ${t.cap}, ${t.cap})`);
                img.dataset.capped = '';
              }));
              twin.src = src;
            }
          }
        } finally {
          // Whatever happens to one picture, the next one's turn comes.
          done();
        }
      }, 0)));
    };
    if (img.complete) read(); else img.addEventListener('load', read, { once: true });
    return () => {
      live = false;
      img.removeEventListener('load', read);
      for (const k of ['--gain', '--cap', '--room', '--warm', '--lit', 'background-image', 'background-position']) img.style.removeProperty(k);
      delete img.dataset.capped;
    };
  }, [state, photoKey]);

  return (
    <div ref={host} className={`${styles.plate} ${className ?? ''}`} style={style} data-kind={kind} data-finish={finish} data-state={state}>
      <div className={styles.shadow} data-plate-shadow="" aria-hidden="true" />
      <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
      <div className={state === 'failed' ? styles.plain : 'visually-hidden'} data-plate-text="">
        {state === 'failed' && photo && !photo.video && card && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={photo.src} alt="" decoding="async" className={styles.plainPhoto} data-beside={card.beside ? '' : undefined} style={{ '--pad': CARD.edges[card.edge ?? 'thin'].pad / CARD.width, '--bezel': CARD.bezel / CARD.width, '--end': card.beside ? `${card.beside[0]}px` : undefined, '--top': card.beside ? `${card.beside[1]}px` : undefined, aspectRatio: card.beside ? undefined : String(card.aspect), objectPosition: `${(photo.focus?.[0] ?? 0.5) * 100}% ${(photo.focus?.[1] ?? 0.3) * 100}%` } as CSSProperties} />
        )}
        {children ?? (
          <>
            {label ? <span className={styles.plainLabel}>{label}</span> : null}
            {big ? <span className={styles.plainBig}>{big}</span> : null}
            {facts ? <span className={styles.plainFacts}>{facts}</span> : null}
          </>
        )}
      </div>
    </div>
  );
}
