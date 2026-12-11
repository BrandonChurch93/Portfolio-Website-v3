'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ROCKS } from '../config/debris';
import { LAYERS, REACH, ROOMED, STONED, WIDE, type Anchor, type Hung as Piece, type LayerName } from '../config/hung';
import { handheld, webgl } from '../world/device';
import { loading } from '../world/loading';
import { follow } from './passing';
import styles from './Hung.module.css';

// The planet's pieces down the home page (src/config/hung.ts). Pictures only: each piece is an <img> the browser
// moves by its transform as the page scrolls, by the stylesheet where it can tie a movement to the scroll and by
// one small listener where it cannot (./passing.ts). With reduced motion nothing slides: the pieces hang where
// they rest.
// `part` is which half this is: the two depths behind the page's own (deep, far) or the two before it (near,
// close). Both halves lie over the page and under the stream's own drawing, the back one first, and no piece
// hangs where the page has anything to show (Hung.module.css says why). Neither is in the page's first HTML, and
// no picture of theirs is asked for while the first screen is still coming: the pieces are hung once the
// preloader has gone (src/world/loading.ts), or at the visitor's first scroll of a page that is not covered,
// whichever comes first. A page that never had a preloader hangs them at its first scroll. Their pictures are
// lazy besides, but the fall under the first screen uses all seven and hangs within the reach a browser loads
// lazy pictures from, so that alone holds none of them back.
// A piece is shown, and moved, only while it is within reach of the window (the mark data-near, ./passing.ts:
// from a third to six tenths of a screen off, by its pace): a moving piece is a picture the browser keeps by
// itself, and the page should keep the few that are near and not all of them all the way down.
// A browser with no WebGL is given none (src/world/device.ts): there the processor draws the page, each piece is
// one more picture for it to keep and to lay over the page at every step of a scroll, and the page has no stream
// and has closed the room the lower pieces hang in. Its page is as it was before the pieces, and asks for none of
// their pictures.
const ANCHORS: readonly Anchor[] = ['work', 'skills', 'contact'];
// A screen wide enough for the board (Hung.module.css has the same width). On a narrower one the pieces are not in
// the page at all, so a phone is never asked for a picture that only a wide screen hangs.
const BOARD = '(min-width: 1100px)';
// The depths of each half, the one furthest from the eye first.
const HALVES: Record<'back' | 'front', readonly LayerName[]> = { back: ['deep', 'far'], front: ['near', 'close'] };
// A piece's picture, written into it as markup. React hangs two listeners, for its loading and its failing, on
// every <img> it makes itself, whether or not anything listens: down this page that was two for every piece, and
// nothing here waits on a picture.
const picture = (file: string, w: number, h: number) => ({ __html: `<img src="${file}" alt="" width="${w}" height="${h}" loading="lazy" decoding="async">` });

export function Hung({ page, part }: { page: () => HTMLElement | null; part: 'back' | 'front' }) {
  const root = useRef<HTMLDivElement>(null);
  const [placed, setPlaced] = useState(false), [shown, setShown] = useState(false), [wide, setWide] = useState(false);
  // The sections a room may stand behind here (ROOMED in src/config/hung.ts): none on a handheld, and Contact's
  // only for a fine pointer, as its board has it. Not known until the page is in the browser.
  const [rooms, setRooms] = useState<readonly Anchor[] | null>(null);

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

  // Whether the screen is wide enough for them.
  useEffect(() => {
    const board = matchMedia(BOARD), is = () => setWide(board.matches);
    is();
    board.addEventListener('change', is);
    return () => board.removeEventListener('change', is);
  }, []);

  // Where a room stands in for the pieces that hung in its place.
  useEffect(() => setRooms(handheld() ? [] : matchMedia('(pointer: fine)').matches ? ['skills', 'contact'] : ['skills']), []);

  // Whether the pieces may be hung yet. Never on a plain page.
  useEffect(() => {
    if (shown || !webgl()) return;
    let scrolled = scrollY > 0;
    const look = () => { if (loading.state().gone || (scrolled && !loading.covered())) setShown(true); };
    const moved = () => { scrolled = true; look(); };
    look();
    const heard = loading.subscribe(look);
    addEventListener('scroll', moved, { passive: true });
    return () => { heard(); removeEventListener('scroll', moved); };
  }, [shown]);

  const hang = placed && shown && wide;
  // A piece a room stands in for is not hung where that room may stand, nor before that is known.
  const roomed = (p: Piece) => ROOMED.includes(p.id) && (!rooms || rooms.includes(p.at));
  useEffect(() => (hang && root.current ? follow(root.current, { reach: REACH, mark: true }) : undefined), [hang]);

  // A piece the stone at Work's foot stands in for carries a mark, and the stylesheet does not show it while that
  // stone stands (STONED in src/config/hung.ts).
  const hung = (p: Piece) => {
    const pic = ROCKS[p.rock], h = (p.w * pic.h) / pic.w, L = LAYERS[p.layer];
    const vars = { '--x': p.x - p.w / 2, '--y': p.y - h / 2, '--w': p.w, '--h': h, '--lag': Math.round((L.pace - 1) * 1000) / 1000, '--dim': L.dim, '--turn': `${p.turn ?? 0}deg`, '--flip': p.flip ? -1 : 1 } as CSSProperties;
    return (
      <span key={p.id} className={styles.piece} data-rock={p.id} data-layer={p.layer} data-at={p.at} data-side={p.side || undefined} data-yields={STONED.includes(p.id) ? '' : undefined} data-pass="" style={vars} dangerouslySetInnerHTML={picture(pic.file, pic.w, pic.h)} />
    );
  };
  return (
    <div ref={root} className={styles.hung} data-hung={part} aria-hidden="true">
      {hang && HALVES[part].flatMap((layer) => WIDE.filter((p) => p.layer === layer && !roomed(p))).map(hung)}
    </div>
  );
}
