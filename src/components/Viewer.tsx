'use client';

import { useEffect, useRef, useState, type CSSProperties, type KeyboardEvent, type PointerEvent, type ReactNode } from 'react';
import { flushSync } from 'react-dom';
import type { Shot } from '../content/projects';
import { projectPage as words } from '../content/site-pages';
import { EDGE, Framed, frame } from './Framed';
import styles from './Viewer.module.css';

// The pictures and the video of a project, together and up front (BRIEF.md, Open 33): one large thing on a lit
// plate, and beside it a thumbnail of every one, all showing. A video's place is one of them, marked with a play
// sign, never apart from the pictures. A thumbnail switches the large one, the large one opens larger, and the
// arrow keys move through them. rail says where the thumbnails stand: beside the large one, or under it. Beside
// it they stand only where the page has two columns: on one column they are always under it.
// under is what stands under the large one, as wide as it is: a case study's links. It keeps to the viewer's foot,
// so a viewer that is stretched to stand level with something beside it ends on its links.
// One picture alone is a picture and not a choice: no count, no thumbnail of itself and no arrows are drawn, and
// the frame has the thumbnails' room as well (the stylesheet's data-alone).
// Beside the large one with nothing under it (a film's page with no link), the viewer ended on its caption and
// stood open from there to its foot, where the links were. There the thumbnails are a strip under the large one,
// which is as wide as its column, and the strip keeps to the viewer's foot as the links did (data-strip).
// How many thumbnails stand in a row under the large one, on a narrow screen and on a wide one: every row holds
// the same number, so a second row is never one thumbnail alone.
const FEW = 6, MANY = 10;
// Beside the large one the thumbnails are a rail as tall as its frame, shared between as many as there are: six
// at most to a column, and never fewer than four shares, which would be thumbnails taller than they are wide.
const RAIL = { least: 4, most: 6 };
const rows = (n: number, most: number) => Math.ceil(n / Math.ceil(n / most));
// Keep the sign off a poster's subject without shrinking the hit target or moving the rail's signs.
const play = (shot?: Shot) => {
  const [left, top] = shot?.playAt ?? [];
  return <span className={styles.play} aria-hidden="true" style={{ width: shot?.playWidth, left, top }} />;
};
// The pale screens (Still 288) and their posters now fill the frame exactly. No size read or late redraw.
const tint = <span className={styles.dim} aria-hidden="true" />;

export function Viewer({ shots, aspect, rail = 'side', label, under }: { shots: Shot[]; aspect: number; rail?: 'side' | 'under'; label: string; under?: ReactNode }) {
  const [at, setAt] = useState(0);
  const [large, setLarge] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const now = shots[at], n = shots.length, alone = n < 2;
  const poster = now.thumb ?? now.src;
  const list = useRef<HTMLUListElement>(null);
  // The browser's controls show only while the film is watched (his pick 7). Before that and after its end the
  // film wears the site's play sign: the controls were the one white thing on the page, over the film's picture.
  const film = useRef<HTMLVideoElement>(null);
  const sign = useRef<HTMLButtonElement>(null);
  const [started, setStarted] = useState(false);
  // While the film plays its frame takes its light (his number 100), from the film's first picture on.
  const [plays, setPlays] = useState(false);
  // The film has moved: it has a picture of its own to show (the film's own lines, below, say what waits on it).
  const [moved, setMoved] = useState(false);
  // The film's facts are asked for at the first sign that a visitor means the film, and no sooner: the pointer
  // moving inside the film's window, or the keyboard coming to the play sign. A move is the pointer met in two
  // places of the browser's window while it is inside the film's. A browser can tell a page of a pointer that
  // nothing moved, when the page was scrolled under it or opened under it, and that is one place however often
  // it is told. A finger is not a pointer here: its press is the first sign it gives, and until then nothing of
  // the film is asked for.
  const [meant, setMeant] = useState(false);
  const met = useRef<[number, number] | null>(null);
  const moving = (e: PointerEvent<HTMLButtonElement>) => {
    if (e.pointerType !== 'mouse') return;
    const was = met.current;
    met.current = [e.clientX, e.clientY];
    if (was && (was[0] !== e.clientX || was[1] !== e.clientY)) setMeant(true);
  };
  // The focus goes with the controls, so the key that started the film can stop it, and comes back with the sign.
  const start = () => {
    // A press-only film has no src yet. Attach it within this gesture so touch browsers can play with sound.
    if (now.waitForPlay) flushSync(() => setStarted(true));
    else setStarted(true);
    const media = film.current;
    media?.focus({ preventScroll: true });
    media?.play().catch(() => {
      if (now.waitForPlay && media.error && film.current === media) rest();
    });
  };
  // At once: the sign must be on the page to take the focus, and React left the end of a film waiting for seconds.
  const rest = () => {
    const held = document.activeElement === film.current;
    flushSync(() => { setStarted(false); setPlays(false); });
    if (held) sign.current?.focus({ preventScroll: true });
  };
  // A film that ends while it fills the screen keeps its controls, the way out of there, until it is back.
  useEffect(() => {
    const back = () => { if (!document.fullscreenElement && film.current?.ended) rest(); };
    document.addEventListener('fullscreenchange', back);
    return () => document.removeEventListener('fullscreenchange', back);
  }, []);
  const show = (to: number) => {
    if (to === at) return;
    setStarted(false);
    setPlays(false);
    setMoved(false);
    setMeant(false);
    met.current = null;
    setAt(to);
  };
  // An arrow key moves to the next one, and takes the keyboard's focus with it when the focus was on a thumbnail.
  // One picture alone has no next: on the page its arrows stay the page's own (onPage). Opened large they are
  // still taken, and move nothing, so the page behind it stays where it stood.
  const step = (by: number) => {
    const to = (at + by + n) % n, on = list.current?.contains(document.activeElement);
    show(to);
    if (on) list.current?.querySelectorAll('button')[to]?.focus();
  };
  const keys = (e: KeyboardEvent) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') { e.preventDefault(); step(1); }
    if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') { e.preventDefault(); step(-1); }
  };
  const onPage = alone ? undefined : keys;
  // Space and Enter on the film itself pause it and play it again, and the page stays where it is. Not every
  // browser does that by itself: one moved the page on Space, and two did nothing on Enter. The key is taken on its
  // way down to the film, before the browser's own way with it, so no browser acts a second time. With the keyboard
  // on one of the browser's own controls inside the film the keys are that control's: the film wears no ring of its
  // own then, which tells it.
  const filmKeys = (e: KeyboardEvent<HTMLVideoElement>) => {
    const v = e.currentTarget;
    if ((e.key !== ' ' && e.key !== 'Enter') || e.altKey || e.ctrlKey || e.metaKey || !v.matches(':focus-visible')) return;
    e.preventDefault();
    if (e.repeat) return;
    if (v.paused) v.play().catch(() => {}); else v.pause();
  };

  // Opened large, it holds the page behind it where it stood. The keys, the wheel and a finger's drag that move a
  // page moved this one, and Escape then gave the keyboard back to a button that had left the screen. The page is
  // never stopped from scrolling and keeps its scroll bar, so nothing of it is laid out again. Whatever still moved
  // it (its scroll bar can) is put back at closing, where the page is laid out as it was: a phone turned on its side
  // lays it out again, and the browser keeps its own place then. The browser gives the keyboard back to the button
  // that opened it. Where that button has left the page, closed at the film's place or after passing it, the
  // keyboard goes to the frame's own stop, and is never left on nothing. A ring is for the keyboard: one browser's
  // engine rings that stop after a close with the mouse as well, and that ring is left undrawn (the stylesheet's
  // data-unringed) until a key is pressed there or the keyboard moves on. The keyboard keeps its place.
  const open = useRef<HTMLButtonElement>(null);
  useEffect(() => {
    const d = dialog.current;
    if (!d || !large) return;
    const root = document.documentElement;
    const was = { x: window.scrollX, y: window.scrollY, wide: window.innerWidth, tall: root.scrollHeight };
    // Which was used last, a key or the mouse or a finger. The opening counts as a key where its button wore a ring.
    let keyed = !!document.activeElement?.matches(':focus-visible:not([data-unringed])');
    const press = () => { keyed = false; };
    if (!d.open) { d.showModal(); d.focus(); }
    // The arrows stay the picture's own keys, and Space stays the press of one of its buttons.
    const key = (e: globalThis.KeyboardEvent) => {
      keyed = true;
      const own = e.target instanceof Node && d.contains(e.target);
      const moves = e.key.startsWith('Arrow') ? !own : e.key === ' ' ? !own || e.target === d : ['PageDown', 'PageUp', 'Home', 'End'].includes(e.key);
      if (moves) e.preventDefault();
    };
    // Held with Control or Command the wheel is the browser's zoom, and two fingers are a pinch: both stay. So does
    // one finger on a picture already zoomed, which is how it is looked round.
    const wheel = (e: WheelEvent) => { if (!e.ctrlKey && !e.metaKey) e.preventDefault(); };
    const drag = (e: TouchEvent) => { if (e.cancelable && e.touches.length === 1 && (window.visualViewport?.scale ?? 1) < 1.01) e.preventDefault(); };
    window.addEventListener('keydown', key, true);
    window.addEventListener('pointerdown', press, true);
    window.addEventListener('wheel', wheel, { passive: false });
    window.addEventListener('touchmove', drag, { passive: false });
    return () => {
      window.removeEventListener('keydown', key, true);
      window.removeEventListener('pointerdown', press, true);
      window.removeEventListener('wheel', wheel);
      window.removeEventListener('touchmove', drag);
      if (d.open) d.close();
      const laid = window.innerWidth === was.wide && root.scrollHeight === was.tall;
      if (laid && (window.scrollX !== was.x || window.scrollY !== was.y)) window.scrollTo({ left: was.x, top: was.y, behavior: 'instant' });
      // After Escape the keyboard can still be on the closed picture, for an instant, before it is on nothing.
      const on = document.activeElement;
      if (!on || on === document.body || d.contains(on)) (sign.current ?? open.current)?.focus({ preventScroll: true });
      const to = document.activeElement;
      if (!keyed && to instanceof HTMLElement && (to === sign.current || to === open.current) && to.matches(':focus-visible')) {
        const lift = () => { delete to.dataset.unringed; };
        to.dataset.unringed = '';
        to.addEventListener('keydown', lift, { once: true });
        to.addEventListener('blur', lift, { once: true });
      }
    };
  }, [large]);

  const pill = <span className={styles.pill}>{words.standIn}</span>;
  // The strip never has fewer places than a narrow screen's row holds. Size the rail from its row count, not
  // the thumbnails themselves: the frame must have its final width before the browser reads them (number 246).
  const many = rows(n, MANY), railRows = Math.min(Math.max(n, RAIL.least), RAIL.most);
  return (
    <div className={styles.viewer} data-rail={rail} data-alone={alone || undefined} data-strip={(rail === 'side' && !alone && !under) || undefined} role="group" aria-label={label} style={{ '--few': rows(n, FEW), '--many': many, '--strip': Math.max(many, FEW), '--rail': railRows, '--columns': Math.ceil(n / railRows), '--frame': frame(aspect), '--shape': aspect, '--edge': EDGE } as CSSProperties}>
      <div className={styles.stage}>
        <Framed aspect={aspect} light={now.slot === 'video' && now.video ? { on: plays, film } : undefined}>
          <div className={styles.window}>
            {now.slot === 'video' && now.video
              // It waits to be played, with its sound: his films are cut to their music, and a browser only starts
              // a video by itself when it is silent (his ruling of Nov 23). Until a visitor means it (meant, above)
              // it asks the server for nothing (preload none) and its poster stands for it: how much of a film an
              // engine takes when it is asked for the film's facts alone is the engine's own choice, and one took
              // tens of megabytes (number 187). From the press until the film has moved, the poster is the film's
              // background as well: WebKit lets go of a poster at the press, before the film's first picture has
              // come, and its window stood dark for that wait. It is taken away once the film moves: left behind a
              // film that fills a screen of another shape, a line of it showed beside the film's own picture.
              ? (
                <>
                  <video ref={film} key={now.video} src={now.waitForPlay && !started ? undefined : now.video} poster={poster} aria-label={now.alt} disablePictureInPicture={!started} controls={started} tabIndex={started ? 0 : -1} playsInline preload={meant && !now.waitForPlay ? 'metadata' : 'none'} onPlaying={() => setPlays(true)} onPause={() => setPlays(false)} onEnded={() => { if (document.fullscreenElement !== film.current) rest(); }}
                    style={started && !moved ? { background: `url(${JSON.stringify(poster)}) center / contain no-repeat` } : undefined}
                    onTimeUpdate={(e) => { if (e.currentTarget.currentTime > 0 && e.currentTarget.readyState > 1) setMoved(true); }}
                    onKeyDownCapture={filmKeys}>
                    {started && now.captions && <track kind="captions" src={now.captions} srcLang="en" label="English" />}
                  </video>
                  {!started && <button ref={sign} type="button" className={styles.start} onClick={start} onKeyDown={onPage} aria-label={`${words.play}: ${now.posterText?.alt ?? now.alt}`} aria-description={now.posterText?.caption}
                    onPointerMove={meant ? undefined : moving} onPointerLeave={() => { met.current = null; }} onFocus={(e) => { if (e.currentTarget.matches(':focus-visible')) setMeant(true); }}>
                    {now.pale && tint}
                    {play(now)}
                  </button>}
                </>
              )
              : (
                <button ref={open} type="button" className={styles.open} onClick={() => setLarge(true)} onKeyDown={onPage} aria-label={`${words.open}: ${now.alt}`}>
                  <img key={`${now.src}-${at}`} src={now.src} alt={now.alt} decoding="async" />
                  {now.pale && tint}
                  {now.slot === 'video' && play()}
                </button>
              )}
          </div>
        </Framed>
      </div>
      {/* The line under the large one: its count and its caption. Every one's line is laid in that place, the
          shown one's to be seen and read out and the others' for their room alone (the stylesheet's .caption):
          so on one column the place is as tall as the tallest line this page has at that width, and what stands
          under it stays where it is when a thumbnail is pressed. With the shown one's line alone there, the
          thumbnails moved under the finger that had pressed one: by 35.4px on The Carcass at 390px wide, where
          the film's line is three rows and a picture's is one. Where the page has two columns the others' lines
          keep no room (the stylesheet again), and the page is as it was. */}
      {shots.map((s, i) => (!alone || s.standIn || s.caption) && (
        <p key={`${s.src}-${i}`} className={styles.caption} aria-hidden={i !== at || undefined}>
          {!alone && <span className={styles.count}>{i + 1} / {n}</span>}
          {s.standIn && pill}
          <span>{s.caption}</span>
        </p>
      ))}
      {!alone && (
        <ul ref={list} className={styles.thumbs} onKeyDown={keys}>
          {shots.map((s, i) => (
            <li key={`${s.src}-${i}`}>
              <button type="button" className={styles.thumb} aria-pressed={i === at} aria-label={`${s.slot === 'video' ? words.video : words.picture} ${i + 1}${s.caption && `: ${s.caption}`}`} onClick={() => show(i)}>
                <img src={s.thumb ?? s.src} alt="" decoding="async" />
                {s.slot === 'video' && play()}
              </button>
            </li>
          ))}
        </ul>
      )}
      {under && <div className={styles.under}>{under}</div>}

      <dialog ref={dialog} tabIndex={-1} className={styles.large} aria-label={label} onClose={() => setLarge(false)} onClick={(e) => { if (e.target === dialog.current) setLarge(false); }} onKeyDown={keys}>
        {large && (
          <>
            <img src={now.src} alt={now.alt} />
            <div className={styles.bar}>
              {!alone && (
                <>
                  <button type="button" onClick={() => step(-1)} aria-label={words.prev}>←</button>
                  {/* A screen reader is told which picture came up: the count and the picture's own words, said after a step. */}
                  <span aria-live="polite" aria-atomic="true">{at + 1} / {n}<span className="visually-hidden" style={{ textTransform: 'none' }}>: {now.alt}</span></span>
                  <button type="button" onClick={() => step(1)} aria-label={words.next}>→</button>
                </>
              )}
              <button type="button" onClick={() => setLarge(false)}>{words.close}</button>
            </div>
          </>
        )}
      </dialog>
    </div>
  );
}
