'use client';

import { useEffect, useState, type CSSProperties, type RefObject } from 'react';
import { AHEAD, CUTS, DIR, FIRE, GRAIN, PICTURE, REACH, ROOM, RULE, SHADE, SIZES, SOFT } from '../config/cliff';
import { HOST } from '../pieces/pad/layout';
import { tied } from './passing';
import styles from './Cliff.module.css';

// The far side of Contact (src/config/cliff.ts): the rock the pad stands on. Pictures only, laid in the pad's box
// before the pad's drawing, so the pad is drawn over them. The shelf has no pace of its own and is drawn with the
// block. The dust and the wall are passed at a pace of their own as the page comes down to Contact, as the pieces
// hung down the page are (./Hung.tsx): by the stylesheet where it can tie a movement to the scroll, and by one
// small listener where it cannot. At the foot of the page each stands where it rests. With reduced motion nothing
// slides and nothing lights: every cut is where it rests, under the night. The block begins at the top of
// Contact's section and cuts what is in it to itself: a cut that stands higher on its way in is never drawn over
// that edge.
// The night lies on the cuts themselves: a filter on this block, which leaves the sky behind it alone
// (src/config/cliff.ts, NIGHT; ./FarSky.tsx). Contact's board marks this block (data-fire) while the engine burns
// under the wall's top, and the stylesheet then lifts the night, and lays it again after. Nothing here reads the
// page's layout as that happens, asks for a frame, or runs by the frame.
// Nothing of it is in the page's first HTML, and no picture of it is asked for until Contact is within a screen
// of the window. Nothing of it is shown until every cut's picture is read into memory: then all of it is there at
// once. Its board builds it only where the far side stands: on the home page's wide board, for a computer with a
// fine pointer, with the live pad.
const CALM = '(prefers-reduced-motion: reduce)';

// A cut's picture, written into its box as markup: React hangs two listeners on every <img> it makes itself
// (Hung.tsx says so), and nothing here waits on one of them. The browser takes the first size whose rule holds, as
// an AVIF if it can and as a WebP if not.
const picture = (cut: (typeof CUTS)[number]) => {
  const file = (size: string, kind: string) => `${DIR}/${cut.name}-${size}.${kind}`;
  const sizes = SOFT.includes(cut.name) ? SIZES.slice(-1) : SIZES, last = sizes[sizes.length - 1];
  const sources = sizes.flatMap((s) => ['avif', 'webp'].map((kind) => `<source${s.when && sizes.length > 1 ? ` media="${s.when}"` : ''} type="image/${kind}" srcset="${file(s.name, kind)}">`));
  return { __html: `<picture>${sources.join('')}<img src="${file(last.name, 'webp')}" alt="" width="${cut.w / last.by}" height="${cut.h / last.by}" decoding="async"></picture>` };
};
const PICTURES = CUTS.map(picture);
// A picture read into memory, ready to be drawn. The browser lets an asking go when the picture changes under it
// (a window pulled across a size's width as the picture comes takes the other size), so it is asked again: three
// times in all and no more.
const read = (img: HTMLImageElement): Promise<void> => {
  const ask = (more: number): Promise<void> => img.decode().catch((why: unknown) => { if (more < 1) throw why; return ask(more - 1); });
  return ask(2);
};
// The home page's foot, whose rule passes behind the fall (SiteFoot.module.css, its last block).
const foot = () => document.querySelector<HTMLElement>('footer[data-here="home"]');

// root: the block, which Contact's board marks. contact: Contact's section, which says how near the window is.
export function Cliff({ root, contact }: { root: RefObject<HTMLDivElement | null>; contact: RefObject<HTMLElement | null> }) {
  const [calm, setCalm] = useState(true), [near, setNear] = useState(false), [placed, setPlaced] = useState(false);

  // Whether the visitor asked for less motion.
  useEffect(() => {
    const less = matchMedia(CALM), is = () => setCalm(less.matches);
    is();
    less.addEventListener('change', is);
    return () => less.removeEventListener('change', is);
  }, []);

  // Whether Contact is near. Once it has been, the far side stays built. Its cuts are moved only while it is: a
  // cut that moves is a picture the browser keeps by itself, and the page should keep them near Contact alone.
  useEffect(() => {
    const here = contact.current, el = root.current;
    if (!here || !el) return;
    const seen = new IntersectionObserver((all) => {
      const is = all[all.length - 1].isIntersecting;
      if (is) setNear(true);
      el.toggleAttribute('data-near', is);
    }, { rootMargin: `${AHEAD * 100}% 0px` });
    seen.observe(here);
    return () => { seen.disconnect(); el.removeAttribute('data-near'); };
  }, [contact, root]);

  // Where it stands: measured from the pad's box when it is built and when that box's size changes, and at no
  // other time. One grain of a cut is so many pixels there. The room's left edge and its foot are put on whole
  // pixels of the screen, so a screen that draws a grain on a pixel draws every cut on its own pixels. Its top is
  // the top of Contact's section, on the first whole pixel at or under it: how far down the box that is changes
  // only with the box's own height. The foot is told where its rule comes out from behind the fall, counted from
  // the foot's own left edge.
  useEffect(() => {
    const el = root.current, box = el?.parentElement, here = contact.current;
    if (!el || !box || !here || !near) return;
    const place = () => {
      const r = box.getBoundingClientRect(), under = foot();
      if (!r.width) { setPlaced(false); return; }
      const unit = r.width / HOST.wide, grain = unit / GRAIN.dense, dense = devicePixelRatio || 1;
      const snap = (px: number) => Math.round(px * dense) / dense;
      // The picture's top left corner, from the box's.
      const x = r.width / 2 - PICTURE.stone[0] * PICTURE.unit * unit, y = r.height - (HOST.up + PICTURE.stone[1] * PICTURE.unit) * unit;
      const put = (name: string, px: number) => el.style.setProperty(name, `${px}px`);
      const left = snap(r.left + scrollX + x + ROOM.l * grain) - (r.left + scrollX);
      put('--grain', grain);
      put('--left', left);
      put('--wide', snap((ROOM.r - ROOM.l) * grain));
      put('--tall', snap(r.top + scrollY + y + ROOM.b * grain) - (r.top + scrollY));
      put('--top', Math.max(0, Math.ceil((here.getBoundingClientRect().top + scrollY) * dense - 0.001) / dense - (r.top + scrollY)));
      under?.style.setProperty('--shelf', `${Math.round((r.left + left + (RULE - ROOM.l) * grain - under.getBoundingClientRect().left) * 100) / 100}px`);
      setPlaced(true);
    };
    place();
    const seen = new ResizeObserver(place);
    seen.observe(box);
    return () => { seen.disconnect(); foot()?.style.removeProperty('--shelf'); };
  }, [root, contact, near]);

  // Nothing of it is shown until every cut's picture is read into memory. One that will not come leaves it unseen.
  // The foot is marked for as long as it is shown (data-shelf), here and nowhere else: its rule then passes
  // behind the fall. Unseen, the rule is whole.
  useEffect(() => {
    const el = root.current;
    if (!el || !placed) return;
    let live = true;
    void Promise.all([...el.querySelectorAll('img')].map(read)).then(() => {
      if (!live) return;
      el.dataset.read = '';
      foot()?.setAttribute('data-shelf', '');
    }, () => undefined);
    return () => { live = false; delete el.dataset.read; foot()?.removeAttribute('data-shelf'); };
  }, [root, placed]);

  // Where the browser cannot tie a movement to the scroll, one listener writes how far the page still has to go
  // to its foot, once a frame and only while Contact is near, and each cut's own transform reads it. The listener
  // takes no part in the scroll. How long the page is is read when it is built and when the page's size changes.
  useEffect(() => {
    const el = root.current;
    if (!el || !placed || calm || tied()) return;
    let frame = 0, most = 0, was = -1;
    const far = innerHeight * REACH;
    const long = () => { most = document.documentElement.scrollHeight - innerHeight; ask(); };
    const move = () => {
      frame = 0;
      const gone = Math.round(Math.min(far, Math.max(0, most - scrollY)) * 10) / 10;
      if (gone === was) return;
      was = gone;
      el.style.setProperty('--gone', `${gone}px`);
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
      el.style.removeProperty('--gone');
    };
  }, [root, placed, calm]);

  const vars = { '--in': `${FIRE.in}ms`, '--out': `${FIRE.out}ms`, '--dim': SHADE.dim, '--lift': SHADE.lift, '--reach': REACH } as CSSProperties;
  return (
    <div ref={root} className={styles.cliff} data-part="cliff" aria-hidden="true" style={vars}>
      {placed && CUTS.map((cut, i) => (
        <span key={cut.name} className={styles.cut} data-cut={cut.name} data-pass={cut.pace === 1 || calm ? undefined : ''} style={{ '--x': cut.at[0] - ROOM.l, '--y': ROOM.b - cut.at[1] - cut.h, '--w': cut.w, '--h': cut.h, '--lag': Math.round((cut.pace - 1) * 1000) / 1000 } as CSSProperties} dangerouslySetInnerHTML={PICTURES[i]} />
      ))}
    </div>
  );
}
