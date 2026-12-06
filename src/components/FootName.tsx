'use client';

import { useEffect, useRef } from 'react';
import { WEAR } from '../config/foot';
import { lamp } from '../lamp/lamp';
import styles from './SiteFoot.module.css';

// His name in the foot, with where the cursor's light is written on it, counted from the name's own left end and
// top, as FootLight writes it on the rule over the foot. That light falls on the name's letters there, at whatever
// size the foot sets them (SiteFoot.module.css), and what the letters throw on the page falls away from it. Only
// where a mouse leads the page, and only while the name is on the screen: under a finger nothing points and
// nothing is written.
//
// The letters are worn metal (Dec 5): one picture laid in them (src/config/foot.ts). It is asked for when the name
// is within half a screen of the window, and laid once it can be drawn whole and the page's type has come, so a
// page that is opened and left at its top fetches nothing for it. Until then, and with no script, the letters are
// the plain bronze.
//
// What the letters throw is drawn from the name itself, in a part that says nothing: it has no words of its own,
// so the name is read once, found once and copied once.
export function FootName({ className, children: name }: { className: string; children: string }) {
  const el = useRef<HTMLParagraphElement>(null);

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
    const p = el.current;
    if (!p || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let off: (() => void) | null = null, x = NaN, y = NaN;
    const seen = new IntersectionObserver((es) => {
      const on = es[es.length - 1].isIntersecting;
      if (on === !!off) return;
      // While the light can move, what the letters throw is kept as a picture of its own, and moved, not drawn again.
      p.toggleAttribute('data-lit', on);
      if (off) { off(); off = null; return; }
      off = lamp.subscribe((s) => {
        const r = p.getBoundingClientRect(), nx = Math.round(s.px - r.left), ny = Math.round(s.py - r.top);
        if (nx === x && ny === y) return;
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
      <span className={styles.shade} aria-hidden="true" data-name={name} />
      <span className={styles.face}>{name}</span>
    </p>
  );
}
