'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { AHEAD, ARRIVE, DIR, ENDS, FILES, FOOT, GRAIN, LAND, MOVED, PICTURE, REACH, SHEETS, VERSION, WIDE, type Sheet } from '../config/room';
import { BOARD } from '../skills/plan';
import { handheld, webgl } from '../world/device';
import { loading } from '../world/loading';
import { follow, tied } from './passing';

// The place Skills' desk stands in (src/config/room.ts): the picture of it, in sheets by depth, behind the desk's
// own picture. The fall under the ledge and the far wall are moved by their transforms as the page scrolls, each
// at its own pace, as the hung pieces and Work's near wall are (./Hung.tsx, ./Walls.tsx): by the stylesheet where
// it can tie a movement to the scroll, and by the one small listener of ./passing.ts where it cannot. The floor,
// the kerb and the left wall stand with the page, as the desk on them does. Where the room rests, with the
// picture's middle in the middle of the window, every sheet is exactly where the picture has it.
// Its block is in the page from the start and is empty: nothing of the room is built, and no picture of it is
// asked for, until the visitor has scrolled a page that is not covered (src/world/loading.ts) and Skills is near.
// Its rules (Room.module.css) are no page's own: no page links them, so a page with no room does not pay for
// them. They are fetched with the room, the first time one is to be built, and the room is built only once they
// are there. Until then the block wears no class and is laid by what is written on it here: no box at all where
// there can be no room, and elsewhere an empty box where the room will be, which is not seen and so cannot be
// pressed in place of what lies under it.
// Nothing of it is shown as it is built: the block is marked (data-arrived) when every sheet is read into memory.
// How much of it is seen is the stage's to say (src/skills/stage.ts), by how clear the whole block is: none until
// the stream nears the desk, and all of it when the desk is lit. The stage says two things more, on the block:
// whether the desk is drawn (--desk), for the room is never seen before the desk and its sheets are clear until
// then; and whether the stream's end is at the slab (--land), which is when the stone it comes down onto is lit
// by it.
// It is there only where the live desk is: on a wide screen that can draw WebGL and is not a handheld. A narrower
// window, an iPad, a phone and a browser with no WebGL have none, and are asked for none of its pictures.
// ?place=0 opens the page with the desk on its plain floor, as it was before there was a place: it has no room.
// On a wide screen of two device pixels and more to a pixel the stone that stands with the page has a fine grain
// over it (GRAIN in src/config/room.ts), which the stylesheet draws: it is one empty box here, cut to the stone.
// Over all of it lie the room's four ends (ENDS in src/config/room.ts): one empty box more, which the browser
// fills with the page's ground, whole at each end and clear over the room. No picture is asked for them.
// With reduced motion every sheet stands where it rests and nothing is watched for.
const CALM = '(prefers-reduced-motion: reduce)';
const u = (n: number) => `calc(var(--u) * ${Number(n.toFixed(2))})`;
// A sheet's box, from the picture's own top left corner.
const box = (name: Sheet): CSSProperties => {
  const s = SHEETS[name], k = PICTURE.unit;
  return { left: u(s.x * k), top: u(s.y * k), width: u(s.w * k), height: u(s.h * k) };
};
// A sheet's picture, written into its box as markup: React hangs two listeners on every <img> it makes itself
// (Hung.tsx says so), and nothing here waits on one of them. The browser takes it as an AVIF if it can and as a
// WebP if not, by an address that names the set the pictures are (VERSION in src/config/room.ts): a set that is
// changed is asked for anew, whatever the browser has kept.
const picture = (name: Sheet) => ({ __html: `<picture><source type="image/avif" srcset="${DIR}/${name}.avif?v=${VERSION}"><img src="${DIR}/${name}.webp?v=${VERSION}" alt="" width="${FILES[name].w}" height="${FILES[name].h}" decoding="async"></picture>` });
const PICTURES = { abyss: picture('abyss'), far: picture('far'), near: picture('near'), land: picture('land') };
// Where the grain lies: the box of the sheet that stands with the page, cut from its left edge to the stone's own
// outline against the drop, in shares of that box.
const share = (n: number) => `${Number((n * 100).toFixed(2))}%`;
const GRAINED = {
  ...box('near'),
  clipPath: `polygon(0 0, ${GRAIN.outline.map(([x, y]) => `${share((x - SHEETS.near.x) / SHEETS.near.w)} ${share((y - SHEETS.near.y) / SHEETS.near.h)}`).join(', ')}, 0 100%)`,
} as CSSProperties;
// The room's four ends: all the room's box, and over it the ground's own colour, once for each end. Each goes from
// the ground's colour to clear by the steps the plan gives, measured across the box toward the room's middle. The
// fall's is only as wide as the fall, at the box's right.
const ground = (much: number) => (much >= 1 ? 'var(--bg)' : much <= 0 ? 'transparent' : `color-mix(in srgb, var(--bg) ${Number((much * 100).toFixed(1))}%, transparent)`);
const end = (to: 'bottom' | 'top' | 'right' | 'left', { ground: from, clear }: { ground: number; clear: number }) => {
  const down = to === 'bottom' || to === 'top', first = down ? ENDS.y : ENDS.x, size = down ? ENDS.h : ENDS.w, last = ENDS.ease.length - 1;
  const at = (v: number) => (to === 'bottom' || to === 'right' ? v - first : first + size - v) / size;
  return `linear-gradient(to ${to}, ${ENDS.ease.map((much, i) => `${ground(much)} ${share(at(from + ((clear - from) * i) / last))}`).join(', ')})`;
};
const ENDED = {
  left: u(ENDS.x * PICTURE.unit), top: u(ENDS.y * PICTURE.unit), width: u(ENDS.w * PICTURE.unit), height: u(ENDS.h * PICTURE.unit),
  background: [end('bottom', ENDS.top), end('top', ENDS.foot), `${end('top', ENDS.fall)} right / ${share((ENDS.x + ENDS.w - ENDS.fall.from) / ENDS.w)} 100% no-repeat`, end('right', ENDS.left), end('left', ENDS.right)].join(', '),
} as CSSProperties;
// A picture read into memory, ready to be drawn. The browser lets an asking go when the picture changes under it,
// so it is asked again: three times in all and no more (Walls.tsx). A picture that cannot be read is never
// answered for, and the room is not shown.
const read = (img: HTMLImageElement): Promise<void> => {
  const ask = (more: number): Promise<void> => img.decode().catch((why: unknown) => { if (more < 1) throw why; return ask(more - 1); });
  return ask(2);
};
// The room's own top, in the board's units from the top of Skills: the top of the sheet that stands with the page.
const TOP = PICTURE.y + SHEETS.near.y * PICTURE.unit;
// The room's rules, by the names the stylesheet gives them: none until they are fetched, and fetched once, by
// whichever room is first to be built. Rules that cannot be fetched are never answered for, and no room is built.
type Rules = Readonly<Record<string, string>>;
const NONE: Rules = {};
let fetched: Promise<Rules> | undefined;
const rules = () => (fetched ??= import('./Room.module.css').then((sheet) => sheet.default));

// live: whether the desk is the live one. Where it is a picture (an iPad laid out wide) there is no room.
export function Room({ live }: { live: boolean }) {
  const root = useRef<HTMLDivElement>(null);
  const [wide, setWide] = useState(false), [calm, setCalm] = useState(true), [asked, setAsked] = useState(false);
  const [shown, setShown] = useState(false), [near, setNear] = useState(false);
  // Whether every sheet is read into memory.
  const [arrived, setArrived] = useState(false);
  // The room's rules: none until a room is wanted here and they have come.
  const [styles, setStyles] = useState<Rules>(NONE);

  // Whether the window is wide enough for the desk, whether the visitor asked for less motion, and whether this
  // page is given the room at all.
  useEffect(() => {
    const board = matchMedia(WIDE), less = matchMedia(CALM), place = new URLSearchParams(location.search).get('place');
    const is = () => { setWide(board.matches); setCalm(less.matches); };
    is();
    setAsked(place !== '0' && webgl() && !handheld());
    board.addEventListener('change', is);
    less.addEventListener('change', is);
    return () => { board.removeEventListener('change', is); less.removeEventListener('change', is); };
  }, []);

  // Whether it may be built yet: never before the visitor's first scroll, and never while the page is covered.
  useEffect(() => {
    if (shown || !asked) return;
    let scrolled = scrollY > 0;
    const look = () => { if (scrolled && !loading.covered()) setShown(true); };
    const moved = () => { scrolled = true; look(); };
    look();
    const heard = loading.subscribe(look);
    addEventListener('scroll', moved, { passive: true });
    return () => { heard(); removeEventListener('scroll', moved); };
  }, [shown, asked]);

  // Whether Skills is near. Once it has been, the room stays built.
  useEffect(() => {
    const el = root.current;
    if (!shown || !wide || !live || near || !el) return;
    const seen = new IntersectionObserver((all) => { if (all.some((e) => e.isIntersecting)) setNear(true); }, { rootMargin: `${AHEAD * 100}% 0px` });
    seen.observe(el);
    return () => seen.disconnect();
  }, [shown, wide, live, near]);

  // Whether a room is wanted here, and whether it is built: only with its rules.
  const want = asked && live && shown && wide && near;
  useEffect(() => {
    if (!want || styles !== NONE) return;
    let here = true;
    void rules().then((got) => { if (here) setStyles(got); }, () => undefined);
    return () => { here = false; };
  }, [want, styles]);
  const up = want && styles !== NONE;
  // The arrival. The room is built clear (Room.module.css) and is marked as arrived only when every sheet is read
  // into memory: so none comes in before another and none comes in part drawn. The stylesheet eases the change
  // from clear, and a browser eases a change only from what it last knew of a box: so how clear the room is is
  // read before the mark, which lays nothing out (Walls.tsx). A room that is taken down and built again arrives
  // again.
  useEffect(() => {
    const el = root.current;
    if (!up || !el) return;
    let here = true;
    void Promise.all([...el.querySelectorAll<HTMLImageElement>('img')].map(read)).then(() => {
      if (!here) return;
      if (el.firstElementChild) void getComputedStyle(el.firstElementChild).opacity;
      setArrived(true);
    }, () => undefined);
    return () => { here = false; setArrived(false); };
  }, [up]);

  // The pass of the sheets that slide. Not with reduced motion. For the listener that moves them where the
  // stylesheet cannot: its sum is for a small piece, 80vh either way, and a sheet's is half the picture's own
  // height more (Walls.tsx).
  useEffect(() => {
    const el = root.current;
    if (!up || calm || !el) return;
    const gain = () => {
      const rest = el.querySelector<HTMLElement>('[data-pass]');
      if (rest) el.style.setProperty('--gain', `${Math.round((1 + rest.offsetHeight / (2 * (0.5 + REACH) * innerHeight)) * 1000) / 1000}`);
    };
    if (!tied()) { gain(); addEventListener('resize', gain, { passive: true }); }
    const letGo = follow(el, { reach: REACH, mark: true });
    return () => { letGo(); removeEventListener('resize', gain); };
  }, [up, calm]);

  // The block from the room's top to its foot, as wide as the window. Where it lies is written on it and not in
  // its rules, which come only with the room: so it is out of the page's flow, and in its place, from the start.
  // It is a box only where a room can be, as its rules have it once they are there, and one that is not seen
  // until the room is built in it. Inside it everything is measured from the picture's own top left corner.
  const there = asked && live && wide;
  const block = { position: 'absolute', left: 'calc(50% - 50vw)', width: '100vw', top: u(TOP), height: u(FOOT - TOP), display: there ? undefined : 'none', visibility: up ? undefined : 'hidden', '--arrive': `${ARRIVE}ms`, '--land-ease': `${LAND.ease}ms` } as CSSProperties;
  const corner = { left: `calc(50vw + var(--u) * ${Number((PICTURE.x - BOARD.w / 2).toFixed(2))})`, top: u(PICTURE.y - TOP) } as CSSProperties;
  const whole = { width: u(PICTURE.w * PICTURE.unit), height: u(PICTURE.h * PICTURE.unit) } as CSSProperties;
  return (
    <div ref={root} className={styles.room} data-part="room" data-arrived={arrived ? '' : undefined} aria-hidden="true" style={block}>
      {up && (
        <div className={styles.corner} style={corner}>
          {MOVED.map((name) => (
            <div key={name} className={styles.rest} data-pass="" data-sheet={name} style={{ ...whole, '--lag': Math.round((SHEETS[name].pace - 1) * 1000) / 1000 } as CSSProperties}>
              <div className={styles.moved}>
                <span className={styles.sheet} style={box(name)} dangerouslySetInnerHTML={PICTURES[name]} />
              </div>
            </div>
          ))}
          <span className={styles.sheet} data-sheet="near" style={box('near')} dangerouslySetInnerHTML={PICTURES.near} />
          <span className={`${styles.sheet} ${styles.land}`} data-sheet="land" style={box('land')} dangerouslySetInnerHTML={PICTURES.land} />
          <span className={`${styles.sheet} ${styles.grain}`} style={GRAINED} />
          <span className={styles.sheet} data-ends="" style={ENDED} />
        </div>
      )}
    </div>
  );
}
