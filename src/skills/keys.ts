import { STREAM } from '../stream/config';

// Space and Page Down, where rows of skills come on with the stream.
// A browser's own step for these keys is most of a screen. The stream's leading end rests two thirds of the way
// down the screen (STREAM.anchor), and a row comes on only once the leading end has struck the thing at its left
// end: at the row's middle, and a little above it on the first row (./stage.ts plans it). So one press could carry
// a row from under that point to over the top of the screen: blank at one stop and gone at the next. A press that
// could do that goes only as far as puts that row at the top of the screen, under the head of the page, where the
// leading end is well past it. Every other press, and every other key, is the browser's own.

// What uses these keys itself. A press on any of it is never taken.
const OWN = 'input, textarea, select, button, summary, audio, video, [contenteditable]:not([contenteditable="false"]), [role="button"], [role="checkbox"], [role="radio"], [role="switch"], [role="tab"], [role="option"], [role="menuitem"], [role="slider"], [role="spinbutton"], [role="textbox"], [role="combobox"], [role="listbox"]';
// The share of the screen, less what the page keeps clear at its top and foot, that Chromium's own step is on
// Windows and Linux. A press that is taken never goes further than that.
const STEP = 0.875;

// rows: the rows, from the top down. reached: whether the stream's leading end is past a row, or the page is not
// waiting on the stream at all. Gives back what takes it off the page again.
export function stepKeys(rows: HTMLElement[], reached: (row: number) => boolean): () => void {
  const down = (e: KeyboardEvent) => {
    if (e.key !== ' ' && e.key !== 'PageDown') return;
    // A press something else has dealt with, a key held down, and a key with another held beside it (Shift and
    // Space go up the page) are left alone.
    if (e.defaultPrevented || e.repeat || e.isComposing || e.shiftKey || e.ctrlKey || e.altKey || e.metaKey) return;
    const root = document.documentElement, on = e.target instanceof Element ? e.target : null;
    if (on?.closest(OWN) || document.querySelector('dialog[open], [aria-modal="true"]')) return;
    // A page that is held where it is does not move for a key, and a box that scrolls by itself takes the key first.
    for (let el = on; el; el = el.parentElement) {
      const flow = getComputedStyle(el).overflowY;
      if (el === root || el === document.body ? flow === 'hidden' : (flow === 'auto' || flow === 'scroll') && el.scrollHeight > el.clientHeight) return;
    }
    const view = innerHeight, rest = view * STREAM.anchor;
    // The first row the leading end has not reached and will not reach while the page stays where it is: its
    // middle is under where the leading end rests. A strike planned below a row's middle would need this to follow.
    const next = rows.find((row, i) => { const r = row.getBoundingClientRect(); return (r.top + r.bottom) / 2 >= rest && !reached(i); });
    if (!next) return;
    const pad = getComputedStyle(root), top = parseFloat(pad.scrollPaddingTop) || 0, foot = parseFloat(pad.scrollPaddingBottom) || 0;
    // How far the page can go before that row is at the top. A browser's own step is shorter than the screen less
    // what the page keeps clear, so with that much or more to go the press cannot pass the row and is left alone.
    const room = next.getBoundingClientRect().top - top;
    if (room < 1 || room >= view - top - foot) return;
    e.preventDefault();
    // Chromium counts its step in whole pixels, on that part of the screen with its two edges on whole pixels.
    const most = Math.max(1, Math.floor(STEP * (Math.round(view - foot) - Math.round(top))));
    scrollBy({ top: Math.min(room, most), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  };
  addEventListener('keydown', down);
  return () => removeEventListener('keydown', down);
}
