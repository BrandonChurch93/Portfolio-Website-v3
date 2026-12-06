'use client';

import { useEffect, useRef, type ReactNode } from 'react';
import { lamp } from '../lamp/lamp';

// His name in the foot, with where the cursor's light is written on it, counted from the name's own left end and
// top, as FootLight writes it on the rule over the foot. That light falls on the name's letters there, at whatever
// size the foot sets them (SiteFoot.module.css). Only where a mouse leads the page, and only while the name is on
// the screen: under a finger nothing points and nothing is written.
export function FootName({ className, children }: { className: string; children: ReactNode }) {
  const el = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const name = el.current;
    if (!name || !matchMedia('(hover: hover) and (pointer: fine)').matches) return;
    let off: (() => void) | null = null, x = NaN, y = NaN;
    const seen = new IntersectionObserver((es) => {
      const on = es[es.length - 1].isIntersecting;
      if (on === !!off) return;
      if (off) { off(); off = null; return; }
      off = lamp.subscribe((s) => {
        const r = name.getBoundingClientRect(), nx = Math.round(s.px - r.left), ny = Math.round(s.py - r.top);
        if (nx === x && ny === y) return;
        x = nx;
        y = ny;
        name.style.setProperty('--at-x', `${x}px`);
        name.style.setProperty('--at-y', `${y}px`);
      });
    });
    seen.observe(name);
    return () => { seen.disconnect(); off?.(); };
  }, []);

  return <p ref={el} className={className}>{children}</p>;
}
