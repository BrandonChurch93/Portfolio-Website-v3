// The category a visitor picked on the home page's bar, kept so that the browser's Back, Forward and a reload show
// it again. Before, Back from a project's page showed the first category (the launch read of Dec 5).
// It is kept as the page of all his work keeps its own (../chosen.ts): in the page's own entry in the browser's
// history, beside what the router keeps there, by the category's name and in the same shape. It has a name of its
// own there, so neither page reads the other's. A fresh opening of the page (an address typed in, a link) is a new
// entry, holds nothing, and shows the first category as it always has.
// These few lines stand in a file of their own and take nothing from ../chosen.ts. A small file that only those
// two pages shared made the bundler split the scripts that they and every project's page have in common, and a
// visitor going from one of those pages to the next fetched them a second time (measured Dec 5).
// Nothing here reads the page or the browser, so scripts/check-back.mjs can hold it.

// The name the category is kept under in the entry's state.
export const KEPT = 'site:home';

// The place on the bar of the category the entry's state holds: 0, the first, where it holds none and where it
// holds a name that is no longer on the bar.
export function keptIn(state: unknown, list: readonly { name: string }[]): number {
  const held = state && typeof state === 'object' ? (state as Record<string, unknown>)[KEPT] : null;
  const name = held && typeof held === 'object' ? (held as { category?: unknown }).category : null;
  return Math.max(0, list.findIndex((c) => c.name === name));
}

// The state the entry is to hold with the category in it, or with it taken out (null, for the first). Everything
// else in the state is the router's and is handed back as it was. Null where the entry is right as it stands and
// is not to be written: one that never held a category is never touched for the first.
// Null too where the router has not marked the entry as its own (__NA). The browser makes such an entry for a link
// within the page that it follows itself, and the router loads the whole page again when Back or Forward comes to
// one that holds anything. So nothing is kept in it: a category picked there is not put back, as before, and the
// page does not load again. The page's own "Skip to content" was such a link. The page takes that press now and
// makes the entry as the router marks one (../SiteNav.tsx), so a category picked after it is kept.
export function keptOut(state: unknown, name: string | null): Record<string, unknown> | null {
  const { [KEPT]: was, ...rest } = (state && typeof state === 'object' ? state : {}) as Record<string, unknown>;
  if (!rest.__NA) return null;
  if (name === null) return was === undefined ? null : rest;
  return { ...rest, [KEPT]: { category: name, sub: null } };
}
