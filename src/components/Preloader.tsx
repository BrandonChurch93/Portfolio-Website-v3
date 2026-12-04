'use client';

import { useEffect, useRef, useState, useSyncExternalStore, type Ref } from 'react';
import { flushSync } from 'react-dom';
import { PAGE_TOP } from '../config/site';
import { hooksWanted, registry } from '../hooks/registry';
import { clock } from '../world/clock';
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
// A visitor who asks for reduced motion gets the preloader standing still and then the page, at once.
// The moment it begins to lift is the page's one moment (src/world/loading.ts, show), which whatever plays as the
// page opens counts from.
// ?loader=hold keeps it up for a still, with &at=0.42 for how far along it shows. The screenshot scripts (?hook=1)
// do not get it unless they ask with ?loader=1. They can hold a page any time into its lift:
// window.__site.call('opening', 0.25) is the page a quarter second after the lift began, and null lets it go.

// In milliseconds: the least it is shown, so it never flickers on and off. The longest it waits. How long the page
// is given to say what it is waiting for before nothing awaited counts as ready. How long it takes to lift: the
// ground gives way over 700, and his words, which begin 120 after it, have arrived by 820 (Preloader.module.css).
// How long where the first screen arrives in its order: the buttons, which come last, have arrived by 1200.
// The preloader goes when the buttons say they have arrived: those two, and `late` more, are the longest it stays
// where they do not say.
// The longest his name waits for its own letters before it is shown in whatever letters the browser has.
const WAIT = { least: 900, most: 15000, settle: 500, lift: 850, order: 1250, late: 1500, name: 3000 } as const;
// How far the line may creep past what is really done, and how fast, as shares of the whole a second.
const CREEP = { most: 0.07, pace: 0.02 } as const;
// The site's clock at the moment the lift began, on a page held for a still (seconds).
const HELD_FROM = 2;

// What the page gives its own words so that they open with the preloader: his words as a whole, his name, and
// everything of them that arrives after it. And what it gives the rest of its first screen for the order it
// arrives in at the lift (Preloader.module.css, its foot): the city, which is second after the sky, and of his
// words the buttons, which are last.
export const opens = { words: styles.words, name: styles.named, late: styles.late, city: styles.second, last: styles.last } as const;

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
  const root = useRef<HTMLDivElement>(null), fill = useRef<HTMLSpanElement>(null), count = useRef<HTMLSpanElement>(null);
  // It was up and it lifted, which a page whose script asked for no preloader never does. The opening tool below
  // never sets it: a page it holds is a script's page.
  const lifts = useRef(false);

  useEffect(() => {
    const q = new URLSearchParams(location.search), asked = q.get('loader');
    const doc = document.documentElement;
    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
    let frame = 0, timer = 0, late = 0, alive = true, lifted = false, locked = false;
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
    // The preloader goes when the last of the lift has arrived, and the last is the buttons, with the order and
    // without it (Preloader.module.css). The buttons say so themselves, as the fade they arrive by ends. A timer
    // set at the lift could not know: what plays in the lift counts from the first frame drawn after it began,
    // and on a machine late with that frame the timer came first and cut the last of the order short. A timer
    // still stands behind the buttons, for a page that draws nothing while it lifts: it calls this with no event.
    const arrived = (e?: AnimationEvent): void => {
      if (e && !(e.animationName === styles.arrive && e.target instanceof Element && e.target.classList.contains(styles.last))) return;
      removeEventListener('animationend', arrived);
      clearTimeout(timer);
      done();
    };

    // For a still (?hook=1): the page k seconds after its lift began, held there, with the site's clock held at
    // the same instant. null lets the page and the clock go. It answers with what the page then reads as its
    // opening (src/world/loading.ts, opening): the seconds, or null where none plays.
    registry.tool('opening', (k: number | null, from: number = HELD_FROM): number | null => {
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      removeEventListener('animationend', arrived);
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
      flushSync(() => { setLine(true); setGone(false); setState('wait'); setNamed(true); });
      const on = here();
      root.current?.toggleAttribute('data-away', !on);
      flushSync(() => setAway(!on));
      void root.current?.offsetWidth;
      doc.style.setProperty('--open-at', `${k}s`);
      doc.style.setProperty('--open-run', 'paused');
      flushSync(() => setState('lift'));
      show(1);
      loading.cover(on);
      loading.show(from);
      clock.freeze(from + k);
      registry.freezeAll(from + k);
      return loading.opening();
    });
    const leave = (): void => {
      alive = false;
      cancelAnimationFrame(frame);
      clearTimeout(timer);
      clearTimeout(late);
      removeEventListener('animationend', arrived);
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
      unlock();
      loading.show();
      if (still) { done(); return; }
      // At once, in this frame. Left to React's own turn, the lift waited for a message that a browser drawing
      // slow frames back to back did not deliver for twelve frames or more: the count stood at 100 and the page
      // stayed covered. Measured on a machine that draws in software, where a frame takes five seconds.
      flushSync(() => setState('lift'));
      // The order plays where his name is on the screen. The preloader stays until the last step is in.
      addEventListener('animationend', arrived);
      timer = window.setTimeout(arrived, (root.current?.hasAttribute('data-away') ? WAIT.lift : WAIT.order) + WAIT.late);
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
    <div ref={root} className={styles.loader} data-state={state} data-name={named ? '' : undefined} data-away={away ? '' : undefined} data-nosnippet="" role="progressbar" aria-label={word} aria-valuemin={0} aria-valuemax={100} aria-valuenow={0} suppressHydrationWarning>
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
