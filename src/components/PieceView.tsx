'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { HANDHELD, PIECE_LOST, PIECE_MOUNT, READING_LINE, SMALL_PIECES } from '../config/site';
import { site } from '../content/site';
import { registry, type PieceHandle } from '../hooks/registry';
import { lamp } from '../lamp/lamp';
import { loaderFor } from '../pieces/load';
import { budget, distanceOf } from '../world/budget';
import { emptied, letGo, others, remakes } from '../world/contexts';
import { handheld, webgl } from '../world/device';
import { loading as wait } from '../world/loading';
import { tiers } from '../world/tier';
import type { Piece } from '../world/piece';
import styles from './PieceView.module.css';

interface Props {
  name: string;
  // Play the piece's entrance. With `once`, it plays only on the first visit of this tab's session.
  entrance?: boolean;
  once?: string;
  making?: boolean;
  className?: string;
  onReady?: () => void;
  frame?: { shift?: number; scale?: number; x?: number };
  entranceFrom?: number;
  // Called with the mounted piece (and null when it goes), for a page that times things to it.
  onPiece?: (p: Piece | null) => void;
  children?: ReactNode;
  switchSide?: 'left' | 'right';
  // How many screens away the piece is mounted from, in place of the usual one. A page whose stream brings a piece
  // on mounts it well before it is reached: building a piece holds the page for a moment, and that must not fall in
  // the middle of a scroll.
  reach?: number;
  // Made at once, wherever it is on the page, and never let go, on anything but a handheld (which has no memory to
  // spare): the page's preloader waits for it, so no piece is built while the visitor scrolls. Building Skills' and
  // Contact's pieces from five screens away fell in the middle of the scroll through the hero's debris field, which
  // is where he felt the page lag (Nov 18). 'quiet' is the same without telling the preloader, for a piece that
  // tells it itself.
  early?: boolean | 'quiet';
}

type Extra = Piece & { opening?: (t: number | null) => void; skip?: () => void };

// Hosts one 3D piece: mounts it near the viewport, feeds it the lamp and the tier, and registers it for the test hooks.
// The "how this is made" switch is off unless a page asks for it (BRIEF.md, Open).
export function PieceView({ name, entrance = false, once, making = false, className, onReady, frame, entranceFrom, onPiece, children, switchSide = 'right', reach, early }: Props) {
  const host = useRef<HTMLDivElement>(null);
  const [isMaking, setMaking] = useState(false);
  const piece = useRef<Extra | null>(null);

  useEffect(() => {
    const h = host.current;
    const load = loaderFor(name);
    if (!h || !load || !webgl()) return;
    let alive = true;
    let offs: (() => void)[] = [];
    let mounted: Extra | null = null;
    let loading: Promise<void> | null = null;
    // The piece whose making is in flight, so that it can be let go part way (the clean up at the foot).
    let half: Extra | null = null;
    let played = false;
    let again = false;
    // For a piece whose graphics the browser takes away (PIECE_LOST). taken: they went while it was being made.
    // lost: they have gone here at least once, so a making that fails is tried again. tries: how many times running
    // it has been made again. resting: it waits its turn to be. madeAt: when it was last made whole.
    let taken = false, lost = false, tries = 0, resting = false, madeAt = 0;
    // For a piece the browser's limit takes (src/world/contexts.ts). beside: what is asked a moment after a loss,
    // whether the rest of the page kept its graphics. away: it did, and the piece is not made again on this page.
    let beside: (() => boolean) | null = null, away = false;
    let timer: ReturnType<typeof setTimeout> | undefined;
    let offSeen: (() => void) | null = null;
    tiers.detect();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const seen = once ? sessionStorage.getItem(`played:${once}`) === '1' : false;
    const start = async () => {
      const make = await load();
      if (!alive) return;
      const p = make() as Extra;
      // The entrance plays on the first mount only; coming back later the piece is already at rest.
      const play = entrance && !reduced && !seen && !played;
      played = true;
      // A piece made while it is on the screen, as after a jump down the page or a long way back up it, comes on
      // over a quarter second where it used to cut in. Never the first piece of a page that has not been scrolled:
      // that would be an opening, and the site has none.
      const eased = !reduced && (again || scrollY > 0);
      const ready = () => {
        if (eased && distanceOf(h) === 0) h.querySelector('canvas')?.animate([{ opacity: 0 }, { opacity: 1 }], { duration: PIECE_MOUNT.fade, easing: 'ease-out' });
        onReady?.();
      };
      taken = false;
      let failed = false;
      half = p;
      try {
        await p.mount(h, { tier: tiers.get(), entrance: play, onReady: ready, frame, entranceFrom: play ? entranceFrom : 0 });
      } catch (e) {
        // A making that fails is not tried again, as it never was, unless the graphics have gone from this place.
        // One let go part way may end by failing: that is its end, and it is not thrown on.
        if (!taken && !lost && alive) throw e;
        failed = true;
      }
      half = null;
      // Its place left the page while it was being made, and it was let go then (the clean up at the foot): whatever
      // it went on to make is let go here. Its place in the budget was given up there, and is not given up again.
      if (!alive) { try { p.dispose(); } catch { /* half made */ } return; }
      // Its graphics went while it was being made, or it could not be made after they had gone: what there is of it
      // is let go, and it is made again in its turn.
      if (taken || failed) {
        try { p.dispose(); } catch { /* half made */ }
        loading = null;
        budget.drop(id);
        if (alive) retry();
        return;
      }
      if (!alive || !near || evicted) { p.dispose(); loading = null; budget.drop(id); return; }
      mounted = p;
      madeAt = performance.now();
      again = true;
      piece.current = p;
      onPiece?.(p);
      if (once && play) sessionStorage.setItem(`played:${once}`, '1');
      registry.piece(name, p as unknown as PieceHandle);
      if (p.opening) registry.opening((t) => p.opening?.(t));
      // The host's place is read on scroll and resize, not each time the lamp moves (every frame), when reading it
      // would force the page to lay out again after the frame's writes.
      let r = h.getBoundingClientRect();
      const place = () => { r = h.getBoundingClientRect(); };
      const hostObs = new ResizeObserver(place);
      hostObs.observe(h);
      offs.push(() => hostObs.disconnect());
      offs.push(lamp.subscribe((s) => {
        p.setLamp((s.px - r.left) / Math.max(1, r.width), (s.py - r.top) / Math.max(1, r.height), s.led);
      }));
      offs.push(tiers.subscribe((t) => p.setTier(t)));
      // Progress: how far the page's reading line (two thirds down the viewport) has
      // passed through the host, as a fraction of its height. 0 is its top, 1 its bottom.
      const prog = () => { place(); p.setProgress((innerHeight * READING_LINE - r.top) / Math.max(1, r.height)); };
      addEventListener('scroll', prog, { passive: true });
      addEventListener('resize', prog);
      offs.push(() => { removeEventListener('scroll', prog); removeEventListener('resize', prog); });
      prog();
      // Any input skips an opening that plays once per visit (the hero's), never an entrance met while scrolling.
      if (play && once && p.skip) {
        const skip = () => p.skip?.();
        const evs = ['pointerdown', 'keydown', 'wheel', 'touchstart'] as const;
        for (const e of evs) addEventListener(e, skip, { once: true, passive: true });
        offs.push(() => { for (const e of evs) removeEventListener(e, skip); });
      }
      loading = null;
    };
    const stop = () => {
      for (const o of offs) o();
      offs = [];
      if (mounted) {
        registry.piece(name, null);
        if (mounted.opening) registry.opening(null);
        onPiece?.(null);
        mounted.dispose();
        mounted = null;
        piece.current = null;
      }
      budget.drop(id);
    };
    // The browser can take a piece's graphics away: its graphics process ends, or a phone wants the memory of a tab
    // left in the background. What three then does by itself is send again every buffer and picture it was given,
    // and the pieces let those go once they are sent (the arrays are tens of megabytes), so the first frame after
    // threw and the piece stayed empty. A piece is made again instead, by the road it is made by after a jump down
    // the page: at once the first time, then after PIECE_LOST's waits if its graphics go again or it cannot be made,
    // and not at all once those are used up. Never in a hidden tab, which draws nothing: it is made as the tab is
    // seen again. And never by itself on a phone or an iPad, nor outside Chrome's engine and Firefox's, nor where the
    // browser took it to stay within its limit while the rest of the page kept its graphics (retry).
    const wake = () => {
      timer = undefined;
      if (!alive) return;
      if (document.hidden) {
        const seenAgain = () => { offSeen?.(); wake(); };
        offSeen = () => { document.removeEventListener('visibilitychange', seenAgain); offSeen = null; };
        document.addEventListener('visibilitychange', seenAgain);
        return;
      }
      resting = false;
      check();
    };
    const retry = () => {
      resting = true;
      // On a phone or an iPad the piece is let go and no more: it holds less than it did, never more. It is made as
      // any piece there is, when the visitor has left it and comes back (check). What a making takes there while the
      // rest of the page is handed its graphics back has not been measured in Safari's engine.
      if (handheld()) return;
      // Nor is it made again by itself outside Chrome's engine and Firefox's (remakes in src/world/contexts.ts):
      // Safari's keeps all a lost context held, and the piece made again stood beside it. It stays away for the visit.
      if (!remakes()) return;
      // Where the rest of the page kept its graphics, the browser took this piece's to stay within its limit on live
      // contexts, and one more made would take the next: the stream's in its turn (measured). The piece stays away.
      // Where every one went together the graphics process ended, and the piece is made again as it always was.
      // The answer is asked for after the first of PIECE_LOST's waits (src/world/contexts.ts says why not at once).
      if (away) return;
      if (beside) {
        const alone = beside;
        timer = setTimeout(() => { timer = undefined; beside = null; if (alone()) away = true; else retry(); }, PIECE_LOST.waits[0] * 1000);
        return;
      }
      if (tries > PIECE_LOST.waits.length) return;
      timer = setTimeout(wake, tries ? (PIECE_LOST.waits[tries - 1] ?? 0) * 1000 : 0);
      tries++;
    };
    // Heard on the way down to the canvas (the loss does not come back up from it), so before three hears it: the
    // piece is let go here and now, three no longer listens, nobody asks the browser to hand the old graphics back
    // to be drawn with, and the new piece has a canvas of its own. A context the site has let go itself is not a loss.
    const went = (e: Event) => {
      const c = e.target;
      if (!alive || !(c instanceof HTMLCanvasElement) || c.parentElement !== h || letGo(c)) return;
      lost = true;
      // Where it is not made again by itself on a computer, the loss is held open only so that its old graphics
      // can be emptied when the browser hands them back (emptied in src/world/contexts.ts).
      if (!handheld() && !remakes()) emptied(e);
      if ((mounted || loading) && !away && !beside && !handheld() && remakes()) beside = others(c);
      if (mounted) {
        if (performance.now() - madeAt > PIECE_LOST.calm * 1000) tries = 0;
        stop();
        retry();
      } else if (loading) taken = true;
    };
    h.addEventListener('webglcontextlost', went, true);
    // Mount when the host comes within a screen of the viewport; dispose when it is three screens away, so only the
    // pieces near the visitor hold a WebGL context.
    // Within the budget of contexts (src/world/budget.ts): a piece that gives way waits for a place to come free.
    let near = false;
    let evicted = false;
    const id = `piece:${name}`;
    // On a handheld a piece is mounted from nearer and let go sooner, so fewer hold their memory at once: the hero's
    // world is let go before Skills' pieces are made, and the desk before Contact's pad.
    const small = SMALL_PIECES.includes(name), held = handheld(), first = !!early && !held;
    const from = first ? Infinity : held ? Math.min(reach ?? PIECE_MOUNT.near, small ? HANDHELD.small : HANDHELD.reach) : reach ?? PIECE_MOUNT.near;
    const gone = first ? Infinity : held ? from + HANDHELD.past : Math.max(PIECE_MOUNT.far, (reach ?? 0) + 1.5);
    // The preloader waits for it only on a page opened at its top, as it does for the hero's world.
    const awaited = first && early !== 'quiet' && scrollY < innerHeight * 1.5;
    if (awaited) wait.begin(id, 2);
    const check = () => {
      const dist = distanceOf(h), vh = innerHeight;
      // A small piece on a handheld is let go a screen and a half after it has gone off the top, and made again a
      // screen before it comes back: held as long behind the visitor as ahead, the five of them and the pad were
      // all alive at the foot of the page, 500 MB over what the page held before.
      const behind = held && small && h.getBoundingClientRect().bottom < 0;
      if (dist < vh * (behind ? PIECE_MOUNT.near : from)) {
        near = true;
        // A piece that gave its place up asks again once any of it is on the screen.
        if (evicted && dist === 0) evicted = false;
        if (!mounted && !loading && !evicted && !resting) {
          if (small || budget.claim(id, { distance: () => distanceOf(h), keepsStill: false, release: () => { evicted = true; stop(); } })) loading = registry.track(start().finally(() => { if (awaited) wait.end(id); }));
          else evicted = true;
        }
      } else if (dist > vh * (behind ? PIECE_MOUNT.near + 0.5 : gone)) {
        near = false;
        evicted = false;
        // On a handheld a piece whose graphics went has now been left: it is made when it is come back to (retry).
        if (held) resting = false;
        stop();
      }
    };
    const offFree = budget.onFree(() => { if (alive && evicted) { evicted = false; check(); } });
    addEventListener('scroll', check, { passive: true });
    addEventListener('resize', check);
    check();
    return () => {
      alive = false;
      offFree();
      removeEventListener('scroll', check);
      removeEventListener('resize', check);
      h.removeEventListener('webglcontextlost', went, true);
      clearTimeout(timer);
      offSeen?.();
      beside?.();
      // A piece still being made is let go now, and not when its making ends: until then it held a context the page
      // no longer wanted, and the pieces of the layouts that had gone filled the browser's limit.
      try { half?.dispose(); } catch { /* half made */ }
      stop();
    };
  }, [name, entrance, once]);

  const toggle = () => {
    const next = !isMaking;
    setMaking(next);
    piece.current?.setMaking(next);
  };

  return (
    <div ref={host} className={`${styles.host} ${className ?? ''}`} data-piece={name} data-switch={switchSide}>
      {children}
      {making && (
        <button type="button" className={styles.making} aria-pressed={isMaking} onClick={toggle}>
          <span className={styles.dot} aria-hidden="true" />
          {isMaking ? site.ui.makingOn : site.ui.making}
        </button>
      )}
    </div>
  );
}
