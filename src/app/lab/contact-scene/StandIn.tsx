'use client';

import { useEffect, useState, type CSSProperties } from 'react';
import { ContactScene } from '../../../contact-scene/ContactScene';
import { sent, typed, UNDER } from '../../../contact-scene/signal';
import styles from './stand-in.module.css';

// The Contact page's scene alone, at /lab/contact-scene, behind a plain stand in for the form: the frame and the
// block carry the marks the real ones carry, so the scene finds its place here as it will there, and on a narrow
// screen the frame keeps the room under the block the scene asks for. One field and one button, only to try the
// two things the form tells the scene. With ?scene=0 in the address the scene is left out, to weigh the page
// without it.

export function StandIn() {
  const [scene, setScene] = useState(true);
  useEffect(() => { if (new URLSearchParams(location.search).get('scene') === '0') setScene(false); }, []);
  return (
    <main>
      <section className={styles.frame} style={{ '--under': UNDER } as CSSProperties} data-contact-frame>
        <div className={styles.slot} data-part="scene" aria-hidden="true">
          {scene ? <ContactScene /> : null}
        </div>
        <div className={styles.block} data-part="block">
          <h1 className={styles.word}>Contact</h1>
          <div className={styles.panel}>
            <p className={styles.label}>A stand in for the form</p>
            <label className={styles.field}>
              <span className={styles.label}>Type here: a light up one ray for a key</span>
              <input type="text" autoComplete="off" onInput={typed} />
            </label>
            <button type="button" className={styles.send} onClick={sent}>Send: every ray, then the flare</button>
          </div>
        </div>
      </section>
    </main>
  );
}
