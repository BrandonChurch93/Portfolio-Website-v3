'use client';

import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react';
import type { Look } from '../atmosphere/atmosphere';
import { useRoom } from '../atmosphere/useRoom';
import { HANDHELD, HOME } from '../config/site';
import { allWork, PHOTOGRAPHY_LINKED, PHOTOGRAPHY_PAGE, photography } from '../content/site-pages';
import { catalog, standIns } from '../content/work';
import { AI, desktopCatalog, primaryOf, SOFTWARE, topics, viewFor, views } from '../content/work-topics';
import { handheld } from '../world/device';
import { chosenIn, chosenOut, placeOf, type Chosen, type Shown } from './chosen';
import { Carried } from './ending';
import { FILTER } from './filter';
import { MetalButton } from './MetalButton';
import { SiteFoot } from './SiteFoot';
import { MAIN, SiteNav } from './SiteNav';
import { landing } from './switch';
import { useSwitch } from './useSwitch';
import { WorkCard } from './WorkCard';
import { atOnce, WorkFilter } from './WorkFilter';
import styles from './AllWork.module.css';

// A count with its word, or nothing where there are none: "1 project", "5 stand ins".
const said = (n: number, one: string, many: string): string => (n ? `${n} ${n === 1 ? one : many}` : '');
const TOPIC_ID = 'work-software-topics';
const DESKTOP = `(min-width: ${FILTER.laptop}px) and (hover: hover) and (pointer: fine) and (not (any-pointer: coarse))`;

// The pictures of the categories that do not show are fetched while the page is idle, so a press finds them in the
// browser's own keeping and no card waits for its picture on the line. from: only in a window this wide, in px,
// and under a mouse. A phone or an iPad fetches none of them ahead: they are the visitor's own data, and a
// category that is never opened costs nothing there. idle: the longest the next one waits for the page to be idle,
// in ms, and how long it waits where the browser has no word for idle. slow: the lines that are left alone.
const AHEAD = { from: 1100, idle: 2000, slow: /2g|3g/ } as const;
const FIRST = 4;
// The pictures that have been asked for, so none is asked for twice, and the ones still on their way.
const asked = new Set<string>(), coming = new Set<HTMLImageElement>();
// Only the idle queue can omit a picture. A press and the visible category always include the whole set.
const picturesOf = (index: number, idle = false): string[] =>
  views[index].items.flatMap(({ picture }) => idle && picture.onDemand ? [] : picture.src);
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
const left = (): Shown | null => { try { return chosenIn(history.state, CHOSEN, views); } catch { return null; } };
const keep = (to: Chosen | null): void => {
  try {
    const state = chosenOut(history.state, CHOSEN, to);
    if (state) history.replaceState(state, '');
  } catch { /* nothing is kept */ }
};

// On a reload Chrome can drop the last update to history and stop at the foot of Featured before a longer
// list is back. Keep one spare place in this tab, only for a longer list. It cannot choose a category or
// apply to a new visit, Back, or another entry. Without a key or storage, leave the browser in charge.
const RELOAD = 'site:work:reload';
const reloadPlace = (index: number, save?: number): number | null => {
  const view = views[index];
  if (view.items.length <= catalog[0].items.length) return null;
  try {
    const key = window.navigation?.currentEntry?.key;
    if (!key) return null;
    if (save !== undefined) {
      sessionStorage.setItem(RELOAD, JSON.stringify([key, view.id, save]));
    } else if ((performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming | undefined)?.type === 'reload') {
      const mark = sessionStorage.getItem(RELOAD);
      if (!mark) return null;
      sessionStorage.removeItem(RELOAD);
      const [entry, id, y] = JSON.parse(mark);
      if (entry === key && id === view.id && Number.isFinite(y) && y >= 0) return y;
    }
  } catch { /* storage is optional */ }
  return null;
};

// The page of all his work (BRIEF.md, Open 33): the same categories as the home page, each with everything it
// holds, in two columns of the home page's own card. A project shows under its home category, and may show under
// Featured, AI and Virtual & Augmented Reality as well (BAR in src/content/work.ts). No stream runs here and no
// card sleeps: a visitor comes to see all of it at once. What ties the page to the home page is its material, the
// cards, the type and the cursor's light. Only here, and only on desktop, Software opens a list of topics.
// His photography is not on the bar. A small link under the closing line, near the foot, leads to the
// page it has to itself (src/app/photography/page.tsx).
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
  const [canExpand, setCanExpand] = useState(false);
  const [folded, setFolded] = useState(false);
  // Whether the last press was a desktop's or a laptop's, where the next category is made behind the wall.
  const [desk, setDesk] = useState(false);

  useRoom(page, look);

  // The change is moved (./useSwitch.ts): the cards that show go at the press, and the new ones come.
  const change = useSwitch(page, category);
  // Positions in a shorter Index need not be the positions of those views in the catalog.
  const keys = canExpand ? desktopCatalog : catalog;
  const fromKey = (pos: number) => catalog.indexOf(keys[pos]);
  const primary = primaryOf(change.lit);
  const expanded = canExpand && primary === SOFTWARE && !folded;
  // The category that was picked, while it is made behind the one that shows: from when every card has begun to
  // go, so that its making, which is the page's own work, holds none of them back. None at rest.
  const next = desk && change.sent && change.lit !== category ? change.lit : null;
  const now = views[category], shown = now.items, n = shown.length;
  // On an upright tablet all eight Featured pictures can fall inside both the renderer's and the browser's
  // loading distance. Keep the first four ready. At the first scroll give the others their usual head start,
  // not a shorter one that could leave a fast flick waiting for a picture. The words and links never wait.
  const [firstOnly, setFirstOnly] = useState(handheld);
  useEffect(() => {
    if (!firstOnly) return;
    const extra = page.current?.querySelectorAll('section[data-shades]:not([data-waits]) > article')[FIRST];
    if (now.kind !== 'pick' || !extra) {
      setFirstOnly(false);
      return;
    }
    // A tall window or a rotation can bring the next row into view without a scroll.
    const near = new IntersectionObserver((entries) => {
      if (entries.some((entry) => entry.isIntersecting)) setFirstOnly(false);
    }, { rootMargin: '160px 0px' });
    near.observe(extra);
    return () => near.disconnect();
  }, [firstOnly, now.kind]);
  // Back, Forward and a reload show what the visitor left: the category and where the page stood (./chosen.ts).
  // The page arrives as the server wrote it, with the first category, and what its entry holds takes that one's
  // place before the browser paints again. It goes straight in: nobody pressed, so no card goes and none comes
  // (plays in ./switch.ts). Then the page is put where it stood, which the first category's page may be too
  // short for. Where the entry holds no place the browser's own stands: it is read here, before the change, and
  // the change is not to move the page (placeOf in ./chosen.ts).
  // For that one turn the browser is not to hold the page to a line of it either (overflow-anchor). That was set
  // when a row of sub categories came in above the count and Firefox's engine moved the page by that row's
  // height a frame after it had been put right. The row is gone (Dec 8). The hold stays: the cards under the
  // count still change, and no browser was read without it.
  const back = useRef<(Shown & { stood: number; most: number }) | null>(null);
  const bar = useRef<HTMLDivElement>(null);
  // Where the filter is a column beside the cards (the Index), the column stays on
  // the screen while the cards go by: the sheet lets the bar stick (.bar[data-sticks] in AllWork.module.css). It
  // is marked to stick only while the page has moved, which is while the head's top is above the window's: well
  // before the bar comes to the place it sticks at, which is under the head. At rest the bar is laid as every
  // other part is, so the page has no layer there that it did not have.
  const head = useRef<HTMLElement>(null);
  const stick = (top = head.current?.getBoundingClientRect().top ?? 0) => {
    bar.current?.toggleAttribute('data-sticks', top < 0);
    if (top < 0) setFirstOnly(false);
  };
  useEffect(() => {
    if (!head.current) return;
    // Told as the head's top crosses the window's, both ways, and once as the page is made. Only its top is asked
    // about: the room under the window is counted in, so the head's foot is never the edge that is crossed.
    const sees = new IntersectionObserver(([entry]) => stick(entry.boundingClientRect.top), { threshold: 1, rootMargin: '0px 0px 9999px 0px' });
    sees.observe(head.current);
    return () => sees.disconnect();
  }, []);
  useLayoutEffect(() => {
    const was = left();
    if (!was) return;
    was.y ??= reloadPlace(was.category);
    // The window can change while a case study is open. Do not restore a hidden filter.
    was.category = viewFor(was.category, !handheld() && matchMedia(DESKTOP).matches);
    const stood = was.y === null ? scrollY : 0;
    back.current = { ...was, stood, most: stood > 0 ? document.documentElement.scrollHeight - innerHeight : 0 };
    page.current?.style.setProperty('overflow-anchor', 'none');
    setCategory(was.category);
  }, []);
  useLayoutEffect(() => {
    const was = back.current;
    if (!was || was.category !== category) return;
    back.current = null;
    // A name in the bar takes its tone over a moment, which is a press's to show. Nobody pressed: for this one
    // turn the names take their look at once, or the first category's would be lit a little longer as it faded.
    atOnce(bar.current);
    const to = placeOf(was.y, was.stood, was.most, () => scrollY);
    // Put part way down, the column sticks from this frame and not from the next.
    if (to !== null) { scrollTo({ top: to, behavior: 'instant' }); stick(); }
    // The page is the browser's to hold again.
    const el = page.current;
    if (el) { el.style.removeProperty('overflow-anchor'); if (!el.getAttribute('style')) el.removeAttribute('style'); }
  }, [category]);
  // What shows is kept as it changes, by the category's id, and where the page stands is kept with it as the page
  // is left by a full load: a card's link, a reload. Nothing is listened to for it but that leaving. The first
  // category is kept as nothing, so an entry that never held a choice is never written. And the place is written
  // only into an entry that still holds this choice: as a page is left for another entry of the history, Safari's
  // engine already answers with that entry's state.
  useEffect(() => {
    if (back.current) return;
    const shows = category ? { category: views[category].id } : null;
    keep(shows);
    if (!shows) return;
    const leave = () => {
      const held = left();
      if (!held || held.category !== category) return;
      const y = scrollY;
      keep({ ...shows, y });
      reloadPlace(category, y);
    };
    addEventListener('pagehide', leave);
    return () => removeEventListener('pagehide', leave);
  }, [category]);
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
  // The last press is the one that counts: a press on the category that shows takes back a pick whose cards are
  // still going.
  // A phone or an iPad makes nothing behind the wall: for the moment of a change the page would hold both sets of
  // cards, and what that costs an iPad's memory cannot be measured on a test machine (scripts/mem.mjs reads
  // Safari's engine on a Mac alone). Asked at the press, never while the page is drawn.
  // A press for another category brings the page back to the first row where that has gone up past the top of
  // the Index (landing, in ./switch.ts). The page is moved from the press on, while the cards that show go, the
  // way the site moves a page (SiteNav.tsx): at once for a visitor who asked for less motion. The first row
  // stands where the wall does, whichever category's it is, so it is read off the wall that shows.
  const land = () => {
    const wall = page.current?.querySelector('section[data-shades]:not([data-waits])'), line = page.current?.querySelector(':scope > [role="status"]');
    if (!wall || !line || !bar.current) return;
    // Where the Index holds is the sheet's to say (.bar[data-sticks] in AllWork.module.css): asked of the browser.
    const laid = getComputedStyle(bar.current);
    const by = landing(wall.getBoundingClientRect().top, bar.current.getBoundingClientRect().top, line.getBoundingClientRect().top, laid.position === 'sticky' ? parseFloat(laid.top) : null);
    if (by) scrollBy({ top: by, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  const pick = (index: number) => {
    reach(index);
    setDesk(!handheld());
    change.after(index, () => setCategory(index));
    if (index !== category) land();
  };
  const pickCategory = (pos: number) => {
    const index = fromKey(pos);
    setFolded(index === SOFTWARE && expanded);
    pick(index);
  };
  // A change of pointer or width can take the list away even during a press. Look at the last request,
  // not the cards still leaving. Use the same switch so it also cancels a topic waiting to come in.
  const refocus = useRef(false);
  const fit = useEffectEvent((enabled: boolean) => {
    refocus.current = enabled
      ? bar.current?.querySelector('[data-nested]') === document.activeElement
      : !!document.getElementById(TOPIC_ID)?.contains(document.activeElement);
    const to = viewFor(change.lit, enabled);
    if (to !== change.lit) pick(to);
    setCanExpand(enabled);
    setFolded(false);
  });
  // The old button just left the page. Follow AI if it was selected, otherwise use its parent.
  useLayoutEffect(() => {
    if (!refocus.current) return;
    refocus.current = false;
    const key = canExpand ? `#${TOPIC_ID} button[aria-pressed="true"]` : 'button[aria-pressed="true"]';
    const target = bar.current?.querySelector<HTMLButtonElement>(key) ?? bar.current?.querySelector<HTMLButtonElement>('button[aria-expanded]');
    target?.focus({ preventScroll: true });
  }, [canExpand]);
  useLayoutEffect(() => {
    // From here on the actual keys decide, even on an iPad reporting a fine pointer.
    bar.current?.setAttribute('data-fitted', '');
    if (handheld() || !topics.length) return;
    const media = matchMedia(DESKTOP);
    const sync = () => fit(media.matches);
    sync();
    media.addEventListener('change', sync);
    return () => media.removeEventListener('change', sync);
  }, []);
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
    const others = catalog.map((_, index) => index).filter((index) => index !== category).sort((a, b) => Math.abs(a - category) - Math.abs(b - category) || a - b).flatMap((index) => picturesOf(index, true));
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

  // A second press on a topic clears it. The name and count remain available to a reader when the
  // visible count becomes a clear mark. Pressing Software itself folds the list and clears the topic.
  const branch = !canExpand ? undefined : {
    at: keys.indexOf(catalog[SOFTWARE]), id: TOPIC_ID, content: !expanded ? null : (
      <div className={styles.topics} id={TOPIC_ID} role="group" aria-label="Software topics">
        {topics.map(({ id, title, icon, items }, index) => {
          const view = catalog.length + index, active = change.lit === view;
          const to = active ? SOFTWARE : view;
          return (
            <button key={id} type="button" className={styles.topic} aria-pressed={active}
              aria-label={`${title}, ${said(items.length, allWork.project, allWork.projects)}`}
              aria-description={active ? 'Press again to clear this topic.' : undefined}
              onPointerDown={(press) => { if (press.isPrimary && press.button === 0) reach(to); }}
              onClick={() => pick(to)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d={icon} /></svg>
              <span>{title}</span>
              <span aria-hidden="true" className={styles.total}>
                {active ? <svg viewBox="0 0 24 24"><path d="M5.5 5.5 18.5 18.5 M5.5 18.5 18.5 5.5" /></svg> : items.length}
              </span>
            </button>
          );
        })}
      </div>
    ),
  };
  // What stands in the grid's place: the category that shows and, for the moment of a change, the next one.
  const grids = [{ cat: now, items: shown, waits: false }, ...(next === null ? [] : [{ cat: views[next], items: views[next].items, waits: true }])];
  return (
    <>
    <SiteNav here="work" />
    <main ref={page} id={MAIN} className={styles.page} data-room={look ?? undefined} data-work-wall={look === 'wall' ? '' : undefined}>
      <header ref={head} className={styles.head}>
        <h1 className={styles.title} data-casts="">{allWork.title}</h1>
        <p className={styles.lead}>{allWork.lead}</p>
      </header>
      {/* Only the Index needs a column. The bar sticks within it, beside the count and the cards. */}
      <div className={styles.side}>
        <WorkFilter ref={bar} page="work" box={styles.bar} list={keys} lit={keys.indexOf(catalog[primary])} pick={pickCategory} reach={(pos) => reach(fromKey(pos))} branch={branch} nested={canExpand ? undefined : AI} data-stands="" />
      </div>
      <p className={styles.count} role="status">{now.name} · {n ? [said(n - standIns(shown), allWork.project, allWork.projects), said(standIns(shown), allWork.standIn, allWork.standIns)].filter(Boolean).join(' · ') : `0 ${allWork.projects}`}</p>
      {/* One section for each, written the same way, so the next category's cards are the same cards when they
          take the place: nothing is made twice. data-waits tells the room to throw no shadow for a card that
          is not yet shown (src/atmosphere/atmosphere.ts). data-goes tells the metal that a press takes the cards
          here away, so the work for one of them waits its turn for the worker and is dropped where the card is
          gone by then (rebake, in src/metal/renderer.ts). */}
      <div className={styles.cell} aria-busy={change.lit !== category} data-goes="">
        {grids.map(({ cat, items, waits }) => (
          <section key={cat.id} className={waits ? `${styles.grid} ${styles.made}` : styles.grid} aria-labelledby={waits ? undefined : 'work-shown'} inert={waits} data-waits={waits ? '' : undefined} data-shades="">
            {!waits && <h2 id="work-shown" className="visually-hidden">{cat.name}</h2>}
            {/* beside: on a phone held sideways the card lies on its side, so one is whole on the screen (WorkCard). */}
            {items.map((item, index) => (
              <WorkCard key={item.slug} item={item} beside
                lazyPhoto={cat.kind === 'pick' && index >= FIRST ? (firstOnly ? 'hold' : 'near') : undefined} />
            ))}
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
