'use client';

import { useEffect, useRef } from 'react';
import { POOL, THROW, WEAR } from '../config/foot';
import { lamp } from '../lamp/lamp';
import styles from './SiteFoot.module.css';

// His name in the foot, with where the cursor's light is written on it, counted from the name's own left end and
// top, as FootLight writes it on the rule over the foot. That light falls on the name's letters there, at whatever
// size the foot sets them (SiteFoot.module.css), and what the letters throw on the page falls away from it. Only
// where a mouse leads the page, and only while the name is on the screen: under a finger nothing points and
// nothing is written.
//
// The light is written twice, each only when it changes. For what the letters throw it is written on the part
// that holds them, held to a box round the name (THROW, src/config/foot.ts): those two are pictures the browser
// moves, so nothing is drawn again for them. For the letters it is written on the name only while the light's
// pool can reach them (POOL), and taken off when it cannot. So with the light elsewhere on the screen, and when
// it drifts by itself with the mouse at rest out of their reach, no letter is drawn again. The lighter patch
// behind the name takes no light (Dec 6), so nothing behind the letters is drawn again either.
//
// The letters are worn metal (Dec 5): one picture laid in them (src/config/foot.ts). It is asked for when the name
// is within half a screen of the window, and laid once it can be drawn whole and the page's type has come, so a
// page that is opened and left at its top fetches nothing for it. Until then, and with no script, the letters are
// the plain bronze.
//
// What the letters throw is drawn from the name itself, in a part that says nothing: its two pieces have no words
// of their own, so the name is read once, found once and copied once.
export function FootName({ className, children: name }: { className: string; children: string }) {
  const el = useRef<HTMLParagraphElement>(null), thrown = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const p = el.current;
    if (!p || name !== WEAR.name) return;
    let live = true;
    const near = new IntersectionObserver((es) => {
      if (!es.some((e) => e.isIntersecting)) return;
      near.disconnect();
      const pic = new Image();
      pic.src = WEAR.src;
      // The picture fits these letters in the site's own type and no other. Where another type is drawn in its
      // place (the site's has not come, or a visitor has set their own) the letters are not the picture's shape,
      // and they keep the plain bronze.
      Promise.all([pic.decode(), document.fonts.ready]).then(() => {
        const r = p.lastElementChild?.getBoundingClientRect();
        if (!live || !r || !r.height || !pic.naturalWidth) return;
        if (Math.abs((r.width * pic.naturalHeight) / (r.height * pic.naturalWidth) - 1) < 0.02) p.style.setProperty('--wear', `url(${WEAR.src})`);
      }, () => {});
    }, { rootMargin: '50% 0px' });
    near.observe(p);
    return () => { live = false; near.disconnect(); };
  }, [name]);

  useEffect(() => {
    const p = el.current, shade = thrown.current;
    if (!p || !shade || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let off: (() => void) | null = null, x = NaN, y = NaN, fx = NaN, fy = NaN, w = NaN, h = NaN, em = 0, rem = 16, lit = false;
    const seen = new IntersectionObserver((es) => {
      const on = es[es.length - 1].isIntersecting;
      if (on === !!off) return;
      // While the light can move, what the letters throw is kept as a picture of its own, and moved, not drawn again.
      p.toggleAttribute('data-lit', on);
      if (off) { off(); off = null; return; }
      off = lamp.subscribe((s) => {
        const r = p.getBoundingClientRect(), nx = Math.round(s.px - r.left), ny = Math.round(s.py - r.top);
        // The name's type size and the root's, read again only when the name's box has changed. The pool's reach is
        // counted in the root's, which grows with the window: read once, as the page opened, it was too short in a
        // window made wider since, and the light was first written with the pool already on the letters.
        if (r.width !== w || r.height !== h) {
          w = r.width;
          h = r.height;
          em = parseFloat(getComputedStyle(p).fontSize) || h;
          rem = parseFloat(getComputedStyle(document.documentElement).fontSize) || 16;
        }
        const tx = Math.round(Math.min(Math.max(nx, THROW.left * em), THROW.right * em));
        const ty = Math.round(Math.min(Math.max(ny, THROW.up * em), THROW.down * em));
        if (tx !== fx || ty !== fy) {
          fx = tx;
          fy = ty;
          shade.style.setProperty('--from-x', `${fx}px`);
          shade.style.setProperty('--from-y', `${fy}px`);
        }
        // How far the light is from the name's box, as a share of its pool's reach: at 1 and over no letter shows it.
        const dx = Math.max(-nx, 0, nx - w) / (POOL.x * rem);
        const dy = Math.max(-ny, 0, ny - h) / (POOL.y * rem);
        if (dx * dx + dy * dy >= 1) {
          if (!lit) return;
          lit = false;
          x = y = NaN;
          p.style.removeProperty('--at-x');
          p.style.removeProperty('--at-y');
          return;
        }
        if (nx === x && ny === y) return;
        lit = true;
        x = nx;
        y = ny;
        p.style.setProperty('--at-x', `${x}px`);
        p.style.setProperty('--at-y', `${y}px`);
      });
    });
    seen.observe(p);
    return () => { seen.disconnect(); off?.(); p.removeAttribute('data-lit'); };
  }, []);

  return (
    <p ref={el} className={className}>
      <span ref={thrown} className={styles.shade} aria-hidden="true">
        <span data-name={name} />
        <span data-name={name} />
      </span>
      <span className={styles.face}>{name}</span>
    </p>
  );
}
