import { useLayoutEffect, useState, type RefObject } from 'react';
import { flushSync } from 'react-dom';
import { standing } from '../atmosphere/standing';
import { catalog } from '../content/work';
import { clock } from '../world/clock';
import { between, frameOf, gapsOf, picking, plays, POSE, REST, roleOf, slotsOf, SWITCH, turnedOn, type Hand, type Role, type Wall } from './switch';
import { askWhichIsNearest } from './WorkCard';

type Frame = ReturnType<typeof frameOf>;
// A thing the change is moving: the browser's own animation of it, what it is on its way to, and how much of it
// shows at each end.
interface Moving { anim: Animation; role: Role; from: number; to: number }
// A card that is to come and has not begun: when its turn is, in ms after the change, and whether a later pick is
// taking it away again.
interface Held { slot: number; out: boolean }
// Where things stood before the change: each card's middle and whether it was near the window, and the top and
// the foot of each thing under the wall.
interface Before { cards: Map<Element, { x: number; y: number; near: boolean }>; under: Map<Element, { top: number; bottom: number }> }

// The site's own curve (--ease-settle in src/styles/tokens.css), read from the page once.
let curve = '';
const ease = (): string => (curve ||= getComputedStyle(document.documentElement).getPropertyValue('--ease-settle').trim() || 'ease-out');

// A visitor who asked for less motion gets the change as it was, at once. So does a frozen clock (a still), and
// a browser that cannot move a thing this way.
const still = (): boolean => matchMedia('(prefers-reduced-motion: reduce)').matches || clock.isFrozen() || typeof Element.prototype.animate !== 'function';

const near = (r: DOMRect): boolean => r.top < innerHeight + SWITCH.near && r.bottom > -SWITCH.near;
const seen = (top: number, bottom: number): boolean => top < innerHeight && bottom > 0;
// The projects a wall shows, in the order their cards stand.
const itemsOn = (at: Wall) => (catalog[at.category]?.items ?? []).filter((item) => at.sub === null || item.subs?.includes(at.sub));
const loading = (card: Element): boolean => card.querySelector<HTMLElement>('[data-kind="card"]')?.dataset.state === 'loading';
// How long a thing that is moving has left, in ms.
const left = (m: Moving): number => Number(m.anim.effect?.getComputedTiming().endTime ?? 0) - Number(m.anim.currentTime ?? 0);
// Begins a motion at a moment the page names, in ms on the page's own clock, which the browser's animations keep
// too. Left to itself a browser begins a motion a frame or two after it is made and shows the thing unmoved
// until then: after a press that was the wall standing as it stood for two frames more, and after the change the
// wall standing empty for two more. Told when, the very next frame shows the thing on its way, and a card that
// waits its turn begins at its turn. A browser whose animations keep another time, or that will not be told,
// begins it as it always did.
const begun = (anim: Animation, at: number): Animation => {
  const theirs = document.timeline?.currentTime;
  if (typeof theirs === 'number' && Math.abs(theirs - at) < 1000) { try { anim.startTime = at; } catch { /* begun by the browser */ } }
  return anim;
};

// What moves the page for a change (./switch.ts says what moves and when). The page tells it two things: a press
// that changes the wall (after), and that it has turned to another wall (turned). said is told which pick waits
// for its cards to go, so its name is lit at the press, and when every one of them has begun to go, so the page
// can make the next category behind them without standing in their way.
// Everything is moved by the browser's own animations of opacity and transform, each begun from where the thing
// is at that moment: a press in the middle of a change leaves nothing half way. Every thing moved here stands
// whole and unmoved at rest (a card, the count, the row of sub categories, the closing line, the foot), and a
// motion that ends at rest is taken off it again. Once a change is over nothing of this is left on the page or
// on the clock.
function mover(page: RefObject<HTMLElement | null>, said: (picked: Wall | null, sent: boolean) => void) {
  let shown: Wall = { category: 0, sub: null }, hand: Hand = REST;
  // The change a pick waits to make, the cards it waits for, whether the page has been told that all of them
  // have begun to go, and where things stood before the change.
  let commit: (() => void) | null = null, waits: HTMLElement[] = [], sent = false, before: Before | null = null;
  const moving = new Map<HTMLElement, Moving>(), held = new Map<HTMLElement, Held>();
  // The cards that are to go and have not begun: when each one's turn is, in ms on the page's own clock.
  const due = new Map<HTMLElement, number>();
  // When the change was made, how far apart its cards come, and when one last started, each in ms.
  let at = 0, step: number = SWITCH.step, last = 0;
  // When the frame before this one began and how long it took, in ms, and whether a press has been answered that
  // no frame has shown yet.
  let prev = 0, frame = 1000 / 60, pressed = false;
  let off: (() => void) | null = null, head = 0;

  // The wall that shows and its cards, in the order they are read. The count over it, and the row of sub
  // categories where the category has one (AllWork.tsx).
  const wall = (): HTMLElement | null => page.current?.querySelector<HTMLElement>('section[data-shades]:not([data-waits])') ?? null;
  const cardsOf = (w: HTMLElement): HTMLElement[] => [...w.children].filter((el): el is HTMLElement => el.tagName === 'ARTICLE');
  const count = (): HTMLElement | null => page.current?.querySelector<HTMLElement>(':scope > [role="status"]') ?? null;
  const subs = (): HTMLElement | null => page.current?.querySelector<HTMLElement>(':scope > [role="group"]:not([data-stands])') ?? null;
  // What stands under the wall: the rest of the page, and what follows the page (the foot).
  const under = (w: HTMLElement): HTMLElement[] => {
    const found: HTMLElement[] = [];
    for (let el = w.parentElement?.nextElementSibling; el; el = el.nextElementSibling) if (el instanceof HTMLElement) found.push(el);
    const foot = page.current?.nextElementSibling;
    if (foot instanceof HTMLElement) found.push(foot);
    return found;
  };

  const stop = (): void => { off?.(); off = null; cancelAnimationFrame(head); head = 0; prev = 0; };
  // Asked at the head of every frame while a change is in hand, before the room and the plates read the page for
  // that frame: a frame asked for from inside the clock's own runs ahead of the clock's next one.
  const start = (): void => { off ??= clock.onFrame(() => { pressed = false; cancelAnimationFrame(head); head = requestAnimationFrame(tick); }); };
  // Lets a thing go: its motion is taken off it and nothing of the change is kept about it.
  const drop = (el: HTMLElement): void => {
    moving.get(el)?.anim.cancel();
    if (held.delete(el)) el.removeAttribute('data-waits');
    moving.delete(el);
    standing.delete(el);
  };

  // Moves a thing to a pose from wherever it is now: where the browser has it is read once, here, and the motion
  // it was in is taken off. shift is a step aside it starts from (a card that stays, from its old place). wait is
  // how long it stands as it is first, in ms after at (now, unless a frame says when it began): the browser
  // keeps that time itself, whatever the page is doing.
  const go = (el: HTMLElement, role: Role, to: Frame, ms: number, shift = '', wait = 0, at = performance.now()): void => {
    const was = moving.get(el);
    let from = 1, lies = 'none';
    if (was) {
      const now = getComputedStyle(el);
      from = Number(now.opacity);
      lies = now.transform;
      was.anim.cancel();
    }
    const first = { opacity: from, transform: shift ? `${shift}${lies === 'none' ? '' : ` ${lies}`}` : lies };
    moving.set(el, { anim: begun(el.animate(between(first, to), { duration: ms, delay: wait, easing: ease(), fill: 'both' }), at), role, from, to: to.opacity });
    if (el.tagName === 'ARTICLE') standing.set(el, from);
    start();
  };

  // Puts a thing to what the pick in hand asks of it. A card that goes is out of reach from the press on, before
  // its turn to go has come: the keyboard does not come to a card that is going. One that has not begun to come
  // (come, below) stays out of sight, and only what it is to do is kept. flat: a line of type, which only fades.
  // turn: when a card that goes is to begin, in ms on the page's own clock. Without one it begins at once.
  const pose = (el: HTMLElement, role: Role, flat = false, turn = 0): void => {
    const wait = held.get(el);
    if (wait) { wait.out = role === 'out'; el.toggleAttribute('inert', wait.out); return; }
    // A card whose turn to go had not come is taken off the list, and is as it was.
    if (role === 'rest' && due.delete(el)) { el.removeAttribute('inert'); return; }
    if ((moving.get(el)?.role ?? 'rest') === role || due.has(el)) return;
    if (!flat) el.toggleAttribute('inert', role !== 'rest');
    if (role === 'out' && turn > performance.now()) { due.set(el, turn); start(); return; }
    const { shows, down, size, ms } = POSE[role];
    go(el, role, flat ? frameOf(shows ? 1 : 0) : frameOf(shows, down, size), ms);
  };

  // Every card that shows is put to its part, and the count and the row of sub categories go with the cards that
  // go: the count whenever the wall is about to change, the row when the category is. The cards near the window
  // that go are sent one after another in the order they are read (gapsOf in ./switch.ts): the first at once, the
  // others from the frames that follow (tick). One that is already going keeps going, and one that is far from
  // the window goes with the last of them. Says which cards the change then waits for: the ones that show and go.
  const roles = (): HTMLElement[] => {
    const w = wall();
    if (!w || (!hand.picked && !moving.size && !due.size && !held.size)) return [];
    const items = itemsOn(shown), now = performance.now();
    const out: { el: HTMLElement; shows: boolean }[] = [];
    cardsOf(w).forEach((el, i) => {
      if (roleOf(catalog, shown, hand, items[i]?.slug ?? '') === 'rest') pose(el, 'rest');
      else out.push({ el, shows: !held.has(el) && near(el.getBoundingClientRect()) });
    });
    // The ones this press sends: they show, are not going yet and have no turn yet.
    const fresh = out.filter(({ el, shows }) => shows && !due.has(el) && moving.get(el)?.role !== 'out').map(({ el }) => el);
    const gaps = gapsOf(fresh.length), end = now + (gaps[gaps.length - 1] ?? 0);
    for (const { el } of out) { const i = fresh.indexOf(el); pose(el, 'out', false, i < 0 ? end : now + gaps[i]); }
    const leaves = !!hand.picked, other = !!hand.picked && hand.picked.category !== shown.category;
    for (const [el, gone] of [[count(), leaves], [subs(), other]] as const) if (el) pose(el, gone ? 'out' : 'rest', true);
    return out.filter(({ shows }) => shows).map(({ el }) => el);
  };
  // How long until the last of the cards the change waits for is gone, in ms.
  const gone = (now: number): number => waits.reduce((ms, el) => {
    const turn = due.get(el), m = moving.get(el);
    return Math.max(ms, !el.isConnected ? 0 : turn !== undefined ? turn + SWITCH.out - now : m?.role === 'out' ? left(m) : 0);
  }, 0);

  // Where the cards and what is under the wall stand, read before the change. A change of category brings a wall
  // of other cards, so there the cards are not read.
  const note = (to: Wall | null): void => {
    before = { cards: new Map(), under: new Map() };
    const w = wall();
    if (!w) return;
    if (to && to.category === shown.category) for (const el of cardsOf(w)) {
      const r = el.getBoundingClientRect();
      before.cards.set(el, { x: r.left + r.width / 2, y: r.top + r.height / 2, near: near(r) });
    }
    for (const el of under(w)) {
      const r = el.getBoundingClientRect();
      before.under.set(el, { top: r.top, bottom: r.bottom });
    }
  };

  // A card that is new to the wall is kept out of sight until its turn (data-waits: AllWork.module.css hides it,
  // and the room throws no shadow for it, as for a card made behind the wall), and has arrived when it is shown.
  const come = (el: HTMLElement, slot: number): void => {
    el.setAttribute('data-waits', '');
    standing.set(el, 0);
    held.set(el, { slot, out: false });
  };
  // Then it rises into its place: at its turn where its plate is made, and as soon as it is made after that, each
  // no sooner than its step after the one before. A card never shows before its metal (his ruling of Nov 17), and
  // none waits for its picture: a plate whose picture is still on its way is the waiting bronze, and the picture
  // comes into its window the way it does (src/metal/renderer.ts). Each is begun in a frame of its own, so no
  // frame draws more than one card for the first time. Its own slow fade (Plate.module.css, WorkCard.module.css)
  // does not run while it waits (AllWork.module.css), and the page is read while it still waits, so a plate made
  // in that very frame begins none either. What else is part way in it, a shade, is ended at that reading: its
  // metal and its words are whole when it is shown. One that is not made SWITCH.late after the change is let go,
  // and comes as it is made, the way it did. One a new pick is taking away stays out of sight.
  const release = (now: number): void => {
    for (const [el, wait] of held) {
      if (!el.isConnected) { drop(el); continue; }
      if (wait.out) continue;
      const made = !loading(el), turn = Math.max(at + wait.slot, last + step);
      if (!made && now - at >= SWITCH.late) { drop(el); continue; }
      if (!made || now < turn - frame / 2) continue;
      held.delete(el);
      try { for (const own of el.getAnimations({ subtree: true })) own.finish(); } catch { /* it fades as it did */ }
      el.removeAttribute('data-waits');
      moving.set(el, { anim: begun(el.animate(between(frameOf(0, SWITCH.rise), frameOf(1)), { duration: SWITCH.in, delay: Math.max(0, turn - now), easing: ease(), fill: 'both' }), now), role: 'rest', from: 0, to: 1 });
      last = Math.max(turn, now);
    }
  };

  // The page shows another wall, and a press asked for it. The cards that stay go to their new places from where
  // they stood, the new ones near the window come in their order, the count and a new row of sub categories come
  // with them, and what stands under the wall goes to its new place from its old one where either is in the
  // window. A card further off than that is simply in its place.
  const arrive = (was: Wall): void => {
    const stood = before, w = wall();
    before = null;
    at = performance.now();
    last = -Infinity;
    for (const el of [...moving.keys(), ...held.keys()]) if (!el.isConnected) drop(el);
    for (const el of [...due.keys()]) if (!el.isConnected) due.delete(el);
    if (!w || !stood) return;
    const fresh: HTMLElement[] = [];
    cardsOf(w).forEach((el) => {
      const r = el.getBoundingClientRect(), old = stood.cards.get(el);
      // A card that stays but stood too far from the window to take part does not cross the page to its place:
      // it comes as a new one does, in its turn.
      if (!old || (!old.near && !moving.has(el))) { if (near(r)) fresh.push(el); return; }
      if (held.has(el)) return;
      const dx = old.x - (r.left + r.width / 2), dy = old.y - (r.top + r.height / 2), moved = Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5;
      if (moving.has(el) || (moved && (old.near || near(r)))) go(el, 'rest', frameOf(1), SWITCH.glide, moved ? `translate(${dx}px, ${dy}px)` : '');
    });
    const slots = slotsOf(fresh.length);
    step = slots[1] ?? SWITCH.step;
    fresh.forEach((el, i) => come(el, slots[i]));
    for (const el of [count(), was.category === shown.category ? null : subs()]) {
      if (!el) continue;
      moving.get(el)?.anim.cancel();
      moving.set(el, { anim: begun(el.animate(between(frameOf(0), frameOf(1)), { duration: SWITCH.in, easing: ease(), fill: 'both' }), at), role: 'rest', from: 0, to: 1 });
    }
    for (const el of under(w)) {
      const r = el.getBoundingClientRect(), old = stood.under.get(el);
      if (!old) continue;
      const dy = old.top - r.top, moved = Math.abs(dy) > 0.5;
      if (moving.has(el) || (moved && (seen(old.top, old.bottom) || seen(r.top, r.bottom)))) go(el, 'rest', frameOf(1), SWITCH.glide, moved ? `translateY(${dy}px)` : '');
    }
    // The first card comes in the frame the change is made in.
    release(at);
    start();
  };

  // The change a pick was waiting to make. now: made there and then, from a frame of the clock's, so it is in the
  // page before the room and the plates read the page for that frame. A press makes it in React's own turn, which
  // comes before the browser paints again.
  const turn = (now: boolean): void => {
    const run = commit;
    commit = null;
    waits = [];
    sent = false;
    if (!run) return;
    note(hand.picked);
    if (now) flushSync(() => { run(); said(null, false); });
    else { run(); said(null, false); }
  };

  function tick(): void {
    head = 0;
    const now = performance.now();
    if (prev) frame = Math.max(4, Math.min(50, now - prev));
    prev = now;
    // A pick whose change was made and never turned the page (nothing does this today) leaves no card out of sight.
    if (hand.picked && !commit) { hand = turnedOn(hand); before = null; roles(); }
    // The cards whose turn to go is coming are begun one in a frame, each told how long it still stands, so no
    // frame draws more than one card again (the press's own draws the first), and each goes at its turn whatever
    // the page is doing by then. Where a screen's frames are too long for that, as many as have their turn before
    // the next. One that is moving already is begun at its turn, from where it is then.
    let begun = pressed;
    for (const [el, turn] of due) {
      const rests = !moving.has(el);
      if (el.isConnected && (rests ? begun && now + frame < turn : now < turn - frame / 2)) continue;
      due.delete(el);
      if (!el.isConnected) continue;
      go(el, 'out', frameOf(POSE.out.shows, POSE.out.down, POSE.out.size), POSE.out.ms, '', Math.max(0, turn - now), now);
      begun ||= rests;
    }
    // Every card the pick takes has begun to go: the page is told, and makes the next category behind them.
    if (commit && !sent && !due.size) { sent = true; said(hand.picked, true); }
    // How much of each card there is this frame, for the room. A thing that has come to rest is let go.
    for (const [el, m] of moving) {
      if (!el.isConnected) { drop(el); continue; }
      const done = m.anim.playState === 'finished';
      if (el.tagName === 'ARTICLE') standing.set(el, m.from + (m.to - m.from) * (done ? 1 : m.anim.effect?.getComputedTiming().progress ?? 0));
      if (done && m.role === 'rest') drop(el);
    }
    // The change is made in the frame the last card is as good as gone in (SWITCH.spare), whatever is made behind
    // the wall by then.
    if (commit && gone(now) <= SWITCH.spare + frame / 2) turn(true);
    release(now);
    // The change is over: every card stands in its place, in sight, with nothing of the change left on it. On a
    // phone the cards are asked now which is nearest the middle of the screen (./WorkCard.tsx). They asked as
    // they came, and a card that waited its turn was out of sight then, one on its way up or to a new place was
    // not where it stands: after a tap on a category no card was awake, or one that had left the window was.
    if (!moving.size && !commit && !due.size && !held.size) { stop(); askWhichIsNearest(); }
  }

  return {
    // The page has turned to another wall. A press plays the change. A page that wakes with what the visitor
    // left (Back, Forward, a reload) has nothing in hand, and stands there at once: nothing goes and nothing comes.
    turned(to: Wall): void {
      const was = shown;
      shown = to;
      if (plays(hand)) { hand = turnedOn(hand); arrive(was); }
      before = null;
    },
    // A press that changes the wall: a category's or a sub category's, on a desktop and on a phone alike. The
    // cards the pick takes begin to go at the press, and run makes the change when the last of them is as good as
    // gone. Nothing is waited for but that. Where the pick takes no card near the window the change is made at once,
    // and a press for what already shows takes back a pick that waited: its cards come back from wherever they
    // are.
    after(category: number, sub: string | null, run: () => void): void {
      const to = { category, sub };
      hand = picking(hand, shown, to);
      sent = false;
      if (!hand.picked || still() || !wall()) {
        hand = { ...hand, picked: null };
        commit = null;
        waits = [];
        said(null, false);
        run();
        if (!still()) roles();
        return;
      }
      commit = run;
      pressed = true;
      said(to, false);
      waits = roles();
      if (gone(performance.now()) > 0) start();
      else turn(false);
    },
    // The page is taken away: nothing of the change is left on it, on the room or on the clock.
    end(): void {
      stop();
      for (const el of [...moving.keys(), ...held.keys(), ...due.keys()]) { el.removeAttribute('inert'); drop(el); }
      due.clear();
      commit = null;
      waits = [];
      before = null;
      hand = REST;
    },
  };
}

// The change of category on the page of all his work, moved (AllWork.tsx). The page hands it what it shows. It
// hands back lit, the names to light, which answer at the press while the cards are still going; sent, whether
// every card the pick takes has begun to go; and the door the page's presses go through (after, above).
export function useSwitch(page: RefObject<HTMLElement | null>, category: number, sub: string | null) {
  const [{ picked, sent }, setPick] = useState<{ picked: Wall | null; sent: boolean }>({ picked: null, sent: false });
  const [move] = useState(() => mover(page, (to, all) => setPick({ picked: to, sent: all })));
  useLayoutEffect(() => move.turned({ category, sub }), [move, category, sub]);
  useLayoutEffect(() => () => move.end(), [move]);
  return { lit: { category: picked?.category ?? category, sub: picked && picked.category === category ? picked.sub : sub }, sent, after: move.after };
}
