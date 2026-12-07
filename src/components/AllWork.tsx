'use client';

import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import type { Look } from '../atmosphere/atmosphere';
import { useRoom } from '../atmosphere/useRoom';
import { HANDHELD, HOME } from '../config/site';
import { allWork, PHOTOGRAPHY_LINKED, PHOTOGRAPHY_PAGE, photography } from '../content/site-pages';
import { catalog, standIns } from '../content/work';
import { handheld } from '../world/device';

// A count with its word, or nothing where there are none: "1 project", "5 stand ins".
const said = (n: number, one: string, many: string): string => (n ? `${n} ${n === 1 ? one : many}` : '');
import { chosenIn, chosenOut, placeOf, type Chosen, type Shown } from './chosen';
import { Carried } from './ending';
import { MetalButton } from './MetalButton';
import { SiteFoot } from './SiteFoot';
import { MAIN, SiteNav } from './SiteNav';
import { useSwitch } from './useSwitch';
import { WorkCard } from './WorkCard';
import styles from './AllWork.module.css';

// The pictures of the categories that do not show are fetched while the page is idle, so a press finds them in the
// browser's own keeping and no card waits for its picture on the line. from: only in a window this wide, in px,
// and under a mouse. A phone or an iPad fetches none of them ahead: they are the visitor's own data, and a
// category that is never opened costs nothing there. idle: the longest the next one waits for the page to be idle,
// in ms, and how long it waits where the browser has no word for idle. slow: the lines that are left alone.
const AHEAD = { from: 1100, idle: 2000, slow: /2g|3g/ } as const;
// The pictures that have been asked for, so none is asked for twice, and the ones still on their way.
const asked = new Set<string>(), coming = new Set<HTMLImageElement>();
// A category's pictures, in the order its cards stand.
const picturesOf = (index: number): string[] => catalog[index].items.map((item) => item.picture.src);
// Asks for a picture: fetched and kept by the browser, not read and not held here. low: behind everything else the
// page asks for. then: called when it has come, or has failed.
const fetched = (src: string, low: boolean, then?: () => void): void => {
  asked.add(src);
  const picture = new Image();
  const done = () => { coming.delete(picture); then?.(); };
  if (low) picture.fetchPriority = 'low';
  picture.onload = done;
  picture.onerror = done;
  coming.add(picture);
  picture.src = src;
};
// The name this page's choice is kept under, in its entry in the browser's history (./chosen.ts).
const CHOSEN = 'site:work';
// The entry as it is read, and as it is written. A browser that refuses either keeps nothing, and Back shows the
// first category as it did.
const left = (): Shown | null => { try { return chosenIn(history.state, CHOSEN, catalog); } catch { return null; } };
const keep = (to: Chosen | null): void => {
  try {
    const state = chosenOut(history.state, CHOSEN, to);
    if (state) history.replaceState(state, '');
  } catch { /* nothing is kept */ }
};

// The page of all his work (BRIEF.md, Open 33): the same categories as the home page, each with everything it
// holds, in two columns of the home page's own card. A project may stand in more than one category (BAR in
// src/content/work.ts). No stream runs here and no card sleeps: a visitor comes to see all of it at once. What ties
// the page to the home page is its material, the cards, the type and the cursor's light. Under the bar a category
// that is divided shows its sub categories, and picking one shows only what is under it. His photography is not on
// the bar. A small link under the closing line, near the foot, leads to the page it has to itself
// (src/app/photography/page.tsx).
// A change of category is moved (./switch.ts, ./useSwitch.ts): the cards that show go at the press, one after
// another, and the next category's come the same way when the last of them is gone. Nothing holds the cards that
// show for the next ones to be made (his words of Dec 6, in ./switch.ts). On a desktop or a laptop the next
// category is made meanwhile behind the one that shows, out of sight and out of reach, from the frame in which
// the last card has begun to go, and takes its place in one frame. A card never shows before its metal (his
// ruling of Nov 17): one whose plate is not made when its turn comes rises when it is.
// look puts a room behind the page (src/atmosphere, Study 33): a derby of three, until he has picked one.
export function AllWork({ look = null }: { look?: Look | null }) {
  const page = useRef<HTMLElement>(null);
  const [category, setCategory] = useState(0);
  // Whether the last press was a desktop's or a laptop's, where the next category is made behind the wall.
  const [desk, setDesk] = useState(false);

  useRoom(page, look);

  // The sub category picked within the category, or none: everything in it.
  const [sub, setSub] = useState<string | null>(null);
  // The change is moved (./useSwitch.ts): the cards that show go at the press, and the new ones come.
  const change = useSwitch(page, category, sub);
  // The category that was picked, while it is made behind the one that shows: from when every card has begun to
  // go, so that its making, which is the page's own work, holds none of them back. None at rest.
  const next = desk && change.sent && change.lit.category !== category ? change.lit.category : null;
  const now = catalog[category], shown = sub ? now.items.filter((i) => i.subs?.includes(sub)) : now.items, n = shown.length;
  // Back, Forward and a reload show what the visitor left: the category, the sub category and where the page stood
  // (./chosen.ts). The page arrives as the server wrote it, with the first category, and what its entry holds
  // takes that one's place before the browser paints again. It goes straight in: nobody pressed, so no card goes
  // and none comes (plays in ./switch.ts). Then the page is put where it stood, which the first
  // category's page may be too short for. Where the entry holds no place the browser's own stands: it is read
  // here, before the change, and the change is not to move the page (placeOf in ./chosen.ts).
  // For that one turn the browser is not to hold the page to a line of it either (overflow-anchor): the count
  // stays through the change, a row of sub categories comes in above it, and Firefox's engine moved the page by
  // that row's height a frame after it had been put right.
  const back = useRef<(Shown & { stood: number; most: number }) | null>(null);
  const bar = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const was = left();
    if (!was) return;
    const stood = was.y === null ? scrollY : 0;
    back.current = { ...was, stood, most: stood > 0 ? document.documentElement.scrollHeight - innerHeight : 0 };
    page.current?.style.setProperty('overflow-anchor', 'none');
    setCategory(was.category);
    setSub(was.sub);
  }, []);
  useLayoutEffect(() => {
    const was = back.current;
    if (!was || was.category !== category || was.sub !== sub) return;
    back.current = null;
    // A name in the bar takes its tone over a moment, which is a press's to show. Nobody pressed: for this one
    // turn the names take their tone at once, or the first category's would be lit a little longer as it faded.
    const names = [...(bar.current?.children ?? [])] as HTMLElement[];
    for (const name of names) name.style.transition = 'none';
    for (const name of names) void getComputedStyle(name).color;
    for (const name of names) { name.style.transition = ''; if (!name.getAttribute('style')) name.removeAttribute('style'); }
    const to = placeOf(was.y, was.stood, was.most, () => scrollY);
    if (to !== null) scrollTo({ top: to, behavior: 'instant' });
    // The page is the browser's to hold again.
    const el = page.current;
    if (el) { el.style.removeProperty('overflow-anchor'); if (!el.getAttribute('style')) el.removeAttribute('style'); }
  }, [category, sub]);
  // What shows is kept as it changes, and where the page stands is kept with it as the page is left by a full
  // load: a card's link, a reload. Nothing is listened to for it but that leaving. The first category whole is
  // kept as nothing, so an entry that never held a choice is never written. And the place is written only into
  // an entry that still holds this choice: as a page is left for another entry of the history, Safari's engine
  // already answers with that entry's state.
  useEffect(() => {
    if (back.current) return;
    const shows = category || sub ? { category: catalog[category].name, sub } : null;
    keep(shows);
    if (!shows) return;
    const leave = () => {
      const held = left();
      if (held && held.category === category && held.sub === sub) keep({ ...shows, y: scrollY });
    };
    addEventListener('pagehide', leave);
    return () => removeEventListener('pagehide', leave);
  }, [category, sub]);
  // A press asks for the picked category's pictures as the pointer goes down, a finger's as a mouse's, ahead of
  // the click that picks it (a key's press has only its click), and the going gives them a quarter of a second.
  // On a phone or an iPad only those of the cards that will stand within the plates' own distance of the screen
  // (HANDHELD.plates), which the change asks for in any case: as many as the wall that shows has there.
  const reach = (index: number) => {
    if (index === category) return;
    const within = innerHeight * (1 + HANDHELD.plates);
    const cards = handheld() ? [...(page.current?.querySelectorAll('section[data-shades]:not([data-waits]) > article') ?? [])].filter((el) => el.getBoundingClientRect().top < within).length : Infinity;
    for (const src of picturesOf(index).slice(0, cards)) if (!asked.has(src)) fetched(src, false);
  };
  // The last press is the one that counts: the category that shows, or one of its sub categories, takes back a
  // pick whose cards are still going. A press on the category that shows puts it back to all of it, as before.
  // A phone or an iPad makes nothing behind the wall: for the moment of a change the page would hold both sets of
  // cards, and what that costs an iPad's memory cannot be measured on a test machine (scripts/mem.mjs reads
  // Safari's engine on a Mac alone). Asked at the press, never while the page is drawn.
  const pick = (index: number) => {
    reach(index);
    setDesk(!handheld());
    change.after(index, null, () => { setCategory(index); setSub(null); });
  };
  const pickSub = (name: string | null) => change.after(category, name, () => setSub(name));
  // The other categories' pictures, fetched ahead (AHEAD): one at a time, each when the page is next idle, the
  // nearest category's first, behind everything else the page asks for. Not before the page has loaded, not while
  // it is hidden, not for a visitor who asked to save data and not on a slow line. What shows is asked for by its
  // own cards, and is waited for first: its pictures are asked for once more here, which fetches nothing twice
  // (the browser joins the ones on their way), and the first of another category only when the last of them has
  // come. On a slow line the wall the visitor is looking at keeps the whole of it.
  useEffect(() => {
    for (const src of picturesOf(category)) asked.add(src);
    const line = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection;
    if (handheld() || !matchMedia('(pointer: fine)').matches || innerWidth < AHEAD.from || line?.saveData || AHEAD.slow.test(line?.effectiveType ?? '')) return;
    const others = catalog.map((_, index) => index).filter((index) => index !== category).sort((a, b) => Math.abs(a - category) - Math.abs(b - category) || a - b).flatMap(picturesOf);
    const own = picturesOf(category);
    let over = false, idle = 0, timer = 0;
    const soon = () => {
      if (over) return;
      if (typeof requestIdleCallback === 'function') idle = requestIdleCallback(one, { timeout: AHEAD.idle });
      else timer = window.setTimeout(one, AHEAD.idle / 10);
    };
    function one(): void {
      if (over) return;
      if (document.visibilityState !== 'visible') { document.addEventListener('visibilitychange', soon, { once: true }); return; }
      if (own.length) {
        let left = own.length;
        for (const src of own.splice(0)) fetched(src, false, () => { if (--left === 0) soon(); });
        return;
      }
      const src = others.find((picture) => !asked.has(picture));
      if (src) fetched(src, true, soon);
    }
    if (document.readyState === 'complete') soon();
    else addEventListener('load', soon, { once: true });
    return () => {
      over = true;
      removeEventListener('load', soon);
      document.removeEventListener('visibilitychange', soon);
      if (idle) cancelIdleCallback(idle);
      clearTimeout(timer);
    };
  }, [category]);

  // What stands in the grid's place: the category that shows and, for the moment of a change, the next one.
  const grids = [{ cat: now, items: shown, waits: false }, ...(next === null ? [] : [{ cat: catalog[next], items: catalog[next].items, waits: true }])];
  return (
    <>
    <SiteNav here="work" />
    <main ref={page} id={MAIN} className={styles.page} data-room={look ?? undefined}>
      <header className={styles.head}>
        <h1 className={styles.title} data-casts="">{allWork.title}</h1>
        <p className={styles.lead}>{allWork.lead}</p>
      </header>
      <div ref={bar} className={styles.bar} role="group" aria-label="Categories" data-stands="">
        {catalog.map((cat, index) => (
          <button key={cat.name} type="button" className={styles.category} aria-pressed={change.lit.category === index} onPointerDown={(press) => { if (press.isPrimary && press.button === 0) reach(index); }} onClick={() => pick(index)}>{cat.name}</button>
        ))}
      </div>
      {now.subs && (
        <div className={styles.subs} role="group" aria-label={`${now.name}, ${allWork.subs}`}>
          {[null, ...now.subs].map((name) => (
            <button key={name ?? 'all'} type="button" className={styles.sub} aria-pressed={change.lit.sub === name} onClick={() => pickSub(name)}>{name ?? allWork.all}</button>
          ))}
        </div>
      )}
      <p className={styles.count} role="status">{now.name}{sub ? ` · ${sub}` : ''} · {n ? [said(n - standIns(shown), allWork.project, allWork.projects), said(standIns(shown), allWork.standIn, allWork.standIns)].filter(Boolean).join(' · ') : `0 ${allWork.projects}`}</p>
      {/* One section for each, written the same way, so the next category's cards are the same cards when they
          take the place: nothing is made twice. data-waits tells the room to throw no shadow for a card that
          is not yet shown (src/atmosphere/atmosphere.ts). */}
      <div className={styles.cell} aria-busy={change.lit.category !== category}>
        {grids.map(({ cat, items, waits }) => (
          <section key={cat.name} className={waits ? `${styles.grid} ${styles.made}` : styles.grid} aria-labelledby={waits ? undefined : 'work-shown'} inert={waits} data-waits={waits ? '' : undefined} data-shades="">
            {!waits && <h2 id="work-shown" className="visually-hidden">{cat.name}{sub ? `, ${sub}` : ''}</h2>}
            {/* beside: on a phone held sideways the card lies on its side, so one is whole on the screen (WorkCard). */}
            {items.map((item) => <WorkCard key={item.slug} item={item} beside />)}
          </section>
        ))}
      </div>
      <section className={styles.close} aria-label={allWork.close.line}>
        <p className={styles.closeLine} data-casts="">{allWork.close.line}</p>
        <MetalButton label={allWork.close.button} variant="primary" href={`${HOME}#contact`} />
      </section>
      {/* Drawn once his photographs are in (PHOTOGRAPHY_LINKED, src/content/site-pages.ts). */}
      {PHOTOGRAPHY_LINKED && <p className={styles.also}><Carried href={PHOTOGRAPHY_PAGE} className={styles.alsoLink}>{photography.link} <span aria-hidden="true">→</span></Carried></p>}
    </main>
    <SiteFoot here="work" />
    </>
  );
}
