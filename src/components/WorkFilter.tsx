'use client';

import { Fragment, useEffect, useLayoutEffect, useRef, useState, type CSSProperties, type MouseEvent, type PointerEvent, type ReactElement, type Ref } from 'react';
import { clock } from '../world/clock';
import { FILTER, WHEEL, coursesOf, leanOf, loopOf, numberOf, restOf, slideOf, swipeOf, wheelOf, type FilterPage, type Run, type Span } from './filter';
import styles from './WorkFilter.module.css';

// The Rail's slide is known by this name among a key's motions, so a new turn stops it and nothing else.
const SLIDE = 'rail-slide';
// The site's own curve and how long a move of this size takes (--ease-settle and --dur-2 in src/styles/tokens.css),
// read from the page once.
let pace: { curve: string; ms: number } | null = null;
const paceOf = (): { curve: string; ms: number } => {
  if (!pace) {
    const tokens = getComputedStyle(document.documentElement), long = tokens.getPropertyValue('--dur-2').trim();
    pace = { curve: tokens.getPropertyValue('--ease-settle').trim() || 'ease-out', ms: (long.endsWith('ms') ? parseFloat(long) : parseFloat(long) * 1000) || 0 };
  }
  return pace;
};
// A visitor who asked for less motion gets the turn at once. So does a frozen clock (a still), and a browser that
// cannot move a thing this way.
const still = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches || clock.isFrozen() || typeof Element.prototype.animate !== 'function';
// How far a key is drawn off where it stands, in px: a slide still under way has it on the move.
const adrift = (key: Element): number => parseFloat(getComputedStyle(key).translate) || 0;

// The Work filter: the bar of categories, on the home page and on the page of all his work (his yes of Dec 8).
// One category shows at a time and the first is lit as the page arrives. There is no "All". A category that
// holds nothing is not in the list a page hands over (src/content/work.ts), so it has no key. On desktop Work
// a key can unfold a branch. Its choices follow it for the keyboard but never count as keys of the bar.
// It is one group of keys, written once and in the bar's order, and the sheet lays it out three ways by the
// window's width (./filter.ts, WorkFilter.module.css). Each key holds its number, its name and how many projects
// it holds. The Rail, the Plate and the home page's Glow row show the name alone. The Index, on the page of all
// his work, shows all three, and there the count is read out with the name; the number is for the eye. The first
// category is a pick and not a kind of work, and has no count.
// The page keeps what it kept: which category shows, what a press does, and the bar's own box (box: its class in
// the page's sheet). On the home page the stream plans its route from that box and draws it, and knocks it at a
// press (--knock, set on the box by src/stream/surge.ts): the box itself is never moved, and what stands in it
// goes with the knock.
// reach: the page's own, called as the pointer goes down on a key, ahead of the click that picks it.
//
// The Rail (under FILTER.rail wide) is one row that turns. The keys stay written in the bar's order, and the
// sheet stands each at its place in a loop (--at, from loopOf): the lit name in the middle of the bar, as many
// names before it as after it. What the bar has no room for runs off its two ends.
// The lit name is brought to the middle twice over. As the page arrives, before any of this runs, by the sheet,
// from two counts written here (leanOf): how many more letters stand after the middle name than before it
// (--lean) and whether one more name does (--odd). Every letter of the bar's face is one width, so the sheet can
// work the place out. No width, size or break is set from a name. Once this runs, by measure (--shift), so a face whose
// letters are not one width is put right as well, and the row's two ends fade no nearer the middle than the
// middle name's own letters reach (--half). Where every name has room in the bar the row is marked (data-fits)
// and the sheet shows the names in the bar's order with nothing to turn.
// An arrow at each end takes a press and lights the name before, or the name after. A tick for each category
// says how many there are and which is lit. Both are for the eye and the finger alone: every category is a key
// in the group, and a reader's or a keyboard's way is through the keys. A key the keyboard's focus comes to is
// brought to the middle while the focus is on it, so it is never out of sight.
// A turn the visitor made slides: a press on a name or an arrow, a finger drawn along the row (swipeOf), a wheel
// turned sideways over it (wheelOf), the keyboard's focus. Each key is moved from where it was drawn to where it
// stands (slideOf), by translate alone, which the sheet leaves free. A category the page itself put back stands
// at once, and so does every turn for a visitor who asked for less motion.
export function WorkFilter({ page, list, lit, pick, reach, branch, nested, box, ref, ...rest }: {
  page: FilterPage;
  list: readonly { id: string; name: string; count?: number }[];
  lit: number;
  pick: (index: number) => void;
  reach?: (index: number) => void;
  branch?: { at: number; id: string; content: ReactElement | null };
  // Where a primary key goes into the desktop branch, mark it for the page's first paint.
  nested?: number;
  box: string;
  ref?: Ref<HTMLDivElement>;
  'data-stands'?: string;
}) {
  const n = list.length;
  // The Plate's courses: how many columns, and how far the last key of a short last course runs on.
  const { cols, runs } = coursesOf(n);
  const row = useRef<HTMLDivElement>(null);
  // The key the keyboard's focus is on, if it is on one: the Rail's middle while it is.
  const [held, setHeld] = useState<number | null>(null);
  const mid = held !== null && held < n ? held : lit;
  const { place } = loopOf(n, mid);
  const { lean, odd } = leanOf(list.map((cat) => [...cat.name].length), mid);
  // Where each key stood in the row when it was last laid, at rest: what a turn slides from. Nothing where the
  // row does not turn.
  const stood = useRef<Span[] | null>(null);
  // The key a press, an arrow, a swipe or the keyboard last asked for: a turn to it slides.
  const asked = useRef<number | null>(null);
  // A finger drawn along the Rail, or a mouse dragged: where it went down, until it has turned the row or let go.
  const drawn = useRef<{ id: number; x: number; y: number } | null>(null);
  // It turned the row: the press that ends it picks nothing.
  const swiped = useRef(false);
  // A wheel turned sideways over the Rail: the run of its steps so far (wheelOf).
  const wheeled = useRef<Run | null>(null);
  // What an arrow's press does as it now stands (step), for the wheel's listener, which is set once.
  const turn = useRef<(by: number) => void>(() => {});

  useLayoutEffect(() => {
    const el = row.current;
    if (!el) return;
    const rail = matchMedia(`(max-width: ${FILTER.rail - 0.02}px)`);
    const keys = [...el.querySelectorAll<HTMLButtonElement>(':scope > button')];
    const loop = loopOf(keys.length, mid);
    const clear = () => { el.style.removeProperty('--shift'); el.style.removeProperty('--half'); };
    const lay = () => {
      stood.current = null;
      if (!rail.matches) { el.removeAttribute('data-fits'); clear(); return; }
      // A key is as wide as its name and the room at its sides, whichever way the row is shown.
      const wide = keys.map((key) => key.getBoundingClientRect().width);
      // Every name has room, with a little to spare at the bar's two ends.
      const fits = wide.reduce((sum, w) => sum + w, 0) <= el.clientWidth - 8;
      el.toggleAttribute('data-fits', fits);
      if (fits) { clear(); return; }
      // The row stands with its own middle on the bar's middle. The middle name is off that by half of what the
      // names after it have over the names before it.
      let over = 0;
      wide.forEach((w, index) => { const at = loop.place(index); if (at !== loop.before) over += at > loop.before ? w : -w; });
      el.style.setProperty('--shift', `${Math.round(over * 50) / 100}px`);
      // Half the middle name's letters: the row's ends fade no nearer the middle than that (the sheet).
      const letters = keys[mid]?.getElementsByClassName(styles.word)[0]?.getBoundingClientRect().width ?? 0;
      el.style.setProperty('--half', `${Math.ceil(letters / 2)}px`);
      // Where each key now stands, without what a slide still under way has it drawn off by.
      const edge = el.getBoundingClientRect().left;
      stood.current = keys.map((key) => { const box = key.getBoundingClientRect(), off = adrift(key); return { left: box.left - off - edge, right: box.right - off - edge }; });
    };
    // Where the keys were drawn a moment ago: where they stood, and what a slide still under way had them off by.
    const was = stood.current && stood.current.length === keys.length ? stood.current.map((span, index) => { const off = adrift(keys[index]); return { left: span.left + off, right: span.right + off }; }) : null;
    for (const key of keys) for (const motion of key.getAnimations()) if (motion.id === SLIDE) motion.cancel();
    lay();
    const now = stood.current as Span[] | null, { curve, ms } = paceOf();
    if (asked.current === mid && was && now && ms > 0 && !still()) {
      // Begun now, on the page's own clock, as the cards' motions are (begun in ./useSwitch.ts): left to itself a
      // browser begins a motion a frame or two after it is made.
      const at = document.timeline?.currentTime;
      slideOf(was, now, mid, el.clientWidth).forEach(({ from, to }, index) => {
        if (Math.abs(from) < 0.5 && Math.abs(to) < 0.5) return;
        const slide = keys[index].animate({ translate: [`${from}px 0`, `${to}px 0`] }, { duration: ms, easing: curve });
        slide.id = SLIDE;
        if (typeof at === 'number') { try { slide.startTime = at; } catch { /* begun by the browser */ } }
      });
    }
    asked.current = null;
    // The bar's width changes with the window, and a name's with its face as that arrives.
    const watch = new ResizeObserver(lay);
    watch.observe(el);
    for (const key of keys) watch.observe(key);
    rail.addEventListener('change', lay);
    return () => { watch.disconnect(); rail.removeEventListener('change', lay); };
  }, [mid, n]);

  // An arrow's press: the name before the lit one, or the name after it, round the loop.
  const step = (by: number) => {
    const to = (((lit + by) % n) + n) % n;
    asked.current = to;
    reach?.(to);
    pick(to);
  };
  useLayoutEffect(() => { turn.current = step; });
  // A wheel turned sideways over the Rail turns it one name for each push (wheelOf), through what an arrow goes
  // through: two fingers on a touchpad, a mouse's wheel tilted. React hands a wheel's step over as one the page
  // may not take from the browser, so the box listens for itself. A step the Rail takes moves nothing else, and
  // the browser does not go back or on a page by it. The wheel is left alone where the row does not turn, with
  // Control or Command held (the browser's zoom, and two fingers' pinch), and for a step the browser is already
  // moving the page by. So is every step further up or down than sideways: that is the page's own.
  useEffect(() => {
    const el = row.current?.parentElement;
    if (!el) return;
    let wait = 0, due = 0, waited = 0;
    // The run is over when no step has come for WHEEL.rest ms with the page free. The wait is taken WHEEL.tick ms
    // at a time: a part of it that ends late was a busy page's, which may be holding steps it has not yet been
    // handed, and the wait begins again (restOf).
    const over = () => {
      const now = performance.now();
      const rest = restOf(waited, now - due);
      waited = rest.waited;
      if (!rest.over) { due = now + WHEEL.tick; wait = window.setTimeout(over, WHEEL.tick); return; }
      wait = 0;
      wheeled.current = null;
    };
    const wheel = (roll: WheelEvent) => {
      if (!stood.current || roll.ctrlKey || roll.metaKey || !roll.cancelable) return;
      // A wheel may count in lines or in pages, and not in px.
      const unit = roll.deltaMode === 1 ? 16 : roll.deltaMode === 2 ? el.clientWidth : 1;
      const { by, ours, run } = wheelOf(wheeled.current, roll.deltaX * unit, roll.deltaY * unit, roll.timeStamp);
      if (!ours) return;
      roll.preventDefault();
      wheeled.current = run;
      window.clearTimeout(wait);
      waited = 0;
      due = performance.now() + WHEEL.tick;
      wait = window.setTimeout(over, WHEEL.tick);
      if (by) turn.current(by);
    };
    el.addEventListener('wheel', wheel, { passive: false });
    return () => { el.removeEventListener('wheel', wheel); window.clearTimeout(wait); };
  }, []);
  // A finger drawn along the Rail turns it one name, once (swipeOf). Where the row does not turn it is no swipe.
  const down = (press: PointerEvent) => {
    swiped.current = false;
    drawn.current = stood.current && press.isPrimary && press.button === 0 ? { id: press.pointerId, x: press.clientX, y: press.clientY } : null;
  };
  const along = (press: PointerEvent) => {
    const from = drawn.current;
    if (!from || from.id !== press.pointerId) return;
    // A mouse let go outside the bar says nothing here: one that comes back with no button down is not a drag.
    if (!(press.buttons & 1)) { drawn.current = null; return; }
    const by = swipeOf(press.clientX - from.x, press.clientY - from.y);
    if (!by) return;
    drawn.current = null;
    swiped.current = true;
    step(by);
  };
  const up = () => { drawn.current = null; };
  // The press that ends a swipe is not a pick. A click the keyboard makes is no part of a swipe, and is let by.
  const quiet = (click: MouseEvent) => {
    if (swiped.current && click.detail !== 0) { click.preventDefault(); click.stopPropagation(); }
    swiped.current = false;
  };
  // Whether the focus a key was given is the keyboard's. A browser that cannot say is taken to mean no.
  const keyboards = (key: Element) => { try { return key.matches(':focus-visible'); } catch { return false; } };

  return (
    <div ref={ref} className={`${box} ${styles.filter}`} role="group" aria-label="Categories" data-page={page} {...rest} onPointerDown={down} onPointerMove={along} onPointerUp={up} onPointerCancel={up} onClickCapture={quiet}>
      <div ref={row} className={styles.row} style={{ '--cols': cols, '--lean': lean, '--odd': odd } as CSSProperties}
        onKeyDown={branch?.content ? (event) => {
          if (event.key !== 'Escape') return;
          const key = row.current?.querySelector<HTMLButtonElement>(':scope > button[aria-expanded="true"]');
          if (!key || (event.target !== key && !key.nextElementSibling?.contains(event.target as Node))) return;
          event.preventDefault();
          key.focus({ preventScroll: true });
          pick(branch.at);
        } : undefined}>
        {list.map((cat, index) => (
          <Fragment key={cat.id}>
            <button
              type="button" className={styles.key} aria-pressed={lit === index}
              data-nested={nested === index ? '' : undefined}
              aria-expanded={branch?.at === index ? !!branch.content : undefined}
              aria-controls={branch?.at === index && branch.content ? branch.id : undefined}
              style={{ '--at': place(index), ...(runs > 1 && index === n - 1 ? { '--runs': runs } : null) } as CSSProperties}
              onPointerDown={reach && ((press) => { if (press.isPrimary && press.button === 0) reach(index); })}
              onFocus={(focus) => { if (keyboards(focus.currentTarget)) { asked.current = index; setHeld(index); } }}
              onBlur={() => { asked.current = lit; setHeld(null); }}
              onClick={() => { asked.current = index; pick(index); }}
            >
              <span className={styles.num} aria-hidden="true">{numberOf(index)}</span>
              <span className={styles.word}>{cat.name}</span>
              {cat.count !== undefined && <span className={styles.count}>{` ${cat.count}`}</span>}
            </button>
            {branch?.at === index && branch.content}
          </Fragment>
        ))}
      </div>
      <div className={styles.signs} aria-hidden="true">
        <span className={styles.arrow} data-way="back" onClick={() => step(-1)}>{'\u2190'}</span>
        <span className={styles.arrow} data-way="on" onClick={() => step(1)}>{'\u2192'}</span>
        <span className={styles.ticks}>
          {list.map((cat, index) => <i key={cat.id} data-lit={lit === index ? '' : undefined} />)}
        </span>
      </div>
    </div>
  );
}

// A name takes its tone over a moment and its line is drawn out under it, which is a press's to show. Where nobody
// pressed (Back, Forward, a reload put a category back), the page calls this in the turn the lit name changed: for
// that one turn the names take their look at once, or the first category's would be lit a little longer as it
// faded. group: the bar's own box.
export function atOnce(group: HTMLElement | null): void {
  if (!group) return;
  group.setAttribute('data-still', '');
  for (const part of group.querySelectorAll('button, button > span')) void getComputedStyle(part).color;
  for (const word of group.getElementsByClassName(styles.word)) void getComputedStyle(word, '::after').getPropertyValue('scale');
  group.removeAttribute('data-still');
}
