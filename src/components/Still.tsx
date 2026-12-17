'use client';

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { BLANK, DRAWN_STILLS, STILLS, STILLS_UNDER, type StillName } from '../config/stills';
import { isDrawn } from '../pieces/world/layout';
import { webgl } from '../world/device';
import { loading } from '../world/loading';

// What puts the other picture in the first one's place while the page is still being read: the server cannot know
// what the address asked for, so the page arrives holding the first, and these few words run before anything is
// drawn. They say what isDrawn says. They sit inside the picture, after its source and before its image, so that
// they run before there is an image at all: an image that exists can be painted holding the first picture while
// they wait for a stylesheet, and one that holds a picture keeps showing it until the next has arrived. The image
// is made after them and has only ever known the other picture. A browser reads ahead of them and may still fetch
// the first and throw it away: that is the cost of the look being behind a switch, and it ends when it is not.
// They are written as the words of a hidden span, which a picture is not meant to hold: React told to make a
// script in the browser complains that it will never run, and an image looks only at the sources beside it.
// A page made in the browser never runs them, and needs none: there the component knows before anything is drawn.
// Since Dec 4 the new look is every visitor's, so the page arrives holding its picture and nothing is fetched to be
// thrown away. The words now put the first picture back, for an address that asks for the site as it stood (?look=was).
const swap = (file: string): string =>
  `(function(s){try{if(new URLSearchParams(location.search).get('look')!=='was')return;var p=s.parentNode.parentNode;p.parentNode.removeAttribute('data-look');p.querySelector('source').srcset='${file}'}catch(e){}})(document.currentScript)`;

// A picture of a 3D piece, in the page for a screen too narrow for the live one. A wide screen matches no source
// and never fetches it. The page's own stylesheet shows it only when it is narrow, or where the browser has no
// WebGL (data-plain), when it is fetched at every width.
// A piece that has a picture of itself as ?look=d has the world (DRAWN_STILLS) shows that one where the page is
// asked for with that look, and is marked data-look="d" for its stylesheet. Its name stays the piece's own.
// `below` is a picture that stands under the first screen: it is fetched when the page comes near its place and not
// with the first screen, which on a phone waited behind five of them. It is marked for the browser to hold back,
// which each does by its own rule: Chromium fetches from 1250 pixels away, Safari from about a screen, Firefox from
// 600 pixels, which on a phone is less than a screen. So it is also told to fetch once its place is within a screen
// of the window: a screen ahead in every browser, and the browser's own rule where this script has not run.
// Its room is kept by its width and height, so nothing moves when it comes. The sky and the world are of the first
// screen and are fetched with it.
// `shown` is a picture a wide screen is shown too, at once: Contact's own page stands on the pad's picture until
// the live pad is made (src/components/lab/ContactLab.tsx).
// Once the first screen is shown (the preloader has left the page and says so, src/world/loading.ts, and a frame has
// been drawn without it) and the page is next idle, the ones still held back are fetched all the same, one after
// another in the page's order: a visitor sent far down the page (a find in the page, a dragged scroll bar) lands on a
// picture and not on its empty room. None is fetched before the first screen for it, which waits behind none of them
// as before.
// It holds no blank picture while it waits to hear whether the page is plain. The blank is one address, the sky's and
// the world's stills fetch it at once, and Chromium takes a picture it holds back to be fetched as soon as any other
// picture has fetched its address, and never holds that image back again: so on a wide screen with no WebGL the five
// were given their files and fetched with the first screen all the same. With no address at all there is nothing to
// take as fetched, and on a narrow screen the source beside it gives it its file as before.
// The longest they wait for the page to be idle before the first is fetched anyway, in milliseconds: as long as a put
// away plate waits (src/metal/renderer.ts). Safari has no word for idle and goes on at once.
const IDLE_MS = 1200;
// The one being fetched, and the next: the first in the page that is still held back, has a place in the page (a wide
// screen that draws the live pieces lays none of them out and has no file for them) and holds nothing yet. One whose
// file never comes is not passed, and those after it are left to the page coming near them, as they were.
let coming: HTMLImageElement | null = null;
function rest(): void {
  if (!loading.state().gone || coming?.isConnected) return;
  coming = Array.from(document.querySelectorAll<HTMLImageElement>('[data-part="still"] img[loading="lazy"]')).find((i) => !i.naturalWidth && i.getClientRects().length > 0) ?? null;
  if (!coming) return;
  const on = (): void => { coming = null; rest(); };
  coming.addEventListener('load', on, { once: true });
  coming.addEventListener('error', on, { once: true });
  coming.loading = 'eager';
}
let gone = false;
if (typeof window !== 'undefined') loading.subscribe(() => {
  const is = loading.state().gone;
  if (is && !gone) requestAnimationFrame(() => { if (typeof requestIdleCallback === 'function') requestIdleCallback(rest, { timeout: IDLE_MS }); else setTimeout(rest, 0); });
  gone = is;
});

export function Still({ name, className, style, below = false, shown = false, children }: { name: StillName; className?: string; style?: CSSProperties; below?: boolean; shown?: boolean; children?: ReactNode }) {
  const other = DRAWN_STILLS[name];
  // Since Dec 4 the page arrives holding the new look's picture, and the few words above put the first one back
  // where the address asks for the site as it stood before (?look=was).
  const [drawn, setDrawn] = useState(!!other);
  const [plain, setPlain] = useState(false);
  useLayoutEffect(() => { if (other) setDrawn(isDrawn(new URLSearchParams(location.search))); }, [other]);
  useEffect(() => setPlain(!webgl()), []);
  const img = useRef<HTMLImageElement>(null);
  const [near, setNear] = useState(false);
  // A page that is sent to a part further down (the address names the part: a link to Contact from another page) has
  // not come near that part's pictures: it is at them. They are told to fetch as they are put in the page, and not a
  // moment after the window has landed on their room. Told on the image itself: a change of state here makes React
  // run every waiting effect of the page first, and the file was asked for no sooner and came later (measured).
  // The page's main block is no part of it: a page sent there (the link that skips to it) is at its top.
  useLayoutEffect(() => {
    const el = img.current, id = location.hash.slice(1), part = below && el && id ? document.getElementById(id) : null;
    if (el && part && part.tagName !== 'MAIN' && part.contains(el)) el.loading = 'eager';
  }, [below]);
  useEffect(() => {
    const el = img.current;
    if (!below || !el || typeof IntersectionObserver === 'undefined') return;
    const watch = new IntersectionObserver((seen) => { if (seen.some((e) => e.isIntersecting)) { setNear(true); watch.disconnect(); } }, { rootMargin: '100% 0px' });
    watch.observe(el);
    return () => watch.disconnect();
  }, [below]);
  const s = STILLS[drawn && other ? other : name];
  return (
    <div className={className} style={style} data-part="still" data-still={name} data-look={drawn ? 'd' : undefined} aria-hidden="true" suppressHydrationWarning={!!other}>
      <picture>
        <source media={`(max-width: ${STILLS_UNDER - 0.02}px)`} srcSet={s.file} suppressHydrationWarning={!!other} />
        {other && <span hidden dangerouslySetInnerHTML={{ __html: `<script>${swap(STILLS[name].file)}</script>` }} />}
        {/* loading stands before src: a page made in the browser sets them in this order, and Firefox fetches at once where it meets src first. It is told to fetch by the word eager, not by taking the mark away: Chromium, until lately, fetched a picture it had held back only at that word. */}
        <img ref={img} loading={below ? (near ? 'eager' : 'lazy') : undefined} fetchPriority={name === 'world' ? 'high' : undefined} src={plain || shown ? s.file : below ? undefined : BLANK} alt="" width={s.keep.w} height={s.keep.h} decoding="async" style={{ minWidth: s.least }} />
      </picture>
      {/* What a page lays over the picture, in the picture's own box (the desk in the room's light alone, over the lit desk, on a screen of the gates). */}
      {children}
    </div>
  );
}

// Wait on the actual image selected by <picture>, not a second request for it. In particular the
// one-pixel substitute can still be current during a turn or while the plain page is being selected.
export function waitForWorld(img: HTMLImageElement, ready: () => void): () => void {
  let live = true, frame = 0, reading = '';
  const stop = () => {
    live = false;
    cancelAnimationFrame(frame);
    img.removeEventListener('load', read);
    img.removeEventListener('error', finish);
  };
  const finish = () => { if (live) { stop(); ready(); } };
  const read = () => {
    const src = img.currentSrc;
    if (!live || !img.complete || !src || src === BLANK || src === reading) return;
    if (!img.naturalWidth) { finish(); return; }
    reading = src;
    const paint = () => {
      if (!live || reading !== src || img.currentSrc !== src) return;
      // Leave a paint between decode and the lift. A failed decode may still have a usable image.
      frame = requestAnimationFrame(() => { frame = requestAnimationFrame(finish); });
    };
    if (img.decode) void img.decode().then(paint, paint);
    else paint();
  };
  img.addEventListener('error', finish);
  img.addEventListener('load', read);
  read();
  return stop;
}

// Where what a still of one piece alone keeps lies against that piece's host, in its pixels: across from the host's
// middle, and down from its top. /lab/piece puts the host, ?size tall, in the middle of the screen the still is
// taken on. A page with no WebGL shows the picture where the live piece would be. tall is the host's height.
export function kept(name: 'desk' | 'pad'): { x: number; y: number; w: number; tall: number } {
  const s = STILLS[name], tall = Number(new URLSearchParams(s.route.split('?')[1]).get('size'));
  return { x: s.keep.x - s.screen[0] / 2, y: s.keep.y - (s.screen[1] - tall) / 2, w: s.keep.w, tall };
}
