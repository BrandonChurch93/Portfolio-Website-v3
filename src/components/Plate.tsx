'use client';

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { Finish } from '../metal/finishes';
import { besideWindow, CARD, type CardShape, type PlateKind } from '../metal/mask';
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
  // A later card on Work. Hold leaves the space in place. Near lets the renderer or the plain image load by distance.
  lazyPhoto?: 'hold' | 'near';
  // Where the part of its picture a card keeps with no WebGL differs from the lit card's (WorkItem.picture.flat).
  flat?: Pick<PlatePhoto, 'focus' | 'zoom'>;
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
// The part of its picture a card's window keeps with no WebGL, worked out as the lit card's shader works it out
// (src/metal/shaders.ts, uPhotoFocus): the picture covers the window, cropped in by its zoom, with its focus point
// at the window's middle but never so far that the window runs past the picture's edge. aspect is the window's
// width over its height, and own the picture's. at: the place plain CSS holds a picture by so that it keeps that
// part. CSS counts a place as a share of what hangs over and the shader as a point of the picture, so the two
// numbers are not the same: held at its focus point by CSS's own count, a picture kept another part than its lit
// card does, and one was cut through its title. size: how large it is against the window, drawn as a background.
// Along a direction in which the window shows the picture's whole length nothing hangs over, and the place stays
// the focus point itself, as it was: a browser fits a picture to whole screen pixels and can leave a hair over,
// and a picture that is not cut another way is not to shift by a share of that hair either.
function kept(photo: PlatePhoto, aspect: number, own: number): { at: string; size: string } {
  const focus = photo.focus ?? [0.5, 0.3], zoom = Math.max(photo.zoom ?? 1, 1);
  const [x, y] = focus.map((f, i) => {
    // span: how much of the picture's width (i 0) or height (i 1) the window shows. from: where that part starts.
    const span = Math.min(1, i ? own / aspect : aspect / own) / zoom;
    const from = Math.min(Math.max(f, span / 2), 1 - span / 2) - span / 2;
    return 1 - span > 1e-6 ? from / (1 - span) : f;
  });
  return { at: `${x * 100}% ${y * 100}%`, size: own > aspect ? `auto ${zoom * 100}%` : `${zoom * 100}% auto` };
}
// Where a picture lies that is not to be seen yet: out of its box, as the stylesheet puts one there.
const OUT = '0 300vmax';
// One picture at a time, each in a turn of its own, so a page of cards is never decoded all at once for this.
let reading: Promise<void> = Promise.resolve();

// A lit metal plate. Its words are painted into the metal and also kept in the DOM.
export function Plate({ finish, kind = 'plate', label, out, big, facts, photo, lazyPhoto, flat, card, look, turn = 0, pinned, className, style, tilt = true, hover, children }: PlateProps) {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const [state, setState] = useState<'loading' | 'ready' | 'failed'>('loading');
  const photoKey = photo ? `${photo.src}|${photo.video ? 'v' : 'i'}|${photo.loop ?? ''}|${photo.focus?.join() ?? ''}|${photo.zoom ?? ''}|${photo.panRight?.join() ?? ''}` : '';
  // The picture as it is drawn with no WebGL: the lit card's, or the part named for a window with no wall. The lit
  // card is given the picture as it came, and its key is its own, so nothing of it changes with this.
  const plain = photo && flat ? { ...photo, ...flat } : photo;
  const plainKey = `${plain?.focus?.join() ?? ''}|${plain?.zoom ?? ''}`;

  useEffect(() => {
    const h = host.current;
    const c = canvas.current;
    if (!h || !c || lazyPhoto === 'hold') return;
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
  }, [finish, kind, label, out, big, facts, photoKey, lazyPhoto, card?.aspect, card?.stripH, card?.edge, card?.plain, card?.near, card?.beside?.join(), look?.reveal, look?.push]);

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

  // No WebGL: a card's picture is cut as its lit card cuts it (kept, above). That wants the picture's own shape,
  // which only the picture has, and the window's. A card that stands upright has its window's shape by rule. One
  // that lies on its side (a phone held sideways) has the window the page laid out for it (besideWindow in
  // src/metal/mask.ts, which the lit card cuts by too), on the card's width as it is laid out and not as it is
  // drawn: an awake card is drawn a little larger. So the picture lies out of its box until it has loaded and is
  // put in its place then, and is never seen cut another way: this runs before the page is painted, and a picture
  // that is not here yet says when it is. A picture that is cropped in is drawn as its own background from the
  // first (the stylesheet says why), so it is given its address and its size with its place. When the window's
  // shape changes, as when a phone is turned, the picture is put in its place again and nothing else of it is
  // touched.
  useLayoutEffect(() => {
    const img = state === 'failed' ? (host.current?.getElementsByClassName(styles.plainPhoto)[0] as HTMLImageElement | undefined) : undefined;
    if (!img || !plain || !card) return;
    const place = () => {
      if (!img.naturalWidth || !img.naturalHeight) return;
      const [, , w, h] = card.beside && host.current ? besideWindow(card.beside, host.current.offsetWidth, card.edge) : [0, 0, 0, 0];
      const k = kept(plain, w > 0 && h > 0 ? w / h : card.aspect, img.naturalWidth / img.naturalHeight);
      img.style.objectPosition = img.style.backgroundPosition = k.at;
      if ((plain.zoom ?? 1) > 1) {
        img.style.backgroundImage = `url(${JSON.stringify(img.currentSrc || img.src)})`;
        img.style.backgroundSize = k.size;
      }
    };
    if (img.complete) place(); else img.addEventListener('load', place, { once: true });
    return () => {
      img.removeEventListener('load', place);
      for (const k of ['background-position', 'background-size']) img.style.removeProperty(k);
      img.style.objectPosition = OUT;
    };
    // The picture and the window are the same while these are: the window's numbers are the plate's own (above).
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state, photoKey, plainKey, card?.aspect, card?.edge, card?.beside?.join()]);

  // Then the picture's numbers go onto the picture itself once it has loaded, for the stylesheet's filter. A
  // picture with a ceiling is from then on drawn as its own background too (the stylesheet says why). It is given
  // its address first, where it has its place already (above), and the picture proper stays until the background
  // has come. A page is not told when that is, so a twin is asked for by the same address after it: a browser
  // answers the two as one from what it has, or the twin later, and the twin does tell. Then two frames, and the
  // two change places. This runs with the one above and not after the page is painted, so that what it takes away
  // at its end is gone before the one above gives a cropped picture its address again. The numbers are the whole
  // picture's, so they stand for as long as the picture is the same file: a card that lies on its side may keep
  // another part of it (WorkItem.picture.beside), and a phone that is turned changes the part and not the picture.
  useLayoutEffect(() => {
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
      for (const k of ['--gain', '--cap', '--room', '--warm', '--lit', 'background-image']) img.style.removeProperty(k);
      delete img.dataset.capped;
    };
  }, [state, photo?.src]);

  return (
    <div ref={host} className={`${styles.plate} ${className ?? ''}`} style={style} data-kind={kind} data-finish={finish} data-state={state}>
      <div className={styles.shadow} data-plate-shadow="" aria-hidden="true" />
      <canvas ref={canvas} className={styles.canvas} aria-hidden="true" />
      <div className={state === 'failed' ? styles.plain : 'visually-hidden'} data-plate-text="">
        {state === 'failed' && photo && !photo.video && card && (
          // eslint-disable-next-line @next/next/no-img-element
          <img loading={lazyPhoto ? 'lazy' : undefined} src={photo.src} alt="" decoding="async" className={styles.plainPhoto} data-beside={card.beside ? '' : undefined} data-zoomed={((plain ?? photo).zoom ?? 1) > 1 ? '' : undefined} style={{ '--pad': CARD.edges[card.edge ?? 'thin'].pad / CARD.width, '--bezel': CARD.bezel / CARD.width, '--end': card.beside ? `${card.beside[0]}px` : undefined, '--top': card.beside ? `${card.beside[1]}px` : undefined, aspectRatio: card.beside ? undefined : String(card.aspect), objectPosition: OUT } as CSSProperties} />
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
