'use client';

import { useEffect, useRef, type CSSProperties } from 'react';
import { SCENE, type Cut } from './plan';
import { mountScene } from './scene';
import styles from './scene.module.css';

// The scene behind the Contact page's form. It fills the positioned element it is put in and takes nothing: the
// form reaches it through ./signal.ts, and it finds the form's block by the marks on the frame around them both.
// The page comes with the kept still in it. The layers and the light are made in the browser (./scene.ts).

const CUTS = Object.entries(SCENE.cuts) as [string, Cut][];
const ROOT = { '--over': SCENE.over, '--sink': SCENE.sink, '--foot': `${SCENE.foot.most}px`, '--foot-share': SCENE.foot.share } as CSSProperties;

export function ContactScene() {
  const root = useRef<HTMLDivElement>(null);
  useEffect(() => (root.current ? mountScene(root.current) : undefined), []);
  return (
    <div ref={root} className={styles.scene} style={ROOT} aria-hidden="true">
      {CUTS.map(([name, cut]) => (
        <div key={name} className={styles.cut} data-cut={name} style={{ '--sw': cut.stage[0], '--sh': cut.stage[1], '--keep': cut.keep, '--head': `${cut.head}px` } as CSSProperties}>
          <img className={`${styles.art} ${styles.still}`} src={`${SCENE.dir}/${cut.still}`} alt="" loading="lazy" decoding="async" />
        </div>
      ))}
    </div>
  );
}
