'use client';

import { useLayoutEffect, useRef, type MouseEvent, type PointerEvent } from 'react';
import { resume as words } from '../content/resume';
import type { ChoiceProps } from './ResumeDoor';
import styles from './ResumeChoice.module.css';

// How long after it opens the choice takes no press, in ms. The second press of a double click on a résumé link
// lands on whatever the choice has just put under the pointer: on the page behind it, and shut it at once, or on
// one of its two kinds, and took a file nobody chose.
const SETTLE = 500;
const TITLE = 'resume-title', LEAD = 'resume-lead';
const MOVES = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageDown', 'PageUp', 'Home', 'End'];

// The choice a résumé link opens (./ResumeDoor.tsx): that he keeps two, what each is for, and each one's file
// under one press. It is the browser's own dialog, opened over the page: the page behind takes no press and no
// keyboard, Escape closes it, and so do Close, a press on the page behind, and the press that takes a file.
//
// It holds the page behind it where it stood, as a picture opened large does (./Viewer.tsx): the keys, the wheel
// and a finger's drag that move a page are taken, the page is never stopped from scrolling and keeps its scroll
// bar, so nothing of it is laid out again, and whatever still moved it is put back at closing. In a window too
// short for it the choice scrolls by itself, and there those keys, the wheel and the drag are its own.
//
// Closed, the keyboard is back on the link that opened it, as the browser puts it. A ring is for the keyboard: a
// link the pointer closed the choice over is left without one.
export function ResumeChoice({ by, keyed: opened, onClose }: ChoiceProps) {
  const dialog = useRef<HTMLDialogElement>(null);
  // When it opened; which was used last, a key or the pointer; and of the press now under way, whether it began
  // too soon after the opening to count and whether it began on the page behind.
  const since = useRef(0), keyed = useRef(opened), soon = useRef(false), behind = useRef(false);

  // Before the browser draws, so the choice is on the screen in the frame it is made in. And undone before React
  // takes the dialog out of the page: closed while it is still part of the page, the browser gives the keyboard
  // back to the link by itself.
  useLayoutEffect(() => {
    const d = dialog.current;
    if (!d) return;
    const root = document.documentElement;
    const was = { x: window.scrollX, y: window.scrollY, wide: window.innerWidth, tall: root.scrollHeight };
    if (!d.open) d.showModal();
    // The choice itself takes the keyboard and not its first link, which wore a ring after a tap.
    d.focus();
    since.current = performance.now();
    const scrolls = () => d.scrollHeight > d.clientHeight + 1;
    const own = (e: Event) => scrolls() && e.target instanceof Node && d.contains(e.target);
    const press = () => { keyed.current = false; };
    // Space stays the press of its button. On a link, and on the choice itself, it moves a page.
    const key = (e: KeyboardEvent) => {
      keyed.current = true;
      const moves = e.key === ' ' ? !(e.target instanceof HTMLButtonElement) : MOVES.includes(e.key);
      if (moves && !scrolls()) e.preventDefault();
    };
    // Held with Control or Command the wheel is the browser's zoom, and two fingers are a pinch: both stay. So does
    // one finger on a page already zoomed, which is how it is looked round.
    const wheel = (e: WheelEvent) => { if (!e.ctrlKey && !e.metaKey && !own(e)) e.preventDefault(); };
    const drag = (e: TouchEvent) => {
      if (e.cancelable && e.touches.length === 1 && (window.visualViewport?.scale ?? 1) < 1.01 && !own(e)) e.preventDefault();
    };
    // The choice opens under a pointer at rest, and the kind that happened to lie under it was lit as if it had
    // been picked. So nothing answers the pointer until the pointer has moved: from where it is first heard of.
    let from: { x: number; y: number } | null = null;
    const stir = (e: globalThis.PointerEvent) => {
      if (!from) from = { x: e.clientX, y: e.clientY };
      if (e.clientX === from.x && e.clientY === from.y) return;
      d.dataset.stirred = '';
      window.removeEventListener('pointermove', stir);
    };
    window.addEventListener('keydown', key, true);
    window.addEventListener('pointerdown', press, true);
    window.addEventListener('pointermove', stir, { passive: true });
    window.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('touchmove', drag, { passive: false });
    return () => {
      window.removeEventListener('keydown', key, true);
      window.removeEventListener('pointerdown', press, true);
      window.removeEventListener('pointermove', stir);
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('touchmove', drag);
      if (d.open) d.close();
      const laid = window.innerWidth === was.wide && root.scrollHeight === was.tall;
      if (laid && (window.scrollX !== was.x || window.scrollY !== was.y)) window.scrollTo({ left: was.x, top: was.y, behavior: 'instant' });
    };
  }, []);

  const shut = () => dialog.current?.close();
  // The browser says it has closed a moment after it has. A word that arrives when it is open again is an old one.
  // By now the browser has put the keyboard back on the link. Where one has not, a visitor who used a key last is
  // put there; and a link that wears a ring it got from the keyboard earlier lets go of it after the pointer.
  const closed = () => {
    const d = dialog.current;
    if (d?.open) return;
    const on = document.activeElement;
    if (by.isConnected && keyed.current) {
      if (!on || on === document.body || d?.contains(on)) by.focus({ preventScroll: true });
    } else if (on === by && by.matches(':focus-visible')) by.blur();
    onClose();
  };
  // What the choice does not cover is pressed as the dialog itself, outside its own box.
  const outside = (e: MouseEvent<HTMLDialogElement>) => {
    const d = dialog.current;
    if (!d || e.target !== d) return false;
    const r = d.getBoundingClientRect();
    return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
  };
  // A press on the page behind is one that began there and ended there. A press that began on the choice and was
  // let go beside it (a drag across its words) is not one.
  const down = (e: PointerEvent<HTMLDialogElement>) => {
    soon.current = performance.now() - since.current < SETTLE;
    behind.current = !soon.current && outside(e);
  };
  // A press that began too soon is taken and does nothing, wherever in the choice it landed. One the keyboard
  // makes has no count of clicks and is never the second of two.
  const early = (e: MouseEvent<HTMLDialogElement>) => {
    if (!soon.current || e.detail === 0) return;
    e.preventDefault();
    e.stopPropagation();
  };
  const up = (e: MouseEvent<HTMLDialogElement>) => {
    if (behind.current && outside(e)) shut();
    behind.current = false;
  };

  // Each kind is a link to its file, so a press saves it as any link to a file does, and the keyboard, a reader
  // and a press with a key held are served as by any link. The press closes the choice first and the link, still
  // in the page, then hands the file. Close comes last in the page's order, after the two kinds, so the keyboard's
  // first stop is a résumé; the sheet stands it beside the title.
  return (
    <dialog ref={dialog} tabIndex={-1} className={styles.choice} aria-labelledby={TITLE} aria-describedby={LEAD}
      onClose={closed} onPointerDownCapture={down} onClickCapture={early} onClick={up}>
      <h2 id={TITLE} className={styles.title}>{words.title}</h2>
      <p id={LEAD} className={styles.lead}>{words.lead}</p>
      <ul className={styles.kinds}>
        {words.kinds.map((kind) => (
          <li key={kind.name}>
            <a href={kind.file} download onClick={shut}>
              <span className={styles.kind}>{kind.name}</span>
              <span className={styles.about}>{kind.about}</span>
              <span className={styles.get}>
                {words.get}
                <svg className={styles.down} viewBox="0 0 12 12" aria-hidden="true">
                  <path d="M6 1.5v8.5M2.5 6.5 6 10l3.5-3.5" />
                </svg>
              </span>
            </a>
          </li>
        ))}
      </ul>
      <button type="button" className={styles.close} onClick={shut}>{words.close}</button>
    </dialog>
  );
}
