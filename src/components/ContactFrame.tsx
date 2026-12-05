'use client';

import { useEffect, useId, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { useRoom } from '../atmosphere/useRoom';
import { BOARD, CONTACT } from '../contact/board';
import { contact } from '../content/contact';
import { ContactForm } from './ContactForm';
import styles from './ContactFrame.module.css';

const T = CONTACT.title, P = CONTACT.plate;
// The block's own measures, in the board's units (src/contact/board.ts), as the home page's Contact has them: how
// large the word is, how far under it the plate begins, and how wide the plate is.
const MEASURES = { '--word': T.size, '--gap': P.t - T.t - T.size, '--wide': P.w } as CSSProperties;

interface Props {
  // What is drawn behind the block: it fills the slot and goes up the screen with the page. With none given, the
  // wall the page of all his work stands on.
  scene?: ReactNode;
  // How much more room what is behind asks for under the block on a narrow screen, as a CSS length. There the form
  // is nearly as tall as the window, so a place behind it would show only over the block and beside it: with this
  // the section is that much taller and the place stands under the form. The page hands it on from the place's own
  // code, and the frame does not know what it is for. It counts only with a scene given (the stylesheet).
  under?: string;
  // Told on by the form as they are (./ContactForm.tsx): every change to the name, the address or the message, and
  // a message gone.
  onTyped?: () => void;
  onSent?: () => void;
}

// The wall the page of all his work stands on, by that page's own code (src/atmosphere, the look it is given in
// src/app/work/page.tsx): no picture of it is kept here. Nothing on this page is marked as standing off the wall,
// so the wall throws no shadow for the block: what lies behind the block is the block's own (the stylesheet).
// The wall's code draws on a canvas as large as the window, which stays where it is while the wall on it goes up
// with the page, as on that page. Where there is no WebGL nothing is drawn and the page keeps its own ground.
function Wall() {
  const host = useRef<HTMLDivElement>(null);
  useRoom(host, 'wall');
  return <div ref={host} />;
}

// The frame of the page Contact has to itself (his word of Dec 4: the form in the middle of the screen, and a
// place of its own behind it). One section, at least as tall as the window. In it, first, the slot for what is
// behind (data-part="scene"), as large as the section, and then the block (data-part="block"): the word and, under
// it, the one form every page stands (./ContactForm.tsx), as far apart as on the home page. The block stands in
// the middle of the window across and in the middle of the room between the site's bar and the window's foot. In
// a window too short for that it begins under the bar and the page scrolls (ContactFrame.module.css).
// A scene takes the wall's place by being given (scene): the block does not know what is behind it and stands
// where it stood. One thing answers to it: with a place of its own behind, the frame is marked (data-placed) and
// the word stands in the middle over the plate, where on the wall it stands at the plate's left edge (the
// stylesheet).
export function ContactFrame({ scene, under, onTyped, onSent }: Props) {
  const block = useRef<HTMLDivElement>(null), title = `${useId().replace(/:/g, '')}-title`;
  const placed = scene !== undefined && scene !== null;
  // Whether the screen is wide enough for the lit metal plate. Narrower, the plate is in plain paint (ContactForm).
  const [wide, setWide] = useState(false);

  useEffect(() => {
    const fits = matchMedia(`(min-width: ${BOARD.least}px)`), read = () => setWide(fits.matches);
    read();
    fits.addEventListener('change', read);
    return () => fits.removeEventListener('change', read);
  }, []);

  // The word stays where it is when the form changes. Under 1100 px the plate is as tall as what is on it, and
  // once a message has gone it is far shorter (on a phone 341 px for 633): left to the stylesheet, the block would
  // be put in the middle again and the word would drop by half of that under the visitor's eyes. So where the
  // stylesheet put the block's top is kept, as a length, and the plate changes at its foot alone. It is read again
  // only when the window's width or the section's least height changes: a phone's bars coming and going change
  // neither. Without scripts the stylesheet's place stands, which is the same place.
  useEffect(() => {
    const el = block.current, frame = el?.parentElement;
    if (!el || !frame) return;
    let across = -1, least = '';
    const hold = (again = false) => {
      const now = getComputedStyle(frame).minHeight;
      if (!again && innerWidth === across && now === least) return;
      across = innerWidth; least = now;
      el.style.marginTop = '';
      // Where the stylesheet puts the block, and the length that puts it there: first from the section's own
      // measures, then put right by what is left, since the browser keeps a length in 64ths of a pixel and the
      // block is to stand where it stood to the last of them.
      const at = el.getBoundingClientRect().top;
      let top = Math.max(0, at - frame.getBoundingClientRect().top - parseFloat(getComputedStyle(frame).paddingTop));
      el.style.marginTop = `${top}px`;
      top = Math.max(0, top + at - el.getBoundingClientRect().top);
      el.style.marginTop = `${top}px`;
    };
    const sized = () => hold();
    hold();
    addEventListener('resize', sized);
    // The type's own letters can come after the page: what the block is as tall as is read with them in.
    let gone = false;
    void document.fonts?.ready.then(() => { if (!gone) hold(true); });
    return () => { gone = true; removeEventListener('resize', sized); el.style.marginTop = ''; };
  }, []);

  return (
    <section
      className={styles.frame} style={{ ...MEASURES, '--under': under } as CSSProperties} aria-labelledby={title}
      data-contact-frame="" data-placed={placed ? '' : undefined}
    >
      <div className={styles.scene} data-part="scene" aria-hidden="true">{placed ? scene : <Wall />}</div>
      <div ref={block} className={styles.block} data-part="block">
        <h1 id={title} className={styles.word} data-part="title">{contact.title}</h1>
        <ContactForm className={styles.plate} metal={wide} awake onTyped={onTyped} onSent={onSent} />
      </div>
    </section>
  );
}
