'use client';

import { useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { Look } from '../atmosphere/atmosphere';
import { useRoom } from '../atmosphere/useRoom';
import { HOME } from '../config/site';
import { allWork, PHOTOGRAPHY_LINKED, PHOTOGRAPHY_PAGE, photography } from '../content/site-pages';
import { catalog, standIns } from '../content/work';
import { clock } from '../world/clock';
import { handheld } from '../world/device';

// A count with its word, or nothing where there are none: "1 project", "5 stand ins".
const said = (n: number, one: string, many: string): string => (n ? `${n} ${n === 1 ? one : many}` : '');
import { Carried } from './ending';
import { MetalButton } from './MetalButton';
import { SiteFoot } from './SiteFoot';
import { MAIN, SiteNav } from './SiteNav';
import { WorkCard } from './WorkCard';
import styles from './AllWork.module.css';

// How long the old cards are kept for the new ones at most, in ms: a slow line never holds a visitor on them.
const HOLD = 2000;
// How far past the screen a card still counts as near it, in px: the plates' own margin (src/metal/renderer.ts).
const NEAR = 300;

// The page of all his work (BRIEF.md, Open 33): the same categories as the home page, each with everything it
// holds, in two columns of the home page's own card. A project may stand in more than one category (BAR in
// src/content/work.ts). No stream runs here and no card sleeps: a visitor comes to see all of it at once. What ties
// the page to the home page is its material, the cards, the type and the cursor's light. Under the bar a category
// that is divided shows its sub categories, and picking one shows only what is under it. His photography is not on
// the bar. A small link under the closing line, near the foot, leads to the page it has to itself
// (src/app/photography/page.tsx).
// A change of category keeps the cards that show until the next category's are whole (the visual audit's 144).
// Before, the old cards went at the press and the wall stood bare while the new ones were made, then they came
// up. Now, on a desktop or a laptop, the next category is made behind the one that shows, out of sight and out
// of reach, and takes its place in one frame. A card never shows before its metal (his ruling of Nov 17): its
// words and its plate are both whole when it is shown.
// look puts a room behind the page (src/atmosphere, Study 33): a derby of three, until he has picked one.
export function AllWork({ look = null }: { look?: Look | null }) {
  const page = useRef<HTMLElement>(null);
  const [category, setCategory] = useState(0);
  // The category that was picked, while it is made behind the one that shows. None at rest.
  const [next, setNext] = useState<number | null>(null);
  const made = useRef<HTMLElement>(null);

  useRoom(page, look);

  // The sub category picked within the category, or none: everything in it.
  const [sub, setSub] = useState<string | null>(null);
  const now = catalog[category], shown = sub ? now.items.filter((i) => i.subs?.includes(sub)) : now.items, n = shown.length;
  // The last press is the one that counts: the category that shows, or one of its sub categories, takes back a
  // pick that is still being made. A press on the category that shows puts it back to all of it, as before.
  // A phone or an iPad changes as before, at the press, and nothing is made behind: for the moment of a change
  // the page holds both sets of cards, and what that costs an iPad's memory cannot be measured on a test machine
  // (scripts/mem.mjs reads Safari's engine on a Mac alone). Asked at the press, never while the page is drawn.
  const pick = (index: number) => {
    if (handheld()) { setCategory(index); setSub(null); return; }
    setNext(index === category ? null : index);
    if (index === category) setSub(null);
  };
  const pickSub = (name: string | null) => { setNext(null); setSub(name); };

  // The picked category takes the place of the one that shows when each of its cards near the screen is whole:
  // its plate made and its picture read. Never later than the first frame that starts HOLD after the press.
  useEffect(() => {
    const grid = made.current;
    if (next === null || !grid) return;
    let over = false, read = false, whole = 0, head = 0;
    const near = [...grid.querySelectorAll<HTMLElement>('article')].flatMap((el, i) => {
      const r = el.getBoundingClientRect();
      return r.top < innerHeight + NEAR && r.bottom > -NEAR ? [{ plate: el.querySelector<HTMLElement>('[data-kind="card"]'), src: catalog[next].items[i].picture.src }] : [];
    });
    void Promise.all(near.map((card) => {
      const picture = new Image();
      picture.src = card.src;
      return picture.decode().catch(() => undefined);
    })).then(() => { read = true; });
    const from = performance.now();
    // Asked at the head of every frame, and the change is made there and then (flushSync), as Viewer.tsx ends a
    // film. Left to React's own turn it waited behind the frames: where a frame took a second or more, the
    // change came eight to ten seconds after the press, limit or no limit. And made at the head of a frame it
    // is in the page before the room and the plates read the page for that frame, so no frame draws the old
    // cards' shadows under the new cards.
    const turn = () => {
      if (over) return;
      // Whole for two frames first, so a picture that was read this moment is in its card: the plates draw it
      // on their next frame.
      if (read && !near.some((card) => card.plate?.dataset.state === 'loading')) whole++;
      if (whole <= 2 && performance.now() - from < HOLD) return;
      over = true;
      flushSync(() => { setCategory(next); setSub(null); setNext(null); });
    };
    // A frame asked for from inside the clock's own frame runs ahead of the clock's next one.
    const off = clock.onFrame(() => { cancelAnimationFrame(head); head = requestAnimationFrame(turn); });
    return () => { over = true; off(); cancelAnimationFrame(head); };
  }, [next]);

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
      <div className={styles.bar} role="group" aria-label="Categories" data-stands="">
        {catalog.map((cat, index) => (
          <button key={cat.name} type="button" className={styles.category} aria-pressed={(next ?? category) === index} onClick={() => pick(index)}>{cat.name}</button>
        ))}
      </div>
      {now.subs && (
        <div className={styles.subs} role="group" aria-label={`${now.name}, ${allWork.subs}`}>
          {[null, ...now.subs].map((name) => (
            <button key={name ?? 'all'} type="button" className={styles.sub} aria-pressed={sub === name} onClick={() => pickSub(name)}>{name ?? allWork.all}</button>
          ))}
        </div>
      )}
      <p className={styles.count} role="status">{now.name}{sub ? ` · ${sub}` : ''} · {n ? [said(n - standIns(shown), allWork.project, allWork.projects), said(standIns(shown), allWork.standIn, allWork.standIns)].filter(Boolean).join(' · ') : `0 ${allWork.projects}`}</p>
      {/* One section for each, written the same way, so the next category's cards are the same cards when they
          take the place: nothing is made twice. data-waits tells the room to throw no shadow for a card that
          is not yet shown (src/atmosphere/atmosphere.ts). */}
      <div className={styles.cell} aria-busy={next !== null}>
        {grids.map(({ cat, items, waits }) => (
          <section key={cat.name} ref={waits ? made : undefined} className={waits ? `${styles.grid} ${styles.made}` : styles.grid} aria-labelledby={waits ? undefined : 'work-shown'} inert={waits} data-waits={waits ? '' : undefined} data-shades="">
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
