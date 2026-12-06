import { useLayoutEffect, useState, type RefObject } from 'react';
import { flushSync } from 'react-dom';
import { standing } from '../atmosphere/standing';
import { catalog } from '../content/work';
import { clock } from '../world/clock';
import { between, frameOf, going, making, picking, plays, POSE, REST, roleOf, slotsOf, SWITCH, turnedOn, type Hand, type Role, type Wall } from './switch';

type Frame = ReturnType<typeof frameOf>;
// A thing the change is moving: the browser's own animation of it, what it is on its way to, and how much of it
// shows at each end.
interface Moving { anim: Animation; role: Role; from: number; to: number }
// A card that came before its plate was made: when its turn is, in ms after the change, whether its picture has
// been read, and for how many frames it has been whole.
interface Held { slot: number; read: boolean; whole: number }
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

// What moves the page for a change (./switch.ts says what moves and when). The page tells it three things: which
// category is being made behind the wall (made), that it has turned to another wall (turned), and a press that
// changes the wall with nothing made behind (after). The page asks it one: whether the cards that show have gone
// (leave). said is told which pick waits for its cards to go, so its name is lit at the press.
// Everything is moved by the browser's own animations of opacity and transform, each begun from where the thing
// is at that moment: a press in the middle of a change leaves nothing half way. Every thing moved here stands
// whole and unmoved at rest (a card, the count, the row of sub categories, the closing line, the foot), and a
// motion that ends at rest is taken off it again. Once a change is over nothing of this is left on the page or
// on the clock.
function mover(page: RefObject<HTMLElement | null>, said: (picked: Wall | null) => void) {
  let shown: Wall = { category: 0, sub: null }, hand: Hand = REST;
  // The change a pick waits to make, when the cards that show began to go, and where things stood before it.
  let commit: (() => void) | null = null, since = 0, before: Before | null = null;
  const moving = new Map<HTMLElement, Moving>(), held = new Map<HTMLElement, Held>();
  // When the change was made, how far apart its cards come, and when one last started, each in ms.
  let at = 0, step: number = SWITCH.step, last = 0;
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

  const stop = (): void => { off?.(); off = null; cancelAnimationFrame(head); head = 0; };
  // Asked at the head of every frame while a change is in hand, before the room and the plates read the page for
  // that frame: a frame asked for from inside the clock's own runs ahead of the clock's next one.
  const start = (): void => { off ??= clock.onFrame(() => { cancelAnimationFrame(head); head = requestAnimationFrame(tick); }); };
  // Lets a thing go: its motion is taken off it and nothing of the change is kept about it.
  const drop = (el: HTMLElement): void => {
    moving.get(el)?.anim.cancel();
    if (held.delete(el)) el.removeAttribute('data-waits');
    moving.delete(el);
    standing.delete(el);
  };

  // Moves a thing to a pose from wherever it is now: where the browser has it is read once, here, and the motion
  // it was in is taken off. shift is a step aside it starts from (a card that stays, from its old place).
  const go = (el: HTMLElement, role: Role, to: Frame, ms: number, shift = ''): void => {
    const was = moving.get(el);
    let from = 1, lies = 'none';
    if (was) {
      const now = getComputedStyle(el);
      from = Number(now.opacity);
      lies = now.transform;
      was.anim.cancel();
    }
    const first = { opacity: from, transform: shift ? `${shift}${lies === 'none' ? '' : ` ${lies}`}` : lies };
    moving.set(el, { anim: el.animate(between(first, to), { duration: ms, easing: ease(), fill: 'both' }), role, from, to: to.opacity });
    if (el.tagName === 'ARTICLE') standing.set(el, from);
    start();
  };

  // Puts a thing to what the picks in hand ask of it. A card that steps back or goes is out of reach as well: the
  // keyboard does not come to a card that is going. One that is held out of sight (come, below) stays there, and
  // only what it is to do is kept. flat: a line of type, which only fades.
  const pose = (el: HTMLElement, role: Role, flat = false): void => {
    const m = moving.get(el);
    if ((m?.role ?? 'rest') === role) return;
    if (!flat) el.toggleAttribute('inert', role !== 'rest');
    if (m && held.has(el)) { m.role = role; return; }
    const { shows, down, size, ms } = POSE[role];
    go(el, role, flat ? frameOf(shows ? 1 : 0) : frameOf(shows, down, size), ms);
  };

  // Every card that shows is put to its part, and the count and the row of sub categories go with the cards that
  // go: the count whenever the wall is about to change, the row when the category is. Says whether a card near
  // the window is going, which the change then waits for.
  const roles = (): boolean => {
    const w = wall();
    if (!w || (hand.made === null && !hand.picked && !moving.size)) return false;
    const items = itemsOn(shown);
    let goes = false;
    cardsOf(w).forEach((el, i) => {
      const role = roleOf(catalog, shown, hand, items[i]?.slug ?? '');
      pose(el, role);
      if (role === 'out' && !goes) goes = near(el.getBoundingClientRect());
    });
    const leaves = !!hand.picked || (hand.made !== null && hand.whole), other = hand.picked ? hand.picked.category !== shown.category : leaves;
    for (const [el, out] of [[count(), leaves], [subs(), other]] as const) if (el) pose(el, out ? 'out' : 'rest', true);
    return goes;
  };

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

  // A card that is new to the wall rises into its place. One whose plate is made comes on its turn. One whose
  // plate is not is held out of sight until the plate is made and its picture read, and comes then: a card never
  // shows before its metal (his ruling of Nov 17). While it is held it waits as a card made behind the wall
  // waits (data-waits in AllWork.tsx): the room throws no shadow for it, and it has arrived when it is shown.
  const come = (el: HTMLElement, slot: number, src: string | undefined): void => {
    const waits = loading(el);
    const anim = el.animate(between(frameOf(0, SWITCH.rise), frameOf(1)), { duration: SWITCH.in, delay: waits ? 0 : slot, easing: ease(), fill: 'both' });
    moving.set(el, { anim, role: 'rest', from: 0, to: 1 });
    standing.set(el, 0);
    if (!waits) { last = Math.max(last, at + slot); return; }
    anim.pause();
    el.setAttribute('data-waits', '');
    const wait: Held = { slot, read: !src, whole: 0 };
    held.set(el, wait);
    if (!src) return;
    const picture = new Image();
    picture.src = src;
    void picture.decode().catch(() => undefined).then(() => { wait.read = true; });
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
    for (const el of [...moving.keys()]) if (!el.isConnected) drop(el);
    if (!w || !stood) return;
    const items = itemsOn(shown), fresh: [HTMLElement, string | undefined][] = [];
    cardsOf(w).forEach((el, i) => {
      const r = el.getBoundingClientRect(), old = stood.cards.get(el);
      // A card that stays but stood too far from the window to take part does not cross the page to its place:
      // it comes as a new one does, in its turn.
      if (!old || (!old.near && !moving.has(el))) { if (near(r)) fresh.push([el, items[i]?.picture.src]); return; }
      if (held.has(el)) return;
      const dx = old.x - (r.left + r.width / 2), dy = old.y - (r.top + r.height / 2), moved = Math.abs(dx) > 0.5 || Math.abs(dy) > 0.5;
      if (moving.has(el) || (moved && (old.near || near(r)))) go(el, 'rest', frameOf(1), SWITCH.glide, moved ? `translate(${dx}px, ${dy}px)` : '');
    });
    const slots = slotsOf(fresh.length);
    step = slots[1] ?? SWITCH.step;
    fresh.forEach(([el, src], i) => come(el, slots[i], src));
    for (const el of [count(), was.category === shown.category ? null : subs()]) {
      if (!el) continue;
      moving.get(el)?.anim.cancel();
      moving.set(el, { anim: el.animate(between(frameOf(0), frameOf(1)), { duration: SWITCH.in, easing: ease(), fill: 'both' }), role: 'rest', from: 0, to: 1 });
    }
    for (const el of under(w)) {
      const r = el.getBoundingClientRect(), old = stood.under.get(el);
      if (!old) continue;
      const dy = old.top - r.top, moved = Math.abs(dy) > 0.5;
      if (moving.has(el) || (moved && (seen(old.top, old.bottom) || seen(r.top, r.bottom)))) go(el, 'rest', frameOf(1), SWITCH.glide, moved ? `translateY(${dy}px)` : '');
    }
    start();
  };

  // The change a pick was waiting to make. now: made there and then, from a frame of the clock's (as AllWork.tsx
  // makes its own). A press makes it in React's own turn, which comes before the browser paints again.
  const turn = (now: boolean): void => {
    const run = commit;
    commit = null;
    if (!run) return;
    note(hand.picked);
    if (now) flushSync(() => { run(); said(null); });
    else { run(); said(null); }
  };

  function tick(): void {
    head = 0;
    const now = performance.now();
    // A pick whose change was made and never turned the page (nothing does this today) leaves no card out of sight.
    if (hand.picked && !commit) { hand = turnedOn(hand); before = null; roles(); }
    // How much of each card there is this frame, for the room. A thing that has come to rest is let go.
    for (const [el, m] of moving) {
      if (!el.isConnected) { drop(el); continue; }
      const done = m.anim.playState === 'finished';
      if (el.tagName === 'ARTICLE') standing.set(el, m.from + (m.to - m.from) * (done ? 1 : m.anim.effect?.getComputedTiming().progress ?? 0));
      if (done && m.role === 'rest') drop(el);
    }
    if (commit && now - since >= SWITCH.out) turn(true);
    // A held card comes once it has been whole for two frames, so its picture is in it, and its turn has come.
    // Its own slow fade (Plate.module.css, WorkCard.module.css) is ended first: it is whole when it is shown,
    // as a card made behind the wall is. One that is not made SWITCH.hold after the change is let go, and comes
    // as it is made, the way it did. One a new pick is taking away stays out of sight.
    for (const [el, wait] of held) {
      const m = moving.get(el);
      if (!m) { held.delete(el); continue; }
      if (m.role !== 'rest') continue;
      const made = !loading(el), late = now - at >= SWITCH.hold;
      if (late && !made) { drop(el); continue; }
      if (wait.read && made) wait.whole++;
      if (!late && (wait.whole <= 2 || now < Math.max(at + wait.slot, last + step))) continue;
      held.delete(el);
      el.removeAttribute('data-waits');
      try { for (const own of el.getAnimations({ subtree: true })) if (own !== m.anim) own.finish(); } catch { /* it fades as it did */ }
      m.anim.play();
      last = now;
    }
    if (!moving.size && !commit) stop();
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
    // Which category is being made behind the wall, or none: a press on a desktop or a laptop, or a pick taken
    // back. The cards that show step back, or come back. It takes back a pick that was waiting for its cards to
    // go.
    made(next: number | null): void {
      hand = making(hand, next);
      if (next !== null && commit) { commit = null; said(null); }
      if (!still()) roles();
    },
    // A press that changes the wall with nothing made behind it: a phone's or an iPad's, and a sub category's.
    // The cards the pick takes go first, and run makes the change when they are gone. Where it takes none near
    // the window the change is made at once, and a press for what already shows takes back a pick that waited.
    after(category: number, sub: string | null, run: () => void): void {
      const to = { category, sub };
      hand = picking(hand, shown, to);
      if (!hand.picked || still() || !wall()) {
        hand = { ...hand, picked: null };
        commit = null;
        said(null);
        run();
        if (!still()) roles();
        return;
      }
      commit = run;
      since = performance.now();
      said(to);
      if (roles()) start();
      else turn(false);
    },
    // Asked at the head of every frame once the cards made behind the wall are whole: whether the cards that show
    // have gone, so the change can be made. The first asking sends them.
    leave(): boolean {
      if (still() || !wall()) return true;
      if (!hand.whole) {
        hand = going(hand);
        since = performance.now();
        if (hand.whole && roles()) return false;
      } else if (performance.now() - since < SWITCH.out) return false;
      note(null);
      return true;
    },
    // The page is taken away: nothing of the change is left on it, on the room or on the clock.
    end(): void {
      stop();
      for (const el of [...moving.keys()]) { el.removeAttribute('inert'); drop(el); }
      commit = null;
      before = null;
      hand = REST;
    },
  };
}

// The change of category on the page of all his work, moved (AllWork.tsx). The page hands it what it shows and
// which category it is making behind the wall. It hands back lit, the names to light, which answer at the press
// while the cards are still going, and the two doors the page's presses and its change go through (after and
// leave, above).
export function useSwitch(page: RefObject<HTMLElement | null>, category: number, sub: string | null, next: number | null) {
  const [picked, setPicked] = useState<Wall | null>(null);
  const [move] = useState(() => mover(page, setPicked));
  // In this order: at the change itself the page turns while its press is still in hand, and only then is
  // nothing being made any more.
  useLayoutEffect(() => move.turned({ category, sub }), [move, category, sub]);
  useLayoutEffect(() => move.made(next), [move, next]);
  useLayoutEffect(() => () => move.end(), [move]);
  return { lit: { category: picked?.category ?? category, sub: picked && picked.category === category ? picked.sub : sub }, after: move.after, leave: move.leave };
}
