'use client';

import { Fragment, useEffect, useRef, useState, type CSSProperties } from 'react';
import { hero } from '../../content/hero';
import { BOARD, CITY, CX, FIT, LAG, SKY, WORDS, WORK, WORLD } from '../../hero/board';
import type { HeroStage } from '../../hero/stage';
import { HOST, isDrawn, isNewLook } from '../../pieces/world/layout';
import { LOADING } from '../../pieces/world/part';
import { pictured, webgl } from '../../world/device';
import { loading } from '../../world/loading';
import { MetalButton } from '../MetalButton';
import { PieceView } from '../PieceView';
import type { Adrift } from '../../config/debris';
import { Drift } from '../Drift';
import { follow } from '../passing';
import { Still, waitForWorld } from '../Still';
import { STILLS } from '../../config/stills';
import { LoaderLine, Preloader, opens } from '../Preloader';
import type { Hub } from '../../whole/hub';
import { Shell } from './Shell';
import styles from './HeroLab.module.css';

const u = (n: number) => `calc(var(--u) * ${Number(n.toFixed(2))})`;


// The hero, built for real (BRIEF.md, Settled, "The hero, the city at rest"). The page only lays things out: his
// words a third of the way down the screen, and under them the world on the center line: at rest the spire and
// the crown of the dome, with its torn edge, its core and what broke away under the foot of the screen. Work's bar
// is under all of it, and on this page is a stand in. The world is the piece in src/pieces/world, at whatever
// stage its parts have reached. The stream plans its route from where these are (src/stream/route-hero.ts): out
// of the core's underside and down to the bar.
// Where the live world is too much for a device to hold (pictured in src/world/device.ts) it is its pictures
// (src/hero/picture/), which the stage is told of as it tells the live world.
// His name is the preloader's name, and at the lift the page arrives round it (src/components/Preloader.tsx).
// The night sky (src/hero/sky) is behind everything, and draws the glow behind the world. ?ui=0 hides the label.
// On a page with more sections than this one (hub), it hands the hub its plan, the hub mounts the one stream, and
// the stream runs on from the core into Work.
// What hangs round the stream's fall under the world's picture on a narrow screen (src/components/Drift.tsx): clear
// of the fall itself, which is the middle of the box. Each goes by at a pace of its own as the page scrolls, the
// nearest a quarter faster than the page and the farthest a fifth slower, so the field has depth.
const FALL: Adrift[] = [
  { rock: 'slab', x: 0.2, y: 0.16, w: 0.19, turn: -12, far: 0.2, pace: 1.25 },
  { rock: 'block', x: 0.81, y: 0.3, w: 0.14, turn: 18, far: 0.35, pace: 1.12 },
  { rock: 'wedge', x: 0.31, y: 0.52, w: 0.085, turn: 26, far: 0.5, pace: 0.98 },
  { rock: 'tooth', x: 0.68, y: 0.63, w: 0.06, turn: -8, far: 0.6, pace: 0.89 },
  { rock: 'chip', x: 0.13, y: 0.78, w: 0.075, turn: 10, far: 0.55, flip: true, pace: 0.94 },
  { rock: 'flake', x: 0.87, y: 0.84, w: 0.065, turn: -30, far: 0.7, pace: 0.8 },
];

// What the address asks for that lays his words out otherwise (?look=d on a short screen held sideways, and
// ?words=third): the server cannot know it, so the page arrives without it, and these few words put it on before
// anything is drawn. They say what the component says when it wakes. His name is on the screen before the page's
// own scripts have run (src/components/Preloader.tsx), and laid out when they did it was seen to move. They are
// written as src/components/Still.tsx writes its own, and a page made in the browser never runs them and needs none.
const early = `(function(s){try{var q=new URLSearchParams(location.search),b=s.parentNode.parentNode;if(q.get('words')==='third')b.setAttribute('data-words','third');if(q.get('look')!=='was'&&q.get('short')!=='0')b.parentNode.setAttribute('data-short','')}catch(e){}})(document.currentScript)`;

// His paragraph, a sentence to a span. On a desktop each sentence takes a line of its own (his word of Dec 8:
// "three lines, with one sentence on each"), which the style sheet does; on a narrower screen the spans run on as
// one paragraph. Each sentence keeps its full stop.
const SENTENCES = hero.lead.split('. ').map((s, i, all) => (i < all.length - 1 ? `${s}.` : s));

export function HeroLab({ hub }: { hub?: Hub }) {
  const page = useRef<HTMLElement>(null), board = useRef<HTMLDivElement>(null), city = useRef<HTMLDivElement>(null), bar = useRef<HTMLDivElement>(null);
  const sky = useRef<HTMLDivElement>(null), beside = useRef<HTMLDivElement>(null), words = useRef<HTMLElement>(null);
  const world = useRef<{ setStream(on: number, since: number, long: number): void; whole?(): boolean } | null>(null);
  const picture = useRef<HTMLDivElement>(null);
  // The pieces under a phone's hero: where the browser cannot tie their pass to the scroll, one listener does it
  // (../passing.ts). The field itself carries no script, so no other page that hangs one pays for this.
  const fall = useRef<HTMLDivElement>(null);
  useEffect(() => (fall.current ? follow(fall.current) : undefined), []);
  // Whether the world is its pictures here. Not known until the page is in a browser.
  const [flat, setFlat] = useState<boolean | null>(null);
  const [ui, setUi] = useState(!hub);
  // Whether the screen is wide enough for the layout. Narrower, the page is a plain stand in with no stream and no city.
  const [wide, setWide] = useState<boolean | null>(null);
  // ?words=third holds his words a third of the way down every screen, as they were before Nov 20 (WORDS.give).
  const [third, setThird] = useState(false);
  // In ?look=d a screen held sideways that is too short for the city (a phone, an iPad in Safari) is laid out so
  // that the city stands on its first screen (data-short, and the stylesheet's rules under it). It is that look's
  // own layout. ?short=0 turns it off, to see the page as it was beside it. Without the look the page is as it was.
  const [short, setShort] = useState(false);

  useEffect(() => {
    setUi(new URLSearchParams(location.search).get('ui') !== '0' && !hub);
    setThird(new URLSearchParams(location.search).get('words') === 'third');
    setShort(isDrawn(new URLSearchParams(location.search)) && new URLSearchParams(location.search).get('short') !== '0');
    const fits = matchMedia(`(min-width: ${BOARD.least}px)`);
    let stop: (() => void) | undefined;
    const read = () => {
      setWide(fits.matches);
      stop?.();
      if (!WORLD.shown || !loading.covered() || scrollY >= innerHeight * 1.5) return;
      const still = !fits.matches || !webgl();
      const key = still ? 'world-still' : LOADING;
      loading.begin(key, 9);
      const end = () => loading.end(key);
      const img = still && board.current?.querySelector<HTMLImageElement>('[data-still="world"] img');
      const cancel = img ? waitForWorld(img, end) : null;
      stop = () => { cancel?.(); end(); };
    };
    setFlat(pictured('world'));
    read();
    fits.addEventListener('change', read);
    return () => { fits.removeEventListener('change', read); stop?.(); loading.clear(); };
  }, []);

  useEffect(() => {
    if (!wide || !webgl() || !page.current || !board.current || !city.current || !bar.current) return;
    let made: HeroStage | null = null, gone = false;
    void import('../../hero/stage').then(({ mountHero }) => {
      if (gone) return;
      made = mountHero({ page: hub?.page() ?? page.current!, board: board.current!, city: city.current!, bar: () => (hub ? hub.workTop() : bar.current), cue: null, world: () => world.current }, hub?.hero());
    });
    return () => { gone = true; made?.dispose(); };
  }, [wide, hub]);

  useEffect(() => {
    if (!wide || !flat || !picture.current) return;
    const host = picture.current;
    let made: { setStream(on: number, since: number, long: number): void; whole(): boolean; dispose(): void } | null = null, gone = false;
    void import('../../hero/picture').then(({ mountPicture }) => {
      if (gone) return;
      made = mountPicture(host, { onProgress: (k) => loading.progress(LOADING, k), onReady: () => loading.end(LOADING) });
      world.current = made;
    });
    return () => { gone = true; if (world.current === made) world.current = null; made?.dispose(); };
  }, [wide, flat]);

  // The sky is planned from where the page has put the words and the world.
  useEffect(() => {
    if (!wide || !webgl() || !board.current || !city.current || !sky.current || !words.current) return;
    const b = board.current, c = city.current, w = words.current, host = sky.current, side = beside.current;
    let made: { replan(): void; dispose(): void } | null = null, gone = false, outline: ((across: number) => number) | null = null;
    // The glow as the look has it: in the new look whole its top is lower (SKY.deeper in ../../hero/board.ts). There
    // the stars still fade into the glow as it was (`fade`), so every star and every meteor is where it was.
    const deeper = isNewLook(new URLSearchParams(location.search)), glow = deeper ? { ...SKY.glow, ...SKY.deeper.glow } : SKY.glow;
    // On a screen short for its width the board is held narrower (FIT in ../../hero/board.ts) and the sky is not:
    // its box is the one it had, standing out past the board on each side (HeroLab.module.css). So the sky's own
    // things, its moon and its band of far stars, are set out in the unit the board would have had, as they were.
    // The ground kept clear round his words keeps the size it had too, and stands at the middle of the words as
    // they are held. What the board decides is given in the board's unit and moved in by what the box stands out:
    // the city's glow, where the sky ends and the world's outline. How tall the sky was is worked out as the page
    // worked it out, from the whole pixel the world's box began on. Where the board is not held the two units are
    // one, nothing is moved in, and the plan is the one it was.
    const plan = () => {
      const u = b.offsetWidth / BOARD.w, top = c.offsetTop, tip = top + CITY.over * u, end = tip + CITY.edge * u, line = outline;
      const wide = host.offsetWidth, was = wide / BOARD.w, spare = Math.max(0, (wide - b.offsetWidth) / 2), mid = spare + CX * u;
      const began = spare > 0 ? Math.round(parseFloat(getComputedStyle(host).height) - (CITY.over + CITY.edge + SKY.tail) * was) : top;
      return {
        w: wide, h: began + CITY.over * was + CITY.edge * was + SKY.tail * was, u: was,
        words: { x: mid, y: w.offsetTop + (WORDS.tall / 2) * u, rx: SKY.clear.rx * was, ry: SKY.clear.ry * was },
        glow: { x: mid, y: tip + (CITY.pole + glow.down) * u, rx: glow.rx * u, ry: glow.ry * u, strength: 1 },
        ...(deeper ? { fade: { x: mid, y: tip + (CITY.pole + SKY.glow.down) * u, rx: SKY.glow.rx * u, ry: SKY.glow.ry * u } } : {}),
        moon: { x: SKY.moon.x * was, y: SKY.moon.y * was, r: SKY.moon.r * was, with: 'none' as const },
        band: { x: SKY.band.x * was, y: SKY.band.y * was, rx: SKY.band.rx * was, ry: SKY.band.ry * was, turn: SKY.band.turn },
        end,
        ...(line ? { land: (x: number) => top + line((x - mid) / u) * u } : {}),
      };
    };
    // The deep sky keeps clear of the world's outline, which is worked out from the world's own plan. If the outline
    // does not load, the sky is mounted without one.
    void import('../../hero/sky').then(({ mountSky, isDeep }) => {
      const mount = () => { if (!gone) made = mountSky(host, plan, side); };
      if (!isDeep(new URLSearchParams(location.search))) return mount();
      void import('../../pieces/world/skyline').then(({ skyline }) => { outline = skyline; }, () => {}).then(mount);
    });
    // The sky is planned again when the board changes size, and when the sky's own box does: on a screen short for
    // its width a window made wider leaves the board as it is.
    const watch = new ResizeObserver(() => made?.replan());
    watch.observe(b);
    watch.observe(host);
    return () => { gone = true; watch.disconnect(); made?.dispose(); };
  }, [wide]);

  // On a screen that is short for its width the board is held narrower than the screen (FIT in src/hero/board.ts).
  // The page and the board carry a mark for it, data-fit, on every screen: the stylesheet's rules stand under it,
  // and the world's core reads the board's width by it (src/pieces/world/parts/core/root.ts).
  const fit = { '--fit': FIT.k, '--fit-least': `${FIT.least}px`, '--fit-keep': 1 - FIT.most } as CSSProperties;
  const vars = {
    '--words-tall': WORDS.tall, '--words-least': WORDS.least, '--words-third': WORDS.third, '--words-rise': WORDS.rise, '--words-gap': WORDS.gap, '--words-give': WORDS.give,
    '--city-tall': CITY.tall, '--city-over': CITY.over, '--city-pole': CITY.pole, '--city-show': CITY.show, '--city-edge': CITY.edge, '--city-low': CITY.low, '--work-under': WORK.under, '--work-tail': WORK.tail,
    '--sky-tail': SKY.tail, '--sky-lag': LAG.sky,
  } as CSSProperties;

  return (
    <Shell ref={page} className={styles.page} data-embed={hub ? '' : undefined} data-short={short ? '' : undefined} data-fit="" style={fit} suppressHydrationWarning>
      <Preloader name={hero.name} word={hero.loading} />
      {ui && (
        <div className={styles.head}>
          <p className={styles.label}>Study 30 · The hero</p>
        </div>
      )}
      <div ref={board} className={styles.board} style={vars} data-words={third ? 'third' : undefined} data-fit="" data-lag={LAG.sky > 0 ? '' : undefined} suppressHydrationWarning>
        <span hidden dangerouslySetInnerHTML={{ __html: `<script>${early}</script>` }} />
        {/* The field's stars beside the board on a screen wider than it, under the sky (src/hero/sky/sides.ts). */}
        <div ref={beside} className={styles.beside} aria-hidden="true" />
        <div ref={sky} className={styles.sky} aria-hidden="true" />
        <Still name="sky" className={styles.night} />
        <div ref={city} className={`${styles.city} ${opens.city}`} style={{ width: u(HOST.wide) }}>
          {wide && WORLD.shown && flat === false && <PieceView name={WORLD.piece} early="quiet" className={styles.piece} onPiece={(p) => { world.current = p as unknown as { setStream(on: number, since: number, long: number): void; whole?(): boolean } | null; }} />}
          {wide && WORLD.shown && flat && <div ref={picture} className={styles.piece} data-part="world-picture" />}
        </div>
        {/* His words open with the preloader (src/components/Preloader.tsx): his name is its name, the preloader's
            line stands under it inside the heading until the lift, and the rest are not seen until then. At the
            lift they stand where the page has them, and the ground's giving way uncovers them. */}
        <header ref={words} className={`${styles.words} ${opens.words}`} style={{ width: u(WORDS.w) }}>
          <p className={`${styles.role} ${opens.late}`}>{hero.role}</p>
          <h1 className={`${styles.name} ${opens.name}`}>{hero.name}<LoaderLine word={hero.loading} /></h1>
          <p className={`${styles.lead} ${opens.late}`}>{SENTENCES.map((s, i) => <Fragment key={s}>{i > 0 && ' '}<span>{s}</span></Fragment>)}</p>
          <div className={styles.buttons}>
            <MetalButton label={hero.work.label} href={hero.work.href} className={`${styles.button} ${opens.late}`} />
            <MetalButton label={hero.resume.label} variant="accent" href={hero.resume.href} download className={`${styles.button} ${opens.late}`} />
          </div>
        </header>
        {/* The world as one picture, under his words, on a screen too narrow for the live world. */}
        <Still name="world" className={`${styles.still} ${opens.city}`} style={{ '--still-x': STILLS.world.keep.x, '--still-w': STILLS.world.keep.w } as CSSProperties} />
        {/* And under the picture, where its own stream falls on into Work, a few of the planet's pieces that move:
            the picture cannot. */}
        <Drift ref={fall} field={FALL} className={styles.fall} />
        <div ref={bar} id={hub ? undefined : 'work'} className={styles.bar} style={{ width: u(WORK.bar) }} aria-hidden="true">
          <span>Work begins here</span>
        </div>
      </div>
    </Shell>
  );
}
