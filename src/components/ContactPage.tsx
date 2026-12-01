'use client';

import { useEffect, useRef, useState } from 'react';
import { alone, type Alone } from '../contact/alone';
import { registry } from '../hooks/registry';
import { HOST, ROCKET, VIEW } from '../pieces/pad/layout';
import { SiteFoot } from './SiteFoot';
import { MAIN, SiteNav } from './SiteNav';
import { ContactLab } from './lab/ContactLab';
import styles from './ContactPage.module.css';

// What the press on the rocket is called for a screen reader: the word the pad's own study page has on its button
// (src/components/lab/PieceLab.tsx). A stand in, and his to write.
const LAUNCH_WORD = 'Launch';
// The room the press takes round the rocket, in the pad's units: either side of its axis, over its tip and under
// its table.
const PRESS = { side: 96, over: 26, under: 34 };

// The page Contact has to itself (the review of Nov 28, number 175): the home page's Contact, from its own code,
// standing under the site's bar with nothing above it. There is no stream on this page: src/contact/alone.ts
// answers in its place. The page is usable before anything of the 3D is asked for: the title, the plate and its
// form stand at once over the pad's kept picture, and the live pad is made after that and takes the picture's place
// (src/components/lab/ContactLab.tsx, alone). A press on the rocket sends it.
// ?sent=2.3 holds the launch that many seconds in, for a still.
export function ContactPage() {
  const page = useRef<HTMLElement>(null), press = useRef<HTMLButtonElement>(null);
  // Whether the stage has its plan: before it has, a press could send nothing.
  const [ready, setReady] = useState(false);
  const [hub] = useState<Alone>(() => alone(() => page.current, () => setReady(true)));
  const [live, setLive] = useState(false);
  const [state, setState] = useState<'rest' | 'going' | 'gone'>('rest');

  useEffect(() => {
    hub.wake();
    return () => hub.dispose();
  }, [hub]);

  // Where the rocket stands, from where the pad's host is: the page lays the pad out and this only reads it.
  useEffect(() => {
    const main = page.current, button = press.current;
    if (!main || !button) return;
    const place = () => {
      const host = main.querySelector<HTMLElement>('[data-part="pad"]');
      if (!host) return;
      const h = host.getBoundingClientRect(), m = main.getBoundingClientRect(), k = h.width / HOST.wide;
      const x = h.left + h.width / 2 - m.left, stone = h.bottom - HOST.up * k - m.top, tall = (ROCKET.mouth + ROCKET.tall) * Math.cos((VIEW.el * Math.PI) / 180);
      button.style.left = `${(x - PRESS.side * k).toFixed(1)}px`;
      button.style.top = `${(stone - (tall + PRESS.over) * k).toFixed(1)}px`;
      button.style.width = `${(2 * PRESS.side * k).toFixed(1)}px`;
      button.style.height = `${((tall + PRESS.over + PRESS.under) * k).toFixed(1)}px`;
      setLive(!!main.querySelector('[data-live]'));
    };
    const sized = new ResizeObserver(place);
    sized.observe(main);
    // The pad says it is live on its board, once it is made.
    const made = new MutationObserver(place);
    made.observe(main, { subtree: true, attributes: true, attributeFilter: ['data-live'] });
    place();
    return () => { sized.disconnect(); made.disconnect(); };
  }, []);

  useEffect(() => {
    if (!live || !ready) return;
    registry.tool('contactAlone', () => hub.state());
    const asked = new URLSearchParams(location.search).get('sent');
    if (asked === null) return;
    hub.hold(Number(asked));
    setState(hub.state());
  }, [live, ready, hub]);

  useEffect(() => {
    if (state !== 'going') return;
    const t = setInterval(() => { if (hub.state() === 'gone') setState('gone'); }, 200);
    return () => clearInterval(t);
  }, [state, hub]);

  const go = () => { if (hub.go()) setState('going'); };

  return (
    <>
      <SiteNav here="contact" board />
      <main ref={page} id={MAIN} className={styles.board} data-launch={state}>
        <ContactLab hub={hub} alone />
        {/* The press that sends the rocket: on the rocket itself, with nothing drawn over it. It is offered once the
            live pad stands there and the stage can send it. */}
        <button ref={press} type="button" className={styles.press} aria-label={LAUNCH_WORD} hidden={!live || !ready || state !== 'rest'} onClick={go} data-part="press" />
      </main>
      <SiteFoot here="contact" board />
    </>
  );
}
