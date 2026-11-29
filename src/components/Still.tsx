'use client';

import { useEffect, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { BLANK, DRAWN_STILLS, STILLS, STILLS_UNDER, type StillName } from '../config/stills';
import { isDrawn } from '../pieces/world/layout';
import { webgl } from '../world/device';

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
const swap = (file: string): string =>
  `(function(s){try{if(new URLSearchParams(location.search).get('look')!=='d')return;var p=s.parentNode.parentNode;p.parentNode.setAttribute('data-look','d');p.querySelector('source').srcset='${file}'}catch(e){}})(document.currentScript)`;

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
// It holds no blank picture while it waits to hear whether the page is plain. The blank is one address, the sky's and
// the world's stills fetch it at once, and Chromium takes a picture it holds back to be fetched as soon as any other
// picture has fetched its address, and never holds that image back again: so on a wide screen with no WebGL the five
// were given their files and fetched with the first screen all the same. With no address at all there is nothing to
// take as fetched, and on a narrow screen the source beside it gives it its file as before.
export function Still({ name, className, style, below = false }: { name: StillName; className?: string; style?: CSSProperties; below?: boolean }) {
  const other = DRAWN_STILLS[name];
  const [drawn, setDrawn] = useState(false);
  const [plain, setPlain] = useState(false);
  useLayoutEffect(() => { if (other) setDrawn(isDrawn(new URLSearchParams(location.search))); }, [other]);
  useEffect(() => setPlain(!webgl()), []);
  const img = useRef<HTMLImageElement>(null);
  const [near, setNear] = useState(false);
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
        {other && <span hidden dangerouslySetInnerHTML={{ __html: `<script>${swap(STILLS[other].file)}</script>` }} />}
        {/* loading stands before src: a page made in the browser sets them in this order, and Firefox fetches at once where it meets src first. It is told to fetch by the word eager, not by taking the mark away: Chromium, until lately, fetched a picture it had held back only at that word. */}
        <img ref={img} loading={below ? (near ? 'eager' : 'lazy') : undefined} src={plain ? s.file : below ? undefined : BLANK} alt="" width={s.keep.w} height={s.keep.h} decoding="async" style={{ minWidth: s.least }} />
      </picture>
    </div>
  );
}

// Where what a still of one piece alone keeps lies against that piece's host, in its pixels: across from the host's
// middle, and down from its top. /lab/piece puts the host, ?size tall, in the middle of the screen the still is
// taken on. A page with no WebGL shows the picture where the live piece would be. tall is the host's height.
export function kept(name: 'desk' | 'pad'): { x: number; y: number; w: number; tall: number } {
  const s = STILLS[name], tall = Number(new URLSearchParams(s.route.split('?')[1]).get('size'));
  return { x: s.keep.x - s.screen[0] / 2, y: s.keep.y - (s.screen[1] - tall) / 2, w: s.keep.w, tall };
}
