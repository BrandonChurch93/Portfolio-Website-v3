'use client';

import { useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import type { Look, Quiet } from '../atmosphere/atmosphere';
import { useRoom } from '../atmosphere/useRoom';
import type { GalleryPage, ProjectPage, StudyPage, WayOn } from '../content/projects';
import { projectPage as words } from '../content/site-pages';
import { ALL_WORK, mainLinks, type WorkItem } from '../content/work';
import { lamp } from '../lamp/lamp';
import { useCarry } from './ending';
import { Framed } from './Framed';
import { MetalButton } from './MetalButton';
import { SiteFoot } from './SiteFoot';
import { MAIN, SiteNav } from './SiteNav';
import { Viewer } from './Viewer';
import { PICTURE_ASPECT } from './WorkCard';
import { POINTER, restPicture, restSize } from './restPicture';
import styles from './ProjectView.module.css';

// A project's own page (BRIEF.md, Open 33), in two kinds.
// A case study, for software and games: its first screen is a product page's. The viewer at the left, with the
// video and every picture and the links under them, and at the right the name, one line, and the figures that
// prove it as a ruled list that fills the rest of the column, so the two sides start and end level whatever is in
// them. On a narrower screen it is one column: the name, the viewer as wide as the column, the figures in a row. Under
// that, in one column a person reads down, each part under its own heading: why he built it, what it is, how it
// works, what it is built with.
// A gallery, for a shoot and for a 3D piece: the pictures are the content, so the viewer is as wide as the page,
// with his words about it under it.
// Both end on the project before and the project after, each with its picture. No stream runs here. On a stand
// in's page a part with nothing written for it yet says so in its own place. On a real project's page such a part
// is not drawn until its words are written (projects.ts), and the thread runs on from the part before to the next.
const SHOWN = 4;
// The shape of his films, every one of them: a frame of another shape stood the film in dark bands.
const STUDY_ASPECT = 16 / 9;

// prev and next: what the way on draws of the project before and of the project after, and no more (number 416).
type Found = { page: ProjectPage; item: WorkItem; prev: WayOn | null; next: WayOn | null };

// The room behind a project's page: the wall of the page of all his work, quieter. Its raking light is on the
// viewer and has died away a screen and a half down, so his words are read on a wall that is nearly dark, and it
// takes less than half of the cursor's light. While the film plays it keeps a quarter of its light, as a room does
// for a film (his number 91). ?room=wall is the wall as All work has it and ?room=none is no room, for telling the
// three apart.
const QUIET: Quiet = { fall: 1.5, lamp: 0.45, film: 0.25 };

function Page({ children }: { children: ReactNode }) {
  const page = useRef<HTMLElement>(null);
  const [room, setRoom] = useState<{ look: Look | null; quiet: Quiet | null }>({ look: 'wall', quiet: QUIET });
  useEffect(() => {
    const asked = new URLSearchParams(location.search).get('room');
    if (asked === 'none') setRoom({ look: null, quiet: null });
    if (asked === 'wall') setRoom({ look: 'wall', quiet: null });
  }, []);
  useRoom(page, room.look, room.quiet);
  // The cursor's light on the thread, as the navigation's rule takes it (SiteNav.tsx): where the lamp stands from
  // each length of the thread, written on that length alone. Where a length stands on the page is read when the
  // page is laid out again and not in every frame.
  useEffect(() => {
    const main = page.current;
    const lengths = [...(main?.querySelectorAll<HTMLElement>('[data-thread]') ?? [])];
    if (!main || !lengths.length) return;
    let at: { x: number; y: number; h: number }[] = [], y = scrollY;
    const read = () => {
      y = scrollY;
      at = lengths.map((l) => { const r = l.getBoundingClientRect(); return { x: r.left, y: r.top + y, h: r.height }; });
    };
    const laid = new ResizeObserver(read);
    laid.observe(main);
    const scrolled = () => { y = scrollY; };
    addEventListener('scroll', scrolled, { passive: true });
    const off = lamp.subscribe((s) => lengths.forEach((l, i) => {
      const a = at[i];
      if (!a?.h) return;
      const to = `${Math.round(s.px - a.x)}px ${Math.round(s.py + y - a.y)}px`;
      if (l.style.getPropertyValue('--lamp') !== to) l.style.setProperty('--lamp', to);
    }));
    return () => { off(); laid.disconnect(); removeEventListener('scroll', scrolled); };
  }, []);
  return (
    <>
      <SiteNav here="project" />
      <main ref={page} id={MAIN} className={styles.page} data-room={room.look ?? undefined}>{children}</main>
      <SiteFoot />
    </>
  );
}

// A link's last word keeps its arrow: an arrow alone on a line is a lone word.
const lead = (label: string) => label.slice(0, label.lastIndexOf(' ') + 1);
const last = (label: string) => label.slice(label.lastIndexOf(' ') + 1);

// A project that has no page of its own on this site yet is reached from the page of all his work.
const reach = (to: WayOn) => (to.page.startsWith('/') || to.page.startsWith('http') ? to.page : ALL_WORK);
// The way on wears the card's own picture, in the card's own shape, so it is cut as the card cuts it and no worse:
// in a taller frame a wide screenshot lost a third of its width and its words were cut through.
const WAY_ASPECT = PICTURE_ASPECT;
// The part of a card's picture the card keeps in view, and how far it is cropped in (WorkItem.picture), worked out
// as the card's plate works it out (src/metal/shaders.ts, uPhotoFocus): the picture covers the window, cropped in
// by its zoom, with its focus point at the window's middle but never so far that the window runs past the picture's
// edge. shape is the picture's own width over its height, and 0 until it has loaded. Placed at the focus point by
// the browser's own rule, as it is until then, a picture that is cropped keeps another part than its card does, and
// three screenshots were cut through their words.
// A way on's picture has no wall over its edges, so where a picture names a part for that (WorkItem.picture.flat)
// the way on keeps it, as the card with no WebGL does.
const wayPart = (to: WayOn) => ({ ...to.picture, ...to.picture.flat });
const kept = (to: WayOn, shape: number): CSSProperties => {
  const part = wayPart(to), focus = part.focus ?? [0.5, 0.3], zoom = Math.max(part.zoom ?? 1, 1);
  const [x, y] = focus.map((f, i) => {
    if (!shape) return f;
    // span: how much of the picture's width (i 0) or height (i 1) the window shows. from: where that part starts.
    const span = Math.min(1, i ? shape / WAY_ASPECT : WAY_ASPECT / shape) / zoom;
    const from = Math.min(Math.max(f, span / 2), 1 - span / 2) - span / 2;
    return span < 1 ? from / (1 - span) : 0.5;
  });
  const at = `${x * 100}% ${y * 100}%`;
  return { objectPosition: at, transformOrigin: at, scale: zoom };
};

// A way on's picture. Its shape is read from the picture itself once it is here, which its cut needs.
function WayPicture({ to }: { to: WayOn }) {
  const img = useRef<HTMLImageElement>(null);
  const [shape, setShape] = useState(0);
  // The rest picture: its address once it is made, and whether the page has it ready to draw.
  const [rest, setRest] = useState<string | null>(null);
  const [rested, setRested] = useState(false);
  const read = () => {
    const i = img.current;
    if (i?.naturalWidth && i.naturalHeight) setShape(i.naturalWidth / i.naturalHeight);
  };
  // A picture that had loaded before the page woke says nothing more, so it is asked.
  useEffect(read, []);
  // The rest picture: made once the picture is here, where there is a pointer, and made again when its window has
  // changed size or the window has gone to a finer screen. While the size is still changing it waits.
  useEffect(() => {
    const i = img.current;
    if (!shape || !i) return;
    const pointer = matchMedia(POINTER), zoom = Math.max(wayPart(to).zoom ?? 1, 1);
    let wait = 0, made = false, live = true, of = '', held: string | null = null, fine: MediaQueryList | null = null;
    // The page is given the next rest picture, or none, and the one before it is let go.
    const show = (next: string | null) => {
      if (held) URL.revokeObjectURL(held);
      held = next;
      setRest(next);
      if (!next) setRested(false);
    };
    const make = async () => {
      made = true;
      if (!pointer.matches) { of = ''; show(null); return; }
      if (!i.clientWidth || !i.clientHeight) return;
      const [w, h] = restSize(i, zoom), key = `${i.currentSrc} ${w} ${h}`;
      if (key === of) return;
      of = key;
      const next = restPicture(i, w, h);
      // Where one is shown already the next is read first, so that it takes its place with nothing drawn between them.
      if (next && held) { const ready = new Image(); ready.src = next; await ready.decode().catch(() => undefined); }
      if (live && of === key) show(next);
      else if (next) URL.revokeObjectURL(next);
    };
    const later = () => { clearTimeout(wait); wait = window.setTimeout(make, made ? 160 : 0); };
    // A question about the screen's fineness answers one change only, so it is asked again after each.
    const finer = () => { later(); watch(); };
    const watch = () => {
      fine?.removeEventListener('change', finer);
      fine = matchMedia(`(resolution: ${devicePixelRatio}dppx)`);
      fine.addEventListener('change', finer);
    };
    const sized = new ResizeObserver(later);
    sized.observe(i);
    pointer.addEventListener('change', later);
    watch();
    return () => {
      live = false;
      clearTimeout(wait);
      sized.disconnect();
      pointer.removeEventListener('change', later);
      fine?.removeEventListener('change', finer);
      show(null);
    };
  }, [shape, to]);
  const cut = kept(to, shape);
  return (
    <>
      <img ref={img} src={to.picture.src} alt="" decoding="async" onLoad={read} style={cut} />
      {rest && <img className={styles.wayRest} src={rest} alt="" decoding="sync" onLoad={() => setRested(true)} style={cut} data-rested={rested || undefined} />}
    </>
  );
}

function Ways({ prev, next }: { prev: WayOn | null; next: WayOn | null }) {
  // A page opened with the address's ending keeps it on the way on (./ending.tsx).
  const keep = useCarry();
  const way = (to: WayOn | null, label: string, side: 'prev' | 'next') => to && (
    <a href={keep(reach(to))} className={styles.way} data-side={side}>
      <Framed aspect={WAY_ASPECT} className={styles.wayPicture}><WayPicture to={to} /></Framed>
      <span className={styles.wayLabel}>{side === 'prev' ? '← ' : ''}{label}{side === 'next' ? ' →' : ''}</span>
      <span className={styles.wayName}>{to.name}</span>
    </a>
  );
  if (!prev && !next) return null;
  return (
    <nav className={styles.ways} aria-label="More work">
      {way(prev, words.prev, 'prev')}
      {way(next, words.next, 'next')}
    </nav>
  );
}

// The thread: a hair of copper down the left of the reading, one length to a part, each reaching up to the part
// before it, so it runs unbroken from the rule the reading starts under to the rule over the way on. It is drawn by
// the stylesheet, on a screen wide enough for the reading to stand in the middle with room beside it.
const thread = <span className={styles.thread} data-thread="" aria-hidden="true" />;

// Names in a row with a point between them. A name is kept whole unless it is longer than the line, and its
// point stays with it, so no line begins with one.
function Items({ items }: { items: string[] }) {
  return <span className={styles.items}>{items.map((name, i) => <span key={name}><span className={styles.keep}>{name}{i < items.length - 1 && '\u00A0·'}</span>{' '}</span>)}</span>;
}

function Words({ id, name, text, blank }: { id: string; name: string; text: string[]; blank: string }) {
  return (
    <section className={styles.part} aria-labelledby={id}>
      {thread}
      <h2 id={id} className={styles.heading}>{name}</h2>
      <div className={styles.prose}>
        {text.length ? text.map((p) => <p key={p.slice(0, 24)}>{p}</p>) : <p className={styles.blank}>{blank}</p>}
      </div>
    </section>
  );
}

// What the viewer holds, said for one who cannot see it: a film, pictures, or one picture.
const held = (page: ProjectPage) => {
  const film = page.shots.some((s) => s.slot === 'video'), stills = page.shots.length - (film ? 1 : 0);
  return [film ? 'video' : '', stills > 1 ? 'pictures' : stills ? 'picture' : ''].filter(Boolean).join(' and ');
};

function Study({ page, item, prev, next }: Found & { page: StudyPage }) {
  const [all, setAll] = useState(false);
  return (
    <Page>
      <div className={styles.first}>
        <header className={styles.head}>
          <p className={styles.kind}><span>{item.kind}</span><span>{item.year}</span></p>
          <h1 className={styles.title} data-casts="">{item.name}</h1>
          <p className={styles.sub}>{page.sub}</p>
        </header>
        <div className={styles.media}>
          <Viewer
            shots={page.shots}
            aspect={STUDY_ASPECT}
            label={`${item.name}, ${held(page)}`}
            under={item.links.length > 0 ? <div className={styles.links} data-main={mainLinks(item)}>{item.links.map((l, i) => <MetalButton key={l.label} label={l.label} variant={i === 0 ? 'primary' : 'accent'} href={l.href} out={i < mainLinks(item)} />)}</div> : undefined}
          />
        </div>
        <ul className={styles.figures} style={{ '--figures': page.proved.length } as CSSProperties}>
          {page.proved.map((f) => (
            <li key={f.label}>
              <span className={styles.value}>{f.value}</span>
              {f.href ? <a href={f.href} target="_blank" rel="noopener noreferrer">{lead(f.label)}<span className={styles.keep}>{last(f.label)} ↗</span></a> : <span>{f.label}</span>}
            </li>
          ))}
        </ul>
      </div>

      {(page.why.length > 0 || item.standIn) && <Words id="why" name={words.parts.why} text={page.why} blank={words.why} />}
      <Words id="what" name={words.parts.what} text={page.what} blank="" />

      <section className={styles.part} aria-labelledby="how">
        {thread}
        <h2 id="how" className={styles.heading}>{words.parts.how}</h2>
        <ol className={styles.steps}>
          {page.how.map((s, i) => (
            <li key={s.title} hidden={!all && i >= SHOWN}>
              <span className={styles.n} aria-hidden="true">{String(i + 1).padStart(2, '0')}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </li>
          ))}
        </ol>
        {page.how.length > SHOWN && (
          <button type="button" className={styles.more} aria-expanded={all} onClick={() => setAll((v) => !v)}>{all ? words.fewer : words.more(page.how.length)}</button>
        )}
      </section>

      <section className={styles.part} aria-labelledby="built">
        {thread}
        <h2 id="built" className={styles.heading}>{words.parts.built}</h2>
        <ul className={styles.stack}>
          {page.built.map(([group, items]) => <li key={group}><span className={styles.group}>{group}</span><Items items={items} /></li>)}
        </ul>
      </section>

      <Ways prev={prev} next={next} />
    </Page>
  );
}

function Gallery({ page, item, prev, next }: Found & { page: GalleryPage }) {
  return (
    <Page>
      <header className={styles.name}>
        <p className={styles.kind}><span>{item.kind}</span><span>{item.year}</span></p>
        <h1 className={styles.title}>{item.name}</h1>
        <p className={styles.sub}>{page.sub}</p>
      </header>
      <div className={styles.wide} style={{ '--shape': page.aspect } as CSSProperties}>
        <Viewer shots={page.shots} aspect={page.aspect} rail="under" label={`${item.name}, pictures`} />
      </div>
      <Words id="note" name={words.parts.note} text={page.note} blank={words.note} />
      {page.built && (
        <section className={styles.part} aria-labelledby="built">
          {thread}
          <h2 id="built" className={styles.heading}>{words.parts.built}</h2>
          <ul className={styles.stack}>
            <li data-plain="">{page.built.standIn && <span className={styles.pill}>{words.standIn}</span>}<Items items={page.built.items} /></li>
          </ul>
        </section>
      )}
      <Ways prev={prev} next={next} />
    </Page>
  );
}

export function ProjectView(found: Found) {
  return found.page.kind === 'study' ? <Study {...found} page={found.page} /> : <Gallery {...found} page={found.page} />;
}
