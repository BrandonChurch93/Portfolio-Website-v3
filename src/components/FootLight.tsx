'use client';

import { useEffect, useRef } from 'react';
import { lamp } from '../lamp/lamp';
import styles from './SiteFoot.module.css';

// The cursor's light on the rule over the foot, as the rule under the navigation has it (SiteNav.tsx): a pool that
// follows the cursor along the rule and dies as it moves away. Where the lamp is, counted from the rule's own left
// end and top, is written on the rule's light, which is all that reads it. That is done only where a mouse leads the
// page, since under a finger nothing points and the rule stays plain (SiteFoot.module.css), and only while the rule
// is on the screen.
export function FootLight() {
  const el = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const light = el.current;
    if (!light || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let off: (() => void) | null = null, x = NaN, y = NaN;
    const seen = new IntersectionObserver((es) => {
      const on = es[es.length - 1].isIntersecting;
      if (on === !!off) return;
      if (off) { off(); off = null; return; }
      off = lamp.subscribe((s) => {
        const r = light.getBoundingClientRect(), nx = Math.round(s.px - r.left), ny = Math.round(s.py - r.top);
        if (nx === x && ny === y) return;
        x = nx;
        y = ny;
        light.style.setProperty('--at-x', `${x}px`);
        light.style.setProperty('--at-y', `${y}px`);
      });
    });
    seen.observe(light);
    return () => { seen.disconnect(); off?.(); };
  }, []);

  return <span ref={el} className={styles.light} aria-hidden="true" />;
}
