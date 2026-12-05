// A change of what the page of all his work shows, as a rule that reads no page: ./useSwitch.ts moves the page by
// it, and scripts/check-switch.mjs holds it. Before, a change was one frame and nothing more: the old cards were
// gone and the new ones stood there (his words of Dec 5: "it just happens instantly").
// At the press the cards that show step back a hair and dim, and hold there while the next category's are made
// behind the wall (AllWork.tsx): the press is answered at once, however long the making takes. When the next are
// whole the old ones go, together and fast, and fall a little as they go. The change itself is still one frame.
// Then the new ones come one after another in the order they are read, each rising a little into its place.
// A sub category keeps the cards it shares with what showed: those stay, and go to their new places. A phone or
// an iPad makes nothing behind the wall, so there the old cards go at the press and each new one comes as it is
// made. One curve for all of it, the site's own (--ease-settle in src/styles/tokens.css).

type List = readonly { items: readonly { slug: string; subs?: readonly string[] }[] }[];

// What the wall shows: a category by its place in the list, and a sub category of it or none.
export type Wall = { category: number; sub: string | null };

export const SWITCH = {
  // Stepping back at the press: how long it takes, in ms, how much of a card still shows, and its size.
  back: 100,
  dim: 0.6,
  hair: 0.985,
  // Going: how long it takes, in ms, and how far a card falls, in px.
  out: 180,
  drop: 8,
  // Coming: how long a card takes, in ms, how far under its place it starts, in px, and how long after the card
  // before it, in ms.
  in: 220,
  rise: 14,
  step: 40,
  // How long a card that stays takes to its new place, and what stands under the wall to its own, in ms.
  glide: 420,
  // The longest the coming takes, from the change to the last card whole, in ms, however many come.
  most: 700,
  // How far past the window a card still takes part, in px: the plates' own margin (NEAR in AllWork.tsx). One
  // further off is simply in its place.
  near: 300,
  // The longest a card that is not yet made is waited for, in ms (HOLD in AllWork.tsx). After that it comes as it
  // is made, the way it did.
  hold: 2000,
} as const;

// The projects a wall shows, by the names in their addresses, in the order they stand.
export function shownOn(list: List, at: Wall): string[] {
  const items = list[at.category]?.items ?? [];
  return (at.sub === null ? items : items.filter((item) => item.subs?.includes(at.sub as string))).map((item) => item.slug);
}

// What a change does with the cards: which go, which stay and which come, each in the order it stands. A card
// stays only within its category. Another category's wall is made of cards of its own, even where it shows the
// same project.
export function partsOf(list: List, from: Wall, to: Wall): { goes: string[]; stays: string[]; comes: string[] } {
  const was = shownOn(list, from), will = shownOn(list, to), within = from.category === to.category;
  return {
    goes: was.filter((slug) => !within || !will.includes(slug)),
    stays: was.filter((slug) => within && will.includes(slug)),
    comes: will.filter((slug) => !within || !was.includes(slug)),
  };
}

// How long after the change each of n cards starts to come, in ms, in the order they are read: SWITCH.step apart,
// and closer where so many come that the last would be whole later than SWITCH.most.
export function slotsOf(n: number): number[] {
  const step = Math.min(SWITCH.step, (SWITCH.most - SWITCH.in) / Math.max(1, n - 1));
  return Array.from({ length: n }, (_, i) => i * step);
}

// The picks in hand. made: the category that is being made behind the wall, or none. whole: its cards are whole,
// and the ones that show have begun to go. picked: a pick that changes the wall as soon as the cards it takes
// are gone (a phone's, an iPad's, a sub category's), or none.
export type Hand = { made: number | null; whole: boolean; picked: Wall | null };
export const REST: Hand = { made: null, whole: false, picked: null };

// A category is picked and made behind the wall, or that pick is taken back (null). The last press is the one
// that counts: it takes back a pick that was waiting for its cards to go, and the next cards are not whole yet
// whatever the ones before them were.
export const making = (hand: Hand, next: number | null): Hand => ({ made: next, whole: false, picked: next === null ? hand.picked : null });

// A pick that changes the wall as soon as the cards it takes are gone. One for what already shows takes back
// whatever was picked so.
export const picking = (hand: Hand, shown: Wall, to: Wall): Hand => ({ ...hand, picked: to.category === shown.category && to.sub === shown.sub ? null : to });

// The cards made behind the wall are whole: the ones that show go.
export const going = (hand: Hand): Hand => (hand.made === null ? hand : { ...hand, whole: true });

// Whether a turn of the page to another wall plays the change. Only a press does: its cards have been sent off
// (going), or its pick has waited for them (picking). A page that wakes with what the visitor left (Back, Forward
// and a reload: ./chosen.ts) turns with nothing in hand, and shows it at once, whole, as it always did.
export const plays = (hand: Hand): boolean => hand.whole || hand.picked !== null;

// The page has turned: nothing is going any more.
export const turnedOn = (hand: Hand): Hand => ({ ...hand, whole: false, picked: null });

// What a card that shows is doing: at rest, stepped back while the next are made, or going.
export type Role = 'rest' | 'back' | 'out';
export function roleOf(list: List, shown: Wall, hand: Hand, slug: string): Role {
  if (hand.picked) return partsOf(list, shown, hand.picked).stays.includes(slug) ? 'rest' : 'out';
  if (hand.made !== null && hand.made !== shown.category) return hand.whole ? 'out' : 'back';
  return 'rest';
}

// How a card stands in each: how much of it shows, how far it has fallen, in px, its size, and how long it takes
// to get there, in ms. A card that comes back from a pick that was taken back takes as long as it took to go.
export const POSE: Record<Role, { shows: number; down: number; size: number; ms: number }> = {
  rest: { shows: 1, down: 0, size: 1, ms: SWITCH.out },
  back: { shows: SWITCH.dim, down: 0, size: SWITCH.hair, ms: SWITCH.back },
  out: { shows: 0, down: SWITCH.drop, size: SWITCH.hair, ms: SWITCH.out },
};

// A pose as the browser is told it: how much shows and where, and nothing else. No size and no place in the page
// is changed for the motion, so nothing is laid out again for it.
export const frameOf = (shows: number, down = 0, size = 1): { opacity: number; transform: string } => ({ opacity: shows, transform: down || size !== 1 ? `translateY(${down}px) scale(${size})` : 'none' });

// The two ends of a motion as the browser is told them. What is at rest at both is left out, so a thing that only
// fades is not moved and a thing that only moves is not faded. What is the same at both and not at rest is told:
// left out, the thing would stand whole for as long as it moved, and a card that was dimmed or had not yet come
// would flash.
type Pose = ReturnType<typeof frameOf>;
export const between = (a: Pose, b: Pose): Partial<Pose>[] =>
  a.opacity === 1 && b.opacity === 1 ? [{ transform: a.transform }, { transform: b.transform }] : a.transform === 'none' && b.transform === 'none' ? [{ opacity: a.opacity }, { opacity: b.opacity }] : [a, b];
