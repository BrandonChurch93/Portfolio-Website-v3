// What a visitor chose on a page of categories, kept so that the browser's Back, Forward and a reload show it
// again. Before, Back from a project's page showed the first category, at the place the visitor had left in
// another (the launch read of Dec 5).
// It is kept in the page's own entry in the browser's history, beside what the router keeps there. So it belongs
// to the entry Back returns to and to nothing else: a fresh opening of the page (an address typed in, a link) is a
// new entry, holds nothing, and shows the first category as it always has. And it is there the moment the page
// wakes: no load waits for it and no store is asked.
// The category is kept by its id (BAR in src/content/work.ts) and not by its place in the list or by its name:
// the names are his to change, and a list that has changed since puts nothing wrong back. An entry written
// before Dec 8 holds a name, which is no id, and puts nothing back. Where the page stood is kept with it only as
// the page is left, and not every leaving keeps it: placeOf says where the page goes then.
// Nothing here reads the page or the browser, so scripts/check-back.mjs can hold it.

// What an entry holds, under a name of the page's own.
export type Chosen = { category: string; y?: number };
// The same as the page shows it: the category by its place in the list.
export type Shown = { category: number; y: number | null };
type List = readonly { id: string }[];

// What the entry's state holds for this list, or nothing: where it holds nothing, where the category is no longer
// in the list, and where it is the first category, which is how the page arrives.
export function chosenIn(state: unknown, key: string, list: List): Shown | null {
  const held = state && typeof state === 'object' ? (state as Record<string, unknown>)[key] : null;
  if (!held || typeof held !== 'object') return null;
  const { category: id, y } = held as Partial<Chosen>;
  const category = list.findIndex((c) => c.id === id);
  if (category < 1) return null;
  return { category, y: typeof y === 'number' && Number.isFinite(y) && y >= 0 ? y : null };
}

// The state the entry is to hold with the choice put in it, or with it taken out (null). Everything else in the
// state is the router's and is handed back as it was. Null where the entry is right as it stands and is not to be
// written: one that never held a choice is never touched for the first category.
// Null too where the router has not marked the entry as its own (__NA). The browser makes such an entry for a link
// within the page that it follows itself, and the router loads the whole page again when Back or Forward comes to
// one that holds anything. So nothing is kept in it: what is chosen there is not put back, as before, and the page
// does not load again. The page's own "Skip to content" was such a link. The page takes that press now and makes
// the entry as the router marks one (./SiteNav.tsx), so what is chosen after it is kept.
export function chosenOut(state: unknown, key: string, to: Chosen | null): Record<string, unknown> | null {
  const { [key]: was, ...rest } = (state && typeof state === 'object' ? state : {}) as Record<string, unknown>;
  if (!rest.__NA) return null;
  if (!to) return was === undefined ? null : rest;
  return { ...rest, [key]: to };
}

// Where the page is to be put once the kept choice is in it, or null: it is left where it is.
// held is the place the entry holds, and where it holds one that is the answer. What is written as a page is left
// does not last through a reload in Chrome's engine or in Firefox's, nor through Forward and Back in Safari's.
// Then the browser's own place stands, and the change of category is not to move it: stood is where the browser
// had the page before the change, most is as far as the page could then go, and now reads where the change has
// left it.
//   At the page's top there is nothing to hold, and a browser that has not put the page anywhere yet is left to.
//   Within the page it goes back where it stood: Safari's engine draws the page up as the cards change.
//   At the page's end the first category's page may have been too short for the place. Firefox goes on to it once
//   the page is long enough, so there the page is only kept from being drawn up.
export function placeOf(held: number | null, stood: number, most: number, now: () => number): number | null {
  if (held !== null) return held;
  if (!(stood > 0)) return null;
  if (stood < most - 1) return stood;
  return now() < stood - 1 ? stood : null;
}
