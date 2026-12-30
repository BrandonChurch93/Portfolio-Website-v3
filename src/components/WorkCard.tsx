'use client';

import { useEffect, useRef, useState, type CSSProperties, type FocusEvent, type PointerEvent } from 'react';
import { PHONE_SIDE } from '../config/site';
import { pageHeight } from '../config/page-height';
import type { WorkItem } from '../content/work';
import { cardLinks } from '../content/work-links';
import { besideWindow, CARD, cardPicture, type CardBeside, type CardEdge } from '../metal/mask';
import { useCarry } from './ending';
import { Plate } from './Plate';
import styles from './WorkCard.module.css';

// The picture's window is twice as wide as it is tall: most of the screenshots are wide, and a lower window keeps the
// card, and the section, shorter.
export const PICTURE_ASPECT = 2;

// The choices the card was tried with at /lab/work-cards. CARD_LOOK is what Brandon picked.
// reveal: how the picture's own colors come back: all at once, all at once while the picture comes closer, behind a
// soft edge that crosses it, or its lights first. turn: how far the card turns under the pointer, in degrees at its
// edge. lean: whether the side under the pointer goes away from it or comes toward it. grow: the share of its size the
// card grows by while it is awake. edge: a thin bead, or a wide rim that turns in.
export interface CardLook {
  reveal: 'fade' | 'push' | 'sweep' | 'lights';
  turn: number;
  lean: 'away' | 'toward';
  grow: number;
  edge: CardEdge;
}
export const CARD_LOOK: CardLook = { reveal: 'fade', turn: 3, lean: 'away', grow: 0.015, edge: 'deep' };
const PUSH = 0.045;

interface Props {
  item: WorkItem;
  look?: CardLook;
  // Hold the card as it is under the pointer, with the pointer at this point of the card, 0 to 1. For stills.
  held?: [number, number];
  // The page it is on has room for it only with its picture beside its words on a phone held sideways, and the
  // stylesheet lays it out so there. Not asked for, it is the same card at every size of screen.
  beside?: boolean;
  className?: string;
}

// Where the pointer last was, and how many times it has moved. A page scrolled under a pointer at rest brings a card
// under it without the pointer moving at all, and that pointer was not put on the card: it does not wake a sleeping one.
const pointer = { x: NaN, y: NaN, moves: 0 };
let tracking = false;
function trackPointer(): void {
  if (tracking || typeof window === 'undefined') return;
  tracking = true;
  addEventListener('pointermove', (e) => {
    if (e.clientX === pointer.x && e.clientY === pointer.y) return;
    pointer.x = e.clientX; pointer.y = e.clientY; pointer.moves++;
  }, { capture: true, passive: true });
}

// What a finger does to the cards. at is where it tapped, in the window.
// On a phone, where nothing hovers, the cards nearest the middle of the screen are the ones that are awake.
// On anything larger no card wakes by itself: he ruled that a card there has to be tapped, or hovered by a mouse or
// a pencil. A finger wakes a card by tapping it, and the tap that wakes it does not open it. A tap on a card that
// is awake opens it, and a tap anywhere else lets it go back to rest. A finger that scrolls the page wakes nothing:
// a touch that turns into a scroll is called off, and never ends as a tap.
const touchCards = new Map<HTMLElement, (on: boolean, at?: [number, number]) => void>();
let watching = false;
// Watches each card for being shown or put away. A category shows and hides its cards one by one with no scroll,
// each on the card itself (src/stream/surge.ts). On a phone it asks again which card is nearest. On anything larger
// it lets go of a card that is put away.
let shownWatch: MutationObserver | null = null;
// On a phone: asks, on the next frame, which cards are nearest the middle of the screen (made in watchTouch). On
// anything larger no card wakes by itself and this stays empty.
let askNearest: (() => void) | null = null;
// Asked once more when a change of category on the page of all his work has come to rest (./useSwitch.ts). The
// cards ask as they come and as they go (number 299, below), and the change is still moving them then: a new
// card waits its turn out of sight or is on its way up, and one that stays is on its way to its new place. So
// the card in the middle of a phone's screen was passed over, or counted where it no longer stood, and nobody
// asked again until the page was next scrolled.
export const askWhichIsNearest = (): void => askNearest?.();
function watchTouch(): void {
  if (watching || typeof window === 'undefined') return;
  watching = true;
  if (!matchMedia('(hover: none)').matches || Math.min(screen.width, screen.height) >= PHONE_SIDE) {
    // The card whose next click only wakes it.
    let waking: HTMLElement | null = null;
    addEventListener('pointerdown', () => { waking = null; }, { capture: true, passive: true });
    addEventListener('pointerup', (e) => {
      if (e.pointerType !== 'touch') return;
      const on = e.target as Node | null;
      let card: HTMLElement | null = null;
      for (const el of touchCards.keys()) if (on && el.contains(on)) card = el;
      waking = card && card.dataset.awake !== 'true' ? card : null;
      for (const [el, set] of touchCards) if (el !== card) set(false);
      if (waking) touchCards.get(waking)!(true, [e.clientX, e.clientY]);
    }, { capture: true, passive: true });
    addEventListener('click', (e) => {
      const card = waking;
      waking = null;
      if (card && card.contains(e.target as Node)) { e.preventDefault(); e.stopPropagation(); }
    }, { capture: true });
    // A card that is put away is let go, as its plate is (setShown in src/metal/renderer.ts): a browser may not say
    // the pointer has left a thing that was hidden under it until some time after. Left awake out of sight, it would
    // keep the cards that took its place stepped back for it (number 98), and come back grown over a picture at rest.
    shownWatch = new MutationObserver((changes) => {
      for (const { target } of changes) if ((target as HTMLElement).style.visibility === 'hidden') touchCards.get(target as HTMLElement)?.(false);
    });
    return;
  }
  let queued = false;
  const pick = () => {
    queued = false;
    const height = pageHeight(), mid = height / 2;
    const away = new Map<HTMLElement, number>();
    let least = height * 0.32;
    for (const el of touchCards.keys()) {
      // A card whose category is not the one showing lies out of sight in its row, its top where the top of the
      // card that shows is. A stand in is shorter, so its middle is higher: counted, it was then the nearest, and
      // the card in sight stayed at rest until its own middle had all but reached the middle of the screen.
      if (getComputedStyle(el).visibility === 'hidden') continue;
      const r = el.getBoundingClientRect();
      const d = Math.abs(r.top + r.height / 2 - mid);
      away.set(el, d);
      if (d < least) least = d;
    }
    // Cards side by side are as near as each other, so a row wakes together.
    for (const [el, set] of touchCards) set(away.has(el) && away.get(el)! <= least + 8 && least < height * 0.32);
  };
  const ask = () => { if (!queued) { queued = true; requestAnimationFrame(pick); } };
  askNearest = ask;
  addEventListener('scroll', ask, { passive: true });
  addEventListener('resize', ask, { passive: true });
  shownWatch = new MutationObserver(ask);
  ask();
}

// A link's first word, which is all of it a narrow card has room for when its foot holds several links (`.rest` in
// the stylesheet).
const first = (label: string) => label.split(' ')[0];

// A link after the first whose name is several words (How it’s made, on a project that also plays or runs). Its
// first word alone would not say where the click goes, so a narrow card leaves it to the project's page (`.extra`).
const extra = (label: string, i: number) => i > 0 && first(label) !== label;

// A project card. Its plate is lit metal round a dark face and a picture, with a band of bronze that carries its
// facts, and its words are in the page over it.
// At rest the picture is shown in the site's metals. Under the pointer, with keyboard focus, tapped by a finger, or
// nearest the middle of a phone's screen, its own colors come back and its loop plays, the bead and the rail catch
// the light, and the card grows a little.
// It also turns in depth with the pointer, words and all, and the light on its metal turns with it.
// The whole card opens the case study, and says so at its foot. The links at its foot (View it live, Code and the
// like: `cardLinks` says which of a project's links a card shows) go elsewhere: with the pointer on one of them the
// case study's words go quiet and that link lights, so it is always plain where a click leads.
export function WorkCard({ item, look = CARD_LOOK, held, beside, className }: Props) {
  const el = useRef<HTMLElement>(null);
  const band = useRef<HTMLDivElement>(null);
  // A page opened with the address's ending keeps it on the way to the case study (./ending.tsx). The links at the
  // card's foot leave the site and are as they were.
  const keep = useCarry();
  const [hover, setHover] = useState({ on: false, x: 0, y: 0, meant: true });
  // How many times the pointer had moved when it came onto the card without moving, or -1 once it was put there.
  const came = useRef(-1);
  // What holds the card awake: a mouse or a pencil that lies on it, and the keyboard once it has come to a thing in
  // the card that shows the keyboard's ring. The card is awake while either holds it, and when one of them leaves
  // the other still holds it. Before, whichever left put the card to rest: the pointer going on put a card to rest
  // with the keyboard still on it, and the keyboard going on put one to rest under a pointer that lay on it, where
  // it stayed at rest until the pointer had left it and come back (number 267).
  const holds = useRef({ pointer: false, keys: false });
  const [stripH, setStripH] = useState(0);
  const [side, setSide] = useState<CardBeside | null>(null);
  const shape = { aspect: PICTURE_ASPECT, stripH: stripH || undefined, edge: look.edge, beside: side ?? undefined };
  const picture = cardPicture(shape);
  const description = hover.on && item.picture.loopText ? item.picture.loopText : item.picture;
  const sideKey = side?.join();
  // On its side the card may keep another part of its picture, which its window there shows less of the width of
  // (WorkItem.picture.beside). The lit card and the card with no WebGL are both handed it, and cut alike.
  const photo = side && item.picture.beside ? { ...item.picture, ...item.picture.beside } : item.picture;
  // Upright, the card with no WebGL may keep a part of its own, since it has no wall over its picture's edges
  // (WorkItem.picture.flat). The lit card is never handed it.
  const flat = side ? undefined : item.picture.flat;

  // The plate draws the band where the page laid it out: on a narrow card its words wrap and it grows, and on a
  // card whose picture is beside its words it lies under the picture and stops short of the card's far side.
  useEffect(() => {
    const b = band.current;
    if (!b) return;
    const inner = b.parentElement!;
    const read = () => {
      const end = b.offsetLeft + b.offsetWidth;
      const now: CardBeside | null = end < inner.offsetWidth * 0.75 ? [end, b.offsetTop, b.offsetHeight] : null;
      setSide((was) => (was?.join() === now?.join() ? was : now));
      const design = (inner.offsetWidth / CARD.width) * CARD.strip;
      setStripH(!now && b.offsetHeight > design + 1 ? Math.round(b.offsetHeight * 2) / 2 : 0);
    };
    read();
    const ro = new ResizeObserver(read);
    ro.observe(b);
    ro.observe(inner);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const card = el.current;
    if (!card || held) return;
    touchCards.set(card, (on, at) => {
      const r = card.getBoundingClientRect();
      // The middle of the picture, wherever the card has it.
      const [l, t, w, h] = side ? besideWindow(side, r.width, look.edge) : [0, 0, r.width, (r.width / CARD.width) * picture];
      // A tap puts the finger on the card, as a pointer is put on it. The middle of a phone's screen puts nothing there.
      setHover((was) => (was.on === on ? was : at ? { on, x: at[0] - r.left, y: at[1] - r.top, meant: true } : { on, x: l + w / 2, y: t + h / 2, meant: false }));
    });
    watchTouch();
    shownWatch?.observe(card, { attributes: true, attributeFilter: ['style'] });
    trackPointer();
    return () => { touchCards.delete(card); };
    // side is the same band while its numbers are the same.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [held, picture, sideKey, look.edge]);

  // A card that comes into the page or goes out of it with no scroll (number 299). The page of all his work changes
  // category so: it takes the old cards out and puts the new ones in, nothing scrolls and no card's own style
  // changes, so nobody asked which card was nearest, and on a phone every card stood at rest after a tap on a
  // category until the page was next scrolled. Asked here, when a card comes and when it goes, and in an effect of
  // its own: the one above runs again each time a card's band is measured, and asked from there the card awake at
  // rest could change with no card coming or going. On a page's first frame the first card has asked already (in
  // watchTouch), so this adds nothing there.
  useEffect(() => { askNearest?.(); return () => { askNearest?.(); }; }, []);

  useEffect(() => {
    const card = el.current;
    if (!card || !held) return;
    const r = card.getBoundingClientRect();
    setHover({ on: true, x: r.width * held[0], y: r.height * held[1], meant: true });
  }, [held]);

  // Each is asked of the page as well, so that neither holds a card it has left without the browser saying so (a
  // card can be put away under either): the keyboard is on the card while focus is in it, the pointer while it
  // hovers over it.
  const keyed = (card: HTMLElement) => holds.current.keys && card.contains(document.activeElement);
  const lain = (card: HTMLElement) => holds.current.pointer && card.matches(':hover');
  // Focus has left the card, or a click has taken the keyboard's place in it. A pointer that lies on the card holds
  // it as it would alone: awake, and put there or not as that pointer was.
  const unkeyed = (card: HTMLElement) => {
    holds.current.keys = false;
    const lies = lain(card), put = came.current < 0;
    setHover((h) => (!lies ? { ...h, on: false } : h.meant === put ? h : { ...h, meant: put }));
  };

  const on = held ? {} : {
    onPointerEnter: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === 'touch') return;
      holds.current.pointer = true;
      const r = e.currentTarget.getBoundingClientRect();
      // The pointer is told of here before its own move is: put on the card, it is not where it last was.
      const meant = !Number.isNaN(pointer.x) && (e.clientX !== pointer.x || e.clientY !== pointer.y);
      came.current = meant ? -1 : pointer.moves;
      // A card the keyboard is on stays one that was meant, whatever pointer the page is then scrolled under.
      setHover({ on: true, x: e.clientX - r.left, y: e.clientY - r.top, meant: meant || keyed(e.currentTarget) });
    },
    onPointerMove: (e: PointerEvent<HTMLElement>) => {
      if (came.current < 0 || came.current === pointer.moves || e.pointerType === 'touch') return;
      came.current = -1;
      const r = e.currentTarget.getBoundingClientRect();
      setHover((h) => (h.on ? { on: true, x: e.clientX - r.left, y: e.clientY - r.top, meant: true } : h));
    },
    onPointerLeave: (e: PointerEvent<HTMLElement>) => {
      if (e.pointerType === 'touch') return;
      holds.current.pointer = false;
      // The keyboard still holds it.
      if (keyed(e.currentTarget)) return;
      holds.current.keys = false;
      setHover((h) => ({ ...h, on: false }));
    },
    onFocus: (e: FocusEvent<HTMLElement>) => {
      // Focus that a click brought shows no ring and wakes nothing. Where it took the keyboard's place inside the
      // card, the keyboard has left.
      if (!(e.target as HTMLElement).matches(':focus-visible')) {
        if (holds.current.keys) unkeyed(e.currentTarget);
        return;
      }
      holds.current.keys = true;
      const r = e.currentTarget.getBoundingClientRect();
      setHover({ on: true, x: r.width / 2, y: r.height / 3, meant: true });
    },
    // The keyboard going from one thing in the card to another has not left the card.
    onBlur: (e: FocusEvent<HTMLElement>) => {
      if (!(holds.current.keys && e.currentTarget.contains(e.relatedTarget as Node | null))) unkeyed(e.currentTarget);
    },
  };

  const vars = { '--card-w': CARD.width, '--pic': picture, '--strip': CARD.strip, '--radius': CARD.radius, '--inset': CARD.edges[look.edge].pad, '--rail': CARD.bezel, '--grow': look.grow } as CSSProperties;
  const turn = ((look.turn * Math.PI) / 180) * (look.lean === 'toward' ? -1 : 1);
  const plateLook = { reveal: look.reveal === 'push' ? 'fade' as const : look.reveal, push: look.reveal === 'push' ? PUSH : 0 };
  return (
    <article ref={el} className={`${styles.card} ${className ?? ''}`} data-awake={hover.on} data-beside={beside ? '' : undefined} data-plate-area="" style={vars} {...on}>
      <div className={styles.turn}>
        <Plate finish="card" kind="card" card={shape} photo={photo} flat={flat} look={plateLook} turn={turn} pinned={!!held} hover={hover} tilt={false} className={styles.plate}>
          <span role="img" aria-label={description.alt} aria-description={description.caption} />
        </Plate>
        <div className={styles.inner}>
          <div className={styles.picture} />
          {/* --band-n: how many letters the band holds. Where the card lies on its side the stylesheet closes a long
              kind up to the band's width with it. */}
          <div ref={band} className={styles.strip} style={{ '--band-n': item.kind.length + item.year.length } as CSSProperties}>
            <span>{item.kind}</span>
            <span>{item.year}</span>
          </div>
          <div className={styles.words}>
            <div className={styles.say}>
              <h3 className={styles.title}>
                {item.page ? (
                  <a href={keep(item.page)} className={styles.open}>
                    {item.name}
                    <span className="visually-hidden">, case study</span>
                  </a>
                ) : item.name}
              </h3>
              <p className={styles.line}>{item.credit && <strong className={styles.credit}>{item.credit} </strong>}{item.line}</p>
            </div>
            <ul className={styles.tags}>
              {item.tags.map((t) => <li key={t}>{t}</li>)}
            </ul>
            <div className={styles.foot}>
              {/* A card with no link out has no list of them, where it had a list with nothing in it. */}
              {cardLinks(item).length > 0 && (
                <ul className={styles.links}>
                  {cardLinks(item).map((l, i) => (
                    <li key={l.label} className={extra(l.label, i) ? styles.extra : undefined}>
                      <a href={l.href} target="_blank" rel="noopener noreferrer">
                        <span>{first(l.label)}{first(l.label) !== l.label && <span className={styles.rest}>{l.label.slice(first(l.label).length)}</span>}</span>
                        <span aria-hidden="true" className={styles.out}>↗</span>
                        <span className="visually-hidden">, {item.name} (opens in a new tab)</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              {item.page && <span className={styles.go} aria-hidden="true">Case study <span className={styles.arrow}>→</span></span>}
            </div>
          </div>
        </div>
      </div>
    </article>
  );
}
