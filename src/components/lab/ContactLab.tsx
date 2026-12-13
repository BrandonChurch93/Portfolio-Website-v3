'use client';

import { useEffect, useId, useLayoutEffect, useRef, useState, type CSSProperties } from 'react';
import { FIRE } from '../../config/ridge';
import { BOARD, CONTACT, PAD, PAD_FAR } from '../../contact/board';
import type { ContactStage } from '../../contact/stage';
import { contact } from '../../content/contact';
import type { PadPiece } from '../../pieces/pad/index';
import { handheld, webgl } from '../../world/device';
import type { Piece } from '../../world/piece';
import { ContactForm } from '../ContactForm';
import { PieceView } from '../PieceView';
import { Ridge } from '../Ridge';
import type { Hub } from '../../whole/hub';
import { Shell } from './Shell';
import { Still, kept } from '../Still';
import styles from './ContactLab.module.css';

// The pad is mounted from this many screens away, so it is not being built as the stream reaches it.
const REACH = 5;
const u = (n: number) => `calc(var(--u) * ${Number(n.toFixed(2))})`;
const P = CONTACT.plate;
// The pad's box on the board: its left edge, its width and its foot in the board's units, and how much shorter
// than the board's own it is (ContactLab.module.css, .pad).
const host = (at: { l: number; w: number; b: number; trim?: number }) => ({ left: u(at.l), width: u(at.w), '--foot': at.b, '--trim': at.trim }) as CSSProperties;
// Where the pad's picture stands, where there is no WebGL for the live pad.
const PAD_STILL = kept('pad');
// On Contact's own page: the longest the making of the live pad waits for the page to be idle, in milliseconds,
// once the page has been drawn with the pad's picture in it.
const WAKE_MS = 1200;
// And the longest the live pad is lit as its picture is, in milliseconds, where the picture's going is not heard:
// the stylesheet cuts the picture 600 after the pad begins to come (ContactLab.module.css, data-alone).
const LIT_MS = 2500;

// Contact, built for real (BRIEF.md, Settled, "Contact, the first build"). The page only lays things out: the
// title, the one plate that holds everything, the launch pad (src/pieces/pad) and a plain footer. The stream plans
// its route from where they are (src/stream/route-contact.ts), and what its landing sets going is in
// src/contact/stage.ts: the plate woken by its band, the stone lit from its rim in, the rocket launched.
// The plate is one of the cards' family, asleep as the same blank. Its words and its form are in the page, over it,
// so they are always there for a screen reader. The words are stand ins and his to write. The plate with all that is
// on it is a part of its own (src/components/ContactForm.tsx), so that another page can stand the same form: this
// page says only where it stands.
// ?wake=0.45 holds the plate's band that far across, and ?ui=0 hides the label.
// On a page with more sections than this one (hub), it hands the hub its plan and the hub mounts the one stream.
// alone: the page Contact has to itself (number 175 of the review of Nov 28, src/components/ContactPage.tsx). It
// is first the page a browser with no WebGL is shown, with the lit plate: the title and the form are there to use
// at once, over the pad's kept picture. Nothing of the 3D is asked for until that page stands whole on the screen
// and is idle: only then are the pad and the stage made (armed), and the live pad takes its picture's place,
// standing as the picture has it (ContactLab.module.css, data-alone). The title is the page's own heading there.
// Off on the home page, where nothing of this runs.
export function ContactLab({ hub, alone }: { hub?: Hub; alone?: boolean }) {
  const id = useId().replace(/:/g, '');
  const page = useRef<HTMLElement>(null), board = useRef<HTMLDivElement>(null), section = useRef<HTMLElement>(null);
  const pad = useRef<PadPiece | null>(null);
  // The night ridge's block (src/components/Ridge.tsx): the stage says how clear it is, and it is marked while
  // the launch's fire lights its rock.
  const ridge = useRef<HTMLDivElement>(null);
  // Alone: what is listening for the pad's picture to have gone, to be let go.
  const lit = useRef<(() => void) | null>(null);
  const [ui, setUi] = useState(!hub);
  // Whether the screen is wide enough for the layout. Narrower, the page is one column: the plate in plain paint,
  // and the pad under it, live, with the stream falling beside the plate onto its stone.
  const [wide, setWide] = useState<boolean | null>(null);
  // Whether the night ridge stands here: the shelf of rock the pad stands on, with the far ridges and the sky
  // behind it (src/components/Ridge.tsx, src/config/ridge.ts). Only on this board, for a computer with a fine
  // pointer that draws the live pad: not on Contact's own page, and not on a tablet or a phone, whichever way it
  // is held. The pad's box says so (data-far): 'on' while the board is wide, and 'off' while it is not, where
  // nothing of the ridge is drawn or asked for. While it is on, the pad stands smaller and higher, on the shelf
  // and with the shelf's own face under it (FAR in src/contact/board.ts): its box is laid for that, the pad draws
  // no floor of its own (src/pieces/pad/index.ts), and the stage places the stream's landing by that box
  // (src/contact/stage.ts).
  const [far, setFar] = useState(false);
  const [live, setLive] = useState(false);
  // Alone: whether the pad and the stage may be made yet.
  const [armed, setArmed] = useState(false);

  useEffect(() => {
    setUi(new URLSearchParams(location.search).get('ui') !== '0' && !hub);
    const fits = matchMedia(`(min-width: ${BOARD.least}px)`), read = () => setWide(fits.matches);
    setFar(!alone && !handheld() && matchMedia('(pointer: fine)').matches && webgl());
    read();
    fits.addEventListener('change', read);
    return () => fits.removeEventListener('change', read);
  }, []);

  // Alone: the pad and the stage wait for the page. The picture has come (or has failed, and is not waited for).
  // Every plate on the screen is lit, or plain where it could not be: the section's plate and its three buttons,
  // whose words are not drawn until they are (src/components/Plate.tsx says which on each). Two frames have been
  // drawn since, so the page stands on the screen whole, with its form. And the page is idle, or WAKE_MS have gone
  // by. A browser with no word for idle goes on at once.
  useEffect(() => {
    if (!alone || armed || wide === null || !webgl()) return;
    const here = section.current;
    const picture = here?.querySelector<HTMLImageElement>('[data-part="still"] img') ?? null;
    let frame = 0, idle = 0, timer = 0, gone = false, begun = false;
    const arm = () => { if (!gone) setArmed(true); };
    const unlit = () => !!here && [...here.querySelectorAll('[data-finish][data-state="loading"]')].some((p) => {
      const r = p.getBoundingClientRect();
      return r.width > 0 && r.bottom > 0 && r.top < innerHeight;
    });
    const stands = () => {
      if (begun || gone || (picture && !picture.complete) || unlit()) return;
      begun = true;
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          if (typeof requestIdleCallback === 'function') idle = requestIdleCallback(arm, { timeout: WAKE_MS });
          else timer = window.setTimeout(arm, 0);
        });
      });
    };
    const lit = new MutationObserver(stands);
    if (here) lit.observe(here, { subtree: true, attributes: true, attributeFilter: ['data-state'] });
    picture?.addEventListener('load', stands);
    picture?.addEventListener('error', stands);
    stands();
    return () => {
      gone = true;
      lit.disconnect();
      cancelAnimationFrame(frame);
      if (idle) cancelIdleCallback(idle);
      clearTimeout(timer);
      picture?.removeEventListener('load', stands);
      picture?.removeEventListener('error', stands);
    };
  }, [alone, armed, wide]);

  useEffect(() => {
    if (wide === null || (alone && !armed) || !webgl() || !page.current || !board.current || !section.current) return;
    let made: ContactStage | null = null, gone = false;
    void import('../../contact/stage').then(({ mountContact }) => {
      if (gone) return;
      made = mountContact({ page: hub?.page() ?? page.current!, board: board.current!, contact: section.current!, pad: () => pad.current, ridge: () => ridge.current }, hub?.contact(section.current!));
    });
    return () => { gone = true; made?.dispose(); };
  }, [wide, hub, alone, armed]);

  // On the home page the site's foot stands under the pad, and the stone's near edge hangs over the foot's top
  // rule. While the live pad stands, that foot carries a mark, and its stylesheet cuts the rule and the cursor's
  // light on it where the stone is (SiteFoot.module.css, data-stone). The mark is on the foot itself: read from
  // this board with :has(), it cost the page more style work at every move of the lamp. It is written here and
  // nowhere else, in the frame the board's own mark (data-live) changes, and it goes with the pad and with the
  // page. Not alone: the foot of Contact's own page is a signature, and its rule is not this board's. And not
  // where the night ridge stands: the stone is higher there and nowhere near the rule, and the rock under it has
  // gone into the dark well over the rule (EDGE in src/config/ridge.ts), so the rule is whole.
  useLayoutEffect(() => {
    if (!live || alone || (far && wide)) return;
    const foot = document.querySelector<HTMLElement>('footer[data-here="home"]');
    if (!foot) return;
    foot.dataset.stone = '';
    return () => { delete foot.dataset.stone; };
  }, [live, alone, far, wide]);

  // Alone, the pad stands as its picture has it from its first frame: the stone lit, the rocket on its table, what
  // broke away where the picture has it, and lit from where the picture is lit from. It is lit so until the
  // picture has gone (the stylesheet cuts it once the pad is whole over it, and says when it has), and then its light goes to the page's
  // lamp. No stream falls on this page, so the pad is told of none, as the picture's pad was told of none: the
  // stage says one is on the stone wherever none runs, for the home page, which draws it standing there
  // (src/contact/stage.ts), and here that word is not passed on.
  // The rock's light is the launch's alone (FIRE in src/config/ridge.ts). The stage tells the pad how far into the
  // launch it is at every frame (src/contact/stage.ts): that is passed on as it was told, and the ridge's block
  // is marked only when its light changes. It is lit while the engine burns near the stone and the launch runs
  // forward. A frame in which the launch has not moved keeps the way it was going: a screen that draws more often
  // than the stream steps has such frames, and one of them is no turn. Where the stream does not run the launch
  // never begins, and the rock is never lit.
  const watched = (own: PadPiece): PadPiece => {
    let was = 0, up = false, on = false, at: HTMLElement | null = null;
    return Object.assign(Object.create(own) as PadPiece, {
      setLaunch: (age: number) => {
        own.setLaunch(age);
        if (age !== was) up = age > was;
        was = age;
        const el = ridge.current, burns = up && age > FIRE.from && age < FIRE.to;
        if (burns !== on || el !== at) { on = burns; at = el; el?.toggleAttribute('data-fire', burns); }
      },
    });
  };
  const made = (p: Piece | null) => {
    const own = p as PadPiece | null;
    lit.current?.();
    if (alone && own) {
      own.setFill(1);
      own.setLaunch(0);
      own.fromStill();
      pad.current = Object.assign(Object.create(own) as PadPiece, { setStream: () => undefined });
      const picture = section.current?.querySelector('[data-part="still"]') ?? null;
      const gone = (e: Event) => { if (e.target === picture && (e as TransitionEvent).propertyName === 'visibility') go(); };
      const go = () => { lit.current?.(); own.toLamp(); };
      const late = window.setTimeout(go, LIT_MS);
      picture?.addEventListener('transitionend', gone);
      lit.current = () => { lit.current = null; clearTimeout(late); picture?.removeEventListener('transitionend', gone); };
    } else pad.current = own && watched(own);
    setLive(!!p);
  };
  const Title = alone ? 'h1' : 'h2';

  return (
    <Shell ref={page} className={styles.page} data-wide={wide ?? undefined} data-embed={hub ? '' : undefined} data-alone={alone ? '' : undefined}>
      {/* The night ridge (src/components/Ridge.tsx): built with the live pad on the home page's wide board, and
          laid before the board, so that everything on the board is drawn over it. */}
      {far && wide && live && <Ridge root={ridge} contact={section} />}
      {ui && (
        <div className={styles.head}>
          <p className={styles.label}>Study 28 · Contact</p>
          <p className={styles.note}>Scroll. The stream falls to the stone, the plate wakes, the stone lights from its rim in, and the rocket goes. The hero, the navigation and the footer&rsquo;s design are not here yet, and the words are stand ins.</p>
        </div>
      )}
      <div ref={board} className={styles.board} data-live={live || undefined}>
        <section ref={section} id="contact" className={styles.contact} aria-labelledby={`${id}-title`} style={{ height: u(CONTACT.h) }}>
          <div className={styles.pad} data-part="pad" data-far={far && wide !== null ? (wide ? 'on' : 'off') : undefined} style={host(far && wide ? PAD_FAR : PAD)}>
            {wide !== null && (!alone || armed) && <PieceView name="pad" reach={REACH} early={alone ? 'quiet' : true} className={styles.piece} onPiece={made} />}
          </div>
          <Title id={`${id}-title`} className={styles.title} data-part="title" style={{ left: u(CONTACT.title.l), top: u(CONTACT.title.t), fontSize: u(CONTACT.title.size) }}>{contact.title}</Title>
          <ContactForm className={styles.plate} style={{ left: u(P.l), top: u(P.t) }} metal={!!wide} awake={alone} />
          <Still name="pad" below={!alone} shown={alone} className={styles.still} style={{ '--still-x': PAD.l + PAD.w / 2 + PAD_STILL.x, '--still-y': PAD.b - PAD_STILL.tall + PAD_STILL.y, '--still-w': PAD_STILL.w } as CSSProperties} />
        </section>
        {/* On the whole page the site's own foot stands under the page (SiteFoot). Alone, this page keeps a plain one. */}
        {!hub && (
          <footer className={styles.foot} style={{ height: u(CONTACT.foot) }}>
            <p>{contact.foot.line} · © {new Date().getFullYear()}</p>
            <ul>
              {contact.foot.links.filter((l) => !('held' in l)).map((l) => <li key={l.label}><a href={l.href} target={l.href.startsWith('http') ? '_blank' : undefined} rel={l.href.startsWith('http') ? 'noopener noreferrer' : undefined}>{l.label}</a></li>)}
            </ul>
          </footer>
        )}
      </div>
    </Shell>
  );
}
