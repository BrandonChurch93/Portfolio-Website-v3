// A change of what the page of all his work shows, as a rule that reads no page: ./useSwitch.ts moves the page by
// it, and scripts/check-switch.mjs holds it. Until Dec 5 a change was one frame and nothing more: the old cards were
// gone and the new ones stood there (his words of Dec 5: "it just happens instantly").
// Then the cards that showed stepped back and dimmed at the press, and held there until the next category's were
// made behind the wall. On a home connection that was a dimmed wall standing still while the pictures came (his
// words of Dec 6: "the cards freeze and become transparent for a second and then the new cards come in").
// Now nothing holds and nothing stands dimmed. At the press the cards that show go, one after another in the order
// they are read, each falling and drawing back as it fades. The next category is made behind the wall meanwhile
// (AllWork.tsx), and the change is made when the last of them is as good as gone, whatever is made by then: one
// frame, as it was. Then the new ones come one after another, each rising into its place. One whose plate is not
// made yet comes when it is, in its turn, and none waits for its picture: a wall may be empty for a beat, and never
// stands still.
// A sub category keeps the cards it shares with what showed: those stay, and go to their new places. One curve for
// all of it, the site's own (--ease-settle in src/styles/tokens.css).

type List = readonly { items: readonly { slug: string; subs?: readonly string[] }[] }[];

// What the wall shows: a category by its place in the list, and a sub category of it or none.
export type Wall = { category: number; sub: string | null };

export const SWITCH = {
  // Going: how long a card takes, in ms, how far it falls, in px, the size it draws back to, and how long after
  // the card before it, in ms.
  out: 200,
  drop: 32,
  small: 0.96,
  gap: 25,
  // The longest the going takes, from the press to the last card gone, in ms, however many go.
  gone: 300,
  // How much of the last card's going is not waited for, in ms. The curve does its work early: by then about a
  // hundredth of the card shows and it is half a px from its end, and waiting for that would leave the wall empty
  // for the end of a motion nobody sees.
  spare: 50,
  // Coming: how long a card takes, in ms, how far under its place it starts, in px, and how long after the card
  // before it, in ms.
  in: 260,
  rise: 34,
  step: 40,
  // How long a card that stays takes to its new place, and what stands under the wall to its own, in ms.
  glide: 420,
  // The longest the coming takes, from the change to the last card whole, in ms, however many come.
  most: 450,
  // How far past the window a card still takes part, in px: the plates' own margin (src/metal/renderer.ts). One
  // further off is simply in its place.
  near: 300,
  // The longest a card whose plate is not yet made is kept for its turn, in ms. After that it comes as it is
  // made, the way it did.
  late: 2000,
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

// How long after the press each of n cards starts to go, in ms, in the order they are read: SWITCH.gap apart, and
// closer where so many go that the last would be gone later than SWITCH.gone.
export function gapsOf(n: number): number[] {
  const gap = Math.min(SWITCH.gap, (SWITCH.gone - SWITCH.out) / Math.max(1, n - 1));
  return Array.from({ length: n }, (_, i) => i * gap);
}

// How long after the change each of n cards starts to come, in ms, in the order they are read: SWITCH.step apart,
// and closer where so many come that the last would be whole later than SWITCH.most.
export function slotsOf(n: number): number[] {
  const step = Math.min(SWITCH.step, (SWITCH.most - SWITCH.in) / Math.max(1, n - 1));
  return Array.from({ length: n }, (_, i) => i * step);
}

// The pick in hand: the wall a press asked for, which the page turns to as soon as the cards it takes are gone, or
// none. A category's, a sub category's, on a desktop and on a phone alike.
export type Hand = { picked: Wall | null };
export const REST: Hand = { picked: null };

// A press picks a wall. The last press is the one that counts, and one for what already shows takes back whatever
// was picked.
export const picking = (hand: Hand, shown: Wall, to: Wall): Hand => ({ ...hand, picked: to.category === shown.category && to.sub === shown.sub ? null : to });

// Whether a turn of the page to another wall plays the change. Only a press does: its pick has sent the cards off
// and waited for them. A page that wakes with what the visitor left (Back, Forward and a reload: ./chosen.ts)
// turns with nothing in hand, and shows it at once, whole, as it always did.
export const plays = (hand: Hand): boolean => hand.picked !== null;

// The page has turned: nothing is going any more.
export const turnedOn = (hand: Hand): Hand => ({ ...hand, picked: null });

// What a card that shows is doing: at rest, or going. There is nothing between the two: no card waits dimmed.
export type Role = 'rest' | 'out';
export function roleOf(list: List, shown: Wall, hand: Hand, slug: string): Role {
  return hand.picked && !partsOf(list, shown, hand.picked).stays.includes(slug) ? 'out' : 'rest';
}

// How a card stands in each: how much of it shows, how far it has fallen, in px, its size, and how long it takes
// to get there, in ms. A card that comes back from a pick that was taken back takes as long as it took to go.
export const POSE: Record<Role, { shows: number; down: number; size: number; ms: number }> = {
  rest: { shows: 1, down: 0, size: 1, ms: SWITCH.out },
  out: { shows: 0, down: SWITCH.drop, size: SWITCH.small, ms: SWITCH.out },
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
