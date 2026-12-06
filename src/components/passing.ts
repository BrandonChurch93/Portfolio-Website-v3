// A piece that is passed at a pace of its own as the page scrolls (Drift.module.css, Hung.module.css): where it
// rests when it is in the middle of the screen, and from one edge of the screen to the other it gains or loses
// `--lag` of the way the page has gone. Where the browser can tie an animation to the scroll the stylesheet does
// all of it and nothing here runs. Where it cannot (Safari before 26, and any browser that does not know the
// timeline as the stylesheet writes it) this does the same sum: one scroll listener for the whole page, which
// takes no part in the scroll, and one write a frame, of a length the piece's own transform reads. Nothing is
// listened for while no piece is near the screen, and nothing is written for a piece that has not moved.
// With reduced motion nothing here runs and the pieces hang where they rest.
// ?pass=script in the address asks for this way where the browser has the other, to look at it.

// How far past each edge of the screen a piece's pass begins and ends, as a share of the screen's height. The
// stylesheets have the same number, as view(block -20%) and as 70vh, which is half of a screen and its two reaches.
const REACH = 0.2;
const TIED = 'animation-timeline: view(block -20%)';

interface Piece { el: HTMLElement; lag: number; top: number; tall: number; at: number; near: boolean }

const pieces = new Map<HTMLElement, Piece>();
let listening = false, frame = 0;
let seen: IntersectionObserver | null = null, sized: ResizeObserver | null = null;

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
  const y = scrollY, tall = innerHeight;
  for (const p of pieces.values()) {
    if (!p.near) continue;
    const k = Math.min(1, Math.max(0, (y + tall * (1 + REACH) - p.top) / (tall * (1 + 2 * REACH) + p.tall)));
    const at = Math.round(p.lag * tall * (0.5 + REACH) * (1 - 2 * k) * 10) / 10;
    if (at === p.at) continue;
    p.at = at;
    p.el.style.setProperty('--pass', `${at}px`);
  }
}

const ask = (): void => { if (!frame) frame = requestAnimationFrame(move); };
const again = (): void => { for (const p of pieces.values()) if (p.near) measure(p); ask(); };

// The scroll is listened to only while a piece is near the screen.
function listen(): void {
  let any = false;
  for (const p of pieces.values()) any ||= p.near;
  if (any === listening) return;
  listening = any;
  if (any) { addEventListener('scroll', ask, { passive: true }); addEventListener('resize', again, { passive: true }); }
  else { removeEventListener('scroll', ask); removeEventListener('resize', again); }
}

// Takes a field's pieces, each marked data-pass with its `--lag`, and moves them with the scroll. It answers with
// what lets them go.
export function follow(el: HTMLElement): () => void {
  if (tied() || matchMedia('(prefers-reduced-motion: reduce)').matches) return () => {};
  const mine: Piece[] = [...el.querySelectorAll<HTMLElement>('[data-pass]')].map((p) => ({ el: p, lag: parseFloat(getComputedStyle(p).getPropertyValue('--lag')) || 0, top: 0, tall: 0, at: 0, near: false }));
  // The stylesheet's own movement is off under this mark, and each piece is kept as a picture the browser can move
  // without drawing it again.
  el.dataset.passing = 'script';
  // Each piece is watched for by itself, from a little under half a screen off: a field may be as long as the
  // page, and its pieces are near the screen only here and there along it.
  seen ??= new IntersectionObserver((all) => {
    for (const e of all) { const p = pieces.get(e.target as HTMLElement); if (!p) continue; p.near = e.isIntersecting; if (p.near) measure(p); }
    listen();
    ask();
  }, { rootMargin: '45% 0px' });
  // The page above a piece may grow or shrink (Work's rows), which moves it: the ones near are measured again.
  if (!sized) { sized = new ResizeObserver(again); sized.observe(document.body); }
  for (const p of mine) { pieces.set(p.el, p); seen.observe(p.el); }
  return () => {
    for (const p of mine) { pieces.delete(p.el); seen?.unobserve(p.el); p.el.style.removeProperty('--pass'); }
    if (!pieces.size) { sized?.disconnect(); sized = null; seen?.disconnect(); seen = null; cancelAnimationFrame(frame); frame = 0; }
    listen();
    delete el.dataset.passing;
  };
}
