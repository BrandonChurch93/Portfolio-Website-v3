// The rules of the Work filter (./WorkFilter.tsx): the bar of categories on the home page and on the page of all
// his work. One filter in three layouts, by the window's width (his yes of Dec 8): the Rail on a phone, the Plate
// from there, and the Index where the screen is wide. The sheet (./WorkFilter.module.css) draws them, and the
// widths it changes at are these.
// No width, size or line break is set from a name or from how long it is (his words of Dec 7: "Don't design
// around exact word lengths"). A category that comes onto the bar, or leaves it, is laid by the same rules: they
// go by how many there are. One thing is counted from the names, whatever they are: how many letters stand each
// side of the Rail's middle name (leanOf), so the sheet can stand that name in the middle before the page's
// script has run. How the Rail's row slides, and what a finger drawn along it does, are worked out here too
// (slideOf, swipeOf), from where the names' boxes stand and how far the finger went.
// Nothing here reads the page or the browser, so a check can hold it (scripts/check-filter.mjs).

export const FILTER = {
  // Under this width, in px, the Rail: one row at the size of the bar it took the place of.
  rail: 700,
  // From this width, in px, the Index: each name with its number and how many projects it holds. On the home page
  // it is a flat table in the bar's place, and under 1400 a long name took three lines in it. On the page of all
  // his work it is a column beside the cards, from the width where that page goes to three cards across
  // (AllWork.module.css): under that, the room beside a column held one card.
  index: { home: 1400, work: 1600 },
  // The most keys in one course of the Plate, and in one row of the home page's Index.
  across: 4,
  // How far, in px, a finger is drawn along the Rail before the row turns. Less is a press.
  swipe: 24,
} as const;

export type FilterPage = keyof typeof FILTER.index;

// How n keys are laid in courses: in as few rows as hold them at FILTER.across to a row, and in as few columns as
// those rows then need. Six stand three over three, seven four over three, eight four over four. Where the last
// row is short, its last key runs on to the row's end, so the block has no hole in it: runs says how many columns
// that key takes. Drawn for his eight; a ninth and a tenth are laid by the same rule.
export function coursesOf(n: number, across: number = FILTER.across): { rows: number; cols: number; runs: number } {
  const rows = Math.max(1, Math.ceil(n / across));
  const cols = Math.max(1, Math.ceil(n / rows));
  return { rows, cols, runs: n > 0 ? rows * cols - n + 1 : 1 };
}

// The Rail's row is a loop. The key in the middle of the bar has as many keys before it as after it, and where
// that cannot be even the odd one stands after it. place says where each of n keys stands in the row, counted
// from the row's start, when the key mid is the one in the middle; before is the middle key's own place.
export function loopOf(n: number, mid: number): { before: number; place: (index: number) => number } {
  const keys = Math.max(1, n), before = Math.floor((keys - 1) / 2);
  return { before, place: (index) => (((index - mid + before) % keys) + keys) % keys };
}

// What the sheet needs to bring the Rail's middle name to the middle of the bar. The row stands with its own
// middle on the bar's middle, so the middle name is off that by half of what the names after it have over the
// names before it. Each name is as wide as its letters and the room at its two sides, so that is told by two
// counts: lean, how many more letters stand after the middle name than before it, and odd, how many more names
// do (none, or one). letters: how many letters each name has, in the bar's order.
export function leanOf(letters: readonly number[], mid: number): { lean: number; odd: number } {
  const { before, place } = loopOf(letters.length, mid);
  let lean = 0;
  letters.forEach((count, index) => {
    const at = place(index);
    if (at !== before) lean += at > before ? count : -count;
  });
  return { lean, odd: Math.max(0, letters.length - 1) - 2 * before };
}

// A finger drawn along the Rail turns the row by one name, and the names go the finger's way: drawn to the left,
// the name after the lit one comes to the middle. It has to go FILTER.swipe px or more, and further along the bar
// than up or down it: less is a press, and more up or down is the page being moved. across, down: how far the
// finger has gone, in px. Says which way the lit name steps, or 0.
export function swipeOf(across: number, down: number): -1 | 0 | 1 {
  if (Math.abs(across) < FILTER.swipe || Math.abs(across) <= Math.abs(down)) return 0;
  return across < 0 ? 1 : -1;
}

// Where a name's box stands in the Rail's row: its two edges, in px from the row's left edge.
export interface Span { left: number; right: number }

// How the Rail's row slides as it turns. The names stand in a loop, so a turn takes every name the same way and
// as far: as far as the new middle name comes. A name the turn carries round the loop's far side cannot go that
// way: it would cross the bar. It is shown at one end of its way alone. It comes in with the row to its new
// place; or, where only its going would be seen, it goes out with the row from its old place and takes its new
// one, out of sight, when the row has stopped.
// was, now: where each name's box was drawn and where it stands. mid: the new middle name. wide: the row's width,
// in px. For each name: how far off its new place it is drawn as the slide begins (from) and as it ends (to).
export function slideOf(was: readonly Span[], now: readonly Span[], mid: number, wide: number): { from: number; to: number }[] {
  const travel = was[mid] && now[mid] ? was[mid].left - now[mid].left : 0;
  const seen = (left: number, right: number): boolean => right > 0 && left < wide;
  return now.map((box, index) => {
    const old = was[index] ?? box, off = old.left - box.left;
    if (Math.abs(off - travel) < 0.5) return { from: travel, to: 0 };
    const comes = seen(box.left + Math.min(travel, 0), box.right + Math.max(travel, 0));
    const goes = seen(old.left - Math.max(travel, 0), old.right - Math.min(travel, 0));
    return goes && !comes ? { from: off, to: off - travel } : { from: travel, to: 0 };
  });
}

// A key's number in the Index, from its place on the bar: 01, 02, and on.
export const numberOf = (at: number): string => String(at + 1).padStart(2, '0');
