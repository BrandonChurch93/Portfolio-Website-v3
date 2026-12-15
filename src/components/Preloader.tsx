'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type Ref } from 'react';
import { flushSync } from 'react-dom';
import { PAGE_TOP } from '../config/site';
import { hooksWanted, registry } from '../hooks/registry';
import { clock } from '../world/clock';
import { webgl } from '../world/device';
import { loading } from '../world/loading';
import styles from './Preloader.module.css';

// The first thing a visitor sees: the site saying plainly that it is loading, until the first screen is whole
// (BRIEF.md, Settled, Hero, "After the hero"). It is in the page's own HTML, so it is on the screen before any
// script has run, and it covers the page until what the page waits for (src/world/loading.ts: the hero's world,
// the fonts) is ready. Then its line runs out to its end and it lifts.
// His name is the preloader's name: the page's own heading, at the size and place it has on the page, standing
// over the preloader's ground, with the line, the word and the count under it. At the lift the name stays where
// it is and the page arrives round it. It is not a copy of his name, so it can never stand anywhere else.
// What it shows is true: the line is how much of the wait is done. Between two steps it creeps a little, so it
// never looks stuck, and it never goes back.
// It can never trap a visitor: after `most` it lifts whatever is still loading.
// A page opened part way down gets a small block in the middle of the screen: his name in small letters over the
// line. Part way down is from PAGE_TOP on (src/config/site.ts): there the navigation stands on its band, and his
// name lifted over the preloader's ground stood over the navigation until the lift was over. So does any page
// where his name is not whole on the screen.
// A lift where his name is the preloader's name is the opening: the ground does not fade as a whole, it opens
// round his name. A round of clear begins at his name's own width and grows until it has
// passed the far corner of the screen, with a low band of copper light where the clear meets the dark, and
// everything else on the first screen is uncovered by it, from his name outward: the rest of his words, the sky,
// the bar at the top of the screen and the city, which comes to rest a little from below as the round grows
// (Preloader.module.css, its foot). It is one motion: nothing else has an entrance of its own or a time of its own.
// His name does not move. A visitor who scrolls, presses a key or presses on the page ends it at once, with
// everything in place, and so does a window that is hidden. It plays at every such lift: when the home page is
// opened, and each time it is come back to from another page of the site. (Until Dec 14 it played once in a
// page's load and the home page come back to had the short order. On his iPhone and his iPad he took that for
// the old opening come back, and asked for the one opening every time.)
// A browser with no WebGL2 (src/world/device.ts, webgl) has the short order instead, at every lift. There the
// whole ground gives way at once, and uncovers the rest of his words where they stand: they have no entrance of
// their own in either. Only the city arrives by a step of its own, as the ground goes. It is ended as the opening
// is. Such a browser draws every frame with the processor, and there the opening kept a visitor's first scroll
// waiting. Measured Dec 6 on a
// machine that draws in software, at 1728 by 1117 at 2, twelve openings each way: a turn of the wheel in the first
// second after the lift was heard at 297 to 547 ms with the opening and at 162 to 252 with the short order, and
// the longest frame was 212 to 396 ms against 135 to 196.
// A visitor who asks for reduced motion gets the preloader standing still and then the page, at once.
// The moment it begins to lift is the page's one moment (src/world/loading.ts, show), which whatever plays as the
// page opens counts from.
// ?loader=hold keeps it up for a still, with &at=0.42 for how far along it shows. The screenshot scripts (?hook=1)
// do not get it unless they ask with ?loader=1. They can hold a page any time into its lift:
// window.__site.call('opening', 0.25) is the page a quarter second after the lift began, and null lets it go.

// In milliseconds: the least it is shown, so it never flickers on and off. The longest it waits. How long the page
// is given to say what it is waiting for before nothing awaited counts as ready. How long it takes to lift: the
// ground gives way over 700, and his words, which begin 120 after it, have arrived by 820 (Preloader.module.css).
// How long the short order is: the ground has gone by 450, and the city, which comes last, has arrived by 750.
// How long the opening is, where it plays: its round has passed the far corner of the screen by 1650, and nothing
// comes after it.
// The preloader goes when the last to arrive says it has: the city in the short order, the opening's own picture
// in the opening. Those lengths, and `late` more, are the longest it stays where nothing says.
// The longest his name waits for its own letters before it is shown in whatever letters the browser has.
const WAIT = { least: 900, most: 15000, settle: 500, lift: 850, order: 800, opens: 1650, late: 1500, name: 3000 } as const;
// How far the line may creep past what is really done, and how fast, as shares of the whole a second.
const CREEP = { most: 0.07, pace: 0.02 } as const;
// The site's clock at the moment the lift began, on a page held for a still (seconds).
const HELD_FROM = 2;
// The opening's picture: a square of the ground with a round of clear in its middle, drawn once by the browser from
// a gradient (Preloader.module.css) and only ever grown. It is his heading's own, under its letters, and so over
// the rest of his words as it is over the sky. As shares of half its side: it is clear out to `clear` and
// half way to the ground at `half`, which are its stylesheet's own stops. It begins with `half` at the ends of his
// name, never smaller than covers the screen with its ground and never more than `most` of the way to the far
// corner, and it ends with `clear` at `past` times the way to that corner, so nothing of it is left on the screen.
// `side` is its own side in CSS pixels, at most, and `of` the share of the screen's shorter side it is on a phone.
const OPEN = { clear: 0.18, half: 0.25, most: 0.7, past: 1.03, side: 480, of: 0.6 } as const;
// What a lift tells his heading where his name is on the screen: where the opening's picture stands in it, how
// large it is and how far it grows, and where the screen is from it and how large, for the whole ground, which the
// short order has too. Taken off again when the lift is over.
const TOLD = ['size', 'x', 'y', 'from', 'to', 'left', 'top', 'wide', 'tall'] as const;
// What a visitor does that ends the opening or the short order, and the keys that are no press of their own.
const HAND = ['wheel', 'keydown', 'pointerdown', 'scroll'] as const;
const HELD_KEYS = ['Shift', 'Control', 'Alt', 'AltGraph', 'Meta', 'CapsLock'];
// The steps of the opening, by the names the stylesheet plays them under.
const STEPS: string[] = [styles.open, styles.leave, styles.over, styles.rest, styles.ink];

// What the page gives its own words so that they open with the preloader: his words as a whole, his name, and
// everything of them that is not seen until the lift. And what it gives the city, which is second after the sky
// and has an arrival of its own in the short order (Preloader.module.css, its foot).
export const opens = { words: styles.words, name: styles.named, late: styles.late, city: styles.second } as const;

// The line under his name is in the page only while a preloader is up: it is in the page's own HTML, inside his
// heading, and goes with the preloader. Its word and its count are not text in the page, so his heading reads as
// his name alone to whatever reads the page.
const line = { up: true, root: null as HTMLElement | null, fill: null as HTMLElement | null, count: null as HTMLElement | null };
const lineSubs = new Set<() => void>();
const setLine = (up: boolean): void => {
  if (line.up === up) return;
  line.up = up;
  for (const s of lineSubs) s();
};
const watchLine = (fn: () => void): (() => void) => {
  lineSubs.add(fn);
  return () => { lineSubs.delete(fn); };
};

// What shows his name as soon as its own letters have come, before any of the site's own scripts have run: a
// visitor on a slow line waits for those, and until then would look at a line with no name over it. These few
// words run when the page's HTML has been read, wait for the letters of his heading and mark the preloader
// (data-name), as the component does once it is awake. Until it is awake they also say whether his name is the
// preloader's name (data-away, as `here` below reads it): a page opened part way down has its small block at once
// and not a bare ground. They are written as the words of a hidden span, as src/components/Still.tsx writes its
// own, and a page made in the browser never runs them and needs none.
const ink = `(function(d){var go=function(){var l=d.querySelector('.${styles.loader}'),h=d.querySelector('.${styles.named}'),u=h&&h.querySelector('.${styles.under}'),on=function(){l&&l.setAttribute('data-name','')},pl=function(){if(!l||!h||!u||!l.isConnected||l.hasAttribute('data-woke')){removeEventListener('scroll',pl);return}var a=h.getBoundingClientRect(),b=u.getBoundingClientRect();l.toggleAttribute('data-away',!(scrollY<${PAGE_TOP}&&a.top>=0&&b.bottom<=innerHeight&&a.width>0))};try{var c=getComputedStyle(h);setTimeout(on,${WAIT.name});d.fonts.load(c.fontWeight+' '+c.fontSize+' '+c.fontFamily,h.textContent).then(on,on)}catch(e){on()}try{pl();addEventListener('scroll',pl,{passive:true})}catch(e){}};d.readyState==='loading'?d.addEventListener('DOMContentLoaded',go):go()})(document)`;

function Gauge({ word, fill, count }: { word: string; fill: Ref<HTMLSpanElement>; count: Ref<HTMLSpanElement> }) {
  return (
    <>
      <span className={styles.track}><span ref={fill} className={styles.fill} /></span>
      <span className={styles.row}>
        <span className={styles.word} data-word={word} />
        <span ref={count} className={styles.count} data-count="0" />
      </span>
    </>
  );
}

// The preloader's line, word and count, for the page to put inside his name's heading.
export function LoaderLine({ word }: { word: string }) {
  const up = useSyncExternalStore(watchLine, () => line.up, () => true);
  if (!up) return null;
  return (
    <span ref={(el) => { line.root = el; }} className={styles.under} aria-hidden="true">
      <Gauge word={word} fill={(el) => { line.fill = el; }} count={(el) => { line.count = el; }} />
    </span>
  );
}

export function Preloader({ name, word }: { name: string; word: string }) {
  const [gone, setGone] = useState(false);
  // It waits, and then it lifts.
  const [state, setState] = useState<'wait' | 'lift'>('wait');
  // His name is shown once its own letters have come: in the letters a browser has before then it is another width.
  const [named, setNamed] = useState(false);
  // The page was opened where his name is not on the screen.
  const [away, setAway] = useState(false);
  // This lift is the opening.
  const [plays, setPlays] = useState(false);
  const root = useRef<HTMLDivElement>(null), fill = useRef<HTMLSpanElement>(null), count = useRef<HTMLSpanElement>(null);
  // It was up and it lifted, which a page whose script asked for no preloader never does. The opening tool below
  // never sets it: a page it holds is a script's page.
  const lifts = useRef(false);

  useEffect(() => {
    const q = new URLSearchParams(location.search), asked = q.get('loader');
    const doc = document.documentElement;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0, timer = 0, late = 0, alive = true, lifted = false, locked = false, playing = false, centred = false, top = 0;
    const was = { overflow: doc.style.overflow, pad: doc.style.paddingRight };
    // The page does not scroll under it. Where the scrollbar has room of its own beside the page (a mouse, a PC),
    // that room is kept as padding while the page is held: taken away and given back at the lift, it moved his
    // name sideways by half the scrollbar's width on a screen wider than the board and in a narrow window. It is
    // not kept by the rule made for it (scrollbar-gutter): under that rule the browser measures the screen's
    // width without the scrollbar, and everything sized by the screen's width, his name with it, moves at the
    // lift. Where the scrollbar lies over the page there is nothing to keep.
    // The preloader's own ground is fixed to the window and has none of the page's padding: it is told the room
    // kept (--scrollbar-room) and keeps it too (Preloader.module.css). Not told, the small block in its middle
    // moved sideways by that same half as the page was held, and back at the lift.
    const lock = (): void => {
      const bar = innerWidth - doc.clientWidth;
      locked = true;
      doc.style.overflow = 'hidden';
      if (bar > 0) {
        doc.style.paddingRight = `${bar}px`;
        doc.style.setProperty('--scrollbar-room', `${bar}px`);
      }
    };
    const unlock = (): void => {
      if (!locked) return;
      locked = false;
      doc.style.overflow = was.overflow;
      doc.style.paddingRight = was.pad;
      doc.style.removeProperty('--scrollbar-room');
    };
    const show = (v: number): void => {
      const n = String(Math.round(v * 100));
      for (const el of [line.fill, fill.current]) if (el) el.style.transform = `scaleX(${v.toFixed(4)})`;
      for (const el of [line.count, count.current]) if (el && el.dataset.count !== n) el.dataset.count = n;
      if (root.current && Number(n) % 10 === 0) root.current.setAttribute('aria-valuenow', n);
    };
    const done = (): void => { setGone(true); setLine(false); };
    // Whether his name is the preloader's name: the page is at its top, and his name and the line under it are
    // whole on the screen.
    const here = (): boolean => {
      const el = line.root, its = el?.parentElement?.getBoundingClientRect(), under = el?.getBoundingClientRect();
      return scrollY < PAGE_TOP && !!its && !!under && its.top >= 0 && under.bottom <= innerHeight && its.width > 0;
    };
    // The preloader goes when the last of the lift has arrived, and the last says so itself, as the step it arrives
    // by ends. In the opening it is the opening's own picture, which plays for the whole of its length. In the short
    // order it is the city, and on a page opened part way down the rest of his words, which arrive together: in each
    // nothing else arrives by that step (Preloader.module.css), so its first end is the last. A timer set at the
    // lift could not know: what plays in the lift counts from the first frame drawn after it began, and on a
    // machine late with that frame the timer came first and cut the last of the order short. A timer still stands
    // behind them, for a page that draws nothing while it lifts: it calls this with no event.
    const arrived = (e?: AnimationEvent): void => {
      if (e && e.animationName !== (playing ? styles.open : styles.arrive)) return;
      removeEventListener('animationend', arrived);
      clearTimeout(timer);
      unwatch();
      done();
    };
    // Where the opening's picture stands and how far it grows: read where his name's own letters are, so the round
    // is about his name whatever the screen has made of the layout, and told to his heading, whose picture it is,
    // as its variables (TOLD). The screen is the preloader's own box, and the whole ground is told where that is
    // from his heading, a pixel past it on every side: the short order has that ground and no picture. It answers
    // whether his name is there to open round.
    const centre = (): boolean => {
      const el = root.current, host = line.root?.parentElement, text = host?.firstChild;
      if (!el || !host || !text) return false;
      const letters = document.createRange();
      letters.selectNodeContents(text);
      const its = letters.getBoundingClientRect(), box = el.getBoundingClientRect(), at = host.getBoundingClientRect();
      if (!(its.width > 0 && box.width > 0 && box.height > 0)) return false;
      const x = its.left + its.width / 2 - box.left, y = its.top + its.height / 2 - box.top;
      const across = Math.max(x, box.width - x), down = Math.max(y, box.height - y), far = Math.hypot(across, down);
      const side = Math.round(Math.min(OPEN.side, OPEN.of * Math.min(box.width, box.height))), half = side / 2;
      const from = Math.max(Math.max(across, down) * OPEN.half * 1.02, Math.min(its.width / 2, far * OPEN.most));
      const left = box.left - at.left, up = box.top - at.top, px = (v: number): string => `${v.toFixed(1)}px`;
      const told: Record<(typeof TOLD)[number], string> = {
        size: `${side}px`, x: px(x - half + left), y: px(y - half + up), from: (from / (OPEN.half * half)).toFixed(4), to: ((far * OPEN.past) / (OPEN.clear * half)).toFixed(4),
        left: px(left - 1), top: px(up - 1), wide: px(box.width + 2), tall: px(box.height + 2),
      };
      for (const k of TOLD) host.style.setProperty(`--open-${k}`, told[k]);
      return true;
    };
    // A visitor's own hand ends the opening at once, in its final state: a scroll, a turn of the wheel, a key, a
    // press. Nothing is taken from the visitor: the scroll scrolls and the key does what it does. They are heard
    // before anything else on the page hears them, so whatever reads a place at a scroll reads it at rest. A window
    // that is hidden ends it too: come back to, the page is at rest. One that changes size has the picture put
    // about his name again, where he now is. The short order is ended the same way, and for one reason more: its
    // ground is his heading's own, and would go up the screen with a page that scrolled under it.
    const end = (e?: Event): void => {
      if (e?.type === 'resize') { centre(); return; }
      if (e?.type === 'scroll' && Math.abs(scrollY - top) < 1) return;
      if (e?.type === 'keydown' && HELD_KEYS.includes((e as KeyboardEvent).key)) return;
      if (e?.type === 'visibilitychange' && !document.hidden) return;
      removeEventListener('animationend', arrived);
      clearTimeout(timer);
      unwatch();
      loading.opened();
      flushSync(done);
    };
    const watch = (): void => {
      top = scrollY;
      for (const n of HAND) addEventListener(n, end, { capture: true, passive: true });
      addEventListener('resize', end);
      document.addEventListener('visibilitychange', end);
    };
    // What his heading was told (TOLD) is taken off it with the listeners, whenever the lift is over: it is then
    // as the page wrote it.
    const unwatch = (): void => {
      for (const n of HAND) removeEventListener(n, end, { capture: true });
      removeEventListener('resize', end);
      document.removeEventListener('visibilitychange', end);
      const host = line.root?.parentElement;
      if (host && centred) {
        centred = false;
        for (const k of TOLD) host.style.removeProperty(`--open-${k}`);
        if (!host.getAttribute('style')) host.removeAttribute('style');
      }
      playing = false;
    };
    // The opening begins at the first frame drawn after the lift: its steps are left to the browser, which starts
    // them there, and are kept to one start, the picture's. Told that they began in the lift's own frame, they were
    // part way along or over before a machine late with that frame had drawn one. The timer behind the picture
    // (arrived, above) is set again when that frame is done and when the picture has begun, and counts from there.
    const pace = (): void => {
      const steps = (document.getAnimations?.() ?? []).filter((a) => STEPS.includes((a as CSSAnimation).animationName));
      const open = steps.find((a) => (a as CSSAnimation).animationName === styles.open);
      const behind = (): void => { clearTimeout(timer); timer = window.setTimeout(arrived, WAIT.opens + WAIT.late); };
      clearTimeout(timer);
      timer = window.setTimeout(behind);
      void open?.ready.then(() => {
        if (!playing) return;
        for (const a of steps) if (a.startTime !== open.startTime) a.startTime = open.startTime;
        behind();
      }, () => undefined);
    };

    // For a still (?hook=1): the page k seconds after its lift began, held there, with the site's clock held at
    // the same instant. null lets the page and the clock go. It answers with what the page then reads as its
    // opening (src/world/loading.ts, opening): the seconds, or null where none plays.
    // Where his name is on the screen the lift it holds is the opening: `short` asks for the short order, which
    // a browser with no WebGL2 has at every lift and is held in too.
    // A press, a key or a scroll ends a held opening or short order as it ends a visitor's, and the page is then at
    // rest with the clock still held.
    const hold = (k: number | null, from: number = HELD_FROM, short = false): number | null => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      removeEventListener('animationend', arrived);
      unwatch();
      lifted = true;
      unlock();
      if (k === null || still) {
        doc.style.removeProperty('--open-at');
        doc.style.removeProperty('--open-run');
        flushSync(done);
        if (k === null) loading.clear();
        else { loading.cover(false); loading.show(from); }
        clock.freeze(k === null ? null : from + k);
        registry.freezeAll(k === null ? null : from + k);
        return loading.opening();
      }
      // Begun again from its wait, so that everything that plays in the lift is at its own start when it is held,
      // and as a visitor has it where the page is: with his name, or part way down with the small block.
      flushSync(() => { setLine(true); setGone(false); setState('wait'); setNamed(true); setPlays(false); });
      const on = here();
      root.current?.toggleAttribute('data-away', !on);
      flushSync(() => setAway(!on));
      void root.current?.offsetWidth;
      doc.style.setProperty('--open-at', `${k}s`);
      doc.style.setProperty('--open-run', 'paused');
      centred = on && centre();
      playing = centred && !short && webgl();
      flushSync(() => { setPlays(playing); setState('lift'); });
      show(1);
      loading.cover(on);
      loading.show(from);
      clock.freeze(from + k);
      registry.freezeAll(from + k);
      if (centred) watch();
      return loading.opening();
    };
    registry.tool('opening', hold);
    const leave = (): void => {
      alive = false;
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      clearTimeout(late);
      removeEventListener('animationend', arrived);
      unwatch();
      unlock();
      doc.style.removeProperty('--open-at');
      doc.style.removeProperty('--open-run');
      setLine(true);
    };

    if (hooksWanted() && !asked) { done(); return leave; }
    const held = asked === 'hold', at = Number(q.get('at') ?? 0.42);
    // Awake: from here the component says where his name is, and the words that ran before it stop.
    root.current?.setAttribute('data-woke', '');
    lock();
    loading.begin('fonts', 1);
    void document.fonts.ready.then(() => loading.end('fonts'));

    // Where his name is not the preloader's name, the preloader has its own small block, and nothing plays as it
    // lifts.
    const place = (): void => {
      if (lifted || !alive) return;
      const on = here();
      // Put on the preloader itself as well: the words that ran before the component woke may have left it the
      // other way, and a render that changes nothing would not put it right.
      root.current?.toggleAttribute('data-away', !on);
      setAway(!on);
      loading.cover(on && !still);
    };
    place();
    addEventListener('scroll', place, { passive: true });
    addEventListener('resize', place);

    // His name waits for its own letters, and then it is there. A browser that cannot say when they have come
    // shows it at once, and letters that do not come are not waited for long.
    const inked = (): void => { if (alive && !lifted) setNamed(true); };
    const heading = line.root?.parentElement;
    if (heading && document.fonts?.load) {
      const cs = getComputedStyle(heading);
      document.fonts.load(`${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`, name).then(inked, inked);
      late = window.setTimeout(inked, WAIT.name);
    } else inked();

    const from = performance.now();
    let shown = 0, crept = 0, real = 0, last = from, ticks = 0;
    const lift = (): void => {
      if (lifted) return;
      lifted = true;
      lifts.current = true;
      // Where his name is on the screen the ground that gives way is his heading's own, and his heading is told
      // where the screen is. The opening plays at every such lift, the first of a page's load and the home page
      // come back to alike, where the browser has WebGL2. Where his name is, is read while the page is still
      // held: it is where it is after (lock, above).
      centred = !still && !root.current?.hasAttribute('data-away') && centre();
      playing = centred && webgl();
      unlock();
      loading.show();
      if (still) { done(); return; }
      // At once, in this frame. Left to React's own turn, the lift waited for a message that a browser drawing
      // slow frames back to back did not deliver for twelve frames or more: the count stood at 100 and the page
      // stayed covered. Measured on a machine that draws in software, where a frame takes five seconds.
      flushSync(() => { setPlays(playing); setState('lift'); });
      // The opening or the order plays where his name is on the screen. The preloader stays until the last step is
      // in.
      addEventListener('animationend', arrived);
      timer = window.setTimeout(arrived, (root.current?.hasAttribute('data-away') ? WAIT.lift : playing ? WAIT.opens : WAIT.order) + WAIT.late);
      if (playing) pace();
      if (centred) watch();
    };
    const tick = (): void => {
      const now = performance.now(), dt = Math.min(0.1, (now - last) / 1000), age = now - from, s = loading.state();
      last = now;
      // The page is laid out once more as it wakes (the layout of a screen held sideways): where his name is, is
      // read again after it.
      if (++ticks === 2 || ticks === 12) place();
      // Held for a still, it goes on reading where his name is: a still is taken at any size.
      if (held) { show(at); frame = requestAnimationFrame(tick); return; }
      // Ready: everything the page said it waits for is done, and it has had time to say so. Or it has waited
      // long enough that whatever is left is not coming.
      const ready = (age > WAIT.settle && !s.busy && age > WAIT.least) || age > WAIT.most;
      if (s.share > real) { real = s.share; crept = 0; }
      else crept = Math.min(CREEP.most, crept + CREEP.pace * dt);
      const aim = ready ? 1 : Math.min(0.97, real * 0.97 + crept);
      shown = still ? aim : Math.max(shown, shown + (aim - shown) * Math.min(1, dt * (ready ? 9 : 5)));
      show(shown);
      if (ready && shown > 0.992) { show(1); lift(); return; }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => { removeEventListener('scroll', place); removeEventListener('resize', place); leave(); };
  }, [name]);

  // Gone after it was up: the first screen is shown, and what was put off until then may come (a picture under the
  // first screen, src/components/Still.tsx). Said once it has left the page, and not where a script asked for none.
  useEffect(() => { if (gone && lifts.current) loading.gone(true); return () => loading.gone(false); }, [gone]);

  if (gone) return null;
  return (
    <>
    <noscript><style>{`.${styles.loader},.${styles.under}{display:none}.${styles.words}{z-index:5!important}.${styles.late}{visibility:visible!important;opacity:1!important}.${styles.named}{color:var(--text)!important}`}</style></noscript>
    {/* data-name and data-away may already be on it when the component wakes: the words under it put them there.
        data-nosnippet: in the page's HTML its small block comes before his name's heading, and a search engine
        that writes a result's summary from a page's own words is told to leave it out. */}
    <div ref={root} className={styles.loader} data-state={state} data-name={named ? '' : undefined} data-away={away ? '' : undefined} data-opens={plays ? '' : undefined} data-nosnippet="" role="progressbar" aria-label={word} aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} suppressHydrationWarning>
      {/* Shown only where his name is not on the screen (data-away). In the page's HTML, so that it can be shown before the component wakes. */}
      <div className={styles.block}>
        <p className={styles.name}>{name}</p>
        <Gauge word={word} fill={fill} count={count} />
      </div>
    </div>
    <span hidden dangerouslySetInnerHTML={{ __html: `<script>${ink}</script>` }} />
    </>
  );
}
