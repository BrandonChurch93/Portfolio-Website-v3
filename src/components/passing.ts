import { pageHeight } from '../config/page-height';

// A piece that is passed at a pace of its own as the page scrolls (Drift.module.css, Hung.module.css): where it
// rests when it is in the middle of the screen, and from one edge of the screen to the other it gains or loses
// `--lag` of the way the page has gone. Where the browser can tie an animation to the scroll the stylesheet does
// all of the moving and nothing here listens. Where it cannot (Safari before 26, and any browser that does not
// know the timeline as the stylesheet writes it) this does the same sum: one scroll listener for the whole page,
// which takes no part in the scroll, and one write a frame, of a length the piece's own transform reads. Nothing
// is listened for while no piece is near the screen, and nothing is written for a piece that has not moved.
// A field may ask besides that its pieces be marked while they are near (`mark`, the home page's hung pieces): a
// piece that moves is a picture the browser keeps by itself, and a page as long as the home page should keep only
// the few that are within reach of the window. One observer for each depth's reach sees to all of them, in both
// ways of moving.
// With reduced motion nothing here runs and the pieces hang where they rest.
// ?pass=script in the address asks for the listener where the browser has the other way, to look at it.

// How far past each edge of the screen a piece's pass begins and ends, as a share of the screen's height, unless
// the field says otherwise. The stylesheets have the same number, as view(block -20%) and as 70vh, which is half
// of a screen and its two reaches.
const REACH = 0.2;
// From how far off a marked piece is counted as near, as a share of the screen's height above the window and
// below it. A slow piece is ahead of its box as it comes up into sight, by `lead` of a screen; a fast one comes
// in after its box. To that is added a third of a screen of scroll for the observer's answer, which comes a
// frame late: 0.6 of a screen for the slowest piece the home page hangs, a third for a fast one.
const SLACK = 1 / 3;
const lead = (lag: number): number => (lag < 0 ? (-lag * 0.5) / (1 + lag) : 0);
const within = (lag: number): number => Math.ceil((lead(lag) + SLACK) * 100);
const TIED = 'animation-timeline: view(block -20%)';

interface Piece { el: HTMLElement; lag: number; reach: number; moved: boolean; mark: boolean; top: number; tall: number; at: number; near: boolean }
// What a field may ask for: a reach of its own, and the mark data-near on each piece while it is near the screen.
export interface Way { reach?: number; mark?: boolean }

const pieces = new Map<HTMLElement, Piece>();
let listening = false, frame = 0;
let seen: IntersectionObserver | null = null, sized: ResizeObserver | null = null;
// The observers of the marked pieces, one for each distance they are watched from.
const marked = new Map<number, IntersectionObserver>();

// Whether the stylesheet moves the pieces here.
export const tied = (): boolean => typeof CSS !== 'undefined' && CSS.supports(TIED) && new URLSearchParams(location.search).get('pass') !== 'script';

// Where a piece's box is on the page before anything moves or turns it, which is the box the browser's own
// timeline goes by, and how tall it is.
function measure(p: Piece): void {
  let top = 0;
  for (let e: HTMLElement | null = p.el; e; e = e.offsetParent as HTMLElement | null) top += e.offsetTop + (e === p.el ? 0 : e.clientTop);
  p.top = top;
  p.tall = p.el.offsetHeight;
}

function move(): void {
  frame = 0;
  const y = scrollY, tall = pageHeight();
  for (const p of pieces.values()) {
    if (!p.near || !p.moved) continue;
    const k = Math.min(1, Math.max(0, (y + tall * (1 + p.reach) - p.top) / (tall * (1 + 2 * p.reach) + p.tall)));
    const at = Math.round(p.lag * tall * (0.5 + p.reach) * (1 - 2 * k) * 10) / 10;
    if (at === p.at) continue;
    p.at = at;
    p.el.style.setProperty('--pass', `${at}px`);
  }
}

const ask = (): void => { if (!frame) frame = requestAnimationFrame(move); };
const again = (): void => { for (const p of pieces.values()) if (p.near && p.moved) measure(p); ask(); };

// The scroll is listened to only while a piece this moves is near the screen.
function listen(): void {
  let any = false;
  for (const p of pieces.values()) any ||= p.near && p.moved;
  if (any === listening) return;
  listening = any;
  if (any) { addEventListener('scroll', ask, { passive: true }); addEventListener('resize', again, { passive: true }); }
  else { removeEventListener('scroll', ask); removeEventListener('resize', again); }
}

// What an observer has seen of its pieces: which are near now.
function near(all: IntersectionObserverEntry[]): void {
  for (const e of all) {
    const p = pieces.get(e.target as HTMLElement);
    if (!p) continue;
    p.near = e.isIntersecting;
    if (p.mark) p.el.toggleAttribute('data-near', p.near);
    if (p.near && p.moved) measure(p);
  }
  listen();
  if (listening) ask();
}

// Takes a field's pieces, each marked data-pass with its `--lag`, and moves them with the scroll. It answers with
// what lets them go.
export function follow(el: HTMLElement, way: Way = {}): () => void {
  const moved = !tied(), mark = way.mark === true;
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || (!moved && !mark)) return () => {};
  const mine: Piece[] = [...el.querySelectorAll<HTMLElement>('[data-pass]')].map((p) => ({ el: p, lag: parseFloat(getComputedStyle(p).getPropertyValue('--lag')) || 0, reach: way.reach ?? REACH, moved, mark, top: 0, tall: 0, at: 0, near: false }));
  // The stylesheet's own movement is off under this mark, and each piece is kept as a picture the browser can move
  // without drawing it again.
  if (moved) el.dataset.passing = 'script';
  // Each piece is watched for by itself: a field may be as long as the page, and its pieces are near the screen
  // only here and there along it. A piece that is only moved is watched from a little under half a screen off, a
  // marked one from as far as its pace asks, so it is kept, and moving, before any of it can be seen.
  const watch = (p: Piece): IntersectionObserver => {
    if (!mark) return (seen ??= new IntersectionObserver(near, { rootMargin: '45% 0px' }));
    const far = within(p.lag), had = marked.get(far);
    if (had) return had;
    const made = new IntersectionObserver(near, { rootMargin: `${far}% 0px` });
    marked.set(far, made);
    return made;
  };
  // The page above a piece may grow or shrink (Work's rows), which moves it: the ones near are measured again.
  if (moved && !sized) { sized = new ResizeObserver(again); sized.observe(document.body); }
  for (const p of mine) { pieces.set(p.el, p); watch(p).observe(p.el); }
  // An observer's first answer may be some frames in coming on a page that has just been built again (a Back to
  // part way down it, a reload there), and a marked piece is not shown until it is marked: each is marked once
  // here, by its own box and the same reach, and the observer keeps the mark from then on. A piece the width of
  // the screen has taken out of the page has no box, and is left.
  if (mark) {
    const tall = innerHeight;
    for (const p of mine) {
      const box = p.el.getBoundingClientRect(), far = (within(p.lag) / 100) * tall;
      if (!(box.width || box.height) || box.bottom <= -far || box.top >= tall + far) continue;
      p.near = true;
      p.el.setAttribute('data-near', '');
      if (moved) measure(p);
    }
    listen();
    if (listening) ask();
  }
  return () => {
    for (const p of mine) { pieces.delete(p.el); watch(p).unobserve(p.el); p.el.style.removeProperty('--pass'); p.el.removeAttribute('data-near'); }
    if (!pieces.size) { sized?.disconnect(); sized = null; seen?.disconnect(); seen = null; for (const o of marked.values()) o.disconnect(); marked.clear(); cancelAnimationFrame(frame); frame = 0; }
    listen();
    delete el.dataset.passing;
  };
}
