// The rules of the Work filter (./WorkFilter.tsx): the bar of categories on the home page and on the page of all
// his work. One filter in three layouts, by the window's width (his yes of Dec 8): the Rail on a phone, the Plate
// from there, and a page's own layout where the screen is wide. On the page of all his work that is the Index. On
// the home page it is the Glow row (his pick of Dec 12: "my favorite is Glow row"), which took the Index's place
// there. The sheet (./WorkFilter.module.css) draws them, and the widths it changes at are these.
// No width, size or line break is set from a name or from how long it is (his words of Dec 7: "Don't design
// around exact word lengths"). A category that comes onto the bar, or leaves it, is laid by the same rules: they
// go by how many there are. One thing is counted from the names, whatever they are: how many letters stand each
// side of the Rail's middle name (leanOf), so the sheet can stand that name in the middle before the page's
// script has run. How the Rail's row slides, and what a finger drawn along it does, are worked out here too
// (slideOf, swipeOf), from where the names' boxes stand and how far the finger went. A wheel turned sideways over
// the Rail turns it too, and how its steps are read is here as well (wheelOf).
// Nothing here reads the page or the browser, so a check can hold it (scripts/check-filter.mjs).

export const FILTER = {
  // Under this width, in px, the Rail: one row at the size of the bar it took the place of.
  rail: 700,
  // From this width, in px, a page's own wide layout. On the home page it is the Glow row: the names in one slim
  // row with no number and no count (his words of Dec 11: no counts on the home page's filter), the chosen one
  // lit by the stream's light. On the page of all his work it is the Index, each name with its number and how
  // many projects it holds: a column beside the cards, from the width where that page goes to three cards across.
  wide: { home: 1400, work: 1600 },
  // On a laptop with a fine pointer the Index fits beside two cards from here. Only desktop Work has topics.
  laptop: 1100,
  // The most keys in one course of the Plate.
  across: 4,
  // How far, in px, a finger is drawn along the Rail before the row turns. Less is a press.
  swipe: 24,
} as const;

export type FilterPage = keyof typeof FILTER.wide;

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

// A wheel turned sideways over the Rail turns the row as a finger drawn along it does: two fingers on a touchpad,
// a mouse's wheel tilted, or turned with Shift held. What would bring on what stands to the right brings the name
// after the lit one. A touchpad goes on sending steps for a second or so after the fingers have left it, each
// slower than the last, so the steps are read as pushes, and one push turns the row by one name:
//   a run of steps is over when none has come for WHEEL.rest ms with the page free to be handed one, and the
//   next step begins a new run. A page that was busy may be holding steps it has not yet been handed, so the
//   wait is taken WHEEL.tick ms at a time, and it begins again at a part that ends WHEEL.late ms late or more
//   (restOf; the wait itself is the filter's own, ./WorkFilter.tsx);
//   a run turns the row when it has gone FILTER.swipe px one way, as a finger does;
//   after that the same run turns it again only at a new push: WHEEL.hold ms on or later, once the wheel has
//   slowed to WHEEL.fall of its fastest or under and then goes WHEEL.rise times as fast as its slowest, for
//   FILTER.swipe px more. What it does sooner than that is all one push. Or it turns the row again when it has
//   come FILTER.swipe px back the other way.
// How fast it goes is px a ms from one step to the next, and two steps running have to agree: one slow step is
// no slowing, and one fast step is no push.
export const WHEEL = { rest: 200, tick: 50, late: 25, hold: 300, fall: 0.5, rise: 2 } as const;

// The wait for a run's end, one part of it over. waited: the ms of it so far with the page free. late: how many
// ms after it was due this part ended. A part that ends WHEEL.late ms late or more was a busy page's: steps may
// have been kept from it all that while, and the wait begins again. Says the ms waited now, and whether the run
// is over. A run that is not ended costs little: its next push is read as a new push all the same (wheelOf).
export function restOf(waited: number, late: number): { waited: number; over: boolean } {
  const now = late >= WHEEL.late ? 0 : waited + WHEEL.tick;
  return { waited: now, over: now >= WHEEL.rest };
}

// A run of the wheel's steps over the Rail, as wheelOf left it.
export interface Run {
  // When its last step was made, in ms, and how fast that step went, in px a ms.
  at: number;
  pace: number;
  // Which way the run last turned the row (0: it has not yet), and when.
  way: -1 | 0 | 1;
  turned: number;
  // How far the push now being read has gone, in px.
  sum: number;
  // Since it turned the row: the fastest it has gone, and the slowest it has gone since it went that fast.
  peak: number;
  least: number;
}

// One step of the wheel over the Rail. run: the run so far, or null where this step begins one. across, down: how
// far the step would move a page, in px. at: when the step was made, in ms. A page that was busy is handed the
// steps it kept waiting late, and some of them added up into one: such a step went no faster than its px over
// the ms since the step before it was made, which is how it is read.
// Says which way the lit name steps (by), or 0; whether the step is the Rail's to take from the browser (ours);
// and the run to hand back with the next step. A step further up or down than sideways is the page's own: it is
// not ours and the run is as it was.
export function wheelOf(run: Run | null, across: number, down: number, at: number): { by: -1 | 0 | 1; ours: boolean; run: Run | null } {
  if (Math.abs(across) <= Math.abs(down)) return { by: 0, ours: false, run };
  const dir = across > 0 ? 1 : -1;
  // A run's first step has no step before it to be timed from: it is taken to have come a frame after one.
  const pace = Math.abs(across) / (run ? Math.max(at - run.at, 4) : 16);
  // Two steps running: how fast both went at the least, and how fast either went at the most.
  const both = run ? Math.min(pace, run.pace) : pace, either = run ? Math.max(pace, run.pace) : pace;
  let way = run ? run.way : 0, turned = run ? run.turned : at, sum = run ? run.sum : 0;
  let peak = run ? run.peak : 0, least = run ? run.least : pace;
  // Before the run has turned the row every step is read, and after it every step back the other way. A step on
  // the way it turned is read only as part of a new push.
  let read = true;
  if (way === dir) {
    least = Math.min(least, either);
    const pushed = least <= WHEEL.fall * peak && both >= WHEEL.rise * least;
    read = pushed && at - turned >= WHEEL.hold;
    // A push that comes before the hold is over is the same push still. So is the wheel going faster than it has
    // yet gone. Its slowest is counted from there.
    if (!read && (pushed || both > peak)) { peak = Math.max(peak, both); least = either; }
  }
  sum = read ? (sum * dir > 0 ? sum + across : across) : 0;
  let by: -1 | 0 | 1 = 0;
  if (Math.abs(sum) >= FILTER.swipe) { by = dir; way = dir; turned = at; sum = 0; peak = both; least = either; }
  return { by, ours: true, run: { at, pace, way, turned, sum, peak, least } };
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
