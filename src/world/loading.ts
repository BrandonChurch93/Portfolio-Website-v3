// What a page is still waiting for before it can be shown, and how far along each thing is. Whatever takes time
// before the first screen is whole (the hero's world, the fonts) says so here, and the preloader
// (src/components/Preloader.tsx) reads it. Nothing here knows what the things are.
// And the moment the page is shown: the instant the preloader begins to lift, on the site's one clock. Whatever
// plays as a page opens counts from that moment and not from when the clock began: the order the first screen
// arrives in, the city's lights, the meteors. A page that never had a preloader (the screenshot scripts, ?hook=1)
// was never covered, has no such moment and plays no opening: it is drawn as it was before there was one.
import { clock } from './clock';

interface Item { share: number; weight: number; done: boolean }

const items = new Map<string, Item>();
const subs = new Set<() => void>();
const tell = (): void => { for (const s of subs) s(); };
// Whether the preloader is over the page now, the clock's time when it began to lift, and whether an opening
// plays from then.
const page: { covered: boolean; at: number | null; opens: boolean } = { covered: false, at: null, opens: false };
// Whether the first screen is shown: the preloader says so once it has gone, and takes it back when its page is left.
let gone = false;

export const loading = {
  // Something has begun that the first screen waits for. weight is how much of the whole wait it is, against the
  // others.
  begin(key: string, weight = 1): void {
    // A turn during the opening can bring a finished item back with a different picture.
    if (items.get(key)?.done === false) return;
    items.set(key, { share: 0, weight, done: false });
    tell();
  },
  // How far along it is, 0 to 1. It never goes back.
  progress(key: string, share: number): void {
    const it = items.get(key);
    if (!it || it.done) return;
    const to = Math.min(0.999, Math.max(it.share, share));
    if (to === it.share) return;
    it.share = to;
    tell();
  },
  // It is ready, or it failed: either way the page no longer waits for it.
  end(key: string): void {
    const it = items.get(key);
    if (!it || it.done) return;
    it.share = 1;
    it.done = true;
    tell();
  },
  // The preloader has gone from the page after it was up, or its page is left: the first screen is shown, or is no
  // longer. Whatever was put off until it is hears of it as of any change. (Named apart from show below, which is
  // the instant the preloader begins to lift.)
  gone(is: boolean): void {
    if (gone === is) return;
    gone = is;
    tell();
  },
  // The whole wait: how far along it is, whether anything is still awaited, and whether the preloader has gone.
  state(): { share: number; busy: boolean; begun: number; gone: boolean } {
    let got = 0, of = 0, busy = false;
    for (const it of items.values()) { got += it.share * it.weight; of += it.weight; if (!it.done) busy = true; }
    return { share: of > 0 ? got / of : 0, busy, begun: items.size, gone };
  },
  subscribe(fn: () => void): () => void {
    subs.add(fn);
    return () => { subs.delete(fn); };
  },
  // The preloader is up, and the page is covered until it begins to lift. opens: whether an opening plays then
  // (never for a visitor who asks for reduced motion).
  cover(opens: boolean): void {
    page.covered = true;
    page.at = null;
    page.opens = opens;
    tell();
  },
  // The preloader begins to lift: the page is shown from this instant.
  show(at: number = clock.now()): void {
    page.covered = false;
    page.at = at;
    tell();
  },
  // True from the preloader's mount until it begins to lift.
  covered(): boolean {
    return page.covered;
  },
  // The clock's time (clock.now(), seconds) at the moment the page was shown. null while it is covered, and on a
  // page that never had a preloader.
  shownAt(): number | null {
    return page.at;
  },
  // How far into its opening the page is, in seconds: 0 while it is covered and waiting to open, and null where no
  // opening plays (no preloader, reduced motion), which is the page at rest. It goes on counting after the
  // opening is over: whatever plays in it knows its own length.
  opening(t: number = clock.now()): number | null {
    if (!page.opens) return null;
    if (page.covered) return 0;
    return page.at === null ? null : Math.max(0, t - page.at);
  },
  // The opening is over before its length is up: a visitor scrolled, pressed a key or pressed on the page as it
  // opened, and the page is at rest at once. Nothing reads as opening from here. The moment stays: what goes on
  // counting from it after an opening (the meteors) counts as before.
  opened(): void {
    if (!page.opens) return;
    page.opens = false;
    tell();
  },
  // A page that is left takes what it was waiting for with it, and its moment.
  clear(): void {
    items.clear();
    page.covered = false;
    page.at = null;
    page.opens = false;
    tell();
  },
};
