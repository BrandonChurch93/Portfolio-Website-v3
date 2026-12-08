'use client';

import { useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent, type SyntheticEvent } from 'react';
import { SIZES, WIDTHS, pictureOf, resume as words } from '../content/resume';
import { lamp } from '../lamp/lamp';
import type { ChoiceProps } from './ResumeDoor';
import styles from './ResumeChoice.module.css';

// How long after it opens the choice takes no press, in ms. The second press of a double click on a résumé link
// lands on whatever the choice has just put under the pointer: on the page behind it, and shut it at once, or on
// one of its two kinds, and took a file nobody chose.
const SETTLE = 500;
const TITLE = 'resume-title', LEAD = 'resume-lead';
const MOVES = ['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'PageDown', 'PageUp', 'Home', 'End'];
// How far a plate turns under the pointer, in degrees at its edge, and which way: the side under the pointer goes
// away from it, as a project's card does (CARD_LOOK in ./WorkCard.tsx). With the turn the plate is told how far
// it leans each way, from -1 to 1, and the sheet slides the picture in its window by that, a little, toward the
// side that comes forward: the picture lies behind its glass, as a card's does (BEHIND in src/metal/shaders.ts).
const TURN = 3;
// The opening has pieces of its own, which are in the page only while it plays: the shade over each plate, and
// the strike with its sparks. OPENING is when they are taken out again, in ms after the choice opens. The sheet
// plays the whole of it in under 0.9 s (ResumeChoice.module.css), and a machine that draws its first frame late
// is given the rest. Nothing waits for it: a plate, Close and Escape answer while it plays.
const OPENING = 1400;
// Whether a phone has the two shades of the opening, as a wide screen has. Should a phone draw them slowly, this
// one word takes them off it: false, and where one plate stands over the other the sheet shows no shade
// (data-unshaded in ResumeChoice.module.css). The plates are lit from the first frame there, and the strike
// lands on them and wakes their windows as it does. A wide screen keeps its shades.
const SHADES_ON_A_PHONE = true;
// The sparks a strike throws: for each, how far it flies sideways and how far up in its life, how far its weight
// has pulled it down by the end of it (CSS px), how long it lives and how long after the strike it leaves (s),
// and how long and how thick it is (CSS px). The sheet moves each along its arc, pointing the way it left, and
// lets it die (spark). Fourteen small boxes, and no two alike: a strike throws nothing evenly.
const SPARKS: [number, number, number, number, number, number, number][] = [
  [-278, -52, 170, 0.52, 0, 22, 2], [-196, -150, 280, 0.58, 0.02, 15, 2], [-141, -36, 96, 0.36, 0.06, 9, 2], [-97, -208, 350, 0.6, 0, 19, 3],
  [-52, -112, 230, 0.46, 0.04, 11, 2], [-18, -160, 250, 0.42, 0.07, 8, 2], [12, -236, 390, 0.6, 0, 18, 3], [41, -84, 150, 0.38, 0.05, 9, 2],
  [77, -188, 320, 0.56, 0.02, 14, 2], [109, -58, 124, 0.4, 0.07, 10, 2], [148, -132, 262, 0.54, 0.01, 16, 2], [189, -22, 104, 0.44, 0.04, 12, 2],
  [233, -96, 214, 0.58, 0.02, 17, 2], [301, -62, 176, 0.5, 0, 22, 2],
];
// How long a closed choice may stay in the page while it clears, in ms. The sheet clears it in 0.16 s. A machine
// that draws slowly takes longer over the same frames, and the choice is not kept in the page for them. And how
// late, in ms, the first frame after the closing may come: on a page that draws more slowly than that, a leaving
// is not seen as one, and the choice is taken out with that frame, as it was before it had a leaving.
const LEAVE = 400, SLOW = 100;

// The four sides of a rim, each a strip that cuts a light to that side of it (ResumeChoice.module.css): the light
// of the pointer, a box of its own in each.
const SIDES = [styles.top, styles.right, styles.bottom, styles.left].map((side) => <span key={side} className={`${styles.side} ${side}`}><i /></span>);

// A file's size as a visitor's own machine shows it: thousands of bytes, or millions with one decimal.
const size = (bytes: number) => (bytes < 999_500 ? `${Math.round(bytes / 1000)} KB` : `${(bytes / 1e6).toFixed(1)} MB`);

// The choice a résumé link opens (./ResumeDoor.tsx): that he keeps two, what each is for, and each one's file
// under one press. It is the browser's own dialog, opened over the page: the page behind takes no press and no
// keyboard, Escape closes it, and so do Close, a press on the page behind, and the press that takes a file.
//
// Each résumé is a plate, kin to a project's card: a copper rim, a window that shows a picture of its kind, a
// band with its number and its size, its name, what it is for, and a foot that says what a press does. The metal
// is drawn by the sheet and not by the site's lit plates (src/metal): those are made a moment after they are
// asked for, and the choice has to be whole in the frame it opens in.
//
// It opens struck awake, as the site's light wakes a thing it strikes: the panel comes forward out of the dark
// with its plates unlit, a strike lands between them at their upper edge and throws sparks, and its light runs
// out across both. All of that is the sheet's: here are only the pieces it moves, which are taken out of the page
// when it is over. A visitor who asked for less motion is given none of them: the choice is there at once, lit.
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
  const panel = useRef<HTMLDivElement>(null);
  // When it opened; which was used last, a key or the pointer; and of the press now under way, whether it began
  // too soon after the opening to count and whether it began on the page behind.
  const since = useRef(0), keyed = useRef(opened), soon = useRef(false), behind = useRef(false);
  // And, closed, whether it has gone from sight and is to be taken out of the page.
  const left = useRef(false);
  // Whether the opening is over, and its pieces are out of the page. For a visitor who asked for less motion it
  // is over before it begins.
  const [awake, setAwake] = useState(() => matchMedia('(prefers-reduced-motion: reduce)').matches);

  // Before the browser draws, so the choice is on the screen in the frame it is made in. And undone before React
  // takes the dialog out of the page: closed while it is still part of the page, the browser gives the keyboard
  // back to the link by itself.
  useLayoutEffect(() => {
    const d = dialog.current, inner = panel.current;
    if (!d || !inner) return;
    const root = document.documentElement;
    const was = { x: window.scrollX, y: window.scrollY, wide: window.innerWidth, tall: root.scrollHeight };
    // The choice itself takes the keyboard and not its first link, which wore a ring after a tap. Where the
    // browser knows it by this attribute, the link is never given the keyboard at all: given it for a moment, a
    // plate began the opening leant as under the keyboard and eased back.
    d.setAttribute('autofocus', '');
    if (!d.open) d.showModal();
    d.focus();
    since.current = performance.now();
    const done = window.setTimeout(() => setAwake(true), OPENING);
    // A picture the browser already holds has arrived already, and is put in its window now.
    for (const img of d.querySelectorAll('img')) if (img.complete && img.naturalWidth > 0) shown(img);
    const scrolls = () => inner.scrollHeight > inner.clientHeight + 1;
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

    // The cursor is a light, here as on the page: where the site's lamp is, counted from the own corner of the
    // panel, of each plate, of the window in it and of Close, is written on them, and the sheet stands a
    // pool of light there (--at-x, --at-y, as the rule over the foot has it, ./FootLight.tsx). Only where a mouse
    // leads the page: under a finger nothing points. Every box is read before any is written, so the browser lays
    // nothing out twice in a frame.
    const lit = [...d.querySelectorAll<HTMLElement>('[data-lit]')];
    const points = matchMedia('(hover: hover) and (pointer: fine)').matches;
    const last = lit.map(() => '');
    // A light is a box as large as its pool, and the sheet moves it to where the lamp is: it is never drawn again.
    // How far a box's lights reach past its edges is read from them once. A box the lamp is out of reach of is
    // written once more, its lights put away, and then left alone, so a move of the pointer costs what lies near it.
    let reach: number[][] | null = null;
    const AWAY = '-9999px';
    const off = points ? lamp.subscribe(() => {
      if (!('stirred' in d.dataset)) return;
      reach ??= lit.map((el) => [...el.querySelectorAll('i')].reduce((most, i) => [Math.max(most[0], i.offsetWidth / 2), Math.max(most[1], i.offsetHeight / 2)], [0, 0]));
      const far = reach;
      const s = lamp.plates();
      const at = lit.map((el, i) => {
        const r = el.getBoundingClientRect(), x = Math.round(s.px - r.left), y = Math.round(s.py - r.top);
        return x > -far[i][0] && x < r.width + far[i][0] && y > -far[i][1] && y < r.height + far[i][1] ? [`${x}px`, `${y}px`] : [AWAY, AWAY];
      });
      at.forEach(([x, y], i) => {
        if (last[i] === `${x},${y}`) return;
        last[i] = `${x},${y}`;
        lit[i].style.setProperty('--at-x', x);
        lit[i].style.setProperty('--at-y', y);
      });
    }) : null;
    // And a plate under the pointer turns a little, the side under it going away, for a visitor who has not asked
    // for less motion. The sheet eases the turn, and lays the plate flat again when the pointer has left it.
    const leans = points && !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const plates = [...d.querySelectorAll<HTMLElement>('a[data-lit]')];
    const turn = (e: globalThis.PointerEvent) => {
      const on = e.type === 'pointermove' && e.pointerType !== 'touch' && 'stirred' in d.dataset && e.target instanceof Element ? e.target.closest('a[data-lit]') : null;
      for (const el of plates) {
        if (el !== on) {
          for (const name of ['--turn-x', '--turn-y', '--lean-x', '--lean-y']) el.style.removeProperty(name);
          continue;
        }
        const r = el.getBoundingClientRect();
        const x = ((e.clientX - r.left) / r.width - 0.5) * 2, y = ((e.clientY - r.top) / r.height - 0.5) * 2;
        el.style.setProperty('--turn-x', `${(-y * TURN).toFixed(2)}deg`);
        el.style.setProperty('--turn-y', `${(x * TURN).toFixed(2)}deg`);
        el.style.setProperty('--lean-x', x.toFixed(3));
        el.style.setProperty('--lean-y', y.toFixed(3));
      }
    };
    if (leans) d.addEventListener('pointermove', turn, { passive: true });
    if (leans) d.addEventListener('pointerleave', turn, { passive: true });
    return () => {
      window.clearTimeout(done);
      window.removeEventListener('keydown', key, true);
      window.removeEventListener('pointerdown', press, true);
      window.removeEventListener('pointermove', stir);
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('touchmove', drag);
      d.removeEventListener('pointermove', turn);
      d.removeEventListener('pointerleave', turn);
      off?.();
      if (d.open) d.close();
      const laid = window.innerWidth === was.wide && root.scrollHeight === was.tall;
      if (laid && (window.scrollX !== was.x || window.scrollY !== was.y)) window.scrollTo({ left: was.x, top: was.y, behavior: 'instant' });
    };
  }, []);

  // A window's picture has arrived: until then its window is dark and empty, and the sheet brings it up (data-in).
  const shown = (img: HTMLImageElement) => { img.dataset.in = ''; };
  const arrived = (e: SyntheticEvent<HTMLImageElement>) => shown(e.currentTarget);

  const shut = () => dialog.current?.close();
  // The browser says it has closed a moment after it has. A word that arrives when it is open again is an old one.
  // By now the browser has put the keyboard back on the link. Where one has not, a visitor who used a key last is
  // put there; and a link that wears a ring it got from the keyboard earlier lets go of it after the pointer.
  // Where the browser lets a closed dialog be seen leaving (the sheet says how), the choice stays in the page
  // until it has gone, and is taken out then. Everywhere else it is taken out at once. Its leaving is a change
  // the sheet eases, and only that is waited for: closed while it was still opening, it does not wait for the
  // opening's end. Nor does it wait long: it is taken out once, when it has gone, a little after it should have,
  // or with the next frame where that frame is late.
  // That it has gone is said as the dialog's own word a second time, and not straight from a timer: what React
  // hears as such a word it does in the same step, and what it hears from a timer it puts off to a later one,
  // which on a page that draws slowly is a frame or two away.
  const closed = () => {
    if (left.current) {
      onClose();
      return;
    }
    const d = dialog.current;
    if (d?.open) return;
    const on = document.activeElement;
    if (by.isConnected && keyed.current) {
      if (!on || on === document.body || d?.contains(on)) by.focus({ preventScroll: true });
    } else if (on === by && by.matches(':focus-visible')) by.blur();
    const leaving = typeof CSSTransition === 'undefined' ? [] : d?.getAnimations?.().filter((a) => a instanceof CSSTransition && a.playState === 'running') ?? [];
    if (!leaving.length) {
      onClose();
      return;
    }
    let out = false;
    const gone = () => {
      if (out || !d?.isConnected) return;
      out = true;
      left.current = true;
      d.dispatchEvent(new Event('close'));
    };
    Promise.allSettled(leaving.map((a) => a.finished)).then(gone);
    window.setTimeout(gone, LEAVE);
    const at = performance.now();
    requestAnimationFrame(() => { if (performance.now() - at > SLOW) gone(); });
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
  // in the page, then hands the file. A reader hears a kind in the order it is written here: its name, what it is
  // for, its file's type and size, and what a press does. The sheet stands the window and the band over the name.
  // Close comes last in the page's order, after the two kinds, so the keyboard's first stop is a résumé; the sheet
  // stands it at the head's right. What is only drawn (the light on the rim and beside it, the picture in a
  // window, the arrow, the cross, and the opening's shade, strike and sparks) is hidden from a reader, and a
  // picture has no words of its own: it is a sign of a kind and says nothing its plate does not.
  // Both forms of a picture are named beside it, the lighter first, and the picture names no file for itself.
  // The choice is made in the page, piece by piece, and one engine fetches what a picture names for itself the
  // moment it is made, before it stands beside the form it is to take: it fetched every picture in both forms.
  return (
    <dialog ref={dialog} tabIndex={-1} className={styles.choice} aria-labelledby={TITLE} aria-describedby={LEAD}
      data-unshaded={SHADES_ON_A_PHONE ? undefined : ''}
      onClose={closed} onPointerDownCapture={down} onClickCapture={early} onClick={up}>
      <div className={styles.box}>
        <span className={styles.rim} aria-hidden="true" data-lit="">{SIDES}</span>
        <div ref={panel} className={styles.panel}>
          <div className={styles.head}>
            <p className={styles.kicker}>{words.kicker}</p>
            <h2 id={TITLE} className={styles.title}>{words.title}</h2>
            <p id={LEAD} className={styles.lead}>{words.lead}</p>
          </div>
          <div className={styles.stage}>
            <ul className={styles.kinds}>
              {words.kinds.map((kind, i) => (
                <li key={kind.name} style={{ '--i': i } as CSSProperties}>
                  <a href={kind.file} download onClick={shut} data-lit="">
                    <span className={styles.edge} aria-hidden="true">{SIDES}</span>
                    <span className={styles.glow} aria-hidden="true"><i /></span>
                    <span className={styles.kind}>{kind.name}</span>
                    <span className={styles.about}>{kind.about}</span>
                    <span className={styles.band}>
                      <span aria-hidden="true">{String(i + 1).padStart(2, '0')} · {words.label}</span>
                      <span>{words.type} · {size(kind.bytes)}</span>
                    </span>
                    <span className={styles.get}>
                      {words.get}
                      <svg className={styles.down} viewBox="0 0 12 14" aria-hidden="true">
                        <path className={styles.arrow} d="M6 1v8M2.75 5.75 6 9l3.25-3.25" />
                        <path d="M2 12.5h8" />
                      </svg>
                    </span>
                    <span className={styles.window} aria-hidden="true" data-lit="">
                      <picture>
                        <source srcSet={pictureOf(kind.picture).avif} sizes={SIZES} type="image/avif" />
                        <source srcSet={pictureOf(kind.picture).webp} sizes={SIZES} type="image/webp" />
                        <img alt="" width={WIDTHS[1]} height={WIDTHS[1] / 2} decoding="async" draggable={false} onLoad={arrived} />
                      </picture>
                      <span className={styles.sheen}><i /></span>
                    </span>
                    {!awake && <span className={styles.shade} aria-hidden="true" />}
                  </a>
                </li>
              ))}
            </ul>
            {!awake && (
              <span className={styles.strike} aria-hidden="true">
                <span className={styles.flash} />
                <span className={styles.glint} />
                {SPARKS.map(([x, y, fall, life, wait, long, thick], n) => (
                  <span key={n} className={styles.spark} style={{ '--vx': `${x}px`, '--vy': `${y}px`, '--g': `${fall}px`, '--way': `${Math.round(Math.atan2(y, x) * 180 / Math.PI)}deg`, '--life': `${life}s`, '--wait': `${wait}s`, '--long': `${long}px`, '--thick': `${thick}px` } as CSSProperties} />
                ))}
              </span>
            )}
          </div>
          <button type="button" className={styles.close} onClick={shut} data-lit="">
            <span className={styles.ring} aria-hidden="true"><i /></span>
            <svg viewBox="0 0 12 12" aria-hidden="true">
              <path d="M2.5 2.5l7 7M9.5 2.5l-7 7" />
            </svg>
            <span className="visually-hidden">{words.close}</span>
          </button>
        </div>
        <span className={styles.spill} aria-hidden="true" data-lit="">{SIDES}</span>
      </div>
    </dialog>
  );
}
