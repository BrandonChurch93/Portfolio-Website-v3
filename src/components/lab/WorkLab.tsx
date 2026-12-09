'use client';

import { useEffect, useRef, useState, type CSSProperties } from 'react';
import { ALL_WORK, categories, standIns } from '../../content/work';
import { CARD, cardPicture } from '../../metal/mask';
import { STREAM } from '../../stream/config';
import { mountStream } from '../../stream/stream';
import { mountSwap, type Swap } from '../../stream/surge';
import type { Hub } from '../../whole/hub';
import { keptIn, keptOut } from './kept';
import { Shell } from './Shell';
import { MetalButton } from '../MetalButton';
import { CARD_LOOK, PICTURE_ASPECT, WorkCard } from '../WorkCard';
import styles from './WorkLab.module.css';

const ROWS = [0, 1];
// What a card's back is told of the card: how many of its own units wide it is, its corners, and how far down it
// the foot of its picture's glass is. The light that crosses it at a change of category is drawn to them
// (WorkLab.module.css).
const HOLD = { '--card-w': CARD.width, '--radius': CARD.radius, '--glass-foot': cardPicture({ aspect: PICTURE_ASPECT, edge: CARD_LOOK.edge }) - CARD.bezel } as CSSProperties;
// What the cards' grid is told of the band of light (src/stream/config.ts): how many times its landing pace it sets
// out at, how far across a card it has come when it has slowed to that pace, and how far it goes at that pace in
// one frame of a screen that draws 60 a second, in the card's units. The light's falloff is drawn out by them
// (WorkLab.module.css). LANDING is the landing pace, in crossings for the whole of the band's time.
const [LONG, QUICK, SETTLE, , LATE] = STREAM.change.band;
const LANDING = 1 / (SETTLE * (QUICK + 1) / 2 + 1 - SETTLE);
const PACE = { '--quick': QUICK, '--slowed': Number((LANDING * SETTLE * (QUICK + 1) / 2).toFixed(4)), '--step': Number((LANDING / 60 / (LONG - LATE) * CARD.width).toFixed(4)) } as CSSProperties;
// The category this page's entry in the browser's history holds (./kept.ts), by its place on the bar, and the first
// where it holds none. And the entry written when another is picked: one that already says so is left as it is. A
// browser that refuses either keeps nothing, and Back shows the first category as it did.
const left = (): number => { try { return keptIn(history.state, categories); } catch { return 0; } };
const keep = (index: number): void => {
  try {
    if (left() === index) return;
    const state = keptOut(history.state, index ? categories[index].name : null);
    if (state) history.replaceState(state, '');
  } catch { /* nothing is kept */ }
};

// The stream through the Work section, on a page of its own: the title, the category bar, four project cards in two
// rows, a sun stone beside each side, a rail under the grid with a finial on each outer end, and the button. The
// stream plans its route from where these are on the page, draws the stones and the rail itself, and lays its light
// on the cards.
// The category bar works. Every category's cards are on the page, one set over another in each row, and only one
// set shows. Picking a category knocks the bar and changes every card at once, each in its place: the stream
// strikes where it stands on the bar, the cards, the stones and the rail, and from the strike a band of light
// crosses each card and prints the new one (src/stream/surge.ts, which also keeps the surge that ran down the
// stream before, and says how to send it again).
// Each card stands in a holder for that: the holder cuts the card at the band, a back keeps the card where it is
// while the holder moves, and the light is a span beside the card. Which side a band sets out from goes by the
// card's place in its row, the first from the left and the second from the right, which is the side its stream is
// on. In one column the cards go by turns.
// A card the stream is not on is asleep: a blank, an engine turned dial with none of the card on it (src/metal/dial.ts).
// A band of light crosses it to wake it when the stream strikes it, and runs back when the stream draws back above it
// (src/metal/wake.ts). A row the stream is not on does nothing when a category is picked. All of that only with the
// blanks on (BLANKS in src/config/site.ts, or ?blanks=1): off, every card shows from the start, and a card the stream
// is not on changes with the others and is not struck.
// The bar shows each category that holds a project, and every card is a real project (BAR in
// src/content/work.ts). A project may stand in more than one category, and so be on the page more than once, in
// one set of cards at a time. A category may hold fewer than four: its last places stand empty, and the stream
// runs by the first category's cards there, which lie hidden in those places (WorkLab.module.css).
// The category bar's look and the button are stand ins. ?ui=0 hides the label.
// On a page with more sections than this one (hub), it lays itself out and hands the hub its things, and the hub
// mounts the one stream for all of them.
// The browser's Back, Forward and a reload show the category a visitor left, which is kept as it is picked. It is
// put back by the same pick a press on the bar makes, as the page wakes and before the stream is handed its
// things: the preloader is still over the page, no stream is there for a surge to run down, and the cards change
// as they do at any press that finds none. Where the page stands is the browser's to put back, as it was.
// A category with fewer cards than the four places is not put back, and Back shows the first as it did. The
// stream plans its route round the cards that show, and round an empty place it goes a little wider. A press
// leaves the route as it was planned before it, so a page that woke with such a category showing would have
// another route than the press gave.
// Only a page with the hub keeps a category: that is the page the preloader is over. This section on a page of
// its own has none, and is as it was.
// under says the hero stands over it there, so it keeps only the room the stream needs to fall from the city.
export function WorkLab({ hub, under }: { hub?: Hub; under?: boolean }) {
  const page = useRef<HTMLElement>(null);
  const title = useRef<HTMLHeadingElement>(null);
  const bar = useRef<HTMLDivElement>(null);
  const grid = useRef<HTMLDivElement>(null);
  const rail = useRef<HTMLDivElement>(null);
  const button = useRef<HTMLDivElement>(null);
  const swap = useRef<Swap | null>(null);
  const [ui, setUi] = useState(!hub);
  const [category, setCategory] = useState(0);

  useEffect(() => {
    const asked = new URLSearchParams(location.search);
    setUi(asked.get('ui') !== '0' && !hub);
    if (!page.current || !title.current || !bar.current || !grid.current || !rail.current || !button.current) return;
    const all = (what: string, within: Element = grid.current!) => [...within.querySelectorAll<HTMLElement>(what)];
    const rows = all('[data-part="row"]'), layers = rows.map((row) => all('[data-part="layer"]', row));
    const sets = categories.map((_, cat) => rows.flatMap((_row, r) => all('article', layers[r][cat])));
    const cards = mountSwap({ bar: bar.current, rows, layers, cards: sets });
    swap.current = cards;
    const was = hub ? left() : 0;
    if (was && categories[was].items.length >= ROWS.length * 2) pick(was);
    const parts = { title: title.current, work: { bar: bar.current, rows, sets, swap: cards, posts: all('[data-part="stone"]'), rail: rail.current, button: button.current } };
    const mounted = hub ? hub.work(parts) : mountStream(page.current, parts).dispose;
    return () => { swap.current = null; mounted(); cards.dispose(); };
  }, [hub]);

  const pick = (index: number) => {
    setCategory(index);
    swap.current?.press(index);
    if (hub) keep(index);
  };

  return (
    <Shell ref={page} className={styles.page} data-embed={hub ? (under ? 'under' : '') : undefined}>
      {ui && (
        <header className={styles.head}>
          <p className={styles.label}>Study 10 · the stream through Work</p>
          <h1 className={styles.name}>Pick a category</h1>
          <p className={styles.note}>Every card is a real project, and a project may stand in more than one category. The category bar&rsquo;s look and the button are stand ins.</p>
        </header>
      )}
      <section id="work" className={styles.section} aria-labelledby="work-title">
        <h2 ref={title} id="work-title" className={styles.title}>Work</h2>
        <div ref={bar} className={styles.bar} role="group" aria-label="Categories">
          {categories.map((cat, index) => (
            <button key={cat.name} type="button" className={styles.category} aria-pressed={category === index} onClick={() => pick(index)}><span className={styles.word}>{cat.name}</span></button>
          ))}
        </div>
        <p className="visually-hidden" role="status">Showing {categories[category].name}{standIns(categories[category].items) ? `, ${standIns(categories[category].items)} stand in cards` : ''}</p>
        <div ref={grid} className={styles.grid} data-shades="" style={PACE}>
          {ROWS.map((row) => (
            <div key={row} className={styles.row} data-part="row">
              {categories.map((cat, index) => (
                <div key={cat.name} className={styles.layer} data-part="layer" data-current={index === 0}>
                  {cat.items.slice(row * 2, row * 2 + 2).map((item, at) => (
                    <div key={item.slug} className={styles.cut} data-part="cut" data-from={at ? 'right' : 'left'}>
                      <div className={styles.back} data-part="back" style={HOLD}>
                        <WorkCard item={item} beside />
                        <span className={styles.glow} data-part="glow" aria-hidden="true" />
                      </div>
                    </div>
                  ))}
                </div>
              ))}
              {row === 0 && <span className={styles.stone} data-part="stone" data-side="left" aria-hidden="true" />}
              {row === 0 && <span className={styles.stone} data-part="stone" data-side="right" aria-hidden="true" />}
            </div>
          ))}
        </div>
        <div className={styles.foot}>
          <div ref={rail} className={styles.rail} aria-hidden="true" />
          <div ref={button} className={styles.button}>
            <MetalButton label="View all work" variant="primary" href={ALL_WORK} />
          </div>
        </div>
      </section>
    </Shell>
  );
}
